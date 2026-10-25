import React, { useState } from 'react';
import { 
  Pill, 
  Clock, 
  Plus, 
  CheckCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  RotateCcw, 
  UserCheck, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  ShieldCheck, 
  ShoppingBag, 
  History, 
  FileSpreadsheet,
  Share2,
  Check,
  Send
} from 'lucide-react';

export default function MedicineLogGrid({ 
  medications = [], 
  onMarkAdministered, 
  onUndoAdministered, 
  onOpenAddModal,
  activeCaregiver,
  patientName = 'Ramesh Sharma'
}) {
  const [filterTiming, setFilterTiming] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAuditHistory, setShowAuditHistory] = useState(false);
  const [broadcastCopied, setBroadcastCopied] = useState(false);

  // Filter medications
  const filteredMeds = medications.filter(med => {
    const matchesTiming = filterTiming === 'All' || med.timingCategory.toLowerCase() === filterTiming.toLowerCase();
    const matchesSearch = med.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTiming && matchesSearch;
  });

  const timingOptions = ['All', 'Morning', 'Afternoon', 'Evening', 'Night'];

  // Administered logs for today
  const administeredLogs = medications.filter(m => m.administeredToday);
  const totalMeds = medications.length;
  const adherencePercent = totalMeds > 0 ? Math.round((administeredLogs.length / totalMeds) * 100) : 0;

  // WhatsApp Broadcast Feature
  const handleWhatsAppBroadcast = () => {
    let message = `🏥 *CuraFamily India - Daily Medicine & Health Broadcast*\n`;
    message += `*Patient:* ${patientName}\n`;
    message += `*Date:* Sunday, 25 October 2026\n`;
    message += `*Adherence Progress:* ${administeredLogs.length}/${totalMeds} Doses Taken (${adherencePercent}% Complete)\n\n`;
    message += `📋 *Today's Medication Schedule:*\n`;

    medications.forEach(m => {
      if (m.administeredToday) {
        message += `✅ *${m.brandName}* (${m.dosage}) - Administered at ${m.administeredAt} by ${m.administeredBy}\n`;
      } else {
        message += `⏳ *${m.brandName}* (${m.dosage}) - Due at ${m.dosageTime} (${m.foodRelation}) [Pending]\n`;
      }
    });

    message += `\n*Caregiver In Charge:* ${activeCaregiver.name} (${activeCaregiver.role})\n`;
    message += `*Emergency Support:* +91 98112 34567\n`;
    message += `_Logged via CuraFamily India Coordination Platform_`;

    const encoded = encodeURIComponent(message);
    
    // Copy to clipboard for instant pasting
    if (navigator.clipboard) {
      navigator.clipboard.writeText(message);
      setBroadcastCopied(true);
      setTimeout(() => setBroadcastCopied(false), 3000);
    }

    // Open WhatsApp with compiled broadcast string
    // Formats supported: https://whatsapp.com{encodeURIComponent(message)} and https://api.whatsapp.com/send?text=...
    const directWhatsappUrl = `https://whatsapp.com?text=${encoded}`;
    const apiWhatsappUrl = `https://api.whatsapp.com/send?text=${encoded}`;
    
    // Attempt standard browser window.open
    const newWindow = window.open(apiWhatsappUrl, '_blank');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      // Fallback if popup blocked
      window.open(directWhatsappUrl, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs mb-8">
      
      {/* Top Header & Action Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Centralized Medicine Log Grid
              </h2>
              <p className="text-xs text-slate-600">
                Accurate dosage timing, stock management & timestamped caregiver logs
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* WhatsApp Broadcast Feature Button */}
          <button
            onClick={handleWhatsAppBroadcast}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            title="Compile progress text string and broadcast via WhatsApp"
          >
            {broadcastCopied ? (
              <Check className="w-3.5 h-3.5 text-white" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
            <span>{broadcastCopied ? 'Broadcast Copied & Opened!' : 'WhatsApp Broadcast'}</span>
          </button>

          {/* Audit Trail Drawer Toggle */}
          <button
            onClick={() => setShowAuditHistory(!showAuditHistory)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
              showAuditHistory 
                ? 'bg-teal-50 text-teal-800 border-teal-300' 
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            <History className="w-3.5 h-3.5 text-teal-600" />
            <span>Audit Trail ({administeredLogs.length})</span>
          </button>

          {/* Add Medication Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Medication</span>
          </button>
        </div>
      </div>

      {/* Audit History Drawer if toggled */}
      {showAuditHistory && (
        <div className="my-5 p-4 rounded-2xl bg-slate-50 border border-teal-200/60 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-bold text-slate-800">
                Today's Caregiver Administration Audit Log
              </span>
            </div>
            <span className="text-[11px] text-slate-600 font-medium">
              Exact Timestamps Recorded
            </span>
          </div>

          {administeredLogs.length === 0 ? (
            <p className="text-xs text-slate-600 py-3 text-center">
              No medications administered yet today. Click "Mark as Administered" on any medicine card below.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {administeredLogs.map((log) => (
                <div key={log.id} className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{log.brandName}</span>
                    <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                      {log.administeredAt}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-600">
                    <span>Caregiver: <strong className="text-slate-800">{log.administeredBy}</strong></span>
                    <button 
                      onClick={() => onUndoAdministered(log.id)}
                      className="text-slate-600 hover:text-rose-600 text-[10px] underline ml-2"
                    >
                      Undo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 my-5">
        
        {/* Timing Pill Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {timingOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilterTiming(opt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filterTiming === opt 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-100 hover:bg-slate-200/70 text-slate-600'
              }`}
            >
              {opt === 'All' ? 'All Routines' : `${opt}`}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[220px]">
          <Search className="w-3.5 h-3.5 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search medicine, salt, doctor..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
          />
        </div>

      </div>

      {/* Grid of Medication Cards */}
      {filteredMeds.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
          <Pill className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No medications match your filter</p>
          <p className="text-xs text-slate-600 mt-1">Try resetting the filter or add a new prescription</p>
          <button
            onClick={() => { setFilterTiming('All'); setSearchQuery(''); }}
            className="mt-3 px-3 py-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 bg-teal-50 rounded-lg"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMeds.map((med) => {
            const isLowStock = med.stockRemaining <= 7;
            const stockPercent = Math.min(100, Math.round((med.stockRemaining / med.totalStock) * 100));

            return (
              <div 
                key={med.id}
                className={`relative rounded-2xl border p-5 transition-all duration-200 flex flex-col justify-between ${
                  med.administeredToday 
                    ? 'bg-slate-50/50 border-slate-200 shadow-2xs' 
                    : 'bg-white border-slate-200/90 hover:border-teal-300 hover:shadow-md hover:shadow-slate-100'
                }`}
              >
                {/* Card Top: Timing badge, Food Instruction, Administered Status */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      {med.dosageTime} • {med.timingCategory}
                    </span>

                    <span className="text-[11px] font-medium text-slate-600 bg-teal-50/60 text-teal-800 px-2 py-0.5 rounded-md border border-teal-100">
                      {med.foodRelation}
                    </span>
                  </div>

                  {/* Brand & Generic Name */}
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-snug">
                      {med.brandName}
                    </h3>
                    <p className="text-xs text-slate-600 italic mt-0.5">
                      {med.name}
                    </p>
                  </div>

                  {/* Dosage & Purpose */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-slate-100 text-slate-800">
                      {med.dosage}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200/60">
                      {med.purpose}
                    </span>
                  </div>

                  {/* Doctor Info */}
                  <div className="mt-3 text-[11px] text-slate-600 flex items-center gap-1">
                    <span className="font-semibold text-slate-600">Prescribed by:</span>
                    <span className="truncate">{med.doctor}</span>
                  </div>

                  {/* Stock Bar & Low Stock Warning */}
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-[11px] font-medium mb-1">
                      <span className="text-slate-600 flex items-center gap-1">
                        Stock Remaining:
                        <strong className={isLowStock ? 'text-rose-600' : 'text-slate-700'}>
                          {med.stockRemaining} tablets
                        </strong>
                      </span>
                      {isLowStock && (
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded border border-rose-200 flex items-center gap-0.5">
                          <AlertCircle className="w-2.5 h-2.5" />
                          Low Stock!
                        </span>
                      )}
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${isLowStock ? 'bg-rose-500' : 'bg-teal-500'}`}
                        style={{ width: `${stockPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Special Notes */}
                  {med.notes && (
                    <p className="mt-2.5 text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-200/60 leading-relaxed">
                      💡 {med.notes}
                    </p>
                  )}
                </div>

                {/* Card Bottom: Prominent "Mark as Administered" Button */}
                <div className="mt-5 pt-3 border-t border-slate-100">
                  {med.administeredToday ? (
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-teal-50/90 border border-teal-200 text-teal-900 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold flex items-center gap-1.5 text-teal-800">
                            <CheckCircle className="w-4 h-4 text-teal-600" />
                            Administered Today
                          </span>
                          <span className="font-mono font-bold text-teal-700 bg-white px-1.5 py-0.5 rounded shadow-2xs border border-teal-200">
                            {med.administeredAt}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-teal-800 flex items-center justify-between">
                          <span>Caregiver: <strong>{med.administeredBy}</strong></span>
                          <button
                            onClick={() => onUndoAdministered(med.id)}
                            className="text-slate-600 hover:text-rose-600 text-[10px] underline ml-2"
                            title="Undo administered status"
                          >
                            Undo
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {/* Prominent Mark as Administered CTA */}
                      <button
                        onClick={() => onMarkAdministered(med)}
                        className="w-full group relative flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold text-xs shadow-md shadow-teal-600/25 transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]"
                      >
                        <Pill className="w-4 h-4 text-teal-100 group-hover:rotate-45 transition-transform" />
                        <span>Mark as Administered</span>
                      </button>
                      <p className="text-[10px] text-center text-slate-600 mt-1.5">
                        Logs exact timestamp & caregiver: <strong className="text-slate-600">{activeCaregiver.name}</strong>
                      </p>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
