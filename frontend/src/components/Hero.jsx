import React from 'react';
import { Dumbbell, ShieldCheck, Flame, Users, CalendarDays, Award } from 'lucide-react';

export default function Hero({ onJoinClick, onTrialClick }) {
  const stats = [
    { value: '500+', label: 'Members', icon: Users },
    { value: '25+', label: 'Expert Trainers', icon: Flame },
    { value: '10+', label: 'Years Experience', icon: Award },
    { value: '24/7', label: 'Gym Access', icon: CalendarDays },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Background Image with Dark Mask overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(15, 15, 15, 0.4) 0%, rgba(15, 15, 15, 0.9) 80%, rgba(15, 15, 15, 1) 100%), url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1920&auto=format&fit=crop')`
        }}
      />

      {/* Decorative Glow Grid */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-titanGold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-titanOrange/15 rounded-full blur-3xl" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center text-center z-10">
        
        {/* Subtitle Accent */}
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
          <ShieldCheck className="h-4 w-4 text-titanGold" />
          <span className="text-xs uppercase tracking-widest text-titanGold font-bold">THE ULTIMATE FITNESS DESTINATION</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white mb-6 uppercase">
          Transform Your <span className="gold-gradient-text">Body</span>.<br />
          Transform Your <span className="gold-gradient-text">Life</span>.
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-lg sm:text-xl text-white/80 font-normal leading-relaxed mb-10 px-4">
          Experience world-class gym facilities, customized training programs, and elite coaching. Stop wishing, start doing at Titan Fitness Gym.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button
            onClick={onJoinClick}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-titanGold to-titanOrange text-black font-extrabold tracking-wider hover:shadow-orange-glow hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Dumbbell className="h-5 w-5" />
            <span>JOIN NOW</span>
          </button>
          <button
            onClick={onTrialClick}
            className="px-8 py-4 rounded-full border-2 border-white/20 text-white font-extrabold tracking-wider hover:bg-white/10 hover:border-titanGold hover:scale-105 transition-all duration-300"
          >
            FREE TRIAL
          </button>
        </div>

        {/* Statistics Grid */}
        <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className="glass p-6 rounded-2xl flex flex-col items-center justify-center border border-white/5 hover:border-titanGold/20 hover:shadow-gold-glow transition-all duration-300"
              >
                <div className="p-3 bg-titanGold/10 rounded-full mb-3">
                  <Icon className="h-6 w-6 text-titanGold" />
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{stat.value}</span>
                <span className="text-xs sm:text-sm text-white/60 font-semibold tracking-wide uppercase mt-1">{stat.label}</span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
