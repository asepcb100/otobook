<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vehicle_document_images', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('vehicle_document_id');
            $table->string('path');
            $table->boolean('is_utama')->default(false);
            $table->timestamps();

            $table->foreign('vehicle_document_id')->references('id')->on('vehicle_documents')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vehicle_document_images');
    }
};
