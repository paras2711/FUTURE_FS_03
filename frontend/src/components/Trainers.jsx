import React from 'react';
import { Dumbbell } from 'lucide-react';

// Custom inline SVG icons because social icons are not exported in some lucide-react versions
const Facebook = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Youtube = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
    <polygon points="10 15 15 12 10 9"/>
  </svg>
);

export default function Trainers() {
  const trainers = [
    {
      name: 'Rohan Malhotra',
      role: 'Head Strength Coach',
      exp: '8+ Years Exp',
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=400&auto=format&fit=crop',
      socials: { fb: '#', insta: '#', yt: '#' }
    },
    {
      name: 'Sarah D\'Souza',
      role: 'Nutrition & Fat Loss Specialist',
      exp: '6+ Years Exp',
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=400&auto=format&fit=crop',
      socials: { fb: '#', insta: '#', yt: '#' }
    },
    {
      name: 'Vikram Rathore',
      role: 'CrossFit Trainer & Athlete',
      exp: '5+ Years Exp',
      img: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=400&auto=format&fit=crop',
      socials: { fb: '#', insta: '#', yt: '#' }
    },
    {
      name: 'Anjali Sharma',
      role: 'Yoga & Flexibility Guide',
      exp: '7+ Years Exp',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop',
      socials: { fb: '#', insta: '#', yt: '#' }
    }
  ];

  return (
    <section id="trainers" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">ELITE COACHES</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            MEET OUR EXPERT <span className="gold-gradient-text">TRAINERS</span>
          </h2>
          <p className="max-w-xl mx-auto text-white/60 text-sm sm:text-base mt-4">
            Our certified coaches are here to design your path to fitness, monitor form, and keep you motivated every single day.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((t, idx) => (
            <div 
              key={idx} 
              className="group relative rounded-2xl overflow-hidden glass border border-white/5 hover:border-titanGold/30 transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              {/* Image box */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={t.img} 
                  alt={t.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                
                {/* Experience Tag */}
                <div className="absolute top-4 left-4 bg-black/80 border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-titanGold flex items-center gap-1">
                  <Dumbbell className="h-3 w-3" />
                  {t.exp}
                </div>
              </div>

              {/* Text content */}
              <div className="p-6 relative z-10 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide group-hover:text-titanGold transition-colors duration-300">
                    {t.name}
                  </h3>
                  <span className="text-white/60 text-xs sm:text-sm font-semibold tracking-wide uppercase mt-1 block">
                    {t.role}
                  </span>
                </div>

                {/* Social icons */}
                <div className="flex items-center space-x-4 mt-6">
                  <a 
                    href={t.socials.fb} 
                    className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-full text-white transition-all duration-300 flex items-center justify-center"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a 
                    href={t.socials.insta} 
                    className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-full text-white transition-all duration-300 flex items-center justify-center"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a 
                    href={t.socials.yt} 
                    className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-full text-white transition-all duration-300 flex items-center justify-center"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
