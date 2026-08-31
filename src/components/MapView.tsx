import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Plus, 
  X, 
  ExternalLink,
  Layers
} from 'lucide-react';
import type { Activity, DaySchedule } from '../data/mockData';

interface MapViewProps {
  itinerary: DaySchedule[];
  activeDay: number;
  onSelectDay: (dayNum: number) => void;
  onAddToItinerary: (activity: Activity) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  itinerary,
  activeDay,
  onSelectDay,
  onAddToItinerary
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    itinerary.find(d => d.dayNumber === activeDay)?.activities[0] || null
  );

  const currentDaySchedule = itinerary.find(d => d.dayNumber === activeDay) || itinerary[0];

  const categories = ['All', 'Culture', 'Food', 'Nature', 'Shopping', 'Nightlife', 'Activities'];

  const filteredActivities = currentDaySchedule.activities.filter(act => {
    if (selectedCategory === 'All') return true;
    return act.category === selectedCategory;
  });

  return (
    <div className="space-y-4 h-[calc(100vh-6rem)] flex flex-col">
      
      {/* Top Filter Bar */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3 shrink-0">
        
        {/* Day Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:inline">Day:</span>
          {itinerary.map(d => (
            <button
              key={d.dayNumber}
              onClick={() => {
                onSelectDay(d.dayNumber);
                setSelectedActivity(d.activities[0]);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeDay === d.dayNumber
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Day {d.dayNumber}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white font-bold'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Main Map Container */}
      <div className="relative flex-1 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-[#EBF0F5]">
        
        {/* Canvas Vector Map Graphics */}
        <svg className="w-full h-full" viewBox="0 0 1000 600">
          {/* River Chao Phraya */}
          <path d="M 200 0 C 350 180, 250 400, 450 600" stroke="#93C5FD" strokeWidth="65" fill="none" opacity="0.6" />
          
          {/* Main Highway & Roads Network */}
          <path d="M 0 180 Q 500 220 1000 160" stroke="#FFFFFF" strokeWidth="16" fill="none" />
          <path d="M 0 380 Q 500 340 1000 420" stroke="#FFFFFF" strokeWidth="16" fill="none" />
          <path d="M 320 0 L 320 600" stroke="#FFFFFF" strokeWidth="12" fill="none" />
          <path d="M 680 0 L 680 600" stroke="#FFFFFF" strokeWidth="12" fill="none" />

          {/* BTS Skytrain Green Line */}
          <path d="M 150 50 L 500 200 L 750 450" stroke="#10B981" strokeWidth="5" strokeDasharray="8,6" fill="none" opacity="0.8" />

          {/* Route Polylines Connecting Pins */}
          <polyline
            points="240,140 340,220 410,320 620,380 720,440"
            stroke="#0D9488"
            strokeWidth="4"
            strokeDasharray="8,5"
            fill="none"
          />

          {/* Interactive Pinned Activity Markers */}
          {filteredActivities.map((act, index) => {
            // Map coordinates simulation for SVG placement
            const positions = [
              { x: 240, y: 140 },
              { x: 340, y: 220 },
              { x: 410, y: 320 },
              { x: 620, y: 380 },
              { x: 720, y: 440 }
            ];
            const pos = positions[index % positions.length];
            const isSelected = selectedActivity?.id === act.id;

            return (
              <g
                key={act.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => setSelectedActivity(act)}
                className="cursor-pointer group"
              >
                {isSelected && (
                  <circle r="22" fill="#0D9488" opacity="0.25" className="animate-ping" />
                )}
                <circle
                  r={isSelected ? "18" : "15"}
                  fill={isSelected ? "#0D9488" : act.status === 'affected' ? "#F59E0B" : "#1E293B"}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  className="transition-all duration-200 group-hover:scale-110"
                />
                <text
                  textAnchor="middle"
                  dy="5"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="bold"
                >
                  {index + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center text-slate-700 hover:bg-white transition-colors cursor-pointer">
            <Navigation className="w-5 h-5 text-teal-600" />
          </button>
          <button className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center text-slate-700 hover:bg-white transition-colors cursor-pointer">
            <Layers className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Selected Place Detail Drawer */}
        {selectedActivity && (
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border border-slate-200/90 space-y-4 animate-scale-up z-20">
            
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-md">
                  {selectedActivity.category}
                </span>
                <span className="text-xs text-amber-500 font-bold flex items-center gap-0.5">
                  ★ {selectedActivity.rating}
                </span>
              </div>
              <button
                onClick={() => setSelectedActivity(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={selectedActivity.imageUrl}
                alt={selectedActivity.title}
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />
              <div>
                <h4 className="font-heading font-bold text-slate-900 text-base leading-tight">
                  {selectedActivity.title}
                </h4>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-teal-600" />
                  {selectedActivity.location}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedActivity.description}
            </p>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 font-semibold">
              <span className="text-slate-500">Duration: {selectedActivity.duration}</span>
              <span className="text-teal-700 font-extrabold">
                {selectedActivity.cost === 0 ? 'Free' : `$${selectedActivity.cost}`}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => onAddToItinerary(selectedActivity)}
                className="px-3 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                Add to Itinerary
              </button>
              <button
                onClick={() => alert(`Directions opened for ${selectedActivity.title}!`)}
                className="px-3 py-2 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs hover:bg-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Get Directions
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
