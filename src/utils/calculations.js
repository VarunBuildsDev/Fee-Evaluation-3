// Grade point mapping for 10-point CGPA scale
export const GRADE_POINTS = {
  O: 10,
  'A+': 9,
  A: 8,
  'B+': 7,
  B: 6,
  C: 5,
  P: 4,
  F: 0,
};

/**
 * Calculates attendance percentage and 75% eligibility metrics.
 */
export function calculateAttendance(totalInput, attendedInput) {
  const total = Number(totalInput);
  const attended = Number(attendedInput);

  if (
    totalInput === '' ||
    attendedInput === '' ||
    !Number.isFinite(total) ||
    !Number.isFinite(attended) ||
    !Number.isInteger(total) ||
    !Number.isInteger(attended)
  ) {
    return {
      valid: false,
      error: 'Please enter valid whole numbers for total and attended classes.',
    };
  }

  if (total <= 0) {
    return {
      valid: false,
      error: 'Total classes must be greater than 0.',
    };
  }

  if (attended < 0) {
    return {
      valid: false,
      error: 'Attended classes cannot be negative.',
    };
  }

  if (attended > total) {
    return {
      valid: false,
      error: 'Attended classes cannot exceed total classes.',
    };
  }

  const percentage = Number(((attended / total) * 100).toFixed(2));
  const isSafe = percentage >= 75;

  // Max classes you can bunk while staying >= 75%:
  // attended / (total + x) >= 0.75 => x <= (attended / 0.75) - total
  const canMiss = isSafe ? Math.floor(attended / 0.75 - total) : 0;

  // Consecutive classes needed to reach 75%:
  // (attended + x) / (total + x) >= 0.75 => x >= 3 * total - 4 * attended
  const needToAttend = isSafe ? 0 : Math.max(0, Math.ceil(3 * total - 4 * attended));

  return {
    valid: true,
    error: '',
    total,
    attended,
    percentage,
    isSafe,
    canMiss: Math.max(0, canMiss),
    needToAttend,
  };
}

/**
 * Calculates SGPA for a list of subjects ({ name, credits, grade }).
 */
export function calculateSgpa(subjects = []) {
  let totalCredits = 0;
  let totalPoints = 0;

  for (const subject of subjects) {
    const credits = Number(subject.credits);
    const points = GRADE_POINTS[subject.grade] ?? 0;

    if (Number.isFinite(credits) && credits > 0) {
      totalCredits += credits;
      totalPoints += credits * points;
    }
  }

  const sgpa = totalCredits > 0 ? Number((totalPoints / totalCredits).toFixed(2)) : 0;
  return { sgpa, totalCredits, totalPoints };
}

/**
 * Calculates cumulative CGPA across saved semesters ({ semester, sgpa, credits }).
 */
export function calculateCgpa(semesters = []) {
  let totalCredits = 0;
  let weightedPoints = 0;

  for (const sem of semesters) {
    const credits = Number(sem.credits);
    const sgpa = Number(sem.sgpa);
    if (Number.isFinite(credits) && credits > 0 && Number.isFinite(sgpa) && sgpa >= 0) {
      totalCredits += credits;
      weightedPoints += credits * sgpa;
    }
  }

  const cgpa = totalCredits > 0 ? Number((weightedPoints / totalCredits).toFixed(2)) : 0;
  return { cgpa, totalCredits };
}

/**
 * Calculates monthly budget totals, savings, and category percentages.
 */
export function calculateBudget({ income = 0, rent = 0, food = 0, travel = 0, misc = 0 }) {
  const safeIncome = Math.max(0, Number(income) || 0);
  const categories = [
    { key: 'rent', label: 'Hostel / Rent', amount: Math.max(0, Number(rent) || 0), color: '#5946E8' },
    { key: 'food', label: 'Food & Mess', amount: Math.max(0, Number(food) || 0), color: '#8B45E8' },
    { key: 'travel', label: 'Travel & Commute', amount: Math.max(0, Number(travel) || 0), color: '#C43DEB' },
    { key: 'misc', label: 'Miscellaneous', amount: Math.max(0, Number(misc) || 0), color: '#10B981' },
  ];

  const totalExpenses = categories.reduce((sum, item) => sum + item.amount, 0);
  const remainingSavings = safeIncome - totalExpenses;
  const savingsRate = safeIncome > 0 ? Number(((remainingSavings / safeIncome) * 100).toFixed(1)) : 0;

  let status = 'Balanced';
  if (remainingSavings < 0) {
    status = 'Over Budget';
  } else if (savingsRate >= 25) {
    status = 'Healthy Savings';
  } else if (savingsRate < 10 && safeIncome > 0) {
    status = 'Tight Budget';
  }

  const breakdown = categories.map((item) => ({
    ...item,
    shareOfExpense: totalExpenses > 0 ? Math.round((item.amount / totalExpenses) * 100) : 0,
  }));

  return {
    income: safeIncome,
    totalExpenses,
    remainingSavings,
    savingsRate,
    status,
    breakdown,
  };
}

/**
 * Estimates cab or auto fare for campus transport planning.
 */
export function estimateCabFare(distanceKm, vehicleType = 'auto', isPeakHour = false) {
  const distance = Math.max(0.5, Number(distanceKm) || 1);

  const rates = {
    auto: { label: 'Auto Rickshaw', base: 25, perKm: 13 },
    mini: { label: 'Mini Cab', base: 45, perKm: 16 },
    sedan: { label: 'Sedan Cab', base: 65, perKm: 20 },
    shared: { label: 'Shared E-Rickshaw', base: 10, perKm: 5 },
  };

  const selected = rates[vehicleType] || rates.auto;
  const surgeMultiplier = isPeakHour ? 1.25 : 1;
  const rawFare = (selected.base + Math.max(0, distance - 1) * selected.perKm) * surgeMultiplier;
  const estimatedFare = Math.round(rawFare);

  return {
    vehicleLabel: selected.label,
    estimatedFare,
    minFare: Math.max(10, Math.round(estimatedFare * 0.9)),
    maxFare: Math.round(estimatedFare * 1.12),
  };
}
