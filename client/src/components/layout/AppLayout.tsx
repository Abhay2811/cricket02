import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileSidebar from './MobileSidebar';
import { useAppSelector } from '../../hooks/useRedux';
import { cn } from '../../lib/utils';

export default function AppLayout() {
  const { sidebarOpen } = useAppSelector((s) => s.ui);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <MobileSidebar />
      <div className={cn(
        'transition-all duration-300',
        sidebarOpen ? 'ml-[260px]' : 'ml-[72px]'
      )}>
        <Header />
        <main className="p-4 lg:p-6 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
