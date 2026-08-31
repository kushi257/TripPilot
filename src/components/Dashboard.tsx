import React from 'react';
import { 
  Calendar, 
  MapPin, 
  CloudRain, 
  Sun, 
  Sparkles, 
  Plus, 
  Share2, 
  Download, 
  Clock, 
  AlertTriangle, 
  Compass, 
  Utensils, 
  Landmark, 
  TreePine, 
  ShoppingBag, 
  Moon, 
  Heart, 
  ChevronRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import type { DaySchedule, DisruptionAlert } from '../data/mockData';

interface DashboardProps {
  destinationName: string;
  country: string;
  weather: string;
  totalBudget: number;
  alert: DisruptionAlert;
  itinerary: DaySchedule[];
  activeDay: number;
  onSelectDay: (dayNum: number) => void;
  onOpenAlertModal: () => void;
  hasActiveAlert: boolean;
  onTriggerDisruption: () => void;
  onNavigateToMap: () => void;
  onNavigateToBudget: () => void;
  onAddActivity: () => void;
  onShareTrip: () => void;
  onDownloadOffline: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  destinationName,
  country,
  weather,
  totalBudget,
  alert,
  itinerary,
  activeDay,
  onSelectDay,
  onOpenAlertModal,
  hasActiveAlert,
  onTriggerDisruption,
  onNavigateToMap,
  onNavigateToBudget,
  onAddActivity,
  onShareTrip,
  onDownloadOffline
}) => {
  const currentDaySchedule = itinerary.find(d => d.dayNumber === activeDay) || itinerary[0];

  // Calculate totals
  const totalTripCost = itinerary.reduce((sum, day) => 
    sum + day.activities.reduce((aSum, act) => aSum + act.cost, 0), 0
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Culture': return Landmark;
      case 'Food': return Utensils;
      case 'Nature': return TreePine;
      case 'Shopping': return ShoppingBag;
      case 'Nightlife': return Moon;
      case 'Wellness': return Heart;
      default: return Compass;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. TOP HEADER BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-slate-800">
        
        {/* Background Graphic Accent */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-3 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300 bg-teal-500/20 border border-teal-400/30 px-3 py-1 rounded-full">
                Interactive Itinerary Dashboard
              </span>
              
              {hasActiveAlert ? (
                <button
                  onClick={onOpenAlertModal}
                  className="text-[11px] font-bold text-amber-200 bg-amber-500/30 border border-amber-400/50 px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse cursor-pointer"
                >
                  <CloudRain className="w-3.5 h-3.5 text-amber-300" />
                  <span>Disruption Alert Active</span>
                </button>
              ) : (
                <span className="text-[11px] font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                  <span>All Plans Look Good</span>
                </span>
              )}
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {itinerary.length} Days in {destinationName}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-teal-400" /> Oct 12 – Oct 15, 2026
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-amber-400" /> {country}
              </span>
            </p>
          </div>

          {/* Quick Metrics & Weather Pill */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
              <span className="text-[10px] text-slate-300 block font-medium">Weather Forecast</span>
              <span className="text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-center gap-1 mt-0.5">
                <Sun className="w-4 h-4 text-amber-300" /> {weather}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
              <span className="text-[10px] text-slate-300 block font-medium">Est. Activities Cost</span>
              <span className="text-xs sm:text-sm font-bold text-white mt-0.5 block">
                ${totalTripCost} / ${totalBudget}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center col-span-2 sm:col-span-1">
              <span className="text-[10px] text-slate-300 block font-medium">AI Guardian</span>
              <span className="text-xs font-bold text-emerald-300 flex items-center justify-center gap-1 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-300" /> Active Radar
              </span>
            </div>

          </div>

        </div>

        {/* Quick Action Toolbar */}
        <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onAddActivity}
              className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Activity</span>
            </button>
            <button
              onClick={onTriggerDisruption}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-300" />
              <span>⚡ Simulate Weather Alert</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onShareTrip}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <button
              onClick={onDownloadOffline}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Offline</span>
            </button>
          </div>
        </div>

      </div>

      {/* 2. REAL-TIME DISRUPTION ALERT BANNER (IF ACTIVE) */}
      {hasActiveAlert && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-4 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-alert-glow">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center shrink-0">
              <CloudRain className="w-6 h-6 text-amber-100 animate-bounce" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full text-amber-100">
                Action Required
              </span>
              <h3 className="font-bold text-sm sm:text-base mt-0.5">
                {alert.title} — {alert.affectedActivityTitle} ({alert.time})
              </h3>
              <p className="text-xs text-amber-100 mt-0.5">
                {alert.impactSummary}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenAlertModal}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-xs hover:bg-amber-50 transition-all shadow-md shrink-0 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Review AI Recommendation</span>
            <ChevronRight className="w-4 h-4 text-slate-900" />
          </button>
        </div>
      )}

      {/* 3. DAY TABS & TIMELINE SCHEDULE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Day Tabs & Activity Timeline */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Day Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {itinerary.map((day) => {
              const isActive = day.dayNumber === activeDay;
              const hasAffectedItem = day.activities.some(a => a.status === 'affected');
              return (
                <button
                  key={day.dayNumber}
                  onClick={() => onSelectDay(day.dayNumber)}
                  className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/80'
                  }`}
                >
                  <span>Day {day.dayNumber}</span>
                  <span className={`text-[10px] ${isActive ? 'text-teal-100' : 'text-slate-400'}`}>
                    {day.date.split(',')[0]}
                  </span>
                  {hasAffectedItem && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Day Title & Meta */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <h2 className="font-heading font-bold text-slate-900 text-lg">
                Day {currentDaySchedule.dayNumber}: {currentDaySchedule.title}
              </h2>
              <p className="text-xs text-slate-500 font-medium">{currentDaySchedule.date} • {currentDaySchedule.activities.length} Activities planned</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block font-medium">Day Estimated Cost</span>
              <span className="text-sm font-bold text-teal-700">
                ${currentDaySchedule.activities.reduce((s, a) => s + a.cost, 0)}
              </span>
            </div>
          </div>

          {/* Activity Timeline List */}
          <div className="space-y-4 relative before:absolute before:top-4 before:bottom-4 before:left-6 before:w-0.5 before:bg-slate-200/80">
            {currentDaySchedule.activities.map((act, index) => {
              const CategoryIcon = getCategoryIcon(act.category);
              const isAffected = act.status === 'affected';
              const isAlternative = act.status === 'alternative';
              const isRescheduled = act.status === 'rescheduled';

              return (
                <div
                  key={act.id}
                  className={`relative pl-14 transition-all duration-300 ${
                    isAffected ? 'scale-101' : ''
                  }`}
                >
                  {/* Timeline Dot Icon */}
                  <div className={`absolute left-3 top-4 -translate-x-1/2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-sm z-10 ${
                    isAffected 
                      ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-bounce'
                      : isAlternative || isRescheduled
                      ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                      : 'bg-white border-2 border-slate-300 text-slate-600'
                  }`}>
                    {index + 1}
                  </div>

                  {/* Activity Card */}
                  <div className={`bg-white rounded-2xl border p-4 sm:p-5 shadow-xs hover:shadow-md transition-all space-y-3 ${
                    isAffected
                      ? 'border-amber-400 bg-amber-50/40 ring-2 ring-amber-400/30'
                      : isAlternative || isRescheduled
                      ? 'border-teal-400 bg-teal-50/20'
                      : 'border-slate-200/80 hover:border-slate-300'
                  }`}>
                    
                    {/* Status Badges */}
                    {isAffected && (
                      <div className="p-2.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          {alert.title}
                        </span>
                        <button
                          onClick={onOpenAlertModal}
                          className="text-[11px] bg-amber-600 text-white px-2.5 py-1 rounded-lg hover:bg-amber-700 cursor-pointer"
                        >
                          Fix Plan
                        </button>
                      </div>
                    )}

                    {isAlternative && (
                      <div className="p-2 rounded-xl bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        AI Recommended Replacement Applied!
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      
                      <div className="flex items-start gap-3">
                        <img
                          src={act.imageUrl}
                          alt={act.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                              <CategoryIcon className="w-3 h-3 text-teal-600" />
                              {act.category}
                            </span>
                            <span className="text-xs font-bold text-teal-700">
                              {act.time}
                            </span>
                            <span className="text-xs text-slate-400">({act.duration})</span>
                          </div>

                          <h3 className="font-heading font-bold text-slate-900 text-base">
                            {act.title}
                          </h3>

                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {act.location}
                          </p>
                        </div>
                      </div>

                      <div className="text-left sm:text-right shrink-0">
                        <span className="text-sm font-extrabold text-slate-900 block">
                          {act.cost === 0 ? 'Free' : `$${act.cost}`}
                        </span>
                        <span className="text-[11px] text-amber-500 font-bold flex items-center sm:justify-end gap-0.5">
                          ★ {act.rating}
                        </span>
                      </div>

                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5">
                      {act.description}
                    </p>

                    {act.travelTime && (
                      <div className="text-[11px] font-semibold text-slate-500 bg-slate-50 p-2 rounded-xl flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        <span>Transit info: {act.travelTime}</span>
                      </div>
                    )}

                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Right Column: Map Preview & Quick Actions Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Map Preview Widget */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-slate-900 text-base flex items-center gap-2">
                <Compass className="w-5 h-5 text-teal-600" />
                Day {activeDay} Route Preview ({destinationName})
              </h3>
              <button
                onClick={onNavigateToMap}
                className="text-xs font-bold text-teal-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Full Map</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Static Canvas Visual Map Placeholder */}
            <div
              onClick={onNavigateToMap}
              className="relative h-56 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 group cursor-pointer"
            >
              {/* Simulated Styled Vector Map Background */}
              <svg className="w-full h-full bg-[#EBF0F5]" viewBox="0 0 400 300">
                <path d="M 50 0 C 120 80, 80 200, 180 300" stroke="#93C5FD" strokeWidth="32" fill="none" opacity="0.6" />
                <path d="M 0 100 Q 200 120 400 90" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                <path d="M 0 200 Q 200 180 400 220" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                <path d="M 150 0 L 150 300" stroke="#FFFFFF" strokeWidth="6" fill="none" />
                <path d="M 280 0 L 280 300" stroke="#FFFFFF" strokeWidth="6" fill="none" />

                <polyline points="100,70 140,110 170,160 260,190" stroke="#0D9488" strokeWidth="3" strokeDasharray="6,4" fill="none" />

                <g transform="translate(100, 70)">
                  <circle r="12" fill="#0D9488" />
                  <text textAnchor="middle" dy="4" fill="white" fontSize="11" fontWeight="bold">1</text>
                </g>

                <g transform="translate(140, 110)">
                  <circle r="12" fill="#0D9488" />
                  <text textAnchor="middle" dy="4" fill="white" fontSize="11" fontWeight="bold">2</text>
                </g>

                <g transform="translate(170, 160)">
                  <circle r="12" fill="#0D9488" />
                  <text textAnchor="middle" dy="4" fill="white" fontSize="11" fontWeight="bold">3</text>
                </g>

                {hasActiveAlert ? (
                  <g transform="translate(260, 190)">
                    <circle r="14" fill="#F59E0B" className="animate-ping" opacity="0.7" />
                    <circle r="12" fill="#F59E0B" />
                    <text textAnchor="middle" dy="4" fill="white" fontSize="11" fontWeight="bold">4</text>
                  </g>
                ) : (
                  <g transform="translate(260, 190)">
                    <circle r="12" fill="#0D9488" />
                    <text textAnchor="middle" dy="4" fill="white" fontSize="11" fontWeight="bold">4</text>
                  </g>
                )}
              </svg>

              <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md p-2 rounded-xl text-center text-xs font-bold text-slate-800 shadow-sm group-hover:bg-white transition-colors">
                Click to open Full Map of {destinationName} 🗺️
              </div>
            </div>

            <div className="text-xs text-slate-500 space-y-1">
              <div className="flex justify-between font-semibold">
                <span>Total Transit Time Today</span>
                <span className="text-slate-800 font-bold">~45 mins</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Recommended Transit</span>
                <span className="text-teal-700 font-bold">Express Metro / Private Transit</span>
              </div>
            </div>
          </div>

          {/* Budget Widget Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-slate-900 text-base">
                {destinationName} Budget
              </h3>
              <button
                onClick={onNavigateToBudget}
                className="text-xs font-bold text-teal-600 hover:underline cursor-pointer"
              >
                View Breakdown
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600">Spent: ${totalTripCost}</span>
                <span className="text-slate-900">Cap: ${totalBudget}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-teal-600 h-full rounded-full transition-all"
                  style={{ width: `${Math.min(Math.round((totalTripCost / totalBudget) * 100), 100)}%` }} 
                />
              </div>
              <p className="text-[11px] text-slate-500">
                You are <strong>${totalBudget - totalTripCost} under budget</strong> cap for {destinationName}!
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
