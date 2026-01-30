---
description: Build APK for Android using EAS
---

# Android APK Build Workflow

This workflow documents the complete process to build an Android APK for the PrinkoutMobileapp project.

## Prerequisites

- Node.js installed
- EAS CLI installed globally (`npm install -g eas-cli`)
- Logged into EAS (`eas login`)

## Pre-Build Checklist

Before building, ensure the following are correctly configured:

### 1. app.json Configuration
```json
{
  "expo": {
    "newArchEnabled": false,
    "jsEngine": "hermes",
    "android": {
      "package": "com.rekha2805.printchat"
    }
  }
}
```

### 2. Required Dependencies in package.json
Make sure these are in your dependencies:
- `@expo/vector-icons` - Required for Ionicons
- `babel-plugin-module-resolver` - Required for @prinkout path alias

### 3. babel.config.js Must Exist
The file must contain:
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      ['module-resolver', { root: ['./'], alias: { '@prinkout': './src' } }],
      'react-native-reanimated/plugin',
    ],
  };
};
```

### 4. App.tsx Import Order
The first imports MUST be polyfills:
```typescript
import 'react-native-get-random-values';
import 'react-native-url-polyfill/auto';
// ... other imports
```

## Build Steps

### Step 1: Clean Install Dependencies
// turbo
```powershell
Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue
npm install
```

### Step 2: Run Prebuild (if android folder doesn't exist)
```powershell
npx expo prebuild --platform android --clean
```
When prompted about uncommitted changes, press `y` to continue.

### Step 3: Fix MainApplication.kt (if needed)
If you see errors about `ReactNativeApplicationEntryPoint` or `loadReactNative`:

Edit `android/app/src/main/java/com/rekha2805/printchat/MainApplication.kt`:
- Remove: `import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative`
- Remove: `loadReactNative(this)` call
- Add: `import com.facebook.soloader.SoLoader`
- Add: `SoLoader.init(this, false)` in onCreate

### Step 4: Build with EAS
```powershell
eas build -p android --profile preview
```

This will:
1. Upload your code to EAS servers
2. Run `npm ci` to install dependencies
3. Run `expo prebuild` if no android folder
4. Compile with Gradle
5. Return a download link for the APK

## Common Errors and Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `npm ci` sync error | package-lock.json mismatch | Delete node_modules and package-lock.json, run `npm install` |
| `Unresolved reference 'ReactNativeApplicationEntryPoint'` | New Arch template used with old arch | Fix MainApplication.kt per Step 3 |
| `generateCodegenSchemaFromJavaScript` failed | New Architecture codegen issue | Set `newArchEnabled: false` in app.json |
| App crashes on startup | Missing runtime dependency or import order | Ensure polyfills are imported first in App.tsx |
| `@prinkout` module not found | Babel module-resolver not configured | Ensure babel.config.js exists with module-resolver plugin |

## Download APK After Build

1. **Terminal**: Look for the artifact URL printed at the end
2. **Web**: Visit https://expo.dev/accounts/[username]/projects/printchat/builds
3. **CLI**: Run `eas build:list --platform android --limit 1`
