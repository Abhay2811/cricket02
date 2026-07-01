import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LayoutDashboard, Users, UserCircle, Calendar, Wallet, Receipt, BarChart3, FileText, Bell, Goal } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import { setSidebarOpen } from '../../features/ui/uiSlice';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/teams', label: 'Teams', icon: Users },
  { to: '/players', label: 'Players', icon: UserCircle },
  { to: '/matches', label: 'Matches', icon: Calendar },
  { to: '/funds', label: 'Funds', icon: Wallet },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/statistics', label: 'Statistics', icon: BarChart3 },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/notifications', label: 'Notifications', icon: Bell },
];

export default function MobileSidebar() {
  const dispatch = useAppDispatch();
  const { sidebarOpen } = useAppSelector((s) => s.ui);

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => dispatch(setSidebarOpen(false))}
          />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-900 z-[60] shadow-xl lg:hidden"
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <Goal className="w-8 h-8 text-emerald-600" />
                <span className="font-bold text-lg text-gray-900 dark:text-white">Cricket Manager</span>
              </div>
              <button
                onClick={() => dispatch(setSidebarOpen(false))}
                className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => dispatch(setSidebarOpen(false))}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center h-11 mx-2 px-3 rounded-lg transition-all duration-200',
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    )
                  }
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span className="ml-3 text-sm font-medium">{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
