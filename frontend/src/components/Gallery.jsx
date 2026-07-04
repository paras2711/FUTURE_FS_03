import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export default function Gallery() {
  const [photoIndex, setPhotoIndex] = useState(null);

  const images = [
    {
      title: 'Premium Gym Floor',
      category: 'Interior',
      url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Olympic Lifting Zone',
      category: 'Equipment',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'High-Intensity CrossFit',
      category: 'Workout',
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Power Squat Racks',
      category: 'Equipment',
      url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Group Zumba Session',
      category: 'Members',
      url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Elite Personal Coaching',
      category: 'Trainers',
      url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const openLightbox = (index) => {
    setPhotoIndex(index);
  };

  const closeLightbox = () => {
    setPhotoIndex(null);
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % images.length);
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">OUR GALLERY</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            EXPLORE THE <span className="gold-gradient-text">TITAN WORLD</span>
          </h2>
          <p className="max-w-xl mx-auto text-white/60 text-sm sm:text-base mt-4">
            Take a visual tour of our spacious workout floors, elite equipment setup, and intense training moments.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div 
              key={idx}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/5 cursor-pointer"
            >
              {/* Photo */}
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />

              {/* Tint overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4" />

              {/* Content on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-4 text-center z-10">
                <div className="p-3 bg-titanGold text-black rounded-full mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                  <Eye className="h-5 w-5" />
                </div>
                <span className="text-titanGold text-xs font-bold uppercase tracking-widest mb-1">{img.category}</span>
                <h3 className="text-white text-lg font-bold uppercase tracking-wide">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {photoIndex !== null && (
        <div 
          className="fixed inset-0 bg-black/95 z-55 flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
          style={{ zIndex: 100 }}
        >
          {/* Top panel buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-4">
            <span className="text-white/60 text-sm font-semibold">
              {photoIndex + 1} / {images.length}
            </span>
            <button 
              onClick={closeLightbox}
              className="p-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Left Arrow */}
          <button 
            onClick={prevPhoto}
            className="absolute left-4 p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Expanded Image */}
          <div 
            className="max-w-4xl max-h-[80vh] rounded-xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={images[photoIndex].url} 
              alt={images[photoIndex].title} 
              className="w-full h-full object-contain"
            />
            {/* Title panel */}
            <div className="bg-black/80 border-t border-white/5 p-4 text-center">
              <span className="text-titanGold text-xs font-extrabold uppercase tracking-widest">{images[photoIndex].category}</span>
              <h4 className="text-white text-lg font-bold uppercase tracking-wide mt-1">{images[photoIndex].title}</h4>
            </div>
          </div>

          {/* Right Arrow */}
          <button 
            onClick={nextPhoto}
            className="absolute right-4 p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors duration-200"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
