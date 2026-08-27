<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Creates:
     * - 1 Super Admin (no company, platform-level)
     * - Company A "PT. Armada Sejahtera" with Admin + Driver + Viewer
     * - Company B "CV. Logistik Maju" with Admin + Driver
     */
    public function run(): void
    {
        $superAdminRole  = Role::where('nama_role', 'Super Admin')->first();
        $adminRole       = Role::where('nama_role', 'Admin')->first();
        $driverRole      = Role::where('nama_role', 'Staff/Driver')->first();
        $viewerRole      = Role::where('nama_role', 'Viewer')->first();

        // ─────────────────────────────────────────────
        // 1. Super Admin (platform owner, no company)
        // ─────────────────────────────────────────────
        User::updateOrCreate(
            ['email' => 'superadmin@fleet.com'],
            [
                'name'       => 'Super Admin',
                'password'   => Hash::make('password'),
                'whatsapp'   => '081200000000',
                'role_id'    => $superAdminRole?->id,
                'company_id' => null,
            ]
        );

        // ─────────────────────────────────────────────
        // 2. Company A — PT. Armada Sejahtera
        // ─────────────────────────────────────────────
        $companyA = Company::updateOrCreate(
            ['nama_perusahaan' => 'PT. Armada Sejahtera'],
            [
                'alamat'  => 'Jl. Gatot Subroto No. 10, Jakarta Selatan',
                'telepon' => '021-12345678',
                'email'   => 'info@armadasejahtera.co.id',
            ]
        );

        $usersA = [
            [
                'name'     => 'Admin Armada',
                'email'    => 'admin@fleet.com',
                'password' => Hash::make('password'),
                'whatsapp' => '081234567890',
                'role_id'  => $adminRole?->id,
            ],
            [
                'name'     => 'Driver Satu',
                'email'    => 'driver@fleet.com',
                'password' => Hash::make('password'),
                'whatsapp' => '081234567891',
                'role_id'  => $driverRole?->id,
            ],
            [
                'name'     => 'Viewer User',
                'email'    => 'viewer@fleet.com',
                'password' => Hash::make('password'),
                'whatsapp' => '081234567892',
                'role_id'  => $viewerRole?->id,
            ],
        ];

        foreach ($usersA as $userData) {
            $userData['company_id'] = $companyA->id;
            User::updateOrCreate(['email' => $userData['email']], $userData);
        }

        // ─────────────────────────────────────────────
        // 3. Company B — CV. Logistik Maju
        // ─────────────────────────────────────────────
        $companyB = Company::updateOrCreate(
            ['nama_perusahaan' => 'CV. Logistik Maju'],
            [
                'alamat'  => 'Jl. Raya Bogor No. 55, Depok',
                'telepon' => '021-87654321',
                'email'   => 'info@logistikmaju.co.id',
            ]
        );

        $usersB = [
            [
                'name'     => 'Admin Logistik',
                'email'    => 'admin@logistik.com',
                'password' => Hash::make('password'),
                'whatsapp' => '082100000001',
                'role_id'  => $adminRole?->id,
            ],
            [
                'name'     => 'Driver Dua',
                'email'    => 'driver2@logistik.com',
                'password' => Hash::make('password'),
                'whatsapp' => '082100000002',
                'role_id'  => $driverRole?->id,
            ],
        ];

        foreach ($usersB as $userData) {
            $userData['company_id'] = $companyB->id;
            User::updateOrCreate(['email' => $userData['email']], $userData);
        }
    }
}
