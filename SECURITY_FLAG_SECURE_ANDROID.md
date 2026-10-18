# Panduan Konfigurasi Keamanan Native Android: FLAG_SECURE

## Mengapa `FLAG_SECURE` Sangat Penting untuk Aplikasi Mobile?
Di smartphone Android, kombinasi tombol fisik screenshot (**Power + Volume Bawah**) maupun perekaman layar dieksekusi langsung di level kernel sistem operasi Android melalui **SurfaceFlinger** (display compositor). 

JavaScript di dalam browser biasa tidak dapat memblokir tombol fisik ini secara native. Namun, jika website **Buybits Official** dibungkus (*wrapped*) menjadi aplikasi Android menggunakan **WebView**, **Trusted Web Activity (TWA)**, **Capacitor**, atau **React Native**, kita dapat menyematkan flag:
```java
WindowManager.LayoutParams.FLAG_SECURE
```
Saat flag ini aktif:
1. **Tangkapan Layar Fisik Diblokir Total**: OS Android akan menampilkan pesan *"Can't take screenshot due to security policy"* atau menghasilkan tangkapan layar **HITAM PEKAT**.
2. **Perekaman Layar (Screen Recording) Menjadi Hitam**: Aplikasi perekam layar (seperti bawaan OS, AZ Screen Recorder, Mobizen, atau scrcpy) hanya akan merekam video layar hitam kosong tanpa audio/konten.
3. **Multitasking / App Switcher Dilindungi**: Cuplikan layar (snapshot thumbnail) aplikasi saat pengguna beralih aplikasi (Recent Apps) otomatis disembunyikan/digelapkan oleh OS.
4. **Proteksi HDMI / Miracast Screen Mirroring**: Layar tidak dapat di-mirror ke monitor eksternal tanpa enkripsi HDCP.

---

## 1. Implementasi pada Android Studio (Kotlin - WebView)

Buka file `MainActivity.kt` di proyek Android Studio Anda, lalu tambahkan flag di dalam method `onCreate`:

```kotlin
package id.buybits.official

import android.os.Bundle
import android.view.WindowManager
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // ==========================================================
        // 🛡️ AKTIFKAN FLAG_SECURE SEBELUM SET CONTENT VIEW
        // ==========================================================
        window.setFlags(
            WindowManager.LayoutParams.FLAG_SECURE,
            WindowManager.LayoutParams.FLAG_SECURE
        )

        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.webView)
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
        }

        webView.webViewClient = WebViewClient()
        webView.loadUrl("https://buybitsofficial.id")
    }
}
```

---

## 2. Implementasi pada Android Studio (Java - WebView)

Buka file `MainActivity.java`:

```java
package id.buybits.official;

import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {

    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState) ;

        // ==========================================================
        // 🛡️ AKTIFKAN FLAG_SECURE SEBELUM SET CONTENT VIEW
        // ==========================================================
        getWindow().setFlags(
            WindowManager.LayoutParams.FLAG_SECURE,
            WindowManager.LayoutParams.FLAG_SECURE
        );

        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.webView);
        WebSettings webSettings = webView.getSettings();
        webSettings.setJavaScriptEnabled(true);
        webSettings.setDomStorageEnabled(true);
        webSettings.setAllowFileAccess(false);

        webView.setWebViewClient(new WebViewClient());
        webView.loadUrl("https://buybitsofficial.id");
    }
}
```

---

## 3. Implementasi pada Trusted Web Activity (TWA / Custom Tabs)

Jika menggunakan `LauncherActivity` dari AndroidX Browser library (`androidx.browser:browser`), buat class Activity turunan kustom:

```kotlin
package id.buybits.official

import android.os.Bundle
import android.view.WindowManager
import com.google.androidbrowserhelper.trusted.LauncherActivity

class SecureTwaActivity : LauncherActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        // Terapkan FLAG_SECURE sebelum super.onCreate
        window.setFlags(
            WindowManager.LayoutParams.FLAG_SECURE,
            WindowManager.LayoutParams.FLAG_SECURE
        )
        super.onCreate(savedInstanceState)
    }
}
```

Daftarkan di `AndroidManifest.xml`:
```xml
<activity
    android:name=".SecureTwaActivity"
    android:exported="true"
    android:label="@string/app_name">
    <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
    </intent-filter>
</activity>
```

---

## 4. Implementasi pada Capacitor (Ionic / Vite)

Jika membungkus proyek Vite ini dengan **Capacitor**:

1. Install plugin Privacy Screen:
   ```bash
   npm install @capacitor-community/privacy-screen
   npx cap sync
   ```

2. Konfigurasikan di `capacitor.config.ts`:
   ```typescript
   import { CapacitorConfig } from '@capacitor/cli';

   const config: CapacitorConfig = {
     appId: 'id.buybits.official',
     appName: 'BuyBits Official',
     webDir: 'dist',
     server: {
       androidScheme: 'https'
     },
     plugins: {
       PrivacyScreen: {
         enable: true,
         preventScreenshots: true
       }
     }
   };

   export default config;
   ```

Atau tambahkan langsung di file `android/app/src/main/java/.../MainActivity.java`:
```java
@Override
public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE);
}
```

---

## 5. Ringkasan Tingkat Keamanan (Defense-in-Depth)

| Skenario Penyerangan | Pertahanan Web (Browser Biasa) | Pertahanan Native App (`FLAG_SECURE`) |
| :--- | :--- | :--- |
| **Snipping Tool / Screenshot Windows** | Layar hitam seketika via `blur` & shortcut listener | Layar hitam pekat |
| **Pencetakan / Cetak PDF** | Halaman jadi hitam via `@media print` | Cetak diblokir |
| **Bot Otomatis (Puppeteer/Selenium)** | Deteksi `navigator.webdriver` & HTTP 403 Forbidden | Diblokir oleh server rate-limiter |
| **Tombol Fisik HP (Power + Vol Down)** | Watermark diagonal acak Anti-AI & Anti-OCR | **DIBLOKIR TOTAL OLEH OS ANDROID** |
| **Aplikasi Perekam Layar HP (Screen Record)** | Watermark Anti-AI mengaburkan konten | **REKAMAN LAYAR 100% HITAM GULITA** |
