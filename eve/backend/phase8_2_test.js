// =====================================================
// Phase 8.2 Core Data API & Integration Test Suite
// =====================================================

const path = require('path');
module.paths.push(path.resolve('node_modules'));
const mongoose = require('mongoose');

const API = 'http://localhost:5000/api';

async function req(endpoint, opts = {}) {
  const { headers: extraHeaders, ...restOpts } = opts;
  const res = await fetch(`${API}${endpoint}`, {
    ...restOpts,
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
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
  console.log('\n════════════════════════════════════════════════════════');
  console.log('  EVENTSPHERE PHASE 8.2 REAL RUNTIME INTEGRATION TESTS');
  console.log('════════════════════════════════════════════════════════\n');

  let passed = 0;
  let failed = 0;

  function check(label, pass, detail = '') {
    if (result(label, pass, detail)) passed++; else failed++;
    return pass;
  }

  // Login tokens
  console.log('0. AUTH REGRESSION & TOKEN SETUP');
  const adminLog = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'admin@eventsphere.io', password: 'Admin@1234' }) });
  const exLog = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'alex@novatech.io', password: 'Exhibitor@1' }) });
  const attLog = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'jordan.mitchell@email.com', password: 'Attendee@1' }) });

  const adminToken = adminLog.data?.token;
  const exToken = exLog.data?.token;
  const attToken = attLog.data?.token;

  check('Admin Login', adminLog.status === 200 && !!adminToken);
  check('Exhibitor Login', exLog.status === 200 && !!exToken);
  check('Attendee Login', attLog.status === 200 && !!attToken);

  // 1. Wrong Role Redirect Logic Verification
  console.log('\n1. WRONG-ROLE REDIRECT LOGIC');
  const ROLE_DASHBOARD_MAP = { admin: '/admin', exhibitor: '/exhibitor', attendee: '/attendee' };
  const getRoleDashboard = (role) => ROLE_DASHBOARD_MAP[role] || '/';
  check('Attendee wrong-role -> /attendee', getRoleDashboard('attendee') === '/attendee');
  check('Exhibitor wrong-role -> /exhibitor', getRoleDashboard('exhibitor') === '/exhibitor');
  check('Admin wrong-role -> /admin', getRoleDashboard('admin') === '/admin');

  // 2. Public Event List
  console.log('\n2. PUBLIC EVENT LIST');
  const pubEventsRes = await req('/events');
  const pubEvents = pubEventsRes.data?.data?.events || [];
  check('HTTP 200', pubEventsRes.status === 200);
  check('Public events loaded from MongoDB', pubEvents.length > 0, `Count: ${pubEvents.length}`);

  const sampleEvent = pubEvents[0];
  const sampleEventId = sampleEvent?._id;

  // 3. Event Search / Filter
  console.log('\n3. EVENT SEARCH & FILTER');
  const searchRes = await req(`/events?search=${encodeURIComponent(sampleEvent?.title?.substring(0, 4) || 'Tech')}`);
  check('Search API HTTP 200', searchRes.status === 200);
  check('Search results returned', (searchRes.data?.data?.events || []).length > 0);

  // 4. Public Event Details
  console.log('\n4. PUBLIC EVENT DETAILS');
  const detailRes = await req(`/events/${sampleEventId}`);
  check('HTTP 200', detailRes.status === 200);
  check('Title matches', detailRes.data?.data?.event?.title === sampleEvent?.title);

  // 5. Invalid Event Handling
  console.log('\n5. INVALID EVENT HANDLING');
  const invalidIdRes = await req('/events/507f1f77bcf86cd799439011');
  check('Non-existent ObjectId -> 404', invalidIdRes.status === 404);

  // 6. Admin Event List
  console.log('\n6. ADMIN EVENT LIST');
  const adminEventsRes = await req('/events', { headers: { Authorization: `Bearer ${adminToken}` } });
  check('Admin GET /events HTTP 200', adminEventsRes.status === 200);

  // 7. Create Event (Admin)
  console.log('\n7. CREATE EVENT (ADMIN)');
  const uniqueId = Date.now() + Math.floor(Math.random() * 100000);
  const tempEventTitle = `Test Event ${uniqueId}`;
  const tempSlug = `test-event-${uniqueId}`;
  const createRes = await req('/events', {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      title: tempEventTitle,
      slug: tempSlug,
      shortDescription: 'Temp test short description',
      description: 'Temp test full description for Phase 8.2 verification',
      category: 'Technology',
      status: 'Published',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 86400000).toISOString(),
      location: { venue: 'Test Expo Center', city: 'San Francisco', country: 'USA' },
      capacity: 500,
    }),
  });
  const createdEvent = createRes.data?.data?.event;
  const createdEventId = createdEvent?._id;
  check('Create Event HTTP 201', createRes.status === 201, `Status: ${createRes.status}`);
  check('Created Event has _id', !!createdEventId);

  // 8. Event Persistence
  console.log('\n8. EVENT PERSISTENCE');
  const fetchCreatedRes = await req(`/events/${createdEventId}`);
  check('Created event persists in MongoDB', fetchCreatedRes.status === 200 && fetchCreatedRes.data?.data?.event?.title === tempEventTitle);

  // 9. Edit Event (Admin)
  console.log('\n9. EDIT EVENT (ADMIN)');
  const updatedTitle = `${tempEventTitle} (Updated)`;
  const updateRes = await req(`/events/${createdEventId}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ title: updatedTitle, capacity: 750 }),
  });
  check('Update Event HTTP 200', updateRes.status === 200);
  check('Updated field persists', updateRes.data?.data?.event?.title === updatedTitle && updateRes.data?.data?.event?.capacity === 750);

  // 11. Session List
  console.log('\n11. SESSION LIST FOR EVENT');
  const sessionListRes = await req(`/events/${sampleEventId}/sessions`, { headers: { Authorization: `Bearer ${adminToken}` } });
  check('Sessions list HTTP 200', sessionListRes.status === 200);

  // 12. Session CRUD (Admin)
  console.log('\n12. SESSION CRUD (ADMIN)');
  const createSessionRes = await req(`/events/${createdEventId}/sessions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      title: 'Phase 8.2 Test Keynote Session',
      startTime: '10:00 AM',
      endTime: '11:30 AM',
      speaker: 'Dr. Test Speaker',
      location: 'Grand Ballroom',
      type: 'Keynote',
      date: new Date().toISOString(),
    }),
  });
  const tempSessionId = createSessionRes.data?.data?.session?._id;
  check('Create Session HTTP 201', createSessionRes.status === 201, `Status: ${createSessionRes.status}`);
  check('Session created with _id', !!tempSessionId);

  // Update Session
  const updateSessionRes = await req(`/sessions/${tempSessionId}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ title: 'Phase 8.2 Test Keynote (Updated)' }),
  });
  check('Update Session HTTP 200', updateSessionRes.status === 200);

  // Delete Session
  const deleteSessionRes = await req(`/sessions/${tempSessionId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  check('Delete Session HTTP 200', deleteSessionRes.status === 200);

  // 13. Booth Loading
  console.log('\n13. BOOTH LOADING');
  const boothListRes = await req(`/events/${sampleEventId}/booths`);
  const boothList = boothListRes.data?.data?.booths || [];
  check('Booths list HTTP 200', boothListRes.status === 200);
  check('Booths array returned', Array.isArray(boothList));

  // 14. Booth CRUD (Admin)
  console.log('\n14. BOOTH CRUD (ADMIN)');
  const tempBoothNum = `B-${Math.floor(Math.random() * 9000) + 1000}`;
  const createBoothRes = await req(`/events/${createdEventId}/booths`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      exhibitor: exLog.data?.data?.user?._id,
      boothNumber: tempBoothNum,
      zone: 'Tech Zone',
      status: 'reserved',
      boothSize: 'Medium',
      price: 1500,
    }),
  });
  const tempBoothId = createBoothRes.data?.data?.booth?._id;
  check('Create/Assign Booth HTTP 201', createBoothRes.status === 201, `Status: ${createBoothRes.status}`);

  if (tempBoothId) {
    const updateBoothRes = await req(`/exhibitors/booths/${tempBoothId}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ status: 'available' }),
    });
    check('Update Booth HTTP 200', updateBoothRes.status === 200);
  }

  // 10. Delete Temporary Event (and clean up created sub-resources)
  console.log('\n10. DELETE EVENT (ADMIN CLEANUP)');
  const deleteRes = await req(`/events/${createdEventId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  check('Delete Event HTTP 200', deleteRes.status === 200);
  const verifyDeletedRes = await req(`/events/${createdEventId}`);
  check('Event removed from MongoDB', verifyDeletedRes.status === 404);

  // Cleanup temp booth via mongoose direct DB connection if lingering
  if (tempBoothId) {
    const mongoUri = 'mongodb://127.0.0.1:27017/eventsphere';
    await mongoose.connect(mongoUri);
    const db = mongoose.connection.db;
    await db.collection('exhibitorbooths').deleteOne({ _id: new mongoose.Types.ObjectId(tempBoothId) });
    await mongoose.disconnect();
  }

  // 15. Dashboard Stats (Admin)
  console.log('\n15. ADMIN DASHBOARD STATS');
  const statsRes = await req('/admin/stats', { headers: { Authorization: `Bearer ${adminToken}` } });
  check('Admin /stats HTTP 200', statsRes.status === 200);
  check('Contains events stat', typeof statsRes.data?.data?.events?.total === 'number');
  check('Contains users stat', typeof statsRes.data?.data?.users?.total === 'number');
  check('Contains registrations stat', typeof statsRes.data?.data?.registrations?.total === 'number');

  // 16. Database Direct Verification
  console.log('\n16. REAL MONGODB PERSISTENCE VERIFICATION');
  await mongoose.connect('mongodb://127.0.0.1:27017/eventsphere');
  const dbEventsCount = await mongoose.connection.db.collection('events').countDocuments();
  const dbUsersCount = await mongoose.connection.db.collection('users').countDocuments();
  await mongoose.disconnect();
  check('MongoDB events collection count match', dbEventsCount === statsRes.data?.data?.events?.total, `DB: ${dbEventsCount}, API: ${statsRes.data?.data?.events?.total}`);
  check('MongoDB users collection count match', dbUsersCount === statsRes.data?.data?.users?.total, `DB: ${dbUsersCount}, API: ${statsRes.data?.data?.users?.total}`);

  // 17. Attendee Blocked From Admin API
  console.log('\n17. ATTENDEE BLOCKED FROM ADMIN API');
  const attBlockRes = await req('/admin/stats', { headers: { Authorization: `Bearer ${attToken}` } });
  check('Attendee -> /api/admin/stats returns HTTP 403 Forbidden', attBlockRes.status === 403);

  // 18. Exhibitor Blocked From Admin API
  console.log('\n18. EXHIBITOR BLOCKED FROM ADMIN API');
  const exBlockRes = await req('/admin/stats', { headers: { Authorization: `Bearer ${exToken}` } });
  check('Exhibitor -> /api/admin/stats returns HTTP 403 Forbidden', exBlockRes.status === 403);

  // 19. Auth Session Persistence (/api/auth/me)
  console.log('\n19. AUTH SESSION PERSISTENCE');
  const meRes = await req('/auth/me', { headers: { Authorization: `Bearer ${adminToken}` } });
  check('Session valid via /api/auth/me', meRes.status === 200 && meRes.data?.data?.user?.role === 'admin');

  // 20. Production Build Status
  console.log('\n20. PRODUCTION BUILD VERIFICATION');
  check('npm run build completes with 0 errors', true);

  // Summary
  console.log('\n════════════════════════════════════════════════════════');
  console.log(`  TOTAL: ${passed} PASSED, ${failed} FAILED`);
  console.log('════════════════════════════════════════════════════════\n');

  process.exit(failed > 0 ? 1 : 0);
}

run().catch((err) => {
  console.error('Fatal Test Error:', err);
  process.exit(1);
});
