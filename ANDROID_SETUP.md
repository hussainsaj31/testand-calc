# Android Setup Fix Guide

## Current Issues Detected

✅ **SDK Version**: 36.1.0 installed (build.gradle updated to match)
❌ **ADB not in PATH**: Android SDK platform-tools not accessible
❌ **No Emulator**: No Android Virtual Device configured
❌ **Gradle Error**: Classpath specification error

---

## Step 1: Add ADB to System PATH

### Find Your Android SDK Location

Your Android SDK is typically located at:
- **Windows**: `C:\Users\<YourUsername>\AppData\Local\Android\Sdk`
- **Alternative**: Check Android Studio → Settings → Appearance & Behavior → System Settings → Android SDK

### Add to PATH (Windows)

1. **Copy your SDK path**, for example:
   ```
   C:\Users\YourUsername\AppData\Local\Android\Sdk\platform-tools
   ```

2. **Open Environment Variables**:
   - Press `Windows + R`
   - Type `sysdm.cpl` and press Enter
   - Click "Advanced" tab
   - Click "Environment Variables" button

3. **Edit PATH**:
   - Under "User variables", find and select "Path"
   - Click "Edit"
   - Click "New"
   - Paste: `C:\Users\YourUsername\AppData\Local\Android\Sdk\platform-tools`
   - Click "New" again
   - Paste: `C:\Users\YourUsername\AppData\Local\Android\Sdk\emulator`
   - Click "OK" on all dialogs

4. **Verify** (close and reopen terminal):
   ```bash
   adb version
   ```
   Should show: `Android Debug Bridge version X.X.X`

---

## Step 2: Create Android Emulator

### Option A: Using Android Studio (Recommended)

1. **Open Android Studio**

2. **Open Device Manager**:
   - Click the device icon in the toolbar (phone with Android logo)
   - Or: Tools → Device Manager

3. **Create Virtual Device**:
   - Click "Create Device" button
   - Select a device (recommended: **Pixel 5** or **Pixel 6**)
   - Click "Next"

4. **Download System Image**:
   - Select **API Level 36** (or latest available)
   - Click "Download" next to the system image
   - Wait for download to complete
   - Click "Next"

5. **Configure AVD**:
   - Name: `Pixel_5_API_36` (or similar)
   - Click "Finish"

6. **Launch Emulator**:
   - Click the ▶️ (Play) button next to your new emulator
   - Wait for it to boot (first boot takes 2-3 minutes)

### Option B: Using Command Line

```bash
# List available system images
sdkmanager --list | findstr "system-images"

# Install system image for API 36
sdkmanager "system-images;android-36;google_apis;x86_64"

# Create AVD
avdmanager create avd -n Pixel_5_API_36 -k "system-images;android-36;google_apis;x86_64" -d pixel_5

# List emulators
emulator -list-avds

# Launch emulator
emulator -avd Pixel_5_API_36
```

---

## Step 3: Fix Gradle Classpath Error

### Clean Gradle Cache

```bash
cd android
./gradlew clean
cd ..
```

### Verify JAVA_HOME

Check if JAVA_HOME is set correctly:

```bash
echo %JAVA_HOME%
```

Should point to JDK 17 or higher (e.g., `C:\Program Files\Java\jdk-17`).

If not set:
1. Open Environment Variables (same as Step 1)
2. Under "System variables", click "New"
3. Variable name: `JAVA_HOME`
4. Variable value: Path to your JDK (e.g., `C:\Program Files\Java\jdk-17`)
5. Click "OK"

### Verify Java Version

```bash
java -version
```

Should show version 17 or higher.

---

## Step 4: Run the App

### Start Emulator First

1. Launch your emulator from Android Studio Device Manager
2. Wait until it's fully booted (you see the home screen)

### Run React Native

Open a **new terminal** (to pick up PATH changes):

```bash
cd d:\Projects\testand-calc
npm run android
```

---

## Alternative: Use Physical Device

If emulator doesn't work, use a physical Android device:

1. **Enable Developer Options** on your phone:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times

2. **Enable USB Debugging**:
   - Go to Settings → Developer Options
   - Enable "USB Debugging"

3. **Connect via USB**:
   - Connect phone to computer
   - Allow USB debugging when prompted

4. **Verify Connection**:
   ```bash
   adb devices
   ```
   Should show your device listed

5. **Run App**:
   ```bash
   npm run android
   ```

---

## Troubleshooting

### If ADB still not recognized after adding to PATH:
- **Restart your computer** (PATH changes require restart)
- Or close ALL terminals and open a new one

### If Gradle error persists:
```bash
# Delete Gradle cache
cd android
rmdir /s /q .gradle
./gradlew clean
cd ..
npm run android
```

### If emulator won't start:
- Check BIOS: Enable Intel VT-x or AMD-V (virtualization)
- Install Intel HAXM (if using Intel CPU)
- Try a different system image (API 34 or 35)

### If build fails with "SDK location not found":
Create `android/local.properties`:
```properties
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

---

## Quick Checklist

Before running `npm run android`:

- [ ] ADB in PATH (verify with `adb version`)
- [ ] Emulator created in Android Studio
- [ ] Emulator is running and fully booted
- [ ] JAVA_HOME set correctly
- [ ] Gradle cache cleaned
- [ ] Terminal restarted (to pick up PATH changes)

---

## Next Steps

Once you've completed the setup:

1. **Close all terminals**
2. **Open a new terminal**
3. **Start emulator** from Android Studio
4. **Run**: `npm run android`

The app should install and launch on your emulator! 🎉
