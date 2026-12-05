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
        Schema::table('partners', function (Blueprint $table) {
            $table->string('bankName', 100)->nullable()->after('description');
            $table->string('bankAccountNumber', 100)->nullable()->after('bankName');
            $table->string('bankAccountName', 255)->nullable()->after('bankAccountNumber');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('partners', function (Blueprint $table) {
            $table->dropColumn(['bankName', 'bankAccountNumber', 'bankAccountName']);
        });
    }
};
