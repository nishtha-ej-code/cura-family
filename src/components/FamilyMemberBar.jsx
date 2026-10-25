import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  User, 
  PhoneCall, 
  Stethoscope, 
  CheckCircle2, 
  Activity,
  Heart
} from 'lucide-react';

export default function FamilyMemberBar({ member, medications = [], vitals = [] }) {
  if (!member) return null;

  // Calculate real-time adherence for this member
  const memberMeds = medications.filter(m => m.memberId === member.id);
  const totalDoses = memberMeds.length;
  const takenDoses = memberMeds.filter(m => m.administeredToday).length;
  const adherencePercent = totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 0;

  // Latest vitals for this member
  const memberVitals = vitals.filter(v => v.memberId === member.id);
  const latestVitals = memberVitals.length > 0 ? memberVitals[memberVitals.length - 1] : null;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs mb-8 transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left: Elder Profile Info */}
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-teal-50 border-2 border-teal-100 flex items-center justify-center text-3xl sm:text-4xl shadow-inner shrink-0">
            {member.avatar}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {member.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {member.relation}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/50">
                {member.age} Yrs • {member.gender}
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200/60">
                Blood Group: {member.bloodGroup}
              </span>
            </div>

            {/* ABHA & Doctor */}
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>ABHA ID:</span>
                <span className="font-mono text-slate-800 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">
                  {member.abhaId}
                </span>
                <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-semibold">
                  Verified
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <Stethoscope className="w-4 h-4 text-teal-600" />
                <span>Primary: {member.primaryDoctor}</span>
              </div>
            </div>

            {/* Health Conditions & Allergies */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-xs font-semibold text-slate-600">Conditions:</span>
              {member.conditions.map((cond, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/60"
                >
                  {cond}
                </span>
              ))}

              {member.allergies && member.allergies.length > 0 && (
                <div className="flex items-center gap-1.5 ml-1">
                  <span className="text-xs font-semibold text-rose-600 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Allergies:
                  </span>
                  {member.allergies.map((allg, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200"
                    >
                      {allg}
                    </span>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Right: Quick Adherence Gauge & Latest Vitals pill */}
        <div className="flex items-center sm:self-end lg:self-center gap-4 bg-slate-50/90 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80">
          
          {/* Adherence Mini Circular / Metric */}
          <div className="flex items-center gap-3 pr-4 border-r border-slate-200">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-200"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-teal-600 transition-all duration-700 ease-out"
                  strokeDasharray={`${adherencePercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-black text-slate-800">{adherencePercent}%</span>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Today's Adherence
              </div>
              <div className="text-sm font-bold text-slate-900">
                {takenDoses} of {totalDoses} doses
              </div>
              <div className="text-[11px] font-medium text-teal-700 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-teal-600" />
                {adherencePercent === 100 ? 'All doses complete! 🎉' : `${totalDoses - takenDoses} pending today`}
              </div>
            </div>
          </div>

          {/* Quick Snapshot of Latest Vitals */}
          <div className="pl-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1">
              <Activity className="w-3 h-3 text-teal-600" />
              Latest Vitals
            </div>
            {latestVitals ? (
              <div className="mt-1">
                <div className="text-xs font-bold text-slate-800">
                  BP: <span className="text-teal-700 font-extrabold">{latestVitals.systolic}/{latestVitals.diastolic}</span> mmHg
                </div>
                <div className="text-xs font-bold text-slate-800">
                  Sugar: <span className="text-amber-700 font-extrabold">{latestVitals.sugarValue}</span> mg/dL
                </div>
                <div className="text-[10px] text-slate-600 mt-0.5">
                  Logged: {latestVitals.date.slice(5)} at {latestVitals.time}
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-600 mt-1">No vitals logged yet</div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
