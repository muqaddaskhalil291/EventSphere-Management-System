import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  attendeeProfile as initProfile,
  attendeeRegistrations as initRegs,
  attendeeBookmarks as initBookmarks,
  attendeeSessionRegistrations as initSessRegs,
  attendeeMessages as initMessages,
  attendeeNotifications as initNotifs,
} from '../data/attendeeData';
import { sessions as centralSessions } from '../data/sessions';
import { useAuth } from './AuthContext';
import { registrationService } from '../services/registrationService';
import { sessionRegistrationService } from '../services/sessionRegistrationService';
import { attendeeProfileService } from '../services/attendeeProfileService';
import { bookmarkService } from '../services/bookmarkService';
import { messageService } from '../services/messageService';
import { notificationService } from '../services/notificationService';

const AttendeeContext = createContext();

export function AttendeeProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(initProfile);
  const [registrations, setRegistrations] = useState(initRegs);
  const [sessions] = useState(centralSessions);
  const [bookmarks, setBookmarks] = useState(initBookmarks);
  const [sessionRegistrations, setSessionRegistrations] = useState(initSessRegs);
  const [messages, setMessages] = useState(initMessages);
  const [notifications, setNotifications] = useState(initNotifs);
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
        fullName: user.name || prev.fullName,
        firstName: user.name ? user.name.split(' ')[0] : prev.firstName,
        lastName: user.name ? user.name.split(' ').slice(1).join(' ') : prev.lastName,
        email: user.email || prev.email,
        role: user.role || prev.role,
      }));
    }
  }, [isAuthenticated, user]);

  // Load real data from backend when attendee is logged in
  const fetchAttendeeData = useCallback(async () => {
    if (!isAuthenticated || user?.role !== 'attendee') return;
    try {
      setLoading(true);
      const [realRegs, realSessRegs, realProfile, realBookmarks] = await Promise.all([
        registrationService.getMyRegistrations().catch(() => null),
        sessionRegistrationService.getMySessionRegistrations().catch(() => null),
        attendeeProfileService.getMyProfile().catch(() => null),
        bookmarkService.getMyBookmarks().catch(() => null),
      ]);

      if (realRegs) setRegistrations(realRegs);
      if (realSessRegs) setSessionRegistrations(realSessRegs);
      if (realProfile) setProfile(realProfile);
      if (realBookmarks) setBookmarks(realBookmarks);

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
      console.error('AttendeeContext: Error fetching attendee data from backend:', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    fetchAttendeeData();
  }, [fetchAttendeeData]);

  // Profile — real API
  const updateProfile = async (updated) => {
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        const saved = await attendeeProfileService.updateMyProfile(updated);
        setProfile(saved);
      } else {
        setProfile(updated);
      }
      showToast('Profile updated successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to update profile.', 'error');
    }
  };

  // Event Registration
  const registerForEvent = async (eventData) => {
    const eventId = String(eventData.eventId || eventData.id || eventData._id);
    const exists = registrations.find(r => String(r.eventId) === eventId && r.status !== 'Cancelled');
    if (exists) { showToast('Already registered for this event.', 'info'); return; }

    try {
      if (isAuthenticated && user?.role === 'attendee') {
        const newReg = await registrationService.registerForEvent(eventId, eventData.ticketType || 'Standard');
        setRegistrations(prev => [newReg, ...prev.filter(r => String(r.eventId) !== eventId)]);
      } else {
        setRegistrations(prev => [{
          ...eventData,
          id: `reg_${Date.now()}`,
          eventId,
          registrationDate: new Date().toISOString().split('T')[0],
          status: 'Confirmed',
          registrationCode: `EVT-${Math.floor(Math.random() * 9000) + 1000}-JM`,
        }, ...prev]);
      }
      showToast('Registration confirmed! 🎉');
    } catch (err) {
      showToast(err.message || 'Registration failed.', 'error');
    }
  };

  const cancelRegistration = async (id) => {
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        await registrationService.cancelRegistration(id);
      }
      setRegistrations(prev => prev.map(r => String(r.id) === String(id) || String(r._id) === String(id) ? { ...r, status: 'Cancelled' } : r));
      showToast('Registration cancelled.', 'info');
    } catch (err) {
      showToast(err.message || 'Failed to cancel registration.', 'error');
    }
  };

  // Session Registration
  const registerForSession = async (sessionId) => {
    const sessIdStr = String(sessionId);
    const isAlready = sessionRegistrations.some(s => (typeof s === 'string' ? s === sessIdStr : String(s.sessionId) === sessIdStr || String(s.session?.id) === sessIdStr));
    if (isAlready) {
      showToast('Already registered for this session.', 'info'); return;
    }

    try {
      if (isAuthenticated && user?.role === 'attendee') {
        const newSessReg = await sessionRegistrationService.registerForSession(sessionId);
        setSessionRegistrations(prev => [...prev, newSessReg]);
      } else {
        setSessionRegistrations(prev => [...prev, sessionId]);
      }
      showToast('Session registration confirmed!');
    } catch (err) {
      showToast(err.message || 'Session registration failed.', 'error');
    }
  };

  const cancelSessionRegistration = async (sessionId) => {
    const sessIdStr = String(sessionId);
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        await sessionRegistrationService.cancelSessionRegistration(sessionId);
      }
      setSessionRegistrations(prev => prev.filter(s => typeof s === 'string' ? s !== sessIdStr : String(s.sessionId) !== sessIdStr && String(s.session?.id) !== sessIdStr));
      showToast('Session registration cancelled.', 'info');
    } catch (err) {
      showToast(err.message || 'Failed to cancel session registration.', 'error');
    }
  };

  // Session Bookmarks — real API
  const toggleSessionBookmark = async (sessionId) => {
    const isBookmarked = bookmarks.sessions.includes(sessionId);
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        const updated = await bookmarkService.toggleSessionBookmark(sessionId);
        setBookmarks(updated);
      } else {
        setBookmarks(prev => ({
          ...prev,
          sessions: isBookmarked
            ? prev.sessions.filter(id => id !== sessionId)
            : [...prev.sessions, sessionId],
        }));
      }
      showToast(isBookmarked ? 'Bookmark removed.' : 'Session bookmarked!', isBookmarked ? 'info' : 'success');
    } catch (err) {
      showToast(err.message || 'Failed to toggle bookmark.', 'error');
    }
  };

  // Exhibitor Favorites — real API
  const toggleExhibitorFavorite = async (exhibitorId) => {
    const isFav = bookmarks.exhibitors.includes(exhibitorId);
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        const updated = await bookmarkService.toggleExhibitorFavorite(exhibitorId);
        setBookmarks(updated);
      } else {
        setBookmarks(prev => ({
          ...prev,
          exhibitors: isFav
            ? prev.exhibitors.filter(id => id !== exhibitorId)
            : [...prev.exhibitors, exhibitorId],
        }));
      }
      showToast(isFav ? 'Removed from favorites.' : 'Exhibitor added to favorites!', isFav ? 'info' : 'success');
    } catch (err) {
      showToast(err.message || 'Failed to toggle favorite.', 'error');
    }
  };

  // Messages — real API
  const fetchConversationMessages = async (convId) => {
    try {
      if (isAuthenticated && user?.role === 'attendee') {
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
      console.error('Failed to fetch conversation messages:', err);
    }
  };

  const sendMessage = async (convId, text) => {
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        const conv = messages.find(c => c.id === convId);
        if (conv?.recipientId) {
          await messageService.sendMessage(conv.recipientId, text);
        }
      }
      // Optimistic local update
      setMessages(prev => prev.map(conv =>
        conv.id === convId
          ? {
              ...conv,
              lastMessage: text,
              unread: false,
              messages: [...(conv.messages || []), { id: `am_${Date.now()}`, from: 'me', text, time: new Date().toISOString() }]
            }
          : conv
      ));
    } catch (err) {
      showToast(err.message || 'Failed to send message.', 'error');
    }
  };

  // Notifications — real API
  const markRead = async (id) => {
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        await notificationService.markAsRead(id);
      }
      setNotifications(prev => prev.map(n => (String(n.id) === String(id) || String(n._id) === String(id)) ? { ...n, read: true, isRead: true } : n));
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const markAllRead = async () => {
    try {
      if (isAuthenticated && user?.role === 'attendee') {
        await notificationService.markAllAsRead();
      }
      setNotifications(prev => prev.map(n => ({ ...n, read: true, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err);
    }
  };

  const isRegisteredForEvent = (eventId) => registrations.some(r => String(r.eventId) === String(eventId) && r.status !== 'Cancelled');
  const isRegisteredForSession = (sessionId) => {
    const sId = String(sessionId);
    return sessionRegistrations.some(s => typeof s === 'string' ? s === sId : String(s.sessionId) === sId || String(s.session?.id) === sId);
  };
  const isSessionBookmarked = (sessionId) => bookmarks.sessions.includes(sessionId);
  const isExhibitorFavorite = (exhibitorId) => bookmarks.exhibitors.includes(exhibitorId);
  const unreadNotifCount = notifications.filter(n => !n.read && !n.isRead).length;

  return (
    <AttendeeContext.Provider value={{
      profile, updateProfile,
      registrations, registerForEvent, cancelRegistration,
      sessions, sessionRegistrations, registerForSession, cancelSessionRegistration, isRegisteredForSession,
      bookmarks, toggleSessionBookmark, toggleExhibitorFavorite,
      isSessionBookmarked, isExhibitorFavorite,
      messages, sendMessage, fetchConversationMessages,
      notifications, markRead, markAllRead, unreadNotifCount,
      toast, showToast,
      isRegisteredForEvent,
      loading,
      fetchAttendeeData,
    }}>
      {children}
    </AttendeeContext.Provider>
  );
}

export function useAttendee() {
  return useContext(AttendeeContext);
}
