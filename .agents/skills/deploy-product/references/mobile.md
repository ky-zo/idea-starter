# Expo and EAS release

Use only when the included Expo workspace remains in the approved product and mobile-native
behavior is part of `PRODUCT.md`.

## Preflight

- unique `ios.bundleIdentifier`
- unique `android.package`
- app icons, splash, permissions, privacy policy, support URL
- production API URL
- auth deep links and allowed origins when auth exists
- no server secrets in `EXPO_PUBLIC_*`
- real-device test

## Build and submit

Explain Apple and Google developer-account costs before asking the user to enroll.

```bash
eas login
eas build:configure
eas build --platform all --profile production
eas submit --platform all
```

Google Play requires a first manual upload before API submission. App-store submission is a
public external action and requires explicit confirmation after the build is ready.

Prefer TestFlight and a Google Play testing track before production. Configure remote app
versions and automatic build-number increments for repeat releases.

Official references:

- https://docs.expo.dev/build/setup/
- https://docs.expo.dev/deploy/submit-to-app-stores/
- https://docs.expo.dev/eas-update/deployment/
- https://docs.expo.dev/skills/
