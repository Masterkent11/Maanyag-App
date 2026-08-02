import { SecureStorageService } from '../infrastructure/services/SecureStorageService';
import { SupabaseAuthService } from '../infrastructure/services/SupabaseAuthService';
import { GoogleAuthService } from '../infrastructure/services/GoogleAuthService';
import { AppleAuthService } from '../infrastructure/services/AppleAuthService';
import { SessionService } from '../infrastructure/services/SessionService';
import { TokenService } from '../infrastructure/services/TokenService';
import { DeepLinkService } from '../infrastructure/services/DeepLinkService';
import { ExpoRouterNavigationService } from '../infrastructure/services/ExpoRouterNavigationService';
import { ConsoleAnalyticsService } from '../infrastructure/services/ConsoleAnalyticsService';
import { InMemoryFeatureFlagService } from '../infrastructure/services/InMemoryFeatureFlagService';

import { SupabaseAuthRepository } from '../infrastructure/repositories/SupabaseAuthRepository';
import { SupabaseSessionRepository } from '../infrastructure/repositories/SupabaseSessionRepository';
import { AsyncOnboardingRepository } from '../infrastructure/repositories/AsyncOnboardingRepository';

import { SignInUseCase } from '../application/use-cases/commands/SignInUseCase';
import { SignUpUseCase } from '../application/use-cases/commands/SignUpUseCase';
import { GoogleLoginUseCase } from '../application/use-cases/commands/GoogleLoginUseCase';
import { AppleLoginUseCase } from '../application/use-cases/commands/AppleLoginUseCase';
import { ForgotPasswordUseCase } from '../application/use-cases/commands/ForgotPasswordUseCase';
import { VerifyOTPUseCase } from '../application/use-cases/commands/VerifyOTPUseCase';
import { ResendOTPUseCase } from '../application/use-cases/commands/ResendOTPUseCase';
import { LogoutUseCase } from '../application/use-cases/commands/LogoutUseCase';
import { RefreshTokenUseCase } from '../application/use-cases/commands/RefreshTokenUseCase';
import { CompleteOnboardingUseCase } from '../application/use-cases/commands/CompleteOnboardingUseCase';
import { DeleteAccountUseCase } from '../application/use-cases/commands/DeleteAccountUseCase';
import { MigrateGuestDataUseCase } from '../application/use-cases/commands/MigrateGuestDataUseCase';
import { RestoreSessionUseCase } from '../application/use-cases/queries/RestoreSessionUseCase';
import { CheckOnboardingStatusUseCase } from '../application/use-cases/queries/CheckOnboardingStatusUseCase';

class AuthContainer {
  // Application Infrastructure Services
  public readonly navigationService = new ExpoRouterNavigationService();
  public readonly analyticsService = new ConsoleAnalyticsService();
  public readonly featureFlagService = new InMemoryFeatureFlagService();

  // Low-level Services
  public readonly secureStorageService = new SecureStorageService();
  public readonly supabaseAuthService = new SupabaseAuthService();
  public readonly googleAuthService = new GoogleAuthService();
  public readonly appleAuthService = new AppleAuthService();
  public readonly sessionService = new SessionService(this.secureStorageService);
  public readonly tokenService = new TokenService(this.secureStorageService);
  public readonly deepLinkService = new DeepLinkService();

  // Repositories
  public readonly authRepository = new SupabaseAuthRepository(this.supabaseAuthService);
  public readonly sessionRepository = new SupabaseSessionRepository(this.supabaseAuthService, this.sessionService);
  public readonly onboardingRepository = new AsyncOnboardingRepository(this.secureStorageService);

  // Use Cases (Commands)
  public readonly signInUseCase = new SignInUseCase(this.authRepository, this.sessionRepository);
  public readonly signUpUseCase = new SignUpUseCase(this.authRepository, this.sessionRepository);
  public readonly googleLoginUseCase = new GoogleLoginUseCase(this.googleAuthService, this.authRepository, this.sessionRepository);
  public readonly appleLoginUseCase = new AppleLoginUseCase(this.appleAuthService, this.authRepository, this.sessionRepository);
  public readonly forgotPasswordUseCase = new ForgotPasswordUseCase(this.authRepository);
  public readonly verifyOTPUseCase = new VerifyOTPUseCase(this.authRepository, this.sessionRepository);
  public readonly resendOTPUseCase = new ResendOTPUseCase(this.authRepository);
  public readonly logoutUseCase = new LogoutUseCase(this.authRepository, this.sessionRepository);
  public readonly refreshTokenUseCase = new RefreshTokenUseCase(this.sessionRepository);
  public readonly completeOnboardingUseCase = new CompleteOnboardingUseCase(this.onboardingRepository);
  public readonly deleteAccountUseCase = new DeleteAccountUseCase(this.authRepository, this.sessionRepository);
  public readonly migrateGuestDataUseCase = new MigrateGuestDataUseCase();

  // Use Cases (Queries)
  public readonly restoreSessionUseCase = new RestoreSessionUseCase(this.sessionRepository);
  public readonly checkOnboardingStatusUseCase = new CheckOnboardingStatusUseCase(this.onboardingRepository);
}

export const authContainer = new AuthContainer();
