export const AUTH_STORAGE_KEYS = {
  ONBOARDING_COMPLETED: '@maanyag/onboarding_completed_v1',
  AUTH_TOKEN: '@maanyag/auth_token_v1',
  REFRESH_TOKEN: '@maanyag/refresh_token_v1',
  USER_DATA: '@maanyag/user_data_v1',
} as const;

export const AUTH_CONFIG = {
  OTP_LENGTH: 6,
  OTP_COUNTDOWN_SECONDS: 60,
  MIN_PASSWORD_LENGTH: 8,
  ONBOARDING_PAGES_COUNT: 4,
  DEFAULT_CURRENCY: 'PHP',
} as const;
