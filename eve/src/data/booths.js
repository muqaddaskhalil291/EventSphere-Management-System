// =====================================================
// CENTRALIZED BOOTH & FLOOR PLAN DATA
// =====================================================

export const booths = [
  { id: 'b_100', number: 'A-100', eventId: '1', status: 'available', exhibitorId: null, exhibitorName: null, type: 'Standard', size: '10x10', zone: 'Zone A', price: '$2,500' },
  { id: 'b_101', number: 'A-101', eventId: '1', status: 'occupied', exhibitorId: 'ex_001', exhibitorName: 'NovaTech Systems', type: 'Premium', size: '10x10', zone: 'Zone A', price: '$4,000' },
  { id: 'b_102', number: 'A-102', eventId: '1', status: 'occupied', exhibitorId: 'ex_003', exhibitorName: 'CloudSphere Inc.', type: 'Standard', size: '10x10', zone: 'Zone A', price: '$2,500' },
  { id: 'b_103', number: 'A-103', eventId: '1', status: 'occupied', exhibitorId: 'ex_004', exhibitorName: 'DataMind Analytics', type: 'Standard', size: '10x10', zone: 'Zone A', price: '$2,500' },
  { id: 'b_104', number: 'B-100', eventId: '1', status: 'available', exhibitorId: null, exhibitorName: null, type: 'Standard', size: '5x5', zone: 'Zone B', price: '$1,500' },
  { id: 'b_105', number: 'B-101', eventId: '1', status: 'reserved', exhibitorId: 'ex_005', exhibitorName: 'Quantum AI Systems', type: 'Premium', size: '10x10', zone: 'Zone B', price: '$3,500' },
  { id: 'b_106', number: 'B-102', eventId: '2', status: 'occupied', exhibitorId: 'ex_002', exhibitorName: 'MedTech Innovations', type: 'Premium', size: '20x20', zone: 'Zone B', price: '$5,000' },
  { id: 'b_107', number: 'C-100', eventId: '1', status: 'available', exhibitorId: null, exhibitorName: null, type: 'Corner', size: '10x5', zone: 'Zone C', price: '$2,000' },
  { id: 'b_108', number: 'H-100', eventId: '2', status: 'available', exhibitorId: null, exhibitorName: null, type: 'Standard', size: '5x5', zone: 'Hall 1', price: '$1,800' },
  { id: 'b_109', number: 'H-101', eventId: '2', status: 'available', exhibitorId: null, exhibitorName: null, type: 'Premium', size: '10x10', zone: 'Hall 1', price: '$3,200' },
];
