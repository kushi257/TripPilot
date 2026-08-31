import React, { useState } from 'react';
import { 
  CloudRain, 
  Sparkles, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  X, 
  Layers
} from 'lucide-react';
import type { DisruptionAlert, Activity } from '../data/mockData';

interface AdjustmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  alert: DisruptionAlert;
  onAcceptRecommendation: (replacementActivity: Activity, rescheduledNote?: string) => void;
  onSelectAlternative: (altActivity: Activity) => void;
  onKeepOriginal: () => void;
}

export const AdjustmentModal: React.FC<AdjustmentModalProps> = ({
  isOpen,
  onClose,
  alert,
  onAcceptRecommendation,
  onSelectAlternative,
  onKeepOriginal
}) => {
  const [activeTab, setActiveTab] = useState<'recommendation' | 'alternatives'>('recommendation');

  if (!isOpen) return null;

  const { recommendedAction, alternatives } = alert;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-scale-up">
        
        {/* Header Alert Banner */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full w-fit mb-3">
            <CloudRain className="w-4 h-4 text-amber-200 animate-bounce" />
            <span>Live Travel Disruption Alert</span>
          </div>

          <h3 className="font-heading text-2xl font-extrabold tracking-tight">
            {alert.title}
          </h3>

          <p className="text-xs text-amber-100 mt-1 font-medium">
            Affecting <span className="font-bold text-white underline">{alert.affectedActivityTitle}</span> today at {alert.time}
          </p>

          <div className="mt-4 pt-3 border-t border-white/20 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-black/15 rounded-xl p-2">
              <span className="text-[10px] text-amber-200 block">Weather Radar</span>
              <span className="font-bold">{alert.weatherDetails?.condition}</span>
            </div>
            <div className="bg-black/15 rounded-xl p-2">
              <span className="text-[10px] text-amber-200 block">Traffic Delay</span>
              <span className="font-bold">{alert.trafficDelay}</span>
            </div>
            <div className="bg-black/15 rounded-xl p-2 col-span-2 sm:col-span-1">
              <span className="text-[10px] text-amber-200 block">Schedule Impact</span>
              <span className="font-bold text-amber-100">Skywalk Closed</span>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3">
          <button
            onClick={() => setActiveTab('recommendation')}
            className={`flex items-center gap-2 px-4 py-3 font-bold text-xs border-b-2 transition-all cursor-pointer ${
              activeTab === 'recommendation'
                ? 'border-teal-600 text-teal-700 bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>AI Recommended Fix</span>
          </button>
          <button
            onClick={() => setActiveTab('alternatives')}
            className={`flex items-center gap-2 px-4 py-3 font-bold text-xs border-b-2 transition-all cursor-pointer ${
              activeTab === 'alternatives'
                ? 'border-teal-600 text-teal-700 bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="w-4 h-4 text-slate-500" />
            <span>Show 3 Alternatives</span>
          </button>
        </div>

        {/* TAB 1: AI RECOMMENDATION */}
        {activeTab === 'recommendation' && (
          <div className="p-6 space-y-6">
            
            {/* AI Explanation Box */}
            <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200/80 space-y-2">
              <div className="flex items-center gap-2 text-teal-900 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>TripPilot AI Guardian Reasoning</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                “Thunderstorms and Sathorn traffic gridlock will disrupt your viewpoint visit. I recommend visiting the <strong className="text-teal-900">Bangkok Art and Culture Centre (BACC)</strong> at 4:30 PM instead, then moving the viewpoint to tomorrow morning when clear skies return. This keeps your budget unchanged and reduces travel time by 35 minutes.”
              </p>
            </div>

            {/* Proposed Activity Replacement Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={recommendedAction.replacementActivity.imageUrl}
                  alt={recommendedAction.replacementActivity.title}
                  className="w-full sm:w-28 h-24 rounded-xl object-cover"
                />
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-md">
                      Indoor & Rain-Proof
                    </span>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                      {recommendedAction.preferenceMatchScore}
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-slate-900 text-base">
                    {recommendedAction.replacementActivity.title}
                  </h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    {recommendedAction.replacementActivity.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div className="p-2 bg-slate-50 rounded-xl">
                  <span className="text-[10px] text-slate-400 block">Time & Duration</span>
                  <span className="font-bold text-slate-800">{recommendedAction.replacementActivity.time} ({recommendedAction.replacementActivity.duration})</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl">
                  <span className="text-[10px] text-slate-400 block">Transit Savings</span>
                  <span className="font-bold text-emerald-600">{recommendedAction.distanceSavings}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-400 block">Budget Impact</span>
                  <span className="font-bold text-teal-700">{recommendedAction.costDifference}</span>
                </div>
              </div>

              {recommendedAction.rescheduleNote && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{recommendedAction.rescheduleNote}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={onKeepOriginal}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Keep Original Plan
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setActiveTab('alternatives')}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
                >
                  See Alternatives
                </button>
                <button
                  onClick={() => onAcceptRecommendation(recommendedAction.replacementActivity, recommendedAction.rescheduleNote)}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-md shadow-teal-600/20 cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300" />
                  <span>Accept Recommendation</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: RANKED ALTERNATIVES */}
        {activeTab === 'alternatives' && (
          <div className="p-6 space-y-4 max-h-[480px] overflow-y-auto">
            <p className="text-xs text-slate-500">
              Ranked alternative indoor activities for Bangkok afternoon thunderstorms:
            </p>

            <div className="space-y-4">
              {alternatives.map((alt, index) => (
                <div
                  key={alt.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3 hover:border-teal-400 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center">
                        #{index + 1}
                      </span>
                      <h4 className="font-heading text-sm font-bold text-slate-900">{alt.title}</h4>
                    </div>
                    <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                      ${alt.cost} • {alt.duration}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">{alt.activity.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-emerald-700 block">PROS</span>
                      <ul className="list-disc list-inside text-slate-600 text-[11px] space-y-0.5">
                        {alt.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-rose-600 block">CONS</span>
                      <ul className="list-disc list-inside text-slate-600 text-[11px] space-y-0.5">
                        {alt.cons.map((con, i) => <li key={i}>{con}</li>)}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => onSelectAlternative(alt.activity)}
                      className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Select This Option
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setActiveTab('recommendation')}
                className="text-xs font-bold text-teal-600 hover:underline"
              >
                ← Back to Recommended Fix
              </button>
              <button
                onClick={onKeepOriginal}
                className="text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                Keep Original Plan
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
