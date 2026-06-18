# React Native (CLI)

This repository contains a **React Native** app managed with the **React Native CLI** workflow (not Expo Go). Use this README to set up your machine, run the app on simulators or devices, and find your way around the project.

## Prerequisites

Install the following before you clone and run:

| Tool | Purpose |
|------|---------|
| **Node.js** (LTS) | JavaScript runtime and npm/yarn/pnpm |
| **Watchman** (macOS, recommended) | Reliable file watching for Metro |
| **Xcode** (macOS) | iOS builds and Simulator |
| **Android Studio** | Android SDK, emulator, and build tools |
| **JDK 17** (or version required by your RN version) | Android Gradle builds |

Check the [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) guide for exact versions and platform-specific steps (`ANDROID_HOME`, SDK Platform, CMake/NDK if needed).

## Getting started

From the project root (where `package.json` lives):

```bash
# Install dependencies
npm install
# or: yarn install / pnpm install

# iOS only: install CocoaPods (from the ios/ folder)
cd ios && bundle exec pod install && cd ..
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
- **iOS scheme / Xcode**: Workspace is `ios/react-native.xcworkspace` (scheme `react-native`). If the CLI picks the wrong scheme, use `npx react-native run-ios --scheme react-native`.
- **Android variant**: `npx react-native run-android --mode release` (when configured)
- **Reset Metro cache**: `npx react-native start --reset-cache`

## Project layout (typical CLI app)

| Path | Role |
|------|------|
| `App.tsx` / `index.js` | App entry and root component |
| `src/` (optional) | Screens, components, hooks, services |
| `android/` | Gradle project, manifests, native modules |
| `ios/` | Xcode workspace/project, Pods, native code |
| `metro.config.js` | Bundler configuration |
| `babel.config.js` | Babel transforms |
| `react-native.config.js` | CLI assets and native linking (if present) |

Native changes often require a **rebuild** (`run-ios` / `run-android`), not just a JS reload.

## Development tips

- **Fast Refresh**: Save files to update UI; shake device or use dev menu for reload options.
- **Debugging**: Dev menu → **Open Debugger** or attach Flipper/React DevTools as per your RN version docs.
- **TypeScript**: Prefer strict types for navigation, API payloads, and shared models.
- **Environment**: Use `.env` with a maintained library (e.g. `react-native-config`) and **never** commit secrets; document required variables in `.env.example` only.

## Tests and quality

```bash
npm test          # Jest (if configured)
npm run lint      # ESLint (if configured)
```

Add or update tests when you change behavior that is easy to regress (utilities, reducers, critical UI logic).

## Troubleshooting

| Symptom | Things to try |
|---------|----------------|
| Metro stuck or odd bundles | `npx react-native start --reset-cache` |
| iOS build fails after dependency change | `cd ios && pod install` (or `pod repo update` if instructed) |
| Android SDK not found | Verify `ANDROID_HOME` and SDK paths in Android Studio |
| Hermes / CMake errors | Align NDK/CMake with versions in RN release notes |
| Clean rebuild | iOS: clean build folder in Xcode; Android: `./gradlew clean` in `android/` |

Always confirm your **Node** and **Xcode / Android SDK** versions match what your React Native version supports.

## Documentation

- [React Native docs](https://reactnative.dev/docs/getting-started)
- [Upgrade helper](https://react-native-community.github.io/upgrade-helper/) when bumping RN versions

## License

Add your license here (e.g. MIT) or point to `LICENSE` in the repo root.
