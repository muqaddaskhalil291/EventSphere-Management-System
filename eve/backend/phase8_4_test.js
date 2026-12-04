// =====================================================
// EventSphere Phase 8.4 Integration & Verification Suite
// Tests live MongoDB + Express API endpoints on port 5000
// Covers: Products, Staff, Bookmarks, Feedback, Messages,
// Notifications, Attendee Profile & RBAC Security
// =====================================================

const http = require('http');

const API_BASE = 'http://localhost:5000/api';

let adminToken = '';
let attendeeToken = '';
let exhibitorToken = '';
let attendeeId = '';
let exhibitorId = '';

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
  console.log(' EVENTSPHERE PHASE 8.4 REAL DATA INTEGRATION SUITE');
  console.log('====================================================\n');

  // 1. HEALTH & AUTH LOGINS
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
  })();

  await test('POST /api/auth/login - Attendee Login', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'jordan.mitchell@email.com',
      password: 'Attendee@1',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in attendee login');
    attendeeToken = res.body.token;
    attendeeId = res.body.data.user._id || res.body.data.user.id;
  })();

  await test('POST /api/auth/login - Exhibitor Login', async () => {
    const res = await req('POST', '/auth/login', {
      email: 'alex@novatech.io',
      password: 'Exhibitor@1',
    });
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.token, 'Missing token in exhibitor login');
    exhibitorToken = res.body.token;
    exhibitorId = res.body.data.user._id || res.body.data.user.id;
  })();

  // 2. EXHIBITOR PRODUCTS CRUD
  console.log('\n--- PART 1: Exhibitor Products CRUD ---');
  await test('POST /api/exhibitors/me/products - Create Product', async () => {
    const res = await req('POST', '/exhibitors/me/products', {
      name: 'NovaTech AI Enterprise Suite',
      category: 'Software',
      description: 'End-to-end AI platform with automated machine learning pipelines.',
      status: 'Active',
    }, exhibitorToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.product, 'Expected product in response');
    assert(res.body.data.product.name === 'NovaTech AI Enterprise Suite', 'Product name mismatch');
    testProductId = res.body.data.product._id;
  })();

  await test('GET /api/exhibitors/me/products - List Exhibitor Products', async () => {
    const res = await req('GET', '/exhibitors/me/products', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.products), 'Expected products array');
    const found = res.body.data.products.find(p => p._id === testProductId);
    assert(found, 'Created product not found in exhibitor products list');
  })();

  await test('PATCH /api/exhibitors/me/products/:id - Update Product', async () => {
    const res = await req('PATCH', `/exhibitors/me/products/${testProductId}`, {
      name: 'NovaTech AI Enterprise Suite v2.0',
      status: 'Active',
    }, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.product.name === 'NovaTech AI Enterprise Suite v2.0', 'Product name not updated');
  })();

  await test('DELETE /api/exhibitors/me/products/:id - Delete Product', async () => {
    const res = await req('DELETE', `/exhibitors/me/products/${testProductId}`, null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.status === 'success', 'Expected success status on delete');
  })();

  // 3. EXHIBITOR STAFF CRUD
  console.log('\n--- PART 2: Exhibitor Staff Management ---');
  await test('POST /api/exhibitors/me/staff - Add Staff Member', async () => {
    const res = await req('POST', '/exhibitors/me/staff', {
      name: 'Elena Rostova',
      role: 'Lead AI Engineer',
      email: 'elena@novatech.io',
      phone: '+1 555-0199',
      assignedEvent: 'TechExpo Global 2026',
      status: 'Active',
    }, exhibitorToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.staff, 'Expected staff object');
    assert(res.body.data.staff.name === 'Elena Rostova', 'Staff name mismatch');
    testStaffId = res.body.data.staff._id;
  })();

  await test('GET /api/exhibitors/me/staff - List Exhibitor Staff', async () => {
    const res = await req('GET', '/exhibitors/me/staff', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.staff), 'Expected staff array');
    const found = res.body.data.staff.find(s => s._id === testStaffId);
    assert(found, 'Created staff not found in list');
  })();

  await test('PATCH /api/exhibitors/me/staff/:id - Update Staff Member', async () => {
    const res = await req('PATCH', `/exhibitors/me/staff/${testStaffId}`, {
      role: 'Principal AI Architect',
    }, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.staff.role === 'Principal AI Architect', 'Staff role not updated');
  })();

  await test('DELETE /api/exhibitors/me/staff/:id - Remove Staff Member', async () => {
    const res = await req('DELETE', `/exhibitors/me/staff/${testStaffId}`, null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.status === 'success', 'Expected success status on staff deletion');
  })();

  // 4. ATTENDEE BOOKMARKS & FAVORITES
  console.log('\n--- PART 3: Attendee Bookmarks & Favorites ---');
  await test('GET /api/attendees/me/bookmarks - Fetch Bookmarks', async () => {
    const res = await req('GET', '/attendees/me/bookmarks', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.bookmarks, 'Expected bookmarks object');
    assert(Array.isArray(res.body.data.bookmarks.sessions), 'Expected sessions array');
    assert(Array.isArray(res.body.data.bookmarks.exhibitors), 'Expected exhibitors array');
  })();

  await test('POST /api/attendees/me/bookmarks/sessions/:id - Toggle Session Bookmark', async () => {
    const sessionId = 'ses_001';
    // Add bookmark
    const res1 = await req('POST', `/attendees/me/bookmarks/sessions/${sessionId}`, null, attendeeToken);
    assert(res1.status === 200, `Expected 200, got ${res1.status}`);
    assert(res1.body.data.bookmarks.sessions.includes(sessionId), 'Session should be in bookmarks');

    // Remove bookmark (toggle)
    const res2 = await req('POST', `/attendees/me/bookmarks/sessions/${sessionId}`, null, attendeeToken);
    assert(res2.status === 200, `Expected 200, got ${res2.status}`);
    assert(!res2.body.data.bookmarks.sessions.includes(sessionId), 'Session should be removed from bookmarks');
  })();

  await test('POST /api/attendees/me/bookmarks/exhibitors/:id - Toggle Exhibitor Favorite', async () => {
    const exhibitorKey = 'ex_001';
    // Add favorite
    const res1 = await req('POST', `/attendees/me/bookmarks/exhibitors/${exhibitorKey}`, null, attendeeToken);
    assert(res1.status === 200, `Expected 200, got ${res1.status}`);
    assert(res1.body.data.bookmarks.exhibitors.includes(exhibitorKey), 'Exhibitor should be in favorites');

    // Remove favorite (toggle)
    const res2 = await req('POST', `/attendees/me/bookmarks/exhibitors/${exhibitorKey}`, null, attendeeToken);
    assert(res2.status === 200, `Expected 200, got ${res2.status}`);
    assert(!res2.body.data.bookmarks.exhibitors.includes(exhibitorKey), 'Exhibitor should be removed from favorites');
  })();

  // 5. ATTENDEE PROFILE
  console.log('\n--- PART 4: Attendee Profile Management ---');
  await test('GET /api/attendees/me - Get Attendee Profile', async () => {
    const res = await req('GET', '/attendees/me', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.profile, 'Expected profile object');
  })();

  await test('PATCH /api/attendees/me - Update Attendee Profile', async () => {
    const res = await req('PATCH', '/attendees/me', {
      firstName: 'Jordan',
      lastName: 'Mitchell',
      jobTitle: 'Senior Innovation Director',
      organization: 'Apex Consulting Group',
      interests: ['AI & Machine Learning', 'Cloud Computing', 'Enterprise Software'],
    }, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.profile.jobTitle === 'Senior Innovation Director', 'Job title not updated');
    assert(res.body.data.profile.profileCompleted === true, 'ProfileCompleted should be true');
  })();

  // 6. FEEDBACK SYSTEM
  console.log('\n--- PART 5: Feedback System ---');
  await test('POST /api/feedback - Submit Feedback', async () => {
    const res = await req('POST', '/feedback', {
      type: 'general',
      rating: 5,
      comment: 'The EventSphere platform delivers a world-class conference experience!',
      isPublic: true,
    }, attendeeToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.feedback, 'Expected feedback object');
    assert(res.body.data.feedback.rating === 5, 'Rating mismatch');
    testFeedbackId = res.body.data.feedback._id;
  })();

  await test('GET /api/feedback/me - Get My Feedback (Attendee)', async () => {
    const res = await req('GET', '/feedback/me', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.feedback), 'Expected feedback array');
    const found = res.body.data.feedback.find(f => f._id === testFeedbackId);
    assert(found, 'Submitted feedback not found in attendee list');
  })();

  await test('GET /api/feedback - Admin List All Feedback', async () => {
    const res = await req('GET', '/feedback', null, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.feedback), 'Expected feedback array for admin');
    assert(res.body.total >= 1, 'Expected total count >= 1');
  })();

  await test('DELETE /api/feedback/:id - Admin Delete Feedback', async () => {
    const res = await req('DELETE', `/feedback/${testFeedbackId}`, null, adminToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.status === 'success', 'Expected success status on feedback deletion');
  })();

  // 7. REAL MESSAGING SYSTEM
  console.log('\n--- PART 6: Real Messaging System ---');
  await test('POST /api/messages - Send Message (Attendee -> Exhibitor)', async () => {
    const res = await req('POST', '/messages', {
      recipientId: exhibitorId,
      body: 'Hello! I would love to schedule a demo at Booth A-101.',
      subject: 'Demo Request',
    }, attendeeToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.message, 'Expected message object');
    assert(res.body.data.message.body === 'Hello! I would love to schedule a demo at Booth A-101.', 'Body mismatch');
  })();

  await test('GET /api/messages/conversations - List Conversations (Exhibitor)', async () => {
    const res = await req('GET', '/messages/conversations', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.conversations), 'Expected conversations array');
    assert(res.body.data.conversations.length >= 1, 'Expected at least 1 conversation');
  })();

  await test('GET /api/messages/conversation/:userId - Get Conversation Thread', async () => {
    const res = await req('GET', `/messages/conversation/${attendeeId}`, null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.messages), 'Expected messages array');
    assert(res.body.data.messages.length >= 1, 'Expected at least 1 message in thread');
  })();

  await test('GET /api/messages/unread-count - Get Unread Count', async () => {
    const res = await req('GET', '/messages/unread-count', null, exhibitorToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(typeof res.body.data.unreadCount === 'number', 'Expected unreadCount number');
  })();

  // 8. REAL NOTIFICATION SYSTEM
  console.log('\n--- PART 7: Notification System ---');
  await test('POST /api/notifications - Admin Broadcast Notification', async () => {
    const res = await req('POST', '/notifications', {
      userId: attendeeId,
      type: 'system',
      title: 'Welcome to EventSphere',
      message: 'Your registration is complete. Welcome to the conference portal!',
    }, adminToken);
    assert(res.status === 201, `Expected 201, got ${res.status}`);
    assert(res.body.data.notification, 'Expected notification object');
    testNotificationId = res.body.data.notification._id;
  })();

  await test('GET /api/notifications - Get Attendee Notifications', async () => {
    const res = await req('GET', '/notifications', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(Array.isArray(res.body.data.notifications), 'Expected notifications array');
    const found = res.body.data.notifications.find(n => n._id === testNotificationId);
    assert(found, 'Created notification not found in attendee list');
  })();

  await test('PATCH /api/notifications/:id/read - Mark Notification as Read', async () => {
    const res = await req('PATCH', `/notifications/${testNotificationId}/read`, null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.data.notification.isRead === true, 'Notification should be marked as read');
  })();

  await test('PATCH /api/notifications/mark-all-read - Mark All Read', async () => {
    const res = await req('PATCH', '/notifications/mark-all-read', null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.status === 'success', 'Expected success status on mark-all-read');
  })();

  await test('DELETE /api/notifications/:id - Delete Notification', async () => {
    const res = await req('DELETE', `/notifications/${testNotificationId}`, null, attendeeToken);
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(res.body.status === 'success', 'Expected success on delete notification');
  })();

  // 9. SECURITY & RBAC TESTS
  console.log('\n--- PART 8: RBAC & Security Enforcement ---');
  await test('Security: Attendee cannot access Exhibitor Products', async () => {
    const res = await req('GET', '/exhibitors/me/products', null, attendeeToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Exhibitor cannot access Attendee Bookmarks', async () => {
    const res = await req('GET', '/attendees/me/bookmarks', null, exhibitorToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Attendee cannot delete Feedback (Admin only)', async () => {
    const res = await req('DELETE', '/feedback/507f1f77bcf86cd799439011', null, attendeeToken);
    assert(res.status === 403, `Expected 403 Forbidden, got ${res.status}`);
  })();

  await test('Security: Unauthenticated request rejected on /api/messages', async () => {
    const res = await req('GET', '/messages/conversations');
    assert(res.status === 401, `Expected 401 Unauthorized, got ${res.status}`);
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
