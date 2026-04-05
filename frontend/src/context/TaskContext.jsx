import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const getAuthConfig = () => {
    return {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
  };

  const fetchTasks = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', getAuthConfig());
      setTasks(res.data.data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, [user]);

  const addTask = async (taskData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', taskData, getAuthConfig());
      setTasks([res.data.data, ...tasks]);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to add task' };
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, taskData, getAuthConfig());
      setTasks(tasks.map(t => t._id === id ? res.data.data : t));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to update task' };
    }
  };

  const updateTaskStatus = async (id, status) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/tasks/${id}/status`, { status }, getAuthConfig());
      setTasks(tasks.map(t => t._id === id ? res.data.data : t));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to update status' };
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, getAuthConfig());
      setTasks(tasks.filter(t => t._id !== id));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete task' };
    }
  };

  const reorderTasks = async (reorderedTasks) => {
    // optimistic update
    setTasks(reorderedTasks);
    try {
      await axios.put('http://localhost:5000/api/tasks/reorder', { 
        tasks: reorderedTasks.map((t, idx) => ({ _id: t._id, order: idx })) 
      }, getAuthConfig());
    } catch (error) {
      console.error('Failed to reorder tasks', error);
      fetchTasks(); // revert on fail
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, fetchTasks, addTask, updateTask, updateTaskStatus, deleteTask, reorderTasks, setTasks }}>
      {children}
    </TaskContext.Provider>
  );
};
