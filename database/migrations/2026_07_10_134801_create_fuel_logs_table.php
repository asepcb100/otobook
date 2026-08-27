<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fuel_logs', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained('companies')->cascadeOnDelete();
            $table->foreignUuid('vehicle_id')->constrained('vehicles')->cascadeOnDelete();
            $table->foreignUuid('fuel_type_id')->nullable()->constrained('fuel_types')->nullOnDelete();
            $table->foreignUuid('user_id')->nullable()->constrained('users')->nullOnDelete();
            
            $table->date('tanggal');
            $table->decimal('liter', 8, 2)->default(0); // bisa desimal, contoh: 12.5 liter
            $table->integer('harga_per_liter')->default(0); // snapshot harga saat itu
            $table->integer('total_biaya')->default(0);
            
            $table->integer('km')->default(0);
            $table->string('lokasi_spbu')->nullable();
            $table->string('foto_struk')->nullable();
            $table->text('catatan')->nullable();
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fuel_logs');
    }
};
