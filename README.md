# HabiPal

A mobile-first, offline-ready companion care & habit tracker built with React, Vite, TypeScript, Tailwind CSS, and Capacitor. All care tasks, streaks, companions, and settings stay locally on-device in `localStorage` with optional JSON backup.

## Build & Development

```bash
npm install
npm run dev       # Starts dev server on port 3000 with PWA service worker enabled
npm run lint      # Runs TypeScript type-checking
npm run build     # Builds production bundle and PWA assets into dist/
npm run preview   # Previews the production build locally
```

## Publishing to Google Play, HONOR App Gallery, Huawei AppGallery & iOS

`capacitor.config.ts` is pre-configured with `webDir: "dist"`, `appId: "com.habipal.app"`, HTTPS local scheme, and Android release packaging options.

### 1. Android Project Setup (Run Once)
```bash
npm run build
npm run cap:add:android   # Generates the android/ native project
```

### 2. Google Play Store (Signed `.aab`)
```bash
npm run cap:google        # Builds dist/ and syncs into android/
npx cap open android      # Android Studio -> Build > Generate Signed Bundle / APK -> Android App Bundle (.aab)
```

### 3. HONOR App Gallery (`developer.honor.com`) & Huawei AppGallery (Signed `.apk`)
```bash
npm run cap:honor         # Builds dist/ and syncs into android/ (alias: npm run cap:huawei)
npx cap open android      # Android Studio -> Build > Generate Signed Bundle / APK -> APK
```
- `releaseType: "APK"` is pre-configured in `capacitor.config.ts` for HONOR App Gallery (`developer.honor.com`) and Huawei AppGallery (`developer.huawei.com`).
- Ensure your app versionCode/versionName and release keystore are set in Android Studio before uploading the signed APK/AAB.

### 4. Apple App Store (iOS — on macOS with Xcode)
```bash
npm run build
npm run cap:add:ios       # Run once to generate the ios/ Xcode project
npm run cap:sync          # Sync dist/ into ios/
npx cap open ios          # Archive & upload via Xcode
```

### 5. Progressive Web App (PWA)
Deploy the contents of `dist/` to any HTTPS static host. The generated `manifest.webmanifest`, offline service worker, and 192px / 512px / maskable icons allow direct installation on mobile and desktop browsers.

## Project Structure

- `src/store/` — `localStorage` persistence (`try/catch`), midnight rollover & timezone reconciliation, XP/leveling, and care shield logic.
- `src/components/` — Responsive views (`HomeView`, `HabitsView`, `ShopView`, `StatsView`, `AchievementsView`, `SettingsView`, `OnboardingView`, `CompanionPickerModal`, `ConsentScreen`, `LegalPageView`, `LuxBadgeCard`) and original inline SVG artwork (`CreatureSvg` with 21 growing species × 5 stages including predators, `CozyRoomScene` with 8 themes & 8 decor props).
- `src/i18n/` — 15-language translation dictionaries (`en`, `ar`, `es`, `fr`, `de`, `it`, `pt`, `ru`, `tr`, `id`, `hi`, `zh`, `ja`, `ko`, `ur`) with lazy chunk loading, symbol-only flag switcher, and RTL/LTR support.
- `src/ads/` — `adService.ts` abstraction layer (`showBanner`, `showInterstitial`, `showRewardedAd`) with policy-safe test stubs.
