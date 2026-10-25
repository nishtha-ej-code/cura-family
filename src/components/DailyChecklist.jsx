import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Sun, 
  Sunset, 
  Moon, 
  Sunrise, 
  CheckCheck, 
  Sparkles,
  User,
  ArrowRight
} from 'lucide-react';

export default function DailyChecklist({ 
  medications = [], 
  onMarkAdministered, 
  onUndoAdministered,
  onOpenAddModal 
}) {
  const totalMeds = medications.length;
  const completedMeds = medications.filter(m => m.administeredToday);
  const percentComplete = totalMeds > 0 ? Math.round((completedMeds.length / totalMeds) * 100) : 0;

  // Group meds by timing category
  const timeCategories = [
    { key: 'Morning', label: 'Morning Routine', icon: Sunrise, color: 'text-amber-500', bg: 'bg-amber-50/60' },
    { key: 'Afternoon', label: 'Afternoon Routine', icon: Sun, color: 'text-orange-500', bg: 'bg-orange-50/60' },
    { key: 'Evening', label: 'Evening Routine', icon: Sunset, color: 'text-indigo-500', bg: 'bg-indigo-50/60' },
    { key: 'Night', label: 'Bedtime Routine', icon: Moon, color: 'text-slate-600', bg: 'bg-slate-100/70' }
  ];

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs mb-8 transition-all">
      
      {/* Top Banner: Real-time Daily Progress */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Daily Medication Checklist
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/60">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              Live Real-time
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            Today's prescribed schedule • Sunday, 25 October 2026
          </p>
        </div>

        {/* Progress Bar & Counter */}
        <div className="flex items-center gap-4 min-w-[260px] sm:min-w-[320px]">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-700">
                {completedMeds.length} of {totalMeds} Administered
              </span>
              <span className="text-teal-700 font-bold">{percentComplete}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/50">
              <div 
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-500 ease-out shadow-xs"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
          </div>

          {percentComplete === 100 && (
            <div className="hidden sm:flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-200 animate-bounce">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              All Complete!
            </div>
          )}
        </div>
      </div>

      {/* Grid of Routines */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {timeCategories.map((cat) => {
          const catMeds = medications.filter(m => m.timingCategory === cat.key);
          const catComplete = catMeds.length > 0 && catMeds.every(m => m.administeredToday);
          const Icon = cat.icon;

          return (
            <div 
              key={cat.key}
              className={`rounded-2xl p-4 border transition-all ${
                catComplete 
                  ? 'bg-teal-50/40 border-teal-200/70' 
                  : 'bg-slate-50/70 border-slate-200/70 hover:border-slate-300'
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/60">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${cat.bg}`}>
                    <Icon className={`w-4 h-4 ${cat.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">{cat.label}</h3>
                    <span className="text-[10px] text-slate-600">
                      {catMeds.filter(m => m.administeredToday).length}/{catMeds.length} Taken
                    </span>
                  </div>
                </div>

                {catComplete && catMeds.length > 0 && (
                  <CheckCheck className="w-4 h-4 text-teal-600" title="All morning doses complete" />
                )}
              </div>

              {/* Medication items inside this time slot */}
              {catMeds.length === 0 ? (
                <p className="text-[11px] text-slate-600 italic py-2 text-center">
                  No medicines scheduled
                </p>
              ) : (
                <div className="space-y-2.5">
                  {catMeds.map((med) => {
                    return (
                      <div 
                        key={med.id}
                        className={`group relative p-2.5 rounded-xl border transition-all ${
                          med.administeredToday 
                            ? 'bg-white/80 border-teal-200 text-slate-500 shadow-2xs' 
                            : 'bg-white border-slate-200 hover:border-teal-400 shadow-2xs'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {/* Interactive status toggle / checkbox */}
                          <button
                            onClick={() => {
                              if (med.administeredToday) {
                                onUndoAdministered(med.id);
                              } else {
                                onMarkAdministered(med);
                              }
                            }}
                            className="mt-0.5 transition transform active:scale-90"
                            title={med.administeredToday ? 'Click to undo administered status' : 'Click to mark as administered'}
                          >
                            {med.administeredToday ? (
                              <CheckCircle2 className="w-5 h-5 text-teal-600 fill-teal-100" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-300 hover:text-teal-500 transition" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline justify-between gap-1">
                              <span className={`text-xs font-bold leading-snug truncate ${
                                med.administeredToday ? 'line-through text-slate-600' : 'text-slate-800'
                              }`}>
                                {med.brandName}
                              </span>
                              <span className="text-[10px] text-slate-600 font-medium whitespace-nowrap">
                                {med.dosageTime}
                              </span>
                            </div>

                            <p className="text-[10px] text-slate-600 truncate">
                              {med.dosage} • {med.foodRelation}
                            </p>

                            {/* Caregiver audit verification stamp */}
                            {med.administeredToday ? (
                              <div className="mt-1 flex items-center gap-1 text-[10px] text-teal-700 font-medium bg-teal-50/80 px-1.5 py-0.5 rounded-md">
                                <User className="w-2.5 h-2.5 text-teal-600" />
                                <span className="truncate">By {med.administeredBy} at {med.administeredAt}</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => onMarkAdministered(med)}
                                className="mt-1.5 w-full py-1 px-2 rounded-lg bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-700 text-[10px] font-bold border border-teal-200 hover:border-transparent transition flex items-center justify-center gap-1"
                              >
                                <span>Mark Given</span>
                                <ArrowRight className="w-2.5 h-2.5" />
                              </button>
                            )}

                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
