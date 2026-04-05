import React from 'react';
import { FiList, FiCalendar, FiCheckSquare, FiClock, FiStar, FiActivity } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, setFilter, currentFilter, stats }) => {
  const menuItems = [
    { id: 'all', label: 'All Tasks', icon: FiList, count: stats.total, color: 'text-primary-500' },
    { id: 'today', label: 'Today Focus', icon: FiCalendar, count: stats.today, color: 'text-emerald-500' },
    { id: 'important', label: 'High Priority', icon: FiStar, count: stats.highPriority, color: 'text-amber-500' },
    { id: 'overdue', label: 'Overdue', icon: FiClock, count: stats.overdue, color: 'text-red-500' },
    { id: 'completed', label: 'Completed', icon: FiCheckSquare, count: stats.completed, color: 'text-indigo-500' },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
            onClick={() => document.querySelector('button[aria-label="Toggle dark mode"]')?.click() /* Hack for mobile overlay close trigger */ }
          />
        )}
      </AnimatePresence>

      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : window.innerWidth >= 768 ? 0 : -300 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className={`fixed md:static inset-y-0 left-0 z-40 w-72 p-6 flex flex-col md:bg-transparent ${!isOpen ? 'pointer-events-none md:pointer-events-auto' : ''}`}
      >
        <div className="glass rounded-3xl h-full flex flex-col pt-8 pb-6 shadow-2xl md:shadow-none border border-slate-200/50 dark:border-slate-700/50 overflow-hidden relative">
          
          <div className="px-6 mb-8 mt-12 md:mt-0">
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 mb-2 font-display uppercase tracking-widest text-xs font-bold">
              <FiActivity />
              <span>Workspace</span>
            </div>
            <nav className="space-y-1.5 relative z-10">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentFilter === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => setFilter(item.id)}
                    className={`group w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 font-medium ${
                      isActive 
                        ? 'bg-gradient-to-r from-primary-500/10 to-transparent dark:from-primary-500/20' 
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2 rounded-xl transition-colors ${
                        isActive 
                          ? 'bg-white dark:bg-slate-800 shadow-sm' 
                          : 'group-hover:bg-white dark:group-hover:bg-slate-800 group-hover:shadow-sm text-slate-400 dark:text-slate-500'
                      }`}>
                        <Icon size={18} className={isActive ? item.color : ''} />
                      </div>
                      <span className={isActive ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-400'}>
                        {item.label}
                      </span>
                    </div>
                    {item.count > 0 && (
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold transition-all ${
                        isActive 
                          ? `bg-white dark:bg-slate-800 ${item.color} shadow-sm border border-slate-100 dark:border-slate-700` 
                          : 'bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 group-hover:bg-white dark:group-hover:bg-slate-700'
                      }`}>
                        {item.count}
                      </span>
                    )}
                    
                    {/* Active Indicator Bar */}
                    {isActive && (
                      <motion.div 
                        layoutId="active-indicator"
                        className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto px-6 relative z-10">
            <div className="p-5 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 overflow-hidden relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3 group-hover:scale-110 transition-transform duration-700"></div>
              
              <h3 className="font-display font-semibold mb-3 relative z-10">Productivity Pulse</h3>
              
              <div className="space-y-4 relative z-10">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-1.5 text-indigo-50">
                    <span>Completion</span>
                    <span>{stats.percentage}%</span>
                  </div>
                  <div className="h-2 bg-black/20 rounded-full overflow-hidden backdrop-blur-md">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.percentage}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-white rounded-full"
                    />
                  </div>
                </div>
                
                <p className="text-xs font-medium text-indigo-100/80 leading-relaxed">
                  You've crushed {stats.completed} tasks out of {stats.total}. Keep up the amazing momentum!
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
