# Dental Study

An offline-first Android study companion for Indian BDS students. The app uses a locally bundled interface inside an Android app and stores study progress on the device.

## Features

- Dental-themed interface and tooth logo
- BDS years 1–4 with editable study blocks
- Daily minute targets, starter timetables, breaks and completion tracking
- Tooth cross-section and anatomy explanations
- Year-wise revision notes, flashcards, MCQs with explanations and concept cases
- Study history and subject accuracy

The subject grouping is an introductory study guide. Check your university's current syllabus. The question bank and notes are starter content and should be reviewed by a dental educator before wider distribution. The diagram is schematic.

## Build with Android Studio

1. Install Android Studio and Android SDK Platform 35.
2. Open this folder in Android Studio using JDK 17 and Gradle 8.9.
3. Run the `app` configuration on an Android device or emulator.
4. Build a debug APK with `gradle :app:assembleDebug` when Gradle 8.9 is installed. The APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

Minimum Android version is 8.0 (API 26). The app bundles its content and needs no internet connection for study features.

## GitHub

Upload the contents of this folder to a new GitHub repository. The included Android workflow builds a debug APK on pushes to `main` or when manually started in Actions. Download `dental-study-debug` from the workflow's artifacts. For a public release, build and sign a release APK in Android Studio and attach it to a GitHub Release. Keep signing credentials private.

## Development

Interface files are in `app/src/main/assets`. Edit `data.js` to expand subjects and questions. Run `node tests/study.test.cjs` for the study logic checks. Progress is local to the device and can be lost if app data is cleared.

### Curriculum references

Year grouping was informed by the [BDS course regulations](https://wbdc.org.in/academics.html) and the [year-wise course outline](https://iggdcj.edu.in/courses.php). Colleges may sequence teaching differently.
