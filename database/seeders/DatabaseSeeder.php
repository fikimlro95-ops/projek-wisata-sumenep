<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $json = file_get_contents(storage_path('app/seed.json'));
        $data = json_decode($json, true);

        // 1. Users
        foreach ($data['users'] ?? [] as $user) {
            DB::table('users')->insert([
                'id' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
                'phone' => $user['phone'],
                'password' => Hash::make($user['password']),
                'role' => $user['role'],
                'avatarColor' => $user['avatarColor'],
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // 2. Partners
        foreach ($data['partners'] ?? [] as $partner) {
            DB::table('partners')->insert([
                'id' => $partner['id'],
                'slug' => $partner['slug'],
                'name' => $partner['name'],
                'ownerName' => $partner['ownerName'],
                'email' => $partner['email'],
                'phone' => $partner['phone'],
                'location' => $partner['location'],
                'description' => $partner['description'],
                'status' => $partner['status'],
                'rating' => $partner['rating'],
                'documentUrl' => $partner['documentUrl'] ?? null,
                'logoColor' => $partner['logoColor'],
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // 3. Destinations
        foreach ($data['destinations'] ?? [] as $dest) {
            DB::table('destinations')->insert([
                'id' => $dest['id'],
                'slug' => $dest['slug'],
                'name' => $dest['name'],
                'city' => $dest['city'],
                'province' => $dest['province'],
                'island' => $dest['island'],
                'description' => $dest['description'],
                'image' => $dest['image'],
                'rating' => $dest['rating'],
                'reviewCount' => $dest['reviewCount'],
                'lat' => $dest['lat'],
                'lng' => $dest['lng'],
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // 4. Activities
        foreach ($data['activities'] ?? [] as $act) {
            DB::table('activities')->insert([
                'id' => $act['id'],
                'slug' => $act['slug'],
                'name' => $act['name'],
                'category' => $act['category'],
                'description' => $act['description'],
                'price' => $act['price'],
                'durationMin' => $act['durationMin'],
                'capacityPerSlot' => $act['capacityPerSlot'],
                'minParticipants' => $act['minParticipants'],
                'rating' => $act['rating'],
                'reviewCount' => $act['reviewCount'],
                'images' => json_encode($act['images']),
                'includes' => json_encode($act['includes']),
                'safety' => json_encode($act['safety']),
                'badge' => $act['badge'],
                'isFeatured' => $act['isFeatured'] ? 1 : 0,
                'partnerId' => $act['partnerId'],
                'destinationId' => $act['destinationId'],
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // 5. Bookings
        foreach ($data['bookings'] ?? [] as $booking) {
            DB::table('bookings')->insert([
                'id' => $booking['id'],
                'code' => $booking['code'],
                'userId' => $booking['userId'],
                'activityId' => $booking['activityId'],
                'date' => $booking['date'],
                'time' => $booking['time'],
                'participants' => $booking['participants'],
                'contactName' => $booking['contactName'],
                'contactPhone' => $booking['contactPhone'],
                'contactEmail' => $booking['contactEmail'],
                'notes' => $booking['notes'] ?? null,
                'insurance' => $booking['insurance'] ? 1 : 0,
                'amount' => $booking['amount'],
                'adminFee' => $booking['adminFee'],
                'insuranceFee' => $booking['insuranceFee'],
                'total' => $booking['total'],
                'status' => $booking['status'],
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // 6. Refunds
        foreach ($data['refunds'] ?? [] as $refund) {
            DB::table('refunds')->insert([
                'id' => $refund['id'],
                'bookingId' => $refund['bookingId'],
                'userId' => $refund['userId'],
                'reason' => $refund['reason'],
                'detail' => $refund['detail'],
                'amount' => $refund['amount'],
                'status' => $refund['status'],
                'resolvedAt' => $refund['resolvedAt'] ? Carbon::parse($refund['resolvedAt']) : null,
                'created_at' => $refund['createdAt'] ? Carbon::parse($refund['createdAt']) : Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }
    }
}
