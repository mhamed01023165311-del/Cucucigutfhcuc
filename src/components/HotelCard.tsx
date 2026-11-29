import React, { useState } from 'react';
import { Hotel } from '../types';
import { useStore } from '../store/useStore';
import { Star, MapPin, Heart, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export const HotelCard: React.FC<{ hotel: Hotel }> = ({ hotel }) => {
  const { favorites, toggleFavorite, setSelectedHotel } = useStore();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const isFavorite = favorites.includes(hotel.id);
  const images = hotel.images && hotel.images.length > 0 ? hotel.images : ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      onClick={() => setSelectedHotel(hotel)}
      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-amber-500/50 transition-all duration-300 flex flex-col group cursor-pointer"
    >
      {/* Image Carousel Container */}
      <div className="relative h-64 overflow-hidden bg-slate-950">
        <img
          src={images[currentImageIndex]}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Carousel controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-900"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-900"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5">
              {images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-amber-400 w-3' : 'bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(hotel.id);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
            }`}
          />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 border border-slate-700">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-white">{hotel.base_rating}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center space-x-1.5 text-slate-400 text-xs mb-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{hotel.city}</span>
          </div>
          <h3 className="font-bold text-lg text-white group-hover:text-amber-400 transition-colors line-clamp-1">
            {hotel.name}
          </h3>
          <p className="text-slate-400 text-sm mt-1 line-clamp-2">
            {hotel.description}
          </p>
        </div>

        {/* Footer Price & Action */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 uppercase tracking-wider block">Starting from</span>
            <div className="text-xl font-black text-amber-400">
              ${hotel.min_price || 280} <span className="text-xs font-normal text-slate-400">/ night</span>
            </div>
          </div>
          <button className="bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-1.5 transition-all">
            <span>View Stay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
