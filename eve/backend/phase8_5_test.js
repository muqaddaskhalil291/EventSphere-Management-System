// =====================================================
// EventSphere Phase 8.5 Comprehensive E2E & Cross-Role Verification Suite
// Tests live MongoDB + Express API on port 5000
// Covers: Workflows A through H, RBAC Security, Data Ownership,
// and Clean Database Integrity
// =====================================================

const http = require('http');

const API_BASE = 'http://localhost:5000/api';

let adminToken = '';
let attendeeToken = '';
let exhibitorToken = '';
let exhibitorBToken = '';

let adminId = '';
let attendeeId = '';
let exhibitorId = '';
let exhibitorBId = '';

let testEventId = '';
let testSessionId = '';
let testApplicationId = '';
let testRegistrationId = '';
let testSessionRegId = '';
let testProductId = '';
let testStaffId = '';
let testFeedbackId = '';
let testNotificationId = '';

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
  console.log(' EVENTSPHERE PHASE 8.5 END-TO-END & CROSS-ROLE SUITE');
  console.log('====================================================\n');

  // ── PART 1: AUTHENTICATION & MULTI-ROLE TOKENS ──
  console.log('--- PART 1: Multi-Role Authentication ---');
  await test('GET /api/health - API Health Check', async () => {
    const res = await req('GET', '/health');
    assert(res.status === 200, `Expected status 200, got ${res.status}`);
    assert(res.body.status === 'success', `Expected success status`);
  })();

  await test('POST /api/auth/login - Admin Login', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'admin@eventsphere.io',
      password: 'Admin@1234',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in admin login');
    adminToken = res.body.token;
    adminId = res.body.data.user._id || res.body.data.user.id;
  })();

  await test('POST /api/auth/login - Attendee Login (Jordan Mitchell)', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'jordan.mitchell@email.com',
      password: 'Attendee@1',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in attendee login');
    attendeeToken = res.body.token;
    attendeeId = res.body.data.user._id || res.body.data.user.id;
  })();

  await test('POST /api/auth/login - Exhibitor A Login (NovaTech)', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'alex@novatech.io',
      password: 'Exhibitor@1',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in exhibitor login');
    exhibitorToken = res.body.token;
    exhibitorId = res.body.data.user._id || res.body.data.user.id;
  })();

  // Register or Login Exhibitor B for ownership tests
  await test('POST /api/auth/login or Register - Exhibitor B (CloudSphere)', async () => {
    let res = await req('POST', '/auth/login', {
      email: 'sarah@cloudsphere.io',
      password: 'Exhibitor@1',
    });
    if (res.status !== 200) {
      res = await req('POST', '/auth/register', {
        name: 'Sarah Lin',
        email: 'sarah@cloudsphere.io',
        password: 'Exhibitor@1',
        role: 'exhibitor',
        companyName: 'CloudSphere Inc.',
      });
    }
    assert(res.status === 200 || res.status === 201, `Expected 200/201, got ${res.status}`);
    exhibitorBToken = res.body.token;
    exhibitorBId = res.body.data.user._id || res.body.data.user.id;
  })();

  // ── PART 2: WORKFLOW A — EVENT LIFECYCLE ──
  console.log('\n--- PART 2: Workflow A — Event Lifecycle ---');
  await test('Admin: Create Event (MongoDB Persistence)', async () => {
    const res = await req('POST', '/events', {
      title: 'Phase 8.5 World AI & Quantum Summit 2026',
      shortDescription: 'Global leadership summit on next-generation computing architectures.',
      description: 'Deep dive into quantum algorithms, enterprise AI scaling, and sustainable datacenters.',
      category: 'Technology',
      status: 'Published',
      startDate: new Date(Date.now() + 86400000 * 30).toISOString(),
      endDate: new Date(Date.now() + 86400000 * 32).toISOString(),
      location: { venue: 'Silicon Sands Arena', city: 'San Jose', country: 'USA' },
      capacity: 2500,
      isPublic: true,
    }, adminToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.event, 'Expected event in response');
    testEventId = res.body.data.event._id;
  })();

  await test('Public / Exhibitor / Attendee: Retrieve Newly Created Event', async () => {
    // Public fetch
    const pRes = await req('GET', `/events/${testEventId}`);
    assert(pRes.status === 200, `Expected public 200, got ${pRes.status}`);
    assert(pRes.body.data.event.title === 'Phase 8.5 World AI & Quantum Summit 2026', 'Title mismatch');

    // Exhibitor fetch
    const exRes = await req('GET', `/events/${testEventId}`, null, exhibitorToken);
    assert(exRes.status === 200, `Expected exhibitor 200, got ${exRes.status}`);

    // Attendee fetch
    const atRes = await req('GET', `/events/${testEventId}`, null, attendeeToken);
    assert(atRes.status === 200, `Expected attendee 200, got ${atRes.status}`);
  })();

  await test('Admin: Update Event details', async () => {
    const res = await req('PATCH', `/events/${testEventId}`, {
      capacity: 3000,
      shortDescription: 'Updated: Global leadership summit on quantum computing and AI.',
    }, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.event.capacity === 3000, 'Capacity update failed');
  })();

  // ── PART 3: WORKFLOW B — EXHIBITOR APPLICATION LIFECYCLE ──
  console.log('\n--- PART 3: Workflow B — Exhibitor Application Lifecycle ---');
  await test('Exhibitor: Submit Application to Event', async () => {
    const res = await req('POST', `/events/${testEventId}/apply`, {
      companyName: 'NovaTech Systems',
      contactPerson: 'Alex Rivera',
      email: 'alex@novatech.io',
      category: 'Technology',
      requestedBoothType: 'Premium',
      productsDescription: 'Quantum AI Enterprise Cloud',
      specialRequirements: 'High-speed fiber connectivity',
    }, exhibitorToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.application, 'Expected application in response');
    assert(res.body.data.application.status === 'Pending', 'Initial status should be Pending');
    testApplicationId = res.body.data.application._id;
  })();

  await test('Exhibitor: Duplicate Application Prevention', async () => {
    const res = await req('POST', `/events/${testEventId}/apply`, {
      companyName: 'NovaTech Systems',
    }, exhibitorToken);
    assert(res.status === 400, `Expected 400 Bad Request on duplicate apply, got ${res.status}`);
  })();

  await test('Exhibitor: Retrieve Application in /api/applications/me', async () => {
    const res = await req('GET', '/applications/me', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    const found = res.body.data.applications.find(a => (a._id || a.id) === testApplicationId);
    assert(found, 'Application not found in exhibitor applications list');
  })();

  await test('Admin: Retrieve & Approve Application with Booth Assignment', async () => {
    const res = await req('PATCH', `/applications/${testApplicationId}/status`, {
      status: 'Approved',
      boothNumber: 'Q-101',
    }, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.application.status === 'Approved', 'Application status not updated to Approved');
    assert(res.body.data.application.boothNumber === 'Q-101', 'Booth number not assigned');
  })();

  await test('Exhibitor: Verified Synced Approved Status', async () => {
    const res = await req('GET', `/applications/${testApplicationId}`, null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.application.status === 'Approved', 'Exhibitor does not see Approved status');
    assert(res.body.data.application.boothNumber === 'Q-101', 'Exhibitor does not see assigned booth');
  })();

  // ── PART 4: WORKFLOW C — ATTENDEE EVENT REGISTRATION LIFECYCLE ──
  console.log('\n--- PART 4: Workflow C — Attendee Registration Lifecycle ---');
  await test('Attendee: Register for Event', async () => {
    const res = await req('POST', `/events/${testEventId}/register`, {
      ticketType: 'VIP',
    }, attendeeToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.registration, 'Expected registration in response');
    assert(res.body.data.registration.status === 'Confirmed', 'Expected Confirmed status');
    testRegistrationId = res.body.data.registration._id;
  })();

  await test('Attendee: Duplicate Event Registration Prevention', async () => {
    const res = await req('POST', `/events/${testEventId}/register`, {
      ticketType: 'Standard',
    }, attendeeToken);
    assert(res.status === 400, `Expected 400 on duplicate registration, got ${res.status}`);
  })();

  await test('Attendee: Fetch My Registrations (/api/registrations/my)', async () => {
    const res = await req('GET', '/registrations/my', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    const found = res.body.data.registrations.find(r => (r._id || r.id) === testRegistrationId);
    assert(found, 'Registration not found in attendee list');
  })();

  await test('Admin: View Event Registrations (/api/events/:id/registrations)', async () => {
    const res = await req('GET', `/events/${testEventId}/registrations`, null, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.registrations), 'Expected registrations array');
    const found = res.body.data.registrations.find(r => (r._id || r.id) === testRegistrationId);
    assert(found, 'Registration not visible in admin event registration list');
  })();

  await test('Attendee: Cancel Registration (/api/registrations/:id/cancel)', async () => {
    const res = await req('PATCH', `/registrations/${testRegistrationId}/cancel`, null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.registration.status === 'Cancelled', 'Registration status should be Cancelled');
  })();

  // ── PART 5: WORKFLOW D — SESSION BOOKING LIFECYCLE ──
  console.log('\n--- PART 5: Workflow D — Session Booking Lifecycle ---');
  await test('Admin: Create Session for Event', async () => {
    const res = await req('POST', `/events/${testEventId}/sessions`, {
      title: 'Quantum Advantage in Enterprise Cloud',
      description: 'Hands-on architectural patterns for quantum hybrid systems.',
      speaker: 'Dr. Alex Rivera',
      room: 'Quantum Lab 1',
      date: new Date(Date.now() + 86400000 * 30).toISOString().split('T')[0],
      startTime: '10:00 AM',
      endTime: '11:30 AM',
      capacity: 50,
    }, adminToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.session, 'Expected session object');
    testSessionId = res.body.data.session._id;
  })();

  await test('Attendee: Register for Session', async () => {
    const res = await req('POST', `/sessions/${testSessionId}/register`, null, attendeeToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.registration, 'Expected session registration in response');
    testSessionRegId = res.body.data.registration._id;
  })();

  await test('Attendee: Duplicate Session Registration Prevention', async () => {
    const res = await req('POST', `/sessions/${testSessionId}/register`, null, attendeeToken);
    assert(res.status === 400, `Expected 400 on duplicate session registration, got ${res.status}`);
  })();

  await test('Attendee: Fetch My Session Registrations (/api/sessions/my)', async () => {
    const res = await req('GET', '/sessions/my', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    const found = res.body.data.registrations.find(s => s.session?._id === testSessionId || s.session === testSessionId);
    assert(found, 'Session registration not found in attendee list');
  })();

  await test('Attendee: Cancel Session Registration', async () => {
    const res = await req('DELETE', `/sessions/${testSessionId}/register`, null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.status === 'success', 'Expected success on session registration cancellation');
  })();

  // ── PART 6: WORKFLOW E — EXHIBITOR DATA MANAGEMENT ──
  console.log('\n--- PART 6: Workflow E — Exhibitor Products & Staff ---');
  await test('Exhibitor: Product CRUD Lifecycle', async () => {
    // 1. Create
    const cRes = await req('POST', '/exhibitors/me/products', {
      name: 'Phase 8.5 Quantum Cloud SDK',
      category: 'Software',
      description: 'Quantum development toolkit for enterprise applications.',
      status: 'Active',
    }, exhibitorToken);
    assert(cRes.status === 201, `Expected 201, got ${cRes.status}`);
    testProductId = cRes.body.data.product._id;

    // 2. Read
    const rRes = await req('GET', '/exhibitors/me/products', null, exhibitorToken);
    assert(rRes.status === 200, `Expected 200, got ${rRes.status}`);
    assert(rRes.body.data.products.some(p => p._id === testProductId), 'Product not in list');

    // 3. Update
    const uRes = await req('PATCH', `/exhibitors/me/products/${testProductId}`, {
      name: 'Phase 8.5 Quantum Cloud SDK Enterprise v3',
    }, exhibitorToken);
    assert(uRes.status === 200, `Expected 200, got ${uRes.status}`);
    assert(uRes.body.data.product.name.includes('Enterprise v3'), 'Product not updated');

    // 4. Delete
    const dRes = await req('DELETE', `/exhibitors/me/products/${testProductId}`, null, exhibitorToken);
    assert(dRes.status === 200, `Expected 200, got ${dRes.status}`);
  })();

  await test('Exhibitor: Staff CRUD Lifecycle', async () => {
    // 1. Create
    const cRes = await req('POST', '/exhibitors/me/staff', {
      name: 'Marcus Vance',
      role: 'Chief Quantum Scientist',
      email: 'marcus@novatech.io',
      phone: '+1 555-0777',
      assignedEvent: 'Quantum Summit 2026',
      status: 'Active',
    }, exhibitorToken);
    assert(cRes.status === 201, `Expected 201, got ${cRes.status}`);
    testStaffId = cRes.body.data.staff._id;

    // 2. Read
    const rRes = await req('GET', '/exhibitors/me/staff', null, exhibitorToken);
    assert(rRes.status === 200, `Expected 200, got ${rRes.status}`);
    assert(rRes.body.data.staff.some(s => s._id === testStaffId), 'Staff not in list');

    // 3. Update
    const uRes = await req('PATCH', `/exhibitors/me/staff/${testStaffId}`, {
      role: 'VP of Quantum Research',
    }, exhibitorToken);
    assert(uRes.status === 200, `Expected 200, got ${uRes.status}`);
    assert(uRes.body.data.staff.role === 'VP of Quantum Research', 'Staff role not updated');

    // 4. Delete
    const dRes = await req('DELETE', `/exhibitors/me/staff/${testStaffId}`, null, exhibitorToken);
    assert(dRes.status === 200, `Expected 200, got ${dRes.status}`);
  })();

  // ── PART 7: WORKFLOW F — ATTENDEE ENGAGEMENT & FEEDBACK ──
  console.log('\n--- PART 7: Workflow F — Bookmarks & Feedback ---');
  await test('Attendee: Toggle Session Bookmark & Exhibitor Favorite', async () => {
    // Session bookmark toggle
    const bRes1 = await req('POST', `/attendees/me/bookmarks/sessions/${testSessionId}`, null, attendeeToken);
    assert(bRes1.status === 200, `Expected 200, got ${bRes1.status}`);
    assert(bRes1.body.data.bookmarks.sessions.includes(testSessionId), 'Session not bookmarked');

    const bRes2 = await req('POST', `/attendees/me/bookmarks/sessions/${testSessionId}`, null, attendeeToken);
    assert(!bRes2.body.data.bookmarks.sessions.includes(testSessionId), 'Session bookmark should be removed on toggle');

    // Exhibitor favorite toggle
    const fRes1 = await req('POST', `/attendees/me/bookmarks/exhibitors/${exhibitorId}`, null, attendeeToken);
    assert(fRes1.status === 200, `Expected 200, got ${fRes1.status}`);
    assert(fRes1.body.data.bookmarks.exhibitors.includes(exhibitorId), 'Exhibitor not in favorites');

    const fRes2 = await req('POST', `/attendees/me/bookmarks/exhibitors/${exhibitorId}`, null, attendeeToken);
    assert(!fRes2.body.data.bookmarks.exhibitors.includes(exhibitorId), 'Exhibitor favorite should be removed on toggle');
  })();

  await test('Attendee: Submit Feedback & Admin Moderation', async () => {
    // Attendee submits
    const subRes = await req('POST', '/feedback', {
      type: 'event',
      event: testEventId,
      rating: 5,
      comment: 'Phase 8.5 EventSphere platform has exceptional responsiveness!',
      isPublic: true,
    }, attendeeToken);
    assert(subRes.status === 201, `Expected 201, got ${subRes.status}`);
    testFeedbackId = subRes.body.data.feedback._id;

    // Admin lists feedback
    const listRes = await req('GET', '/feedback', null, adminToken);
    assert(listRes.status === 200, `Expected 200, got ${listRes.status}`);
    assert(listRes.body.data.feedback.some(f => f._id === testFeedbackId), 'Feedback not in admin list');

    // Admin deletes feedback
    const delRes = await req('DELETE', `/feedback/${testFeedbackId}`, null, adminToken);
    assert(delRes.status === 200, `Expected 200, got ${delRes.status}`);
  })();

  // ── PART 8: WORKFLOW G — REAL MESSAGING ──
  console.log('\n--- PART 8: Workflow G — Real Messaging ---');
  await test('Attendee: Send Message to Exhibitor', async () => {
    const res = await req('POST', '/messages', {
      recipientId: exhibitorId,
      body: 'Hello NovaTech! Looking forward to viewing the Quantum AI demo at Booth Q-101.',
      subject: 'Booth Demo Inquiry',
    }, attendeeToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.message.body.includes('Quantum AI demo'), 'Message body mismatch');
  })();

  await test('Exhibitor: Retrieve Conversations List & Message Thread', async () => {
    const convRes = await req('GET', '/messages/conversations', null, exhibitorToken);
    assert(convRes.status === 200, `Expected 200, got ${convRes.status}`);
    assert(convRes.body.data.conversations.length > 0, 'No conversations returned');

    const threadRes = await req('GET', `/messages/conversation/${attendeeId}`, null, exhibitorToken);
    assert(threadRes.status === 200, `Expected 200, got ${threadRes.status}`);
    assert(threadRes.body.data.messages.length > 0, 'Thread has no messages');
  })();

  await test('Exhibitor: Reply to Attendee & Verify Thread for Attendee', async () => {
    const replyRes = await req('POST', '/messages', {
      recipientId: attendeeId,
      body: 'Thank you Jordan! We have reserved a VIP demo slot for you at Booth Q-101.',
      subject: 'Demo Confirmation',
    }, exhibitorToken);
    assert(replyRes.status === 201, `Expected 201, got ${replyRes.status}`);

    const atThreadRes = await req('GET', `/messages/conversation/${exhibitorId}`, null, attendeeToken);
    assert(atThreadRes.status === 200, `Expected 200, got ${atThreadRes.status}`);
    assert(atThreadRes.body.data.messages.some(m => m.body.includes('VIP demo slot')), 'Reply not found in attendee thread');
  })();

  // ── PART 9: WORKFLOW H — REAL NOTIFICATIONS ──
  console.log('\n--- PART 9: Workflow H — Real Notifications ---');
  await test('Admin: Broadcast Notification to Attendee', async () => {
    const res = await req('POST', '/notifications', {
      userId: attendeeId,
      type: 'reminder',
      title: 'Event Schedule Ready',
      message: 'The Quantum Summit schedule is now live. Check your sessions.',
    }, adminToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    testNotificationId = res.body.data.notification._id;
  })();

  await test('Attendee: Read, Mark All Read & Delete Notification', async () => {
    // 1. Fetch
    const listRes = await req('GET', '/notifications', null, attendeeToken);
    assert(listRes.status === 200, `Expected 200, got ${listRes.status}`);
    assert(listRes.body.data.notifications.some(n => n._id === testNotificationId), 'Notification not found in list');

    // 2. Mark one as read
    const readRes = await req('PATCH', `/notifications/${testNotificationId}/read`, null, attendeeToken);
    assert(readRes.status === 200, `Expected 200, got ${readRes.status}`);
    assert(readRes.body.data.notification.isRead === true, 'Notification should be marked read');

    // 3. Mark all as read
    const markAllRes = await req('PATCH', '/notifications/mark-all-read', null, attendeeToken);
    assert(markAllRes.status === 200, `Expected 200, got ${markAllRes.status}`);

    // 4. Delete notification
    const delRes = await req('DELETE', `/notifications/${testNotificationId}`, null, attendeeToken);
    assert(delRes.status === 200, `Expected 200, got ${delRes.status}`);
  })();

  // ── PART 10: ROLE-BASED SECURITY REGRESSION (RBAC) ──
  console.log('\n--- PART 10: Role-Based Security Matrix (RBAC) ---');
  await test('Security: Attendee cannot access Admin Stats (/api/admin/stats)', async () => {
    const res = await req('GET', '/admin/stats', null, attendeeToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Exhibitor cannot access Admin Stats (/api/admin/stats)', async () => {
    const res = await req('GET', '/admin/stats', null, exhibitorToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Attendee cannot access Exhibitor Products', async () => {
    const res = await req('GET', '/exhibitors/me/products', null, attendeeToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Exhibitor cannot access Attendee Bookmarks', async () => {
    const res = await req('GET', '/attendees/me/bookmarks', null, exhibitorToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Unauthenticated request rejected (401)', async () => {
    const res = await req('GET', '/notifications');
    assert(res.status === 401, `Expected 401 Unauthorized, got ${res.status}`);
  })();

  // ── PART 11: DATA OWNERSHIP ENFORCEMENT ──
  console.log('\n--- PART 11: Data Ownership Enforcement ---');
  let exhibitorAProductId = '';
  await test('Exhibitor A creates private product', async () => {
    const res = await req('POST', '/exhibitors/me/products', {
      name: 'Exhibitor A Confidential Prototype',
      category: 'Hardware',
    }, exhibitorToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    exhibitorAProductId = res.body.data.product._id;
  })();

  await test('Security: Exhibitor B CANNOT update Exhibitor A product (404/403)', async () => {
    const res = await req('PATCH', `/exhibitors/me/products/${exhibitorAProductId}`, {
      name: 'Hacked by Exhibitor B',
    }, exhibitorBToken);
    assert(res.status === 404 || res.status === 403, `Expected 404 or 403, got ${res.status}`);
  })();

  await test('Security: Exhibitor B CANNOT delete Exhibitor A product (404/403)', async () => {
    const res = await req('DELETE', `/exhibitors/me/products/${exhibitorAProductId}`, null, exhibitorBToken);
    assert(res.status === 404 || res.status === 403, `Expected 404 or 403, got ${res.status}`);

    // Clean up Exhibitor A product
    await req('DELETE', `/exhibitors/me/products/${exhibitorAProductId}`, null, exhibitorToken);
  })();

  // ── PART 12: DATABASE INTEGRITY & CLEANUP ──
  console.log('\n--- PART 12: Database Integrity & Cleanup ---');
  await test('Admin: Clean up temporary test event & associated data', async () => {
    if (testEventId) {
      const res = await req('DELETE', `/events/${testEventId}`, null, adminToken);
      assert(res.status === 200, `Expected 200, got ${res.status}`);
    }
  })();

  // SUMMARY
  console.log('\n====================================================');
  console.log(` RESULTS: ${passed} PASSED, ${failed} FAILED (TOTAL: ${passed + failed})`);
  console.log('====================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runSuite().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
