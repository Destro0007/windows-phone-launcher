# Metro Launcher for Android

A lightweight native Android launcher inspired by the classic Windows Phone / Metro tile interface.

## Features
- Metro-style home screen
- Live clock and date
- Phone, Messages, Camera, Browser, Apps and Settings tiles
- Built-in app list
- 5 selectable styles: Metro, Windows 10, Windows 11, Windows 7 (Aero), Windows XP (Luna). Tap the **Style** tile or long-press the clock to switch.
- Can be selected as the Android Home/Launcher app
- No third-party runtime dependencies
- GitHub Actions automatically builds an installable debug APK

## Build on GitHub
Push this project to GitHub. The workflow in `.github/workflows/build-apk.yml` runs automatically.

Then open **Actions → Build Android APK → latest successful run → Artifacts → MetroLauncher-debug**.

## Android Studio / AndroidIDE
Open the project folder and let Gradle sync. Use Java 17.

## Important
This is a Windows Phone-inspired interface, not Microsoft's original Windows Phone software or branding.

## Icons
- Windows 10 and Windows 11 styles use Microsoft's open-source [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons) (MIT licence, see `THIRD_PARTY_LICENSES.md`).
- Windows Phone, 8.1, 7 and XP styles use icons drawn by this project.
- Microsoft's Windows 7 / XP / 8.1 icon artwork is copyrighted and is not included.
