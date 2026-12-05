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
        Schema::create('withdrawals', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('partnerId');
            $table->string('referenceCode')->unique();
            $table->integer('amount');
            $table->integer('adminFee')->default(0);
            $table->integer('netAmount');
            $table->string('bankName');
            $table->string('bankAccountNumber');
            $table->string('bankAccountName');
            $table->string('status')->default('SUCCESS'); // SUCCESS, PENDING, FAILED
            $table->text('notes')->nullable();
            $table->timestamp('disbursedAt')->nullable();
            $table->timestamps();

            $table->foreign('partnerId')->references('id')->on('partners')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('withdrawals');
    }
};
