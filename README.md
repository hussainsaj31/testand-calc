# Calculator App

A cross-platform calculator application built with React Native and TypeScript.

---

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hussainsaj31/testand-calc.git
   cd testand-calc
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **For iOS only** (macOS required):
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

---

## 🏃 Running Locally

### Step 1: Start Metro Bundler

```bash
npm start
```

Keep this terminal running.

### Step 2: Run on Android

Open a **new terminal** and run:

```bash
npm run android
```

**Or** open `android/` folder in Android Studio and click Run.

### Step 3: Run on iOS (macOS only)

```bash
npm run ios
```

**Or** open `ios/CalculatorApp.xcworkspace` in Xcode and click Run.

---

## 🔧 Troubleshooting

### Android Issues

#### Error: `"adb" is not recognized`

Add Android SDK platform-tools to your PATH:
- Windows: `C:\Users\<YourName>\AppData\Local\Android\Sdk\platform-tools`
- macOS/Linux: `~/Library/Android/sdk/platform-tools`

#### Error: `No emulators found`

Create an Android Virtual Device (AVD):
1. Open Android Studio
2. Go to **Tools** → **Device Manager**
3. Click **Create Device**
4. Select a device and system image (API 36 recommended)

**Or** connect a physical Android device via USB with USB debugging enabled.

#### Error: `-classpath requires class path specification`

```bash
cd android
./gradlew clean
cd ..
npm run android
```

Ensure you have JDK 17+ and `JAVA_HOME` set correctly.

#### Verify Environment

```bash
npx react-native doctor
```

---

## 📱 Deployment

### Android APK (Production)

1. **Generate release keystore** (first time only):
   ```bash
   keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Configure signing** in `android/app/build.gradle`:
   ```gradle
   signingConfigs {
       release {
           storeFile file('my-release-key.keystore')
           storePassword 'your-password'
           keyAlias 'my-key-alias'
           keyPassword 'your-password'
       }
   }
   buildTypes {
       release {
           signingConfig signingConfigs.release
           minifyEnabled true
           proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
       }
   }
   ```

3. **Build the APK**:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

4. **Find APK** at:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

5. **Upload to Google Play Store**:
   - Create a Google Play Developer account
   - Follow [Publishing to Google Play Store](https://reactnative.dev/docs/signed-apk-android)

### iOS App Store (macOS only)

1. Open `ios/CalculatorApp.xcworkspace` in Xcode
2. Select **Product** → **Archive**
3. Follow Xcode's distribution wizard
4. Upload to App Store Connect
5. Follow [Publishing to App Store](https://reactnative.dev/docs/publishing-to-app-store)

---

## � Support

- [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting)
- [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment)
