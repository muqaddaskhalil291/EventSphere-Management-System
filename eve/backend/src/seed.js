// =====================================================
// Database Seeder — EventSphere
// Run: node src/seed.js
// =====================================================

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = require('./config/db');
const User = require('./models/User');
const AttendeeProfile = require('./models/AttendeeProfile');
const ExhibitorProfile = require('./models/ExhibitorProfile');
const ExhibitorBooth = require('./models/ExhibitorBooth');
const Event = require('./models/Event');
const Session = require('./models/Session');
const Registration = require('./models/Registration');
const Notification = require('./models/Notification');

const seed = async () => {
  try {
    await connectDB();
    console.log('🌱 Starting database seed...\n');

    // ── Clear existing data ──────────────────────────
    await Promise.all([
      User.deleteMany(),
      AttendeeProfile.deleteMany(),
      ExhibitorProfile.deleteMany(),
      ExhibitorBooth.deleteMany(),
      Event.deleteMany(),
      Session.deleteMany(),
      Registration.deleteMany(),
      Notification.deleteMany(),
    ]);
    console.log('🗑️  Cleared existing data');

    // ── Create Users ─────────────────────────────────
    const [admin, exhibitor1, exhibitor2, attendee1, attendee2] = await User.create([
      { name: 'Alex Mercer',     email: 'admin@eventsphere.io',      password: 'Admin@1234',   role: 'admin' },
      { name: 'Alex Rivera',     email: 'alex@novatech.io',          password: 'Exhibitor@1',  role: 'exhibitor' },
      { name: 'Priya Singh',     email: 'priya@medtech.com',         password: 'Exhibitor@2',  role: 'exhibitor' },
      { name: 'Jordan Mitchell', email: 'jordan.mitchell@email.com', password: 'Attendee@1',   role: 'attendee' },
      { name: 'Sam Nguyen',      email: 'sam.nguyen@email.com',      password: 'Attendee@2',   role: 'attendee' },
    ]);
    console.log('👤 Created users');

    // ── Exhibitor Profiles ───────────────────────────
    const [exProfile1, exProfile2] = await ExhibitorProfile.create([
      {
        user: exhibitor1._id,
        companyName: 'NovaTech Systems',
        companyDescription: 'Enterprise-grade AI platform and cloud infrastructure solutions for modern businesses.',
        industry: 'Technology',
        website: 'https://novatech.io',
        phone: '+1 555-0201',
        email: 'exhibit@novatech.io',
        contactPerson: 'Alex Rivera',
        city: 'San Francisco',
        country: 'USA',
        profileCompleted: true,
      },
      {
        user: exhibitor2._id,
        companyName: 'MedTech Innovations',
        companyDescription: 'Developing next-generation non-invasive surgical robotics and patient monitoring systems.',
        industry: 'Healthcare',
        website: 'https://medtech-innovations.com',
        phone: '+44 555-0192',
        email: 'expo@medtech-innovations.com',
        contactPerson: 'Priya Singh',
        city: 'London',
        country: 'UK',
        profileCompleted: true,
      },
    ]);
    console.log('🏢 Created exhibitor profiles');

    // ── Attendee Profiles ────────────────────────────
    await AttendeeProfile.create([
      {
        user: attendee1._id,
        firstName: 'Jordan', lastName: 'Mitchell',
        phone: '+1 555-0301', organization: 'Apex Consulting Group',
        jobTitle: 'Innovation Manager', industry: 'Consulting',
        interests: ['AI & Machine Learning', 'Cloud Computing', 'Digital Transformation'],
        profileCompleted: true,
      },
      {
        user: attendee2._id,
        firstName: 'Sam', lastName: 'Nguyen',
        phone: '+1 555-0402', organization: 'FutureTech Labs',
        jobTitle: 'Senior Engineer', industry: 'Technology',
        interests: ['Cloud Computing', 'Cybersecurity'],
        profileCompleted: true,
      },
    ]);
    console.log('👥 Created attendee profiles');

    // ── Events ───────────────────────────────────────
    const [event1, event2] = await Event.create([
      {
        title: 'TechExpo Global 2026',
        description: 'The world\'s largest technology and innovation exhibition bringing together 500+ exhibitors, 200+ speakers, and 50,000+ attendees from 80+ countries.',
        shortDescription: 'The world\'s largest tech & innovation exhibition.',
        category: 'Technology',
        status: 'Published',
        startDate: new Date('2026-09-15'),
        endDate: new Date('2026-09-17'),
        location: { venue: 'Dubai World Trade Centre', city: 'Dubai', country: 'UAE', address: 'Sheikh Zayed Rd, Dubai' },
        capacity: 50000,
        organizer: admin._id,
        registrationDeadline: new Date('2026-09-10'),
        tags: ['AI', 'Cloud', 'Cybersecurity', 'Innovation'],
        isPublic: true,
      },
      {
        title: 'Global Health Summit 2026',
        description: 'Premier healthcare innovation conference uniting medical professionals, researchers, and health tech companies to advance the future of medicine.',
        shortDescription: 'Premier healthcare innovation conference.',
        category: 'Healthcare',
        status: 'Published',
        startDate: new Date('2026-11-05'),
        endDate: new Date('2026-11-07'),
        location: { venue: 'London ExCeL Centre', city: 'London', country: 'UK', address: 'Royal Docks, London E16 1XL' },
        capacity: 15000,
        organizer: admin._id,
        registrationDeadline: new Date('2026-11-01'),
        tags: ['Healthcare', 'Genomics', 'MedTech', 'AI'],
        isPublic: true,
      },
    ]);
    console.log('📅 Created events');

    // ── Booths ───────────────────────────────────────
    await ExhibitorBooth.create([
      { event: event1._id, exhibitor: exhibitor1._id, exhibitorProfile: exProfile1._id, boothNumber: 'A-101', zone: 'Zone A', status: 'occupied', boothSize: 'Large', products: ['NovaTech AI Suite', 'CloudDeploy Pro', 'SecureID Gateway'] },
      { event: event2._id, exhibitor: exhibitor2._id, exhibitorProfile: exProfile2._id, boothNumber: 'B-102', zone: 'Zone B', status: 'occupied', boothSize: 'Medium', products: ['SurgiBot Pro', 'HealthMonitor AI'] },
    ]);
    console.log('🏪 Created booths');

    // ── Sessions ─────────────────────────────────────
    await Session.create([
      {
        event: event1._id,
        title: 'AI in Business: The Next Frontier',
        description: 'A panel of industry leaders discuss how artificial intelligence is reshaping enterprise operations.',
        type: 'Panel', topic: 'AI & Machine Learning',
        speaker: 'Panel Discussion', speakerBio: 'Led by CTO of GlobalTech and VP of AI Products at Apex Corp.',
        date: new Date('2026-09-15'), startTime: '10:00 AM', endTime: '11:30 AM',
        location: 'Main Stage Hall A', capacity: 2000, totalRegistrations: 1450,
      },
      {
        event: event1._id,
        title: 'Cloud-Native Architecture Workshop',
        description: 'An immersive workshop guiding developers through modern cloud-native design patterns.',
        type: 'Workshop', topic: 'Cloud Computing',
        speaker: 'Dr. Sofia Chen', speakerBio: 'Chief Cloud Architect at HorizonStack.',
        date: new Date('2026-09-15'), startTime: '01:00 PM', endTime: '03:00 PM',
        location: 'Workshop Room B3', capacity: 150, totalRegistrations: 120,
      },
      {
        event: event2._id,
        title: 'Precision Medicine & Genomics 2026',
        description: 'Exploring next-generation genomics tools transforming personalized medicine.',
        type: 'Keynote', topic: 'Healthcare Innovation',
        speaker: 'Prof. James Park', speakerBio: 'Director, Centre for Genomics at Oxford University.',
        date: new Date('2026-11-05'), startTime: '09:30 AM', endTime: '11:00 AM',
        location: 'Keynote Hall', capacity: 800, totalRegistrations: 620,
      },
    ]);
    console.log('🎤 Created sessions');

    // ── Registrations ────────────────────────────────
    await Registration.create([
      { event: event1._id, attendee: attendee1._id, status: 'Confirmed', ticketType: 'Standard' },
      { event: event2._id, attendee: attendee1._id, status: 'Confirmed', ticketType: 'Standard' },
      { event: event1._id, attendee: attendee2._id, status: 'Confirmed', ticketType: 'VIP' },
    ]);
    await Event.findByIdAndUpdate(event1._id, { totalRegistrations: 2 });
    await Event.findByIdAndUpdate(event2._id, { totalRegistrations: 1 });
    console.log('🎟️  Created registrations');

    // ── Notifications ────────────────────────────────
    await Notification.create([
      { user: attendee1._id, type: 'registration', title: 'Registration Confirmed', message: 'Your registration for TechExpo Global 2026 is confirmed!' },
      { user: attendee1._id, type: 'reminder',     title: 'Event Reminder',         message: 'TechExpo Global 2026 starts in 33 days. Review the schedule now!' },
      { user: exhibitor1._id, type: 'system',      title: 'Booth Assigned',          message: 'Your booth A-101 at TechExpo Global 2026 has been confirmed.' },
    ]);
    console.log('🔔 Created notifications');

    console.log('\n✅ Seed completed successfully!\n');
    console.log('Demo credentials:');
    console.log('  Admin:    admin@eventsphere.io     / Admin@1234');
    console.log('  Exhibitor: alex@novatech.io        / Exhibitor@1');
    console.log('  Attendee: jordan.mitchell@email.com / Attendee@1');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
};

seed();
