# Use the included Expo app when the product needs mobile

Expo is already installed at `apps/mobile`, connected to the shared tRPC router, configured
with Better Auth's secure Expo cookie storage, and prepared for EAS. It does not need to be
deployed just because it exists.

Keep and configure it when the product depends on at least one mobile-native behavior: push
notifications, camera, location, offline use, background activity, device sensors, or store
distribution. After `PRODUCT.md` is approved, the agent may remove `apps/mobile` for a
web-only product.

From the repository root:

```bash
pnpm dev
pnpm dev:mobile
```

The mobile app discovers the local Next.js host during Expo development. For preview and
production builds, set `EXPO_PUBLIC_API_URL` to the deployed web origin.

Before a real release, the agent should:

1. Replace the placeholder `com.example.ideastarter` iOS and Android identifiers.
2. Configure production auth origins and deep links.
3. Add only the device permissions the approved journey uses.
4. Supply production API and public environment values through EAS.
5. Replace starter icons, splash assets, name, and store metadata.
6. Test sign-in and the primary journey on a real device.

Build and submit with EAS after the user has approved developer-account costs:

```bash
eas build --platform all --profile production
eas submit --platform all
```

Store review, privacy disclosures, screenshots, support URLs, and account-deletion behavior
are product work, not last-minute deployment chores.
