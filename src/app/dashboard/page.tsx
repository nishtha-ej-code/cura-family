'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import FamilyMemberBar from '../../components/FamilyMemberBar';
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

import { 
  getActiveFamily, 
  updateActiveFamilyData, 
  getAllFamilies 
} from '../../utils/familyStorage';
import { triggerCelebration } from '../../utils/helpers';
import { 
  Pill, 
  Activity, 
  FolderArchive, 
  LayoutDashboard, 
  CheckCircle2, 
  ArrowLeft,
  Moon,
  Sun,
  LogOut,
  Users,
  Sparkles,
  ShieldAlert
} from 'lucide-react';

export default function DashboardPage() {
  // Theme state: dark mode support
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Active Family Payload
  const [activeFamily, setActiveFamily] = useState(() => getActiveFamily());
  const [sessionMemberName, setSessionMemberName] = useState('Primary Caregiver');

  // Dynamic state bound to the active family
  const [familyMembers, setFamilyMembers] = useState<any[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [medications, setMedications] = useState<any[]>([]);
  const [vitals, setVitals] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);

  // Active caregiver object for logging actions
  const [activeCaregiver, setActiveCaregiver] = useState({
    id: 'session-user',
    name: 'Primary Caregiver',
    role: 'Authenticated Family Caregiver',
    badge: 'Active'
  });

  const [activeNavTab, setActiveNavTab] = useState('all'); // 'all', 'meds', 'vitals', 'docs'
  const [toastMessage, setToastMessage] = useState<{ title: string; message: string } | null>(null);

  // Modals
  const [caregiverModalMed, setCaregiverModalMed] = useState<any>(null);
  const [isAddMedOpen, setIsAddMedOpen] = useState(false);
  const [isAddVitalsOpen, setIsAddVitalsOpen] = useState(false);
  const [isUploadDocOpen, setIsUploadDocOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<any>(null);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  // Notifications feed
  const [notifications, setNotifications] = useState<any[]>([]);

  // Synchronize on mount & when family loads
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const fam = getActiveFamily();
      setActiveFamily(fam);

      const storedMember = sessionStorage.getItem('curaFamily_activeMember') || fam.adminMemberName;
      setSessionMemberName(storedMember);

      setActiveCaregiver({
        id: 'session-user',
        name: storedMember,
        role: 'Authenticated Family Caregiver',
        badge: 'Logged In'
      });

      // Bind dynamic members
      const members = fam.members && fam.members.length > 0 ? fam.members : [];
      setFamilyMembers(members);
      setSelectedMemberId(fam.primaryMemberId || (members[0] ? members[0].id : ''));

      // Bind dynamic custom medications & vitals
      setMedications(fam.medications || []);
      setVitals(fam.vitals || []);
      setDocuments(fam.documents || []);

      // Build starter notification
      setNotifications([
        {
          time: 'Active Session',
          caregiver: storedMember,
          message: `Workspace connected for ${fam.familyName}`
        }
      ]);
    }
  }, []);

  // Helper: Persist state changes back to family account in localStorage
  const persistFamilyChanges = (updatedMeds?: any[], updatedVitals?: any[], updatedDocs?: any[]) => {
    if (!activeFamily || !activeFamily.id) return;
    updateActiveFamilyData(activeFamily.id, (fam: any) => ({
      ...fam,
      medications: updatedMeds !== undefined ? updatedMeds : fam.medications,
      vitals: updatedVitals !== undefined ? updatedVitals : fam.vitals,
      documents: updatedDocs !== undefined ? updatedDocs : fam.documents
    }));
  };

  // Helper: Show floating toast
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

  // Current selected member object
  const currentMember = familyMembers.find(m => m.id === selectedMemberId) || familyMembers[0] || {
    id: 'default',
    name: `${activeFamily.familyName} Elder`,
    relation: 'Elder',
    age: 75,
    gender: 'Male',
    bloodGroup: 'B+',
    abhaId: '91-0000-0000-0000',
    emergencyContact: activeCaregiver.name,
    allergies: ['None'],
    conditions: ['Routine Care'],
    primaryDoctor: 'Consultant Physician',
    avatar: '👴🏽',
    themeColor: 'teal'
  };

  // Medication Handlers
  const handleOpenMarkAdministered = (med: any) => {
    setCaregiverModalMed(med);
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
      'Pill Administered ✓',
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

  // Vitals Handlers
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

  // Document Handlers
  const handleAddDocument = (newDoc: any) => {
    const updated = [newDoc, ...documents];
    setDocuments(updated);
    persistFamilyChanges(undefined, undefined, updated);
    showToast('Document Saved', `${newDoc.title} added under ${newDoc.specialty}.`);
  };

  // Filter datasets by current member
  const memberMeds = medications.filter(m => m.memberId === selectedMemberId || !m.memberId);
  const memberVitals = vitals.filter(v => v.memberId === selectedMemberId || !v.memberId);
  const memberDocs = documents.filter(d => d.memberId === selectedMemberId || !d.memberId);

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
      isDarkMode ? 'bg-[#0B1120] text-slate-100' : 'bg-[#F4F9F6] text-slate-800'
    }`}>
      
      {/* Top Security & Breadcrumb Bar */}
      <div className={`px-4 sm:px-8 py-2.5 border-b text-xs flex items-center justify-between ${
        isDarkMode ? 'bg-[#111827] border-slate-800 text-slate-300' : 'bg-[#EBF5EE] border-[#CFE7D9] text-[#1A3D31]'
      }`}>
        <div className="flex items-center gap-2">
          <Link 
            href="/"
            className="font-bold flex items-center gap-1.5 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="font-semibold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-teal-700" />
            <strong className="text-[#1A3D31] font-extrabold">{activeFamily.familyName}</strong> Care Terminal
          </span>
        </div>

        {/* Right Session Status & Theme Toggle */}
        <div className="flex items-center gap-3">
          
          {/* Authenticated Identity Pill */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 border border-[#CFE0D6] text-[11px] font-semibold text-[#1A3D31] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[#567364]">Logged in:</span>
            <strong className="text-[#1A3D31]">{sessionMemberName}</strong>
          </div>

          {/* Sign Out Button */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 text-[11px] font-semibold transition"
            title="Lock workspace or switch family"
          >
            <LogOut className="w-3 h-3 text-rose-600" />
            <span className="hidden sm:inline">Switch / Sign Out</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
            title="Toggle Dark / Light Theme"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            <span>{isDarkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>

      {/* Top Navbar */}
      <Header
        selectedMemberId={selectedMemberId}
        onSelectMember={setSelectedMemberId}
        activeCaregiver={activeCaregiver}
        onSelectCaregiver={setActiveCaregiver}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenSummary={() => setIsSummaryOpen(true)}
        notifications={notifications}
      />

      {/* Main Multi-Panel Dashboard Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Dynamic Family Member Health Card */}
        <FamilyMemberBar
          member={currentMember}
          medications={memberMeds}
          vitals={memberVitals}
        />

        {/* View Switcher Bar */}
        <div className="flex items-center justify-between border-b border-slate-200/80 mb-6 pb-2 overflow-x-auto">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveNavTab('all')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeNavTab === 'all'
                  ? 'bg-[#1A3D31] text-white shadow-sm shadow-[#1A3D31]/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Full Family Hub</span>
            </button>

            <button
              onClick={() => setActiveNavTab('meds')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeNavTab === 'meds'
                  ? 'bg-[#1A3D31] text-white shadow-sm shadow-[#1A3D31]/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Pill className="w-3.5 h-3.5" />
              <span>Medicine Log Grid ({memberMeds.length})</span>
            </button>

            <button
              onClick={() => setActiveNavTab('vitals')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeNavTab === 'vitals'
                  ? 'bg-[#1A3D31] text-white shadow-sm shadow-[#1A3D31]/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Vitals Tracker ({memberVitals.length})</span>
            </button>

            <button
              onClick={() => setActiveNavTab('docs')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeNavTab === 'docs'
                  ? 'bg-[#1A3D31] text-white shadow-sm shadow-[#1A3D31]/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <FolderArchive className="w-3.5 h-3.5" />
              <span>Document Vault ({memberDocs.length})</span>
            </button>
          </div>

          {/* DYNAMIC CAREGIVER ACTIVE BANNER BOUND TO USER SESSION */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-700 font-medium bg-white px-3.5 py-1.5 rounded-xl border border-[#CFE0D6] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[#536E60]">Caregiver Active:</span>
            <strong className="text-[#1A3D31] font-bold">{sessionMemberName}</strong>
          </div>
        </div>

        {/* Feature 1: Real-time Daily Medication Checklist */}
        {(activeNavTab === 'all' || activeNavTab === 'meds') && (
          <DailyChecklist
            medications={memberMeds}
            onMarkAdministered={handleOpenMarkAdministered}
            onUndoAdministered={handleUndoAdministered}
            onOpenAddModal={() => setIsAddMedOpen(true)}
          />
        )}

        {/* Feature 1 Continued: Centralized Medicine Log Grid with WhatsApp Broadcast */}
        {(activeNavTab === 'all' || activeNavTab === 'meds') && (
          <MedicineLogGrid
            medications={memberMeds}
            onMarkAdministered={handleOpenMarkAdministered}
            onUndoAdministered={handleUndoAdministered}
            onOpenAddModal={() => setIsAddMedOpen(true)}
            activeCaregiver={activeCaregiver}
            patientName={currentMember.name}
          />
        )}

        {/* Feature 2: Daily Vitals Tracker */}
        {(activeNavTab === 'all' || activeNavTab === 'vitals') && (
          <VitalsTracker
            vitals={memberVitals}
            onOpenAddVitalsModal={() => setIsAddVitalsOpen(true)}
            selectedMemberName={currentMember.name}
          />
        )}

        {/* Feature 3: Shared Medical Document Vault */}
        {(activeNavTab === 'all' || activeNavTab === 'docs') && (
          <DocumentVault
            documents={memberDocs}
            onViewDocument={(doc: any) => setPreviewDoc(doc)}
            onOpenUploadModal={() => setIsUploadDocOpen(true)}
            selectedMemberName={currentMember.name}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white border-t border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#1A3D31]">CuraFamily India</span>
            <span>•</span>
            <span>{activeFamily.familyName} Coordination Hub</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              ABHA & NDHM Integrated
            </span>
            <span>•</span>
            <button onClick={() => setIsEmergencyOpen(true)} className="hover:text-rose-600 font-medium transition">
              Emergency SOS
            </button>
            <span>•</span>
            <button onClick={() => setIsSummaryOpen(true)} className="hover:text-[#1A3D31] font-medium transition">
              Clinic Brief
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-start gap-3 p-4 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700/60 max-w-sm animate-in slide-in-from-bottom-5 duration-200">
          <div className="p-1 rounded-lg bg-teal-500/20 text-teal-400 mt-0.5">
            <CheckCircle2 className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold">{toastMessage.title}</h4>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toastMessage.message}</p>
          </div>
        </div>
      )}

      {/* Modals */}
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
        vitals={memberVitals}
      />

    </div>
  );
}
