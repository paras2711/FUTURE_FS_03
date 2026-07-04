import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Send, Loader2 } from 'lucide-react';

export default function JoinModal({ isOpen, onClose, defaultPlan }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    selectedPlan: 'Pro',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (defaultPlan) {
      setFormData((prev) => ({
        ...prev,
        selectedPlan: defaultPlan
      }));
    }
  }, [defaultPlan]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      await axios.post(`${API_URL}/api/leads`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        type: 'membership',
        selectedPlan: formData.selectedPlan,
        message: formData.message || `Interested in signing up for ${formData.selectedPlan} plan.`
      });

      setStatus({
        type: 'success',
        text: 'Admission request received! An adviser will call you shortly to finalize your membership.'
      });
      
      // Auto-close modal after 2.5s on success
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', selectedPlan: 'Pro', message: '' });
        setStatus(null);
        onClose();
      }, 2500);

    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Submission failed. Please check if server is running.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 animate-fade-in"
      style={{ zIndex: 100 }}
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg glass p-8 rounded-3xl border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <span className="text-titanGold font-bold uppercase tracking-widest text-xs">MEMBERSHIP PORTAL</span>
          <h3 className="text-2xl font-black text-white uppercase tracking-wider mt-1">
            {formData.selectedPlan === 'Free Trial' ? 'Get Free Trial Pass' : 'Join Titan Fitness'}
          </h3>
          <p className="text-white/60 text-xs sm:text-sm mt-1">
            Fill in the details below to initialize your gym profile.
          </p>
        </div>

        {status && (
          <div className={`p-4 rounded-xl text-sm mb-6 ${
            status.type === 'success' 
              ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
              : 'bg-red-500/10 border border-red-500/20 text-red-400'
          }`}>
            {status.text}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">FullName</label>
            <input 
              type="text" 
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sen"
              className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Email</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. rahul@example.com"
                className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Phone</label>
              <input 
                type="tel" 
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Select Membership Plan</label>
            <select
              name="selectedPlan"
              value={formData.selectedPlan}
              onChange={handleChange}
              className="w-full bg-black/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-titanGold focus:outline-none transition-colors duration-200"
            >
              <option value="Starter">Starter (₹999/mo)</option>
              <option value="Pro">Pro (₹1999/mo)</option>
              <option value="Elite">Elite (₹2999/mo)</option>
              <option value="Free Trial">Free 1-Day Trial Pass</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Additional Note (Optional)</label>
            <textarea 
              name="message"
              rows="3"
              value={formData.message}
              onChange={handleChange}
              placeholder="e.g. Preferred timings, health conditions..."
              className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200 resize-none text-xs sm:text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-titanGold to-titanOrange text-black font-extrabold text-sm tracking-widest flex items-center justify-center space-x-2 shadow-gold-glow hover:scale-102 transition-all duration-200 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>SUBMITTING...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>SUBMIT APPLICATION</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
