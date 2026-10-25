// Mock initial data tailored for CuraFamily India
export const FAMILY_MEMBERS = [
  {
    id: 'ramesh',
    name: 'Ramesh Sharma',
    relation: 'Dadaji (Grandfather)',
    age: 74,
    gender: 'Male',
    bloodGroup: 'B+',
    abhaId: '91-4521-8839-2041',
    emergencyContact: '+91 98112 34567 (Rajesh - Son)',
    allergies: ['Penicillin', 'Sulfa drugs'],
    conditions: ['Hypertension (Stage 2)', 'Type 2 Diabetes', 'Osteoarthritis'],
    primaryDoctor: 'Dr. Arvinder Singh (Cardiologist, Max Saket)',
    avatar: '👴🏽',
    themeColor: 'teal'
  },
  {
    id: 'savitri',
    name: 'Savitri Sharma',
    relation: 'Dadi (Grandmother)',
    age: 71,
    gender: 'Female',
    bloodGroup: 'O+',
    abhaId: '91-8842-1920-5512',
    emergencyContact: '+91 98112 34567 (Rajesh - Son)',
    allergies: ['No known drug allergies'],
    conditions: ['Hypothyroidism', 'Osteopenia', 'Mild Glaucoma'],
    primaryDoctor: 'Dr. Meenakshi Sundaram (Endocrinology, Fortis)',
    avatar: '👵🏽',
    themeColor: 'rose'
  },
  {
    id: 'rajesh',
    name: 'Rajesh Sharma',
    relation: 'Papa (Father)',
    age: 48,
    gender: 'Male',
    bloodGroup: 'B+',
    abhaId: '91-3301-4492-7711',
    emergencyContact: '+91 98200 12345 (Priya - Wife)',
    allergies: ['Dust mites'],
    conditions: ['Pre-hypertension', 'Executive Stress'],
    primaryDoctor: 'Dr. Rajeshwari Iyer (Manipal Clinic)',
    avatar: '👨🏽',
    themeColor: 'blue'
  }
];

export const CAREGIVERS = [
  { id: 'rajesh', name: 'Rajesh Sharma', role: 'Son / Primary Family Caregiver', badge: 'Family' },
  { id: 'priya', name: 'Priya Sharma', role: 'Daughter-in-law / Caregiver', badge: 'Family' },
  { id: 'sunita', name: 'Sunita Kumari', role: 'Home Care Nurse (Portea Medical)', badge: 'Staff Nurse' },
  { id: 'amit', name: 'Dr. Amit (Home Visit)', role: 'Visiting Physician', badge: 'Doctor' }
];

export const INITIAL_MEDICATIONS = [
  {
    id: 'med-1',
    memberId: 'ramesh',
    name: 'Telmisartan + Amlodipine',
    brandName: 'Telma-AM 40/5',
    dosage: '1 Tablet (40mg / 5mg)',
    timingCategory: 'Morning',
    dosageTime: '08:00 AM',
    foodRelation: 'After Breakfast',
    purpose: 'Blood Pressure Control',
    doctor: 'Dr. Arvinder Singh (Max Healthcare)',
    stockRemaining: 18,
    totalStock: 30,
    isRefillNeeded: false,
    administeredToday: true,
    administeredAt: '08:15 AM',
    administeredBy: 'Priya Sharma',
    notes: 'Monitor BP weekly. Keep patient hydrated.'
  },
  {
    id: 'med-2',
    memberId: 'ramesh',
    name: 'Metformin Hydrochloride (SR)',
    brandName: 'Glycomet-SR 500',
    dosage: '1 Tablet (500mg)',
    timingCategory: 'Morning',
    dosageTime: '08:30 AM',
    foodRelation: 'With Morning Meal',
    purpose: 'Type 2 Diabetes Glycemic Control',
    doctor: 'Dr. Meenakshi Sundaram (Fortis)',
    stockRemaining: 24,
    totalStock: 60,
    isRefillNeeded: false,
    administeredToday: true,
    administeredAt: '08:32 AM',
    administeredBy: 'Priya Sharma',
    notes: 'Swallow whole with warm water.'
  },
  {
    id: 'med-3',
    memberId: 'ramesh',
    name: 'Calcium + Vitamin D3',
    brandName: 'Shelcal-500',
    dosage: '1 Tablet (500mg/250 IU)',
    timingCategory: 'Afternoon',
    dosageTime: '01:30 PM',
    foodRelation: 'After Lunch',
    purpose: 'Bone Strength & Joint Health',
    doctor: 'Dr. Rajeshwari Iyer (Manipal)',
    stockRemaining: 6,
    totalStock: 30,
    isRefillNeeded: true,
    administeredToday: false,
    administeredAt: null,
    administeredBy: null,
    notes: 'Do not take with tea or coffee.'
  },
  {
    id: 'med-4',
    memberId: 'ramesh',
    name: 'Enteric-Coated Aspirin',
    brandName: 'Ecosprin 75',
    dosage: '1 Tablet (75mg)',
    timingCategory: 'Evening',
    dosageTime: '07:30 PM',
    foodRelation: 'After Dinner',
    purpose: 'Cardiovascular Prophylaxis',
    doctor: 'Dr. Arvinder Singh (Max Healthcare)',
    stockRemaining: 28,
    totalStock: 30,
    isRefillNeeded: false,
    administeredToday: false,
    administeredAt: null,
    administeredBy: null,
    notes: 'Taken regularly to prevent arterial clots.'
  },
  {
    id: 'med-5',
    memberId: 'ramesh',
    name: 'Atorvastatin',
    brandName: 'Atorva 10',
    dosage: '1 Tablet (10mg)',
    timingCategory: 'Night',
    dosageTime: '09:30 PM',
    foodRelation: 'At Bedtime',
    purpose: 'Cholesterol & Lipid Regulation',
    doctor: 'Dr. Arvinder Singh (Max Healthcare)',
    stockRemaining: 12,
    totalStock: 30,
    isRefillNeeded: false,
    administeredToday: false,
    administeredAt: null,
    administeredBy: null,
    notes: 'Take with half glass of water before sleep.'
  },
  // Savitri Sharma Meds
  {
    id: 'med-6',
    memberId: 'savitri',
    name: 'Thyroxine Sodium',
    brandName: 'Thyronorm 50 mcg',
    dosage: '1 Tablet (50mcg)',
    timingCategory: 'Morning',
    dosageTime: '06:30 AM',
    foodRelation: 'Empty Stomach (1 hr before tea)',
    purpose: 'Hypothyroidism Hormone Replacement',
    doctor: 'Dr. Meenakshi Sundaram (Fortis)',
    stockRemaining: 22,
    totalStock: 100,
    isRefillNeeded: false,
    administeredToday: true,
    administeredAt: '06:35 AM',
    administeredBy: 'Rajesh Sharma',
    notes: 'Crucial: Wait 45 minutes before morning chai.'
  },
  {
    id: 'med-7',
    memberId: 'savitri',
    name: 'Latanoprost Eye Drops',
    brandName: 'Latoprost 0.005%',
    dosage: '1 Drop in Both Eyes',
    timingCategory: 'Night',
    dosageTime: '10:00 PM',
    foodRelation: 'Before Sleeping',
    purpose: 'Intraocular Pressure / Glaucoma',
    doctor: 'Dr. Kapoor Eye Clinic',
    stockRemaining: 15,
    totalStock: 30,
    isRefillNeeded: false,
    administeredToday: false,
    administeredAt: null,
    administeredBy: null,
    notes: 'Keep bottle refrigerated below 25°C.'
  }
];

export const INITIAL_VITALS = [
  {
    id: 'vit-1',
    memberId: 'ramesh',
    date: '2026-10-19',
    time: '08:00 AM',
    systolic: 138,
    diastolic: 88,
    sugarValue: 126,
    sugarType: 'Fasting (FBS)',
    pulse: 74,
    spo2: 98,
    loggedBy: 'Sunita Kumari (Nurse)',
    notes: 'Fasting reading before breakfast'
  },
  {
    id: 'vit-2',
    memberId: 'ramesh',
    date: '2026-10-20',
    time: '08:15 AM',
    systolic: 134,
    diastolic: 86,
    sugarValue: 122,
    sugarType: 'Fasting (FBS)',
    pulse: 72,
    spo2: 97,
    loggedBy: 'Rajesh Sharma',
    notes: 'Patient felt relaxed'
  },
  {
    id: 'vit-3',
    memberId: 'ramesh',
    date: '2026-10-21',
    time: '02:30 PM',
    systolic: 142,
    diastolic: 90,
    sugarValue: 168,
    sugarType: 'Post-Prandial (PPBS)',
    pulse: 78,
    spo2: 98,
    loggedBy: 'Priya Sharma',
    notes: '2 hrs after festive Diwali lunch'
  },
  {
    id: 'vit-4',
    memberId: 'ramesh',
    date: '2026-10-22',
    time: '08:10 AM',
    systolic: 130,
    diastolic: 84,
    sugarValue: 118,
    sugarType: 'Fasting (FBS)',
    pulse: 70,
    spo2: 98,
    loggedBy: 'Sunita Kumari (Nurse)',
    notes: 'Normal morning reading'
  },
  {
    id: 'vit-5',
    memberId: 'ramesh',
    date: '2026-10-23',
    time: '08:05 AM',
    systolic: 128,
    diastolic: 82,
    sugarValue: 114,
    sugarType: 'Fasting (FBS)',
    pulse: 72,
    spo2: 99,
    loggedBy: 'Priya Sharma',
    notes: 'Great improvement on low sodium diet'
  },
  {
    id: 'vit-6',
    memberId: 'ramesh',
    date: '2026-10-24',
    time: '03:00 PM',
    systolic: 132,
    diastolic: 85,
    sugarValue: 152,
    sugarType: 'Post-Prandial (PPBS)',
    pulse: 75,
    spo2: 97,
    loggedBy: 'Rajesh Sharma',
    notes: 'Post lunch reading'
  },
  {
    id: 'vit-7',
    memberId: 'ramesh',
    date: '2026-10-25',
    time: '08:00 AM',
    systolic: 126,
    diastolic: 82,
    sugarValue: 112,
    sugarType: 'Fasting (FBS)',
    pulse: 71,
    spo2: 98,
    loggedBy: 'Sunita Kumari (Nurse)',
    notes: 'Today morning reading - Target range'
  }
];

export const INITIAL_DOCUMENTS = [
  {
    id: 'doc-1',
    memberId: 'ramesh',
    title: 'Cardiology Review & Echo Consultation',
    specialty: 'Cardiology',
    doctorName: 'Dr. Arvinder Singh, MD, DM (Cardio)',
    hospital: 'Max Super Speciality Hospital, Saket, New Delhi',
    docDate: '2026-09-28',
    docType: 'Prescription & Clinical Summary',
    fileSize: '1.4 MB',
    tags: ['Echocardiogram', 'BP Review', 'Telma-AM'],
    summary: 'LVEF 55%, mild concentric LVH. Advised to continue Telma-AM 40/5, reduce table salt intake, 30 min brisk walk.',
    digitalSigned: true,
    verifiedAbha: true,
    previewContent: {
      regNo: 'MAX-DL-2026-88192',
      diagnosis: 'Essential Hypertension Grade-II, Mild Atherosclerotic Changes',
      rxList: [
        'Tab. Telma-AM 40/5 mg (1-0-0) x 90 days after breakfast',
        'Tab. Ecosprin 75 mg (0-0-1) x 90 days after dinner',
        'Tab. Atorva 10 mg (0-0-1) x 90 days bedtime'
      ],
      investigations: 'ECG: Sinus rhythm, no acute ST-T changes. Echo: EF 55%. Serum Creatinine 1.05 mg/dL.',
      nextVisit: 'After 3 months with Fresh Lipid Panel & KFT'
    }
  },
  {
    id: 'doc-2',
    memberId: 'ramesh',
    title: 'Quarterly HbA1c & Diabetic Profile',
    specialty: 'Diabetology & Endocrinology',
    doctorName: 'Dr. Meenakshi Sundaram, DNB, MRCP',
    hospital: 'Fortis Memorial Research Institute, Gurugram',
    docDate: '2026-10-05',
    docType: 'Diagnostic Lab Report',
    fileSize: '840 KB',
    tags: ['HbA1c: 6.8%', 'FBS: 118', 'eGFR: 84'],
    summary: 'HbA1c maintained well at 6.8% (Target < 7.0%). Kidney parameters within safe limits. Continue Glycomet-SR 500mg.',
    digitalSigned: true,
    verifiedAbha: true,
    previewContent: {
      regNo: 'FMRI-ENDO-44910',
      diagnosis: 'Type 2 Diabetes Mellitus (Controlled on Oral Agents)',
      rxList: [
        'Tab. Glycomet-SR 500 mg (1-0-0) after breakfast with water',
        'Dietary counselling: Low glycemic index whole grains, avoid refined sugars'
      ],
      investigations: 'HbA1c: 6.8%, Fasting Blood Glucose: 118 mg/dL, Urine Microalbumin: Normal (< 20 mg/L)',
      nextVisit: 'January 2027 for follow-up'
    }
  },
  {
    id: 'doc-3',
    memberId: 'ramesh',
    title: 'Bilateral Knee X-Ray & Orthopedic Assessment',
    specialty: 'Orthopedics',
    doctorName: 'Dr. Rajeshwari Iyer, MS (Ortho)',
    hospital: 'Manipal Hospital, Dwarka',
    docDate: '2026-08-14',
    docType: 'Radiology & Orthopedic Report',
    fileSize: '3.2 MB',
    tags: ['Knee Osteoarthritis', 'Shelcal-500', 'Physiotherapy'],
    summary: 'Grade II Kellgren-Lawrence Osteoarthritis in both knees. Recommended quadriceps strengthening and Shelcal 500.',
    digitalSigned: true,
    verifiedAbha: true,
    previewContent: {
      regNo: 'MANIPAL-ORTH-1092',
      diagnosis: 'Primary Osteoarthritis of Bilateral Knees (Grade 2)',
      rxList: [
        'Tab. Shelcal-500 mg (0-1-0) after lunch for 3 months',
        'Volini Gel for local knee massage twice daily as needed',
        'Static Quadriceps Isometric exercises at home'
      ],
      investigations: 'Weight-bearing Knee X-Rays demonstrate medial joint space narrowing without bone collapse.',
      nextVisit: 'Review after 6 months or in case of flare-up'
    }
  },
  {
    id: 'doc-4',
    memberId: 'ramesh',
    title: 'Comprehensive Lipid & Liver Panel',
    specialty: 'Pathology & Lab Diagnostics',
    doctorName: 'Dr. Lal PathLabs Central Reference Lab',
    hospital: 'Dr. Lal PathLabs National Reference Lab, Rohini',
    docDate: '2026-10-12',
    docType: 'Pathology Blood Test',
    fileSize: '1.1 MB',
    tags: ['Total Cholesterol: 168', 'Triglycerides: 142', 'SGPT: 24'],
    summary: 'Lipid profile well controlled on Atorvastatin. Liver enzymes completely normal.',
    digitalSigned: true,
    verifiedAbha: true,
    previewContent: {
      regNo: 'LAL-REF-88491023',
      diagnosis: 'Routine Metabolic Follow-Up',
      rxList: ['Reference Values: Total Cholesterol 168 mg/dL (Normal < 200), HDL 46 mg/dL, LDL 94 mg/dL'],
      investigations: 'SGOT: 22 U/L, SGPT: 24 U/L, Alkaline Phosphatase: 78 U/L',
      nextVisit: 'Annual check'
    }
  },
  {
    id: 'doc-5',
    memberId: 'ramesh',
    title: 'Kshirabala Oil Joint Therapy & Dietary Sheet',
    specialty: 'Ayurveda & Wellness',
    doctorName: 'Vaidya Harishankar Sharma (BAMS)',
    hospital: 'Kottakkal Arya Vaidya Sala, Delhi Branch',
    docDate: '2026-09-10',
    docType: 'Holistic Care Protocol',
    fileSize: '760 KB',
    tags: ['Vata Dosha', 'Joint Oil', 'Herbal Diet'],
    summary: 'Warm medicated oil application for knee stiffness. Golden turmeric milk bedtime recommendation.',
    digitalSigned: false,
    verifiedAbha: false,
    previewContent: {
      regNo: 'AVS-ND-4912',
      diagnosis: 'Sandhigata Vata (Joint Wellness)',
      rxList: [
        'Kshirabala 101 Taila - Gentle warm circular massage around joints before morning bath',
        'Shunthi (Dry Ginger) & Ashwagandha powder 2g with warm water in evening'
      ],
      investigations: 'Vata balance assessment: Moderate dry constitution.',
      nextVisit: 'Winter follow-up in December'
    }
  },
  {
    id: 'doc-6',
    memberId: 'savitri',
    title: 'Annual Thyroid Function Test (TSH, FT4)',
    specialty: 'Diabetology & Endocrinology',
    doctorName: 'Dr. Meenakshi Sundaram, DNB, MRCP',
    hospital: 'Fortis Memorial Research Institute, Gurugram',
    docDate: '2026-09-15',
    docType: 'Endocrine Panel',
    fileSize: '620 KB',
    tags: ['TSH: 2.45 uIU/mL', 'FT4: 1.2 ng/dL', 'Thyronorm 50'],
    summary: 'TSH is within optimal euthyroid range (2.45). Current Thyronorm 50mcg dose is correct and maintained.',
    digitalSigned: true,
    verifiedAbha: true,
    previewContent: {
      regNo: 'FMRI-ENDO-38291',
      diagnosis: 'Primary Hypothyroidism under hormonal replacement',
      rxList: ['Tab. Thyronorm 50 mcg (1-0-0) empty stomach every morning'],
      investigations: 'TSH: 2.45 uIU/mL (Ref: 0.4 - 4.5), Free T4: 1.24 ng/dL',
      nextVisit: 'Repeat TSH in 6 months'
    }
  },
  {
    id: 'doc-7',
    memberId: 'savitri',
    title: 'Slit Lamp & Intraocular Pressure Evaluation',
    specialty: 'Ophthalmology',
    doctorName: 'Dr. Arvind Kapoor, MS (Ophth)',
    hospital: 'Kapoor Eye Institute & Laser Centre',
    docDate: '2026-08-20',
    docType: 'Eye Examination Report',
    fileSize: '1.8 MB',
    tags: ['IOP: 15 mmHg', 'Fundus Normal', 'Latoprost'],
    summary: 'Intraocular pressure stable at 15 mmHg in both eyes. Clear cornea, optic nerve cup-to-disc ratio 0.4 stable.',
    digitalSigned: true,
    verifiedAbha: true,
    previewContent: {
      regNo: 'KEI-GL-2026-118',
      diagnosis: 'Ocular Hypertension / Early Open-Angle Glaucoma Suspect',
      rxList: ['Latoprost 0.005% Eye Drops (0-0-1) 1 drop both eyes at 10 PM'],
      investigations: 'IOP Right Eye: 15.2 mmHg, Left Eye: 14.8 mmHg. Visual Acuity 6/9 corrected.',
      nextVisit: 'Review in November 2026'
    }
  }
];

export const SPECIALTY_CATEGORIES = [
  'All Specialties',
  'Cardiology',
  'Diabetology & Endocrinology',
  'Orthopedics',
  'Ophthalmology',
  'Pathology & Lab Diagnostics',
  'Ayurveda & Wellness'
];
