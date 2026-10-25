import React, { useState } from 'react';
import { 
  Heart, 
  ShieldAlert, 
  FileText, 
  UserCheck, 
  Bell, 
  Clock, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { FAMILY_MEMBERS, CAREGIVERS } from '../data/initialData';

export default function Header({ 
  selectedMemberId, 
  onSelectMember, 
  activeCaregiver, 
  onSelectCaregiver, 
  onOpenEmergency, 
  onOpenSummary,
  notifications = []
}) {
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);

  const currentMember = FAMILY_MEMBERS.find(m => m.id === selectedMemberId) || FAMILY_MEMBERS[0];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
              <Heart className="w-6 h-6 fill-white/20 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">
                  Cura<span className="text-teal-600">Family</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase bg-teal-50 text-teal-700 border border-teal-200/60 rounded-full">
                  India
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                पारिवारिक स्वास्थ्य समन्वय • Harmonious Family Care
              </p>
            </div>
          </div>

          {/* Family Member Switcher (Pill Nav) */}
          <div className="hidden md:flex items-center bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60">
            {FAMILY_MEMBERS.map((member) => {
              const isSelected = member.id === selectedMemberId;
              return (
                <button
                  key={member.id}
                  onClick={() => onSelectMember(member.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isSelected 
                      ? 'bg-white text-teal-800 shadow-sm shadow-slate-200/50 border border-slate-200/60' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  <span className="text-sm">{member.avatar}</span>
                  <span>{member.name.split(' ')[0]}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${isSelected ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-600'}`}>
                    {member.age}y
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Action Controls: Caregiver, Emergency SOS, Export Brief */}
          <div className="flex items-center gap-2.5">
            
            {/* Authenticated Caregiver Display (Identity established via login) */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <div className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-[10px]">
                {activeCaregiver.name.charAt(0)}
              </div>
              <div className="text-left hidden lg:block">
                <div className="text-[9px] text-slate-400 uppercase font-semibold leading-none">Logged In</div>
                <div className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">
                  {activeCaregiver.name}
                </div>
              </div>
            </div>

            {/* Doctor Visit Brief Generator */}
            <button
              onClick={onOpenSummary}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200/70 text-teal-800 text-xs font-semibold transition"
              title="Generate consolidated clinic summary for doctor visit"
            >
              <FileText className="w-3.5 h-3.5 text-teal-600" />
              <span className="hidden sm:inline">Clinic Brief</span>
            </button>

            {/* Emergency SOS Button */}
            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold transition shadow-xs hover:shadow-rose-100"
              title="Emergency SOS Contacts & Hospital Helplines"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
              <span className="hidden sm:inline">Emergency SOS</span>
            </button>

            {/* Activity Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationDrawer(!showNotificationDrawer)}
                className="p-2 rounded-xl text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition relative"
                aria-label="Recent activity log"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-teal-500 animate-ping" />
                )}
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-teal-600" />
                )}
              </button>

              {showNotificationDrawer && (
                <>
                  <div 
                    className="fixed inset-0 z-20"
                    onClick={() => setShowNotificationDrawer(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-30 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-800">Recent Care Actions</span>
                      <span className="text-[10px] text-teal-600 font-semibold bg-teal-50 px-2 py-0.5 rounded-full">
                        Live Sync
                      </span>
                    </div>
                    <div className="max-h-72 overflow-y-auto space-y-2">
                      {notifications.length === 0 ? (
                        <p className="text-xs text-slate-600 text-center py-4">No recent activity logged yet.</p>
                      ) : (
                        notifications.map((notif, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                            <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                              <span className="font-semibold text-slate-700">{notif.caregiver}</span>
                              <span className="text-slate-600 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {notif.time}
                              </span>
                            </div>
                            <p className="text-slate-800 font-medium">{notif.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>

        </div>

        {/* Mobile Family Member Switcher */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-slate-100 gap-1 overflow-x-auto">
          {FAMILY_MEMBERS.map((member) => {
            const isSelected = member.id === selectedMemberId;
            return (
              <button
                key={member.id}
                onClick={() => onSelectMember(member.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                  isSelected 
                    ? 'bg-teal-600 text-white font-semibold shadow-xs' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{member.avatar}</span>
                <span>{member.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}
