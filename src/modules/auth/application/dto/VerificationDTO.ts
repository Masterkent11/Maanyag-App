export interface VerificationDTO {
  email: string;
  code: string;
  type: 'signup' | 'recovery' | 'magiclink';
}
