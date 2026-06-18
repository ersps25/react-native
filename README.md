# React Native (CLI)

This repository is a **React Native CLI** app (not Expo Go). The npm package name is **`react-native`**; the UI framework dependency is also **`react-native`** (see `package.json`). Use this README to set up your machine, run on simulators or devices, and navigate the project.

**Stack (from `package.json`):** React **19.2.x**, React Native **0.85.x**, Node **`>= 22.11.0`**.

## Prerequisites

Install the following before you clone and run:

| Tool | Purpose |
|------|---------|
| **Node.js** `>= 22.11.0` | Matches `engines` in `package.json`; runtime for Metro and scripts |
| **Watchman** (macOS, recommended) | Reliable file watching for Metro |
| **Xcode** (macOS) | iOS builds and Simulator |
| **Android Studio** | Android SDK, emulator, and build tools (this project targets **API 36** / **minSdk 24** per `android/build.gradle`) |
| **JDK** | Use the JDK version your Android Gradle Plugin expects (often **17** or **21**; align with Android Studio) |
| **Ruby + Bundler** (iOS) | `Gemfile` pins CocoaPods; use `bundle install` once, then `bundle exec pod install` |

Check the [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) guide for exact versions and platform-specific steps (`ANDROID_HOME`, SDK Platform, NDK **27.1.x** if Gradle reports a mismatch, etc.).

## Getting started

From the project root (where `package.json` lives):

```bash
# Install dependencies
npm install
# or: yarn install / pnpm install

# iOS only: Ruby gems (first time) + CocoaPods
cd ios && bundle install && bundle exec pod install && cd ..
```

Start Metro in one terminal:

```bash
npm start
# or: npx react-native start
```

In another terminal, run the native app:

```bash
# iOS (Simulator or connected device)
npm run ios
# or: npx react-native run-ios

# Android (emulator running or USB debugging enabled)
npm run android
# or: npx react-native run-android
```

### Useful CLI flags

- **iOS device name**: `npx react-native run-ios --simulator "iPhone 16"`
- **iOS scheme / Xcode**: Open **`ios/react-native.xcworkspace`**. Default scheme is **`react-native`**. If the CLI picks the wrong scheme: `npx react-native run-ios --scheme react-native`
- **Android variant**: `npx react-native run-android --mode release` (when you add a release signing config)
- **Reset Metro cache**: `npx react-native start --reset-cache`

## Project layout (this repo)

| Path | Role |
|------|------|
| `index.js` | Registers the root component with `AppRegistry` (reads `name` from `app.json`) |
| `app.json` | **`name`**: native module name (must match iOS/Android). **`displayName`**: launcher / display label |
| `App2.tsx` | **Current** root UI component imported from `index.js` |
| `App.tsx` | Alternate root component (not wired in `index.js` unless you switch the import) |
| `components/` | Example shared UI (e.g. `MyText`) |
| `__tests__/` | Jest tests |
| `android/` | Gradle project (`com.reactnative`), manifests, Kotlin entry (`MainActivity` / `MainApplication`) |
| `ios/` | **`react-native.xcworkspace`**, **`react-native.xcodeproj`**, app sources under `ios/react-native/`, Pods |
| `metro.config.js` | Metro bundler configuration |
| `babel.config.js` | Babel transforms |
| `tsconfig.json` | TypeScript config (`@react-native/typescript-config`) |

You can add a `src/` tree anytime for screens, hooks, and services; this template keeps most files at the repo root.

Native changes often require a **rebuild** (`run-ios` / `run-android`), not just a JS reload.

## Development tips

- **Fast Refresh**: Save files to update the UI; use the dev menu for reload and inspector options.
- **Debugging**: Use the in-app dev menu and [React Native debugging](https://reactnative.dev/docs/debugging) (e.g. React DevTools) for your RN version.
- **TypeScript**: Prefer strict types for navigation, API payloads, and shared models.
- **Environment**: If you add secrets or env-specific values, use a maintained library (e.g. `react-native-config`) and **never** commit secrets; document variables in `.env.example` only.

## Tests and quality

```bash
npm test          # Jest
npm run lint      # ESLint
```

Add or update tests when you change behavior that is easy to regress (utilities, reducers, critical UI logic).

## Troubleshooting

| Symptom | Things to try |
|---------|----------------|
| Metro stuck or odd bundles | `npx react-native start --reset-cache` |
| iOS build fails after dependency change | `cd ios && bundle exec pod install` (or `pod repo update` if CocoaPods suggests it) |
| Android SDK / NDK mismatch | Open the project in Android Studio; install the SDK/NDK versions Gradle prints in the error |
| Android SDK not found | Verify `ANDROID_HOME` and SDK paths in Android Studio |
| Hermes / CMake errors | Align NDK/CMake with versions in RN release notes and `android/build.gradle` |
| Two apps on device after renaming | Uninstall the old **`com.my2ndproject`** build if present; this app uses **`com.reactnative`** |
| Clean rebuild | iOS: **Product → Clean Build Folder** in Xcode; Android: `./gradlew clean` from `android/` |

Always confirm your **Node**, **Xcode**, and **Android SDK / NDK** versions match what **React Native 0.85** supports.

## Documentation

- [React Native docs](https://reactnative.dev/docs/getting-started)
- [Upgrade helper](https://react-native-community.github.io/upgrade-helper/) when bumping RN versions

## License

Add your license here (e.g. MIT) or point to `LICENSE` in the repo root.
