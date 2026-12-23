<img width="720" height="1560" alt="WhatsApp Image 2026-12-23 at 00 23 31 (1)" src="https://github.com/user-attachments/assets/840990ca-8ac0-4077-9814-92ecbf5e2f4c" />
<img width="720" height="1560" alt="WhatsApp Image 2026-12-23 at 00 23 31" src="https://github.com/user-attachments/assets/013b1f77-0379-4e40-b085-c09fc2d8cf0f" />


# CuacaApp ✦

Aplikasi mobile prakiraan cuaca berbasis **React Native** dan **Expo** dengan tampilan bertema pastel Y2K. Aplikasi ini menggunakan API gratis dari **Open-Meteo** (tanpa perlu API key) untuk mencari kota dan menampilkan informasi cuaca saat ini beserta prakiraan 7 hari ke depan.

## Fitur

- **Pencarian Kota (`CariKota`)**
  - Mencari kota di seluruh dunia melalui Open-Meteo Geocoding API (maksimal 8 hasil, parameter bahasa `id`).
  - Mendukung submit langsung dari tombol `GO ✦` maupun tombol pencarian di keyboard.
  - Menampilkan nama kota, wilayah/provinsi (`admin1`), dan negara (`country`).
  - Validasi input kosong, indikator loading, dan pesan error saat kota tidak ditemukan atau koneksi bermasalah.
- **Detail & Prakiraan Cuaca (`Cuaca`)**
  - Menampilkan suhu saat ini dalam Celsius (dibulatkan), ikon cuaca, dan deskripsi kondisi dalam Bahasa Indonesia.
  - Menampilkan kelembapan udara (`%`) dan kecepatan angin (`km/jam`).
  - Prakiraan cuaca 7 hari lengkap dengan hari (`Min`–`Sab`), tanggal (`DD/MM`), ikon, deskripsi, serta suhu minimum/maksimum.
  - Pemetaan kode cuaca WMO ke deskripsi Bahasa Indonesia: *Cerah*, *Berawan*, *Berkabut*, *Gerimis*, *Hujan*, *Salju*, *Hujan lebat*, dan *Badai petir*.
  - Zona waktu otomatis mengikuti lokasi kota (`timezone=auto`).
- **Navigasi & Tema**
  - Navigasi dua layar menggunakan React Navigation Native Stack dengan animasi `slide_from_right`.
  - Tema warna kustom (`Y2KTheme`) bernuansa lavender (`#F8F2FF`), pink pastel (`#FFD6F1`), dan teks gelap (`#17152E`).

## Teknologi & Dependensi

| Paket | Versi (`package.json`) | Kegunaan |
| --- | --- | --- |
| `expo` | `^58.1.4` | Runtime dan tooling React Native |
| `expo-status-bar` | `^58.0.6` | Pengaturan tampilan status bar |
| `react` | `^19.3.1` | Library UI |
| `react-native` | `^0.89.1` | Framework aplikasi mobile |
| `@react-navigation/native` | `^7.5.5` | Kontainer navigasi & tema |
| `@react-navigation/native-stack` | `^7.22.0` | Stack navigator native |
| `react-native-safe-area-context` | `^5.11.1` | Dukungan safe area |
| `react-native-screens` | `^4.31.0` | Optimasi layar native |

## Struktur Proyek

```text
CuacaApp/
├── App.js               # Konfigurasi navigasi, tema Y2KTheme, dan StatusBar
├── screens/
│   ├── CariKota.js      # Layar pencarian kota (Open-Meteo Geocoding API)
│   └── Cuaca.js         # Layar cuaca saat ini & prakiraan 7 hari
├── package.json         # Daftar dependensi dan metadata proyek
└── package-lock.json    # Lockfile dependensi
```

## Prasyarat

- **Node.js** (disarankan versi LTS) dan **npm**
- **Expo Go** di perangkat Android/iOS, atau emulator/simulator
- **Koneksi internet** untuk mengambil data dari API Open-Meteo

## Instalasi & Menjalankan

1. Masuk ke folder proyek:

   ```bash
   cd CuacaApp
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan Expo:

   ```bash
   npx expo start
   ```

   > **Catatan:** `package.json` belum memiliki skrip `start` atau `test` (selain placeholder `test`), jadi gunakan `npx expo start` secara langsung.

4. Pindai QR code yang muncul menggunakan aplikasi **Expo Go**, atau tekan tombol yang ditampilkan di terminal untuk membuka di emulator Android/simulator iOS.

## API yang Digunakan

1. **Open-Meteo Geocoding API** (pencarian kota)
   ```text
   https://geocoding-api.open-meteo.com/v1/search?name={KATA_KUNCI}&count=8&language=id
   ```
2. **Open-Meteo Weather Forecast API** (cuaca saat ini & prakiraan harian)
   ```text
   https://api.open-meteo.com/v1/forecast?latitude={LAT}&longitude={LON}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto
   ```

## Lisensi

Proyek ini menggunakan lisensi **ISC** sesuai dengan `package.json`.
