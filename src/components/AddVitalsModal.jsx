import React, { useState } from 'react';
import { X, Activity, Heart, Droplet, UserCheck, Check, Clock, Calendar } from 'lucide-react';
import { CAREGIVERS } from '../data/initialData';

export default function AddVitalsModal({ 
  isOpen, 
  onClose, 
  onAddVitals, 
  selectedMemberId,
  activeCaregiver 
}) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
    systolic: 125,
    diastolic: 82,
    sugarValue: 115,
    sugarType: 'Fasting (FBS)',
    pulse: 72,
    spo2: 98,
    loggedBy: activeCaregiver.name,
    notes: 'Morning routine check'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddVitals({
      id: `vit-${Date.now()}`,
      memberId: selectedMemberId,
      date: formData.date,
      time: formData.time,
      systolic: Number(formData.systolic),
      diastolic: Number(formData.diastolic),
      sugarValue: Number(formData.sugarValue),
      sugarType: formData.sugarType,
      pulse: Number(formData.pulse),
      spo2: Number(formData.spo2),
      loggedBy: formData.loggedBy,
      notes: formData.notes
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Record Daily Vitals</h3>
              <p className="text-xs text-slate-600">Blood pressure, blood glucose, heart rate & oxygen</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-600 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          
          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Date of Reading
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Time of Reading
              </label>
              <input
                type="text"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                placeholder="e.g. 08:15 AM"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          {/* Blood Pressure Fields */}
          <div className="p-3.5 rounded-2xl bg-teal-50/50 border border-teal-200/60">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-900 mb-2">
              <Heart className="w-4 h-4 text-teal-600" />
              <span>Blood Pressure (BP)</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Systolic (Upper mmHg) *
                </label>
                <input
                  type="number"
                  required
                  min="60"
                  max="240"
                  value={formData.systolic}
                  onChange={(e) => setFormData({ ...formData, systolic: e.target.value })}
                  placeholder="e.g. 120"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Diastolic (Lower mmHg) *
                </label>
                <input
                  type="number"
                  required
                  min="40"
                  max="140"
                  value={formData.diastolic}
                  onChange={(e) => setFormData({ ...formData, diastolic: e.target.value })}
                  placeholder="e.g. 80"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Blood Sugar Fields */}
          <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200/60">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-2">
              <Droplet className="w-4 h-4 text-amber-600" />
              <span>Blood Sugar (Glucose)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Sugar Value (mg/dL) *
                </label>
                <input
                  type="number"
                  required
                  min="40"
                  max="500"
                  value={formData.sugarValue}
                  onChange={(e) => setFormData({ ...formData, sugarValue: e.target.value })}
                  placeholder="e.g. 110"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Test Timing Type
                </label>
                <select
                  value={formData.sugarType}
                  onChange={(e) => setFormData({ ...formData, sugarType: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                >
                  <option value="Fasting (FBS)">Fasting (FBS)</option>
                  <option value="Post-Prandial (PPBS)">Post-Prandial 2h (PPBS)</option>
                  <option value="Random (RBS)">Random (RBS)</option>
                  <option value="Bedtime Check">Bedtime Check</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pulse & SpO2 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Pulse (bpm)
              </label>
              <input
                type="number"
                min="40"
                max="200"
                value={formData.pulse}
                onChange={(e) => setFormData({ ...formData, pulse: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Oxygen Saturation (SpO2 %)
              </label>
              <input
                type="number"
                min="70"
                max="100"
                value={formData.spo2}
                onChange={(e) => setFormData({ ...formData, spo2: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          {/* Measured By Authenticated Caregiver */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Measured / Recorded By
            </label>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-[10px]">
                  {formData.loggedBy.charAt(0)}
                </div>
                <span className="font-bold text-slate-800">{formData.loggedBy}</span>
              </div>
              <span className="text-[10px] text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                Logged In Session ✓
              </span>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Context Notes
            </label>
            <input
              type="text"
              placeholder="e.g. Measured using Omron digital cuff after 10 min rest"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save Vitals Entry</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
