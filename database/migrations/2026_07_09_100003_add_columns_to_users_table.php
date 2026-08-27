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
        Schema::table('users', function (Blueprint $table) {
            $table->string('whatsapp')->nullable()->after('email');
            $table->string('image_avatar')->nullable()->after('whatsapp');
            $table->foreignUuid('role_id')->nullable()->after('image_avatar')
                  ->constrained('roles')->nullOnDelete();
            $table->foreignUuid('company_id')->nullable()->after('role_id')
                  ->constrained('companies')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['company_id']);
            $table->dropForeign(['role_id']);
            $table->dropColumn(['whatsapp', 'image_avatar', 'role_id', 'company_id']);
        });
    }
};
