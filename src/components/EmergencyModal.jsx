import React from 'react';
import { 
  X, 
  ShieldAlert, 
  PhoneCall, 
  AlertTriangle, 
  Heart, 
  Hospital, 
  UserCheck, 
  Ambulance, 
  Pill,
  ExternalLink
} from 'lucide-react';

export default function EmergencyModal({ isOpen, onClose, member }) {
  if (!isOpen || !member) return null;

  const emergencyContacts = [
    {
      title: 'National Ambulance Helpline',
      number: '108',
      desc: 'Free 24x7 Government Emergency Ambulance',
      badge: 'National Toll-Free',
      color: 'bg-rose-50 text-rose-700 border-rose-200'
    },
    {
      title: 'All-in-One Emergency Response',
      number: '112',
      desc: 'Police, Fire & Medical Integrated Dispatch',
      badge: 'National SOS',
      color: 'bg-rose-50 text-rose-700 border-rose-200'
    },
    {
      title: 'Apollo 24x7 Emergency Helplines',
      number: '1066',
      desc: 'Rapid Ambulance & Emergency Trauma Care',
      badge: 'Hospital 24/7',
      color: 'bg-amber-50 text-amber-800 border-amber-200'
    },
    {
      title: 'Family Primary Contact (Son)',
      number: '+91 98112 34567',
      desc: 'Rajesh Sharma (Lives 10 mins away)',
      badge: 'Family Contact',
      color: 'bg-teal-50 text-teal-800 border-teal-200'
    },
    {
      title: 'Primary Cardiologist Clinic',
      number: '+91 11 2651 5050',
      desc: 'Dr. Arvinder Singh (Max Super Speciality Saket)',
      badge: 'Doctor On-Call',
      color: 'bg-slate-50 text-slate-800 border-slate-200'
    },
    {
      title: '24x7 Nearest Pharmacy (Apollo)',
      number: '+91 11 4050 6000',
      desc: 'Emergency Medicine Delivery (20 min delivery)',
      badge: 'Pharmacy 24/7',
      color: 'bg-slate-50 text-slate-800 border-slate-200'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-rose-200 p-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-rose-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/20">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-rose-950">Emergency SOS Care Sheet</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-rose-100 text-rose-800">
                  Priority
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Instant access to Indian emergency helplines, hospital & doctor contacts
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

        {/* Patient Critical Flashcard */}
        <div className="my-4 p-4 rounded-2xl bg-rose-50/70 border border-rose-200">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-rose-200/60">
            <div>
              <span className="text-xs font-bold text-slate-900">{member.name}</span>
              <span className="text-xs text-slate-600 ml-2">({member.age} Y • {member.gender})</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-black bg-rose-600 text-white shadow-2xs">
              Blood Group: {member.bloodGroup}
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-mono text-slate-800">
              <span className="text-slate-600 font-sans">ABHA ID:</span>
              <strong className="bg-white px-1.5 py-0.5 rounded border border-rose-200">{member.abhaId}</strong>
            </div>

            {member.allergies && member.allergies.length > 0 && (
              <div className="flex items-center gap-1.5 text-rose-800 font-bold">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Known Drug Allergies: {member.allergies.join(', ')}</span>
              </div>
            )}
            <div className="text-slate-700">
              <span className="font-semibold">Chronic Conditions:</span> {member.conditions.join(', ')}
            </div>
          </div>
        </div>

        {/* Emergency Helplines Grid */}
        <div className="space-y-2.5 mt-4">
          {emergencyContacts.map((contact, idx) => (
            <div 
              key={idx}
              className="p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-rose-300 hover:bg-rose-50/20 transition flex items-center justify-between gap-3 shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-extrabold text-slate-900">{contact.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full border ${contact.color}`}>
                    {contact.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">{contact.desc}</p>
              </div>

              <a
                href={`tel:${contact.number.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-mono font-bold shadow-xs transition shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{contact.number}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
          >
            Close Emergency Panel
          </button>
        </div>

      </div>
    </div>
  );
}
