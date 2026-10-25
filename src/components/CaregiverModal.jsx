import React, { useState, useEffect } from 'react';
import { 
  X, 
  Pill, 
  Clock, 
  UserCheck, 
  Check, 
  Sparkles,
  Heart
} from 'lucide-react';
import { CAREGIVERS } from '../data/initialData';

export default function CaregiverModal({ 
  medication, 
  activeCaregiver, 
  isOpen, 
  onClose, 
  onConfirm 
}) {
  const [selectedCaregiver, setSelectedCaregiver] = useState(activeCaregiver.name);
  const [timestamp, setTimestamp] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedCaregiver(activeCaregiver.name);
      // Format current Indian time: e.g. 11:08 AM
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      setTimestamp(timeStr);
      setNotes('');
    }
  }, [isOpen, activeCaregiver]);

  if (!isOpen || !medication) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm({
      medicationId: medication.id,
      caregiverName: selectedCaregiver,
      timestamp: timestamp || 'Just now',
      notes
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
              <Pill className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Log Pill Intake
              </h3>
              <p className="text-xs text-slate-600">
                Record exact timestamp & administering caregiver
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-600 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Medicine Summary Card */}
        <div className="my-4 p-3.5 rounded-2xl bg-teal-50/60 border border-teal-200/70 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-teal-950 text-sm">{medication.brandName}</span>
            <span className="px-2 py-0.5 rounded bg-white text-teal-800 font-bold border border-teal-200 text-[10px]">
              Scheduled: {medication.dosageTime}
            </span>
          </div>
          <p className="text-slate-600 mt-1">
            {medication.name} • {medication.dosage}
          </p>
          <div className="mt-2 text-[11px] font-medium text-teal-800">
            🍽️ {medication.foodRelation} • {medication.purpose}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Authenticated Caregiver Identity (Automatically linked to login session) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Administered By (Caregiver)
            </label>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                  {selectedCaregiver.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{selectedCaregiver}</div>
                  <div className="text-[10px] text-slate-500">Active Authenticated Session</div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                Auto-Verified ✓
              </span>
            </div>
          </div>

          {/* Exact Timestamp */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Exact Timestamp Logged
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                placeholder="e.g. 11:08 AM"
                required
              />
            </div>
            <p className="text-[10px] text-slate-600 mt-1">Defaults to current time. You can adjust if given slightly earlier.</p>
          </div>

          {/* Caregiver Observation / Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Caregiver Note (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Taken with warm milk, patient had good appetite"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          {/* Submit CTA */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-xs font-extrabold shadow-md shadow-teal-600/20 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4 text-white" />
              <span>Confirm & Log Intake</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
