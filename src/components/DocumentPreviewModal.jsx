import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Share2, 
  Check, 
  ShieldCheck, 
  FileText, 
  Building2, 
  Calendar, 
  User, 
  Stethoscope, 
  Pill,
  Award
} from 'lucide-react';
import { formatIndianDate } from '../utils/helpers';

export default function DocumentPreviewModal({ document: doc, isOpen, onClose, member }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !doc) return null;

  const handleCopy = () => {
    const text = `*Prescription Summary*\nDoctor: ${doc.doctorName}\nHospital: ${doc.hospital}\nDate: ${doc.docDate}\nDiagnosis: ${doc.previewContent?.diagnosis || doc.summary}\n\nRx:\n${doc.previewContent?.rxList?.join('\n') || 'As advised'}\n\nNext Visit: ${doc.previewContent?.nextVisit || 'As needed'}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-4 sm:px-6 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-teal-50 text-teal-700">
              <FileText className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-800">
              {doc.specialty} • {doc.docType}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              title="Copy text summary for WhatsApp"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-800 hover:bg-teal-100 transition"
            >
              <Printer className="w-3.5 h-3.5 text-teal-600" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-600 hover:bg-slate-200/60 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Prescription / Medical Document View */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-50/40">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm print:border-none print:shadow-none print:p-0">
            
            {/* Hospital Letterhead */}
            <div className="border-b-2 border-teal-700 pb-5 mb-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-teal-950 tracking-tight">
                    {doc.hospital}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Department of {doc.specialty} • NABH & JCI Accredited
                  </p>
                </div>
                <div className="text-left sm:text-right text-[11px] text-slate-600">
                  <div className="font-mono font-bold text-slate-800">
                    Reg No: {doc.previewContent?.regNo || 'MAX-2026-9912'}
                  </div>
                  <div>OPD Consultation Slip</div>
                </div>
              </div>
            </div>

            {/* Doctor Info & Patient Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 mb-4 border-b border-slate-200 text-xs">
              {/* Doctor Details */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-1.5 text-teal-800 font-bold">
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Consultant Physician:</span>
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">{doc.doctorName}</div>
                <div className="text-[11px] text-slate-600">MCI Reg: #48192-DEL • Senior Consultant</div>
              </div>

              {/* Patient Details */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                  <User className="w-3.5 h-3.5" />
                  <span>Patient Profile:</span>
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {member?.name || 'Ramesh Sharma'} ({member?.age || 74} Y / {member?.gender || 'Male'})
                </div>
                <div className="text-[11px] text-slate-600 font-mono">
                  ABHA: {member?.abhaId || '91-4521-8839-2041'} • Blood: {member?.bloodGroup || 'B+'}
                </div>
              </div>
            </div>

            {/* Clinical Diagnosis */}
            <div className="mb-5">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Clinical Diagnosis & Observations:
              </h4>
              <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-200 text-xs text-teal-950 font-medium">
                {doc.previewContent?.diagnosis || doc.summary}
              </div>
            </div>

            {/* Prescriptions (Rx) Section */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-serif italic font-black text-xl text-teal-700">℞</span>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Medications & Schedule:
                </h4>
              </div>

              <div className="space-y-2">
                {(doc.previewContent?.rxList || [
                  'Tab. Telma-AM 40/5 mg (1-0-0) after breakfast',
                  'Tab. Glycomet-SR 500 mg (1-0-0) with breakfast'
                ]).map((rx, idx) => (
                  <div 
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs flex items-center justify-between"
                  >
                    <span className="font-semibold text-slate-900">{rx}</span>
                    <span className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-bold">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Diagnostic Investigations & Clinical Advice */}
            <div className="mb-6 space-y-3">
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Investigation Findings & Lab Values:
                </h4>
                <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed font-mono">
                  {doc.previewContent?.investigations || doc.summary}
                </p>
              </div>

              {doc.previewContent?.nextVisit && (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50 border border-amber-200/70 text-xs">
                  <span className="font-bold text-amber-900">Next Follow-Up Visit:</span>
                  <span className="font-semibold text-amber-800">{doc.previewContent.nextVisit}</span>
                </div>
              )}
            </div>

            {/* Doctor Digital Stamp & ABHA Verification Footer */}
            <div className="pt-4 border-t-2 border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <div>
                  <div>Digitally Verified on Ayushman Bharat (ABHA)</div>
                  <div className="text-[10px] text-slate-600">Encrypted Family Health Record</div>
                </div>
              </div>

              {/* Digital Stamp Simulation */}
              <div className="p-2.5 rounded-xl border border-teal-600/40 bg-teal-50/40 text-teal-900 text-center font-mono text-[10px] uppercase font-bold tracking-tight">
                <div className="flex items-center justify-center gap-1 text-teal-700 mb-0.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Authorized Digital Signature</span>
                </div>
                <div>{doc.doctorName}</div>
                <div className="text-[9px] text-slate-600">Timestamp: {doc.docDate} • Verified</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
