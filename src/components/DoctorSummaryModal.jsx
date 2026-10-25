import React, { useState } from 'react';
import { 
  X, 
  FileText, 
  Share2, 
  Printer, 
  Check, 
  Stethoscope, 
  Pill, 
  Activity, 
  AlertCircle,
  Copy
} from 'lucide-react';
import { formatIndianDate } from '../utils/helpers';

export default function DoctorSummaryModal({ 
  isOpen, 
  onClose, 
  member, 
  medications = [], 
  vitals = [] 
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !member) return null;

  // Calculate 7-day average BP and Sugar
  const recentVitals = vitals.slice(-7);
  const avgSys = recentVitals.length > 0 
    ? Math.round(recentVitals.reduce((acc, v) => acc + v.systolic, 0) / recentVitals.length)
    : 0;
  const avgDia = recentVitals.length > 0 
    ? Math.round(recentVitals.reduce((acc, v) => acc + v.diastolic, 0) / recentVitals.length)
    : 0;
  const avgSugar = recentVitals.length > 0 
    ? Math.round(recentVitals.reduce((acc, v) => acc + v.sugarValue, 0) / recentVitals.length)
    : 0;

  // Generate plain text for WhatsApp
  const generateWhatsAppText = () => {
    let text = `🏥 *CuraFamily India - Doctor Visit Health Summary*\n`;
    text += `*Patient:* ${member.name} (${member.age}y, ${member.gender}) | Blood Group: ${member.bloodGroup}\n`;
    text += `*ABHA ID:* ${member.abhaId}\n`;
    text += `*Conditions:* ${member.conditions.join(', ')}\n`;
    text += `*Allergies:* ${member.allergies.join(', ') || 'None'}\n\n`;

    text += `📊 *7-Day Vitals Average:*\n`;
    text += `• Blood Pressure: ${avgSys}/${avgDia} mmHg\n`;
    text += `• Blood Sugar: ~${avgSugar} mg/dL\n\n`;

    text += `💊 *Active Prescriptions (${medications.length}):*\n`;
    medications.forEach(m => {
      text += `• ${m.brandName} (${m.dosage}) - ${m.dosageTime} (${m.foodRelation}) [${m.stockRemaining} pills left]\n`;
    });

    text += `\n*Caregiver Contact:* ${member.emergencyContact}`;
    return text;
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(generateWhatsAppText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:px-6 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Clinic Visit & WhatsApp Health Brief
              </h3>
              <p className="text-xs text-slate-600">
                Consolidated clinical summary for consultation or family sharing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy for WhatsApp'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/60 transition"
              title="Print Summary"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button 
              onClick={onClose}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/60 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs text-slate-700">
          
          {/* Patient Card */}
          <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-base font-extrabold text-slate-900">
                  {member.name}
                </h4>
                <div className="text-slate-600 text-[11px] mt-0.5">
                  {member.age} Yrs • {member.gender} • Blood Group: <strong className="text-slate-800">{member.bloodGroup}</strong>
                </div>
              </div>
              <div className="text-right text-[11px]">
                <div className="font-mono font-bold text-teal-800">ABHA ID: {member.abhaId}</div>
                <div className="text-slate-600">{member.primaryDoctor}</div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-teal-200/60 flex flex-wrap gap-2 text-[11px]">
              <span className="font-semibold text-slate-700">Known Conditions:</span>
              {member.conditions.map((c, i) => (
                <span key={i} className="bg-white px-2 py-0.5 rounded border border-teal-200 font-medium">
                  {c}
                </span>
              ))}

              {member.allergies.length > 0 && (
                <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 font-bold">
                  ⚠️ Allergies: {member.allergies.join(', ')}
                </span>
              )}
            </div>
          </div>

          {/* 7-Day Vitals Trend */}
          <div>
            <h5 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-teal-600" />
              7-Day Vitals Statistical Summary
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-600 uppercase font-semibold">Average Blood Pressure</div>
                <div className="text-lg font-black text-slate-900 mt-1">{avgSys} / {avgDia} <span className="text-xs font-normal">mmHg</span></div>
                <div className="text-[10px] text-teal-700 mt-0.5">Optimal / Stage 1 target</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-600 uppercase font-semibold">Average Blood Sugar</div>
                <div className="text-lg font-black text-slate-900 mt-1">~{avgSugar} <span className="text-xs font-normal">mg/dL</span></div>
                <div className="text-[10px] text-amber-700 mt-0.5">Consistent fasting control</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                <div className="text-[10px] text-slate-600 uppercase font-semibold">Today's Adherence</div>
                <div className="text-lg font-black text-slate-900 mt-1">
                  {medications.filter(m => m.administeredToday).length} / {medications.length}
                </div>
                <div className="text-[10px] text-emerald-700 mt-0.5">Tracked by family caregivers</div>
              </div>
            </div>
          </div>

          {/* Active Medications List */}
          <div>
            <h5 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-teal-600" />
              Active Medication Regimen
            </h5>
            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
              {medications.map(med => (
                <div key={med.id} className="p-3 bg-white flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-slate-900">{med.brandName} <span className="text-[11px] text-slate-600 font-normal">({med.name})</span></div>
                    <div className="text-[11px] text-slate-600">
                      {med.dosage} • {med.dosageTime} ({med.timingCategory}) • {med.foodRelation}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                      {med.stockRemaining} pills left
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-[11px] text-slate-600">
            Exported from CuraFamily India • Sunday, 25 October 2026
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-200/70"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
