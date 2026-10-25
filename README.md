# CuraFamily India 🇮🇳
### Premium Family Health & Multi-Generational Care Coordination Platform

A soothing, clean, ABHA-aligned family health platform crafted for Indian households to coordinate eldercare, medication adherence, daily vitals, and shared medical records.

---

## 🌟 Core Features

### 1. Centralized Medicine Log Grid & Real-time Daily Checklist
- **Dosage Timing & Regimen:** Divided into Morning, Afternoon, Evening, and Bedtime routines with precise meal instructions (e.g. *After Breakfast*, *Empty Stomach*).
- **Prominent "Mark as Administered" Button:** Prominently placed with one-click logging of the exact timestamp (e.g., `11:08 AM`) and the caregiver's name (e.g., *Priya Sharma*, *Sunita Kumari - Staff Nurse*).
- **Real-Time Reactive Checklist:** Live progress bar and adherence ring update immediately upon pill intake with celebratory visual effects.
- **Audit Trail & Undo:** Detailed audit log drawer recording who administered each pill, at what exact minute, with reversible actions.
- **Stock & Refill Tracker:** Automatically decrements pill inventory and surfaces low-stock alerts (`< 7 tablets left`).

### 2. Daily Vitals Tracker (Blood Pressure & Blood Glucose)
- **Interactive Trend Charts:** Clean, soothing SVG plots for Blood Pressure (Systolic vs Diastolic) and Blood Sugar (Fasting FBS vs Post-Prandial PPBS).
- **ICMR & WHO Clinical Guidelines:** Automatic classification badges (*Optimal*, *Stage 1 Borderline*, *Elevated Fasting*) based on Indian geriatric health standards.
- **Interactive Tooltips & Live Log:** Hoverable data points with date, time, and caregiver notes.
- **Log Vitals Modal:** Fast logging of Systolic, Diastolic, Sugar, Pulse, and SpO2 with instant chart re-render.

### 3. Shared Medical Document Vault
- **Grouped by Doctor Specialty:**
  - 🫀 **Cardiology** (*Dr. Arvinder Singh - Max Healthcare Saket*)
  - 🩺 **Diabetology & Endocrinology** (*Dr. Meenakshi Sundaram - Fortis Gurugram*)
  - 🦴 **Orthopedics** (*Dr. Rajeshwari Iyer - Manipal Hospital*)
  - 👁️ **Ophthalmology** (*Dr. Kapoor Eye Clinic*)
  - 🧪 **Pathology & Lab Diagnostics** (*Dr Lal PathLabs Central Reference Lab*)
  - 🌿 **Ayurveda & Wellness** (*Kottakkal Arya Vaidya Sala*)
- **Realistic Document Viewer:** Interactive modal featuring authentic Indian hospital letterheads, doctor registration numbers, diagnostic summaries, active Rx lists, and ABHA digital verification stamps.
- **WhatsApp Share & Print:** One-click WhatsApp message generator for family groups and doctor consultations.
- **Upload Record Modal:** Easily file prescriptions, lab panels, and radiology reports.

---

## 🚀 Running the Platform

The dev server is running at:
```
http://localhost:5173/
```

To run manually:
```bash
cd C:\Users\Nishtharhea\.gemini\antigravity\scratch\curafamily-india
npm.cmd run dev
```

To build for production:
```bash
npm.cmd run build
```
