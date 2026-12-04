const mongoose = require('mongoose');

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

async function run() {
  // Login as admin
  const adminLog = await req('/auth/login', { method: 'POST', body: JSON.stringify({ email: 'admin@eventsphere.io', password: 'Admin@1234' }) });
  const adminToken = adminLog.data?.token;
  console.log('Admin token:', adminToken ? 'OK' : 'FAILED');

  const uniqueId = Date.now() + Math.floor(Math.random() * 100000);
  const payload = {
    title: `Test Event ${uniqueId}`,
    slug: `test-event-${uniqueId}`,
    shortDescription: 'Temp test short description',
    description: 'Temp test full description for Phase 8.2 verification',
    category: 'Technology',
    status: 'Published',
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 86400000).toISOString(),
    location: { venue: 'Test Expo Center', city: 'San Francisco', country: 'USA' },
    capacity: 500,
  };
  console.log('Payload:', JSON.stringify(payload));

  const createRes = await req('/events', {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify(payload),
  });
  console.log('Create status:', createRes.status);
  console.log('Create data:', JSON.stringify(createRes.data, null, 2));

  // Cleanup if created
  if (createRes.data?.data?.event?._id) {
    const delRes = await req(`/events/${createRes.data.data.event._id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    console.log('Delete status:', delRes.status);
  }
}

run().catch(console.error);
