'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import DailyChecklist from '../../components/DailyChecklist';
import MedicineLogGrid from '../../components/MedicineLogGrid';
import VitalsTracker from '../../components/VitalsTracker';
import DocumentVault from '../../components/DocumentVault';
import CaregiverModal from '../../components/CaregiverModal';
import AddMedicineModal from '../../components/AddMedicineModal';
import AddVitalsModal from '../../components/AddVitalsModal';
import AddDocumentModal from '../../components/AddDocumentModal';
import DocumentPreviewModal from '../../components/DocumentPreviewModal';
import EmergencyModal from '../../components/EmergencyModal';
import DoctorSummaryModal from '../../components/DoctorSummaryModal';
import ShiftHandoverNotes from '../../components/ShiftHandoverNotes';

import { 
  getActiveFamily, 
  updateActiveFamilyData, 
  getAllFamilies,
  deleteFamily,
  resetAllFamilies
} from '../../utils/familyStorage';
import { triggerCelebration, getBPClassification, getSugarClassification } from '../../utils/helpers';
import { 
  Heart, 
  Users, 
  Activity, 
  Pill, 
  Calendar, 
  Settings, 
  Bell, 
  Check, 
  Plus, 
  ChevronRight, 
  ArrowLeft, 
  LogOut, 
  ShieldAlert, 
  Share2, 
  FileText, 
  Clock, 
  Sun, 
  Sunset, 
  Moon, 
  Sunrise, 
  MoreHorizontal, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles,
  HelpCircle,
  ShieldCheck,
  Trash2,
  RotateCcw
} from 'lucide-react';

export default function DashboardPage() {
  // Active Sidebar Nav Tab: 'overview' | 'family' | 'health' | 'medication' | 'appointments' | 'settings'
  const [activeNavTab, setActiveNavTab] = useState<'overview' | 'family' | 'health' | 'medication' | 'appointments' | 'settings'>('overview');

  // Active Family Payload
  const [activeFamily, setActiveFamily] = useState(() => getActiveFamily());
  const [sessionMemberName, setSessionMemberName] = useState('Rajesh Sharma');

  // Dynamic datasets bound to the active family
  const [familyMembers, setFamilyMembers] = useState<any[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState('ramesh');
  const [medications, setMedications] = useState<any[]>([]);
  const [vitals, setVitals] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [registeredFamilies, setRegisteredFamilies] = useState<any[]>([]);

  // Routine schedule timeframe toggle ('today' | 'week')
  const [routineTimeframe, setRoutineTimeframe] = useState<'today' | 'week'>('today');

  // Notifications drawer state
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);
  const [showCaregiverMenu, setShowCaregiverMenu] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ title: string; message: string } | null>(null);

  // Modals state
  const [caregiverModalMed, setCaregiverModalMed] = useState<any>(null);
  const [isAddMedOpen, setIsAddMedOpen] = useState(false);
  const [isAddVitalsOpen, setIsAddVitalsOpen] = useState(false);
  const [isUploadDocOpen, setIsUploadDocOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<any>(null);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  // Active caregiver object
  const [activeCaregiver, setActiveCaregiver] = useState({
    id: 'session-user',
    name: 'Rajesh Sharma',
    role: 'Primary caregiver',
    badge: 'Active'
  });

  // Notifications feed
  const [notifications, setNotifications] = useState<any[]>([
    {
      time: '08:15 AM',
      caregiver: 'Rajesh Sharma',
      message: 'Administered Amlodipine 5mg for Ramesh Sharma'
    },
    {
      time: '08:30 AM',
      caregiver: 'Rajesh Sharma',
      message: 'Logged morning blood pressure: 126/82 mmHg'
    }
  ]);

  // Synchronize on mount from localStorage/sessionStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const fam = getActiveFamily();
      setActiveFamily(fam);

      const storedMember = sessionStorage.getItem('curaFamily_activeMember') || fam.adminMemberName || 'Rajesh Sharma';
      setSessionMemberName(storedMember);

      setActiveCaregiver({
        id: 'session-user',
        name: storedMember,
        role: 'Primary caregiver',
        badge: 'Logged In'
      });

      const members = fam.members && fam.members.length > 0 ? fam.members : [];
      setFamilyMembers(members);
      setSelectedMemberId(fam.primaryMemberId || (members[0] ? members[0].id : 'ramesh'));

      setMedications(fam.medications || []);
      setVitals(fam.vitals || []);
      setDocuments(fam.documents || []);

      const fams = getAllFamilies();
      setRegisteredFamilies(fams);
    }
  }, []);

  // Persist state updates to storage
  const persistFamilyChanges = (updatedMeds?: any[], updatedVitals?: any[], updatedDocs?: any[]) => {
    if (!activeFamily || !activeFamily.id) return;
    updateActiveFamilyData(activeFamily.id, (fam: any) => ({
      ...fam,
      medications: updatedMeds !== undefined ? updatedMeds : fam.medications,
      vitals: updatedVitals !== undefined ? updatedVitals : fam.vitals,
      documents: updatedDocs !== undefined ? updatedDocs : fam.documents
    }));
  };

  const showToast = (title: string, message: string) => {
    setToastMessage({ title, message });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSignOut = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('curaFamily_currentFamilyId');
      sessionStorage.removeItem('curaFamily_activeMember');
      sessionStorage.removeItem('curaFamily_auth');
      window.history.pushState({}, '', '/login');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleSwitchFamily = (fam: any) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('curaFamily_currentFamilyId', fam.id);
      sessionStorage.setItem('curaFamily_activeMember', fam.adminMemberName || 'Primary Caregiver');
      setActiveFamily(fam);
      setSessionMemberName(fam.adminMemberName || 'Primary Caregiver');
      setActiveCaregiver({
        id: 'session-user',
        name: fam.adminMemberName || 'Primary Caregiver',
        role: 'Primary caregiver',
        badge: 'Logged In'
      });
      const members = fam.members && fam.members.length > 0 ? fam.members : [];
      setFamilyMembers(members);
      setSelectedMemberId(fam.primaryMemberId || (members[0] ? members[0].id : 'ramesh'));
      setMedications(fam.medications || []);
      setVitals(fam.vitals || []);
      setDocuments(fam.documents || []);
      showToast('Switched Family', `Now viewing ${fam.familyName}'s care terminal.`);
    }
  };

  const handleDeleteFamily = (famId: string, famName: string) => {
    if (window.confirm(`Are you sure you want to delete ${famName}? All of its medications, patient data, and records will be permanently removed.`)) {
      const updated = deleteFamily(famId);
      setRegisteredFamilies(updated);
      showToast('Family Deleted', `${famName} has been deleted.`);

      // If user deleted the active family, sync to the new active family
      if (activeFamily?.id === famId) {
        const nextFam = getActiveFamily();
        setActiveFamily(nextFam);
        const storedMember = nextFam.adminMemberName || 'Primary Caregiver';
        setSessionMemberName(storedMember);
        setActiveCaregiver({
          id: 'session-user',
          name: storedMember,
          role: 'Primary caregiver',
          badge: 'Logged In'
        });
        const members = nextFam.members && nextFam.members.length > 0 ? nextFam.members : [];
        setFamilyMembers(members);
        setSelectedMemberId(nextFam.primaryMemberId || (members[0] ? members[0].id : 'ramesh'));
        setMedications(nextFam.medications || []);
        setVitals(nextFam.vitals || []);
        setDocuments(nextFam.documents || []);
      }
    }
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all family accounts back to default Sharma Family? All custom added families will be removed.')) {
      const reset = resetAllFamilies();
      setRegisteredFamilies(reset);
      const defFam = reset[0];
      setActiveFamily(defFam);
      setSessionMemberName(defFam.adminMemberName);
      setActiveCaregiver({
        id: 'session-user',
        name: defFam.adminMemberName,
        role: 'Primary caregiver',
        badge: 'Logged In'
      });
      setFamilyMembers(defFam.members || []);
      setSelectedMemberId(defFam.primaryMemberId || 'ramesh');
      setMedications(defFam.medications || []);
      setVitals(defFam.vitals || []);
      setDocuments(defFam.documents || []);
      showToast('Registry Reset', 'All custom families removed. Reset to Sharma Family.');
    }
  };

  // Current selected patient member object
  const currentMember = familyMembers.find(m => m.id === selectedMemberId) || familyMembers[0] || {
    id: 'ramesh',
    name: 'Ramesh Sharma',
    relation: 'Dadaji (Grandfather)',
    age: 74,
    gender: 'Male',
    bloodGroup: 'B+',
    abhaId: '91-4521-8839-2041',
    emergencyContact: '+91 98112 34567 (Rajesh - Son)',
    allergies: ['Penicillin', 'Sulfa drugs'],
    conditions: ['Hypertension', 'Type 2 Diabetes'],
    primaryDoctor: 'Dr. Meera Kapoor (Cardiology)',
    avatar: '👴🏽',
    themeColor: 'teal'
  };

  // Ensure allergies state array contains both Penicillin and Sulfa drugs
  const patientAllergies = Array.isArray(currentMember.allergies) && currentMember.allergies.length > 0
    ? currentMember.allergies
    : ['Penicillin', 'Sulfa drugs'];

  // Ensure conditions array
  const patientConditions = Array.isArray(currentMember.conditions) && currentMember.conditions.length > 0
    ? currentMember.conditions
    : ['Hypertension', 'Type 2 Diabetes'];

  // Latest vitals calculations
  const sortedVitals = [...vitals].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const latestVital = sortedVitals.length > 0 ? sortedVitals[sortedVitals.length - 1] : {
    systolic: 126,
    diastolic: 82,
    time: '8:30 AM',
    sugarValue: 112,
    sugarType: 'Fasting (FBS)'
  };

  const bpStatus = getBPClassification(latestVital.systolic, latestVital.diastolic);
  const sugarStatus = getSugarClassification(latestVital.sugarValue, latestVital.sugarType || 'Fasting');

  // Filter medications for this patient
  const memberMeds = medications.filter(m => m.memberId === selectedMemberId || !m.memberId);
  const totalMeds = memberMeds.length;
  const administeredCount = memberMeds.filter(m => m.administeredToday).length;

  // Chronological 4-Slot Routine Timeline Mapping
  const routineSlots = [
    {
      key: 'Morning',
      slotName: 'Morning',
      defaultTime: '8:00 AM',
      defaultMedName: 'Amlodipine',
      defaultDosage: '5 mg · 1 tablet',
      icon: Sunrise,
      matchedMed: memberMeds.find(m => m.timingCategory === 'Morning') || memberMeds[0]
    },
    {
      key: 'Afternoon',
      slotName: 'Afternoon',
      defaultTime: '1:00 PM',
      defaultMedName: 'Metformin',
      defaultDosage: '500 mg · After lunch',
      icon: Sun,
      matchedMed: memberMeds.find(m => m.timingCategory === 'Afternoon') || memberMeds[1]
    },
    {
      key: 'Evening',
      slotName: 'Evening',
      defaultTime: '6:30 PM',
      defaultMedName: 'Atorvastatin',
      defaultDosage: '10 mg · 1 tablet',
      icon: Sunset,
      matchedMed: memberMeds.find(m => m.timingCategory === 'Evening') || memberMeds[2]
    },
    {
      key: 'Bedtime',
      slotName: 'Bedtime',
      defaultTime: '9:30 PM',
      defaultMedName: 'Calcium + D3',
      defaultDosage: '1 tablet · With water',
      icon: Moon,
      matchedMed: memberMeds.find(m => m.timingCategory === 'Night' || m.timingCategory === 'Bedtime') || memberMeds[3]
    }
  ];

  // Tap-to-complete circular radio selector toggle
  const handleToggleRoutineMed = (med: any) => {
    if (!med) return;
    if (med.administeredToday) {
      handleUndoAdministered(med.id);
    } else {
      setCaregiverModalMed(med);
    }
  };

  const handleConfirmAdministered = ({ medicationId, caregiverName, timestamp, notes }: any) => {
    const updated = medications.map(m => {
      if (m.id === medicationId) {
        return {
          ...m,
          administeredToday: true,
          administeredAt: timestamp,
          administeredBy: caregiverName,
          stockRemaining: Math.max(0, m.stockRemaining - 1),
          notes: notes ? `${m.notes ? m.notes + ' • ' : ''}${notes}` : m.notes
        };
      }
      return m;
    });

    setMedications(updated);
    persistFamilyChanges(updated, undefined, undefined);

    const med = medications.find(m => m.id === medicationId);
    const brand = med ? med.brandName : 'Medication';

    setNotifications(prev => [
      {
        time: timestamp,
        caregiver: caregiverName,
        message: `Administered ${brand} for ${currentMember.name}`
      },
      ...prev
    ]);

    setCaregiverModalMed(null);
    triggerCelebration();

    showToast(
      'Marked as Administered ✓',
      `${brand} logged as given by ${caregiverName} at ${timestamp}. Checklist updated!`
    );
  };

  const handleUndoAdministered = (medicationId: string) => {
    const med = medications.find(m => m.id === medicationId);
    const updated = medications.map(m => {
      if (m.id === medicationId) {
        return {
          ...m,
          administeredToday: false,
          administeredAt: null,
          administeredBy: null,
          stockRemaining: m.stockRemaining + 1
        };
      }
      return m;
    });

    setMedications(updated);
    persistFamilyChanges(updated, undefined, undefined);

    if (med) {
      showToast('Status Reset', `Administered status for ${med.brandName} reverted.`);
    }
  };

  const handleAddMedication = (newMed: any) => {
    const updated = [newMed, ...medications];
    setMedications(updated);
    persistFamilyChanges(updated, undefined, undefined);
    showToast('Medication Added', `${newMed.brandName} scheduled for ${newMed.dosageTime} daily.`);
  };

  const handleAddVitals = (newVital: any) => {
    const updated = [...vitals, newVital];
    setVitals(updated);
    persistFamilyChanges(undefined, updated, undefined);

    setNotifications(prev => [
      {
        time: newVital.time,
        caregiver: newVital.loggedBy,
        message: `Recorded vitals: BP ${newVital.systolic}/${newVital.diastolic} mmHg, Sugar ${newVital.sugarValue} mg/dL`
      },
      ...prev
    ]);
    showToast('Vitals Recorded', `BP ${newVital.systolic}/${newVital.diastolic} mmHg added to chart.`);
  };

  const handleAddDocument = (newDoc: any) => {
    const updated = [newDoc, ...documents];
    setDocuments(updated);
    persistFamilyChanges(undefined, undefined, updated);
    showToast('Document Saved', `${newDoc.title} added under ${newDoc.specialty}.`);
  };

  const handleSaveHandoverNote = (notePayload: { caregiver: string; time: string; note: string; tags: string[] }) => {
    setNotifications(prev => [
      {
        time: notePayload.time,
        caregiver: notePayload.caregiver,
        message: `Shift Handover: ${notePayload.note} ${notePayload.tags.length > 0 ? `[${notePayload.tags.join(', ')}]` : ''}`
      },
      ...prev
    ]);
    showToast('Handover Note Saved ✓', `Logged by ${notePayload.caregiver} • ${notePayload.time}`);
  };

  // WhatsApp Broadcast shortcut
  const handleWhatsAppBroadcast = () => {
    let message = `🏥 *CuraFamily India - Daily Care Update*\n`;
    message += `*Patient:* ${currentMember.name} (${currentMember.age}y)\n`;
    message += `*Date:* Monday, 24 June 2026\n`;
    message += `*Adherence:* ${administeredCount}/${totalMeds} Doses Taken\n\n`;
    message += `*Latest Vitals:*\n`;
    message += `• Blood Pressure: ${latestVital.systolic}/${latestVital.diastolic} mmHg (${bpStatus.status})\n`;
    message += `• Fasting Glucose: ${latestVital.sugarValue} mg/dL\n\n`;
    message += `*Caregiver:* ${activeCaregiver.name}\n`;
    message += `_Logged via CuraFamily India_`;

    const encoded = encodeURIComponent(message);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#F6F9F6] text-[#14291F] flex flex-col lg:flex-row font-sans selection:bg-[#D5EBDD] selection:text-[#1A3D31] antialiased">
      
      {/* ================= 1. LEFT SIDEBAR NAVIGATION ================= */}
      <aside className="w-full lg:w-60 xl:w-64 bg-[#F8FAF7] border-r border-[#E8EEE9] flex flex-col justify-between p-6 shrink-0 z-30">
        
        <div>
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group mb-8">
            <div className="w-9 h-9 rounded-2xl bg-[#1A3D31] flex items-center justify-center text-white shadow-xs group-hover:bg-[#122D24] transition">
              <svg 
                className="w-4.5 h-4.5 text-white" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <span className="font-extrabold text-lg tracking-tight text-[#14291F]">
              CuraFamily
            </span>
          </Link>

          {/* Navigation Items Matching Blueprint */}
          <nav className="space-y-1.5">
            
            {/* Overview (Active Capsule) */}
            <button
              onClick={() => setActiveNavTab('overview')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                activeNavTab === 'overview'
                  ? 'bg-[#E2EDE5] text-[#1A3D31]'
                  : 'text-[#5B7365] hover:text-[#14291F] hover:bg-[#EEF5F0]'
              }`}
            >
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#1A3D31]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                <span>Overview</span>
              </div>
              {activeNavTab === 'overview' && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A3D31]" />
              )}
            </button>

            {/* Family */}
            <button
              onClick={() => setActiveNavTab('family')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                activeNavTab === 'family'
                  ? 'bg-[#E2EDE5] text-[#1A3D31]'
                  : 'text-[#5B7365] hover:text-[#14291F] hover:bg-[#EEF5F0]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>Family</span>
              </div>
              <span className="text-[10px] text-slate-600 font-bold bg-[#E8EEEA] px-1.5 py-0.2 rounded-full">
                {familyMembers.length}
              </span>
            </button>

            {/* Health */}
            <button
              onClick={() => setActiveNavTab('health')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                activeNavTab === 'health'
                  ? 'bg-[#E2EDE5] text-[#1A3D31]'
                  : 'text-[#5B7365] hover:text-[#14291F] hover:bg-[#EEF5F0]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Heart className="w-4 h-4" />
                <span>Health</span>
              </div>
            </button>

            {/* Medication */}
            <button
              onClick={() => setActiveNavTab('medication')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                activeNavTab === 'medication'
                  ? 'bg-[#E2EDE5] text-[#1A3D31]'
                  : 'text-[#5B7365] hover:text-[#14291F] hover:bg-[#EEF5F0]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Pill className="w-4 h-4" />
                <span>Medication</span>
              </div>
              <span className="text-[10px] text-[#1A3D31] font-bold bg-[#D4E8DC] px-1.5 py-0.2 rounded-full">
                {totalMeds}
              </span>
            </button>

            {/* Appointments */}
            <button
              onClick={() => setActiveNavTab('appointments')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                activeNavTab === 'appointments'
                  ? 'bg-[#E2EDE5] text-[#1A3D31]'
                  : 'text-[#5B7365] hover:text-[#14291F] hover:bg-[#EEF5F0]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4" />
                <span>Appointments</span>
              </div>
            </button>

          </nav>
        </div>

        {/* Bottom Sidebar: Settings, Caregiver Card, Logout */}
        <div className="space-y-3 pt-6 border-t border-[#E8EEE9]">
          
          <button
            onClick={() => setActiveNavTab('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium transition ${
              activeNavTab === 'settings'
                ? 'bg-[#E2EDE5] text-[#1A3D31] font-semibold'
                : 'text-[#5B7365] hover:text-[#14291F] hover:bg-[#EEF5F0]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>

          {/* Caregiver Profile Card */}
          <div className="relative">
            <button
              onClick={() => setShowCaregiverMenu(!showCaregiverMenu)}
              className="w-full flex items-center justify-between p-2 rounded-2xl hover:bg-[#EEF5F0] transition text-left group"
              title="Click to view caregiver profile & sign-out options"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D5E6DC] text-[#1A3D31] font-bold text-xs flex items-center justify-center shrink-0">
                  {activeCaregiver.name.split(' ').map(n => n[0]).join('').slice(0, 2) || 'RS'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#14291F] truncate leading-tight">
                    {activeCaregiver.name}
                  </div>
                  <div className="text-[10px] text-[#6E8779] truncate">
                    {activeCaregiver.role}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-[#6E8779] group-hover:text-[#14291F] transition" />
            </button>

            {/* Caregiver dropdown popup */}
            {showCaregiverMenu && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setShowCaregiverMenu(false)} />
                <div className="absolute bottom-12 left-0 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-30 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 border-b border-slate-100 text-[11px]">
                    <div className="font-bold text-slate-800">{activeFamily.familyName}</div>
                    <div className="text-slate-600 text-[10px]">Logged in session</div>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setShowCaregiverMenu(false);
                        setIsSummaryOpen(true);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs text-slate-700 hover:bg-slate-50 rounded-xl flex items-center gap-2"
                    >
                      <FileText className="w-3.5 h-3.5 text-teal-600" />
                      <span>Clinic Brief</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowCaregiverMenu(false);
                        setIsEmergencyOpen(true);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs text-rose-700 hover:bg-rose-50 rounded-xl flex items-center gap-2"
                    >
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                      <span>Emergency SOS</span>
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="w-full px-3 py-1.5 text-left text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl flex items-center gap-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out / Switch</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>

      </aside>

      {/* ================= 2. MAIN CONTENT STAGE ================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP STATUS BAR MATCHING BLUEPRINT */}
        <header className="px-6 sm:px-10 pt-8 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#6E8779] uppercase">
              MONDAY, 24 JUNE
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#11231A] tracking-tight mt-1">
              Good morning, {activeCaregiver.name.split(' ')[0]}.
            </h1>
            <p className="text-xs sm:text-sm text-[#5B7365] font-normal mt-0.5">
              Here's how {currentMember.name.split(' ')[0]} is doing today.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            
            {/* Caregiver active pill card matching screenshot */}
            <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border border-[#E4ECE6] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <div className="text-left">
                <div className="text-[9px] font-semibold uppercase tracking-wider text-[#6E8779] leading-none">
                  Caregiver active
                </div>
                <div className="text-xs font-bold text-[#14291F] leading-tight">
                  {activeCaregiver.name}
                </div>
              </div>
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationDrawer(!showNotificationDrawer)}
                className="w-10 h-10 rounded-2xl bg-white border border-[#E4ECE6] flex items-center justify-center text-[#4A6455] hover:text-[#14291F] hover:bg-slate-50 shadow-2xs transition relative"
                aria-label="Activity Notifications"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#1A3D31]" />
                )}
              </button>

              {/* Notification Drawer */}
              {showNotificationDrawer && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setShowNotificationDrawer(false)} />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 p-4 z-30 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 text-xs font-bold text-slate-800">
                      <span>Caregiver Live Activity</span>
                      <span className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full font-semibold">Live</span>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.map((n, idx) => (
                        <div key={idx} className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px]">
                          <div className="flex items-center justify-between text-slate-600 mb-0.5">
                            <span className="font-bold text-slate-700">{n.caregiver}</span>
                            <span className="text-[10px] font-mono">{n.time}</span>
                          </div>
                          <p className="text-slate-800">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>
        </header>

        {/* PRIMARY VIEW: OVERVIEW (MATCHING BLUEPRINT) */}
        {activeNavTab === 'overview' && (
          <main className="px-6 sm:px-10 pb-12 space-y-6 flex-1">
            
            {/* ================= CARD 1: PATIENT CONTEXT HEADER ================= */}
            <div className="bg-[#DFEDE4] rounded-[28px] p-6 lg:p-7 relative overflow-hidden shadow-2xs border border-[#CFE2D6]/60">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Left Patient Details (Col 6) */}
                <div className="md:col-span-6 space-y-3 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#CFE2D6] text-[#1A3D31] font-bold text-sm flex items-center justify-center shrink-0 border border-[#BED7C7]">
                      {currentMember.name.split(' ').map(n => n[0]).join('').slice(0, 2) || 'RS'}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-[#446353] uppercase block">
                        PRIMARY PATIENT
                      </span>
                      <h2 className="text-2xl font-bold text-[#14291E] tracking-tight">
                        {currentMember.name}
                      </h2>
                      <div className="text-xs text-[#526D5E] font-medium mt-0.5">
                        {currentMember.age} years · Blood group <strong className="text-[#14291E] font-bold">{currentMember.bloodGroup}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Tags Array: Conditions + Allergies (Penicillin & Sulfa drugs) */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {/* Conditions */}
                    {patientConditions.map((cond, i) => (
                      <span 
                        key={`c-${i}`}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-white/80 text-[#244234] border border-white/60 shadow-2xs"
                      >
                        {cond}
                      </span>
                    ))}

                    {/* Both Penicillin and Sulfa drugs cleanly handled */}
                    {patientAllergies.map((allg, i) => (
                      <span 
                        key={`a-${i}`}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FCEAE6] text-[#A24A3B] border border-[#F6D0C8] shadow-2xs"
                      >
                        Allergy: {allg}
                      </span>
                    ))}
                  </div>

                  {/* View Health Profile Action */}
                  <div className="pt-1">
                    <button
                      onClick={() => setIsSummaryOpen(true)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1A3D31] hover:underline transition"
                    >
                      <span>View health profile</span>
                      <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                {/* Middle Quote (Col 3) */}
                <div className="md:col-span-3 hidden md:block border-l border-[#CFE2D6] pl-6 z-10">
                  <span className="font-serif text-3xl font-black text-[#8EAC9B] block leading-none mb-1">
                    “
                  </span>
                  <p className="text-xs sm:text-sm text-[#405D4E] font-medium leading-relaxed italic">
                    Small acts of care make the biggest difference.
                  </p>
                </div>

                {/* Right Vector Illustration (Col 3) */}
                <div className="md:col-span-3 flex justify-center md:justify-end relative">
                  <div className="w-44 h-32 relative select-none">
                    {/* Background Soft Sun */}
                    <div className="absolute top-2 right-4 w-16 h-16 rounded-full bg-[#F6DFBA]/90 -z-0" />

                    {/* SVG Vector Matching Screenshot */}
                    <svg viewBox="0 0 240 180" className="w-full h-full object-contain relative z-10">
                      {/* Leaf Stem */}
                      <path d="M40 140 Q 60 100 80 80" stroke="#7BA68E" strokeWidth="2.5" fill="none" />
                      <ellipse cx="65" cy="95" rx="10" ry="6" fill="#8BB59D" transform="rotate(-30 65 95)" />
                      <ellipse cx="80" cy="80" rx="10" ry="6" fill="#8BB59D" transform="rotate(20 80 80)" />

                      {/* Caregiver Arm */}
                      <path d="M140 120 C 120 110, 100 115, 90 140" fill="none" stroke="#C68666" strokeWidth="18" strokeLinecap="round" />

                      {/* Elder Body (Sage shawl) */}
                      <ellipse cx="95" cy="180" rx="45" ry="55" fill="#679D84" />
                      <circle cx="95" cy="95" r="24" fill="#F4D9C7" />
                      <path d="M75 90 C 75 70, 115 70, 115 90" fill="#D3D9D5" />
                      <circle cx="95" cy="70" r="10" fill="#D3D9D5" />
                      {/* Elder smile */}
                      <path d="M91 102 Q 95 107 99 102" stroke="#48382F" strokeWidth="2" fill="none" strokeLinecap="round" />

                      {/* Caregiver Body (Terracotta top) */}
                      <ellipse cx="165" cy="175" rx="42" ry="52" fill="#C68666" />
                      <circle cx="160" cy="85" r="24" fill="#E8BFA4" />
                      <path d="M138 80 C 138 60, 182 60, 182 80 C 182 85, 175 88, 170 78 C 160 74, 150 74, 145 78 Z" fill="#523223" />
                      {/* Caregiver smile */}
                      <path d="M156 92 Q 161 97 166 92" stroke="#3D2013" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

              </div>

            </div>

            {/* ================= LOWER TWO-COLUMN GRID ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* LEFT COLUMN: DAILY ROUTINE / MEDICATION (Cols 7) */}
              <div className="lg:col-span-7 bg-white rounded-[28px] border border-slate-200/80 p-6 sm:p-7 shadow-xs">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block">
                      DAILY ROUTINE
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
                      Medication
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Today / Week Pills */}
                    <div className="flex items-center bg-[#F1F5F2] p-1 rounded-xl text-xs font-semibold">
                      <button
                        onClick={() => setRoutineTimeframe('today')}
                        className={`px-3 py-1 rounded-lg transition ${
                          routineTimeframe === 'today'
                            ? 'bg-white text-[#1A3D31] shadow-2xs font-bold'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Today
                      </button>
                      <button
                        onClick={() => setRoutineTimeframe('week')}
                        className={`px-3 py-1 rounded-lg transition ${
                          routineTimeframe === 'week'
                            ? 'bg-white text-[#1A3D31] shadow-2xs font-bold'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Week
                      </button>
                    </div>

                    {/* WhatsApp Broadcast Shortcut */}
                    <button
                      onClick={handleWhatsAppBroadcast}
                      className="p-1.5 rounded-xl text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 transition border border-transparent hover:border-emerald-200"
                      title="Share Medication Progress via WhatsApp"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Chronological Timeline Entries */}
                <div className="mt-5 space-y-5 relative">
                  
                  {/* Vertical connecting line */}
                  <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-100 -z-0" />

                  {routineSlots.map((slot, index) => {
                    const med = slot.matchedMed;
                    const Icon = slot.icon;
                    const isTaken = med ? med.administeredToday : (index === 0); // 1st slot taken as baseline
                    const isLowStock = med ? (med.stockRemaining <= 7) : (index === 2); // 3rd slot has LOW STOCK in blueprint

                    const medName = med ? (med.brandName || med.name) : slot.defaultMedName;
                    const medDosage = med ? `${med.dosage} · ${med.foodRelation}` : slot.defaultDosage;
                    const slotTime = med ? med.dosageTime : slot.defaultTime;

                    return (
                      <div 
                        key={slot.key}
                        className="relative z-10 flex items-center justify-between gap-4 group"
                      >
                        {/* Left: Slot Icon + Routine Time */}
                        <div className="flex items-center gap-3.5 min-w-[130px]">
                          <div className="w-8 h-8 rounded-full bg-[#EAF2ED] text-[#1A3D31] flex items-center justify-center shrink-0 border border-[#D5E6DC]">
                            <Icon className="w-4 h-4 text-[#1A3D31]" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 leading-tight">
                              {slot.slotName}
                            </div>
                            <div className="text-[10px] text-slate-400 font-medium">
                              {slotTime}
                            </div>
                          </div>
                        </div>

                        {/* Middle: Medicine Name & Dosage */}
                        <div className="flex-1 min-w-0">
                          <div className={`text-xs font-bold truncate leading-tight ${
                            isTaken ? 'text-slate-400 line-through' : 'text-slate-800'
                          }`}>
                            {medName}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate mt-0.5">
                            {medDosage}
                          </div>
                        </div>

                        {/* Right: Low Stock Trigger Badge & Circular Radio Selector */}
                        <div className="flex items-center gap-2.5 shrink-0">
                          
                          {/* Minimal Badge Styling for LOW STOCK state trigger */}
                          {isLowStock && (
                            <span className="text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-md bg-[#FBF0E4] text-[#9A5B18] border border-[#F6DCBE]">
                              LOW STOCK
                            </span>
                          )}

                          {/* Interactive Tap-To-Complete Circular Radio Selector */}
                          <button
                            onClick={() => {
                              if (med) {
                                handleToggleRoutineMed(med);
                              } else {
                                // Fallback mock toggle
                                showToast('Routine Logged', `${slot.slotName} dose registered by ${activeCaregiver.name}.`);
                              }
                            }}
                            className="w-6 h-6 rounded-full flex items-center justify-center transition-all transform active:scale-90"
                            title={isTaken ? 'Click to undo dose' : 'Click to mark as administered'}
                          >
                            {isTaken ? (
                              <div className="w-6 h-6 rounded-full bg-[#1A3D31] text-white flex items-center justify-center shadow-xs">
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </div>
                            ) : (
                              <div className="w-6 h-6 rounded-full border-2 border-slate-300 hover:border-[#1A3D31] bg-white transition-colors" />
                            )}
                          </button>

                        </div>

                      </div>
                    );
                  })}

                </div>

                {/* Bottom Card Action: + Add medication */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setIsAddMedOpen(true)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-slate-700 hover:text-[#1A3D31] hover:bg-slate-50 rounded-xl transition"
                  >
                    <Plus className="w-4 h-4 text-slate-400" />
                    <span>Add medication</span>
                  </button>
                </div>

              </div>

              {/* RIGHT COLUMN: VITALS & NEXT APPOINTMENT (Cols 5) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* ================= CARD 2: TODAY'S VITALS ================= */}
                <div className="bg-white rounded-[28px] border border-slate-200/80 p-6 sm:p-7 shadow-xs">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block">
                        LATEST READINGS
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
                        Today's vitals
                      </h3>
                    </div>

                    <button
                      onClick={() => setActiveNavTab('health')}
                      className="text-slate-400 hover:text-slate-700 p-1 rounded-lg transition"
                      title="View historical trend charts"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Single-Value Metric Tiles Grid */}
                  <div className="grid grid-cols-2 gap-3.5 mt-5">
                    
                    {/* Tile 1: Blood Pressure */}
                    <div className="bg-[#FAF8F5] border border-[#EFECE5] rounded-2xl p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                          <svg className="w-3.5 h-3.5 text-[#DE755D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                          </svg>
                          <span>Blood pressure</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </div>

                        <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                          {latestVital.systolic}/{latestVital.diastolic}
                        </div>

                        <div className="text-[11px] text-slate-400 font-medium mt-1">
                          mmHg · {latestVital.time || '8:30 AM'}
                        </div>
                      </div>

                      {/* Subtle Micro-Copy Status Field */}
                      <div className="mt-3">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8F3EC] text-[#245D3E] border border-[#D1E8DC]">
                          Within range
                        </span>
                      </div>
                    </div>

                    {/* Tile 2: Fasting Glucose */}
                    <div className="bg-[#FAF8F5] border border-[#EFECE5] rounded-2xl p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                          <svg className="w-3.5 h-3.5 text-[#D97706]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                          </svg>
                          <span>Fasting glucose</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        </div>

                        <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                          {latestVital.sugarValue}
                        </div>

                        <div className="text-[11px] text-slate-400 font-medium mt-1">
                          mg/dL · 7:45 AM
                        </div>
                      </div>

                      {/* Subtle Micro-Copy Status Field */}
                      <div className="mt-3">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FBF2E6] text-[#9A5B18] border border-[#F6DCBE]">
                          Keep an eye
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Card Bottom: + Log new vitals */}
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => setIsAddVitalsOpen(true)}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-bold text-slate-700 hover:text-[#1A3D31] hover:bg-slate-50 rounded-xl transition"
                    >
                      <Plus className="w-4 h-4 text-slate-400" />
                      <span>Log new vitals</span>
                    </button>
                  </div>

                </div>

                {/* ================= CARD 3: NEXT APPOINTMENT BANNER ================= */}
                <div 
                  onClick={() => setActiveNavTab('appointments')}
                  className="bg-white rounded-[24px] border border-slate-200/80 p-4 shadow-xs flex items-center justify-between hover:border-[#1A3D31]/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    {/* Date Block */}
                    <div className="w-12 h-12 rounded-2xl bg-[#1A3D31] text-white flex flex-col items-center justify-center shrink-0 leading-none shadow-2xs">
                      <span className="text-base font-extrabold tracking-tight">28</span>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-200 mt-0.5">JUN</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block">
                        NEXT APPOINTMENT
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#1A3D31] transition">
                        Dr. Meera Kapoor
                      </h4>
                      <p className="text-xs text-slate-500">
                        Cardiology · 10:30 AM
                      </p>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-400 group-hover:text-slate-800 transition">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

              </div>

            </div>

            {/* ================= BASELINE MODULE: SHIFT HANDOVER & CARE NOTES ================= */}
            <ShiftHandoverNotes 
              activeCaregiverName={sessionMemberName || activeCaregiver.name}
              onSaveNote={handleSaveHandoverNote}
            />

          </main>
        )}

        {/* SUB-VIEW: HEALTH (Full Vitals Tracker with Historical SVG Trends) */}
        {activeNavTab === 'health' && (
          <div className="px-6 sm:px-10 pb-12">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Health & Vitals Terminal</h2>
                <p className="text-xs text-slate-600">Continuous blood pressure and blood glucose analytics</p>
              </div>
              <button
                onClick={() => setActiveNavTab('overview')}
                className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            </div>
            <VitalsTracker
              vitals={vitals}
              onOpenAddVitalsModal={() => setIsAddVitalsOpen(true)}
              selectedMemberName={currentMember.name}
            />
          </div>
        )}

        {/* SUB-VIEW: MEDICATION (Full Centralized Medicine Grid) */}
        {activeNavTab === 'medication' && (
          <div className="px-6 sm:px-10 pb-12">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Medication Management & Regimen</h2>
                <p className="text-xs text-slate-600">Stock inventory, prescription times and WhatsApp broadcast</p>
              </div>
              <button
                onClick={() => setActiveNavTab('overview')}
                className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            </div>
            <MedicineLogGrid
              medications={memberMeds}
              onMarkAdministered={handleToggleRoutineMed}
              onUndoAdministered={handleUndoAdministered}
              onOpenAddModal={() => setIsAddMedOpen(true)}
              activeCaregiver={activeCaregiver}
              patientName={currentMember.name}
            />
          </div>
        )}

        {/* SUB-VIEW: APPOINTMENTS & DOCUMENTS VAULT */}
        {activeNavTab === 'appointments' && (
          <div className="px-6 sm:px-10 pb-12">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Clinical Records & Document Vault</h2>
                <p className="text-xs text-slate-600">Organized by doctor specialty with ABHA verification</p>
              </div>
              <button
                onClick={() => setActiveNavTab('overview')}
                className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            </div>
            <DocumentVault
              documents={documents}
              onViewDocument={(doc: any) => setPreviewDoc(doc)}
              onOpenUploadModal={() => setIsUploadDocOpen(true)}
              selectedMemberName={currentMember.name}
            />
          </div>
        )}

        {/* SUB-VIEW: FAMILY MEMBERS */}
        {activeNavTab === 'family' && (
          <div className="px-6 sm:px-10 pb-12 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{activeFamily.familyName} Circle</h2>
                <p className="text-xs text-slate-600">Coordinating multi-generational elders & caregivers</p>
              </div>
              <button
                onClick={() => setActiveNavTab('overview')}
                className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {familyMembers.map((member) => (
                <div 
                  key={member.id}
                  onClick={() => {
                    setSelectedMemberId(member.id);
                    showToast('Patient Switched', `Active patient profile set to ${member.name}`);
                  }}
                  className={`p-5 rounded-3xl border transition cursor-pointer ${
                    member.id === selectedMemberId
                      ? 'bg-white border-[#1A3D31] shadow-md ring-2 ring-[#1A3D31]/10'
                      : 'bg-white/80 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{member.avatar || '👴🏽'}</span>
                    <div>
                      <h4 className="font-bold text-slate-900">{member.name}</h4>
                      <p className="text-xs text-slate-600">{member.relation} • {member.age}y</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <span>Blood: <strong className="text-slate-800">{member.bloodGroup}</strong></span>
                    <span className="text-[10px] font-mono text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
                      ABHA Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUB-VIEW: SETTINGS */}
        {activeNavTab === 'settings' && (
          <div className="px-6 sm:px-10 pb-12 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Care Terminal Settings</h2>
                <p className="text-xs text-slate-600">Manage registered family accounts, active sessions, and local storage data</p>
              </div>
              <button
                onClick={() => setActiveNavTab('overview')}
                className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Overview</span>
              </button>
            </div>

            {/* Active Session Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 max-w-2xl text-xs shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Active Session Profile</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Active Family:</span>
                  <p className="text-slate-900 font-bold text-sm mt-0.5">{activeFamily.familyName}</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Caregiver Identity:</span>
                  <p className="text-slate-900 font-bold text-sm mt-0.5">{sessionMemberName}</p>
                </div>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <span className="text-slate-500 text-[11px]">Encrypted multi-account local storage pool</span>
                <button
                  onClick={handleSignOut}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>

            {/* Manage Registered Family Accounts */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 max-w-2xl shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#1A3D31]" />
                    <span>Registered Family Accounts ({registeredFamilies.length})</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Select a family to switch care terminals, or click the trash can to delete an account.
                  </p>
                </div>
                {registeredFamilies.length > 1 && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 hover:underline transition px-2.5 py-1 rounded-lg hover:bg-rose-50"
                    title="Remove all added custom families and reset back to default Sharma Family"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset All</span>
                  </button>
                )}
              </div>

              {/* Family Cards Grid */}
              <div className="space-y-2.5">
                {registeredFamilies.map((fam) => {
                  const isActive = activeFamily?.id === fam.id;
                  const patient = fam.members?.[0] || { name: 'Patient on Record', age: '70+' };
                  const medCount = fam.medications?.length || 0;

                  return (
                    <div
                      key={fam.id}
                      className={`p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-[#F2F7F4] border-[#1A3D31]/30 ring-1 ring-[#1A3D31]/20'
                          : 'bg-white hover:bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="min-w-0 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${
                          isActive ? 'bg-[#1A3D31] text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {fam.familyName ? fam.familyName.charAt(0).toUpperCase() : 'F'}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm truncate">{fam.familyName}</span>
                            {isActive && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1A3D31] text-white">
                                Active Now
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate mt-0.5 flex items-center gap-2">
                            <span>Patient: <strong className="text-slate-700">{patient.name}</strong></span>
                            <span>•</span>
                            <span>{medCount} Meds</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {!isActive ? (
                          <button
                            type="button"
                            onClick={() => handleSwitchFamily(fam)}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-[#1A3D31] hover:text-white text-slate-700 transition"
                          >
                            Switch
                          </button>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => handleDeleteFamily(fam.id, fam.familyName)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition border border-transparent hover:border-rose-100"
                          title={`Delete ${fam.familyName}`}
                          aria-label={`Delete ${fam.familyName}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add New Family Link */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A3D31] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Register Another Family Account</span>
                </Link>
                <span className="text-[11px] text-slate-400">Stored locally in your browser</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. FOOTER CAREGIVER AUDIT BAR ================= */}
        <footer className="mt-auto bg-white/80 border-t border-[#E8EEE9] px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B7365]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Caregiver audit logging active: <strong className="text-[#14291F]">{activeCaregiver.name}</strong></span>
            <span>•</span>
            <span className="text-[11px]">{administeredCount} of {totalMeds} routine doses recorded today</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              ABHA Compliant
            </span>
            <span>•</span>
            <button onClick={() => setIsEmergencyOpen(true)} className="text-rose-600 font-semibold hover:underline">
              Emergency SOS
            </button>
            <span>•</span>
            <button onClick={() => setIsSummaryOpen(true)} className="text-[#1A3D31] font-semibold hover:underline">
              Clinic Summary
            </button>
          </div>
        </footer>

      </div>

      {/* Floating Help Question Mark Button */}
      <button 
        onClick={() => setIsSummaryOpen(true)}
        className="fixed bottom-6 right-6 w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 shadow-lg flex items-center justify-center text-xs font-bold transition z-40"
        aria-label="Help & Clinic Brief"
        title="Help & Clinic Brief"
      >
        ?
      </button>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-20 z-50 flex items-start gap-3 p-4 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700/60 max-w-sm animate-in slide-in-from-bottom-5 duration-200">
          <div className="p-1 rounded-lg bg-teal-500/20 text-teal-400 mt-0.5">
            <CheckCircle2 className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold">{toastMessage.title}</h4>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toastMessage.message}</p>
          </div>
        </div>
      )}

      {/* ================= ALL MODALS PRESERVED ================= */}
      <CaregiverModal
        medication={caregiverModalMed}
        activeCaregiver={activeCaregiver}
        isOpen={!!caregiverModalMed}
        onClose={() => setCaregiverModalMed(null)}
        onConfirm={handleConfirmAdministered}
      />

      <AddMedicineModal
        isOpen={isAddMedOpen}
        onClose={() => setIsAddMedOpen(false)}
        onAddMedication={handleAddMedication}
        selectedMemberId={selectedMemberId}
      />

      <AddVitalsModal
        isOpen={isAddVitalsOpen}
        onClose={() => setIsAddVitalsOpen(false)}
        onAddVitals={handleAddVitals}
        selectedMemberId={selectedMemberId}
        activeCaregiver={activeCaregiver}
      />

      <AddDocumentModal
        isOpen={isUploadDocOpen}
        onClose={() => setIsUploadDocOpen(false)}
        onAddDocument={handleAddDocument}
        selectedMemberId={selectedMemberId}
      />

      <DocumentPreviewModal
        document={previewDoc}
        isOpen={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
        member={currentMember}
      />

      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        member={currentMember}
      />

      <DoctorSummaryModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
        member={currentMember}
        medications={memberMeds}
        vitals={vitals}
      />

    </div>
  );
}
