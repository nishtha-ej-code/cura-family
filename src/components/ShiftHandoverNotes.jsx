import React, { useState } from 'react';
import { Check, Clock, UserCheck, MessageSquare, Send, Sparkles } from 'lucide-react';

export default function ShiftHandoverNotes({
  activeCaregiverName = 'Priya Sharma',
  onSaveNote,
}) {
  const [noteText, setNoteText] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  
  // Contextual live log data baseline initialized to user-specified: "Logged by Priya Sharma • 08:35 AM"
  const [auditLogData, setAuditLogData] = useState({
    caregiver: 'Priya Sharma',
    time: '08:35 AM',
    note: 'Patient had a peaceful morning walk in the garden. Vitals stable.',
    tags: ['🔋 High Energy']
  });

  const [savedNotes, setSavedNotes] = useState([
    {
      id: 'seed-note-1',
      caregiver: 'Priya Sharma',
      time: '08:35 AM',
      text: 'Patient had a peaceful morning walk in the garden. Vitals stable.',
      tags: ['🔋 High Energy']
    }
  ]);

  // Pre-set Quick Tags as specified: ⚠️ Dizzy, 🔋 High Energy, and 🍽️ Low Appetite
  const quickTags = [
    { id: 'dizzy', label: '⚠️ Dizzy' },
    { id: 'energy', label: '🔋 High Energy' },
    { id: 'appetite', label: '🍽️ Low Appetite' },
  ];

  // Tapping a tag applies soft active green tint without layout shift
  const handleToggleTag = (tagLabel) => {
    setSelectedTags(prev => 
      prev.includes(tagLabel)
        ? prev.filter(t => t !== tagLabel)
        : [...prev, tagLabel]
    );
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    if (!noteText.trim() && selectedTags.length === 0) return;

    const now = new Date();
    const formattedTime = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const newCaregiver = activeCaregiverName || 'Priya Sharma';
    const finalNoteText = noteText.trim() || 'Care observations logged for shift handover.';
    const currentTags = [...selectedTags];

    const newEntry = {
      caregiver: newCaregiver,
      time: formattedTime,
      note: finalNoteText,
      tags: currentTags
    };

    setAuditLogData(newEntry);
    setSavedNotes(prev => [
      {
        id: `note-${Date.now()}`,
        caregiver: newCaregiver,
        time: formattedTime,
        text: finalNoteText,
        tags: currentTags
      },
      ...prev
    ]);

    if (onSaveNote) {
      onSaveNote(newEntry);
    }

    setNoteText('');
    setSelectedTags([]);
  };

  return (
    <div className="w-full bg-white rounded-[28px] border border-slate-200/80 p-6 sm:p-7 shadow-xs relative transition-all">
      
      {/* 1. Header: Subtle, low-density dark charcoal typography */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block">
            CAREGIVER HANDOVER
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-[#1C2621] tracking-tight mt-0.5">
            Shift Handover & Care Notes
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-slate-500 font-medium">
            Active Caregiver Handover Log
          </span>
        </div>
      </div>

      {/* 2. Pre-Set Quick Tags (Horizontal row with zero-layout-shift active tint) */}
      <div className="pt-4 pb-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">
            Quick status:
          </span>
          {quickTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.label);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => handleToggleTag(tag.label)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors select-none ${
                  isSelected
                    ? 'bg-[#EAF3EE] text-[#2D5A43] border-[#CBE2D4] shadow-2xs font-bold'
                    : 'bg-[#F8FAF9] text-slate-600 border-slate-200/80 hover:bg-[#F0F5F2]'
                }`}
              >
                <span>{tag.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. The Micro-Widget Input Field with Warm Cream Placeholder & Low-Profile Save Button */}
      <form onSubmit={handleSave} className="mt-2">
        <div className="bg-[#FAF9F5] border border-[#EFECE6] rounded-2xl p-3.5 sm:p-4 focus-within:border-[#CBE2D4] focus-within:bg-white transition-all">
          
          {/* Borderless Input */}
          <input
            type="text"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Share quick observations or handover notes for the next caregiver..."
            className="w-full bg-transparent border-0 focus:ring-0 outline-none text-xs sm:text-sm text-slate-800 placeholder:text-stone-400 placeholder:font-normal leading-relaxed"
          />

          {/* Action Row */}
          <div className="mt-3 pt-2.5 border-t border-[#EFECE6]/70 flex items-center justify-between gap-3">
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
              <span>Visible to all registered family caregivers</span>
            </div>

            {/* Minimalist, Low-Profile 'Save Note' Button Aligned to Right */}
            <button
              type="submit"
              disabled={!noteText.trim() && selectedTags.length === 0}
              className="px-4 py-2 rounded-xl bg-[#2D5A43] hover:bg-[#234735] text-white text-xs font-bold shadow-2xs hover:shadow-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 shrink-0"
            >
              <span>Save Note</span>
              <Send className="w-3 h-3 text-emerald-200" />
            </button>
          </div>

        </div>
      </form>

      {/* 4. Audit Trail Integration: Low-contrast, muted timestamp row below entry block */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        
        {/* Contextual live log data wire: Logged by Priya Sharma • 08:35 AM */}
        <div className="flex items-center gap-2 text-slate-400 font-medium">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>
            Logged by <strong className="text-slate-600 font-semibold">{auditLogData.caregiver}</strong> • {auditLogData.time}
          </span>
        </div>

        {/* Display tags for the latest logged note if present */}
        {auditLogData.tags && auditLogData.tags.length > 0 && (
          <div className="flex items-center gap-1.5">
            {auditLogData.tags.map((t, idx) => (
              <span 
                key={idx}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#EAF3EE] text-[#2D5A43] border border-[#CBE2D4]"
              >
                {t}
              </span>
            ))}
          </div>
        )}

      </div>

      {/* Recent Notes History Accordion / List */}
      {savedNotes.length > 1 && (
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Earlier Handover Notes ({savedNotes.length - 1}):
          </span>
          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {savedNotes.slice(1).map((item) => (
              <div key={item.id} className="p-2.5 rounded-xl bg-[#FAF9F5] border border-[#EFECE6] text-xs flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-slate-800 font-medium">{item.text}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Logged by {item.caregiver} • {item.time}
                  </div>
                </div>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 shrink-0">
                    {item.tags.map((t, i) => (
                      <span key={i} className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-white text-slate-600 border border-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
