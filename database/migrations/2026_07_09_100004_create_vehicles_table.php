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
        Schema::create('vehicles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('plat_nomor')->unique();
            $table->string('merk');
            $table->string('model');
            $table->integer('tahun');
            $table->string('jenis'); // Truk, Pick Up, Minibus, dll.
            $table->string('status')->default('Tersedia'); // Tersedia, Digunakan, Di Bengkel
            $table->string('foto')->nullable();
            $table->text('catatan')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
