import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RoleProtectedRoute } from './components/auth/RoleProtectedRoute';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';

// Admin
import { AdminLayout } from './layouts/AdminLayout';
import { Dashboard as AdminDashboard } from './pages/admin/Dashboard';
import { Events as AdminEvents } from './pages/admin/Events';
import { CreateEvent } from './pages/admin/CreateEvent';
import { EditEvent } from './pages/admin/EditEvent';
import { EventDetails as AdminEventDetails } from './pages/admin/EventDetails';
import { Exhibitors as AdminExhibitors } from './pages/admin/Exhibitors';
import { ExhibitorDetails as AdminExhibitorDetails } from './pages/admin/ExhibitorDetails';
import { BoothManagement as AdminBooths } from './pages/admin/BoothManagement';
import { ScheduleManagement } from './pages/admin/ScheduleManagement';
import { Analytics } from './pages/admin/Analytics';
import { Reports } from './pages/admin/Reports';
import { Notifications as AdminNotifications } from './pages/admin/Notifications';
import { Settings as AdminSettings } from './pages/admin/Settings';

// Exhibitor
import { ExhibitorLayout } from './layouts/ExhibitorLayout';
import { ExDashboard } from './pages/exhibitor/Dashboard';
import { ExMyEvents } from './pages/exhibitor/MyEvents';
import { ExBrowseEvents } from './pages/exhibitor/BrowseEvents';
import { ExEventDetail } from './pages/exhibitor/EventDetail';
import { ExApplyEvent } from './pages/exhibitor/ApplyEvent';
import { ExApplicationDetails } from './pages/exhibitor/ApplicationDetails';
import { ExBoothManagement } from './pages/exhibitor/BoothManagement';
import { ExBoothSelection } from './pages/exhibitor/BoothSelection';
import { ExCompanyProfile } from './pages/exhibitor/CompanyProfile';
import { ExProducts } from './pages/exhibitor/Products';
import { ExStaffManagement } from './pages/exhibitor/StaffManagement';
import { ExMessages } from './pages/exhibitor/Messages';
import { ExNotifications } from './pages/exhibitor/Notifications';
import { ExSettings } from './pages/exhibitor/Settings';

// Attendee
import { AttendeeLayout } from './layouts/AttendeeLayout';
import { AtDashboard } from './pages/attendee/Dashboard';
import { AtMyEvents } from './pages/attendee/MyEvents';
import { AtExploreEvents } from './pages/attendee/ExploreEvents';
import { AtEventDetail } from './pages/attendee/EventDetail';
import { AtEventRegistration } from './pages/attendee/EventRegistration';
import { AtExhibitors } from './pages/attendee/Exhibitors';
import { AtExhibitorProfile } from './pages/attendee/ExhibitorProfile';
import { AtFloorPlan } from './pages/attendee/FloorPlan';
import { AtSchedule } from './pages/attendee/Schedule';
import { AtSessionDetails } from './pages/attendee/SessionDetails';
import { AtBookmarks } from './pages/attendee/Bookmarks';
import { AtRegistrations } from './pages/attendee/Registrations';
import { AtMessages } from './pages/attendee/Messages';
import { AtNotifications } from './pages/attendee/Notifications';
import { AtFeedback } from './pages/attendee/Feedback';
import { AtSettings } from './pages/attendee/Settings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Admin Routes (Admin Only) */}
          <Route
            path="/admin"
            element={
              <RoleProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </RoleProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="events/create" element={<CreateEvent />} />
            <Route path="events/:id/edit" element={<EditEvent />} />
            <Route path="events/:id" element={<AdminEventDetails />} />
            <Route path="exhibitors" element={<AdminExhibitors />} />
            <Route path="exhibitors/:id" element={<AdminExhibitorDetails />} />
            <Route path="booths" element={<AdminBooths />} />
            <Route path="schedule" element={<ScheduleManagement />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="reports" element={<Reports />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Exhibitor Routes (Exhibitor Only) */}
          <Route
            path="/exhibitor"
            element={
              <RoleProtectedRoute allowedRoles={['exhibitor']}>
                <ExhibitorLayout />
              </RoleProtectedRoute>
            }
          >
            <Route index element={<ExDashboard />} />
            <Route path="events" element={<ExMyEvents />} />
            <Route path="browse-events" element={<ExBrowseEvents />} />
            <Route path="events/:id" element={<ExEventDetail />} />
            <Route path="events/:id/apply" element={<ExApplyEvent />} />
            <Route path="applications/:id" element={<ExApplicationDetails />} />
            <Route path="booth" element={<ExBoothManagement />} />
            <Route path="booth/select" element={<ExBoothSelection />} />
            <Route path="profile" element={<ExCompanyProfile />} />
            <Route path="products" element={<ExProducts />} />
            <Route path="staff" element={<ExStaffManagement />} />
            <Route path="messages" element={<ExMessages />} />
            <Route path="notifications" element={<ExNotifications />} />
            <Route path="settings" element={<ExSettings />} />
          </Route>

          {/* Attendee Routes (Attendee Only) */}
          <Route
            path="/attendee"
            element={
              <RoleProtectedRoute allowedRoles={['attendee']}>
                <AttendeeLayout />
              </RoleProtectedRoute>
            }
          >
            <Route index element={<AtDashboard />} />
            <Route path="events" element={<AtMyEvents />} />
            <Route path="explore-events" element={<AtExploreEvents />} />
            <Route path="events/:id" element={<AtEventDetail />} />
            <Route path="events/:id/register" element={<AtEventRegistration />} />
            <Route path="exhibitors" element={<AtExhibitors />} />
            <Route path="exhibitors/:id" element={<AtExhibitorProfile />} />
            <Route path="floor-plan" element={<AtFloorPlan />} />
            <Route path="schedule" element={<AtSchedule />} />
            <Route path="sessions/:id" element={<AtSessionDetails />} />
            <Route path="bookmarks" element={<AtBookmarks />} />
            <Route path="registrations" element={<AtRegistrations />} />
            <Route path="messages" element={<AtMessages />} />
            <Route path="notifications" element={<AtNotifications />} />
            <Route path="feedback" element={<AtFeedback />} />
            <Route path="settings" element={<AtSettings />} />
          </Route>

          {/* Public routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:id" element={<EventDetailPage />} />
          </Route>

          {/* Auth routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
