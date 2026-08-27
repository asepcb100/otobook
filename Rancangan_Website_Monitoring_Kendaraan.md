# Rancangan Website Monitoring Kendaraan

## 1. Tujuan Aplikasi
Website ini digunakan untuk memantau kondisi, penggunaan, dan kewajiban administratif (pajak, dokumen, asuransi) satu atau beberapa kendaraan (mobil/motor) dalam satu tempat, sehingga pemilik/pengelola armada tidak lupa jadwal servis maupun jatuh tempo dokumen.

Cocok untuk:
- Perorangan yang ingin memantau kendaraan pribadi
- Perusahaan/pengelola armada kecil-menengah (fleet management sederhana)

---

## 2. Modul & Fitur Utama

### A. Manajemen Data Kendaraan (Master Data)
- Tambah/edit/hapus data kendaraan
- Data: Nomor Polisi, Merk, Model, Tahun, Warna, No. Rangka, No. Mesin, Foto kendaraan, Nama pemilik/pengguna, Status (aktif/nonaktif/dijual)
- **QR Code per kendaraan** — ditempel fisik di kendaraan; staf/driver tinggal scan untuk langsung buka form log pemakaian/KM tanpa mencari menu manual

### B. Penggunaan Kendaraan
- Log pemakaian: tanggal, pengemudi, tujuan, KM awal, KM akhir, keperluan (dinas/pribadi)
- Riwayat pemakaian per kendaraan
- **Alur persetujuan (approval)** — untuk armada kantor, permintaan pinjam kendaraan perlu disetujui admin dulu sebelum dipakai
- Reminder masa berlaku **SIM pengemudi** (jika multi-driver), karena SIM juga bisa kedaluwarsa

### C. Kilometer (Odometer)
- Input KM berkala (manual atau tiap kali pemakaian)
- Grafik tren KM per bulan/tahun
- Estimasi rata-rata pemakaian KM/bulan → dipakai untuk prediksi jadwal servis berikutnya

### D. Servis Kendaraan
- **Master Data Bengkel**: nama, alamat, no. telepon, kategori (resmi/umum/spesialis), catatan/rating internal — riwayat servis tinggal pilih dari daftar ini, bukan ketik manual, sehingga bisa dianalisis bengkel mana paling sering dipakai & biaya rata-ratanya
- Riwayat servis: tanggal, jenis servis (rutin/berat), bengkel (dari master data), KM saat servis, biaya, catatan
- **Checklist item servis** per komponen (oli, filter oli, filter udara, kampas rem, aki, ban, wiper, dll) — masing-masing punya interval KM/waktu sendiri, bukan disamaratakan sebagai "servis besar/kecil"
- **Reminder komponen non-rutin**: ganti ban, aki, wiper — berdasarkan usia pakai, bukan bagian dari jadwal servis rutin
- **Garansi servis/sparepart**: tanggal mulai & berakhir garansi, agar saat ada masalah bisa dicek apakah masih bisa diklaim
- Upload nota/invoice servis (foto/PDF)
- Pengingat servis berikutnya berdasarkan **KM** atau **tanggal**, mana yang lebih dulu tercapai

### E. Bensin/BBM
- Catat setiap pengisian: tanggal, jumlah liter, harga/liter, total biaya, KM saat isi, lokasi SPBU (opsional)
- **Scan struk digital / QR code SPBU** (mis. Pertamina, Shell) untuk ambil otomatis data liter, harga, total — mengurangi input manual
- **OCR foto struk** sebagai alternatif kalau QR/API resmi tidak tersedia (integrasi API resmi seperti MyPertamina perlu pengecekan izin/kerja sama terpisah)
- Hitung otomatis **konsumsi BBM (km/liter)**
- Grafik pengeluaran BBM per bulan
- **Perbandingan efisiensi antar kendaraan** — kendaraan mana paling boros/hemat BBM

### F. Dokumen & Legalitas Kendaraan
Semua dokumen berikut disatukan dalam satu modul "Dokumen Kendaraan" dengan field serupa (tanggal terbit, tanggal jatuh tempo, upload file, status, pengingat, **riwayat perpanjangan**):

| Dokumen | Keterangan | Siklus |
|---|---|---|
| **Pajak Tahunan** | Pajak kendaraan yang dibayar tiap tahun | 1 tahun |
| **Pajak 5 Tahunan** | Pajak sekaligus ganti plat nomor | 5 tahun |
| **STNK** | Surat Tanda Nomor Kendaraan | Mengikuti pajak 5 tahunan |
| **KIR** | Uji kelayakan kendaraan (umumnya wajib angkutan umum/barang) | 6 bulan (umumnya) |
| **Asuransi** | Polis asuransi kendaraan | 1 tahun (umumnya) |

Setiap dokumen memiliki:
- Tanggal mulai & tanggal jatuh tempo
- Nomor dokumen/polis
- Biaya
- File upload (foto/scan/PDF)
- Status otomatis: **Aktif / Akan Habis (H-30) / Sudah Habis**
- **Riwayat perpanjangan** (histori tiap kali perpanjang, khusus berguna untuk STNK/Pajak 5 Tahunan karena ada histori ganti plat nomor)
- **Kalkulasi pajak progresif** (opsional, tahap lanjut) jika kendaraan lebih dari satu di bawah satu nama pemilik

### G. Insiden & Klaim (Kecelakaan) — *Modul Baru*
Lihat penjelasan detail di **Bagian 5** di bawah — modul ini menjembatani antara Asuransi, Servis, dan penggantian sparepart saat terjadi kecelakaan.

### H. Notifikasi & Pengingat
- Dashboard menampilkan peringatan berwarna:
  - Hijau: aman (> 30 hari)
  - Kuning: akan jatuh tempo (<= 30 hari)
  - Merah: sudah lewat jatuh tempo
- **Multi-channel**: dashboard, email, WhatsApp API (mis. Fonnte/Twilio), dan push notification jika nanti ada versi PWA/mobile — H-30, H-7, H-1
- **Integrasi Google Calendar** — jatuh tempo dokumen otomatis muncul di kalender pribadi
- Untuk servis: peringatan berdasarkan KM tersisa (misal servis tiap 5.000 km) atau usia komponen (ban, aki, wiper)

### I. Dashboard & Laporan
- Ringkasan jumlah kendaraan aktif
- Kendaraan dengan dokumen akan/telah kadaluarsa (list prioritas)
- Grafik biaya bulanan (BBM + servis + pajak + asuransi + perbaikan insiden) -> total biaya kepemilikan (cost of ownership)
- Export laporan ke Excel/PDF

### J. Manajemen Pengguna & Peran (jika multi-user)
- **Master Peran (Role)** disimpan sebagai data, bukan hard-code — sehingga admin bisa menambah role baru sendiri lewat menu Pengaturan tanpa perlu ubah kode program
- Role bawaan (default): Admin, Staff/Driver, Viewer
  - Admin: kelola semua data & pengaturan
  - Staff/Driver: hanya input pemakaian, KM, dan BBM
  - Viewer: hanya lihat laporan (read-only)
- Bisa ditambah role custom sesuai kebutuhan, misal "Manajer Armada" (akses laporan + approval peminjaman) atau "Petugas Servis" (hanya akses modul Servis & Bengkel)
- Tiap role punya daftar hak akses (permission) per modul, misal: lihat/tambah/edit/hapus, sehingga pengaturan akses lebih granular per menu

### K. Fitur Lanjutan (Opsional, Tahap Jauh Lebih Lanjut)
Fitur ini butuh hardware tambahan (GPS tracker/OBD device) dan biaya lebih besar, cocok untuk fase pengembangan lanjutan, bukan MVP:

| Fitur | Manfaat |
|---|---|
| GPS Tracking real-time | Lihat posisi kendaraan langsung di peta |
| Geofencing | Notifikasi kalau kendaraan keluar dari area tertentu |
| Skor mengemudi (driving behavior) | Deteksi ngebut, rem mendadak, dll via GPS/OBD |
| Mode offline / PWA | Driver bisa input data walau sinyal lemah, sync otomatis saat online |

---

## 3. Struktur Menu (Sitemap)

```
Dashboard
├── Kendaraan
│   ├── Daftar Kendaraan
│   └── Detail Kendaraan
│         ├── Info Umum
│         ├── Riwayat Penggunaan
│         ├── Riwayat KM
│         ├── Riwayat Servis (+ checklist komponen)
│         ├── Riwayat BBM
│         ├── Dokumen (Pajak, STNK, KIR, Asuransi)
│         └── Riwayat Insiden/Kecelakaan
├── Penggunaan (Log Harian)
├── Servis
│   └── Master Data Bengkel
├── BBM
├── Dokumen & Pajak (rekap semua kendaraan)
├── Insiden & Klaim
├── Laporan
├── Pengguna & Hak Akses
└── Pengaturan
      ├── Profil Perusahaan (logo, alamat, maps)
      ├── Reminder & Notifikasi
      └── Kategori Servis & Interval Komponen
```

---

## 4. Rancangan Struktur Database (Model Data)

**vehicles**
| Field | Tipe |
|---|---|
| id | INT (PK) |
| company_id | INT (FK ke tabel companies) |
| plat_nomor | VARCHAR |
| merk, model, tahun, warna | VARCHAR/INT |
| no_rangka, no_mesin | VARCHAR |
| foto | VARCHAR (path) |
| status | ENUM(aktif, nonaktif, dijual) |
| qr_code | VARCHAR (identifier unik) |

**usage_logs** (Penggunaan)
| id | vehicle_id | tanggal | pengemudi | tujuan | km_awal | km_akhir | keperluan | status_approval |

**km_history** (Kilometer)
| id | vehicle_id | tanggal | km | sumber (manual/log) |

**workshops** (Master Bengkel) — *baru*
| id | nama | alamat | telepon | kategori (resmi/umum/spesialis) | catatan |

**services** (Servis)
| id | vehicle_id | workshop_id | tanggal | jenis_servis | km | biaya | catatan | file_nota | garansi_sampai |

**service_items** (Checklist komponen servis) — *baru*
| id | service_id | nama_komponen | interval_km | interval_bulan | tanggal_ganti_terakhir | km_ganti_terakhir |

**fuel_logs** (Bensin)
| id | vehicle_id | tanggal | liter | harga_per_liter | total_biaya | km | lokasi_spbu | sumber_data (manual/qr/ocr) |

**documents** (Pajak Tahunan, Pajak 5 Tahunan, STNK, KIR, Asuransi)
| id | vehicle_id | jenis_dokumen | no_dokumen | tanggal_terbit | tanggal_jatuh_tempo | biaya | file | status |

**document_renewals** (Riwayat perpanjangan) — *baru*
| id | document_id | tanggal_perpanjangan | biaya | file | catatan |

**incidents** (Insiden/Kecelakaan) — *baru*, lihat Bagian 5
| id | vehicle_id | tanggal_kejadian | lokasi | deskripsi | pihak_terlibat | no_laporan_polisi | foto_kerusakan | status |

**incident_claims** (Klaim Asuransi atas insiden) — *baru*
| id | incident_id | document_id (asuransi) | no_klaim | tanggal_pengajuan | status_klaim | estimasi_biaya | biaya_disetujui | catatan |

**incident_repairs** (Perbaikan/penggantian sparepart akibat insiden) — *baru*
| id | incident_id | service_id (link ke tabel services) | sparepart | biaya | ditanggung_asuransi (ya/tidak) | biaya_sendiri |

**companies** (Master Perusahaan) — *baru*
| Field | Tipe |
|---|---|
| id | INT (PK) |
| nama_perusahaan | VARCHAR |
| logo | VARCHAR (path/file gambar) |
| alamat | TEXT |
| latitude, longitude | DECIMAL (koordinat untuk ditampilkan di Google Maps) |
| link_maps | VARCHAR (opsional, link langsung ke Google Maps) |
| telepon, email | VARCHAR |
| npwp (opsional) | VARCHAR |

Kegunaan tabel ini:
- Kalau aplikasi dipakai lebih dari satu perusahaan/cabang (multi-tenant), tiap kendaraan (`vehicles`) bisa ditambahkan kolom `company_id` (FK ke `companies`) agar data terpisah per perusahaan
- Logo & alamat perusahaan dipakai untuk **header dashboard, laporan/export PDF, dan kop surat digital** (misal saat cetak laporan bulanan)
- Koordinat lokasi bisa ditampilkan sebagai peta kecil (embed Google Maps) di halaman profil perusahaan — berguna terutama kalau perusahaan punya beberapa cabang/lokasi garasi yang berbeda

**roles** (Master Peran) — *baru*
| id | nama_role | deskripsi | hak_akses (JSON/permission list) |

Contoh isi tabel `roles`:
| id | nama_role | deskripsi |
|---|---|---|
| 1 | Admin | Akses penuh ke semua modul & pengaturan |
| 2 | Staff/Driver | Hanya input pemakaian, KM, dan BBM |
| 3 | Viewer | Hanya bisa melihat laporan (read-only) |

*(Role bisa ditambah sendiri lewat menu Pengaturan, misal "Manajer Armada" atau "Petugas Servis", tanpa perlu ubah kode program — cukup insert data baru ke tabel ini.)*

**users**
| Field | Tipe |
|---|---|
| id | INT (PK) |
| nama | VARCHAR |
| email | VARCHAR |
| password | VARCHAR (hash) |
| whatsapp | VARCHAR (untuk kirim notifikasi reminder via WhatsApp API) |
| image_avatar | VARCHAR (path/file foto profil) |
| role_id | INT (FK ke tabel roles) |
| company_id | INT (FK ke tabel companies, jika multi-perusahaan) |

---

## 5. Alur Kecelakaan & Penggantian Sparepart (Modul Insiden)

Ini bagian yang menjawab pertanyaan: bagaimana kalau terjadi kecelakaan dan ada penggantian sparepart. Idenya, modul **Insiden** menjadi "penghubung" antara Asuransi dan Servis, supaya semua tercatat dan bisa dilacak.

### Alur kerjanya:
1. **Catat kejadian** (buat record baru di `incidents`)
   - Tanggal & lokasi kejadian
   - Deskripsi kronologi singkat
   - Pihak yang terlibat (kalau ada tabrakan dengan kendaraan lain)
   - Nomor laporan polisi (jika ada, untuk kasus yang perlu proses hukum/asuransi resmi)
   - Foto kerusakan (bisa upload banyak foto sekaligus)
   - KM kendaraan saat kejadian

2. **Ajukan klaim asuransi** (jika kendaraan punya asuransi aktif — link ke `documents` jenis Asuransi)
   - Nomor klaim dari asuransi
   - Tanggal pengajuan
   - Status: Diajukan -> Disurvei -> Disetujui/Ditolak -> Selesai
   - Estimasi biaya vs biaya yang disetujui asuransi
   - Upload dokumen pendukung (surat klaim, hasil survei, dll)

3. **Perbaikan & penggantian sparepart** (link ke modul Servis yang sudah ada)
   - Insiden ini "memicu" pembuatan record servis baru di bengkel pilihan (bisa bengkel rekanan asuransi atau bengkel biasa)
   - Sparepart yang diganti dicatat per item: nama part, biaya, **apakah ditanggung asuransi atau bayar sendiri**
   - Kalau ditanggung asuransi sebagian -> otomatis kelihatan berapa yang harus dibayar sendiri (selisih dari yang disetujui)
   - Nota/invoice perbaikan diupload sebagai bukti

4. **Riwayat & tampilan di kendaraan**
   - Di halaman detail kendaraan, tab "Riwayat Insiden" menampilkan seluruh kejadian + status klaim + link ke servis terkait
   - Berguna juga untuk histori kalau kendaraan mau dijual, atau internal untuk evaluasi risiko

### Kenapa dipisah jadi modul sendiri (bukan digabung ke servis biasa)?
- Servis rutin (ganti oli, dll) itu terjadwal dan direncanakan — datanya untuk *maintenance*.
- Insiden itu tidak terjadwal dan biasanya melibatkan pihak ketiga (asuransi, mungkin pihak lain yang terlibat) — datanya untuk *dokumentasi kejadian & klaim*.
- Dengan dipisah, laporan biaya bisa dibedakan: **biaya perawatan normal** vs **biaya akibat kecelakaan**, yang penting untuk analisis total cost of ownership dan evaluasi apakah kendaraan tertentu terlalu sering terlibat insiden (misal karena driver tertentu, atau rute tertentu).

### Contoh Skenario Sederhana
> Mobil B 1234 XY tabrakan ringan tanggal 3 Juli 2026 di Jl. Sudirman. Bumper depan & lampu depan kanan rusak.
> - Catat di `incidents`: tanggal, lokasi, foto bumper & lampu rusak, KM 45.230
> - Ajukan klaim ke asuransi (polis aktif di modul Dokumen) -> status "Disetujui", biaya disetujui Rp 3.500.000
> - Perbaikan di Bengkel Resmi (dari master data bengkel) -> ganti bumper (Rp 2.000.000) + lampu (Rp 1.800.000) = total Rp 3.800.000
> - Selisih Rp 300.000 ditanggung sendiri (tercatat otomatis di `incident_repairs`)
> - Riwayat servis otomatis tercatat juga di riwayat servis kendaraan (untuk keperluan histori umum)

---

## 6. Rekomendasi Teknologi

| Komponen | Opsi Sederhana | Opsi Skala Menengah |
|---|---|---|
| Frontend | HTML/CSS/JS + Bootstrap | React/Vue + Tailwind |
| Backend | PHP (native/Laravel) | Node.js (Express) / Laravel |
| Database | MySQL/MariaDB | PostgreSQL |
| Hosting | Shared hosting | VPS/Cloud (misal DigitalOcean, AWS) |
| Notifikasi | Email (SMTP) | Email + WhatsApp API (Fonnte/Twilio) |
| File upload | Local storage | Cloud storage (S3/Google Cloud Storage) |
| OCR struk | Tesseract OCR (open-source, gratis) | Google Vision API / cloud OCR service |
| QR Code | Library qrcode generator gratis | Sama, ditambah scanner via kamera HP (web-based) |

Untuk skala kecil–menengah (1–50 kendaraan), **PHP Laravel + MySQL** biasanya paling praktis dan murah dari sisi hosting.

---

## 7. Tahapan Pengembangan yang Disarankan

1. **Tahap 1 (MVP):** Master data kendaraan + modul Dokumen (Pajak, STNK, KIR, Asuransi) dengan status warna & pengingat dasar
2. **Tahap 2:** Modul Servis (+ master bengkel & checklist komponen) & BBM (input manual dulu) + riwayat KM
3. **Tahap 3:** Modul Penggunaan/log harian + multi-user & role + QR code kendaraan
4. **Tahap 4:** Modul Insiden & Klaim + notifikasi WhatsApp/Email otomatis + laporan & export
5. **Tahap 5:** Scan struk BBM (OCR/QR SPBU) + integrasi kalender + dashboard analitik cost of ownership
6. **Tahap 6 (lanjutan):** GPS tracking, geofencing, skor mengemudi, mode offline/PWA

---

## 8. Catatan Tambahan
- Interval KIR dan pajak bisa berbeda tergantung jenis kendaraan (pribadi vs umum/barang) — sebaiknya dibuat **konfigurasi interval** per jenis dokumen agar fleksibel.
- Sebaiknya setiap dokumen bisa upload foto/scan agar mudah diakses saat razia atau pengurusan ulang.
- Integrasi API resmi seperti MyPertamina perlu pengecekan izin/kerja sama terpisah dengan pihak terkait — sebagai alternatif awal, OCR foto struk sudah cukup membantu mengurangi input manual.
- Modul Insiden sebaiknya dirancang fleksibel agar tetap bisa dipakai walau kendaraan tidak punya asuransi aktif (misal biaya perbaikan ditanggung sendiri sepenuhnya).
