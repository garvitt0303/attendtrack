# AttendTrack Mobile (Android/iOS shell)

A native app shell built with [Expo](https://expo.dev) that loads the published
AttendTrack web application full-screen. Build it into an installable Android
APK with Expo EAS.

## Build the APK locally

1. Install Node.js LTS (https://nodejs.org).
2. From this folder (`mobile/`):

   ```bash
   npm install
   npm install -g eas-cli
   eas login          # free account at https://expo.dev
   eas build -p android --profile preview
   ```

3. When the cloud build finishes, EAS prints a download link for `app.apk`.
   Install that file on any Android phone (enable "install unknown apps" if
   prompted).

The `preview` profile produces an APK for direct installation; the
`production` profile produces a Play Store app bundle.

## Notes

- The app loads `https://university-attendanc-w75w.bolt.host`, so it needs
  internet access. Web updates appear in the app automatically.
- App identity: `com.garvit.attendtrack` (Android package and iOS bundle).
