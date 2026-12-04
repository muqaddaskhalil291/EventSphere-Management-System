// =====================================================
// EventSphere Phase 8.3 Integration & Verification Suite
// Tests live MongoDB + Express API endpoints on port 5000
// =====================================================

const http = require('http');

const API_BASE = 'http://localhost:5000/api';

let adminToken = '';
let attendeeToken = '';
let exhibitorToken = '';

let testEventId = '';
let testSessionId = '';
let testRegistrationId = '';
let testApplicationId = '';
let testExhibitorProfileId = '';

let passed = 0;
let failed = 0;

function req(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(API_BASE + path);
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      headers,
    };

    const request = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    request.on('error', (err) => reject(err));
    if (body) request.write(JSON.stringify(body));
    request.end();
  });
}

function test(title, fn) {
  return async () => {
    try {
      await fn();
      console.log(`  ✅ [PASS] ${title}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${title}`);
      console.error(`     Error: ${err.message}`);
      failed++;
    }
  };
}

function assert(condition, message) {
  if (!condition) throw new Error(message || 'Assertion failed');
}

async function runSuite() {
  console.log('====================================================');
  console.log(' EVENTSPHERE PHASE 8.3 REAL API INTEGRATION SUITE');
  console.log('====================================================\n');

  // 1. HEALTH CHECK
  await test('GET /api/health - API Health Check', async () => {
    const res = await req('GET', '/health');
    assert(res.status === 200, `Expected status 200, got ${res.status}`);
    assert(res.body.status === 'success', `Expected success status`);
  })();

  // 2. AUTHENTICATION & TOKENS
  await test('POST /api/auth/login - Admin Login', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'admin@eventsphere.io',
      password: 'Admin@1234',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in login response');
    adminToken = res.body.token;
  })();

  await test('POST /api/auth/login - Attendee Login', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'jordan.mitchell@email.com',
      password: 'Attendee@1',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in login response');
    attendeeToken = res.body.token;
  })();

  await test('POST /api/auth/login - Exhibitor Login', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'alex@novatech.io',
      password: 'Exhibitor@1',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in login response');
    exhibitorToken = res.body.token;
  })();

  // FETCH TEST EVENT & SESSION
  await test('GET /api/events - Retrieve Target Event & Session for Testing', async () => {
    const res = await req('GET', '/events', null, adminToken);
    assert(res.status === 200, `Expected status 200, got ${res.status}`);
    const events = res.body.data.events;
    assert(events && events.length > 0, 'No events found in database');
    testEventId = events[0]._id;

    // Fetch sessions for this event
    const sRes = await req('GET', `/events/${testEventId}/sessions`, null, attendeeToken);
    assert(sRes.status === 200, `Expected status 200, got ${sRes.status}`);
    const sessions = sRes.body.data.sessions;

    if (!sessions || sessions.length === 0) {
      // Create a test session as admin
      const createSessRes = await req('POST', `/events/${testEventId}/sessions`, {
        title: 'Phase 8.3 Keynote Session',
        description: 'Test session for real API integration',
        speaker: 'Dr. Jane Smith',
        room: 'Auditorium A',
        date: new Date().toISOString().split('T')[0],
        startTime: '10:00 AM',
        endTime: '11:30 AM',
        capacity: 100,
      }, adminToken);
      assert(createSessRes.status === 201, `Failed to create session: ${createSessRes.status}`);
      testSessionId = createSessRes.body.data.session._id;
    } else {
      testSessionId = sessions[0]._id;
    }
  })();

  // 3. ATTENDEE EVENT REGISTRATION API
  await test('POST /api/events/:eventId/register - Attendee Event Registration', async () => {
    const res = await req('POST', `/events/${testEventId}/register`, {
      ticketType: 'VIP',
    }, attendeeToken);

    if (res.status === 400 && res.body.message?.includes('already registered')) {
      // Clean up previous registration for clean test
      const myRegs = await req('GET', '/registrations/my', null, attendeeToken);
      const existing = myRegs.body.data.registrations.find(r => (r.event._id || r.event) === testEventId);
      if (existing && existing.status !== 'Cancelled') {
        await req('PATCH', `/registrations/${existing._id}/cancel`, null, attendeeToken);
      }
      // Retry
      const retryRes = await req('POST', `/events/${testEventId}/register`, { ticketType: 'VIP' }, attendeeToken);
      assert(retryRes.status === 201, `Expected 201, got ${retryRes.status}: ${JSON.stringify(retryRes.body)}`);
      testRegistrationId = retryRes.body.data.registration._id;
    } else {
      assert(res.status === 201, `Expected 201, got ${res.status}: ${JSON.stringify(res.body)}`);
      testRegistrationId = res.body.data.registration._id;
    }
  })();

  await test('POST /api/events/:eventId/register - Duplicate Registration Prevention', async () => {
    const res = await req('POST', `/events/${testEventId}/register`, {
      ticketType: 'Standard Pass',
    }, attendeeToken);
    assert(res.status === 400, `Expected 400 for duplicate registration, got ${res.status}`);
  })();

  await test('GET /api/registrations/my - Fetch Attendee Registrations', async () => {
    const res = await req('GET', '/registrations/my', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.registrations), 'Expected array of registrations');
    assert(res.body.data.registrations.length > 0, 'Should return at least one registration');
  })();

  await test('GET /api/events/:eventId/registrations - Admin List Registrations', async () => {
    const res = await req('GET', `/events/${testEventId}/registrations`, null, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.registrations), 'Expected registrations list for event');
  })();

  await test('PATCH /api/registrations/:id/cancel - Cancel Registration', async () => {
    const res = await req('PATCH', `/registrations/${testRegistrationId}/cancel`, null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.registration.status === 'Cancelled', 'Status should be Cancelled');
  })();

  // 4. ATTENDEE SESSION REGISTRATION API
  await test('POST /api/sessions/:sessionId/register - Register for Session', async () => {
    const res = await req('POST', `/sessions/${testSessionId}/register`, null, attendeeToken);
    if (res.status === 400 && res.body.message?.includes('already registered')) {
      await req('DELETE', `/sessions/${testSessionId}/register`, null, attendeeToken);
      const retryRes = await req('POST', `/sessions/${testSessionId}/register`, null, attendeeToken);
      assert(retryRes.status === 201, `Expected 201, got ${retryRes.status}`);
    } else {
      assert(res.status === 201, `Expected 201, got ${res.status}: ${JSON.stringify(res.body)}`);
    }
  })();

  await test('POST /api/sessions/:sessionId/register - Session Duplicate Prevention', async () => {
    const res = await req('POST', `/sessions/${testSessionId}/register`, null, attendeeToken);
    assert(res.status === 400, `Expected 400 for duplicate session registration, got ${res.status}`);
  })();

  await test('GET /api/sessions/my - Get My Session Registrations', async () => {
    const res = await req('GET', '/sessions/my', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.registrations), 'Expected array of session registrations');
  })();

  await test('DELETE /api/sessions/:sessionId/register - Cancel Session Registration', async () => {
    const res = await req('DELETE', `/sessions/${testSessionId}/register`, null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
  })();

  // 5. EXHIBITOR PROFILE API
  await test('GET /api/exhibitors/me - Fetch Exhibitor Profile', async () => {
    const res = await req('GET', '/exhibitors/me', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.profile, 'Expected profile object');
    testExhibitorProfileId = res.body.data.profile._id;
  })();

  await test('PATCH /api/exhibitors/me - Update Exhibitor Profile', async () => {
    const res = await req('PATCH', '/exhibitors/me', {
      companyName: 'NovaTech Systems Global',
      companyDescription: 'Leading enterprise cloud & AI provider updated in Phase 8.3.',
      industry: 'Technology & AI',
      phone: '+1-555-0199',
    }, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.profile.companyName === 'NovaTech Systems Global', 'Company name not updated');
  })();

  await test('GET /api/exhibitors - List All Exhibitors (Public)', async () => {
    const res = await req('GET', '/exhibitors');
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.exhibitors), 'Expected array of exhibitors');
  })();

  await test('GET /api/exhibitors/:id - Get Single Exhibitor (Public)', async () => {
    const res = await req('GET', `/exhibitors/${testExhibitorProfileId}`);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.exhibitor.companyName === 'NovaTech Systems Global', 'Company name mismatch');
  })();

  // 6. EXHIBITOR APPLICATION API
  await test('POST /api/events/:eventId/apply - Submit Exhibitor Application', async () => {
    const res = await req('POST', `/events/${testEventId}/apply`, {
      companyName: 'NovaTech Systems Global',
      contactPerson: 'Alex Mercer',
      email: 'alex@novatech.io',
      phone: '+1-555-0199',
      category: 'Technology & AI',
      requestedBoothType: 'Premium Corner',
      productsDescription: 'Next-gen enterprise cloud platform demonstration.',
      specialRequirements: 'High-speed fiber ethernet & 220V power supply.',
    }, exhibitorToken);

    assert(res.status === 201, `Expected 201, got ${res.status}: ${JSON.stringify(res.body)}`);
    testApplicationId = res.body.data.application._id;
  })();

  await test('POST /api/events/:eventId/apply - Duplicate Application Prevention', async () => {
    const res = await req('POST', `/events/${testEventId}/apply`, {
      companyName: 'NovaTech Systems Global',
      category: 'Technology & AI',
    }, exhibitorToken);
    assert(res.status === 400, `Expected 400 for duplicate active application, got ${res.status}`);
  })();

  await test('GET /api/applications/me - Get Exhibitor Applications', async () => {
    const res = await req('GET', '/applications/me', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.applications), 'Expected applications array');
    assert(res.body.data.applications.length > 0, 'Expected at least one application');
  })();

  await test('GET /api/applications/:id - Get Application Details', async () => {
    const res = await req('GET', `/applications/${testApplicationId}`, null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.application.companyName === 'NovaTech Systems Global', 'Application company name mismatch');
  })();

  await test('GET /api/applications - Admin List All Applications', async () => {
    const res = await req('GET', '/applications', null, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.applications), 'Expected applications array for admin');
  })();

  await test('PATCH /api/applications/:id/status - Admin Approve Application', async () => {
    const res = await req('PATCH', `/applications/${testApplicationId}/status`, {
      status: 'Approved',
      boothNumber: 'A-101',
    }, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.application.status === 'Approved', 'Application status should be Approved');
    assert(res.body.data.application.boothNumber === 'A-101', 'Booth number should be assigned');
  })();

  await test('PATCH /api/applications/:id/withdraw - Withdraw Application', async () => {
    const res = await req('PATCH', `/applications/${testApplicationId}/withdraw`, null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.application.status === 'Withdrawn', 'Status should be Withdrawn');
  })();

  // 7. SECURITY & RBAC CHECKS
  await test('RBAC Security Check - Attendee forbidden from Admin route', async () => {
    const res = await req('GET', '/applications', null, attendeeToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('RBAC Security Check - Exhibitor forbidden from Registering as Attendee', async () => {
    const res = await req('POST', `/events/${testEventId}/register`, { ticketType: 'VIP' }, exhibitorToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  console.log('\n====================================================');
  console.log(` PHASE 8.3 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================\n');

  if (failed > 0) process.exit(1);
}

runSuite();
