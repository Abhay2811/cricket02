import { useAppSelector } from '../../hooks/useRedux';
import { Bell, Moon, Sun, Menu } from 'lucide-react';
import { useAppDispatch } from '../../hooks/useRedux';
import { setTheme, toggleSidebar } from '../../features/ui/uiSlice';

export default function Header() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);
  const { theme } = useAppSelector((s) => s.ui);

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Welcome back, {user?.name}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Here's your team overview</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'))}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="ml-3 flex items-center gap-2">
            <img
              src={user?.profilePicture || `https://ui-avatars.com/api/?name=${user?.name}&background=059669&color=fff`}
              alt={user?.name}
              className="w-9 h-9 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
