import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  Users, UserCheck, UserMinus, PhoneCall, AlertCircle, 
  Search, Filter, LogOut, ChevronRight, Trash2, Eye, Calendar, Plus, Dumbbell 
} from 'lucide-react';
import LeadDetailModal from './LeadDetailModal';

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adminUser, setAdminUser] = useState(null);
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  
  // Detail Modal state
  const [selectedLead, setSelectedLead] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    // Auth Validation
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('adminUser');
    if (!token || !userStr) {
      localStorage.clear();
      navigate('/admin/login');
      return;
    }
    setAdminUser(JSON.parse(userStr));
    fetchLeads(token);
  }, [navigate]);

  const fetchLeads = async (authToken) => {
    setLoading(true);
    setError('');
    const token = authToken || localStorage.getItem('token');

    try {
      const res = await axios.get(`${API_URL}/api/leads`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeads(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate('/admin/login');
      } else {
        setError('Failed to fetch leads. Verify backend server is active.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (leadId, newStatus) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(
        `${API_URL}/api/leads/${leadId}`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Update local state
      setLeads((prevLeads) =>
        prevLeads.map((lead) =>
          lead._id === leadId ? { ...lead, status: newStatus } : lead
        )
      );
      
      // Update selected lead if it's currently open in modal
      if (selectedLead && selectedLead._id === leadId) {
        setSelectedLead((prev) => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update lead status. Please try again.');
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!window.confirm('Are you sure you want to permanently delete this lead?')) {
      return;
    }

    const token = localStorage.getItem('token');
    try {
      await axios.delete(`${API_URL}/api/leads/${leadId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Update local state
      setLeads((prev) => prev.filter((lead) => lead._id !== leadId));
      if (selectedLead && selectedLead._id === leadId) {
        setIsDetailOpen(false);
        setSelectedLead(null);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete lead. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/admin/login');
  };

  // Notes updated callback from Detail Modal
  const handleNotesUpdated = (updatedLead) => {
    setLeads((prevLeads) =>
      prevLeads.map((l) => (l._id === updatedLead._id ? updatedLead : l))
    );
    setSelectedLead(updatedLead);
  };

  // Client Side Search & Filter logic (triggered in UI)
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm);
      
    const matchesStatus = statusFilter ? lead.status === statusFilter : true;
    const matchesType = typeFilter ? lead.type === typeFilter : true;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate Stat Metrics
  const totalCount = leads.length;
  const newCount = leads.filter((l) => l.status === 'New').length;
  const contactedCount = leads.filter((l) => l.status === 'Contacted').length;
  const convertedCount = leads.filter((l) => l.status === 'Converted').length;
  const lostCount = leads.filter((l) => l.status === 'Lost').length;

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
      case 'Contacted': return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
      case 'Converted': return 'bg-green-500/10 border-green-500/30 text-green-400';
      case 'Lost': return 'bg-red-500/10 border-red-500/30 text-red-400';
      default: return 'bg-white/10 border-white/20 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-titanDark text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Dumbbell className="h-6 w-6 text-titanGold" />
              <span className="text-xs uppercase tracking-widest text-titanGold font-bold">Titan Fitness CRM</span>
            </div>
            <h1 className="text-3xl font-black uppercase tracking-wider mt-1 text-white">
              Lead <span className="gold-gradient-text">Management</span>
            </h1>
            {adminUser && (
              <p className="text-white/50 text-xs mt-1">Logged in as: <strong className="text-white">{adminUser.username}</strong></p>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => fetchLeads()}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs uppercase hover:bg-white/10 transition-all duration-200"
            >
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 font-semibold text-xs uppercase flex items-center gap-2 hover:bg-red-500/25 transition-all duration-200"
            >
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 mb-8 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {/* Stats Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3 text-white/40">
              <span className="text-xs font-bold uppercase tracking-wider">Total Leads</span>
              <Users className="h-5 w-5" />
            </div>
            <span className="text-3xl font-black text-white">{loading ? '...' : totalCount}</span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3 text-blue-400/80">
              <span className="text-xs font-bold uppercase tracking-wider">New</span>
              <AlertCircle className="h-5 w-5" />
            </div>
            <span className="text-3xl font-black text-blue-400">{loading ? '...' : newCount}</span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3 text-yellow-400/80">
              <span className="text-xs font-bold uppercase tracking-wider">Contacted</span>
              <PhoneCall className="h-5 w-5" />
            </div>
            <span className="text-3xl font-black text-yellow-400">{loading ? '...' : contactedCount}</span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3 text-green-400/80">
              <span className="text-xs font-bold uppercase tracking-wider">Converted</span>
              <UserCheck className="h-5 w-5" />
            </div>
            <span className="text-3xl font-black text-green-400">{loading ? '...' : convertedCount}</span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-3 text-red-400/80">
              <span className="text-xs font-bold uppercase tracking-wider">Lost</span>
              <UserMinus className="h-5 w-5" />
            </div>
            <span className="text-3xl font-black text-red-400">{loading ? '...' : lostCount}</span>
          </div>
        </div>

        {/* Filters and Search Panel */}
        <div className="glass p-6 rounded-2xl border border-white/5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            
            {/* Search Input */}
            <div className="relative md:col-span-2">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search leads by name, email, or phone..."
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-titanGold focus:outline-none transition-colors duration-200"
              >
                <option value="">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

            {/* Type Filter */}
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-titanGold focus:outline-none transition-colors duration-200"
              >
                <option value="">All Lead Types</option>
                <option value="contact">Contact Forms</option>
                <option value="membership">Membership Joins</option>
              </select>
            </div>

          </div>
        </div>

        {/* Lead Table Panel */}
        <div className="glass rounded-3xl border border-white/5 overflow-hidden shadow-xl">
          {loading ? (
            <div className="py-24 text-center text-white/50 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-4 border-titanGold border-t-transparent rounded-full animate-spin" />
              <span className="text-sm font-semibold tracking-wider">FETCHING LEADS DATABASE...</span>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="py-20 text-center text-white/40">
              <span className="block text-xl font-bold uppercase tracking-wider mb-1">No Leads Found</span>
              <span className="text-sm">Try relaxing your search terms or filters.</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2 text-white/60 text-xs font-bold uppercase tracking-widest">
                    <th className="py-5 px-6">Name / Contact</th>
                    <th className="py-5 px-6">Date Captured</th>
                    <th className="py-5 px-6">Lead Type</th>
                    <th className="py-5 px-6">Status Tracker</th>
                    <th className="py-5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {filteredLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-white/2 transition-colors duration-150">
                      
                      {/* Name/Contact */}
                      <td className="py-4 px-6">
                        <span className="block font-bold text-white text-base">{lead.name}</span>
                        <span className="block text-white/50 text-xs mt-0.5">{lead.email}</span>
                        <span className="block text-white/50 text-xs">{lead.phone}</span>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-6 text-white/70">
                        <span className="flex items-center gap-1.5 text-xs sm:text-sm">
                          <Calendar className="h-4 w-4 text-titanGold/60" />
                          {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </td>

                      {/* Lead Type / Plan */}
                      <td className="py-4 px-6">
                        {lead.type === 'membership' ? (
                          <div className="flex flex-col items-start gap-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-titanGold/10 border border-titanGold/30 text-titanGold text-xs font-extrabold uppercase">
                              Join Request
                            </span>
                            <span className="text-white/60 text-xs font-semibold">Plan: {lead.selectedPlan || 'Pro'}</span>
                          </div>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-extrabold uppercase">
                            Contact form
                          </span>
                        )}
                      </td>

                      {/* Status select */}
                      <td className="py-4 px-6">
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                          className={`px-3 py-1.5 rounded-xl border font-bold text-xs focus:outline-none transition-colors duration-200 cursor-pointer ${getStatusBadgeColor(lead.status)}`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Converted">Converted</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <button
                            onClick={() => {
                              setSelectedLead(lead);
                              setIsDetailOpen(true);
                            }}
                            className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-lg border border-white/10 hover:border-transparent transition-all duration-200 text-white"
                            title="View Details & Notes"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteLead(lead._id)}
                            className="p-2 bg-red-500/10 hover:bg-red-500 hover:text-white rounded-lg border border-red-500/20 hover:border-transparent transition-all duration-200 text-red-400"
                            title="Delete Lead"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

      {/* Details & Notes History Modal */}
      {selectedLead && (
        <LeadDetailModal
          isOpen={isDetailOpen}
          onClose={() => {
            setIsDetailOpen(false);
            setSelectedLead(null);
          }}
          lead={selectedLead}
          onNotesUpdated={handleNotesUpdated}
          onStatusChange={handleStatusChange}
          getStatusBadgeColor={getStatusBadgeColor}
        />
      )}
    </div>
  );
}
