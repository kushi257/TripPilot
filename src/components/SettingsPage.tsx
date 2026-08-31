import React, { useState } from 'react';
import { Bell, Sparkles } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [autoAdjust, setAutoAdjust] = useState(false);
  const [weatherSensitivity, setWeatherSensitivity] = useState('High');

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
        <span className="text-xs font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          Preferences & Controls
        </span>
        <h1 className="font-heading text-3xl font-extrabold text-slate-900 mt-2">
          TripPilot Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Control real-time AI sensitivity, alert notifications, and default travel preferences.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
        
        {/* Real-time AI Disruption Controls */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-teal-700">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-heading font-bold text-slate-900 text-lg">AI Disruption Engine</h3>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <h4 className="text-xs font-bold text-slate-900">Auto-Apply High Confidence Adjustments</h4>
              <p className="text-[11px] text-slate-500">Automatically switch outdoor activities when 90%+ rain chance is detected without prompting.</p>
            </div>
            <button
              onClick={() => setAutoAdjust(!autoAdjust)}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                autoAdjust ? 'bg-teal-600' : 'bg-slate-300'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                autoAdjust ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        </div>

        {/* Weather Sensitivity */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-amber-600">
            <Bell className="w-5 h-5" />
            <h3 className="font-heading font-bold text-slate-900 text-lg">Weather Sensitivity</h3>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['Standard', 'High', 'Strict Indoor'].map((level) => (
              <button
                key={level}
                onClick={() => setWeatherSensitivity(level)}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                  weatherSensitivity === level
                    ? 'border-teal-500 bg-teal-50 text-teal-900 ring-2 ring-teal-500/20'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => alert('Settings saved successfully!')}
          className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md cursor-pointer"
        >
          Save Preferences
        </button>

      </div>
    </div>
  );
};
