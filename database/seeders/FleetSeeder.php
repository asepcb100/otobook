<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;
use App\Models\Vehicle;
use App\Models\VehicleDocument;
use App\Models\Workshop;
use App\Models\ServiceRecord;
use App\Models\ServiceItem;
use Carbon\Carbon;
use Illuminate\Support\Str;

class FleetSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ambil company pertama (PT. Armada Sejahtera)
        $company = Company::first();

        if (!$company) {
            $this->command->error('Company tidak ditemukan. Silakan jalankan UserSeeder terlebih dahulu.');
            return;
        }

        $companyId = $company->id;

        // 1. Data 11 Kendaraan
        $vehiclesData = [
            ['plat_nomor' => 'B 1234 ABC', 'merk' => 'Toyota', 'model' => 'Avanza', 'tahun' => 2021, 'jenis' => 'Minibus', 'warna' => 'Putih'],
            ['plat_nomor' => 'B 2345 CDE', 'merk' => 'Honda', 'model' => 'Brio', 'tahun' => 2022, 'jenis' => 'Hatchback', 'warna' => 'Merah'],
            ['plat_nomor' => 'B 3456 EFG', 'merk' => 'Daihatsu', 'model' => 'Gran Max', 'tahun' => 2020, 'jenis' => 'Pick Up', 'warna' => 'Hitam'],
            ['plat_nomor' => 'B 4567 GHI', 'merk' => 'Suzuki', 'model' => 'Ertiga', 'tahun' => 2019, 'jenis' => 'Minibus', 'warna' => 'Abu-abu'],
            ['plat_nomor' => 'B 5678 IJK', 'merk' => 'Mitsubishi', 'model' => 'L300', 'tahun' => 2018, 'jenis' => 'Pick Up', 'warna' => 'Hitam'],
            ['plat_nomor' => 'B 6789 KLM', 'merk' => 'Toyota', 'model' => 'Innova', 'tahun' => 2023, 'jenis' => 'Minibus', 'warna' => 'Hitam'],
            ['plat_nomor' => 'B 7890 MNO', 'merk' => 'Isuzu', 'model' => 'Elf', 'tahun' => 2017, 'jenis' => 'Truk', 'warna' => 'Putih'],
            ['plat_nomor' => 'B 8901 OPQ', 'merk' => 'Hino', 'model' => 'Dutro', 'tahun' => 2020, 'jenis' => 'Truk', 'warna' => 'Hijau'],
            ['plat_nomor' => 'B 9012 QRS', 'merk' => 'Toyota', 'model' => 'Hilux', 'tahun' => 2021, 'jenis' => 'Double Cabin', 'warna' => 'Silver'],
            ['plat_nomor' => 'B 0123 STU', 'merk' => 'Mitsubishi', 'model' => 'Triton', 'tahun' => 2022, 'jenis' => 'Double Cabin', 'warna' => 'Putih'],
            ['plat_nomor' => 'B 1357 VWX', 'merk' => 'Honda', 'model' => 'HR-V', 'tahun' => 2023, 'jenis' => 'SUV', 'warna' => 'Hitam'],
        ];

        $vehicles = [];
        foreach ($vehiclesData as $vData) {
            $vData['company_id'] = $companyId;
            $vData['status'] = 'Tersedia';
            $vehicles[] = Vehicle::create($vData);
        }

        // 2. Data Dokumen Kendaraan (STNK & KIR)
        foreach ($vehicles as $vehicle) {
            // STNK
            VehicleDocument::create([
                'vehicle_id' => $vehicle->id,
                'jenis' => 'STNK',
                'nomor' => 'STNK-' . strtoupper(Str::random(8)),
                'tanggal_expired' => Carbon::now()->addMonths(rand(1, 12))->addDays(rand(1, 30)),
            ]);

            // Pajak Tahunan
            VehicleDocument::create([
                'vehicle_id' => $vehicle->id,
                'jenis' => 'Pajak Tahunan',
                'nomor' => 'PJK-' . strtoupper(Str::random(8)),
                'tanggal_expired' => Carbon::now()->addMonths(rand(1, 6))->addDays(rand(1, 30)),
            ]);

            // Jika truk/pickup, tambahkan KIR
            if (in_array($vehicle->jenis, ['Pick Up', 'Truk'])) {
                VehicleDocument::create([
                    'vehicle_id' => $vehicle->id,
                    'jenis' => 'KIR',
                    'nomor' => 'KIR-' . strtoupper(Str::random(8)),
                    'tanggal_expired' => Carbon::now()->addMonths(rand(1, 5))->addDays(rand(1, 30)),
                ]);
            }
        }

        // 3. Data Bengkel
        $workshopsData = [
            ['nama' => 'Auto2000 Sudirman', 'kategori' => 'resmi', 'telepon' => '021-5551234', 'alamat' => 'Jl. Jend. Sudirman Kav 1', 'catatan' => 'Khusus perawatan Toyota'],
            ['nama' => 'Honda Maju Motor', 'kategori' => 'resmi', 'telepon' => '021-5555678', 'alamat' => 'Jl. Gatot Subroto No 5'],
            ['nama' => 'Bengkel Sejahtera Abadi', 'kategori' => 'umum', 'telepon' => '021-5559999', 'alamat' => 'Jl. Raya Pasar Minggu No 10', 'catatan' => 'Bisa untuk semua merk, langganan truk'],
            ['nama' => 'Maju Jaya AC', 'kategori' => 'spesialis', 'telepon' => '081234567890', 'alamat' => 'Jl. Fatmawati No 12', 'catatan' => 'Spesialis AC Mobil'],
        ];

        $workshops = [];
        foreach ($workshopsData as $wData) {
            $wData['company_id'] = $companyId;
            $workshops[] = Workshop::create($wData);
        }

        // 4. Data Service Records & Items
        // Ambil beberapa user untuk assigned_to
        $users = \App\Models\User::where('company_id', $companyId)->get();

        // Buat beberapa record servis untuk beberapa kendaraan
        for ($i = 0; $i < 5; $i++) {
            $vehicle = $vehicles[array_rand($vehicles)];
            $workshop = $workshops[array_rand($workshops)];
            $user = $users->isNotEmpty() ? $users->random() : null;
            
            $biayaTotal = rand(500000, 3000000);
            $jenisServis = ['rutin', 'perbaikan_berat', 'darurat'][rand(0, 2)];
            
            $service = ServiceRecord::create([
                'company_id' => $companyId,
                'user_id' => $user ? $user->id : null,
                'vehicle_id' => $vehicle->id,
                'workshop_id' => $workshop->id,
                'tanggal' => Carbon::now()->subDays(rand(1, 60)),
                'jenis_servis' => $jenisServis,
                'km' => rand(10000, 50000),
                'biaya' => $biayaTotal,
                'catatan' => 'Servis rutin dan pengecekan umum.',
            ]);

            // Tambahkan item servis
            ServiceItem::create([
                'service_record_id' => $service->id,
                'nama_komponen' => 'Oli Mesin 4L',
                'biaya' => $biayaTotal * 0.4,
            ]);

            ServiceItem::create([
                'service_record_id' => $service->id,
                'nama_komponen' => 'Filter Oli',
                'biaya' => $biayaTotal * 0.1,
            ]);

            ServiceItem::create([
                'service_record_id' => $service->id,
                'nama_komponen' => 'Jasa Servis',
                'biaya' => $biayaTotal * 0.5,
            ]);
        }
    }
}
