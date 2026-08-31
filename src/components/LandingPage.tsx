import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  CloudRain, 
  Compass, 
  ArrowRight, 
  ShieldCheck, 
  WifiOff, 
  Star, 
  CheckCircle2, 
  DollarSign, 
  Zap, 
  Globe, 
  ChevronRight
} from 'lucide-react';
import { POPULAR_DESTINATIONS, type Destination } from '../data/mockData';

interface LandingPageProps {
  onStartWizard: () => void;
  onExploreDemo: () => void;
  onExploreDestination?: (cityName: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartWizard,
  onExploreDemo,
  onExploreDestination
}) => {
  const [selectedDestination, setSelectedDestination] = React.useState<Destination>(POPULAR_DESTINATIONS[0]);

  return (
    <div className="space-y-20 pb-16 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal-200/40 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-amber-200/30 rounded-full blur-3xl -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>Next-Gen Real-Time AI Itinerary Engine</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Your trip. <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-teal-600 via-teal-700 to-amber-600 bg-clip-text text-transparent">
                Smarter from start to finish.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              TripPilot builds hyper-personalized trip itineraries in seconds and automatically adapts them when rainstorms, traffic delays, or venue closures strike. Don’t just book a trip—know exactly how to enjoy it.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartWizard}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base transition-all duration-200 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:scale-[1.02] flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>Plan My Trip</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onExploreDemo}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-200 shadow-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-500" />
                <span>See Interactive Demo</span>
              </button>
            </div>

            {/* Trust Pill Indicators */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 text-left max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
                <span className="text-xs font-bold text-slate-700">Personalized Plans</span>
              </div>
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-amber-600 shrink-0" />
                <span className="text-xs font-bold text-slate-700">Real-Time Alerts</span>
              </div>
              <div className="flex items-center gap-2">
                <WifiOff className="w-5 h-5 text-teal-600 shrink-0" />
                <span className="text-xs font-bold text-slate-700">Offline Ready</span>
              </div>
            </div>

          </div>

          {/* Hero Visual Mockup */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80"
                alt="Bangkok Itinerary Preview"
                className="w-full h-[460px] object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

              {/* Floating Overlay Card 1: Disruption Alert Teaser */}
              <div className="absolute top-6 left-6 right-6 glass-card rounded-2xl p-4 shadow-xl border border-white/60 animate-float-slow">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <CloudRain className="w-5 h-5 text-amber-600 animate-bounce" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">Live AI Adjustment</span>
                      <span className="text-[10px] font-semibold text-slate-500">2 mins ago</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">
                      Thunderstorm detected at 04:00 PM in Bangkok
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Recommending indoor <span className="font-semibold text-teal-700">Bangkok Art & Culture Centre</span>. Saved 35m transit!
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Overlay Card 2: Interactive Day Preview */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-slate-100">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-bold text-slate-800">Day 1: Bangkok Cultural Tour</span>
                  </div>
                  <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">
                    $120 Budget
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-slate-50 rounded-xl">
                    <span className="block text-[10px] text-slate-400 font-medium">09:00 AM</span>
                    <span className="font-bold text-slate-800 truncate block">Grand Palace</span>
                  </div>
                  <div className="p-2 bg-teal-50 border border-teal-200 rounded-xl">
                    <span className="block text-[10px] text-teal-600 font-medium">04:30 PM (AI)</span>
                    <span className="font-bold text-teal-900 truncate block">BACC Museum</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-xl">
                    <span className="block text-[10px] text-slate-400 font-medium">07:00 PM</span>
                    <span className="font-bold text-slate-800 truncate block">River Cruise</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. POPULAR DESTINATIONS */}
      <section id="discover" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Handcrafted AI Blueprints
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
            Explore Trending Destinations
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Select a city to inspect how TripPilot optimizes schedules, weather backups, and budget allocations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {POPULAR_DESTINATIONS.map((dest) => (
            <div
              key={dest.id}
              onClick={() => setSelectedDestination(dest)}
              className={`group rounded-2xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer ${
                selectedDestination.id === dest.id
                  ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-lg scale-102'
                  : 'border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md'
              }`}
            >

              <div className="relative h-44 overflow-hidden">
                <img
                  src={dest.imageUrl}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full text-[11px] font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span>{dest.rating}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-heading text-lg font-bold">{dest.name}</h3>
                  <p className="text-xs text-slate-200 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-teal-400" />
                    {dest.country}
                  </p>
                </div>
              </div>
              <div className="p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>{dest.weather}</span>
                  <span className="font-semibold text-slate-700">{dest.startingPrice}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {dest.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Destination Feature Box */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 rounded-2xl overflow-hidden h-48 md:h-full relative">
            <img src={selectedDestination.imageUrl} alt={selectedDestination.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <span className="text-xs font-semibold bg-teal-500/90 text-white px-2 py-0.5 rounded-md">Selected City</span>
              <h4 className="font-heading text-xl font-bold">{selectedDestination.name}</h4>
            </div>
          </div>
          <div className="md:col-span-8 space-y-4">
            <h3 className="font-heading text-2xl font-bold text-slate-900">
              Why travelers love {selectedDestination.name} with TripPilot
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {selectedDestination.description} TripPilot customizes morning-to-night routes, recommends optimal transit modes, and dynamically updates your itinerary if rain or heatwaves occur.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Automated Route Optimization</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Live Disruption Radar</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Budget Guardian</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  if (onExploreDestination) {
                    onExploreDestination(selectedDestination.name);
                  } else {
                    onExploreDemo();
                  }
                }}
                className="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-all inline-flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>Explore {selectedDestination.name} Dashboard</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={onStartWizard}
                className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Custom Plan →</span>
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* 3. THREE-STEP PROCESS */}
      <section id="how-it-works" className="bg-slate-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Seamless Workflow
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              How TripPilot Works in 3 Simple Steps
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              No endless searching or spreadsheet chaos. Tell us your vibe, and we handle the rest.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-8 space-y-4 hover:border-teal-500/50 transition-colors relative">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300 font-heading font-extrabold text-xl">
                1
              </div>
              <h3 className="font-heading text-xl font-bold text-white">Tell us your style</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Choose dates, budget, pace preference (Relaxed, Balanced, or Packed), and your core interests like food, culture, nature, or shopping.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-8 space-y-4 hover:border-amber-500/50 transition-colors relative">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 font-heading font-extrabold text-xl">
                2
              </div>
              <h3 className="font-heading text-xl font-bold text-white">Get your smart itinerary</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Our AI instantly arranges activities, transit timing between spots, opening hours, local ratings, and budget limits into a smooth day-by-day plan.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-8 space-y-4 hover:border-teal-500/50 transition-colors relative">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300 font-heading font-extrabold text-xl">
                3
              </div>
              <h3 className="font-heading text-xl font-bold text-white">Enjoy the journey</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Travel stress-free. If unexpected rain or traffic gridlock occurs, TripPilot alerts you and recommends instant indoor backup activities.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. FEATURE GRID */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Intelligent Features
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
            Built for Modern, Stress-Free Travel
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every tool you need to plan, track, and adapt on the go.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-slate-900">AI Precision Planning</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Curates hidden gems and popular landmarks aligned with your travel pace and personal taste.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <CloudRain className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-slate-900">Live Disruption Radar</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Monitors weather alerts, severe traffic jams, and closures to offer smart indoor alternatives.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-slate-900">Smart Budget Tracking</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Categorizes expenses, tracks daily spending limits, and warns you before you overspend.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <WifiOff className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-slate-900">Offline Trip Mode</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Access your full itinerary, maps, offline passes, and offline recommendations anywhere without roaming data.
            </p>
          </div>

        </div>

      </section>

      {/* 5. TESTIMONIALS */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Loved By Travelers
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
            Real Stories From the Road
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
              "When a torrential downpour hit Bangkok, TripPilot notified me before I even left the cafe and suggested the art museum nearby. It saved our afternoon!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Elena R."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-xs text-slate-900">Elena Rostova</h4>
                <p className="text-[11px] text-slate-500">Solo Traveler from Berlin</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
              "Planning a 5-day trip to Tokyo for a family of 4 usually takes me 20 hours. TripPilot generated a perfect balanced schedule with budget limits in 2 minutes."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                alt="Marcus K."
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-xs text-slate-900">Marcus Chen</h4>
                <p className="text-[11px] text-slate-500">Family Trip Planner from San Francisco</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
              "The budget tracker circular chart and live expense logging kept our Bali honeymoon right on target without awkward money conversations."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                alt="Sarah & David"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-xs text-slate-900">Sarah & David</h4>
                <p className="text-[11px] text-slate-500">Honeymooners from London</p>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* 6. FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-xl text-center md:text-left z-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to experience smarter, worry-free travel?
            </h2>
            <p className="text-teal-100 text-sm sm:text-base leading-relaxed">
              Create your customized itinerary in under 2 minutes. Free to try with instant real-time AI adjustments.
            </p>
          </div>

          <div className="z-10 w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <button
              onClick={onStartWizard}
              className="px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-base transition-all shadow-lg hover:scale-102 cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-slate-950" />
              <span>Create My Trip Now</span>
            </button>
          </div>

          {/* Background Decorative Circle */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-slate-200/80 pt-12 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-200/60">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-heading text-lg font-bold text-slate-900">TripPilot</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your Personal AI Travel Companion. Smart itineraries with real-time disruption monitoring for stress-free journeys.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><a href="#discover" className="hover:text-teal-600">AI Itinerary Builder</a></li>
              <li><a href="#features" className="hover:text-teal-600">Live Weather Radar</a></li>
              <li><a href="#features" className="hover:text-teal-600">Smart Budgeting</a></li>
              <li><a href="#features" className="hover:text-teal-600">Offline Trip Mode</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-3">Popular Cities</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><button onClick={onStartWizard} className="hover:text-teal-600 text-left">Bangkok 4-Day Plan</button></li>
              <li><button onClick={onStartWizard} className="hover:text-teal-600 text-left">Tokyo Cultural Tour</button></li>
              <li><button onClick={onStartWizard} className="hover:text-teal-600 text-left">Paris Romance Blueprint</button></li>
              <li><button onClick={onStartWizard} className="hover:text-teal-600 text-left">Bali Wellness Retreat</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-3">Legal & Trust</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><a href="#" className="hover:text-teal-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-teal-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-teal-600">Security & AI Ethics</a></li>
              <li><a href="#" className="hover:text-teal-600">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 TripPilot Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-500">
              <Globe className="w-3.5 h-3.5" /> English (US) • USD ($)
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
};
