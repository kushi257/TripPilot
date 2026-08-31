import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'alert' | 'info';
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-scale-up">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold ${
        type === 'success' 
          ? 'bg-slate-900 text-white border-slate-700'
          : type === 'alert'
          ? 'bg-amber-500 text-white border-amber-600'
          : 'bg-teal-700 text-white border-teal-800'
      }`}>
        {type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
        {type === 'alert' && <AlertCircle className="w-4 h-4 text-amber-200" />}
        {type === 'info' && <Info className="w-4 h-4 text-teal-200" />}

        <span>{message}</span>

        <button onClick={onClose} className="p-0.5 rounded-full hover:bg-white/20 text-white ml-2">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
