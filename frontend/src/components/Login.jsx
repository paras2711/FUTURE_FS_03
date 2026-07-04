import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Lock, User, KeyRound, Dumbbell, Loader2 } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if already logged in
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        username,
        password
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('adminUser', JSON.stringify(res.data.user));

      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative px-4">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-titanGold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-titanOrange/10 rounded-full blur-3xl" />

      {/* Login Card */}
      <div className="w-full max-w-md relative group">
        {/* Glow border */}
        <div className="absolute -inset-1 bg-gradient-to-r from-titanGold to-titanOrange rounded-3xl opacity-25 group-hover:opacity-40 transition-opacity duration-300" />
        
        <div className="relative glass p-8 rounded-3xl border border-white/10 shadow-2xl">
          
          {/* Logo Title */}
          <div className="text-center mb-8">
            <div className="inline-flex p-3.5 bg-titanGold/10 rounded-full border border-titanGold/20 mb-4 animate-float">
              <Dumbbell className="h-8 w-8 text-titanGold" />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-wider">
              TITAN <span className="text-titanGold">CRM</span>
            </h2>
            <p className="text-white/60 text-xs sm:text-sm mt-1 uppercase tracking-widest font-bold">
              Admin Portal Login
            </p>
          </div>

          {error && (
            <div className="p-4 rounded-xl text-sm bg-red-500/10 border border-red-500/20 text-red-400 mb-6">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <User className="h-5 w-5" />
                </div>
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. admin"
                  className="w-full bg-black/60 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <KeyRound className="h-5 w-5" />
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/60 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-titanGold to-titanOrange text-black font-extrabold text-sm tracking-widest flex items-center justify-center space-x-2 shadow-gold-glow hover:scale-102 transition-all duration-200"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>AUTHENTICATING...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  <span>SIGN IN</span>
                </>
              )}
            </button>
          </form>

          {/* Hint details */}
          <div className="mt-8 text-center text-xs text-white/30 border-t border-white/5 pt-4">
            <span className="block font-semibold">Demo Admin Credentials:</span>
            <span className="block mt-1">Username: <code className="text-white/60 bg-white/5 px-1.5 py-0.5 rounded">admin</code> | Password: <code className="text-white/60 bg-white/5 px-1.5 py-0.5 rounded">admin123</code></span>
          </div>

        </div>
      </div>
    </div>
  );
}
