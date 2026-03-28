import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { ToastContainer } from '../ui/Toast';

export function AppShell() {
  return (
    <div className="h-full flex flex-col bg-bg-primary">
      <ToastContainer />
      <main className="flex-1 overflow-hidden pb-[72px]">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
