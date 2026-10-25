import React, { useState } from 'react';
import { X, UploadCloud, FileText, Check, ShieldCheck, Stethoscope } from 'lucide-react';
import { SPECIALTY_CATEGORIES } from '../data/initialData';

export default function AddDocumentModal({ isOpen, onClose, onAddDocument, selectedMemberId }) {
  const [formData, setFormData] = useState({
    title: '',
    specialty: 'Cardiology',
    doctorName: '',
    hospital: 'Max Super Speciality Hospital, Saket',
    docDate: new Date().toISOString().split('T')[0],
    docType: 'Prescription & Clinical Summary',
    fileSize: '1.2 MB',
    tags: '',
    summary: '',
    regNo: 'MAX-DL-2026-9021',
    rxList: '',
    investigations: '',
    nextVisit: 'After 3 months'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    const tagsArray = formData.tags
      ? formData.tags.split(',').map(t => t.trim())
      : [formData.specialty, 'Follow-up'];

    const rxArray = formData.rxList
      ? formData.rxList.split('\n').filter(Boolean)
      : ['Continue ongoing dosage as advised'];

    onAddDocument({
      id: `doc-${Date.now()}`,
      memberId: selectedMemberId,
      title: formData.title,
      specialty: formData.specialty,
      doctorName: formData.doctorName || 'Dr. Arvinder Singh',
      hospital: formData.hospital,
      docDate: formData.docDate,
      docType: formData.docType,
      fileSize: formData.fileSize,
      tags: tagsArray,
      summary: formData.summary || 'Uploaded clinical record and prescription.',
      digitalSigned: true,
      verifiedAbha: true,
      previewContent: {
        regNo: formData.regNo,
        diagnosis: formData.summary,
        rxList: rxArray,
        investigations: formData.investigations || 'Normal parameters reviewed.',
        nextVisit: formData.nextVisit
      }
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
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Upload Medical Document</h3>
              <p className="text-xs text-slate-600">Prescription, lab report or hospital discharge</p>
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
          
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Document / Consultation Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Cardiology OPD Follow-Up & Echo Report"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Doctor Specialty *
              </label>
              <select
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              >
                {SPECIALTY_CATEGORIES.filter(s => s !== 'All Specialties').map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Document Type
              </label>
              <select
                value={formData.docType}
                onChange={(e) => setFormData({ ...formData, docType: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              >
                <option value="Prescription & Clinical Summary">Prescription & Clinical Summary</option>
                <option value="Diagnostic Lab Report">Diagnostic Lab Report</option>
                <option value="Radiology & Imaging (X-Ray / MRI)">Radiology & Imaging (X-Ray / MRI)</option>
                <option value="Discharge Summary">Discharge Summary</option>
                <option value="Holistic Care Protocol">Holistic Care Protocol</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Doctor Name
              </label>
              <input
                type="text"
                placeholder="e.g. Dr. Arvinder Singh, MD, DM"
                value={formData.doctorName}
                onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hospital / Diagnostic Centre
              </label>
              <input
                type="text"
                placeholder="e.g. Max Super Speciality, Fortis, Dr Lal"
                value={formData.hospital}
                onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Consultation / Test Date
              </label>
              <input
                type="date"
                required
                value={formData.docDate}
                onChange={(e) => setFormData({ ...formData, docDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Key Parameters / Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="e.g. HbA1c: 6.8%, BP: 130/80, Echo 55%"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Clinical Summary / Doctor's Advice
            </label>
            <textarea
              rows="2"
              placeholder="e.g. LVEF 55%, continue regular medication, low salt diet."
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Prescription Lines (1 per line)
            </label>
            <textarea
              rows="2"
              placeholder="e.g. Tab. Telma-AM 40/5 (1-0-0) after breakfast"
              value={formData.rxList}
              onChange={(e) => setFormData({ ...formData, rxList: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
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
              <UploadCloud className="w-4 h-4" />
              <span>Save to Vault</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
