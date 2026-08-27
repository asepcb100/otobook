<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            [
                'nama_role' => 'Super Admin',
                'deskripsi' => 'Platform owner — akses penuh ke semua perusahaan & data tanpa batas',
                'hak_akses' => [
                    'kendaraan' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'penggunaan' => ['lihat', 'tambah', 'edit', 'hapus', 'approval'],
                    'kilometer' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'servis' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'bengkel' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'bbm' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'dokumen' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'insiden' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'laporan' => ['lihat', 'export'],
                    'pengguna' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'pengaturan' => ['lihat', 'edit'],
                    'perusahaan' => ['lihat', 'tambah', 'edit', 'hapus'], // platform-level
                ],
            ],
            [
                'nama_role' => 'Admin',
                'deskripsi' => 'Akses penuh ke semua modul & pengaturan dalam perusahaannya',
                'hak_akses' => [
                    'kendaraan' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'penggunaan' => ['lihat', 'tambah', 'edit', 'hapus', 'approval'],
                    'kilometer' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'servis' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'bengkel' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'bbm' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'dokumen' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'insiden' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'laporan' => ['lihat', 'export'],
                    'pengguna' => ['lihat', 'tambah', 'edit', 'hapus'],
                    'pengaturan' => ['lihat', 'edit'],
                ],
            ],
            [
                'nama_role' => 'Staff/Driver',
                'deskripsi' => 'Hanya input pemakaian, KM, dan BBM',
                'hak_akses' => [
                    'kendaraan' => ['lihat'],
                    'penggunaan' => ['lihat', 'tambah'],
                    'kilometer' => ['lihat', 'tambah'],
                    'bbm' => ['lihat', 'tambah'],
                    'dokumen' => ['lihat'],
                    'laporan' => ['lihat'],
                ],
            ],
            [
                'nama_role' => 'Viewer',
                'deskripsi' => 'Hanya bisa melihat laporan (read-only)',
                'hak_akses' => [
                    'kendaraan' => ['lihat'],
                    'penggunaan' => ['lihat'],
                    'kilometer' => ['lihat'],
                    'servis' => ['lihat'],
                    'bbm' => ['lihat'],
                    'dokumen' => ['lihat'],
                    'insiden' => ['lihat'],
                    'laporan' => ['lihat'],
                ],
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['nama_role' => $role['nama_role']],
                $role
            );
        }
    }
}
