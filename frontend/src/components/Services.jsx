import React from 'react';
import { ShieldAlert, Users, Dumbbell, Flame, HeartPulse, Sparkles, Activity, Apple } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Personal Training',
      description: 'One-on-one sessions with our certified coaches to build custom programs tailored to your goals.',
      icon: Users,
      bgImg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'Weight Loss Program',
      description: 'Specialized high-intensity routines and cardio blocks to burn fat and boost metabolism.',
      icon: Flame,
      bgImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'Muscle Building',
      description: 'Heavy strength coaching, hypertrophy routines, and tracking to help pack on lean muscle mass.',
      icon: Dumbbell,
      bgImg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'Cardio Workouts',
      description: 'Endurance building sessions focusing on treadmills, spin cycles, and rowing machines for heart health.',
      icon: HeartPulse,
      bgImg: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'CrossFit Training',
      description: 'Functional high-intensity movements that challenge your strength, speed, and endurance.',
      icon: Activity,
      bgImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'Yoga Batches',
      description: 'Focus on flexibility, balance, core strength, and mental wellness in peaceful environments.',
      icon: Sparkles,
      bgImg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'Zumba Classes',
      description: 'Danced-based energetic workout sets that combine Latin and international music for fun calorie burning.',
      icon: ShieldAlert, // Using an alternative icon for fun dancing beats
      bgImg: 'https://images.unsplash.com/photo-1524594081293-190a2fe0baae?q=80&w=400&auto=format&fit=crop'
    },
    {
      title: 'Nutrition Guidance',
      description: 'Get custom meal plans, calorie tracking, and supplement consults from certified nutritionists.',
      icon: Apple,
      bgImg: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=400&auto=format&fit=crop'
    }
  ];

  return (
    <section id="services" className="py-24 bg-black relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-titanGold/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">WHAT WE OFFER</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            OUR PRE-DESIGNED <span className="gold-gradient-text">SERVICES</span>
          </h2>
          <p className="max-w-xl mx-auto text-white/60 text-sm sm:text-base mt-4">
            We provide a diverse range of training categories matching all goals, from complete beginners to advanced athletes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <div 
                key={index} 
                className="group relative rounded-2xl overflow-hidden glass border border-white/5 hover:border-titanGold/30 transition-all duration-300 hover:-translate-y-2 h-[350px] flex flex-col justify-end"
              >
                {/* Background image which gets color-graded on hover */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500 scale-100 group-hover:scale-110"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, rgba(15, 15, 15, 0.4) 0%, rgba(15, 15, 15, 0.8) 60%, rgba(15, 15, 15, 0.95) 100%), url('${svc.bgImg}')`
                  }}
                />

                {/* Card Content */}
                <div className="relative p-6 z-10 flex flex-col items-start w-full">
                  <div className="p-3 bg-titanGold/10 group-hover:bg-titanGold/20 rounded-xl mb-4 border border-titanGold/20 group-hover:border-titanGold/40 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-titanGold" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide uppercase mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-white/60 text-xs sm:text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                    {svc.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
