# Dental Study 1.2

[Download Dental Study 1.2 for Android](https://github.com/harireddyyella/Dental-study/releases/download/v1.2/DentalStudy-1.2.apk)

Android study aid for Indian BDS students. Requires Android 8.0 (API 26) or newer, an up-to-date WebView and a supported CPU (arm64-v8a, armeabi-v7a, x86 or x86_64). The 1.2 release includes an on-device Latin text recognition model. It can read printed questions without a live tutor. Review the extracted text for errors.

## Install and update

Use the signed DentalStudy-1.2.apk from Releases. The 1.0 files copied from Android Studio's Run intermediates had android:testOnly enabled. Do not redistribute those APKs or old ZIPs. A debug build already installed via Android Studio cannot receive a differently signed update. Preserve any study records before changing installations. Do not disable Play Protect.

For updates, retain the same private signing key and increment the version code. The key and server credentials are excluded from the source archive. Signing credentials must be backed up privately.

## Study tools

- Select a year, open Learn → Syllabus, then choose any subject to plan a block or practise available questions.
- Exam sprint divides 15, 30 or 60 minutes into recall, questions and corrections. Return to this page to see elapsed time. The timer lasts for the current app session.
- Agent searches local notes, practises viva prompts, reads answers aloud and calculates remaining study time. The offline search does not generate new AI answers.
- Camera and Photos use Android’s own camera and file picker. Tap Read text, verify transcription and edit. Voice uses the phone's speech provider, which may require network access. The camera and microphone are optional.
- Open in ChatGPT hands a question over after confirmation. In a browser, paste the copied text and attach the image separately. Study material only. Never include patient data, case images or identifying details.
- Plan → Reminders supports individual alerts and four daily voice reminders. Grant notifications if desired. Android may delay these alerts. Audio availability depends on the device’s speech engine, language and settings.

Study progress is device-local. Year groupings are a revision aid, not an official curriculum. These are starter notes and original practice items. Have a dental educator review before wider use. The emergency guide is a first-response reminder, not diagnosis or treatment. Use institutional emergency protocols.

## Build

Use the included Gradle wrapper with JDK 21, Android SDK Platform 35 and appropriate Android build tools. Run `node tests/study.test.cjs` and `node tests/tutor.test.mjs` with Node 22+ for the study logic and simulated tutor tests. Run `./gradlew :app:assembleRelease` to produce an unsigned release in app/build/outputs/apk/release. Sign using the original release keystore via Android Studio Generate Signed Bundle / APK or apksigner. Verify the signature, manifest, 16 KB alignment and first install on a clean emulator without any test-install override. Android Studio Run output is for development.

## Personal ChatGPT plan (experimental)

In Agent, select Continue with ChatGPT to review permissions, then confirm and use the phone’s browser. Return to Dental Study after authorizing. This local client uses OpenAI’s [plan usage flow](https://developers.openai.com/siwc/token-sharing-open-source/sign-in) for local and open-source projects. Availability depends on your account, plan and workspace. Paid or remotely hosted apps require separate approval. The browser hands the result to a temporary listener on this phone's loopback address. The session is encrypted with Android Keystore and is never exposed to the study WebView. The first model listed for your account is used. Sign out in Agent settings. Use Manage usage for your ChatGPT limits.

Send shares your year, up to seven recent messages and any current attachment with OpenAI. This does not grant access to existing ChatGPT conversations. Patient data and medical scans do not belong here. Check answers independently. If authorization is unavailable, use offline study or Open in ChatGPT. A completed live student account login and inference have not been verified.

For scheduling, choose Plan → Plan with ChatGPT. Edit your prompt and review it in Agent before sending. Existing block times and subjects for your selected year are included, but your name and existing block titles are omitted. Review the result before importing. You can also use Plan → Paste a plan with one line per block, like `09:00 | 45 | Dental anatomy` and `09:45 | 10 | Break`. Overlapping blocks are rejected.

## Optional tutor server

The Android app works by default with offline notes. For institutions testing their own API project instead of student sign-in, it supports an authenticated HTTPS server. The included single-user pilot server uses the OpenAI Responses API with GPT-5.4 mini. It accepts a BDS year, up to seven recent messages and an optional resized study image. It requests store=false and does not log prompts or images. OpenAI's API data policies still apply. It has no clinical or emergency role.

- Use Node 22+ on a trusted host. Provision OPENAI_API_KEY through the secure project setup and set DENTAL_ACCESS_CODE separately to a random base64url string of 32 bytes. Keep both private. Never put a provider key in the app or commit any secrets.
- Run `node --env-file=.env.local tutor/server.mjs` in the project root. Bind the HTTPS reverse proxy to a trusted domain and forward only POST /tutor to 127.0.0.1:8787. Disable request-body logs. Limit request size to 2.8 MB. The internal service is not a public HTTP endpoint.
- In Agent → Settings use the trusted HTTPS origin and a dedicated student code. Disconnect removes the saved code. The app only shares messages and images when submitting in this mode.
- The pilot uses one revocable access code and in-memory limits of 6 requests/minute, 60/day and 2 concurrent requests. For a public launch use per-student authentication, durable usage limits, a private data policy, professional review and a project spend limit. Model use may incur charges.

## Study and safety references

- [Indian BDS year outline](https://iggdcj.edu.in/courses.php) and [BDS course regulations](https://wbdc.org.in/academics.html)
- [NCBI Bookshelf, Anatomy, Permanent Dentition](https://www.ncbi.nlm.nih.gov/books/NBK570590/) and [Anatomy, Head and Neck, Teeth](https://www.ncbi.nlm.nih.gov/books/NBK557543/)
- [NIDCR, Tooth decay](https://www.nidcr.nih.gov/health-info/tooth-decay) and [Periodontal disease](https://www.nidcr.nih.gov/health-info/gum-disease)
- [India Ministry of Home Affairs, ERSS 112](https://www.mha.gov.in/emergency-response-support-system-erss/)
- [NHS urgent dental care](https://www.nhs.uk/nhs-services/dentists/how-to-find-an-nhs-dentist-in-an-emergency/), [knocked-out tooth](https://www.nhs.uk/conditions/knocked-out-tooth/) and [dental abscess](https://www.nhs.uk/conditions/dental-abscess/)
- [American Red Cross, First Aid Steps](https://www.redcross.org/take-a-class/first-aid/performing-first-aid/first-aid-steps)
