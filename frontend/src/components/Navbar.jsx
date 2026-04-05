import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { FiSun, FiMoon, FiLogOut, FiMenu } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="w-full flex justify-center pt-6 px-4 absolute top-0 z-20 pointer-events-none">
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-pill pointer-events-auto px-6 py-3 flex items-center justify-between w-full max-w-4xl"
      >
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="md:hidden text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors">
            <FiMenu size={22} />
          </button>
          <h1 className="text-xl font-extrabold bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text text-transparent dark:from-primary-400 dark:to-indigo-300 font-display">
            TaskMaster
          </h1>
        </div>

        <div className="flex items-center space-x-3 md:space-x-5">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-100/50 dark:hover:bg-slate-800/50 text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          
          <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-primary-500 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-500/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{user?.name}</span>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
          >
            <FiLogOut size={18} />
          </button>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
