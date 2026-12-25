import { Link } from 'react-router-dom';
import { Cloud, Sun, Moon, LogOut } from 'lucide-react';
import useTheme from '../useTheme';

const Navbar = ({ user, onLogout }) => {
  const { dark, toggle } = useTheme();

  return (
    <nav className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      <div className="px-6 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2.5 group">
          <Cloud size={27} className="text-emerald-500" />
          <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">CloudVault</span>
        </Link>

        <div className="flex items-center gap-3">
          <button title="Switch theme" aria-label="Switch theme" onClick={toggle}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-lg">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

          <Link to="/profile" className="flex items-center gap-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl px-3 py-1.5 transition-colors">
            <div className="w-8 h-8 bg-teal-700 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:block">{user?.username}</span>
          </Link>

          <button aria-label="Log out" title="Log out" onClick={onLogout}
            className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
