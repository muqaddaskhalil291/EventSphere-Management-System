import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ExhibitorSidebar } from '../components/exhibitor/ExhibitorSidebar';
import { ExhibitorHeader } from '../components/exhibitor/ExhibitorHeader';
import { ExhibitorProvider, useExhibitor } from '../context/ExhibitorContext';
import './ExhibitorLayout.css';

function ToastMessage() {
  const { toast } = useExhibitor();
  if (!toast) return null;
  return (
    <div className={`ex-toast ex-toast-${toast.type}`}>
      {toast.message}
    </div>
  );
}

function ExhibitorShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="ex-layout">
      <ExhibitorSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="ex-main">
        <ExhibitorHeader toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="ex-content">
          <Outlet />
        </main>
      </div>
      <ToastMessage />
    </div>
  );
}

export function ExhibitorLayout() {
  return (
    <ExhibitorProvider>
      <ExhibitorShell />
    </ExhibitorProvider>
  );
}
