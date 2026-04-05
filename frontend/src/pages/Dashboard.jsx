import React, { useContext, useEffect, useState, useMemo } from 'react';
import { TaskContext } from '../context/TaskContext';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';
import AddTaskModal from '../components/AddTaskModal';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiSearch, FiSunrise, FiSun, FiMoon } from 'react-icons/fi';
import { isToday, isPast } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const Greeting = ({ name }) => {
  const [timePhrase, setTimePhrase] = useState('Welcome');
  const [Icon, setIcon] = useState(() => FiSun);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) { setTimePhrase('Good morning'); setIcon(() => FiSunrise); }
    else if (hour < 18) { setTimePhrase('Good afternoon'); setIcon(() => FiSun); }
    else { setTimePhrase('Good evening'); setIcon(() => FiMoon); }
  }, []);

  return (
    <div className="mb-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-medium mb-1"
      >
        <Icon size={20} className="text-amber-500" />
        <span>{timePhrase},</span>
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl md:text-5xl font-display font-extrabold text-slate-800 dark:text-white tracking-tight"
      >
        {name?.split(' ')[0] || 'User'} <span className="text-primary-500">_</span>
      </motion.h2>
    </div>
  );
};

const Dashboard = () => {
  const { tasks, loading, updateTaskStatus, deleteTask, reorderTasks } = useContext(TaskContext);
  const { user } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isTrashZoneActive, setIsTrashZoneActive] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName.toLowerCase() === 'input' || e.target.tagName.toLowerCase() === 'textarea') return;
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setIsAddModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    const res = await updateTaskStatus(task._id, newStatus);
    
    if (res.success && newStatus === 'Completed') {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#0ea5e9', '#6366f1', '#a855f7', '#f43f5e']
      });
    }
  };

  const handleDragStart = () => setIsDragging(true);
  const handleDragUpdate = (update) => {
    setIsTrashZoneActive(update.destination?.droppableId === 'trash-zone');
  };

  const handleDragEnd = (result) => {
    setIsDragging(false);
    setIsTrashZoneActive(false);
    
    const { source, destination, draggableId } = result;
    if (!destination) return;

    if (destination.droppableId === 'trash-zone') {
      const task = tasks.find(t => t._id === draggableId);
      setTaskToDelete(task);
      setDeleteModalOpen(true);
      return;
    }

    if (source.droppableId === destination.droppableId && source.index !== destination.index) {
      if (filter !== 'all' || searchQuery) {
        toast.error('Reordering is only available when viewing All Tasks without search.');
        return;
      }
      const items = Array.from(tasks);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);
      reorderTasks(items);
    }
  };

  const confirmDelete = async () => {
    if (taskToDelete) {
      const res = await deleteTask(taskToDelete._id);
      if (res.success) toast.success('Task deleted forever');
    }
    setDeleteModalOpen(false);
    setTaskToDelete(null);
  };
  const cancelDelete = () => { setDeleteModalOpen(false); setTaskToDelete(null); };

  const openEditModal = (task) => { setTaskToEdit(task); setIsAddModalOpen(true); };
  const closeEditModal = () => { setIsAddModalOpen(false); setTaskToEdit(null); };

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const today = tasks.filter(t => !isPast(new Date(`${t.deadlineDate.split('T')[0]}T${t.deadlineTime}`)) && isToday(new Date(`${t.deadlineDate.split('T')[0]}T${t.deadlineTime}`))).length;
    const highPriority = tasks.filter(t => t.priority === 'High' && t.status !== 'Completed').length;
    const overdue = tasks.filter(t => t.status !== 'Completed' && isPast(new Date(`${t.deadlineDate.split('T')[0]}T${t.deadlineTime}`))).length;
    return {
      total, completed, pending: total - completed,
      percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
      today, highPriority, overdue
    };
  }, [tasks]);

  const filteredTasksList = useMemo(() => {
    let filtered = tasks;
    if (searchQuery) {
      filtered = filtered.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.description?.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    switch (filter) {
      case 'today': return filtered.filter(t => { const d = new Date(`${t.deadlineDate.split('T')[0]}T${t.deadlineTime}`); return !isPast(d) && isToday(d); });
      case 'important': return filtered.filter(t => t.priority === 'High');
      case 'completed': return filtered.filter(t => t.status === 'Completed');
      case 'overdue': return filtered.filter(t => { const d = new Date(`${t.deadlineDate.split('T')[0]}T${t.deadlineTime}`); return t.status !== 'Completed' && isPast(d); });
      default: return filtered;
    }
  }, [tasks, filter, searchQuery]);

  // Container variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="flex h-screen overflow-hidden mesh-bg-light relative">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <Sidebar isOpen={sidebarOpen} setFilter={setFilter} currentFilter={filter} stats={stats} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10 pt-20 md:pt-24">
        
        <main className="flex-1 overflow-y-auto p-4 md:px-12 md:py-8 custom-scrollbar">
          <div className="max-w-5xl mx-auto pb-32">
            
            <Greeting name={user?.name} />

            {/* Header Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10"
            >
              <div className="relative flex-1 max-w-md group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiSearch className="text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="Search your workflow..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 rounded-2xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none shadow-sm dark:text-white transition-all font-medium placeholder:text-slate-400"
                />
              </div>
              
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white font-semibold rounded-2xl shadow-xl shadow-slate-900/20 dark:shadow-primary-600/20 transition-all transform hover:-translate-y-1 group"
              >
                <FiPlus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                <span>Create Task</span>
                <span className="hidden sm:flex items-center justify-center bg-white/20 px-2 py-0.5 rounded-md text-[10px] font-bold ml-2">N</span>
              </button>
            </motion.div>

            <DragDropContext onDragStart={handleDragStart} onDragUpdate={handleDragUpdate} onDragEnd={handleDragEnd}>
              {loading && tasks.length === 0 ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-500"></div>
                </div>
              ) : filteredTasksList.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 px-4 glass rounded-3xl"
                >
                  <div className="w-48 h-48 mx-auto mb-6 opacity-60 pointer-events-none drop-shadow-xl">
                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-state-2130362-1800926.png" alt="Empty state" className="dark:invert dark:opacity-75" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-700 dark:text-slate-200 mb-2">Beautifully Empty</h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">
                    {searchQuery ? "No matches found in your stellar universe." : "A blank canvas. Press 'N' to start building your day."}
                  </p>
                </motion.div>
              ) : (
                <Droppable droppableId="tasks-list">
                  {(provided) => (
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="show"
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="min-h-[200px]"
                    >
                      <AnimatePresence>
                        {filteredTasksList.map((task, index) => (
                          <TaskCard 
                            key={task._id} 
                            task={task} 
                            index={index} 
                            onToggleStatus={handleToggleStatus}
                            onDeleteReq={(t) => { setTaskToDelete(t); setDeleteModalOpen(true); }}
                            onEditReq={openEditModal}
                          />
                        ))}
                      </AnimatePresence>
                      {provided.placeholder}
                    </motion.div>
                  )}
                </Droppable>
              )}

              {/* Spectacular Trash Zone */}
              <AnimatePresence>
                {isDragging && (
                  <Droppable droppableId="trash-zone">
                    {(provided) => (
                      <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.8 }}
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`fixed bottom-10 left-1/2 -translate-x-1/2 w-72 md:w-96 rounded-3xl p-6 border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300 backdrop-blur-xl ${
                          isTrashZoneActive 
                            ? 'trash-zone-active scale-110 shadow-2xl z-50 ring-4 ring-red-500/30' 
                            : 'border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/80 text-slate-500 z-40'
                        }`}
                      >
                        <motion.div
                          animate={{ rotate: isTrashZoneActive ? [-10, 10, -10, 10, 0] : 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <FiTrash2 size={36} className={`mb-3 transition-transform ${isTrashZoneActive ? 'scale-125 text-red-600' : ''}`} />
                        </motion.div>
                        <span className="font-bold text-sm tracking-wide uppercase text-center">
                          {isTrashZoneActive ? 'Release to Destroy' : 'Drag here to Delete'}
                        </span>
                        <div className="hidden">{provided.placeholder}</div>
                      </motion.div>
                    )}
                  </Droppable>
                )}
              </AnimatePresence>
            </DragDropContext>
          </div>
        </main>
      </div>

      <AddTaskModal isOpen={isAddModalOpen} onClose={closeEditModal} taskToEdit={taskToEdit} />
      <DeleteConfirmationModal isOpen={deleteModalOpen} onConfirm={confirmDelete} onCancel={cancelDelete} />
    </div>
  );
};

export default Dashboard;
