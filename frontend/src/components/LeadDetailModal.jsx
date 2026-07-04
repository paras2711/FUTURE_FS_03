import React, { useState } from 'react';
import axios from 'axios';
import { X, Calendar, User, Mail, Phone, FileText, ChevronRight, Plus, Loader2 } from 'lucide-react';

export default function LeadDetailModal({ 
  isOpen, onClose, lead, onNotesUpdated, onStatusChange, getStatusBadgeColor 
}) {
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen || !lead) return null;

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setLoading(true);
    const token = localStorage.getItem('token');
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      const res = await axios.post(
        `${API_URL}/api/leads/${lead._id}/notes`,
        { text: newNote },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      onNotesUpdated(res.data);
      setNewNote('');
    } catch (err) {
      console.error(err);
      alert('Failed to add note. Please verify server is active.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 animate-fade-in"
      style={{ zIndex: 100 }}
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl glass rounded-3xl border border-white/15 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/2">
          <div>
            <span className="text-titanGold text-xs font-bold uppercase tracking-widest">LEAD SUMMARY</span>
            <h3 className="text-2xl font-black text-white uppercase tracking-wider mt-1">{lead.name}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-8 flex-grow">
          
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white/70 text-sm">
                <Mail className="h-4 w-4 text-titanGold" />
                <span>{lead.email}</span>
              </div>
              <div className="flex items-center space-x-3 text-white/70 text-sm">
                <Phone className="h-4 w-4 text-titanGold" />
                <span>{lead.phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-white/70 text-sm">
                <Calendar className="h-4 w-4 text-titanGold" />
                <span>
                  Submitted: {new Date(lead.createdAt).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>

            <div className="bg-black/40 border border-white/5 p-4 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-wider block">Lead Category</span>
                <span className="text-white font-semibold text-sm mt-1 inline-block">
                  {lead.type === 'membership' ? `Membership Join (${lead.selectedPlan})` : 'Contact Form Inquiry'}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-white/40 text-xs font-bold uppercase tracking-wider">Status Tracker</span>
                <select
                  value={lead.status}
                  onChange={(e) => onStatusChange(lead._id, e.target.value)}
                  className={`px-3 py-1 rounded-lg border font-bold text-xs focus:outline-none transition-colors duration-200 cursor-pointer ${getStatusBadgeColor(lead.status)}`}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
            </div>
          </div>

          {/* User message block */}
          {lead.message && (
            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-2 flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-titanGold/60" /> User Message / Inquiry
              </h4>
              <p className="text-white/90 text-sm leading-relaxed italic">
                "{lead.message}"
              </p>
            </div>
          )}

          {/* Follow-up Note Creator */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wide text-white mb-3">Add Follow-up / History Note</h4>
            <form onSubmit={handleAddNote} className="flex gap-3">
              <input
                type="text"
                required
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Enter client conversation notes, meeting status..."
                className="flex-grow bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 rounded-xl bg-gradient-to-r from-titanGold to-titanOrange text-black font-extrabold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-gold-glow shrink-0 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Add</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Notes History log */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wide text-white mb-4">Follow-up Notes Log</h4>
            {lead.notes && lead.notes.length === 0 ? (
              <p className="text-white/40 text-sm italic">No history notes logged yet for this lead.</p>
            ) : (
              <div className="space-y-4">
                {lead.notes.map((note) => (
                  <div key={note._id} className="relative pl-6 border-l border-titanGold/30 py-1">
                    {/* Circle bulb */}
                    <div className="absolute left-0 top-2 -translate-x-[5px] w-2.5 h-2.5 rounded-full bg-titanGold" />
                    <p className="text-white/90 text-sm">{note.text}</p>
                    <span className="text-white/40 text-xs mt-1 block">
                      {new Date(note.date).toLocaleString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 bg-white/2 border-t border-white/10 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wide transition-all duration-200"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
}
