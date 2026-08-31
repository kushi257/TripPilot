import React from 'react';
import { Compass, Sparkles, Menu, X, Bell } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onStartWizard: () => void;
  hasActiveAlert?: boolean;
  onOpenAlert?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onStartWizard,
  hasActiveAlert = false,
  onOpenAlert
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isAppView = ['dashboard', 'map', 'budget', 'bookings', 'saved', 'settings'].includes(currentView);

  return (
    <nav className="sticky top-0 z-40 glass-nav transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20 group-hover:scale-105 transition-transform duration-200">
              <Compass className="w-5 h-5 animate-pulse-subtle" />
            </div>
            <div>
              <span className="font-heading text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                TripPilot
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200 uppercase tracking-wider">
                  AI
                </span>
              </span>
              <p className="text-[11px] text-slate-500 font-medium -mt-1 hidden sm:block">Your Intelligent Travel Companion</p>
            </div>
          </button>

          {/* Desktop Nav Links (Landing View) */}
          {!isAppView && (
            <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
              <a href="#discover" className="hover:text-teal-600 transition-colors">Discover</a>
              <a href="#how-it-works" className="hover:text-teal-600 transition-colors">How it Works</a>
              <a href="#features" className="hover:text-teal-600 transition-colors">Features</a>
              <a href="#testimonials" className="hover:text-teal-600 transition-colors">Stories</a>
            </div>
          )}

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {hasActiveAlert && (
              <button
                onClick={onOpenAlert}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold hover:bg-amber-100 transition-all cursor-pointer animate-alert-glow"
              >
                <Bell className="w-4 h-4 text-amber-600 animate-bounce" />
                <span>1 Disruption Alert</span>
              </button>
            )}

            {isAppView ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onNavigate('landing')}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Exit App Demo
                </button>
                <button
                  onClick={onStartWizard}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-all shadow-sm hover:shadow cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  New Trip Plan
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onNavigate('dashboard')}
                  className="text-xs font-semibold text-slate-700 hover:text-teal-600 px-3.5 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Demo Dashboard
                </button>
                <button
                  onClick={onStartWizard}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-all shadow-md shadow-teal-600/20 hover:scale-102 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Plan My Trip
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 md:hidden">
            {hasActiveAlert && (
              <button
                onClick={onOpenAlert}
                className="p-2 rounded-lg bg-amber-100 text-amber-700 border border-amber-300"
              >
                <Bell className="w-5 h-5 text-amber-600" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3">
          <button 
            onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Home Landing Page
          </button>
          <button 
            onClick={() => { onNavigate('dashboard'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Itinerary Dashboard (Bangkok 4-Day)
          </button>
          <button 
            onClick={() => { onNavigate('map'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Map View
          </button>
          <button 
            onClick={() => { onNavigate('budget'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Smart Budget Tracker
          </button>
          <button 
            onClick={() => { onNavigate('bookings'); setMobileMenuOpen(false); }}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Bookings & Reservations
          </button>
          
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => { onStartWizard(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-teal-600 text-white font-semibold text-sm shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Create New Trip Plan
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
