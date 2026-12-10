import { validateLoginForm, validateRegisterForm } from '../utils/validation';

describe('Form Validation Utilities', () => {
  test('validateLoginForm catches invalid email and short password', () => {
    const errors = validateLoginForm({ email: 'bad-email', password: '123' });
    expect(errors.email).toBeDefined();
    expect(errors.password).toBeDefined();
  });

  test('validateLoginForm passes with valid credentials', () => {
    const errors = validateLoginForm({ email: 'demo@college.edu', password: 'student123' });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  test('validateRegisterForm catches mismatched passwords', () => {
    const errors = validateRegisterForm({
      name: 'Aarav',
      email: 'aarav@college.edu',
      branch: 'B.Tech CSE (AI/ML)',
      semester: '3',
      password: 'password1',
      confirmPassword: 'password2',
    });
    expect(errors.confirmPassword).toMatch(/do not match/i);
  });
});
