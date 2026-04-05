import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { formatDistanceToNow, isPast } from 'date-fns';
import { FiClock, FiTrash2, FiEdit2 } from 'react-icons/fi';
import { motion } from 'framer-motion';

const priorityConfig = {
  High: {
    badge: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 border-red-200 dark:border-red-500/20',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(239,68,68,0.15)] dark:group-hover:shadow-[0_8px_30px_rgba(239,68,68,0.25)]',
    indicator: 'bg-red-500'
  },
  Medium: {
    badge: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(245,158,11,0.15)] dark:group-hover:shadow-[0_8px_30px_rgba(245,158,11,0.25)]',
    indicator: 'bg-amber-500'
  },
  Low: {
    badge: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(16,185,129,0.15)] dark:group-hover:shadow-[0_8px_30px_rgba(16,185,129,0.25)]',
    indicator: 'bg-emerald-500'
  }
};

const AnimatedCheckbox = ({ isCompleted, onClick }) => (
  <button 
    onClick={onClick}
    className={`relative w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-300 mt-0.5 flex-shrink-0 z-10 ${
      isCompleted 
        ? 'bg-gradient-to-br from-primary-500 to-indigo-500 border-transparent shadow-md shadow-primary-500/30' 
        : 'border-slate-300 dark:border-slate-600 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10'
    }`}
  >
    <svg 
      className="w-4 h-4 text-white" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path 
        className={`check-svg ${isCompleted ? 'checked' : ''}`}
        d="M20 6L9 17l-5-5" 
      />
    </svg>
  </button>
);

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const TaskCard = ({ task, index, onToggleStatus, onDeleteReq, onEditReq }) => {
  const isCompleted = task.status === 'Completed';
  
  let deadlineDate;
  try {
    deadlineDate = new Date(`${task.deadlineDate.split('T')[0]}T${task.deadlineTime}`);
  } catch (e) {
    deadlineDate = new Date();
  }
  
  const isOverdue = !isCompleted && isPast(deadlineDate);
  const timeLeft = formatDistanceToNow(deadlineDate, { addSuffix: true });
  const config = priorityConfig[task.priority];

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <motion.div
          variants={itemVariants}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="mb-4 relative"
          style={{ ...provided.draggableProps.style }}
        >
          <div
            className={`group relative glass rounded-2xl p-5 border transition-all duration-500 overflow-hidden ${
              snapshot.isDragging 
                ? 'shadow-2xl scale-[1.03] z-50 ring-2 ring-primary-500 border-transparent rotate-1 cursor-grabbing' 
                : `hover:-translate-y-1 cursor-grab ${config.glow}`
            } ${isCompleted ? 'opacity-60 bg-slate-50/50 dark:bg-slate-900/50' : 'bg-white/80 dark:bg-slate-800/80'} `}
          >
            {/* Left color bar indicator */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-300 ${isCompleted ? 'bg-slate-300 dark:bg-slate-700' : config.indicator}`} />

            <div className="flex gap-4 items-start pl-2">
              <AnimatedCheckbox isCompleted={isCompleted} onClick={() => onToggleStatus(task)} />
              
              <div className="flex-1 min-w-0 flex flex-col min-h-[5rem]">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className={`font-display font-semibold text-lg truncate transition-all duration-300 pr-10 ${
                    isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'
                  }`}>
                    {task.title}
                  </h3>
                  
                  <span className={`shrink-0 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border ${isCompleted ? 'opacity-50 grayscale' : ''} ${config.badge}`}>
                    {task.priority}
                  </span>
                </div>
                
                {task.description && (
                  <p className={`text-sm mb-4 line-clamp-2 leading-relaxed ${
                    isCompleted ? 'text-slate-400/80 dark:text-slate-500/80' : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    {task.description}
                  </p>
                )}
                
                <div className="flex items-center gap-4 text-xs font-semibold mt-auto pt-2 border-t border-slate-100 dark:border-slate-700/50">
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                    isCompleted 
                      ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                      : isOverdue 
                        ? 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 scale-105 origin-left' 
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800/80 dark:text-slate-400'
                  }`}>
                    <FiClock size={12} strokeWidth={3} />
                    <span>{isOverdue ? `Overdue ${timeLeft}` : timeLeft}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons - Hover State completely overhauled */}
            <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-1.5 rounded-xl shadow-lg border border-slate-200/60 dark:border-slate-700/60 z-20">
              <button 
                onClick={(e) => { e.stopPropagation(); onEditReq(task); }}
                className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-500/20 transition-all active:scale-95"
                aria-label="Edit task"
              >
                <FiEdit2 size={15} strokeWidth={2.5} />
              </button>
              <div className="w-px h-5 bg-slate-200 dark:bg-slate-700"></div>
              <button 
                onClick={(e) => { e.stopPropagation(); onDeleteReq(task); }}
                className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-500/20 transition-all active:scale-95"
                aria-label="Delete task"
              >
                <FiTrash2 size={15} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </Draggable>
  );
};

export default TaskCard;
