import {
  calculateAttendance,
  calculateSgpa,
  calculateCgpa,
  calculateBudget,
  estimateCabFare,
} from '../utils/calculations';

describe('calculateAttendance', () => {
  test('calculates safe attendance and classes allowed to miss', () => {
    const res = calculateAttendance(80, 64);
    expect(res.valid).toBe(true);
    expect(res.percentage).toBe(80);
    expect(res.isSafe).toBe(true);
    expect(res.canMiss).toBe(5);
    expect(res.needToAttend).toBe(0);
  });

  test('calculates consecutive classes needed when below 75%', () => {
    const res = calculateAttendance(40, 25);
    expect(res.valid).toBe(true);
    expect(res.percentage).toBe(62.5);
    expect(res.isSafe).toBe(false);
    expect(res.needToAttend).toBe(20);
  });

  test('rejects invalid input when attended exceeds total', () => {
    const res = calculateAttendance(20, 25);
    expect(res.valid).toBe(false);
    expect(res.error).toMatch(/cannot exceed/i);
  });

  test('rejects zero or negative total classes', () => {
    expect(calculateAttendance(0, 0).valid).toBe(false);
    expect(calculateAttendance(-5, 2).valid).toBe(false);
  });
});

describe('calculateSgpa & calculateCgpa', () => {
  test('computes weighted SGPA accurately', () => {
    const res = calculateSgpa([
      { name: 'Web Dev', credits: 4, grade: 'O' },
      { name: 'DSA', credits: 4, grade: 'A+' },
    ]);
    expect(res.totalCredits).toBe(8);
    expect(res.sgpa).toBe(9.5);
  });

  test('computes cumulative CGPA across semesters', () => {
    const res = calculateCgpa([
      { semester: 'Sem 1', credits: 20, sgpa: 8.0 },
      { semester: 'Sem 2', credits: 20, sgpa: 9.0 },
    ]);
    expect(res.cgpa).toBe(8.5);
    expect(res.totalCredits).toBe(40);
  });
});

describe('calculateBudget & estimateCabFare', () => {
  test('calculates total expenses and remaining savings', () => {
    const res = calculateBudget({
      income: 15000,
      rent: 6000,
      food: 3500,
      travel: 1500,
      misc: 1000,
    });
    expect(res.totalExpenses).toBe(12000);
    expect(res.remainingSavings).toBe(3000);
    expect(res.savingsRate).toBe(20);
  });

  test('estimates cab fare with and without peak surge', () => {
    const normal = estimateCabFare(5, 'auto', false);
    const peak = estimateCabFare(5, 'auto', true);
    expect(peak.estimatedFare).toBeGreaterThan(normal.estimatedFare);
  });
});
