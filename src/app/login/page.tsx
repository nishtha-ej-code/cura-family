'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Lock, 
  User, 
  ArrowRight, 
  AlertCircle, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  KeyRound,
  Users,
  Sparkles,
  Trash2,
  RotateCcw
} from 'lucide-react';
import { getAllFamilies, authenticateFamilyCredentials, deleteFamily, resetAllFamilies } from '../../utils/familyStorage';

export default function LoginPage() {
  const [familyNameInput, setFamilyNameInput] = useState('');
  const [memberName, setMemberName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [registeredFamilies, setRegisteredFamilies] = useState<any[]>([]);

  // Load existing registered families on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const fams = getAllFamilies();
      setRegisteredFamilies(fams);
      if (fams.length > 0) {
        setFamilyNameInput(fams[0].familyName);
        setMemberName(fams[0].adminMemberName || 'Family Caregiver');
      }
    }
  }, []);

  const handleSelectFamilyPreset = (fam: any) => {
    setFamilyNameInput(fam.familyName);
    setMemberName(fam.adminMemberName || 'Primary Caregiver');
    setErrorMessage('');
  };

  const handleDeleteFamily = (e: React.MouseEvent, famId: string, famName: string) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete ${famName}? All its medications and records will be removed.`)) {
      const updated = deleteFamily(famId);
      setRegisteredFamilies(updated);
      if (familyNameInput.trim().toLowerCase() === famName.trim().toLowerCase()) {
        const next = updated[0];
        setFamilyNameInput(next ? next.familyName : '');
        setMemberName(next ? next.adminMemberName : '');
      }
    }
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all family accounts back to default Sharma Family?')) {
      const reset = resetAllFamilies();
      setRegisteredFamilies(reset);
      setFamilyNameInput(reset[0].familyName);
      setMemberName(reset[0].adminMemberName);
      setPassword('');
      setErrorMessage('');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!familyNameInput.trim()) {
      setErrorMessage('Please enter your Family Name (e.g. "Verma Family" or "Sharma Family").');
      return;
    }

    if (!memberName.trim()) {
      setErrorMessage('Please enter your Member Name to log your caregiver identity.');
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your shared family password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Dynamic authentication query scanning the localStorage storage pool
      const result = authenticateFamilyCredentials(familyNameInput.trim(), password.trim());

      if (result.success && result.family) {
        // Successful dynamic validation
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('curaFamily_currentFamilyId', result.family.id);
          sessionStorage.setItem('curaFamily_activeMember', memberName.trim());
          sessionStorage.setItem('curaFamily_auth', 'true');
          sessionStorage.setItem('curaFamily_loginTime', new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }));

          // Route straight to /dashboard
          window.history.pushState({}, '', '/dashboard');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      } else {
        setIsLoading(false);
        // User requested error message
        setErrorMessage(result.error || 'Incorrect Family Password. Please check with your primary caregiver.');
      }
    }, 350);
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

      {/* Top Header Bar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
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

        <div className="flex items-center gap-3">
          <Link 
            href="/signup"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F1] text-[#1A3D31] text-xs font-bold border border-[#1A3D31]/20 transition shadow-2xs"
          >
            <span>Register New Family</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link 
            href="/"
            className="flex items-center gap-1 text-xs font-semibold text-[#3D5E4E] hover:text-[#1A3D31] transition ml-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Home</span>
          </Link>
        </div>
      </header>

      {/* Main Login Card Container */}
      <main className="w-full max-w-md mx-auto px-6 py-6 flex-1 flex flex-col justify-center">
        
        {/* Card Component */}
        <div className="bg-white rounded-[32px] p-7 sm:p-9 shadow-2xl shadow-[#1A3D31]/10 border border-[#DDECE2] relative z-10 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Top Badge & Title */}
          <div className="text-center pb-5 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F4EC] border border-[#CFE7D9] flex items-center justify-center mx-auto mb-3 text-[#1A3D31] shadow-2xs">
              <KeyRound className="w-6 h-6 text-[#1A3D31]" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F4EC] text-[#1A3D31] text-[10px] font-bold tracking-wider uppercase mb-2">
              <ShieldCheck className="w-3 h-3 text-[#1A3D31]" />
              <span>Multi-Family Auth Gate</span>
            </div>

            <h1 className="text-2xl font-extrabold text-[#14291F] tracking-tight">
              Unlock Care Terminal
            </h1>
            <p className="text-xs text-[#526B5C] mt-1 max-w-xs mx-auto leading-relaxed">
              Dynamically loads your family's custom medication blueprint & vital records.
            </p>
          </div>

          {/* Quick Registered Families Switcher Pills with Delete Actions */}
          {registeredFamilies.length > 0 && (
            <div className="mt-4 pt-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5B7567]">
                  Registered Family Accounts ({registeredFamilies.length}):
                </span>
                {registeredFamilies.length > 1 && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="text-[10px] font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 hover:underline transition"
                    title="Remove all added custom families and reset back to Sharma Family"
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                    <span>Reset All</span>
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {registeredFamilies.map(fam => (
                  <div
                    key={fam.id}
                    onClick={() => handleSelectFamilyPreset(fam)}
                    className={`group text-[11px] pl-2.5 pr-1.5 py-1 rounded-lg border font-semibold transition flex items-center gap-1.5 cursor-pointer select-none ${
                      familyNameInput === fam.familyName
                        ? 'bg-[#1A3D31] text-white border-[#1A3D31]'
                        : 'bg-[#F2F7F4] hover:bg-[#E3EFE8] text-[#1A3D31] border-[#CFE0D6]'
                    }`}
                  >
                    <Users className="w-3 h-3 shrink-0" />
                    <span className="truncate max-w-[130px]">{fam.familyName}</span>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteFamily(e, fam.id, fam.familyName)}
                      className={`p-0.5 rounded hover:bg-rose-500 hover:text-white transition ${
                        familyNameInput === fam.familyName ? 'text-white/60 hover:text-white' : 'text-slate-400 hover:text-rose-600'
                      }`}
                      title={`Delete ${fam.familyName}`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clean Red Error Alert Banner */}
          {errorMessage && (
            <div className="mt-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium leading-relaxed">
                {errorMessage}
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            
            {/* Input 1: Family Name Account */}
            <div>
              <label className="block text-xs font-bold text-[#1F3D2F] mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#1A3D31]" />
                  Family Name / Account *
                </span>
                <span className="text-[10px] font-normal text-[#5A7365]">Matches storage pool</span>
              </label>

              <input
                type="text"
                required
                value={familyNameInput}
                onChange={(e) => setFamilyNameInput(e.target.value)}
                placeholder="e.g. Verma Family or Sharma Family"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31] transition"
              />
            </div>

            {/* Input 2: Member Name (Identity Log) */}
            <div>
              <label className="block text-xs font-bold text-[#1F3D2F] mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#1A3D31]" />
                  Your Caregiver Name / Identity *
                </span>
                <span className="text-[10px] font-normal text-[#5A7365]">Logs audit trail</span>
              </label>

              <input
                type="text"
                required
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="e.g. Ananya Verma (Daughter) or Priya"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31] transition"
              />
            </div>

            {/* Input 3: Shared Family Password (Masked) */}
            <div>
              <label className="block text-xs font-bold text-[#1F3D2F] mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#1A3D31]" />
                  Family Password *
                </span>
                <span className="text-[10px] font-mono text-[#5A7365]">Custom chosen</span>
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your family password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#CFE0D6] text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A3D31]/20 focus:border-[#1A3D31] transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-[#1A3D31]" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Password hint based on selection */}
              {familyNameInput.toLowerCase().includes('sharma') && (
                <div className="mt-1.5 p-2 rounded-lg bg-[#EBF5EE] border border-[#D5EBDD] text-[10px] text-[#245D3F] flex items-center justify-between">
                  <span>Sharma Family Passkey:</span>
                  <button
                    type="button"
                    onClick={() => setPassword('SharmaCare2026')}
                    className="font-mono font-bold underline hover:text-[#163E2B]"
                  >
                    SharmaCare2026 (Autofill)
                  </button>
                </div>
              )}
            </div>

            {/* Submit Action Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full group flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1A3D31] hover:bg-[#122D24] text-white text-xs font-extrabold shadow-lg shadow-[#1A3D31]/20 hover:shadow-xl hover:shadow-[#1A3D31]/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-70"
              >
                {isLoading ? (
                  <span>Scanning Family Vault...</span>
                ) : (
                  <>
                    <span>Unlock Care Terminal</span>
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>

          </form>

          {/* New Family Link */}
          <div className="mt-5 pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-[#526B5C]">
              Need an account for your own family?{' '}
              <Link href="/signup" className="text-[#1A3D31] font-bold underline hover:text-emerald-700">
                Start Family Onboarding →
              </Link>
            </p>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-4 text-center text-xs text-[#526B5C]">
        CuraFamily India • Multi-Family Dynamic Coordination Infrastructure
      </footer>

    </div>
  );
}
