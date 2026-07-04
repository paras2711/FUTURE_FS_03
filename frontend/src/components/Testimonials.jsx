import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      name: 'Rahul Sen',
      role: 'Member since 2024 (Muscle Gain)',
      rating: 5,
      text: 'Titan Fitness completely changed my approach to gym workouts. The coaching is phenomenal and the Hammer Strength equipment is top-tier. I managed to gain 6kg of lean muscle mass in 6 months!',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Priya Patel',
      role: 'Member since 2025 (Weight Loss)',
      rating: 5,
      text: 'The CrossFit batches and cardio sessions here are high energy and addictive. The coaches check your posture diligently and the custom diet chart helped me lose 12kg of stubborn weight!',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Aditya Roy',
      role: 'Member since 2023 (General Fitness)',
      rating: 5,
      text: 'Titan is by far the cleanest and most hygienic gym in town. Locker rooms and steam zones are clean and spacious. The 24/7 access is super convenient for my night shift schedule.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-24 bg-titanDark relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-titanGold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">REVIEWS</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            WHAT OUR <span className="gold-gradient-text">MEMBERS SAY</span>
          </h2>
        </div>

        {/* Testimonials Slider Box */}
        <div className="relative glass p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl">
          {/* Quote Icon decorative */}
          <div className="absolute top-6 right-8 text-white/5 pointer-events-none">
            <Quote className="h-24 w-24 transform rotate-180" />
          </div>

          <div className="flex flex-col items-center text-center">
            {/* Member Photo */}
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-titanGold mb-6 shadow-lg">
              <img 
                src={reviews[activeIndex].img} 
                alt={reviews[activeIndex].name} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Stars */}
            <div className="flex items-center space-x-1 mb-4">
              {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-titanGold fill-titanGold" />
              ))}
            </div>

            {/* Review text */}
            <p className="text-white/80 text-base sm:text-lg leading-relaxed italic mb-8 max-w-2xl">
              "{reviews[activeIndex].text}"
            </p>

            {/* Reviewer Details */}
            <div>
              <h4 className="text-xl font-bold text-white uppercase tracking-wider">{reviews[activeIndex].name}</h4>
              <span className="text-titanGold text-xs font-semibold uppercase tracking-widest mt-1 block">
                {reviews[activeIndex].role}
              </span>
            </div>
          </div>

          {/* Slider controls */}
          <div className="flex justify-center items-center space-x-4 mt-10">
            <button 
              onClick={handlePrev}
              className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Slide Indicators */}
            <div className="flex space-x-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-6 bg-titanGold' : 'w-2 bg-white/20'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={handleNext}
              className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
