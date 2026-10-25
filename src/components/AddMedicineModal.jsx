import React, { useState } from 'react';
import { X, PlusCircle, Pill, Clock, Calendar, Stethoscope } from 'lucide-react';

export default function AddMedicineModal({ isOpen, onClose, onAddMedication, selectedMemberId }) {
  const [formData, setFormData] = useState({
    brandName: '',
    name: '',
    dosage: '1 Tablet',
    timingCategory: 'Morning',
    dosageTime: '08:00 AM',
    foodRelation: 'After Breakfast',
    purpose: '',
    doctor: 'Dr. Arvinder Singh (Max Saket)',
    stockRemaining: 30,
    totalStock: 30,
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.brandName) return;

    onAddMedication({
      ...formData,
      id: `med-${Date.now()}`,
      memberId: selectedMemberId,
      administeredToday: false,
      administeredAt: null,
      administeredBy: null,
      isRefillNeeded: Number(formData.stockRemaining) <= 7,
      stockRemaining: Number(formData.stockRemaining),
      totalStock: Number(formData.totalStock) || 30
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
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Add New Medication</h3>
              <p className="text-xs text-slate-600">Prescription schedule & stock tracking</p>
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
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Medicine / Brand Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Telma-AM 40/5, Shelcal-500"
                value={formData.brandName}
                onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Generic / Salt Composition
              </label>
              <input
                type="text"
                placeholder="e.g. Telmisartan + Amlodipine"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Dosage Amount
              </label>
              <input
                type="text"
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                placeholder="e.g. 1 Tablet (500mg)"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Routine Segment
              </label>
              <select
                value={formData.timingCategory}
                onChange={(e) => setFormData({ ...formData, timingCategory: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              >
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
                <option value="Night">Bedtime / Night</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Exact Dosage Time *
              </label>
              <input
                type="text"
                required
                value={formData.dosageTime}
                onChange={(e) => setFormData({ ...formData, dosageTime: e.target.value })}
                placeholder="e.g. 08:00 AM"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Meal Relationship
              </label>
              <select
                value={formData.foodRelation}
                onChange={(e) => setFormData({ ...formData, foodRelation: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              >
                <option value="Empty Stomach">Empty Stomach (Morning)</option>
                <option value="Before Breakfast">Before Breakfast</option>
                <option value="After Breakfast">After Breakfast</option>
                <option value="After Lunch">After Lunch</option>
                <option value="After Dinner">After Dinner</option>
                <option value="At Bedtime">At Bedtime</option>
                <option value="With Warm Milk">With Warm Milk</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Therapeutic Purpose
              </label>
              <input
                type="text"
                placeholder="e.g. Blood Pressure, Diabetes"
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Prescribing Doctor & Hospital
              </label>
              <input
                type="text"
                placeholder="e.g. Dr. Arvinder Singh (Max Healthcare)"
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Initial Stock (Pills)
              </label>
              <input
                type="number"
                min="1"
                value={formData.stockRemaining}
                onChange={(e) => setFormData({ ...formData, stockRemaining: e.target.value, totalStock: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Caregiver Instructions / Notes
            </label>
            <input
              type="text"
              placeholder="e.g. Swallow whole, do not crush tablet."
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
              <PlusCircle className="w-4 h-4" />
              <span>Add to Schedule</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
