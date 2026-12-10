# MQTT Automation React Native Android App

A React Native (TypeScript) Android application for configuring an MQTT broker, managing topic-based automation rules, and executing audio, video, and text/test files inside an embedded `WebView` (`iframe`).

## Build APK via GitHub Actions (No Local Android Studio Required)
1. Extract `MqttAutomationApp.zip` and push the contents to a GitHub repository (`main` or `master` branch).
2. Open the **Actions** tab in your GitHub repository — the **Build Android APK** workflow runs automatically (or can be triggered manually via **Run workflow**).
3. Once finished, download **MqttAutomationApp-debug-apk** from the workflow run's **Artifacts** section, extract `app-debug.apk`, and install it on your Android phone.

## Features
- **MQTT Broker Configuration:** Configure `ws://` or `wss://` host, port, WebSocket path, Client ID, credentials, clean session, and auto-reconnect (`AsyncStorage` persisted).
- **Topic & Automation Dashboard:** Add, edit, delete, and toggle MQTT topic subscriptions with QoS (`0`, `1`, `2`), payload matching (`exact`, `contains`, `any`), and live payload status.
- **Iframe Execution (`react-native-webview`):** Automatically plays audio (`.mp3`, `.wav`), video (`.mp4`, stream URLs), or renders text/HTML/test files (`.txt`, `.html`, `.json`, `.log`) inside an embedded `iframe` when a topic payload matches.
- **Event Logs & Test Publisher:** Inspect real-time MQTT events and publish test messages directly from the Config screen.

## Setup & Run Locally (Optional)
1. Initialize a React Native CLI `0.74.5` project to obtain the `android/` Gradle wrapper, then copy `package.json`, `index.js`, `App.tsx`, `src/`, and `android/app/src/main/AndroidManifest.xml` into it.
2. Install dependencies and run:
   ```bash
   npm install
   npx react-native run-android
   ```

> **Note on MQTT Ports:** React Native JavaScript `mqtt` connects over WebSockets (`ws://` or `wss://`). For example, HiveMQ public broker uses `wss://broker.hivemq.com:8884/mqtt`, and Mosquitto typically exposes WebSockets on port `9001`.
