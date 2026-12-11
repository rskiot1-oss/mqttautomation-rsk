# MQTT Automation React Native Android App

A React Native (TypeScript) Android application for configuring an MQTT broker, managing topic-based automation rules, and executing audio, video, and text/test files inside an embedded `WebView` (`iframe`).

## Build APK via GitHub Actions (No Local Android Studio Required)
1. Extract `MqttAutomationApp.zip`.
2. Push the **contents inside** `MqttAutomationApp/` (including the hidden `.github/` folder) to the **root** of your GitHub repository:
   ```bash
   cd MqttAutomationApp
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USER>/<YOUR_REPO>.git
   git push -u origin main
   ```
   > **Important:** Make sure `.github/workflows/build-apk.yml` is at the root of your repository (not inside a `MqttAutomationApp/` subfolder), otherwise GitHub Actions will not detect it.
3. Open the **Actions** tab in your GitHub repository — **Build Android APK** will run automatically (or click **Run workflow**).
4. Download **MqttAutomationApp-debug-apk** from the workflow run's **Artifacts**, unzip `app-debug.apk`, and install it on your Android phone.
