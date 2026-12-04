export const exhibitorApplications = [
  {
    id: 'app_1',
    companyName: 'Quantum AI Systems',
    contactPerson: 'David Chen',
    email: 'david@quantumai.com',
    category: 'Technology',
    appliedEventId: '1', // TechExpo 2026
    applicationDate: '2026-08-10',
    status: 'Pending',
    phone: '+1 555-0100',
    website: 'https://quantumai.example.com',
    description: 'Leading provider of enterprise AI solutions and quantum computing infrastructure.',
    assignedBooth: null,
  },
  {
    id: 'app_2',
    companyName: 'MedTech Innovations',
    contactPerson: 'Sarah Jenkins',
    email: 'sarah.j@medtech.org',
    category: 'Healthcare',
    appliedEventId: '2', // Global Health Summit
    applicationDate: '2026-08-12',
    status: 'Approved',
    phone: '+44 20 7946 0958',
    website: 'https://medtech-innovations.example.org',
    description: 'Developing next-generation non-invasive surgical robots.',
    assignedBooth: 'B-102',
  },
  {
    id: 'app_3',
    companyName: 'EcoPower Solutions',
    contactPerson: 'Michael Chang',
    email: 'm.chang@ecopower.com',
    category: 'Sustainability',
    appliedEventId: '3', // Sustainability World Expo
    applicationDate: '2026-08-11',
    status: 'Pending',
    phone: '+49 30 123456',
    website: 'https://ecopower.example.com',
    description: 'Renewable energy storage systems for commercial applications.',
    assignedBooth: null,
  },
  {
    id: 'app_4',
    companyName: 'FinTrust Bank',
    contactPerson: 'Robert Mills',
    email: 'robert.mills@fintrust.com',
    category: 'Finance',
    appliedEventId: '4', // FinTech Innovation Forum
    applicationDate: '2026-08-05',
    status: 'Rejected',
    phone: '+65 6511 2233',
    website: 'https://fintrust.example.com',
    description: 'Traditional banking services looking to explore blockchain tech.',
    assignedBooth: null,
  },
];

export const mockBooths = [
  { id: 'b1', number: 'A-100', eventId: '1', status: 'Available', exhibitorId: null, type: 'Premium', size: '10x10' },
  { id: 'b2', number: 'A-101', eventId: '1', status: 'Occupied', exhibitorId: 'ex1', type: 'Premium', size: '10x10' },
  { id: 'b3', number: 'A-102', eventId: '1', status: 'Reserved', exhibitorId: 'ex2', type: 'Standard', size: '10x10' },
  { id: 'b4', number: 'B-100', eventId: '1', status: 'Available', exhibitorId: null, type: 'Standard', size: '5x5' },
  { id: 'b5', number: 'B-101', eventId: '1', status: 'Available', exhibitorId: null, type: 'Standard', size: '5x5' },
  { id: 'b6', number: 'B-102', eventId: '2', status: 'Occupied', exhibitorId: 'app_2', type: 'Premium', size: '20x20' },
  { id: 'b7', number: 'C-200', eventId: '2', status: 'Available', exhibitorId: null, type: 'Standard', size: '10x10' },
];

export const adminUser = {
  name: 'Alex Mercer',
  email: 'alex.admin@eventsphere.io',
  role: 'Super Admin',
  avatar: 'A',
};

export const notifications = [
  { id: 'n1', type: 'application', message: 'New exhibitor application from Quantum AI Systems.', date: '2026-08-10T14:30:00Z', read: false },
  { id: 'n2', type: 'system', message: 'Platform maintenance scheduled for Aug 15th.', date: '2026-08-09T09:00:00Z', read: true },
  { id: 'n3', type: 'event', message: 'TechExpo 2026 reached 10,000 registrations!', date: '2026-08-08T16:45:00Z', read: true },
];

export const analyticsData = {
  totalAttendees: 48500,
  averageEngagement: 76,
  totalBoothVisits: 112000,
  averageSessionAttendance: 340,
  
  // For charts
  engagementOverTime: [
    { name: 'Jan', val: 65 }, { name: 'Feb', val: 59 }, { name: 'Mar', val: 80 },
    { name: 'Apr', val: 81 }, { name: 'May', val: 56 }, { name: 'Jun', val: 95 },
  ],
  boothTraffic: [
    { name: 'TechExpo', visitors: 45000 },
    { name: 'Health Summit', visitors: 32000 },
    { name: 'Eco World', visitors: 15000 },
    { name: 'FinTech', visitors: 20000 },
  ],
  
  topBooths: [
    { id: 1, number: 'A-101', exhibitor: 'NovaTech Systems', visitors: 4520, engagement: 88 },
    { id: 2, number: 'P-05', exhibitor: 'CloudSphere Inc.', visitors: 4100, engagement: 82 },
    { id: 3, number: 'B-102', exhibitor: 'MedTech Innovations', visitors: 3800, engagement: 79 },
  ],
  
  popularSessions: [
    { id: 1, name: 'AI in Business: The Next Frontier', speaker: 'Panel', registrations: 1200, attendance: 1150, popularity: 96 },
    { id: 2, name: 'Precision Medicine', speaker: 'Prof. James Park', registrations: 950, attendance: 900, popularity: 95 },
    { id: 3, name: 'Future of Work Summit', speaker: 'Multiple', registrations: 1500, attendance: 1300, popularity: 87 },
  ]
};
