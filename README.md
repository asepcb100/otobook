<p align="center">
  <img src="https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/PHP-8.3-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
</p>

<h1 align="center">OTOBOOK</h1>

<p align="center">
  <b>Sistem Monitoring Kendaraan Premium</b><br>
  <sub>Solusi lengkap untuk manajemen dan monitoring armada kendaraan perusahaan Anda</sub>
</p>

<p align="center">
  <a href="#fitur">Fitur</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#instalasi">Instalasi</a> •
  <a href="#konfigurasi">Konfigurasi</a> •
  <a href="#struktur">Struktur</a> •
  <a href="#license">License</a>
</p>

---

## Tentang

**OtoBook** adalah platform web-based untuk monitoring dan manajemen kendaraan yang dibangun dengan arsitektur modern menggunakan Laravel 13 + Inertia.js + React. Dirancang khusus untuk perusahaan yang membutuhkan kontrol penuh atas armada kendaraan mereka.

## Fitur

| Modul | Deskripsi |
|-------|-----------|
| **Dashboard** | Visualisasi data armada secara real-time dengan grafik interaktif |
| **Manajemen Kendaraan** | CRUD kendaraan, foto, warna, dokumen, dan status |
| **Perusahaan** | Multi-tenant support untuk beberapa perusahaan |
| **Pengguna** | Role-based access control (Admin, User) |
| **Workshop** | Manajemen bengkel dan informasi kontak |
| **Service Records** | Pencatatan riwayat servis kendaraan |
| **Fuel Logs** | Monitoring penggunaan bahan bakar |
| **Usage Logs** | Log penggunaan kendaraan harian |
| **Insiden** | Pencatatan kecelakaan/insiden kendaraan |
| **Dokumen** | Manajemen STNK, BPKB, dan dokumen kendaraan lainnya |
| **Auth System** | Login, Register, Forgot Password, Email Verification |

## Tech Stack

- **Backend:** Laravel 13, PHP 8.3, MySQL/PostgreSQL
- **Frontend:** React 19, Inertia.js, Tailwind CSS 4
- **Build Tool:** Vite 8
- **Auth:** Laravel Sanctum
- **UI Components:** Headless UI, SweetAlert2
- **Routing:** Ziggy (Laravel routes in JS)

## Instalasi

```bash
# Clone repository
git clone https://github.com/asepcb100/otobook.git
cd otobook

# Install dependencies
composer install

# Setup environment
cp .env.example .env
php artisan key:generate

# Install NPM dependencies
npm install

# Build frontend assets
npm run build

# Run migrations
php artisan migrate

# Seed database (optional)
php artisan db:seed
```

## Konfigurasi

1. **Database** - Edit `.env` dan sesuaikan konfigurasi database Anda
2. **Mail** - Konfigurasi SMTP untuk email verification
3. **Storage** - Pastikan `storage` directory writable

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=otobook
DB_USERNAME=root
DB_PASSWORD=
```

## Struktur Projek

```
otobook/
├── app/
│   ├── Http/Controllers/     # Controllers
│   ├── Models/               # Eloquent Models
│   └── ...
├── database/migrations/      # Database Schema
├── resources/
│   └── js/Pages/             # React Components (Inertia)
├── routes/                   # Route Definitions
├── config/                   # Configuration Files
└── public/                   # Public Assets
```

## Scripts

```bash
# Development mode
composer dev

# Run tests
composer test

# Setup project from scratch
composer setup
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/asepcb100">Baraka IT Digital</a>
</p>
