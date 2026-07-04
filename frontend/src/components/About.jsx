import React from 'react';
import { Target, Eye, Sparkles, CheckCircle2 } from 'lucide-react';

export default function About() {
  const points = [
    'Certified Elite Professional Trainers',
    'Premium Equipment from Hammer Strength & Life Fitness',
    'Customized Nutrition Plans & Workout Guides',
    'Clean, Hygienic, and Safe Environment',
    'Spacious Locker Rooms with Showers & Steam Rooms',
    'Engaging CrossFit, Yoga, and Zumba batches'
  ];

  return (
    <section id="about" className="py-24 bg-titanDark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Column */}
          <div className="relative group">
            {/* Ambient gold glow behind image */}
            <div className="absolute -inset-2 bg-gradient-to-r from-titanGold to-titanOrange rounded-2xl opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-300" />
            
            <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video lg:aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop" 
                alt="Gym Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Achievement Badge Overlay */}
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-titanGold to-titanOrange p-6 rounded-2xl shadow-xl border border-black/20 hidden sm:block">
              <div className="text-black text-center">
                <span className="block text-4xl font-extrabold">100%</span>
                <span className="block text-xs uppercase tracking-wider font-extrabold mt-1">Goal Focused</span>
              </div>
            </div>
          </div>

          {/* Text/Content Column */}
          <div className="flex flex-col justify-center">
            <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">ABOUT OUR GYM</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase mb-6">
              REDEFINE YOUR <span className="gold-gradient-text">LIMITS</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              At Titan Fitness Gym, we believe in providing more than just weights. We provide a path to a healthier, stronger, and more confident version of you. Our world-class facilities and expert coaching staff are dedicated to helping you achieve your fitness aspirations.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="glass p-5 rounded-2xl border border-white/5">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-titanGold/10 rounded-lg">
                    <Target className="h-5 w-5 text-titanGold" />
                  </div>
                  <h3 className="font-bold text-white tracking-wide uppercase text-sm">Our Mission</h3>
                </div>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  To inspire, motivate, and guide individuals to lead active, healthy lives by providing accessible and expert training.
                </p>
              </div>

              <div className="glass p-5 rounded-2xl border border-white/5">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-titanGold/10 rounded-lg">
                    <Eye className="h-5 w-5 text-titanGold" />
                  </div>
                  <h3 className="font-bold text-white tracking-wide uppercase text-sm">Our Vision</h3>
                </div>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  To become the gold standard of premium gyms, offering top-tier coaching and equipment to help everyone achieve their peak.
                </p>
              </div>
            </div>

            {/* Why Choose Us checklist */}
            <div className="mb-6">
              <h4 className="text-white font-bold tracking-wide uppercase text-sm mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-titanGold" /> Why Choose Titan Fitness?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {points.map((point, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-titanGold shrink-0 mt-1" />
                    <span className="text-white/80 text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
