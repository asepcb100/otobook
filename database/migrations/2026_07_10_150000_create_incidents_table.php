<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::dropIfExists('incidents');
        Schema::create('incidents', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('vehicle_id')->constrained('vehicles')->onDelete('cascade');
            $table->foreignUuid('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->date('tanggal_kejadian');
            $table->string('lokasi')->nullable();
            $table->string('jenis_insiden')->default('kecelakaan'); // kecelakaan, kerusakan_ringan, tilang, lain_lain
            $table->string('keparahan')->default('ringan'); // ringan, sedang, berat
            $table->text('deskripsi')->nullable();
            $table->string('status_klaim')->default('tidak_diklaim'); // tidak_diklaim, diajukan, diproses, selesai, ditolak
            $table->decimal('biaya_kerugian', 15, 2)->nullable();
            $table->json('foto')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('incidents');
    }
};
