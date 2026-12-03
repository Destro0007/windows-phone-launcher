plugins {
    id("com.android.application")
}

val ciVersionCode = (project.findProperty("appVersionCode") as String?)?.toIntOrNull() ?: 1
val keystorePath: String? = System.getenv("KEYSTORE_PATH")

// Real ads only when built with -PliveAds=true. Everything else uses Google's TEST ads,
// so tapping ads while developing or testing can never harm the AdMob account.
val liveAds = project.findProperty("liveAds") == "true"
val adAppId = if (liveAds) "ca-app-pub-4303048477170873~4628068078" else "ca-app-pub-3940256099942544~3347511713"
val adBannerId = if (liveAds) "ca-app-pub-4303048477170873/4867529190" else "ca-app-pub-3940256099942544/6300978111"

android {
    namespace = "com.destro.metrolauncher"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.destro.metrolauncher"
        minSdk = 24
        targetSdk = 35
        versionCode = ciVersionCode
        versionName = "1.0.$ciVersionCode"
        manifestPlaceholders["admobAppId"] = "PLACEHOLDER"
    }

    buildFeatures {
        buildConfig = true
    }

    signingConfigs {
        if (keystorePath != null) {
            create("release") {
                storeFile = file(keystorePath)
                storePassword = System.getenv("KEYSTORE_PASSWORD")
                keyAlias = System.getenv("KEY_ALIAS")
                keyPassword = System.getenv("KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        debug {
            manifestPlaceholders["admobAppId"] = "ca-app-pub-3940256099942544~3347511713"
            buildConfigField("String", "BANNER_AD_UNIT_ID", "\"ca-app-pub-3940256099942544/6300978111\"")
        }
        release {
            manifestPlaceholders["admobAppId"] = adAppId
            buildConfigField("String", "BANNER_AD_UNIT_ID", "\"$adBannerId\"")
            isMinifyEnabled = false
            if (keystorePath != null) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("com.google.android.gms:play-services-ads:23.6.0")
    implementation("com.google.android.ump:user-messaging-platform:3.1.0")
}
