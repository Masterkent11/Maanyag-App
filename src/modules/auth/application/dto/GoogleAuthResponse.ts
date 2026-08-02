export interface GoogleAuthResponse {
  idToken?: string;
  accessToken?: string;
  user?: {
    email: string;
    name?: string;
    photoUrl?: string;
  };
}
