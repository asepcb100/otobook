<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Changing enum to varchar via raw SQL is safer in Laravel when DBAL isn't present
        DB::statement("ALTER TABLE service_records MODIFY jenis_servis VARCHAR(255) DEFAULT 'rutin'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // 
    }
};
