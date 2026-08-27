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
        Schema::create('service_records', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained()->onDelete('cascade');
            $table->foreignUuid('vehicle_id')->constrained()->onDelete('cascade');
            $table->foreignUuid('workshop_id')->nullable()->constrained()->onDelete('set null');
            $table->date('tanggal');
            $table->enum('jenis_servis', ['rutin', 'perbaikan_berat', 'darurat'])->default('rutin');
            $table->integer('km');
            $table->decimal('biaya', 15, 2)->default(0);
            $table->text('catatan')->nullable();
            $table->json('file_notas')->nullable();
            $table->date('garansi_sampai')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('service_records');
    }
};
