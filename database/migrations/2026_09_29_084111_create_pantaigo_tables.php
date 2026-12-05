<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('partners', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('ownerName');
            $table->string('email');
            $table->string('phone');
            $table->string('location');
            $table->text('description');
            $table->string('status')->default('PENDING'); // enum PartnerStatus
            $table->float('rating')->default(0);
            $table->string('documentUrl')->nullable();
            $table->string('logoColor')->default('#087E8B');
            $table->timestamps(); // joinedAt and updatedAt
        });

        Schema::create('destinations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('city');
            $table->string('province');
            $table->string('island');
            $table->text('description');
            $table->string('image');
            $table->float('rating')->default(4.5);
            $table->integer('reviewCount')->default(0);
            $table->float('lat');
            $table->float('lng');
            $table->timestamps();
        });

        Schema::create('activities', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('category');
            $table->text('description');
            $table->integer('price');
            $table->integer('durationMin');
            $table->integer('capacityPerSlot');
            $table->integer('minParticipants')->default(1);
            $table->float('rating')->default(0);
            $table->integer('reviewCount')->default(0);
            $table->json('images');
            $table->json('includes');
            $table->json('safety');
            $table->string('badge')->nullable();
            $table->boolean('isFeatured')->default(false);
            $table->uuid('partnerId');
            $table->uuid('destinationId');
            $table->timestamps(); // createdAt
            
            $table->foreign('partnerId')->references('id')->on('partners')->onDelete('cascade');
            $table->foreign('destinationId')->references('id')->on('destinations')->onDelete('cascade');
        });

        Schema::create('schedules', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('activityId');
            $table->string('date'); // YYYY-MM-DD
            $table->string('time'); // HH:mm
            $table->integer('capacity');
            $table->integer('booked')->default(0);
            $table->integer('price')->nullable();
            $table->string('status')->default('AVAILABLE');
            $table->timestamps();

            $table->foreign('activityId')->references('id')->on('activities')->onDelete('cascade');
            $table->unique(['activityId', 'date', 'time']);
        });

        Schema::create('bookings', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('code')->unique();
            $table->uuid('userId');
            $table->uuid('activityId');
            $table->string('date');
            $table->string('time');
            $table->integer('participants');
            $table->string('contactName');
            $table->string('contactPhone');
            $table->string('contactEmail');
            $table->text('notes')->nullable();
            $table->boolean('insurance')->default(false);
            $table->integer('amount');
            $table->integer('adminFee')->default(3000);
            $table->integer('insuranceFee')->default(0);
            $table->integer('total');
            $table->string('status')->default('PENDING_PAYMENT');
            $table->timestamp('checkedInAt')->nullable();
            $table->timestamps();

            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('activityId')->references('id')->on('activities')->onDelete('cascade');
        });

        Schema::create('booking_participants', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('bookingId');
            $table->string('name');
            $table->string('phone')->nullable();
            $table->timestamps();

            $table->foreign('bookingId')->references('id')->on('bookings')->onDelete('cascade');
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('bookingId')->unique();
            $table->string('method');
            $table->string('vaNumber')->nullable();
            $table->text('qrPayload')->nullable();
            $table->integer('amount');
            $table->string('status')->default('PENDING');
            $table->string('reference')->unique();
            $table->timestamp('expiresAt')->nullable();
            $table->timestamp('paidAt')->nullable();
            $table->timestamps();

            $table->foreign('bookingId')->references('id')->on('bookings')->onDelete('cascade');
        });

        Schema::create('tickets', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('bookingId')->unique();
            $table->string('ticketCode')->unique();
            $table->text('qrPayload');
            $table->string('status')->default('ACTIVE');
            $table->timestamp('issuedAt')->nullable();
            $table->timestamps();

            $table->foreign('bookingId')->references('id')->on('bookings')->onDelete('cascade');
        });

        Schema::create('reviews', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('activityId');
            $table->uuid('userId');
            $table->uuid('bookingId')->nullable()->unique();
            $table->integer('rating');
            $table->text('comment');
            $table->json('photos');
            $table->timestamps();

            $table->foreign('activityId')->references('id')->on('activities')->onDelete('cascade');
            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('bookingId')->references('id')->on('bookings')->onDelete('set null');
        });

        Schema::create('refunds', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('bookingId');
            $table->uuid('userId');
            $table->string('reason');
            $table->text('detail');
            $table->integer('amount');
            $table->string('status')->default('PENDING');
            $table->timestamp('resolvedAt')->nullable();
            $table->timestamps();

            $table->foreign('bookingId')->references('id')->on('bookings')->onDelete('cascade');
            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
        });

        Schema::create('favorites', function (Blueprint $table) {
            $table->uuid('userId');
            $table->uuid('activityId');
            $table->timestamps();

            $table->primary(['userId', 'activityId']);
            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('activityId')->references('id')->on('activities')->onDelete('cascade');
        });

        Schema::create('notifications', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('userId');
            $table->string('title');
            $table->text('body');
            $table->string('type')->default('info');
            $table->boolean('read')->default(false);
            $table->timestamps();

            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('favorites');
        Schema::dropIfExists('refunds');
        Schema::dropIfExists('reviews');
        Schema::dropIfExists('tickets');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('booking_participants');
        Schema::dropIfExists('bookings');
        Schema::dropIfExists('schedules');
        Schema::dropIfExists('activities');
        Schema::dropIfExists('destinations');
        Schema::dropIfExists('partners');
    }
};
