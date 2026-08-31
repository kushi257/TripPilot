import React from 'react';
import { MapPin, Plus, Star } from 'lucide-react';
import type { Activity } from '../data/mockData';

interface SavedPlacesProps {
  onAddToItinerary: (activity: Activity) => void;
}

export const SavedPlacesPage: React.FC<SavedPlacesProps> = ({ onAddToItinerary }) => {
  const savedItems: Activity[] = [
    {
      id: 'saved-1',
      time: 'Flexible',
      title: 'Wat Arun (Temple of Dawn)',
      category: 'Culture',
      location: '158 Thanon Wang Doem, Wat Arun',
      cost: 5,
      duration: '1.5 hrs',
      rating: 4.9,
      imageUrl: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=600&q=80',
      description: 'Iconic riverside temple covered in colourful porcelain mosaic pieces.',
      coordinates: { lat: 13.7437, lng: 100.4888 }
    },
    {
      id: 'saved-2',
      time: 'Flexible',
      title: 'Jay Fai Michelin Crab Omelette',
      category: 'Food',
      location: '327 Maha Chai Rd, Samphanthawong',
      cost: 35,
      duration: '2.0 hrs',
      rating: 4.8,
      imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80',
      description: 'World-famous Michelin starred street food chef cooking over roaring wood-fired wok.',
      coordinates: { lat: 13.7527, lng: 100.5047 }
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-wider bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
          Wishlist & Ideas
        </span>
        <h1 className="font-heading text-3xl font-extrabold text-slate-900 mt-2">
          Saved Places & Attractions
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Spots saved for future trip planning or quick backup replacements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savedItems.map(item => (
          <div key={item.id} className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
            <div className="relative h-44 rounded-2xl overflow-hidden">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1 shadow-xs">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{item.rating}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                {item.category}
              </span>
              <h3 className="font-heading font-bold text-slate-900 text-lg">{item.title}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {item.location}
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <span className="text-sm font-extrabold text-slate-900">${item.cost}</span>
              <button
                onClick={() => onAddToItinerary(item)}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add to Schedule
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
