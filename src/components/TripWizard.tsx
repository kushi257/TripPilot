import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  Compass, 
  Flame, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Sliders,
  Utensils,
  Camera,
  TreePine,
  ShoppingBag,
  Moon,
  Landmark,
  Shield,
  Heart
} from 'lucide-react';

interface TripWizardProps {
  onComplete: (tripData: any) => void;
  onCancel: () => void;
}

export const TripWizard: React.FC<TripWizardProps> = ({ onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;

  // Form State
  const [destination, setDestination] = useState('Bangkok, Thailand');
  const [dates, setDates] = useState({ start: '2026-10-12', end: '2026-10-15' });
  const [travelersCount, setTravelersCount] = useState('Couple (2 people)');
  const [budgetType, setBudgetType] = useState('mid'); // budget, mid, luxury, custom
  const [currency, setCurrency] = useState('USD');
  const [customBudget, setCustomBudget] = useState('1200');
  const [travelStyle, setTravelStyle] = useState('Cultural & Food Explorer');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'food', 'culture', 'history', 'shopping', 'photography'
  ]);
  const [pacePreference, setPacePreference] = useState<'Relaxed' | 'Balanced' | 'Packed'>('Balanced');
  const [specialRequirements, setSpecialRequirements] = useState<string[]>([
    'Vegetarian options available', 'Prefer air-conditioned transit during peak heat'
  ]);
  const [reqInput, setReqInput] = useState('');

  // AI Loading State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Evaluating destination data...');

  const interestOptions = [
    { id: 'food', label: 'Food & Culinary', icon: Utensils },
    { id: 'culture', label: 'Culture & Temples', icon: Landmark },
    { id: 'nature', label: 'Nature & Parks', icon: TreePine },
    { id: 'shopping', label: 'Shopping & Markets', icon: ShoppingBag },
    { id: 'nightlife', label: 'Nightlife & Bars', icon: Moon },
    { id: 'history', label: 'History & Museums', icon: Compass },
    { id: 'adventure', label: 'Outdoor Adventure', icon: Flame },
    { id: 'wellness', label: 'Wellness & Spas', icon: Heart },
    { id: 'photography', label: 'Photography Spots', icon: Camera },
  ];

  const toggleInterest = (id: string) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter(item => item !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Trigger AI Generation sequence
      startAiGeneration();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const startAiGeneration = () => {
    setIsGenerating(true);
    setGenerationProgress(15);
    setLoadingText(`Searching 1,400+ local experiences in ${destination}...`);

    setTimeout(() => {
      setGenerationProgress(40);
      setLoadingText('Checking 5-day weather forecasts & rain probabilities...');
    }, 1200);

    setTimeout(() => {
      setGenerationProgress(70);
      setLoadingText('Calculating BTS, MRT, & boat transit times between spots...');
    }, 2400);

    setTimeout(() => {
      setGenerationProgress(90);
      setLoadingText(`Optimizing schedule for ${pacePreference} pace within $${customBudget} budget...`);
    }, 3600);

    setTimeout(() => {
      setGenerationProgress(100);
      setLoadingText('Finalizing your custom TripPilot dashboard!');
      setTimeout(() => {
        onComplete({
          destination,
          dates,
          travelersCount,
          customBudget,
          travelStyle,
          selectedInterests,
          pacePreference,
          specialRequirements
        });
      }, 800);
    }, 4500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Trip Setup Wizard
          </span>
          <h2 className="font-heading text-2xl font-bold text-slate-900 mt-1">
            Craft Your Custom Itinerary
          </h2>
        </div>
        <button
          onClick={onCancel}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          Cancel
        </button>
      </div>

      {/* Progress Bar */}
      {!isGenerating && (
        <div className="space-y-2 mb-8">
          <div className="flex justify-between text-xs font-bold text-slate-600">
            <span>Step {currentStep} of {totalSteps}</span>
            <span>{Math.round((currentStep / totalSteps) * 100)}% Completed</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-teal-500 to-amber-500 transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* AI GENERATION LOADING OVERLAY */}
      {isGenerating ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-xl space-y-6 animate-pulse-subtle">
          <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-teal-500/20 animate-ping" />
            <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/30">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-heading text-2xl font-bold text-slate-900">
              Building Your {destination} Blueprint
            </h3>
            <p className="text-sm text-teal-700 font-semibold h-6">
              {loadingText}
            </p>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-3 max-w-md mx-auto overflow-hidden">
            <div 
              className="h-full bg-teal-600 transition-all duration-500 rounded-full"
              style={{ width: `${generationProgress}%` }}
            />
          </div>

          <p className="text-xs text-slate-400">
            TripPilot is cross-referencing local weather, venue opening hours, and transit gridlock.
          </p>
        </div>
      ) : (
        /* WIZARD STEPS CONTENT */
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md space-y-6 min-h-[380px] flex flex-col justify-between">
          
          {/* STEP 1: DESTINATION */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <MapPin className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">Where are you traveling?</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Choose a popular destination or enter a custom city name.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { name: 'Bangkok, Thailand', tag: 'Default Demo', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Tokyo, Japan', tag: 'Popular', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Paris, France', tag: 'Romance', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Bali, Indonesia', tag: 'Wellness', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80' }
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setDestination(item.name)}
                    className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      destination === item.name
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20 font-bold'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <span className="text-xs font-semibold text-slate-800 block">{item.name}</span>
                      <span className="text-[10px] text-teal-600 font-bold">{item.tag}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: DATES */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <Calendar className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">When are you going?</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Select your travel window to fetch seasonal weather forecasts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Start Date</label>
                  <input
                    type="date"
                    value={dates.start}
                    onChange={(e) => setDates({ ...dates, start: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">End Date</label>
                  <input
                    type="date"
                    value={dates.end}
                    onChange={(e) => setDates({ ...dates, end: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>
              
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium">
                📅 4-day trip selected (Oct 12 – Oct 15). Ideal length for a cultural & culinary showcase!
              </div>
            </div>
          )}

          {/* STEP 3: TRAVELERS */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <Users className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">Who is traveling with you?</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                This helps tailor venue choices (e.g. romantic spots vs family-friendly parks).
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { label: 'Solo Traveler', icon: '🎒' },
                  { label: 'Couple (2 people)', icon: '💑' },
                  { label: 'Family with Kids', icon: '👨‍👩‍👧‍👦' },
                  { label: 'Group of Friends', icon: '🎉' }
                ].map((type) => (
                  <button
                    key={type.label}
                    onClick={() => setTravelersCount(type.label)}
                    className={`p-4 rounded-2xl border text-center space-y-2 transition-all cursor-pointer ${
                      travelersCount === type.label
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20 font-bold'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-2xl block">{type.icon}</span>
                    <span className="text-xs font-semibold text-slate-800 block">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: BUDGET */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <DollarSign className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">What is your total trip budget?</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                TripPilot keeps your activities, meals, and bookings within your preferred cap.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {[
                  { id: 'budget', label: 'Saver', desc: 'Hostels & street food', amount: '600' },
                  { id: 'mid', label: 'Balanced', desc: 'Boutique hotels & fine dining', amount: '1200' },
                  { id: 'luxury', label: 'Luxury', desc: '5-star resorts & private tours', amount: '3000' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { setBudgetType(item.id); setCustomBudget(item.amount); }}
                    className={`p-4 rounded-2xl border text-left space-y-1 transition-all cursor-pointer ${
                      budgetType === item.id
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 block">{item.label}</span>
                    <span className="text-[11px] text-slate-500 block">{item.desc}</span>
                    <span className="text-xs font-bold text-teal-600 block mt-2">${item.amount} est.</span>
                  </button>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-3">
                <div className="space-y-1 flex-1">
                  <label className="text-xs font-bold text-slate-700">Custom Budget Limit</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-sm font-bold text-slate-400">$</span>
                    <input
                      type="number"
                      value={customBudget}
                      onChange={(e) => setCustomBudget(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>
                <div className="space-y-1 w-28">
                  <label className="text-xs font-bold text-slate-700">Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="THB">THB (฿)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: TRAVEL STYLE */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <Compass className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">What is your primary travel vibe?</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { title: 'Cultural & Food Explorer', desc: 'Authentic local markets, ancient temples, street eats, and heritage sites.' },
                  { title: 'Relaxed & Scenic', desc: 'Slow mornings, coffee shops, park walks, spas, and sunset views.' },
                  { title: 'Nightlife & High Energy', desc: 'Rooftop bars, night markets, live shows, and trendy districts.' },
                  { title: 'Nature & Adventure', desc: 'Canal boat tours, hikes, outdoor viewpoints, and eco-trips.' }
                ].map((style) => (
                  <button
                    key={style.title}
                    onClick={() => setTravelStyle(style.title)}
                    className={`p-4 rounded-2xl border text-left space-y-1 transition-all cursor-pointer ${
                      travelStyle === style.title
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <h4 className="text-xs font-bold text-slate-900">{style.title}</h4>
                    <p className="text-[11px] text-slate-500 leading-snug">{style.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: INTERESTS CHIPS */}
          {currentStep === 6 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <Flame className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">Select your top interests</h3>
              </div>
              <p className="text-xs text-slate-500">Pick as many as you like to fine-tune activity recommendations.</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {interestOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = selectedInterests.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleInterest(opt.id)}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-300' : 'text-slate-400'}`} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 7: PACE PREFERENCE */}
          {currentStep === 7 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <Sliders className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">How packed should your schedule be?</h3>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-2">
                {[
                  { pace: 'Relaxed', desc: '2-3 activities per day. Lots of free leisure time.', badge: 'Slow & Chill' },
                  { pace: 'Balanced', desc: '3-4 activities per day. Perfect mix of sights & rest.', badge: 'Recommended' },
                  { pace: 'Packed', desc: '5+ activities per day. Maximize every single hour.', badge: 'Action Packed' }
                ].map((item) => (
                  <button
                    key={item.pace}
                    onClick={() => setPacePreference(item.pace as any)}
                    className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                      pacePreference === item.pace
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100 px-2 py-0.5 rounded-full inline-block">
                      {item.badge}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{item.pace} Pace</h4>
                    <p className="text-[11px] text-slate-500 leading-snug">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 8: SPECIAL REQUIREMENTS */}
          {currentStep === 8 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-teal-700">
                <Shield className="w-6 h-6" />
                <h3 className="font-heading text-xl font-bold text-slate-900">Any dietary or accessibility needs?</h3>
              </div>
              <p className="text-xs text-slate-500">TripPilot filters restaurants and transit modes based on your requirements.</p>

              <div className="space-y-2 pt-2">
                {specialRequirements.map((req, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800">
                    <span className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-teal-600" />
                      {req}
                    </span>
                    <button
                      onClick={() => setSpecialRequirements(specialRequirements.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-rose-500 font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  placeholder="e.g. Halal food, wheelchair accessible, no extreme hikes..."
                  value={reqInput}
                  onChange={(e) => setReqInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && reqInput.trim()) {
                      setSpecialRequirements([...specialRequirements, reqInput.trim()]);
                      setReqInput('');
                    }
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-teal-500"
                />
                <button
                  onClick={() => {
                    if (reqInput.trim()) {
                      setSpecialRequirements([...specialRequirements, reqInput.trim()]);
                      setReqInput('');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900"
                >
                  Add Requirement
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentStep === 1
                  ? 'text-slate-300 cursor-not-allowed'
                  : 'text-slate-700 hover:bg-slate-100 cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <span>{currentStep === totalSteps ? 'Generate AI Itinerary' : 'Continue'}</span>
              {currentStep === totalSteps ? <Sparkles className="w-4 h-4 text-amber-300" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
