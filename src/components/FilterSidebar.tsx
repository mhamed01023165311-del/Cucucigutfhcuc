import React from 'react';
import { useStore } from '../store/useStore';
import { SlidersHorizontal, Star, Check } from 'lucide-react';

const AMENITIES_LIST = ['WiFi', 'Pool', 'Spa', 'Parking', 'Gym', 'Pet Friendly'];

export const FilterSidebar: React.FC = () => {
  const { searchParams, setSearchParams } = useStore();

  const handleAmenityToggle = (amenity: string) => {
    const exists = searchParams.amenities.includes(amenity);
    const updated = exists
      ? searchParams.amenities.filter((a) => a !== amenity)
      : [...searchParams.amenities, amenity];
    setSearchParams({ amenities: updated });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-6 shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <h3 className="font-bold text-lg flex items-center space-x-2">
          <SlidersHorizontal className="w-5 h-5 text-amber-400" />
          <span>Filters</span>
        </h3>
        <button
          onClick={() =>
            setSearchParams({
              minPrice: 0,
              maxPrice: 2000,
              amenities: [],
              minRating: 0,
            })
          }
          className="text-xs text-amber-400 hover:underline font-semibold"
        >
          Reset All
        </button>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-slate-300 flex justify-between">
          <span>Max Price per Night</span>
          <span className="text-amber-400 font-bold">${searchParams.maxPrice}</span>
        </label>
        <input
          type="range"
          min={100}
          max={2000}
          step={50}
          value={searchParams.maxPrice}
          onChange={(e) => setSearchParams({ maxPrice: Number(e.target.value) })}
          className="w-full accent-amber-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>$100</span>
          <span>$2,000+</span>
        </div>
      </div>

      {/* Star Rating Filter */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <label className="text-sm font-semibold text-slate-300">Minimum Rating</label>
        <div className="grid grid-cols-4 gap-2">
          {[0, 4.0, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              onClick={() => setSearchParams({ minRating: rating })}
              className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 border transition-all ${
                searchParams.minRating === rating
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600'
              }`}
            >
              <Star className="w-3 h-3 fill-current" />
              <span>{rating === 0 ? 'All' : `${rating}+`}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Amenities Checkboxes */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <label className="text-sm font-semibold text-slate-300">Amenities</label>
        <div className="space-y-2.5">
          {AMENITIES_LIST.map((amenity) => {
            const isChecked = searchParams.amenities.includes(amenity);
            return (
              <div
                key={amenity}
                onClick={() => handleAmenityToggle(amenity)}
                className="flex items-center justify-between p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 cursor-pointer transition-colors"
              >
                <span className="text-sm text-slate-200 font-medium">{amenity}</span>
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                    isChecked
                      ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                      : 'border-slate-600 bg-slate-900'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
