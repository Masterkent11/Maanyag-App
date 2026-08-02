export interface PasswordPolicyResult {
  score: number; // 0-4
  label: 'WEAK' | 'FAIR' | 'GOOD' | 'STRONG';
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasSpecialChar: boolean;
}

export class PasswordPolicy {
  public static evaluate(password: string): PasswordPolicyResult {
    const hasMinLength = (password || '').length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);

    let score = 0;
    if (hasMinLength) score++;
    if (hasUppercase) score++;
    if (hasNumber) score++;
    if (hasSpecialChar) score++;

    let label: 'WEAK' | 'FAIR' | 'GOOD' | 'STRONG' = 'WEAK';
    if (score === 2) label = 'FAIR';
    if (score === 3) label = 'GOOD';
    if (score === 4) label = 'STRONG';

    return {
      score,
      label,
      hasMinLength,
      hasUppercase,
      hasNumber,
      hasSpecialChar,
    };
  }
}
