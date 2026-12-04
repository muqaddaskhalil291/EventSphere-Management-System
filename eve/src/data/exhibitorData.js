// =====================================================
// EXHIBITOR MOCK DATA
// =====================================================

export const exhibitorProfile = {
  id: 'ex_001',
  companyName: 'NovaTech Systems',
  contactPerson: 'Alex Rivera',
  email: 'alex@novatech.io',
  phone: '+1 555-0201',
  website: 'https://novatech.io',
  industry: 'Technology',
  description: 'NovaTech Systems is a pioneer in enterprise software solutions, AI integration services, and cloud infrastructure. We deliver cutting-edge technology that transforms how businesses operate.',
  address: '500 Innovation Blvd, San Francisco, CA 94107',
  logo: 'N',
  founded: '2018',
  employees: '120–200',
};

export const exhibitorApplications = [
  {
    id: 'exa_1',
    eventId: '1',
    eventName: 'TechExpo Global 2026',
    eventDate: '2026-10-15',
    eventLocation: 'San Francisco Convention Center, USA',
    applicationDate: '2026-08-10',
    status: 'Approved',
    boothNumber: 'A-101',
    category: 'Technology',
    specialRequirements: 'Need 16A power socket and high-speed internet.',
    adminNote: 'Excellent application. Booth assigned in premium zone.',
  },
  {
    id: 'exa_2',
    eventId: '2',
    eventName: 'Global Health Summit 2026',
    eventDate: '2026-11-05',
    eventLocation: 'London ExCeL Centre, UK',
    applicationDate: '2026-08-12',
    status: 'Pending',
    boothNumber: null,
    category: 'Technology',
    specialRequirements: 'Demo station requiring 3 monitors.',
    adminNote: null,
  },
  {
    id: 'exa_3',
    eventId: '4',
    eventName: 'FinTech Innovation Forum 2026',
    eventDate: '2026-12-01',
    eventLocation: 'Marina Bay Sands, Singapore',
    applicationDate: '2026-07-28',
    status: 'Rejected',
    boothNumber: null,
    category: 'Technology',
    specialRequirements: '',
    adminNote: 'Category mismatch with event focus areas.',
  },
];

export const exhibitorBooths = [
  { id: 'b_001', eventId: '1', number: 'A-100', status: 'Available', type: 'Standard', size: '5x5', zone: 'Zone A', exhibitorId: null },
  { id: 'b_002', eventId: '1', number: 'A-101', status: 'MyBooth', type: 'Premium', size: '10x10', zone: 'Zone A', exhibitorId: 'ex_001' },
  { id: 'b_003', eventId: '1', number: 'A-102', status: 'Occupied', type: 'Standard', size: '5x5', zone: 'Zone A', exhibitorId: 'ex_003' },
  { id: 'b_004', eventId: '1', number: 'A-103', status: 'Occupied', type: 'Standard', size: '5x5', zone: 'Zone A', exhibitorId: 'ex_004' },
  { id: 'b_005', eventId: '1', number: 'B-100', status: 'Available', type: 'Standard', size: '5x5', zone: 'Zone B', exhibitorId: null },
  { id: 'b_006', eventId: '1', number: 'B-101', status: 'Reserved', type: 'Premium', size: '10x10', zone: 'Zone B', exhibitorId: 'ex_005' },
  { id: 'b_007', eventId: '1', number: 'B-102', status: 'Available', type: 'Standard', size: '5x5', zone: 'Zone B', exhibitorId: null },
  { id: 'b_008', eventId: '1', number: 'C-100', status: 'Available', type: 'Corner', size: '10x5', zone: 'Zone C', exhibitorId: null },
  { id: 'b_009', eventId: '2', number: 'H-100', status: 'Available', type: 'Standard', size: '5x5', zone: 'Hall 1', exhibitorId: null },
  { id: 'b_010', eventId: '2', number: 'H-101', status: 'Available', type: 'Premium', size: '10x10', zone: 'Hall 1', exhibitorId: null },
];

export const nearbyExhibitors = [
  {
    id: 'ex_003',
    companyName: 'CloudSphere Inc.',
    boothNumber: 'A-102',
    category: 'Cloud Services',
    description: 'Enterprise cloud migration and managed DevOps solutions.',
    contact: 'Sarah Lin',
  },
  {
    id: 'ex_004',
    companyName: 'DataMind Analytics',
    boothNumber: 'A-103',
    category: 'Data & AI',
    description: 'Business intelligence platforms powered by machine learning.',
    contact: 'James Okafor',
  },
];

export const exhibitorProducts = [
  {
    id: 'prod_1',
    name: 'NovaTech AI Suite',
    category: 'Software',
    description: 'Enterprise-grade AI platform for process automation and predictive analytics.',
    status: 'Active',
    image: null,
  },
  {
    id: 'prod_2',
    name: 'CloudDeploy Pro',
    category: 'Cloud Infrastructure',
    description: 'One-click cloud deployment and auto-scaling infrastructure management.',
    status: 'Active',
    image: null,
  },
  {
    id: 'prod_3',
    name: 'SecureID Gateway',
    category: 'Security',
    description: 'Enterprise identity management and zero-trust network access solutions.',
    status: 'Draft',
    image: null,
  },
];

export const exhibitorStaff = [
  {
    id: 'staff_1',
    name: 'Maria Santos',
    role: 'Sales Director',
    email: 'maria@novatech.io',
    phone: '+1 555-0210',
    assignedEvent: 'TechExpo Global 2026',
    status: 'Active',
  },
  {
    id: 'staff_2',
    name: 'Kevin Park',
    role: 'Technical Demo Lead',
    email: 'kevin@novatech.io',
    phone: '+1 555-0211',
    assignedEvent: 'TechExpo Global 2026',
    status: 'Active',
  },
  {
    id: 'staff_3',
    name: 'Priya Nair',
    role: 'Marketing Coordinator',
    email: 'priya@novatech.io',
    phone: '+1 555-0212',
    assignedEvent: 'Global Health Summit 2026',
    status: 'Active',
  },
];

export const exhibitorMessages = [
  {
    id: 'conv_1',
    contact: 'Event Organizer',
    contactRole: 'TechExpo Admin',
    avatar: 'E',
    lastMessage: 'Your booth setup instructions are ready.',
    timestamp: '2026-08-10T14:30:00Z',
    unread: true,
    messages: [
      { id: 'm1', from: 'them', text: 'Welcome to TechExpo 2026! We are delighted to have NovaTech Systems on board.', time: '2026-08-08T09:00:00Z' },
      { id: 'm2', from: 'me', text: 'Thank you! We are very excited to participate this year.', time: '2026-08-08T10:30:00Z' },
      { id: 'm3', from: 'them', text: 'Your booth setup instructions are ready. Please review the attached guidelines.', time: '2026-08-10T14:30:00Z' },
    ],
  },
  {
    id: 'conv_2',
    contact: 'EventSphere Support',
    contactRole: 'Support Team',
    avatar: 'S',
    lastMessage: 'Your ticket has been resolved.',
    timestamp: '2026-08-09T11:15:00Z',
    unread: false,
    messages: [
      { id: 'm4', from: 'me', text: 'Hello, I need help with my booth selection for TechExpo.', time: '2026-08-09T10:00:00Z' },
      { id: 'm5', from: 'them', text: 'Sure! You can select your booth from the Booth Management section. Let us know if you need further help.', time: '2026-08-09T10:45:00Z' },
      { id: 'm6', from: 'them', text: 'Your ticket has been resolved. Feel free to reach out again!', time: '2026-08-09T11:15:00Z' },
    ],
  },
];

export const exhibitorNotifications = [
  { id: 'en_1', type: 'approved', message: 'Your application for TechExpo Global 2026 has been approved!', date: '2026-08-10T09:00:00Z', read: false },
  { id: 'en_2', type: 'booth', message: 'Booth A-101 has been assigned to you for TechExpo Global 2026.', date: '2026-08-10T09:05:00Z', read: false },
  { id: 'en_3', type: 'message', message: 'New message from TechExpo Admin: Booth setup instructions ready.', date: '2026-08-10T14:30:00Z', read: false },
  { id: 'en_4', type: 'reminder', message: 'TechExpo Global 2026 starts in 65 days. Complete your booth setup!', date: '2026-08-11T08:00:00Z', read: true },
  { id: 'en_5', type: 'rejected', message: 'Your application for FinTech Innovation Forum 2026 was not approved.', date: '2026-08-08T16:00:00Z', read: true },
];
