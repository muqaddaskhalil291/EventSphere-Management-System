import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AttendeeProvider, useAttendee } from '../context/AttendeeContext';
import { AttendeeSidebar } from '../components/attendee/AttendeeSidebar';
import { AttendeeHeader } from '../components/attendee/AttendeeHeader';
import './AttendeeLayout.css';

function Toast() {
  const { toast } = useAttendee();
  if (!toast) return null;
  return <div className={`at-toast at-toast-${toast.type}`}>{toast.message}</div>;
}

function AttendeeShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="at-layout">
      <AttendeeSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="at-main">
        <AttendeeHeader toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="at-content"><Outlet /></main>
      </div>
      <Toast />
    </div>
  );
}

export function AttendeeLayout() {
  return (
    <AttendeeProvider>
      <AttendeeShell />
    </AttendeeProvider>
  );
}
