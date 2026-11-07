import { 
  FAMILY_MEMBERS, 
  INITIAL_MEDICATIONS, 
  INITIAL_VITALS, 
  INITIAL_DOCUMENTS,
  CAREGIVERS 
} from '../data/initialData';

const REGISTRY_KEY = 'curaFamily_registry_v1';
const ACTIVE_FAMILY_ID_KEY = 'curaFamily_currentFamilyId';
const ACTIVE_MEMBER_KEY = 'curaFamily_activeMember';

// Default seed family account (Sharma Family)
const DEFAULT_SHARMA_FAMILY = {
  id: 'fam-sharma',
  familyName: 'Sharma Family',
  password: 'SharmaCare2026',
  createdDate: '2026-10-25',
  adminMemberName: 'Rajesh Sharma (Son)',
  members: FAMILY_MEMBERS,
  primaryMemberId: 'ramesh',
  medications: INITIAL_MEDICATIONS,
  vitals: INITIAL_VITALS,
  documents: INITIAL_DOCUMENTS,
  caregivers: CAREGIVERS
};

/**
 * Retrieve all registered families from localStorage.
 * Automatically seeds with default Sharma family if none exist.
 */
export function getAllFamilies() {
  if (typeof window === 'undefined') {
    return [DEFAULT_SHARMA_FAMILY];
  }

  try {
    const raw = localStorage.getItem(REGISTRY_KEY);
    if (!raw) {
      const initial = [DEFAULT_SHARMA_FAMILY];
      localStorage.setItem(REGISTRY_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(REGISTRY_KEY, JSON.stringify([DEFAULT_SHARMA_FAMILY]));
      return [DEFAULT_SHARMA_FAMILY];
    }
    return parsed;
  } catch (err) {
    console.error('Failed to read family registry:', err);
    return [DEFAULT_SHARMA_FAMILY];
  }
}

/**
 * Register a new family account created via the Onboarding Wizard.
 */
export function registerNewFamily({
  familyName,
  password,
  adminMemberName,
  patientName,
  patientRelation,
  patientAge,
  patientGender,
  patientBloodGroup,
  patientAllergies,
  medicationsList = []
}) {
  const families = getAllFamilies();
  const familyId = `fam-${Date.now()}`;
  const patientId = `pat-${Date.now()}`;

  // Process allergies array
  const allergiesArray = typeof patientAllergies === 'string'
    ? patientAllergies.split(',').map(s => s.trim()).filter(Boolean)
    : (patientAllergies || []);

  // Construct Primary Patient Profile
  const primaryPatient = {
    id: patientId,
    name: patientName || `${familyName} Elder`,
    relation: patientRelation || 'Grandfather / Elder',
    age: Number(patientAge) || 72,
    gender: patientGender || 'Male',
    bloodGroup: patientBloodGroup || 'B+',
    abhaId: `91-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
    emergencyContact: `${adminMemberName || 'Primary Family Caregiver'}`,
    allergies: allergiesArray.length > 0 ? allergiesArray : ['None documented'],
    conditions: ['Ongoing Preventive & Chronic Care'],
    primaryDoctor: 'Consultant Physician on Record',
    avatar: patientGender === 'Female' ? '👵🏽' : '👴🏽',
    themeColor: 'teal'
  };

  // Convert user-entered medication blueprint into platform format
  const mappedMedications = medicationsList.map((item, idx) => {
    // Categorize timing based on scheduled time
    let timingCategory = item.timingCategory || 'Morning';
    if (!item.timingCategory && item.scheduledTime) {
      const timeLower = item.scheduledTime.toLowerCase();
      if (timeLower.includes('pm')) {
        const hour = parseInt(item.scheduledTime);
        if (hour >= 8 || hour === 12) timingCategory = 'Night';
        else if (hour >= 4) timingCategory = 'Evening';
        else timingCategory = 'Afternoon';
      }
    }

    return {
      id: `med-${Date.now()}-${idx}`,
      memberId: patientId,
      name: item.name || 'Prescribed Tablet',
      brandName: item.brandName || item.name || 'Daily Prescription',
      dosage: item.dosage || '1 Tablet',
      timingCategory: timingCategory,
      dosageTime: item.scheduledTime || '09:00 AM',
      foodRelation: item.context || 'After Meal',
      purpose: item.purpose || 'Doctor Prescribed Routine',
      doctor: 'Family Physician',
      stockRemaining: Number(item.stockRemaining) || 30,
      totalStock: Number(item.stockRemaining) || 30,
      isRefillNeeded: (Number(item.stockRemaining) || 30) <= 7,
      administeredToday: false,
      administeredAt: null,
      administeredBy: null,
      notes: item.notes || 'Created during family onboarding'
    };
  });

  // Seed baseline vitals for this family's patient
  const initialVitals = [
    {
      id: `vit-${Date.now()}-1`,
      memberId: patientId,
      date: new Date().toISOString().split('T')[0],
      time: '08:30 AM',
      systolic: 124,
      diastolic: 80,
      sugarValue: 110,
      sugarType: 'Fasting (FBS)',
      pulse: 72,
      spo2: 98,
      loggedBy: adminMemberName || 'Family Caregiver',
      notes: 'Initial baseline vitals recorded upon onboarding'
    }
  ];

  const newFamily = {
    id: familyId,
    familyName: familyName.trim(),
    password: password.trim(),
    createdDate: new Date().toISOString().split('T')[0],
    adminMemberName: adminMemberName.trim() || 'Primary Caregiver',
    members: [primaryPatient],
    primaryMemberId: patientId,
    medications: mappedMedications,
    vitals: initialVitals,
    documents: [],
    caregivers: [
      { 
        id: `cg-${Date.now()}`, 
        name: adminMemberName.trim() || 'Primary Caregiver', 
        role: 'Primary Family Caregiver', 
        badge: 'Admin' 
      }
    ]
  };

  const updated = [newFamily, ...families];
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(updated));

  // Automatically activate the newly registered family session
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(ACTIVE_FAMILY_ID_KEY, familyId);
    sessionStorage.setItem(ACTIVE_MEMBER_KEY, adminMemberName.trim() || 'Primary Caregiver');
    sessionStorage.setItem('curaFamily_auth', 'true');
  }

  return newFamily;
}

/**
 * Authenticate against the registered families pool.
 * Matches by Family Name or Member Name (case-insensitive) and validates password.
 */
export function authenticateFamilyCredentials(familyQuery, passwordInput) {
  const families = getAllFamilies();
  const cleanQuery = (familyQuery || '').trim().toLowerCase();
  const cleanPass = (passwordInput || '').trim();

  // Search by exact or fuzzy family name, or member name
  const matchedFamily = families.find(f => {
    const fName = f.familyName.toLowerCase();
    const cleanAdmin = (f.adminMemberName || '').toLowerCase();
    const queryMatches = fName === cleanQuery || 
                         fName.includes(cleanQuery) || 
                         cleanQuery.includes(fName) ||
                         cleanAdmin.includes(cleanQuery);
    return queryMatches;
  });

  if (!matchedFamily) {
    return { success: false, error: 'Family account not found. Please verify the family name or sign up.' };
  }

  if (matchedFamily.password !== cleanPass) {
    return { success: false, error: 'Incorrect Family Password. Please check with your primary caregiver.' };
  }

  return { success: true, family: matchedFamily };
}

/**
 * Get the currently active family from sessionStorage, with fallback to default Sharma Family.
 */
export function getActiveFamily() {
  const families = getAllFamilies();
  if (typeof window === 'undefined') {
    return families[0] || DEFAULT_SHARMA_FAMILY;
  }

  const activeFamilyId = sessionStorage.getItem(ACTIVE_FAMILY_ID_KEY);
  if (activeFamilyId) {
    const found = families.find(f => f.id === activeFamilyId);
    if (found) return found;
  }

  // Fallback to first family in registry
  return families[0] || DEFAULT_SHARMA_FAMILY;
}

/**
 * Update the active family's data (medications, vitals, documents) in localStorage.
 */
export function updateActiveFamilyData(familyId, updaterFn) {
  if (typeof window === 'undefined') return;

  const families = getAllFamilies();
  const index = families.findIndex(f => f.id === familyId);
  if (index === -1) return;

  const updatedFamily = updaterFn(families[index]);
  families[index] = updatedFamily;
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(families));
}

/**
 * Delete a family account from localStorage.
 */
export function deleteFamily(familyId) {
  if (typeof window === 'undefined') return [];

  const families = getAllFamilies();
  const updated = families.filter(f => f.id !== familyId);

  // If all families were removed, keep the baseline default Sharma Family
  const finalPool = updated.length > 0 ? updated : [DEFAULT_SHARMA_FAMILY];
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(finalPool));

  // If the deleted family was active in this session, reset active ID
  const activeId = sessionStorage.getItem(ACTIVE_FAMILY_ID_KEY);
  if (activeId === familyId) {
    sessionStorage.setItem(ACTIVE_FAMILY_ID_KEY, finalPool[0].id);
    sessionStorage.setItem(ACTIVE_MEMBER_KEY, finalPool[0].adminMemberName || 'Primary Caregiver');
  }

  return finalPool;
}

/**
 * Reset all registered families back to just the default Sharma Family.
 */
export function resetAllFamilies() {
  if (typeof window === 'undefined') return [DEFAULT_SHARMA_FAMILY];

  localStorage.setItem(REGISTRY_KEY, JSON.stringify([DEFAULT_SHARMA_FAMILY]));
  sessionStorage.removeItem(ACTIVE_FAMILY_ID_KEY);
  sessionStorage.removeItem(ACTIVE_MEMBER_KEY);
  return [DEFAULT_SHARMA_FAMILY];
}
