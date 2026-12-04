// Phase 8.1 Runtime Auth Integration Test Suite
const path = require('path');
module.paths.push(path.resolve('node_modules'));
const API = 'http://localhost:5000/api';

async function req(endpoint, opts = {}) {
  const res = await fetch(`${API}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...opts.headers },
    ...opts,
  });
  let data;
  try { data = await res.json(); } catch { data = null; }
  return { status: res.status, data };
}

function result(label, pass, detail = '') {
  const icon = pass ? '✅ PASS' : '❌ FAIL';
  console.log(`  ${icon}  ${label}${detail ? ' — ' + detail : ''}`);
  return pass;
}

async function run() {
  console.log('\n════════════════════════════════════════');
  console.log('  PHASE 8.1 RUNTIME AUTH TEST SUITE');
  console.log('════════════════════════════════════════\n');
  let passed = 0, failed = 0;
  function check(label, pass, detail) {
    if (result(label, pass, detail)) passed++; else failed++;
    return pass;
  }

  // ── 1. Admin Login ─────────────────────────────────────────────
  console.log('1. ADMIN LOGIN');
  const adminRes = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'admin@eventsphere.io', password: 'Admin@1234' }) });
  const adminToken = adminRes.data?.token;
  check('HTTP 200', adminRes.status === 200, `status=${adminRes.status}`);
  check('JWT returned', !!adminToken);
  check('role === admin', adminRes.data?.data?.user?.role === 'admin', `role=${adminRes.data?.data?.user?.role}`);
  check('password absent', !('password' in (adminRes.data?.data?.user || {})));

  // ── 2. Exhibitor Login ──────────────────────────────────────────
  console.log('\n2. EXHIBITOR LOGIN');
  const exRes = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'alex@novatech.io', password: 'Exhibitor@1' }) });
  const exToken = exRes.data?.token;
  check('HTTP 200', exRes.status === 200);
  check('JWT returned', !!exToken);
  check('role === exhibitor', exRes.data?.data?.user?.role === 'exhibitor');
  check('password absent', !('password' in (exRes.data?.data?.user || {})));

  // ── 3. Attendee Login ───────────────────────────────────────────
  console.log('\n3. ATTENDEE LOGIN');
  const attRes = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'jordan.mitchell@email.com', password: 'Attendee@1' }) });
  const attToken = attRes.data?.token;
  check('HTTP 200', attRes.status === 200);
  check('JWT returned', !!attToken);
  check('role === attendee', attRes.data?.data?.user?.role === 'attendee');
  check('password absent', !('password' in (attRes.data?.data?.user || {})));

  // ── 4. Invalid Login ────────────────────────────────────────────
  console.log('\n4. INVALID LOGIN');
  const invEmailRes = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'nobody@test.com', password: 'wrong' }) });
  const invPassRes = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'admin@eventsphere.io', password: 'wrongpass' }) });
  check('Wrong email → 401', invEmailRes.status === 401, `status=${invEmailRes.status}`);
  check('Wrong password → 401', invPassRes.status === 401, `status=${invPassRes.status}`);
  check('No token on failure', !invEmailRes.data?.token && !invPassRes.data?.token);

  // ── 5. /api/auth/me — no token → 401 ───────────────────────────
  console.log('\n5. AUTH/ME — NO TOKEN');
  const meNoToken = await req('/auth/me');
  check('→ 401', meNoToken.status === 401, `status=${meNoToken.status}`);

  // ── 6. /api/auth/me — invalid token → 401 ──────────────────────
  console.log('\n6. AUTH/ME — INVALID TOKEN');
  const meInvalid = await req('/auth/me', { headers: { Authorization: 'Bearer totally_fake_jwt_token' } });
  check('→ 401', meInvalid.status === 401, `status=${meInvalid.status}`);

  // ── 7. /api/auth/me — valid tokens ─────────────────────────────
  console.log('\n7. AUTH/ME — VALID TOKENS');
  const meAdmin = await req('/auth/me', { headers: { Authorization: `Bearer ${adminToken}` } });
  const meEx = await req('/auth/me', { headers: { Authorization: `Bearer ${exToken}` } });
  const meAtt = await req('/auth/me', { headers: { Authorization: `Bearer ${attToken}` } });
  check('Admin me → 200', meAdmin.status === 200);
  check('Admin role = admin', meAdmin.data?.data?.user?.role === 'admin');
  check('Admin password absent', !('password' in (meAdmin.data?.data?.user || {})));
  check('Exhibitor me → 200', meEx.status === 200);
  check('Exhibitor password absent', !('password' in (meEx.data?.data?.user || {})));
  check('Attendee me → 200', meAtt.status === 200);
  check('Attendee password absent', !('password' in (meAtt.data?.data?.user || {})));

  // ── 8. Attendee Registration ─────────────────────────────────────
  console.log('\n8. ATTENDEE REGISTRATION');
  const testAttEmail = `test.att.${Date.now()}@phase8test.com`;
  const regAtt = await req('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: 'Test Attendee', email: testAttEmail, password: 'TestPass123!', role: 'attendee' }),
  });
  check('→ 201', regAtt.status === 201, `status=${regAtt.status}`);
  check('JWT returned', !!regAtt.data?.token);
  check('role === attendee', regAtt.data?.data?.user?.role === 'attendee');
  check('password absent', !('password' in (regAtt.data?.data?.user || {})));

  // ── 9. Exhibitor Registration ────────────────────────────────────
  console.log('\n9. EXHIBITOR REGISTRATION');
  const testExEmail = `test.ex.${Date.now()}@phase8test.com`;
  const regEx = await req('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: 'Test Exhibitor', email: testExEmail, password: 'TestPass123!', role: 'exhibitor', companyName: 'Test Co Ltd' }),
  });
  check('→ 201', regEx.status === 201, `status=${regEx.status}`);
  check('JWT returned', !!regEx.data?.token);
  check('role === exhibitor', regEx.data?.data?.user?.role === 'exhibitor');

  // ── 10. AttendeeProfile auto-created ─────────────────────────────
  console.log('\n10. ATTENDEE PROFILE AUTO-CREATED');
  const meTestAtt = await req('/auth/me', { headers: { Authorization: `Bearer ${regAtt.data?.token}` } });
  check('auth/me works with new token', meTestAtt.status === 200);

  // ── 11. Duplicate Email Prevention ───────────────────────────────
  console.log('\n11. DUPLICATE EMAIL PREVENTION');
  const dupRes = await req('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: 'Dup', email: testAttEmail, password: 'TestPass123!', role: 'attendee' }),
  });
  check('→ 400/409', dupRes.status === 400 || dupRes.status === 409, `status=${dupRes.status}`);
  check('duplicate error message', dupRes.data?.message?.toLowerCase().includes('already exists'));

  // ── 12. Admin Registration Blocked ───────────────────────────────
  console.log('\n12. ADMIN REGISTRATION BLOCKED');
  const adminRegRes = await req('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: 'Hacker', email: `hacker.${Date.now()}@test.com`, password: 'TestPass123!', role: 'admin' }),
  });
  check('→ 403', adminRegRes.status === 403, `status=${adminRegRes.status}`);
  check('cannot register as admin message', adminRegRes.data?.message?.toLowerCase().includes('cannot register as an admin'));

  // ── 13. RBAC ─────────────────────────────────────────────────────
  console.log('\n13. RBAC (GET /api/users — admin only)');
  const rbacAdmin = await req('/users', { headers: { Authorization: `Bearer ${adminToken}` } });
  const rbacEx = await req('/users', { headers: { Authorization: `Bearer ${exToken}` } });
  const rbacAtt = await req('/users', { headers: { Authorization: `Bearer ${attToken}` } });
  check('Admin → 200', rbacAdmin.status === 200);
  check('Exhibitor → 403', rbacEx.status === 403, `status=${rbacEx.status}`);
  check('Attendee → 403', rbacAtt.status === 403, `status=${rbacAtt.status}`);

  // ── 14. JWT payload inspection ───────────────────────────────────
  console.log('\n14. JWT PAYLOAD (minimal claims)');
  const [, payloadB64] = adminToken.split('.');
  const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  check('Contains userId', !!payload.userId || !!payload.id);
  check('Contains role', !!payload.role);
  check('No password in payload', !payload.password);
  console.log(`    Payload keys: ${Object.keys(payload).join(', ')}`);

  // ── 15. Authorization header attached ───────────────────────────
  console.log('\n15. AUTHORIZATION HEADER BEHAVIOR');
  const noAuthHeader = await req('/auth/me');
  const withAuthHeader = await req('/auth/me', { headers: { Authorization: `Bearer ${adminToken}` } });
  check('No auth header → 401', noAuthHeader.status === 401);
  check('With valid auth header → 200', withAuthHeader.status === 200);

  // ── 16. Session persistence sim (same token re-used) ─────────────
  console.log('\n16. SESSION PERSISTENCE (token reuse)');
  const persist1 = await req('/auth/me', { headers: { Authorization: `Bearer ${adminToken}` } });
  const persist2 = await req('/auth/me', { headers: { Authorization: `Bearer ${adminToken}` } });
  check('2nd call with same token → 200', persist2.status === 200);
  check('Same user returned', persist1.data?.data?.user?._id === persist2.data?.data?.user?._id);

  // ── 17. Cleanup test data ────────────────────────────────────────
  console.log('\n17. CLEANUP TEST DATA');
  const mongoUri = 'mongodb://127.0.0.1:27017/eventsphere';
  const mongoose = require('mongoose');
  await mongoose.connect(mongoUri);
  const db = mongoose.connection.db;
  const users = db.collection('users');
  const attProfiles = db.collection('attendeeprofiles');
  const exProfiles = db.collection('exhibitorprofiles');
  const testAttUser = await users.findOne({ email: testAttEmail });
  const testExUser = await users.findOne({ email: testExEmail });
  let attProfileDeleted = false, exProfileDeleted = false;
  if (testAttUser) {
    const ap = await attProfiles.deleteOne({ user: testAttUser._id });
    await users.deleteOne({ _id: testAttUser._id });
    attProfileDeleted = ap.deletedCount > 0;
  }
  if (testExUser) {
    const ep = await exProfiles.deleteOne({ user: testExUser._id });
    await users.deleteOne({ _id: testExUser._id });
    exProfileDeleted = ep.deletedCount > 0;
  }
  const afterAtt = await users.findOne({ email: testAttEmail });
  const afterEx = await users.findOne({ email: testExEmail });
  check('Attendee test user deleted', !afterAtt);
  check('Attendee profile deleted', attProfileDeleted);
  check('Exhibitor test user deleted', !afterEx);
  check('Exhibitor profile deleted', exProfileDeleted);
  await mongoose.disconnect();

  // ── Summary ──────────────────────────────────────────────────────
  console.log('\n════════════════════════════════════════');
  console.log(`  TOTAL: ${passed} PASSED, ${failed} FAILED`);
  console.log('════════════════════════════════════════\n');
  process.exit(failed > 0 ? 1 : 0);
}

run().catch(err => { console.error('Fatal:', err); process.exit(1); });
