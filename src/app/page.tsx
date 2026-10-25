import React from 'react';
import Link from 'next/link';
import { 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  Check, 
  Star, 
  HelpCircle,
  Menu,
  Lock
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#1A3D31] relative overflow-hidden flex flex-col justify-between selection:bg-[#D5EBDD] selection:text-[#1A3D31]">
      
      {/* Decorative Mint Circle Glow on Right */}
      <div 
        className="absolute top-[-40px] right-[-100px] sm:right-[-60px] md:right-[-20px] lg:right-[4%] w-[420px] sm:w-[540px] md:w-[600px] lg:w-[660px] h-[420px] sm:h-[540px] md:h-[600px] lg:h-[660px] rounded-full bg-[#DBEFE4]/80 -z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating subtle sage decorative dots */}
      <div className="absolute top-[48%] right-[44%] w-2.5 h-2.5 rounded-full bg-[#A0CEB5] hidden lg:block -z-10" />
      <div className="absolute top-[22%] right-[4%] w-3.5 h-3.5 rounded-full bg-[#C2E3D0]/60 hidden lg:block -z-10" />

      {/* Top Navigation */}
      <header className="w-full max-w-7xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-[#1A3D31] flex items-center justify-center text-white shadow-sm shadow-[#1A3D31]/20 group-hover:bg-[#122D24] transition-all duration-200">
            {/* Line-art Heart matching screenshot */}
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

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm font-medium text-[#46594D]">
          <a href="#how-it-works" className="hover:text-[#1A3D31] transition-colors">
            How it works
          </a>
          <a href="#our-care" className="hover:text-[#1A3D31] transition-colors">
            Our care
          </a>
          <a href="#for-families" className="hover:text-[#1A3D31] transition-colors">
            For families
          </a>
          <a href="#about-us" className="hover:text-[#1A3D31] transition-colors">
            About us
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center gap-3">
          <Link 
            href="/login" 
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-[#EDF6F1] text-[#1A3D31] text-xs sm:text-sm font-semibold border border-[#1A3D31]/25 shadow-2xs hover:border-[#1A3D31]/50 transition-all duration-200"
          >
            <Lock className="w-3.5 h-3.5 text-[#1A3D31]" />
            <span>Family Sign In</span>
          </Link>

          {/* Mobile menu button */}
          <Link href="/login" className="md:hidden p-2 rounded-xl text-[#1A3D31] hover:bg-[#EBF5EE] transition">
            <Lock className="w-5 h-5" />
          </Link>
        </div>

      </header>

      {/* Main Hero Content */}
      <main className="w-full max-w-7xl mx-auto px-6 sm:px-10 py-6 sm:py-10 lg:py-14 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 z-10">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3EB] border border-[#CFE7D9] text-[#1A3D31] text-[11px] font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#1A3D31] inline-block" />
              <span>Compassionate care, connected</span>
            </div>

            {/* Headline matching user's exact updated copy */}
            <h1 className="text-5xl sm:text-6xl lg:text-[66px] font-extrabold text-[#15271E] tracking-tight leading-[1.08]">
              Care coordination that feels <br className="hidden sm:block" />
              like <span className="text-[#1A3D31] italic font-serif font-normal">family.</span>
            </h1>

            {/* Subtitle matching user's exact updated copy */}
            <p className="text-base sm:text-lg text-[#526B5C] font-normal leading-relaxed max-w-lg">
              The shared medical dashboard for families... no agency required.
            </p>

            {/* CTA Buttons & Social Proof */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
              
              {/* CRUCIAL ROUTING CHANGE: Route primary button "Login to Care Terminal →" to /login */}
              <Link 
                href="/login"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1A3D31] hover:bg-[#122D24] text-white font-bold text-sm shadow-xl shadow-[#1A3D31]/25 hover:shadow-2xl hover:shadow-[#1A3D31]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>Login to Care Terminal</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Secondary Sign Up Button routing to /signup onboarding wizard */}
              <Link 
                href="/signup"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-[#EDF6F1] text-[#1A3D31] font-bold text-sm border border-slate-200/90 shadow-2xs hover:border-[#1A3D31]/30 transition-all duration-200"
              >
                Sign up
              </Link>

              {/* Trust Badge */}
              <div className="flex items-center gap-2 ml-1 text-xs sm:text-sm font-medium text-[#46594E]">
                <div className="p-1 rounded-full text-[#1A3D31]">
                  <ShieldCheck className="w-4 h-4 text-[#1A3D31]" />
                </div>
                <span>Trusted by 2,000+ families</span>
              </div>

            </div>

          </div>

          {/* Right Hero Column (Tablet Illustration & Floating Cards) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[430px] sm:max-w-[470px]">
              
              {/* Central Tablet Card */}
              <div className="bg-white rounded-[32px] p-5 sm:p-6 shadow-2xl shadow-[#1A3D31]/10 border border-white/80 relative">
                
                {/* Tablet Header Bar */}
                <div className="flex items-center justify-between pb-4 text-xs">
                  <span className="font-bold text-[#35483D]">Today's care</span>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#697C70] font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#1A3D31]" />
                    <span>All is we...</span>
                  </div>
                </div>

                {/* Tablet Illustration Area */}
                <div className="relative h-[250px] sm:h-[280px] rounded-2xl bg-gradient-to-b from-[#EFF7F2] to-[#E2EFE7] overflow-hidden flex items-end justify-center">
                  
                  {/* Warm Sun in background */}
                  <div className="absolute top-5 right-7 w-28 h-28 rounded-full bg-[#F7E1B5] -z-0" />

                  {/* SVG Flat Vector Illustration of Elder & Caregiver */}
                  <svg 
                    viewBox="0 0 360 260" 
                    className="w-full h-full object-cover select-none relative z-10"
                  >
                    {/* Caregiver Arm wrapping around */}
                    <path 
                      d="M210 160 C 190 145, 160 150, 140 180" 
                      fill="none" 
                      stroke="#C68666" 
                      strokeWidth="24" 
                      strokeLinecap="round" 
                    />

                    {/* Elder Body (Sage Green Cardigan) */}
                    <ellipse cx="140" cy="240" rx="65" ry="80" fill="#679D84" />
                    
                    {/* Elder Head */}
                    <circle cx="140" cy="115" r="32" fill="#F4D9C7" />
                    {/* Elder Hair (Silver Bun) */}
                    <circle cx="140" cy="80" r="14" fill="#D3D9D5" />
                    <path d="M112 110 C 112 80, 168 80, 168 110" fill="#D3D9D5" />
                    {/* Elder Smiling Face */}
                    <path d="M129 114 Q 134 110 139 114" stroke="#48382F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M143 114 Q 148 110 153 114" stroke="#48382F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M135 125 Q 141 131 147 125" stroke="#48382F" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                    {/* Caregiver Body (Warm Terracotta Top) */}
                    <ellipse cx="235" cy="235" rx="60" ry="75" fill="#C68666" />

                    {/* Caregiver Head */}
                    <circle cx="230" cy="100" r="34" fill="#E8BFA4" />
                    {/* Caregiver Hair (Dark Warm Brown) */}
                    <path d="M198 95 C 198 65, 262 65, 262 95 C 262 105, 255 105, 250 90 C 240 85, 220 85, 210 90 C 205 105, 198 105, 198 95" fill="#523223" />
                    {/* Caregiver Smiling Face */}
                    <path d="M217 98 Q 223 93 228 98" stroke="#3D2013" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M233 98 Q 239 93 244 98" stroke="#3D2013" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M224 109 Q 231 118 238 109" stroke="#3D2013" strokeWidth="2.8" fill="none" strokeLinecap="round" />
                  </svg>

                </div>

                {/* Bottom Row inside Tablet Frame */}
                <div className="mt-3.5 bg-white/95 rounded-2xl p-3 sm:p-3.5 border border-slate-100 shadow-sm flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#182C21]">
                      Morning companion visit
                    </h3>
                    <p className="text-[11px] text-[#5C6E63] font-medium">
                      With Elena · 9:30 AM
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#1A3D31] text-white flex items-center justify-center shadow-xs shrink-0">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>

              </div>

              {/* Floating Card: 4.9 Family Rating (Top Right) */}
              <div className="absolute -top-5 -right-3 sm:-right-6 bg-white rounded-2xl p-2.5 sm:p-3 shadow-xl shadow-slate-900/5 border border-slate-100/90 flex items-center gap-2.5 z-20 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="w-8 h-8 rounded-xl bg-[#E6F3EC] flex items-center justify-center text-[#1A3D31]">
                  <Heart className="w-4 h-4 text-[#1A3D31] fill-[#1A3D31]/15" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-[#182C21]">4.9</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <div className="text-[10px] text-[#63776B] font-medium">Family rating</div>
                </div>
              </div>

              {/* Floating Card: Mom Care Update (Bottom Left) */}
              <div className="absolute -bottom-5 -left-3 sm:-left-8 bg-white rounded-2xl p-3 sm:p-3.5 shadow-xl shadow-slate-900/8 border border-slate-100/90 flex items-center gap-3 z-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-9 h-9 rounded-xl bg-[#EED6C7] text-[#7A4B33] font-bold text-xs sm:text-sm flex items-center justify-center shrink-0">
                  M
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#182C21]">
                    Mom is having a lovely day
                  </h4>
                  <p className="text-[10px] text-[#63776B]">
                    Update from Elena · Just now
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Bottom Feature Bar & Help Button */}
      <footer className="w-full max-w-7xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex items-center justify-between border-t border-[#1A3D31]/10">
        
        {/* Empty left spacer on desktop to keep items centered */}
        <div className="hidden sm:block w-8" />

        {/* Centered Highlights */}
        <div className="flex-1 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 sm:gap-x-10 text-[11px] sm:text-xs font-semibold tracking-wider text-[#63776B] uppercase">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A3D31]" />
            <span>Personalised support</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A3D31]" />
            <span>Vetted caregivers</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A3D31]" />
            <span>Family updates</span>
          </div>
        </div>

        {/* Small Floating Help Question Button */}
        <button 
          className="w-8 h-8 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[#55675C] hover:text-[#182C21] shadow-xs flex items-center justify-center text-xs font-bold transition ml-2"
          aria-label="Help & FAQ"
        >
          ?
        </button>

      </footer>

    </div>
  );
}
