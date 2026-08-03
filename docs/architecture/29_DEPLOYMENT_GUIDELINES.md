# 29 — DEPLOYMENT & BUILD GUIDELINES

## Purpose
This document defines build verification standards, Expo Application Services (EAS) deployment configurations, environment variable security, and release validation procedures for the Maanyag mobile application.

## Scope
Applies to local development builds (`expo start`), production release builds (`eas build`), environment configurations (`.env`), and iOS/Android bundle verification.

## Deployment Pipeline Overview

```
[ Local Development ] ---> [ Pre-Build Verification ] ---> [ EAS Build Engine ] ---> [ App Store / TestFlight ]
 (expo start --dev)        - npm run typecheck            - iOS Archive (.ipa)         - Android Bundle (.aab)
                           - npx vitest run               - Android AAB (.aab)
```

## Environment Configuration Standard
Environment variables MUST be managed securely via `.env` and declared in `app.json` extra configuration:
- `EXPO_PUBLIC_SUPABASE_URL`: Public Supabase Project URL.
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`: Public Supabase Anonymous Key.
- `EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME`: Cloudinary media cloud name.

## Mandatory Pre-Deployment Verification Protocol
Prior to initiating an Expo build (`eas build` or `expo export`), the following commands MUST be executed sequentially:

1. **TypeScript Typecheck**:
   ```bash
   npm run typecheck
   ```
   *Requirement*: 0 Compilation Errors.

2. **Automated Unit Test Suite**:
   ```bash
   npx vitest run
   ```
   *Requirement*: 100% Test Pass Rate across all 25+ test suites.

3. **Production Web/JS Bundle Verification**:
   ```bash
   npx expo export
   ```
   *Requirement*: Export bundle completes with zero missing asset or babel compilation errors.

## Allowed
- Using Expo Dev Client (`expo run:ios` / `expo run:android`) for testing native module integrations (SQLite, Camera, ML Kit).
- Testing release builds locally using `npx expo serve`.

## Forbidden
- ❌ **No Hardcoded API Keys**: Never hardcode Supabase service role keys or secret tokens inside application JS code.
- ❌ **No Un-tested Deployments**: Deploying or triggering a release build without passing unit tests.

## Best Practices
- Keep `.env.example` updated whenever new environment variables are introduced.
- Increment application build version numbers (`app.json` -> `version`, `ios.buildNumber`, `android.versionCode`) prior to production releases.

## Common Mistakes
- Committing live secret keys into `.env` tracking in public Git repositories.
- Shipping debug flags (`__DEV__` console logging) to production builds.

## Enterprise Recommendations
Automate pre-build verification using GitHub Actions CI/CD workflows so that any PR targeting `main` automatically runs typechecks and unit tests before merging.
