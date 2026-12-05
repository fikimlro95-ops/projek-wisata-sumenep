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
        Schema::table('destinations', function (Blueprint $table) {
            $table->text('maps_url')->nullable()->after('lng');
            $table->text('navigasi_url')->nullable()->after('maps_url');
            $table->string('status_koordinat')->nullable()->after('navigasi_url');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('destinations', function (Blueprint $table) {
            $table->dropColumn(['maps_url', 'navigasi_url', 'status_koordinat']);
        });
    }
};
