import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { eventService } from '../services/eventService';
import { boothService } from '../services/boothService';
import { sessionService } from '../services/sessionService';
import { applicationService } from '../services/applicationService';
import { exhibitors as initialExhibitors } from '../data/exhibitors';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [booths, setBooths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [applications, setApplications] = useState([]);

  // Fetch events from real backend
  const fetchEvents = useCallback(async () => {
    try {
      const res = await eventService.getAllEvents();
      setEvents(res.events || []);
    } catch (err) {
      console.error('AdminContext: Failed to fetch events from backend:', err);
      setError(err.message);
    }
  }, []);

  // Fetch applications from real backend
  const fetchApplications = useCallback(async () => {
    try {
      const realApps = await applicationService.getAllApplications().catch(() => null);
      if (realApps) {
        setApplications(realApps);
      }
    } catch (err) {
      console.error('AdminContext: Failed to fetch applications from backend:', err);
    }
  }, []);

  // Fetch booths for an event
  const fetchBoothsForEvent = useCallback(async (eventId) => {
    if (!eventId) return [];
    try {
      const bList = await boothService.getBoothsByEvent(eventId);
      setBooths(bList);
      return bList;
    } catch (err) {
      console.error(`AdminContext: Failed to fetch booths for event ${eventId}:`, err);
      return [];
    }
  }, []);

  useEffect(() => {
    async function init() {
      setLoading(true);
      await Promise.all([fetchEvents(), fetchApplications()]);
      setLoading(false);
    }
    init();
  }, [fetchEvents, fetchApplications]);

  // Events CRUD
  const addEvent = async (eventForm) => {
    const payload = {
      title: eventForm.title,
      shortDescription: eventForm.subtitle || eventForm.description,
      description: eventForm.fullDescription || eventForm.description,
      category: ['Technology', 'Healthcare', 'Finance', 'Sustainability', 'Education', 'Other'].includes(eventForm.category)
        ? eventForm.category
        : 'Other',
      status: eventForm.status === 'Upcoming' ? 'Published' : (['Draft', 'Published', 'Active', 'Completed', 'Cancelled'].includes(eventForm.status) ? eventForm.status : 'Draft'),
      startDate: eventForm.date ? new Date(eventForm.date).toISOString() : new Date().toISOString(),
      endDate: eventForm.endDate ? new Date(eventForm.endDate).toISOString() : (eventForm.date ? new Date(eventForm.date).toISOString() : new Date().toISOString()),
      location: {
        venue: eventForm.location || '',
        city: eventForm.city || '',
        country: eventForm.country || '',
      },
      capacity: eventForm.capacity ? Number(eventForm.capacity) : 1000,
      isPublic: true,
    };
    const created = await eventService.createEvent(payload);
    await fetchEvents();
    return created;
  };

  const updateEvent = async (updatedEvent) => {
    const id = updatedEvent._id || updatedEvent.id;
    const payload = {
      title: updatedEvent.title,
      shortDescription: updatedEvent.subtitle || updatedEvent.description,
      description: updatedEvent.fullDescription || updatedEvent.description,
      category: ['Technology', 'Healthcare', 'Finance', 'Sustainability', 'Education', 'Other'].includes(updatedEvent.category)
        ? updatedEvent.category
        : 'Other',
      status: updatedEvent.status === 'Upcoming' ? 'Published' : (['Draft', 'Published', 'Active', 'Completed', 'Cancelled'].includes(updatedEvent.status) ? updatedEvent.status : 'Draft'),
      startDate: updatedEvent.date ? new Date(updatedEvent.date).toISOString() : new Date().toISOString(),
      endDate: updatedEvent.endDate ? new Date(updatedEvent.endDate).toISOString() : new Date().toISOString(),
      location: {
        venue: updatedEvent.location || updatedEvent.venue || '',
        city: updatedEvent.city || '',
        country: updatedEvent.country || '',
      },
      capacity: updatedEvent.capacity ? Number(updatedEvent.capacity) : 1000,
    };
    const updated = await eventService.updateEvent(id, payload);
    await fetchEvents();
    return updated;
  };

  const deleteEvent = async (id) => {
    await eventService.deleteEvent(id);
    await fetchEvents();
  };

  // Applications CRUD
  const updateApplicationStatus = async (id, status, boothNumber = null) => {
    try {
      await applicationService.updateApplicationStatus(id, status, boothNumber);
    } catch (err) {
      console.warn('AdminContext: Real API update failed, updating local state fallback:', err);
    }
    setApplications(prev => prev.map((app) => (String(app.id) === String(id) || String(app._id) === String(id) ? { ...app, status, assignedBooth: boothNumber || app.assignedBooth } : app)));
  };

  // Booths CRUD
  const updateBooth = async (updatedBooth) => {
    const id = updatedBooth._id || updatedBooth.id;
    const updated = await boothService.updateBooth(id, updatedBooth);
    if (updatedBooth.eventId) {
      await fetchBoothsForEvent(updatedBooth.eventId);
    }
    return updated;
  };

  const assignBooth = async (boothId, exhibitorId) => {
    const targetBooth = booths.find((b) => String(b.id) === String(boothId));
    if (targetBooth) {
      await boothService.updateBooth(boothId, {
        exhibitor: exhibitorId,
        status: 'occupied',
      });
      if (targetBooth.eventId) {
        await fetchBoothsForEvent(targetBooth.eventId);
      }
    }
  };

  return (
    <AdminContext.Provider
      value={{
        events,
        loading,
        error,
        fetchEvents,
        addEvent,
        updateEvent,
        deleteEvent,
        applications,
        fetchApplications,
        updateApplicationStatus,
        booths,
        fetchBoothsForEvent,
        updateBooth,
        assignBooth,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
