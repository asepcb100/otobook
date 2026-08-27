<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed global roles first (Super Admin, Admin, Staff/Driver, Viewer)
        $this->call(RoleSeeder::class);

        // 2. Seed demo companies + users (UserSeeder handles company creation internally)
        $this->call(UserSeeder::class);

        // 3. Seed fleet data (Vehicles, Documents, Workshops, Services)
        $this->call(FleetSeeder::class);
    }
}
