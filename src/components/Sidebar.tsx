import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  Wallet, 
  Bookmark, 
  Heart, 
  Settings, 
  Sparkles,
  CloudRain,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  destinationName?: string;
  country?: string;
  hasActiveAlert?: boolean;
  onOpenAlert?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  destinationName = 'Bangkok',
  country = 'Thailand',
  hasActiveAlert = false,
  onOpenAlert
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Overview & Plan', icon: LayoutDashboard },
    { id: 'map', label: 'Interactive Map', icon: Map },
    { id: 'budget', label: 'Smart Budget', icon: Wallet },
    { id: 'bookings', label: 'Bookings & Passes', icon: Bookmark },
    { id: 'saved', label: 'Saved Places', icon: Heart },
    { id: 'settings', label: 'Preferences', icon: Settings },
  ];

  return (
    <aside className="w-64 shrink-0 hidden md:block bg-white border-r border-slate-200/80 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between">
      
      <div className="space-y-6">
        {/* Active Trip Badge */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
              Active Trip
            </span>
            <span className="text-xs font-semibold text-slate-500">4 Days</span>
          </div>
          <div>
            <h3 className="font-heading font-bold text-slate-900 text-base leading-snug">{destinationName}, {country}</h3>
            <p className="text-xs text-slate-500 font-medium">Oct 12 – Oct 15, 2026</p>
          </div>
          
          {/* Status Indicator */}
          {hasActiveAlert ? (
            <button 
              onClick={onOpenAlert}
              className="w-full mt-2 flex items-center justify-between p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-1.5 font-semibold">
                <CloudRain className="w-4 h-4 text-amber-600 animate-bounce" />
                Weather Disruption
              </span>
              <ChevronRight className="w-4 h-4 text-amber-600" />
            </button>
          ) : (
            <div className="flex items-center gap-1.5 pt-1 text-xs text-emerald-700 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              All plans look good
            </div>
          )}
        </div>

        {/* Nav Links */}
        <nav className="space-y-1">
          <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Navigation</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-teal-50 text-teal-700 shadow-sm border border-teal-200/60'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* AI Guardian Widget */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-4 space-y-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-2 -translate-y-2 w-20 h-20 bg-teal-500/20 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-teal-300 tracking-wide uppercase">AI Guardian Active</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Continuously monitoring local weather, traffic gridlock, and venue hours in {destinationName}.
        </p>
      </div>

    </aside>
  );
};
