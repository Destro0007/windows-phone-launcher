# Publishing Metro Launcher - steps only you can do

1. **Create a Google Play developer account** at https://play.google.com/console (one-time fee about USD 25, ID verification needed).
2. **Signing key:** the build needs four GitHub secrets on this repo (Settings -> Secrets and variables -> Actions):
   `KEYSTORE_B64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
   Until they exist the "release" job skips itself. Back the key file up somewhere safe.
3. After a build with the secrets, open the **"Play Store files"** release on GitHub and download:
   `MetroLauncher-release.aab`, `app-icon-512.png`, `feature-graphic-1024x500.png`, `store-screenshots.zip`.
4. In Play Console: Create app -> paste the text from `STORE_LISTING.md` -> upload the graphics and 4-8 screenshots.
5. Fill in App content: privacy policy URL, Data safety (answers are in `STORE_LISTING.md`), content rating, target audience (18+ is simplest), **Contains ads = Yes** (AdMob banner).
6. Testing: new personal accounts must run a **closed test with 12 testers for 14 days** before production. Create a closed-test track, upload the `.aab`, and invite 12 people by email.
7. After the closed test, apply for production access, then publish.

Money: the app is free with no ads right now. To earn from it later, add (a) a paid "Pro" upgrade for extra styles through Play Billing, or (b) AdMob banners. Both need accounts only you can create; ask Claude to wire them in once you have them.

## Ads
- Builds use Google **test ads** until live ads are switched on (build flag `-PliveAds=true`). This protects your AdMob account while you and your testers use the app.
- Before going to production, in AdMob -> Privacy & messaging, create the **GDPR consent message** for the EEA/UK (needed to earn from European users).
- New ad units can take up to an hour to start filling; AdMob may also ask you to confirm the app after it is live on Google Play.
