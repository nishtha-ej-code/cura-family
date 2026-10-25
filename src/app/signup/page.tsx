'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Users, 
  User, 
  Pill, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Lock, 
  AlertCircle,
  Clock,
  Sparkles,
  Calendar
} from 'lucide-react';
import { registerNewFamily } from '../../utils/familyStorage';
import { triggerCelebration } from '../../utils/helpers';

interface MedItem {
  id: string;
  name: string;
  brandName: string;
  scheduledTime: string;
  context: string;
  timingCategory: string;
  stockRemaining: number;
}

export default function SignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Step 1: Family Creation State
  const [familyName, setFamilyName] = useState('');
  const [adminMemberName, setAdminMemberName] = useState('');
  const [familyPassword, setFamilyPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Step 2: Patient Profile State
  const [patientName, setPatientName] = useState('');
  const [patientRelation, setPatientRelation] = useState('Dadaji (Grandfather)');
  const [patientAge, setPatientAge] = useState('76');
  const [patientGender, setPatientGender] = useState('Male');
  const [patientBloodGroup, setPatientBloodGroup] = useState('O+');
  const [patientAllergies, setPatientAllergies] = useState('');

  // Step 3: Dynamic Medication Blueprint State
  const [medicationsList, setMedicationsList] = useState<MedItem[]>([
    {
      id: 'med-initial-1',
      name: 'Amlodipine 5mg',
      brandName: 'Amlip-5',
      scheduledTime: '08:00 AM',
      context: 'After Breakfast',
      timingCategory: 'Morning',
      stockRemaining: 30
    },
    {
      id: 'med-initial-2',
      name: 'Metformin 500mg',
      brandName: 'Glycomet 500',
      scheduledTime: '01:30 PM',
      context: 'Post-Lunch',
      timingCategory: 'Afternoon',
      stockRemaining: 30
    }
  ]);

  // Add another medicine row to arbitrary array
  const handleAddMedicineRow = () => {
    const newId = `med-initial-${Date.now()}`;
    setMedicationsList(prev => [
      ...prev,
      {
        id: newId,
        name: '',
        brandName: '',
        scheduledTime: '08:00 PM',
        context: 'After Dinner',
        timingCategory: 'Evening',
        stockRemaining: 30
      }
    ]);
  };

  const handleRemoveMedicineRow = (id: string) => {
    if (medicationsList.length <= 1) return;
    setMedicationsList(prev => prev.filter(m => m.id !== id));
  };

  const handleUpdateMedicine = (id: string, field: keyof MedItem, value: any) => {
    setMedicationsList(prev => prev.map(m => {
      if (m.id === id) {
        return { ...m, [field]: value };
      }
      return m;
    }));
  };

  // Step navigation validations
  const validateStep1 = () => {
    setErrorMessage('');
    if (!familyName.trim()) {
      setErrorMessage('Please enter a Family Name (e.g. "Verma Family").');
      return false;
    }
    if (!adminMemberName.trim()) {
      setErrorMessage('Please enter your name/role (e.g. "Ananya Verma (Daughter)").');
      return false;
    }
    if (!familyPassword || familyPassword.length < 4) {
      setErrorMessage('Shared Family Password must be at least 4 characters.');
      return false;
    }
    if (familyPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify.');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    setErrorMessage('');
    if (!patientName.trim()) {
      setErrorMessage("Please enter the patient's full name.");
      return false;
    }
    if (!patientAge || isNaN(Number(patientAge))) {
      setErrorMessage("Please enter a valid age.");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (validateStep1()) setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
    }
  };

  const handleBack = () => {
    setErrorMessage('');
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleCompleteSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Ensure at least one medicine has a name
    const validMeds = medicationsList.filter(m => m.name.trim() || m.brandName.trim());
    if (validMeds.length === 0) {
      setErrorMessage('Please provide at least one medication in the blueprint.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Register family into persistence layer
      const createdFamily = registerNewFamily({
        familyName: familyName.trim(),
        password: familyPassword.trim(),
        adminMemberName: adminMemberName.trim(),
        patientName: patientName.trim(),
        patientRelation: patientRelation.trim(),
        patientAge: Number(patientAge),
        patientGender: patientGender,
        patientBloodGroup: patientBloodGroup,
        patientAllergies: patientAllergies.trim(),
        medicationsList: validMeds
      });

      // Launch celebration confetti
      triggerCelebration();

      // Navigate to /dashboard with newly registered family payload
      setTimeout(() => {
        window.history.pushState({}, '', '/dashboard');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }, 300);

    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(err.message || 'Failed to create family account. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#1A3D31] flex flex-col justify-between relative overflow-hidden selection:bg-[#D5EBDD] selection:text-[#1A3D31]">
      
      {/* Decorative Mint Circle Glow */}
      <div 
        className="absolute top-[-80px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#DBEFE4]/70 -z-10 pointer-events-none"
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-[-100px] left-[-80px] w-[400px] h-[400px] rounded-full bg-[#E5F3EB]/60 -z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-[#1A3D31] flex items-center justify-center text-white shadow-sm shadow-[#1A3D31]/20 group-hover:bg-[#122D24] transition">
            <svg 
              className="w-5 h-5 text-white" 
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
          <span className="font-extrabold text-xl tracking-tight text-[#16291F]">
            CuraFamily
          </span>
        </Link>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="text-[#526B5C] hidden sm:inline">Already registered?</span>
          <Link 
            href="/login"
            className="px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F1] text-[#1A3D31] border border-[#1A3D31]/20 transition shadow-2xs"
          >
            Sign In
          </Link>
        </div>
      </header>

      {/* Main Wizard Form Container */}
      <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-4 flex-1 flex flex-col justify-center">
        
        {/* Wizard Progress Stepper */}
        <div className="mb-6 flex items-center justify-between max-w-xl mx-auto w-full px-4">
          
          {/* Step 1 */}
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
              currentStep === 1 
                ? 'bg-[#1A3D31] text-white shadow-md shadow-[#1A3D31]/20' 
                : currentStep > 1 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-white text-slate-400 border border-slate-200'
            }`}>
              {currentStep > 1 ? <Check className="w-4 h-4" /> : '1'}
            </div>
            <span className={`text-xs font-semibold hidden sm:inline ${
              currentStep === 1 ? 'text-[#1A3D31]' : 'text-slate-500'
            }`}>
              Family Creation
            </span>
          </div>

          <div className={`flex-1 h-0.5 mx-3 transition-colors ${currentStep > 1 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

          {/* Step 2 */}
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
              currentStep === 2 
                ? 'bg-[#1A3D31] text-white shadow-md shadow-[#1A3D31]/20' 
                : currentStep > 2 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-white text-slate-400 border border-slate-200'
            }`}>
              {currentStep > 2 ? <Check className="w-4 h-4" /> : '2'}
            </div>
            <span className={`text-xs font-semibold hidden sm:inline ${
              currentStep === 2 ? 'text-[#1A3D31]' : 'text-slate-500'
            }`}>
              Patient Profile
            </span>
          </div>

          <div className={`flex-1 h-0.5 mx-3 transition-colors ${currentStep > 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

          {/* Step 3 */}
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
              currentStep === 3 
                ? 'bg-[#1A3D31] text-white shadow-md shadow-[#1A3D31]/20' 
                : 'bg-white text-slate-400 border border-slate-200'
            }`}>
              3
            </div>
            <span className={`text-xs font-semibold hidden sm:inline ${
              currentStep === 3 ? 'text-[#1A3D31]' : 'text-slate-500'
            }`}>
              Medicine Blueprint
            </span>
          </div>

        </div>

        {/* Wizard Card Body */}
        <div className="bg-white rounded-[32px] p-6 sm:p-9 shadow-2xl shadow-[#1A3D31]/10 border border-[#DDECE2] relative z-10 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{errorMessage}</div>
            </div>
          )}

          {/* ================= STEP 1: FAMILY CREATION ================= */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="pb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F4EC] text-[#1A3D31] text-[10px] font-bold tracking-wider uppercase mb-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Step 1 of 3</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#14291F] tracking-tight">
                  Create Your Family Account
                </h2>
                <p className="text-xs text-[#526B5C] mt-1">
                  Establish a secure family circle with a shared password for all caregivers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Family Name (e.g. "Verma Family") *
                  </label>
                  <input
                    type="text"
                    required
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    placeholder="e.g. Verma Family"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Used by all relatives to identify the shared portal.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Your Name & Role (Primary Admin) *
                  </label>
                  <input
                    type="text"
                    required
                    value={adminMemberName}
                    onChange={(e) => setAdminMemberName(e.target.value)}
                    placeholder="e.g. Ananya Verma (Daughter)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Your identity logged when marking administrations.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Shared Family Password *
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={familyPassword}
                    onChange={(e) => setFamilyPassword(e.target.value)}
                    placeholder="Create a shared family passkey"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Give this password to siblings, nurses & spouses.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Confirm Shared Password *
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="showPass"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="rounded text-[#1A3D31] focus:ring-[#1A3D31]"
                />
                <label htmlFor="showPass" className="text-xs text-slate-600 cursor-pointer">
                  Show password characters
                </label>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3D31] hover:bg-[#122D24] text-white text-xs font-bold shadow-lg shadow-[#1A3D31]/20 transition"
                >
                  <span>Continue to Patient Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 2: ELDERLY PATIENT PROFILE ================= */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="pb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F4EC] text-[#1A3D31] text-[10px] font-bold tracking-wider uppercase mb-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Step 2 of 3</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#14291F] tracking-tight">
                  Elderly Patient Profile
                </h2>
                <p className="text-xs text-[#526B5C] mt-1">
                  Enter health baseline details for the elder whose care you are coordinating.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Om Prakash Verma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Family Relationship
                  </label>
                  <select
                    value={patientRelation}
                    onChange={(e) => setPatientRelation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  >
                    <option value="Dadaji (Grandfather)">Dadaji (Grandfather)</option>
                    <option value="Dadi (Grandmother)">Dadi (Grandmother)</option>
                    <option value="Father">Father (Papa)</option>
                    <option value="Mother">Mother (Maa)</option>
                    <option value="Nanaji">Nanaji</option>
                    <option value="Naniji">Naniji</option>
                    <option value="Elder Relative">Elder Relative</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Age *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Gender
                  </label>
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                    Blood Group
                  </label>
                  <select
                    value={patientBloodGroup}
                    onChange={(e) => setPatientBloodGroup(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F3D2F] mb-1">
                  Known Drug Allergies (Critical for Safety)
                </label>
                <input
                  type="text"
                  value={patientAllergies}
                  onChange={(e) => setPatientAllergies(e.target.value)}
                  placeholder="e.g. Penicillin, Sulfa drugs, Aspirin (or leave blank for None)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                />
                <p className="text-[10px] text-slate-500 mt-1">Highlighted prominently in the SOS Emergency Sheet and clinic briefs.</p>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3D31] hover:bg-[#122D24] text-white text-xs font-bold shadow-lg shadow-[#1A3D31]/20 transition"
                >
                  <span>Build Medicine Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 3: MEDICATION BLUEPRINT ================= */}
          {currentStep === 3 && (
            <form onSubmit={handleCompleteSignUp} className="space-y-5 animate-in fade-in duration-200">
              <div className="pb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F4EC] text-[#1A3D31] text-[10px] font-bold tracking-wider uppercase mb-1.5">
                  <Pill className="w-3.5 h-3.5" />
                  <span>Step 3 of 3</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#14291F] tracking-tight">
                      Medication Blueprint
                    </h2>
                    <p className="text-xs text-[#526B5C] mt-1">
                      Configure initial prescriptions for {patientName}. You can add more anytime later.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddMedicineRow}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold border border-teal-200/70 transition shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5 text-teal-600" />
                    <span>Add Another Medicine</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Arbitrary Array of Medicine Cards */}
              <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                {medicationsList.map((med, index) => (
                  <div 
                    key={med.id}
                    className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#CFE0D6] relative hover:border-[#1A3D31]/40 transition space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#1A3D31] flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-[#1A3D31] text-white flex items-center justify-center text-[10px] font-bold">
                          {index + 1}
                        </span>
                        <span>Medication #{index + 1}</span>
                      </span>

                      {medicationsList.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMedicineRow(med.id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Remove medicine"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Medicine / Brand Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={med.name}
                          onChange={(e) => {
                            handleUpdateMedicine(med.id, 'name', e.target.value);
                            handleUpdateMedicine(med.id, 'brandName', e.target.value);
                          }}
                          placeholder="e.g. Amlodipine 5mg, Telma 40"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Scheduled Time (e.g. 09:00 AM) *
                        </label>
                        <input
                          type="text"
                          required
                          value={med.scheduledTime}
                          onChange={(e) => handleUpdateMedicine(med.id, 'scheduledTime', e.target.value)}
                          placeholder="e.g. 09:00 AM"
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Context / Meal Relation
                        </label>
                        <select
                          value={med.context}
                          onChange={(e) => handleUpdateMedicine(med.id, 'context', e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                        >
                          <option value="Empty Stomach">Empty Stomach</option>
                          <option value="Before Breakfast">Before Breakfast</option>
                          <option value="After Breakfast">After Breakfast</option>
                          <option value="Post-Lunch">Post-Lunch</option>
                          <option value="Evening Snack">Evening Snack</option>
                          <option value="After Dinner">After Dinner</option>
                          <option value="Bedtime">Bedtime</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Routine Segment
                        </label>
                        <select
                          value={med.timingCategory}
                          onChange={(e) => handleUpdateMedicine(med.id, 'timingCategory', e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                        >
                          <option value="Morning">Morning</option>
                          <option value="Afternoon">Afternoon</option>
                          <option value="Evening">Evening</option>
                          <option value="Night">Night / Bedtime</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Current Stock (Tablets)
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={med.stockRemaining}
                          onChange={(e) => handleUpdateMedicine(med.id, 'stockRemaining', e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Another Medicine Button */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleAddMedicineRow}
                  className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#1A3D31]/40 text-[#1A3D31] hover:bg-[#EBF5EE] text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Add Another Medicine to Schedule</span>
                </button>
              </div>

              {/* Family Summary Confirmation Pill */}
              <div className="p-3.5 rounded-2xl bg-[#E8F4EC] border border-[#CFE7D9] text-xs text-[#1A3D31]">
                <div className="flex items-center gap-2 font-bold mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#1A3D31]" />
                  <span>Ready to deploy {familyName} care hub</span>
                </div>
                <p className="text-[11px] text-[#456353]">
                  Patient: <strong>{patientName}</strong> ({patientAge}y, {patientBloodGroup}) • {medicationsList.length} medications configured • Admin: {adminMemberName}
                </p>
              </div>

              {/* Form Actions */}
              <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-7 py-3 rounded-full bg-[#1A3D31] hover:bg-[#122D24] text-white text-xs font-bold shadow-xl shadow-[#1A3D31]/25 transition hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span>Deploying Family Workspace...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-emerald-300" />
                      <span>Complete Setup & Launch Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto px-6 py-4 text-center text-xs text-[#526B5C]">
        CuraFamily India • Multi-Family Dynamic Coordination Infrastructure
      </footer>

    </div>
  );
}
