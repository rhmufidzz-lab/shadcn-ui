# 🚀 Panduan Lengkap Deploy ke Firebase & Mengelola Website

## 📋 Daftar Isi
1. [Persiapan Firebase](#persiapan-firebase)
2. [Deploy ke Firebase](#deploy-ke-firebase)
3. [Mengelola Panel Admin](#mengelola-panel-admin)
4. [Mengelola Konten Website](#mengelola-konten-website)
5. [Backup & Maintenance](#backup--maintenance)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Persiapan Firebase

### 1. Buat Akun Firebase
1. Kunjungi [Firebase Console](https://console.firebase.google.com/)
2. Login dengan akun Google Anda
3. Klik "Add project" atau "Tambah project"
4. Beri nama project: `dar-al-qarafi-store`
5. Aktifkan Google Analytics (opsional)
6. Klik "Create project"

### 2. Setup Firebase Project
1. Di Firebase Console, pilih project Anda
2. Klik "Authentication" di sidebar kiri
3. Klik "Get started"
4. Pilih tab "Sign-in method"
5. Aktifkan "Email/Password"
6. Klik "Hosting" di sidebar
7. Klik "Get started"
8. Klik "Firestore Database" di sidebar
9. Klik "Create database"
10. Pilih "Start in test mode" untuk sekarang
11. Pilih lokasi server (asia-southeast1 untuk Indonesia)

### 3. Install Firebase CLI
Buka terminal/command prompt dan jalankan:
```bash
npm install -g firebase-tools
```

### 4. Login ke Firebase
```bash
firebase login
```
Ikuti instruksi untuk login dengan akun Google Anda.

---

## 🚀 Deploy ke Firebase

### 1. Initialize Firebase di Project
Di folder project Anda, jalankan:
```bash
firebase init
```

Pilih:
- ✅ Hosting: Configure files for Firebase Hosting
- ✅ Firestore: Configure security rules and indexes files
- ✅ Storage: Configure a security rules file for Cloud Storage

Konfigurasi:
- Project: Pilih project yang sudah dibuat
- Public directory: `dist`
- Single-page app: `Yes`
- Overwrite index.html: `No`

### 2. Build Project
```bash
pnpm run build
```

### 3. Deploy ke Firebase
```bash
firebase deploy
```

Setelah selesai, Anda akan mendapat URL seperti:
`https://dar-al-qarafi-store.web.app`

---

## 🔐 Mengelola Panel Admin

### 1. Akses Panel Admin
- URL: `https://your-site.web.app/admin/login`
- Email: `admin@daralqarafy.com`
- Password: `admin123`

### 2. Setup Admin User di Firebase
1. Buka Firebase Console > Authentication
2. Klik "Add user"
3. Email: `admin@daralqarafy.com`
4. Password: Buat password yang kuat
5. Klik "Add user"

### 3. Fitur Panel Admin

#### Dashboard
- Lihat statistik penjualan
- Monitor jumlah buku, publisher, genre
- Tracking order terbaru

#### Manajemen Buku
- **Tambah Buku Baru:**
  1. Klik tab "Buku" > "Tambah Buku Baru"
  2. Isi semua field yang diperlukan
  3. Upload gambar cover buku
  4. Klik "Simpan"

- **Edit Buku:**
  1. Cari buku yang ingin diedit
  2. Klik icon pensil
  3. Edit informasi
  4. Klik "Update"

- **Hapus Buku:**
  1. Cari buku yang ingin dihapus
  2. Klik icon trash
  3. Konfirmasi penghapusan

#### Manajemen Publisher
- Tambah/edit/hapus daftar penerbit
- Upload logo penerbit
- Set diskon khusus per penerbit

#### Manajemen Genre/Kategori
- Tambah/edit/hapus kategori buku
- Upload gambar kategori
- Organisir buku berdasarkan genre

#### Manajemen Banner
- Upload banner untuk homepage
- Set urutan tampilan banner
- Aktifkan/nonaktifkan banner

#### Manajemen Order
- Lihat semua pesanan masuk
- Update status pesanan
- Export data pesanan

---

## 📝 Mengelola Konten Website

### 1. Mengubah Informasi Toko

#### Edit Informasi Kontak
File: `src/pages/Index.tsx` (bagian footer)
```typescript
// Cari bagian ini dan edit sesuai kebutuhan
<p><strong>ساعات العمل:</strong> 11:00 ص – 9:00 م</p>
<p><strong>العنوان:</strong> Alamat toko Anda</p>
<p><strong>البريد الإلكتروني:</strong> email@anda.com</p>
```

#### Edit Logo
1. Siapkan logo dengan format PNG/SVG
2. Upload ke folder `public/assets/`
3. Edit file `src/components/EnhancedHeader.tsx`
4. Ganti path logo: `src="/assets/logo-main.png"`

### 2. Mengubah Warna & Theme

#### Edit Warna Utama
File: `tailwind.config.js`
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',   // Biru muda
        600: '#2563eb',  // Biru utama - ganti sesuai keinginan
        700: '#1d4ed8',  // Biru gelap
      }
    }
  }
}
```

### 3. Mengubah Teks & Bahasa

#### Edit Teks Statis
File: `src/pages/Index.tsx`
Cari dan edit teks seperti:
```typescript
{language === 'ar' ? 'النص العربي' : 'English Text'}
```

#### Tambah Bahasa Baru
File: `src/components/EnhancedHeader.tsx`
```typescript
const languages = {
  en: 'English',
  ar: 'العربية',
  id: 'Indonesia',
  // Tambah bahasa baru di sini
  ms: 'Bahasa Malaysia'
};
```

---

## 💾 Backup & Maintenance

### 1. Backup Otomatis Firebase
Firebase secara otomatis mem-backup data Anda, tapi untuk keamanan ekstra:

#### Export Data Firestore
```bash
firebase firestore:export gs://your-project-backup-bucket
```

#### Backup Rules & Config
```bash
# Backup semua config
firebase use --add production
firebase get:config > backup-config.json
```

### 2. Update Website

#### Update Konten
1. Edit file yang diperlukan
2. Test di local: `pnpm run dev`
3. Build: `pnpm run build`
4. Deploy: `firebase deploy`

#### Update Dependencies
```bash
pnpm update
pnpm audit fix
```

### 3. Monitoring

#### Setup Monitoring Firebase
1. Firebase Console > Performance
2. Aktifkan Performance Monitoring
3. Monitor loading time dan errors

#### Google Analytics
1. Firebase Console > Analytics
2. Link dengan Google Analytics
3. Monitor traffic dan user behavior

---

## 🛠 Troubleshooting

### Masalah Umum & Solusi

#### 1. Website Tidak Bisa Diakses
```bash
# Cek status deploy
firebase hosting:channel:list

# Re-deploy
firebase deploy --only hosting
```

#### 2. Admin Panel Tidak Bisa Login
1. Cek Firebase Authentication
2. Pastikan user admin sudah dibuat
3. Cek Firebase rules

#### 3. Gambar Tidak Muncul
1. Cek Firebase Storage rules
2. Pastikan path gambar benar
3. Cek CORS settings

#### 4. Data Tidak Tersimpan
1. Cek Firestore rules
2. Cek network connection
3. Lihat browser console untuk error

#### 5. Build Error
```bash
# Clear cache
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install

# Rebuild
pnpm run build
```

### Command Berguna

```bash
# Lihat logs
firebase functions:log

# Test rules locally
firebase emulators:start

# Rollback deploy
firebase hosting:channel:deploy CHANNEL_ID

# Cek quota usage
firebase projects:list
```

---

## 📞 Support & Resources

### Dokumentasi Resmi
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Firestore Database](https://firebase.google.com/docs/firestore)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

### Video Tutorial (Bahasa Indonesia)
- Cari "Firebase hosting tutorial Indonesia" di YouTube
- Cari "Firestore database tutorial" di YouTube

### Community Support
- [Firebase Indonesia Facebook Group](https://www.facebook.com/groups/firebase.indonesia/)
- [Stack Overflow Firebase Tag](https://stackoverflow.com/questions/tagged/firebase)

---

## 🎯 Tips untuk Pemula

1. **Mulai Sederhana:** Deploy dulu, baru customize
2. **Backup Selalu:** Sebelum edit apapun, backup dulu
3. **Test di Local:** Selalu test perubahan di local sebelum deploy
4. **Monitor Usage:** Cek Firebase quota agar tidak over limit
5. **Security First:** Jangan lupa update Firebase rules
6. **Documentation:** Catat setiap perubahan yang Anda buat

---

*Panduan ini dibuat khusus untuk pemula. Jika ada pertanyaan, jangan ragu untuk bertanya!* 🚀