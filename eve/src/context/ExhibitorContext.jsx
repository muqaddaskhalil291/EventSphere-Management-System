import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  exhibitorProfile as initProfile,
  exhibitorApplications as initApps,
  exhibitorProducts as initProducts,
  exhibitorStaff as initStaff,
  exhibitorMessages as initMessages,
  exhibitorNotifications as initNotifications,
} from '../data/exhibitorData';
import { booths as centralBooths } from '../data/booths';
import { useAuth } from './AuthContext';
import { exhibitorService } from '../services/exhibitorService';
import { applicationService } from '../services/applicationService';
import { productService } from '../services/productService';
import { staffService } from '../services/staffService';
import { messageService } from '../services/messageService';
import { notificationService } from '../services/notificationService';

const ExhibitorContext = createContext();

export function ExhibitorProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(initProfile);
  const [applications, setApplications] = useState(initApps);
  const [booths, setBooths] = useState(
    centralBooths.map(b => ({
      ...b,
      status: b.exhibitorId === 'ex_001' ? 'MyBooth' : b.status === 'occupied' ? 'Occupied' : b.status === 'reserved' ? 'Reserved' : 'Available',
    }))
  );
  const [products, setProducts] = useState(initProducts);
  const [staff, setStaff] = useState(initStaff);
  const [messages, setMessages] = useState(initMessages);
  const [notifications, setNotifications] = useState(initNotifications);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Sync profile when authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      setProfile(prev => ({
        ...prev,
        companyName: prev.companyName || user.name,
        email: user.email || prev.email,
        contactPerson: user.name || prev.contactPerson,
      }));
    }
  }, [isAuthenticated, user]);

  // Load real data from backend when exhibitor is logged in
  const fetchExhibitorData = useCallback(async () => {
    if (!isAuthenticated || user?.role !== 'exhibitor') return;
    try {
      setLoading(true);
      const [realProfile, realApps, realProducts, realStaff] = await Promise.all([
        exhibitorService.getMyProfile().catch(() => null),
        applicationService.getMyApplications().catch(() => null),
        productService.getMyProducts().catch(() => null),
        staffService.getMyStaff().catch(() => null),
      ]);

      if (realProfile) setProfile(realProfile);
      if (realApps) setApplications(realApps);
      if (realProducts) setProducts(realProducts);
      if (realStaff) setStaff(realStaff);

      // Fetch real notifications
      try {
        const notifData = await notificationService.getMyNotifications();
        if (notifData.notifications && notifData.notifications.length > 0) {
          setNotifications(notifData.notifications);
        }
      } catch (e) { /* keep mock fallback */ }

      // Fetch real conversations
      try {
        const convos = await messageService.getConversations();
        if (convos && convos.length > 0) {
          setMessages(convos.map(c => ({
            id: c.conversationId || c._id,
            contact: c.sender?._id === user?._id ? c.recipient?.name : c.sender?.name,
            contactRole: c.sender?._id === user?._id ? c.recipient?.role : c.sender?.role,
            avatar: (c.sender?._id === user?._id ? c.recipient?.name : c.sender?.name || 'U').charAt(0).toUpperCase(),
            lastMessage: c.body,
            timestamp: c.createdAt,
            unread: !c.isRead && String(c.recipient?._id) === String(user?._id),
            recipientId: c.sender?._id === user?._id ? c.recipient?._id : c.sender?._id,
            messages: [],
          })));
        }
      } catch (e) { /* keep mock fallback */ }
    } catch (err) {
      console.error('ExhibitorContext: Error fetching exhibitor data:', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    fetchExhibitorData();
  }, [fetchExhibitorData]);

  // Profile
  const updateProfile = async (updated) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const saved = await exhibitorService.updateMyProfile(updated);
        setProfile(saved);
      } else {
        setProfile(updated);
      }
      showToast('Company profile updated successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to update profile.', 'error');
    }
  };

  // Applications
  const addApplication = async (app) => {
    const eventId = String(app.appliedEventId || app.eventId);
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const newApp = await applicationService.submitApplication(eventId, {
          companyName: app.companyName || profile.companyName,
          contactPerson: app.contactPerson || profile.contactPerson,
          email: app.email || profile.email,
          phone: app.phone || profile.phone,
          category: app.category || app.industry || profile.industry,
          requestedBoothType: app.requestedBoothType || app.boothCategory || 'Standard',
          productsDescription: app.productsDescription || app.description || profile.companyDescription,
          specialRequirements: app.specialRequirements || app.notes || '',
        });
        setApplications(prev => [newApp, ...prev.filter(a => String(a.eventId || a.appliedEventId) !== eventId)]);
      } else {
        setApplications(prev => [{ ...app, id: `exa_${Date.now()}`, status: 'Pending', boothNumber: null, applicationDate: new Date().toISOString().split('T')[0] }, ...prev]);
      }
      showToast('Application submitted! Status: Pending Review.');
    } catch (err) {
      showToast(err.message || 'Failed to submit application.', 'error');
    }
  };

  const withdrawApplication = async (id) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        await applicationService.withdrawApplication(id);
      }
      setApplications(prev => prev.filter(a => String(a.id) !== String(id) && String(a._id) !== String(id)));
      showToast('Application withdrawn.');
    } catch (err) {
      showToast(err.message || 'Failed to withdraw application.', 'error');
    }
  };

  // Booths
  const reserveBooth = (boothId) => {
    setBooths(booths.map(b => b.id === boothId ? { ...b, status: 'MyBooth', exhibitorId: 'ex_001' } : b));
    showToast('Booth reserved successfully!');
  };

  // Products — real API
  const addProduct = async (product) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const created = await productService.createProduct(product);
        setProducts(prev => [created, ...prev]);
      } else {
        setProducts(prev => [{ ...product, id: `prod_${Date.now()}` }, ...prev]);
      }
      showToast('Product added successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to add product.', 'error');
    }
  };

  const updateProduct = async (updated) => {
    const prodId = updated._id || updated.id;
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const saved = await productService.updateProduct(prodId, updated);
        setProducts(prev => prev.map(p => (String(p.id) === String(prodId) || String(p._id) === String(prodId)) ? saved : p));
      } else {
        setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
      }
      showToast('Product updated.');
    } catch (err) {
      showToast(err.message || 'Failed to update product.', 'error');
    }
  };

  const deleteProduct = async (id) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        await productService.deleteProduct(id);
      }
      setProducts(prev => prev.filter(p => String(p.id) !== String(id) && String(p._id) !== String(id)));
      showToast('Product removed.');
    } catch (err) {
      showToast(err.message || 'Failed to delete product.', 'error');
    }
  };

  // Staff — real API
  const addStaff = async (member) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const created = await staffService.createStaff(member);
        setStaff(prev => [created, ...prev]);
      } else {
        setStaff(prev => [{ ...member, id: `staff_${Date.now()}` }, ...prev]);
      }
      showToast('Staff member added!');
    } catch (err) {
      showToast(err.message || 'Failed to add staff member.', 'error');
    }
  };

  const updateStaff = async (updated) => {
    const staffId = updated._id || updated.id;
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const saved = await staffService.updateStaff(staffId, updated);
        setStaff(prev => prev.map(s => (String(s.id) === String(staffId) || String(s._id) === String(staffId)) ? saved : s));
      } else {
        setStaff(prev => prev.map(s => s.id === updated.id ? updated : s));
      }
      showToast('Staff member updated.');
    } catch (err) {
      showToast(err.message || 'Failed to update staff member.', 'error');
    }
  };

  const removeStaff = async (id) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        await staffService.deleteStaff(id);
      }
      setStaff(prev => prev.filter(s => String(s.id) !== String(id) && String(s._id) !== String(id)));
      showToast('Staff member removed.');
    } catch (err) {
      showToast(err.message || 'Failed to remove staff member.', 'error');
    }
  };

  // Messages — real API
  const fetchConversationMessages = async (convId) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        const conv = messages.find(c => c.id === convId);
        if (conv?.recipientId) {
          const thread = await messageService.getConversation(conv.recipientId);
          if (Array.isArray(thread)) {
            const formatted = thread.map(m => ({
              id: m._id || m.id,
              from: (m.sender?._id || m.sender) === user?._id ? 'me' : 'them',
              text: m.body,
              time: m.createdAt,
            }));
            setMessages(prev => prev.map(c => c.id === convId ? { ...c, messages: formatted, unread: false } : c));
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch exhibitor conversation messages:', err);
    }
  };

  const sendMessage = async (convId, text) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        // Find recipient from conversations
        const conv = messages.find(c => c.id === convId);
        if (conv?.recipientId) {
          await messageService.sendMessage(conv.recipientId, text);
        }
      }
      // Optimistic local update
      setMessages(prev => prev.map(conv =>
        conv.id === convId
          ? { ...conv, lastMessage: text, messages: [...(conv.messages || []), { id: `m_${Date.now()}`, from: 'me', text, time: new Date().toISOString() }] }
          : conv
      ));
    } catch (err) {
      showToast(err.message || 'Failed to send message.', 'error');
    }
  };

  // Notifications — real API
  const markNotificationRead = async (id) => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        await notificationService.markAsRead(id);
      }
      setNotifications(prev => prev.map(n => (String(n.id) === String(id) || String(n._id) === String(id)) ? { ...n, read: true, isRead: true } : n));
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      if (isAuthenticated && user?.role === 'exhibitor') {
        await notificationService.markAllAsRead();
      }
      setNotifications(prev => prev.map(n => ({ ...n, read: true, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err);
    }
  };

  return (
    <ExhibitorContext.Provider value={{
      profile, updateProfile,
      applications, addApplication, withdrawApplication,
      booths, reserveBooth,
      products, addProduct, updateProduct, deleteProduct,
      staff, addStaff, updateStaff, removeStaff,
      messages, sendMessage, fetchConversationMessages,
      notifications, markNotificationRead, markAllNotificationsRead,
      toast, showToast,
      loading,
      fetchExhibitorData,
    }}>
      {children}
    </ExhibitorContext.Provider>
  );
}

export function useExhibitor() {
  return useContext(ExhibitorContext);
}
