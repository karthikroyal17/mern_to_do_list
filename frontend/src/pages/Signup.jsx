import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Signup = () => {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await signup(name, email, password);
    if (!res.success) {
      toast.error(res.error);
    } else {
      toast.success('Account created successfully!');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center mesh-bg-light p-4 overflow-hidden relative">
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] p-10 border border-white/50 dark:border-slate-700/50 relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex justify-center items-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white mb-6 shadow-lg shadow-purple-500/30 transform rotate-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-display font-extrabold text-slate-800 dark:text-white tracking-tight">Join Us</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Create your workflow universe</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <input 
              type="text" 
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="peer w-full bg-slate-50/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 px-4 pb-2 pt-6 transition-all"
              placeholder=" "
              required
            />
            <label 
              htmlFor="name"
              className="absolute left-4 top-4 text-slate-400 text-sm transition-all peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-indigo-500 peer-focus:font-semibold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 -translate-y-2.5 scale-75 transform origin-left"
            >
              Full Name
            </label>
          </div>

          <div className="relative group">
            <input 
              type="email" 
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="peer w-full bg-slate-50/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 px-4 pb-2 pt-6 transition-all"
              placeholder=" "
              required
            />
            <label 
              htmlFor="email"
              className="absolute left-4 top-4 text-slate-400 text-sm transition-all peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-indigo-500 peer-focus:font-semibold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 -translate-y-2.5 scale-75 transform origin-left"
            >
              Email Address
            </label>
          </div>

          <div className="relative group">
            <input 
              type="password" 
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="peer w-full bg-slate-50/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 px-4 pb-2 pt-6 transition-all"
              placeholder=" "
              required
              minLength="6"
            />
            <label 
              htmlFor="password"
              className="absolute left-4 top-4 text-slate-400 text-sm transition-all peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-indigo-500 peer-focus:font-semibold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 -translate-y-2.5 scale-75 transform origin-left"
            >
              Password
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-6 bg-slate-900 hover:bg-slate-800 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-purple-600 dark:hover:from-indigo-600 dark:hover:to-purple-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-slate-900/20 dark:shadow-purple-500/20 transition-all transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-70 disabled:hover:translate-y-0 flex justify-center items-center"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : "Create Account"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          Already have an account? <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
