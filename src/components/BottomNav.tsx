import React from 'react';
import { LayoutDashboard, Map, Wallet, Bookmark, Bell } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
  hasActiveAlert?: boolean;
  onOpenAlert?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  hasActiveAlert = false,
  onOpenAlert
}) => {
  const items = [
    { id: 'dashboard', label: 'Plan', icon: LayoutDashboard },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'budget', label: 'Budget', icon: Wallet },
    { id: 'bookings', label: 'Passes', icon: Bookmark },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
              isActive ? 'text-teal-600 font-bold' : 'text-slate-500 font-medium'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
            <span className="text-[10px]">{item.label}</span>
          </button>
        );
      })}

      {hasActiveAlert && (
        <button
          onClick={onOpenAlert}
          className="flex flex-col items-center gap-1 py-1 px-3 text-amber-600 font-bold relative animate-pulse"
        >
          <div className="relative">
            <Bell className="w-5 h-5 text-amber-600" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white" />
          </div>
          <span className="text-[10px]">Alert</span>
        </button>
      )}
    </div>
  );
};
