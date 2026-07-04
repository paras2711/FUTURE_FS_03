import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from 'lucide-react';

// Custom inline SVG icons because social icons are not exported in some lucide-react versions
const Facebook = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Youtube = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
    <polygon points="10 15 15 12 10 9"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success'|'error', text: '' }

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
        ...formData,
        type: 'contact'
      });

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully. An advisor will contact you shortly.'
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Failed to submit form. Please check if backend is running.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-titanDark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">CONTACT US</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            GET IN <span className="gold-gradient-text">TOUCH</span>
          </h2>
          <p className="max-w-xl mx-auto text-white/60 text-sm sm:text-base mt-4">
            Have questions? Want to tour the gym? Drop us a message, or visit us in person.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-black text-white uppercase tracking-wide">
              Titan Gym <span className="text-titanGold">HQ</span>
            </h3>

            {/* Direct details */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3.5 bg-titanGold/10 rounded-xl border border-titanGold/20">
                  <MapPin className="h-6 w-6 text-titanGold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-sm">Location</h4>
                  <p className="text-white/70 text-sm mt-1">
                    PT Complex, Near Mahavir Circle, Gozariya, Mehasana, Gujarat
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3.5 bg-titanGold/10 rounded-xl border border-titanGold/20">
                  <Phone className="h-6 w-6 text-titanGold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-sm">Phone</h4>
                  <p className="text-white/70 text-sm mt-1">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3.5 bg-titanGold/10 rounded-xl border border-titanGold/20">
                  <Mail className="h-6 w-6 text-titanGold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-sm">Email</h4>
                  <p className="text-white/70 text-sm mt-1">support@titanfitness.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3.5 bg-titanGold/10 rounded-xl border border-titanGold/20">
                  <Clock className="h-6 w-6 text-titanGold" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-sm">Working Hours</h4>
                  <p className="text-white/70 text-sm mt-1">Gym: Open 24/7</p>
                  <p className="text-white/60 text-xs mt-0.5">Trainer Batches: 6:00 AM – 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Follow Us</h4>
              <div className="flex items-center space-x-4">
                <a href="#" className="p-3 bg-white/5 hover:bg-titanGold hover:text-black rounded-xl text-white transition-all duration-300 flex items-center justify-center">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-titanGold hover:text-black rounded-xl text-white transition-all duration-300 flex items-center justify-center">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-titanGold hover:text-black rounded-xl text-white transition-all duration-300 flex items-center justify-center">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Google Map Mock/Placeholder */}
            <div className="w-full h-64 rounded-2xl overflow-hidden border border-white/10 relative">
              {/* Using a nice map image as mock */}
              <div 
                className="absolute inset-0 bg-cover bg-center filter grayscale contrast-125 brightness-75"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop')`
                }}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4">
                <div className="glass px-6 py-4 rounded-xl text-center border border-white/10 max-w-xs">
                  <MapPin className="h-6 w-6 text-titanGold mx-auto mb-2 animate-bounce" />
                  <span className="block text-white font-extrabold text-sm uppercase tracking-wide">Titan Fitness Bangalore</span>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-block mt-2 text-xs text-titanGold font-bold hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-titanGold to-titanOrange rounded-2xl opacity-10 blur-xl group-hover:opacity-30 transition-opacity duration-300" />
            
            <div className="relative glass p-8 rounded-2xl border border-white/10 shadow-xl">
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-6">Send Us a Message</h3>

              {status && (
                <div className={`p-4 rounded-xl text-sm mb-6 ${
                  status.type === 'success' 
                    ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
                    : 'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}>
                  {status.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@example.com"
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Message (Optional)</label>
                  <textarea 
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="I am interested in learning more about..."
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200 resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-titanGold to-titanOrange text-black font-extrabold text-sm tracking-widest flex items-center justify-center space-x-2 shadow-gold-glow hover:scale-102 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
