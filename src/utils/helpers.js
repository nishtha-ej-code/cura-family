import confetti from 'canvas-confetti';

export const triggerCelebration = () => {
  try {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0D9488', '#14B8A6', '#10B981', '#06B6D4', '#F59E0B']
    });
  } catch {
    // Graceful fallback if canvas is not ready
  }
};

export const getBPClassification = (systolic, diastolic) => {
  if (systolic >= 140 || diastolic >= 90) {
    return {
      status: 'High (Stage 2 HTN)',
      color: 'bg-rose-50 text-rose-700 border-rose-200',
      badge: 'rose',
      advice: 'Consult physician if persistent. Avoid excess salt & stress.'
    };
  }
  if (systolic >= 130 || diastolic >= 85) {
    return {
      status: 'Mildly Elevated (Stage 1)',
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      badge: 'amber',
      advice: 'Monitor twice daily. Keep up with hydration and light walks.'
    };
  }
  if (systolic >= 120 && diastolic < 80) {
    return {
      status: 'Elevated Pre-HTN',
      color: 'bg-sky-50 text-sky-700 border-sky-200',
      badge: 'sky',
      advice: 'Borderline reading. Lifestyle moderation recommended.'
    };
  }
  return {
    status: 'Optimal / Target Range',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badge: 'emerald',
    advice: 'Excellent! Consistent adherence showing great results.'
  };
};

export const getSugarClassification = (value, type = 'Fasting (FBS)') => {
  const isFasting = type.toLowerCase().includes('fasting');
  if (isFasting) {
    if (value >= 126) {
      return {
        status: 'Above Fasting Target',
        color: 'bg-rose-50 text-rose-700 border-rose-200',
        badge: 'rose',
        note: 'Expected target is < 110 mg/dL for elderly diabetics.'
      };
    }
    if (value >= 100) {
      return {
        status: 'Borderline Fasting',
        color: 'bg-amber-50 text-amber-700 border-amber-200',
        badge: 'amber',
        note: 'Acceptable senior target range (100 - 120 mg/dL).'
      };
    }
    return {
      status: 'Normal Fasting',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      badge: 'emerald',
      note: 'Ideal glycemic control (70 - 100 mg/dL).'
    };
  } else {
    // Post Prandial or Random
    if (value >= 180) {
      return {
        status: 'High Post-Meal',
        color: 'bg-rose-50 text-rose-700 border-rose-200',
        badge: 'rose',
        note: 'Above post-meal target (> 180 mg/dL).'
      };
    }
    if (value >= 140) {
      return {
        status: 'Mildly Elevated Post-Meal',
        color: 'bg-amber-50 text-amber-700 border-amber-200',
        badge: 'amber',
        note: 'Acceptable geriatric post-meal range (140 - 170 mg/dL).'
      };
    }
    return {
      status: 'Normal Post-Meal',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      badge: 'emerald',
      note: 'Well controlled (< 140 mg/dL).'
    };
  }
};

export const formatIndianDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};
