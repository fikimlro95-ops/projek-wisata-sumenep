<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Partner;
use App\Models\Destination;
use App\Models\Activity;
use App\Models\Schedule;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

echo "=== MEMULAI SEEDING 24 WAHANA & DESTINASI SUMENEP ===" . PHP_EOL;

// 1. DATA USER & PARTNER
$partners = [];

// #1: Balai Pelestari Keraton & Museum Sumenep
$user_1 = User::updateOrCreate(
    ['email' => 'mitra.keraton@pantaigo.id'],
    [
        'name' => 'R.P. Abdurrahman (Balai Pelestari Keraton & Museum Sumenep)',
        'phone' => '081234567001',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_1 = Partner::updateOrCreate(
    ['email' => 'mitra.keraton@pantaigo.id'],
    [
        'slug' => Str::slug('Balai Pelestari Keraton & Museum Sumenep'),
        'name' => 'Balai Pelestari Keraton & Museum Sumenep',
        'ownerName' => 'R.P. Abdurrahman',
        'phone' => '081234567001',
        'location' => 'Kec. Kota, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Keraton Sumenep & Museum Keraton di Kec. Kota, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #1 siap: mitra.keraton@pantaigo.id" . PHP_EOL;


// #2: Pengelola Cagar Budaya Taman Sare
$user_2 = User::updateOrCreate(
    ['email' => 'mitra.tamansare@pantaigo.id'],
    [
        'name' => 'Siti Maryam (Pengelola Cagar Budaya Taman Sare)',
        'phone' => '081234567002',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_2 = Partner::updateOrCreate(
    ['email' => 'mitra.tamansare@pantaigo.id'],
    [
        'slug' => Str::slug('Pengelola Cagar Budaya Taman Sare'),
        'name' => 'Pengelola Cagar Budaya Taman Sare',
        'ownerName' => 'Siti Maryam',
        'phone' => '081234567002',
        'location' => 'Kec. Kota, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Taman Sare (Tamansari) di Kec. Kota, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #2 siap: mitra.tamansare@pantaigo.id" . PHP_EOL;


// #3: Ta'mir & Pemandu Religi Masjid Jami'
$user_3 = User::updateOrCreate(
    ['email' => 'mitra.masjidjami@pantaigo.id'],
    [
        'name' => 'K.H. Zainal Arifin (Ta'mir & Pemandu Religi Masjid Jami')',
        'phone' => '081234567003',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_3 = Partner::updateOrCreate(
    ['email' => 'mitra.masjidjami@pantaigo.id'],
    [
        'slug' => Str::slug('Ta'mir & Pemandu Religi Masjid Jami''),
        'name' => 'Ta'mir & Pemandu Religi Masjid Jami'',
        'ownerName' => 'K.H. Zainal Arifin',
        'phone' => '081234567003',
        'location' => 'Kec. Kota, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Masjid Jami' Sumenep di Kec. Kota, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #3 siap: mitra.masjidjami@pantaigo.id" . PHP_EOL;


// #4: Paguyuban Rekreasi Alun-alun Sumenep
$user_4 = User::updateOrCreate(
    ['email' => 'mitra.alunalun@pantaigo.id'],
    [
        'name' => 'Herman Susanto (Paguyuban Rekreasi Alun-alun Sumenep)',
        'phone' => '081234567004',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_4 = Partner::updateOrCreate(
    ['email' => 'mitra.alunalun@pantaigo.id'],
    [
        'slug' => Str::slug('Paguyuban Rekreasi Alun-alun Sumenep'),
        'name' => 'Paguyuban Rekreasi Alun-alun Sumenep',
        'ownerName' => 'Herman Susanto',
        'phone' => '081234567004',
        'location' => 'Kec. Kota, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Alun-alun Sumenep di Kec. Kota, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #4 siap: mitra.alunalun@pantaigo.id" . PHP_EOL;


// #5: Yayasan Pengelola Makam Asta Tinggi
$user_5 = User::updateOrCreate(
    ['email' => 'mitra.astatinggi@pantaigo.id'],
    [
        'name' => 'R.B. Mukhlis (Yayasan Pengelola Makam Asta Tinggi)',
        'phone' => '081234567005',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_5 = Partner::updateOrCreate(
    ['email' => 'mitra.astatinggi@pantaigo.id'],
    [
        'slug' => Str::slug('Yayasan Pengelola Makam Asta Tinggi'),
        'name' => 'Yayasan Pengelola Makam Asta Tinggi',
        'ownerName' => 'R.B. Mukhlis',
        'phone' => '081234567005',
        'location' => 'Kec. Kota, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Asta Tinggi (Makam Raja-raja Sumenep) di Kec. Kota, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #5 siap: mitra.astatinggi@pantaigo.id" . PHP_EOL;


// #6: Kalianget Heritage Community
$user_6 = User::updateOrCreate(
    ['email' => 'mitra.kotatua@pantaigo.id'],
    [
        'name' => 'Budi Hartono (Kalianget Heritage Community)',
        'phone' => '081234567006',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_6 = Partner::updateOrCreate(
    ['email' => 'mitra.kotatua@pantaigo.id'],
    [
        'slug' => Str::slug('Kalianget Heritage Community'),
        'name' => 'Kalianget Heritage Community',
        'ownerName' => 'Budi Hartono',
        'phone' => '081234567006',
        'location' => 'Kec. Kalianget, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Kota Tua Kalianget & Pabrik Garam di Kec. Kalianget, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #6 siap: mitra.kotatua@pantaigo.id" . PHP_EOL;


// #7: Pengelola Wisata Rekreasi Lososa
$user_7 = User::updateOrCreate(
    ['email' => 'mitra.lososa@pantaigo.id'],
    [
        'name' => 'Drs. Hendro Wibowo (Pengelola Wisata Rekreasi Lososa)',
        'phone' => '081234567007',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_7 = Partner::updateOrCreate(
    ['email' => 'mitra.lososa@pantaigo.id'],
    [
        'slug' => Str::slug('Pengelola Wisata Rekreasi Lososa'),
        'name' => 'Pengelola Wisata Rekreasi Lososa',
        'ownerName' => 'Drs. Hendro Wibowo',
        'phone' => '081234567007',
        'location' => 'Kec. Kalianget, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Taman Lososa (Pemandian & Kolam Renang) di Kec. Kalianget, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #7 siap: mitra.lososa@pantaigo.id" . PHP_EOL;


// #8: Paguyuban Empu Keris Aeng Tong-tong
$user_8 = User::updateOrCreate(
    ['email' => 'mitra.aengtongtong@pantaigo.id'],
    [
        'name' => 'Empu Sanusi (Paguyuban Empu Keris Aeng Tong-tong)',
        'phone' => '081234567008',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_8 = Partner::updateOrCreate(
    ['email' => 'mitra.aengtongtong@pantaigo.id'],
    [
        'slug' => Str::slug('Paguyuban Empu Keris Aeng Tong-tong'),
        'name' => 'Paguyuban Empu Keris Aeng Tong-tong',
        'ownerName' => 'Empu Sanusi',
        'phone' => '081234567008',
        'location' => 'Kec. Saronggi, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Desa Wisata Keris Aeng Tong-tong di Kec. Saronggi, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #8 siap: mitra.aengtongtong@pantaigo.id" . PHP_EOL;


// #9: Pokdarwis Pantai Slopeng
$user_9 = User::updateOrCreate(
    ['email' => 'mitra.slopeng@pantaigo.id'],
    [
        'name' => 'Supriyadi (Pokdarwis Pantai Slopeng)',
        'phone' => '081234567009',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_9 = Partner::updateOrCreate(
    ['email' => 'mitra.slopeng@pantaigo.id'],
    [
        'slug' => Str::slug('Pokdarwis Pantai Slopeng'),
        'name' => 'Pokdarwis Pantai Slopeng',
        'ownerName' => 'Supriyadi',
        'phone' => '081234567009',
        'location' => 'Kec. Dasuk, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pantai Slopeng di Kec. Dasuk, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #9 siap: mitra.slopeng@pantaigo.id" . PHP_EOL;


// #10: Pokdarwis Pantai Lombang
$user_10 = User::updateOrCreate(
    ['email' => 'mitra.lombang@pantaigo.id'],
    [
        'name' => 'H. Ahmad Fauzi (Pokdarwis Pantai Lombang)',
        'phone' => '081234567010',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_10 = Partner::updateOrCreate(
    ['email' => 'mitra.lombang@pantaigo.id'],
    [
        'slug' => Str::slug('Pokdarwis Pantai Lombang'),
        'name' => 'Pokdarwis Pantai Lombang',
        'ownerName' => 'H. Ahmad Fauzi',
        'phone' => '081234567010',
        'location' => 'Kec. Batang-Batang, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pantai Lombang di Kec. Batang-Batang, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #10 siap: mitra.lombang@pantaigo.id" . PHP_EOL;


// #11: Komunitas Budaya Kasur Pasir Lombang
$user_11 = User::updateOrCreate(
    ['email' => 'mitra.kampungpasir@pantaigo.id'],
    [
        'name' => 'Mulyadi (Komunitas Budaya Kasur Pasir Lombang)',
        'phone' => '081234567011',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_11 = Partner::updateOrCreate(
    ['email' => 'mitra.kampungpasir@pantaigo.id'],
    [
        'slug' => Str::slug('Komunitas Budaya Kasur Pasir Lombang'),
        'name' => 'Komunitas Budaya Kasur Pasir Lombang',
        'ownerName' => 'Mulyadi',
        'phone' => '081234567011',
        'location' => 'Kec. Batang-Batang, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Kampung Pasir Lombang (Ranjang Pasir) di Kec. Batang-Batang, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #11 siap: mitra.kampungpasir@pantaigo.id" . PHP_EOL;


// #12: Pengelola Wisata Bukit Panjalin
$user_12 = User::updateOrCreate(
    ['email' => 'mitra.panjalin@pantaigo.id'],
    [
        'name' => 'Sukardi (Pengelola Wisata Bukit Panjalin)',
        'phone' => '081234567012',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_12 = Partner::updateOrCreate(
    ['email' => 'mitra.panjalin@pantaigo.id'],
    [
        'slug' => Str::slug('Pengelola Wisata Bukit Panjalin'),
        'name' => 'Pengelola Wisata Bukit Panjalin',
        'ownerName' => 'Sukardi',
        'phone' => '081234567012',
        'location' => 'Kec. Batu Putih, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Bukit Panjalin (Bukit Kapur) di Kec. Batu Putih, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #12 siap: mitra.panjalin@pantaigo.id" . PHP_EOL;


// #13: Pokdarwis Bukit Tinggi Daramsita
$user_13 = User::updateOrCreate(
    ['email' => 'mitra.daramsita@pantaigo.id'],
    [
        'name' => 'Wahyu Hidayat (Pokdarwis Bukit Tinggi Daramsita)',
        'phone' => '081234567013',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_13 = Partner::updateOrCreate(
    ['email' => 'mitra.daramsita@pantaigo.id'],
    [
        'slug' => Str::slug('Pokdarwis Bukit Tinggi Daramsita'),
        'name' => 'Pokdarwis Bukit Tinggi Daramsita',
        'ownerName' => 'Wahyu Hidayat',
        'phone' => '081234567013',
        'location' => 'Kec. Lenteng, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Bukit Tinggi Daramsita di Kec. Lenteng, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #13 siap: mitra.daramsita@pantaigo.id" . PHP_EOL;


// #14: Giligenting Bahari Tour
$user_14 = User::updateOrCreate(
    ['email' => 'mitra.sembilan@pantaigo.id'],
    [
        'name' => 'Bambang Irawan (Giligenting Bahari Tour)',
        'phone' => '081234567014',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_14 = Partner::updateOrCreate(
    ['email' => 'mitra.sembilan@pantaigo.id'],
    [
        'slug' => Str::slug('Giligenting Bahari Tour'),
        'name' => 'Giligenting Bahari Tour',
        'ownerName' => 'Bambang Irawan',
        'phone' => '081234567014',
        'location' => 'Kec. Giligenting, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pantai Sembilan (Giligenting) di Kec. Giligenting, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #14 siap: mitra.sembilan@pantaigo.id" . PHP_EOL;


// #15: Giliyang Oxygen Tour
$user_15 = User::updateOrCreate(
    ['email' => 'mitra.giliyang@pantaigo.id'],
    [
        'name' => 'M. Mansur (Giliyang Oxygen Tour)',
        'phone' => '081234567015',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_15 = Partner::updateOrCreate(
    ['email' => 'mitra.giliyang@pantaigo.id'],
    [
        'slug' => Str::slug('Giliyang Oxygen Tour'),
        'name' => 'Giliyang Oxygen Tour',
        'ownerName' => 'M. Mansur',
        'phone' => '081234567015',
        'location' => 'Kec. Dungkek, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pulau Giliyang (Gili Iyang) - Oksigen Murni di Kec. Dungkek, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #15 siap: mitra.giliyang@pantaigo.id" . PHP_EOL;


// #16: Pokdarwis Pantai Ropet Giliyang
$user_16 = User::updateOrCreate(
    ['email' => 'mitra.ropet@pantaigo.id'],
    [
        'name' => 'Achmad Subroto (Pokdarwis Pantai Ropet Giliyang)',
        'phone' => '081234567016',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_16 = Partner::updateOrCreate(
    ['email' => 'mitra.ropet@pantaigo.id'],
    [
        'slug' => Str::slug('Pokdarwis Pantai Ropet Giliyang'),
        'name' => 'Pokdarwis Pantai Ropet Giliyang',
        'ownerName' => 'Achmad Subroto',
        'phone' => '081234567016',
        'location' => 'Kec. Dungkek, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pantai Ropet (Giliyang) di Kec. Dungkek, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #16 siap: mitra.ropet@pantaigo.id" . PHP_EOL;


// #17: Batu Cangge Adventure
$user_17 = User::updateOrCreate(
    ['email' => 'mitra.batucangge@pantaigo.id'],
    [
        'name' => 'Lukman Hakim (Batu Cangge Adventure)',
        'phone' => '081234567017',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_17 = Partner::updateOrCreate(
    ['email' => 'mitra.batucangge@pantaigo.id'],
    [
        'slug' => Str::slug('Batu Cangge Adventure'),
        'name' => 'Batu Cangge Adventure',
        'ownerName' => 'Lukman Hakim',
        'phone' => '081234567017',
        'location' => 'Kec. Dungkek, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pantai Batu Cangge (Giliyang) di Kec. Dungkek, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #17 siap: mitra.batucangge@pantaigo.id" . PHP_EOL;


// #18: Pemandu Geowisata Gua Air Giliyang
$user_18 = User::updateOrCreate(
    ['email' => 'mitra.guaair@pantaigo.id'],
    [
        'name' => 'Haris Munandar (Pemandu Geowisata Gua Air Giliyang)',
        'phone' => '081234567018',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_18 = Partner::updateOrCreate(
    ['email' => 'mitra.guaair@pantaigo.id'],
    [
        'slug' => Str::slug('Pemandu Geowisata Gua Air Giliyang'),
        'name' => 'Pemandu Geowisata Gua Air Giliyang',
        'ownerName' => 'Haris Munandar',
        'phone' => '081234567018',
        'location' => 'Kec. Dungkek, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Gua Air (Giliyang) di Kec. Dungkek, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #18 siap: mitra.guaair@pantaigo.id" . PHP_EOL;


// #19: Geowisata Gua Sarepa
$user_19 = User::updateOrCreate(
    ['email' => 'mitra.guasarepa@pantaigo.id'],
    [
        'name' => 'Zainuddin (Geowisata Gua Sarepa)',
        'phone' => '081234567019',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_19 = Partner::updateOrCreate(
    ['email' => 'mitra.guasarepa@pantaigo.id'],
    [
        'slug' => Str::slug('Geowisata Gua Sarepa'),
        'name' => 'Geowisata Gua Sarepa',
        'ownerName' => 'Zainuddin',
        'phone' => '081234567019',
        'location' => 'Kec. Dungkek, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Gua Sarepa (Giliyang) di Kec. Dungkek, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #19 siap: mitra.guasarepa@pantaigo.id" . PHP_EOL;


// #20: Museum Fosil Bahari Giliyang
$user_20 = User::updateOrCreate(
    ['email' => 'mitra.fosilpaus@pantaigo.id'],
    [
        'name' => 'Mahfud (Museum Fosil Bahari Giliyang)',
        'phone' => '081234567020',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_20 = Partner::updateOrCreate(
    ['email' => 'mitra.fosilpaus@pantaigo.id'],
    [
        'slug' => Str::slug('Museum Fosil Bahari Giliyang'),
        'name' => 'Museum Fosil Bahari Giliyang',
        'ownerName' => 'Mahfud',
        'phone' => '081234567020',
        'location' => 'Kec. Dungkek, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Fosil Ikan Paus (Giliyang) di Kec. Dungkek, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #20 siap: mitra.fosilpaus@pantaigo.id" . PHP_EOL;


// #21: Gili Labak Marine Adventure
$user_21 = User::updateOrCreate(
    ['email' => 'mitra.gililabak@pantaigo.id'],
    [
        'name' => 'Kholilurrahman (Gili Labak Marine Adventure)',
        'phone' => '081234567021',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_21 = Partner::updateOrCreate(
    ['email' => 'mitra.gililabak@pantaigo.id'],
    [
        'slug' => Str::slug('Gili Labak Marine Adventure'),
        'name' => 'Gili Labak Marine Adventure',
        'ownerName' => 'Kholilurrahman',
        'phone' => '081234567021',
        'location' => 'Kec. Talango, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pulau Gili Labak di Kec. Talango, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #21 siap: mitra.gililabak@pantaigo.id" . PHP_EOL;


// #22: Kangean Island Explorer
$user_22 = User::updateOrCreate(
    ['email' => 'mitra.kangean@pantaigo.id'],
    [
        'name' => 'Rizal Fahmi (Kangean Island Explorer)',
        'phone' => '081234567022',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_22 = Partner::updateOrCreate(
    ['email' => 'mitra.kangean@pantaigo.id'],
    [
        'slug' => Str::slug('Kangean Island Explorer'),
        'name' => 'Kangean Island Explorer',
        'ownerName' => 'Rizal Fahmi',
        'phone' => '081234567022',
        'location' => 'Kec. Arjasa, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pulau Kangean (Arjasa) di Kec. Arjasa, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #22 siap: mitra.kangean@pantaigo.id" . PHP_EOL;


// #23: Sapeken Marine Eco-Tour
$user_23 = User::updateOrCreate(
    ['email' => 'mitra.sapeken@pantaigo.id'],
    [
        'name' => 'Faris Alatas (Sapeken Marine Eco-Tour)',
        'phone' => '081234567023',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_23 = Partner::updateOrCreate(
    ['email' => 'mitra.sapeken@pantaigo.id'],
    [
        'slug' => Str::slug('Sapeken Marine Eco-Tour'),
        'name' => 'Sapeken Marine Eco-Tour',
        'ownerName' => 'Faris Alatas',
        'phone' => '081234567023',
        'location' => 'Kec. Sapeken, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pulau Sapeken (Pantai Saur) di Kec. Sapeken, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #23 siap: mitra.sapeken@pantaigo.id" . PHP_EOL;


// #24: Masalembu Deep Sea Diving
$user_24 = User::updateOrCreate(
    ['email' => 'mitra.masalembu@pantaigo.id'],
    [
        'name' => 'Kapten Baharuddin (Masalembu Deep Sea Diving)',
        'phone' => '081234567024',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_24 = Partner::updateOrCreate(
    ['email' => 'mitra.masalembu@pantaigo.id'],
    [
        'slug' => Str::slug('Masalembu Deep Sea Diving'),
        'name' => 'Masalembu Deep Sea Diving',
        'ownerName' => 'Kapten Baharuddin',
        'phone' => '081234567024',
        'location' => 'Kec. Masalembu, Sumenep, Madura',
        'description' => 'Operator dan pengelola resmi wisata Pulau Masalembu di Kec. Masalembu, Sumenep, Madura.',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '#FF8A3D',
    ]
);
echo "Mitra #24 siap: mitra.masalembu@pantaigo.id" . PHP_EOL;


// 2. DATA DESTINASI (LENGKAP DENGAN KOORDINAT LAT/LNG)


$dest_1 = Destination::updateOrCreate(
    ['slug' => 'wisata-keraton-sumenep-dan-museum-keraton'],
    [
        'name' => 'Keraton Sumenep & Museum Keraton',
        'city' => 'Sumenep (Kota)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Istana bekas kerajaan Sumenep; museum menyimpan pusaka, perabot kerajaan, dan daftar raja & bupati Sumenep. Arsitektur campuran Jawa, Eropa, Tionghoa. (Tips: Ikon utama kota; mudah dicapai dengan jalan kaki dari alun-alun)',
        'image' => 'https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 62,
        'lat' => -7.0062,
        'lng' => 113.8655,
    ]
);
echo "Destinasi #1 siap: Keraton Sumenep & Museum Keraton (-7.0062, 113.8655)" . PHP_EOL;


$dest_2 = Destination::updateOrCreate(
    ['slug' => 'wisata-taman-sare-tamansari'],
    [
        'name' => 'Taman Sare (Tamansari)',
        'city' => 'Sumenep (Kota)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Kolam/taman bersejarah di area belakang Keraton, populer untuk foto. (Tips: Satu kawasan dengan Keraton)',
        'image' => 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 74,
        'lat' => -7.0075,
        'lng' => 113.866,
    ]
);
echo "Destinasi #2 siap: Taman Sare (Tamansari) (-7.0075, 113.866)" . PHP_EOL;


$dest_3 = Destination::updateOrCreate(
    ['slug' => 'wisata-masjid-jami-sumenep'],
    [
        'name' => 'Masjid Jami' Sumenep',
        'city' => 'Sumenep (Kota)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Masjid agung bersejarah dengan perpaduan arsitektur Jawa, Tiongkok, dan Eropa; destinasi religi terdekat dari pusat kota. (Tips: Dekat alun-alun dan Keraton; jaga adab berpakaian)',
        'image' => 'https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 86,
        'lat' => -7.006,
        'lng' => 113.861,
    ]
);
echo "Destinasi #3 siap: Masjid Jami' Sumenep (-7.006, 113.861)" . PHP_EOL;


$dest_4 = Destination::updateOrCreate(
    ['slug' => 'wisata-alun-alun-sumenep'],
    [
        'name' => 'Alun-alun Sumenep',
        'city' => 'Sumenep (Kota)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Ruang terbuka kota di dekat Keraton dan Masjid Jami\'; tempat bersantai dan jajan malam. (Tips: Titik awal city tour dalam kota)',
        'image' => 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 98,
        'lat' => -7.0058,
        'lng' => 113.8632,
    ]
);
echo "Destinasi #4 siap: Alun-alun Sumenep (-7.0058, 113.8632)" . PHP_EOL;


$dest_5 = Destination::updateOrCreate(
    ['slug' => 'wisata-asta-tinggi-makam-raja-raja-sumenep'],
    [
        'name' => 'Asta Tinggi (Makam Raja-raja Sumenep)',
        'city' => 'Sumenep (Kota)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Kompleks pemakaman raja dan bangsawan Sumenep di area perbukitan; tujuan ziarah. (Tips: Jaga adab ziarah; koordinat perkiraan)',
        'image' => 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 110,
        'lat' => -6.999,
        'lng' => 113.883,
    ]
);
echo "Destinasi #5 siap: Asta Tinggi (Makam Raja-raja Sumenep) (-6.999, 113.883)" . PHP_EOL;


$dest_6 = Destination::updateOrCreate(
    ['slug' => 'wisata-kota-tua-kalianget-dan-pabrik-garam'],
    [
        'name' => 'Kota Tua Kalianget & Pabrik Garam',
        'city' => 'Sumenep (Kalianget)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Kawasan peninggalan era kolonial: bangunan tua, bekas pabrik/gudang garam, dan hamparan tambak garam. (Tips: Gerbang pelabuhan ke pulau-pulau (Pelabuhan Kalianget))',
        'image' => 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 122,
        'lat' => -7.0535,
        'lng' => 113.9285,
    ]
);
echo "Destinasi #6 siap: Kota Tua Kalianget & Pabrik Garam (-7.0535, 113.9285)" . PHP_EOL;


$dest_7 = Destination::updateOrCreate(
    ['slug' => 'wisata-taman-lososa-pemandian-dan-kolam-renang'],
    [
        'name' => 'Taman Lososa (Pemandian & Kolam Renang)',
        'city' => 'Sumenep (Kalianget)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Kolam renang dan pemandian anak dengan pemandangan pantai; ada kafe. Wahana air untuk keluarga. (Tips: Cocok untuk liburan keluarga; buka 2019)',
        'image' => 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 134,
        'lat' => -7.056,
        'lng' => 113.93,
    ]
);
echo "Destinasi #7 siap: Taman Lososa (Pemandian & Kolam Renang) (-7.056, 113.93)" . PHP_EOL;


$dest_8 = Destination::updateOrCreate(
    ['slug' => 'wisata-desa-wisata-keris-aeng-tong-tong'],
    [
        'name' => 'Desa Wisata Keris Aeng Tong-tong',
        'city' => 'Sumenep (Saronggi)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Sentra pembuatan keris (empu); bisa melihat proses tempa dan membeli keris/souvenir. (Tips: Koordinat perkiraan (verifikasi saat berangkat))',
        'image' => 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 146,
        'lat' => -7.045,
        'lng' => 113.88,
    ]
);
echo "Destinasi #8 siap: Desa Wisata Keris Aeng Tong-tong (-7.045, 113.88)" . PHP_EOL;


$dest_9 = Destination::updateOrCreate(
    ['slug' => 'wisata-pantai-slopeng'],
    [
        'name' => 'Pantai Slopeng',
        'city' => 'Sumenep (Dasuk)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pantai berpasir putih keemasan dengan gumuk pasir dan pohon cemara; spot foto, sunrise/sunset, kuliner seafood. (Tips: Akses mudah, relatif lebih sepi)',
        'image' => 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 158,
        'lat' => -6.892,
        'lng' => 113.88,
    ]
);
echo "Destinasi #9 siap: Pantai Slopeng (-6.892, 113.88)" . PHP_EOL;


$dest_10 = Destination::updateOrCreate(
    ['slug' => 'wisata-pantai-lombang'],
    [
        'name' => 'Pantai Lombang',
        'city' => 'Sumenep (Batang-Batang)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pantai dengan hamparan pasir putih dan hutan cemara udang; suasana teduh, cocok piknik dan berkemah. (Tips: Jarak di berbagai sumber 25-30 km; ikon wisata Sumenep)',
        'image' => 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 170,
        'lat' => -6.902,
        'lng' => 113.992,
    ]
);
echo "Destinasi #10 siap: Pantai Lombang (-6.902, 113.992)" . PHP_EOL;


$dest_11 = Destination::updateOrCreate(
    ['slug' => 'wisata-kampung-pasir-lombang-ranjang-pasir'],
    [
        'name' => 'Kampung Pasir Lombang (Ranjang Pasir)',
        'city' => 'Sumenep (Batang-Batang)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Tradisi unik tidur/berbaring di hamparan pasir halus yang dipercaya menyegarkan tubuh. (Tips: Berdekatan dengan Pantai Lombang)',
        'image' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 182,
        'lat' => -6.905,
        'lng' => 113.985,
    ]
);
echo "Destinasi #11 siap: Kampung Pasir Lombang (Ranjang Pasir) (-6.905, 113.985)" . PHP_EOL;


$dest_12 = Destination::updateOrCreate(
    ['slug' => 'wisata-bukit-panjalin-bukit-kapur'],
    [
        'name' => 'Bukit Panjalin (Bukit Kapur)',
        'city' => 'Sumenep (Batu Putih)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Area bekas tambang batu kapur dengan lanskap indah dan spot foto ikonik; Desa Badur. (Tips: Menuju arah utara dari kota)',
        'image' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 194,
        'lat' => -6.93,
        'lng' => 113.78,
    ]
);
echo "Destinasi #12 siap: Bukit Panjalin (Bukit Kapur) (-6.93, 113.78)" . PHP_EOL;


$dest_13 = Destination::updateOrCreate(
    ['slug' => 'wisata-bukit-tinggi-daramsita'],
    [
        'name' => 'Bukit Tinggi Daramsita',
        'city' => 'Sumenep (Lenteng)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Wisata bukit baru (dibuka 2019) dengan pemandangan Sumenep dari ketinggian. (Tips: Kecamatan, jarak, dan koordinat PERKIRAAN)',
        'image' => 'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 206,
        'lat' => -7.0,
        'lng' => 113.72,
    ]
);
echo "Destinasi #13 siap: Bukit Tinggi Daramsita (-7.0, 113.72)" . PHP_EOL;


$dest_14 = Destination::updateOrCreate(
    ['slug' => 'wisata-pantai-sembilan-giligenting'],
    [
        'name' => 'Pantai Sembilan (Giligenting)',
        'city' => 'Sumenep (Giligenting)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Cekungan pasir putih berbentuk angka sembilan; air biru, banyak dikunjungi wisman. (Tips: Wajib menyeberang laut; Desa Bringsang)',
        'image' => 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 218,
        'lat' => -7.128,
        'lng' => 113.956,
    ]
);
echo "Destinasi #14 siap: Pantai Sembilan (Giligenting) (-7.128, 113.956)" . PHP_EOL;


$dest_15 = Destination::updateOrCreate(
    ['slug' => 'wisata-pulau-giliyang-gili-iyang---oksigen-murni'],
    [
        'name' => 'Pulau Giliyang (Gili Iyang) - Oksigen Murni',
        'city' => 'Sumenep (Dungkek)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pulau dengan kadar oksigen sangat tinggi; warga dikenal sehat dan berumur panjang. Cocok relaksasi dan terapi pernapasan. (Tips: Titik koordinat = titik pulau)',
        'image' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 230,
        'lat' => -6.983,
        'lng' => 114.183,
    ]
);
echo "Destinasi #15 siap: Pulau Giliyang (Gili Iyang) - Oksigen Murni (-6.983, 114.183)" . PHP_EOL;


$dest_16 = Destination::updateOrCreate(
    ['slug' => 'wisata-pantai-ropet-giliyang'],
    [
        'name' => 'Pantai Ropet (Giliyang)',
        'city' => 'Sumenep (Dungkek)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pantai di Pulau Giliyang. (Tips: Koordinat = titik pulau (tidak spesifik))',
        'image' => 'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 242,
        'lat' => -6.983,
        'lng' => 114.183,
    ]
);
echo "Destinasi #16 siap: Pantai Ropet (Giliyang) (-6.983, 114.183)" . PHP_EOL;


$dest_17 = Destination::updateOrCreate(
    ['slug' => 'wisata-pantai-batu-cangge-giliyang'],
    [
        'name' => 'Pantai Batu Cangge (Giliyang)',
        'city' => 'Sumenep (Dungkek)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pantai berbatu di Pulau Giliyang. (Tips: Koordinat = titik pulau (tidak spesifik))',
        'image' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 254,
        'lat' => -6.983,
        'lng' => 114.183,
    ]
);
echo "Destinasi #17 siap: Pantai Batu Cangge (Giliyang) (-6.983, 114.183)" . PHP_EOL;


$dest_18 = Destination::updateOrCreate(
    ['slug' => 'wisata-gua-air-giliyang'],
    [
        'name' => 'Gua Air (Giliyang)',
        'city' => 'Sumenep (Dungkek)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Gua alami di Pulau Giliyang. (Tips: Koordinat = titik pulau (tidak spesifik))',
        'image' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 266,
        'lat' => -6.983,
        'lng' => 114.183,
    ]
);
echo "Destinasi #18 siap: Gua Air (Giliyang) (-6.983, 114.183)" . PHP_EOL;


$dest_19 = Destination::updateOrCreate(
    ['slug' => 'wisata-gua-sarepa-giliyang'],
    [
        'name' => 'Gua Sarepa (Giliyang)',
        'city' => 'Sumenep (Dungkek)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Gua alami di Pulau Giliyang. (Tips: Koordinat = titik pulau (tidak spesifik))',
        'image' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 278,
        'lat' => -6.983,
        'lng' => 114.183,
    ]
);
echo "Destinasi #19 siap: Gua Sarepa (Giliyang) (-6.983, 114.183)" . PHP_EOL;


$dest_20 = Destination::updateOrCreate(
    ['slug' => 'wisata-fosil-ikan-paus-giliyang'],
    [
        'name' => 'Fosil Ikan Paus (Giliyang)',
        'city' => 'Sumenep (Dungkek)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Fosil ikan paus yang bisa dilihat di Pulau Giliyang. (Tips: Koordinat = titik pulau (tidak spesifik))',
        'image' => 'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 290,
        'lat' => -6.983,
        'lng' => 114.183,
    ]
);
echo "Destinasi #20 siap: Fosil Ikan Paus (Giliyang) (-6.983, 114.183)" . PHP_EOL;


$dest_21 = Destination::updateOrCreate(
    ['slug' => 'wisata-pulau-gili-labak'],
    [
        'name' => 'Pulau Gili Labak',
        'city' => 'Sumenep (Talango)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pasir putih halus, air jernih, snorkeling dan diving; sering dibandingkan dengan Bunaken oleh pemda. Sunset cantik. (Tips: Tidak ada transportasi reguler; sewa kapal atau open trip)',
        'image' => 'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 302,
        'lat' => -7.21,
        'lng' => 114.03,
    ]
);
echo "Destinasi #21 siap: Pulau Gili Labak (-7.21, 114.03)" . PHP_EOL;


$dest_22 = Destination::updateOrCreate(
    ['slug' => 'wisata-pulau-kangean-arjasa'],
    [
        'name' => 'Pulau Kangean (Arjasa)',
        'city' => 'Sumenep (Arjasa)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Gugusan Kepulauan Kangean, potensi wisata bahari dan pantai yang masih alami. (Tips: Perjalanan jauh; siapkan waktu menginap)',
        'image' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 314,
        'lat' => -6.992,
        'lng' => 115.36,
    ]
);
echo "Destinasi #22 siap: Pulau Kangean (Arjasa) (-6.992, 115.36)" . PHP_EOL;


$dest_23 = Destination::updateOrCreate(
    ['slug' => 'wisata-pulau-sapeken-pantai-saur'],
    [
        'name' => 'Pulau Sapeken (Pantai Saur)',
        'city' => 'Sumenep (Sapeken)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Hampir seluruh area dikelilingi terumbu karang; ada Pantai Saur dan taman laut alami. (Tips: Sangat jauh; cocok petualang bahari)',
        'image' => 'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 326,
        'lat' => -7.03,
        'lng' => 115.76,
    ]
);
echo "Destinasi #23 siap: Pulau Sapeken (Pantai Saur) (-7.03, 115.76)" . PHP_EOL;


$dest_24 = Destination::updateOrCreate(
    ['slug' => 'wisata-pulau-masalembu'],
    [
        'name' => 'Pulau Masalembu',
        'city' => 'Sumenep (Masalembu)',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pulau terluar dengan taman laut alami, diminati penyelam dan pecinta olahraga bahari. (Tips: Sangat jauh; cek cuaca & jadwal kapal)',
        'image' => 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 338,
        'lat' => -5.58,
        'lng' => 114.44,
    ]
);
echo "Destinasi #24 siap: Pulau Masalembu (-5.58, 114.44)" . PHP_EOL;


// 3. DATA AKTIVITAS / WAHANA & SCHEDULES

$today = Carbon::today('Asia/Jakarta');
$timeSlots = ['08:00', '10:00', '13:00', '15:30'];


$act_1 = Activity::updateOrCreate(
    ['slug' => 'act-1-tiket-masuk-dan-tur-edukasi-keraton-sumenep'],
    [
        'name' => 'Tiket Masuk & Tur Edukasi Keraton Sumenep',
        'category' => 'TOUR',
        'partnerId' => $partner_1->id,
        'destinationId' => $dest_1->id,
        'description' => 'Istana bekas kerajaan Sumenep; museum menyimpan pusaka, perabot kerajaan, dan daftar raja & bupati Sumenep. Arsitektur campuran Jawa, Eropa, Tionghoa. Jarak dari pusat kota: 0 km (0 menit via Jalan darat, di pusat kota (Jl. Dr. Soetomo)).',
        'price' => 10000,
        'durationMin' => 90,
        'capacityPerSlot' => 30,
        'minParticipants' => 1,
        'badge' => 'Wisata Sejarah',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 75,
        'images' => json_decode('["https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Akses Museum Keraton & Kereta Kencana", "Pemandu Sejarah Lokal", "Brosur Silsilah Bangsawan Sumenep"]', true),
        'safety' => json_decode('["Dilarang menyentuh benda pusaka tanpa izin", "Jaga kesopanan berpakaian"]', true),
    ]
);
echo "Wahana #1 siap: Tiket Masuk & Tur Edukasi Keraton Sumenep (Rp 10,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_1->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_1->capacityPerSlot,
                'booked' => 0,
                'price' => $act_1->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_2 = Activity::updateOrCreate(
    ['slug' => 'act-2-tiket-masuk-kolam-bersejarah-taman-sare'],
    [
        'name' => 'Tiket Masuk Kolam Bersejarah Taman Sare',
        'category' => 'TOUR',
        'partnerId' => $partner_2->id,
        'destinationId' => $dest_2->id,
        'description' => 'Kolam/taman bersejarah di area belakang Keraton, populer untuk foto. Jarak dari pusat kota: 0.3 km (3 menit via Jalan darat).',
        'price' => 5000,
        'durationMin' => 45,
        'capacityPerSlot' => 20,
        'minParticipants' => 1,
        'badge' => 'Cagar Budaya',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 90,
        'images' => json_decode('["https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Tiket Masuk Area Taman Sare", "Akses Kolam & Gazebo", "Spot Foto Estetik"]', true),
        'safety' => json_decode('["Hati-hati lantai licin di sekitar kolam pemandian", "Dilarang membuang sampah ke dalam kolam"]', true),
    ]
);
echo "Wahana #2 siap: Tiket Masuk Kolam Bersejarah Taman Sare (Rp 5,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_2->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_2->capacityPerSlot,
                'booked' => 0,
                'price' => $act_2->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_3 = Activity::updateOrCreate(
    ['slug' => 'act-3-tur-arsitektur-dan-religi-masjid-jami-sumenep'],
    [
        'name' => 'Tur Arsitektur & Religi Masjid Jami' Sumenep',
        'category' => 'TOUR',
        'partnerId' => $partner_3->id,
        'destinationId' => $dest_3->id,
        'description' => 'Masjid agung bersejarah dengan perpaduan arsitektur Jawa, Tiongkok, dan Eropa; destinasi religi terdekat dari pusat kota. Jarak dari pusat kota: 0.65 km (3 menit via Jalan darat).',
        'price' => 5000,
        'durationMin' => 45,
        'capacityPerSlot' => 40,
        'minParticipants' => 1,
        'badge' => 'Wisata Religi',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 105,
        'images' => json_decode('["https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Infaq Pemeliharaan Masjid", "Pemandu Sejarah Akulturasi Arsitektur", "Air Mineral"]', true),
        'safety' => json_decode('["Wajib berbusana sopan dan menutup aurat", "Menjaga ketenangan ibadah"]', true),
    ]
);
echo "Wahana #3 siap: Tur Arsitektur & Religi Masjid Jami' Sumenep (Rp 5,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_3->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_3->capacityPerSlot,
                'booked' => 0,
                'price' => $act_3->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_4 = Activity::updateOrCreate(
    ['slug' => 'act-4-sewa-sepeda-listrik-dan-wahana-alun-alun-sumenep'],
    [
        'name' => 'Sewa Sepeda Listrik & Wahana Alun-alun Sumenep',
        'category' => 'WATER_SPORT',
        'partnerId' => $partner_4->id,
        'destinationId' => $dest_4->id,
        'description' => 'Ruang terbuka kota di dekat Keraton dan Masjid Jami\'; tempat bersantai dan jajan malam. Jarak dari pusat kota: 0.5 km (3 menit via Jalan darat).',
        'price' => 15000,
        'durationMin' => 30,
        'capacityPerSlot' => 15,
        'minParticipants' => 1,
        'badge' => 'Rekreasi Kota',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 120,
        'images' => json_decode('["https://images.unsplash.com/photo-1517649763962-0c623266ddc0?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Unit Sepeda Listrik / Skuter Matic", "Helm Anak & Dewasa", "Akses Jalur Khusus Alun-alun"]', true),
        'safety' => json_decode('["Kecepatan dibatasi 15 km/jam", "Gunakan jalur yang telah ditentukan"]', true),
    ]
);
echo "Wahana #4 siap: Sewa Sepeda Listrik & Wahana Alun-alun Sumenep (Rp 15,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_4->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_4->capacityPerSlot,
                'booked' => 0,
                'price' => $act_4->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_5 = Activity::updateOrCreate(
    ['slug' => 'act-5-ziarah-budaya-dan-wisata-religi-asta-tinggi'],
    [
        'name' => 'Ziarah Budaya & Wisata Religi Asta Tinggi',
        'category' => 'TOUR',
        'partnerId' => $partner_5->id,
        'destinationId' => $dest_5->id,
        'description' => 'Kompleks pemakaman raja dan bangsawan Sumenep di area perbukitan; tujuan ziarah. Jarak dari pusat kota: 3 km (10 menit via Jalan darat).',
        'price' => 10000,
        'durationMin' => 60,
        'capacityPerSlot' => 25,
        'minParticipants' => 1,
        'badge' => 'Ziarah & Religi',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 135,
        'images' => json_decode('["https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Pemandu Ziarah Makam Para Raja", "Buku Panduan Doa & Sejarah", "Kupon Parkir"]', true),
        'safety' => json_decode('["Jaga adab kesopanan dan kesucian area makam", "Lepas alas kaki saat memasuki cungkup"]', true),
    ]
);
echo "Wahana #5 siap: Ziarah Budaya & Wisata Religi Asta Tinggi (Rp 10,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_5->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_5->capacityPerSlot,
                'booked' => 0,
                'price' => $act_5->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_6 = Activity::updateOrCreate(
    ['slug' => 'act-6-heritage-walking-tour-kota-tua-kalianget-dan-pabrik-garam'],
    [
        'name' => 'Heritage Walking Tour Kota Tua Kalianget & Pabrik Garam',
        'category' => 'TOUR',
        'partnerId' => $partner_6->id,
        'destinationId' => $dest_6->id,
        'description' => 'Kawasan peninggalan era kolonial: bangunan tua, bekas pabrik/gudang garam, dan hamparan tambak garam. Jarak dari pusat kota: 11 km (25 menit via Jalan darat).',
        'price' => 25000,
        'durationMin' => 90,
        'capacityPerSlot' => 15,
        'minParticipants' => 1,
        'badge' => 'Heritage Kolonial',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 150,
        'images' => json_decode('["https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Pemandu Bangunan Bersejarah Belanda", "Kunjungan Tambak Garam Tertua", "Air Kelapa Muda"]', true),
        'safety' => json_decode('["Gunakan alas kaki yang nyaman", "Kenakan topi atau payung pelindung matahari"]', true),
    ]
);
echo "Wahana #6 siap: Heritage Walking Tour Kota Tua Kalianget & Pabrik Garam (Rp 25,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_6->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_6->capacityPerSlot,
                'booked' => 0,
                'price' => $act_6->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_7 = Activity::updateOrCreate(
    ['slug' => 'act-7-tiket-wahana-kolam-renang-dan-pemandian-lososa'],
    [
        'name' => 'Tiket Wahana Kolam Renang & Pemandian Lososa',
        'category' => 'WATER_SPORT',
        'partnerId' => $partner_7->id,
        'destinationId' => $dest_7->id,
        'description' => 'Kolam renang dan pemandian anak dengan pemandangan pantai; ada kafe. Wahana air untuk keluarga. Jarak dari pusat kota: 11 km (25 menit via Jalan darat).',
        'price' => 20000,
        'durationMin' => 120,
        'capacityPerSlot' => 30,
        'minParticipants' => 1,
        'badge' => 'Wahana Air Keluarga',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 165,
        'images' => json_decode('["https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Tiket Masuk Kolam Dewasa & Anak", "Akses Gazebo Pantai", "Kamar Bilas Air Bersih"]', true),
        'safety' => json_decode('["Anak di bawah 6 tahun wajib didampingi orang tua", "Gunakan pakaian renang yang layak"]', true),
    ]
);
echo "Wahana #7 siap: Tiket Wahana Kolam Renang & Pemandian Lososa (Rp 20,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_7->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_7->capacityPerSlot,
                'booked' => 0,
                'price' => $act_7->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_8 = Activity::updateOrCreate(
    ['slug' => 'act-8-workshop-menempa-dan-edukasi-budaya-keris-aeng-tong-tong'],
    [
        'name' => 'Workshop Menempa & Edukasi Budaya Keris Aeng Tong-tong',
        'category' => 'TOUR',
        'partnerId' => $partner_8->id,
        'destinationId' => $dest_8->id,
        'description' => 'Sentra pembuatan keris (empu); bisa melihat proses tempa dan membeli keris/souvenir. Jarak dari pusat kota: 8 km (20 menit via Jalan darat).',
        'price' => 35000,
        'durationMin' => 90,
        'capacityPerSlot' => 12,
        'minParticipants' => 1,
        'badge' => 'Warisan UNESCO',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 180,
        'images' => json_decode('["https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Praktik Tempa Besi Keris Bersama Empu", "Penjelasan Filosofi Pamor & Dapur", "Souvenir Miniatur Keris"]', true),
        'safety' => json_decode('["Wajib menggunakan sarung tangan pelindung saat di dekat tungku api", "Jaga jarak aman dari percikan tempa"]', true),
    ]
);
echo "Wahana #8 siap: Workshop Menempa & Edukasi Budaya Keris Aeng Tong-tong (Rp 35,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_8->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_8->capacityPerSlot,
                'booked' => 0,
                'price' => $act_8->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_9 = Activity::updateOrCreate(
    ['slug' => 'act-9-atv-safari-dan-sandboarding-gumuk-pasir-pantai-slopeng'],
    [
        'name' => 'ATV Safari & Sandboarding Gumuk Pasir Pantai Slopeng',
        'category' => 'ATV',
        'partnerId' => $partner_9->id,
        'destinationId' => $dest_9->id,
        'description' => 'Pantai berpasir putih keemasan dengan gumuk pasir dan pohon cemara; spot foto, sunrise/sunset, kuliner seafood. Jarak dari pusat kota: 21 km (35 menit via Mobil/motor).',
        'price' => 45000,
        'durationMin' => 30,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Gumuk Pasir',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 195,
        'images' => json_decode('["https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Unit ATV 150cc Siap Pakai", "Papan Sandboarding Khusus Pasir", "Helm Pelindung & Goggle"]', true),
        'safety' => json_decode('["Wajib memakai helm pengaman", "Patuhi batas wilayah berkendara"]', true),
    ]
);
echo "Wahana #9 siap: ATV Safari & Sandboarding Gumuk Pasir Pantai Slopeng (Rp 45,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_9->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_9->capacityPerSlot,
                'booked' => 0,
                'price' => $act_9->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_10 = Activity::updateOrCreate(
    ['slug' => 'act-10-sewa-atv-dan-jelajah-hutan-cemara-udang-pantai-lombang'],
    [
        'name' => 'Sewa ATV & Jelajah Hutan Cemara Udang Pantai Lombang',
        'category' => 'ATV',
        'partnerId' => $partner_10->id,
        'destinationId' => $dest_10->id,
        'description' => 'Pantai dengan hamparan pasir putih dan hutan cemara udang; suasana teduh, cocok piknik dan berkemah. Jarak dari pusat kota: 30 km (40 menit via Mobil/motor).',
        'price' => 50000,
        'durationMin' => 30,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Hutan Cemara',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 210,
        'images' => json_decode('["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Unit ATV Matic Bertenaga", "Helm Pengaman & Panduan Rute", "Dokumentasi Foto"]', true),
        'safety' => json_decode('["Wajib mengenakan helm", "Anak kecil wajib berboncengan dengan orang dewasa"]', true),
    ]
);
echo "Wahana #10 siap: Sewa ATV & Jelajah Hutan Cemara Udang Pantai Lombang (Rp 50,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_10->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_10->capacityPerSlot,
                'booked' => 0,
                'price' => $act_10->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_11 = Activity::updateOrCreate(
    ['slug' => 'act-11-sensasi-tradisi-kasur-pasir-alami-kampung-lombang'],
    [
        'name' => 'Sensasi Tradisi Kasur Pasir Alami Kampung Lombang',
        'category' => 'TOUR',
        'partnerId' => $partner_11->id,
        'destinationId' => $dest_11->id,
        'description' => 'Tradisi unik tidur/berbaring di hamparan pasir halus yang dipercaya menyegarkan tubuh. Jarak dari pusat kota: 30 km (40 menit via Mobil/motor).',
        'price' => 20000,
        'durationMin' => 60,
        'capacityPerSlot' => 15,
        'minParticipants' => 1,
        'badge' => 'Tradisi Unik',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 225,
        'images' => json_decode('["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Sesi Terapi Tidur di Pasir Halus", "Edukasi Khasiat Pasir Bagi Tubuh", "Teh Hangat Tradisional"]', true),
        'safety' => json_decode('["Gunakan pakaian santai", "Bilas air tawar setelah sesi selesai"]', true),
    ]
);
echo "Wahana #11 siap: Sensasi Tradisi Kasur Pasir Alami Kampung Lombang (Rp 20,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_11->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_11->capacityPerSlot,
                'booked' => 0,
                'price' => $act_11->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_12 = Activity::updateOrCreate(
    ['slug' => 'act-12-tiket-wisata-eksotis-tebing-kapur-bukit-panjalin'],
    [
        'name' => 'Tiket Wisata Eksotis Tebing Kapur Bukit Panjalin',
        'category' => 'TOUR',
        'partnerId' => $partner_12->id,
        'destinationId' => $dest_12->id,
        'description' => 'Area bekas tambang batu kapur dengan lanskap indah dan spot foto ikonik; Desa Badur. Jarak dari pusat kota: 30 km (50 menit via Mobil/motor).',
        'price' => 15000,
        'durationMin' => 60,
        'capacityPerSlot' => 20,
        'minParticipants' => 1,
        'badge' => 'Spot Foto Eksotis',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 240,
        'images' => json_decode('["https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Tiket Masuk Kawasan Tebing Kapur", "Akses Semua Spot Foto Instagramable", "Kupon Parkir"]', true),
        'safety' => json_decode('["Hati-hati di tepian jurang tebing kapur", "Gunakan sepatu anti selip"]', true),
    ]
);
echo "Wahana #12 siap: Tiket Wisata Eksotis Tebing Kapur Bukit Panjalin (Rp 15,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_12->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_12->capacityPerSlot,
                'booked' => 0,
                'price' => $act_12->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_13 = Activity::updateOrCreate(
    ['slug' => 'act-13-tiket-masuk-dan-spot-sunrise-bukit-tinggi-daramsita'],
    [
        'name' => 'Tiket Masuk & Spot Sunrise Bukit Tinggi Daramsita',
        'category' => 'TOUR',
        'partnerId' => $partner_13->id,
        'destinationId' => $dest_13->id,
        'description' => 'Wisata bukit baru (dibuka 2019) dengan pemandangan Sumenep dari ketinggian. Jarak dari pusat kota: 17 km (35 menit via Mobil/motor).',
        'price' => 15000,
        'durationMin' => 60,
        'capacityPerSlot' => 20,
        'minParticipants' => 1,
        'badge' => 'Panorama Bukit',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 255,
        'images' => json_decode('["https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Tiket Masuk Puncak Bukit", "Akses Gardu Pandang 360 Derajat", "Spot Foto Sayap & Rumah Pohon"]', true),
        'safety' => json_decode('["Berhati-hati saat menaiki tangga gardu pandang"]', true),
    ]
);
echo "Wahana #13 siap: Tiket Masuk & Spot Sunrise Bukit Tinggi Daramsita (Rp 15,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_13->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_13->capacityPerSlot,
                'booked' => 0,
                'price' => $act_13->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_14 = Activity::updateOrCreate(
    ['slug' => 'act-14-banana-boat-dan-watersport-teluk-pantai-sembilan'],
    [
        'name' => 'Banana Boat & Watersport Teluk Pantai Sembilan',
        'category' => 'BANANA_BOAT',
        'partnerId' => $partner_14->id,
        'destinationId' => $dest_14->id,
        'description' => 'Cekungan pasir putih berbentuk angka sembilan; air biru, banyak dikunjungi wisman. Jarak dari pusat kota: 11 km (25 menit via Jalan darat ke Pelabuhan Tanjung, lanjut kapal).',
        'price' => 35000,
        'durationMin' => 20,
        'capacityPerSlot' => 8,
        'minParticipants' => 1,
        'badge' => 'Pantai Angka 9',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 270,
        'images' => json_decode('["https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Unit Banana Boat & Speedboat Penarik", "Life Jacket Pelampung Standar Internasional", "Bilas Air Bersih"]', true),
        'safety' => json_decode('["Wajib mengenakan pelampung terkancing rapat", "Bisa berenang atau tenang saat di air laut"]', true),
    ]
);
echo "Wahana #14 siap: Banana Boat & Watersport Teluk Pantai Sembilan (Rp 35,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_14->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_14->capacityPerSlot,
                'booked' => 0,
                'price' => $act_14->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_15 = Activity::updateOrCreate(
    ['slug' => 'act-15-paket-tur-terapi-oksigen-murni-215%-pulau-giliyang'],
    [
        'name' => 'Paket Tur Terapi Oksigen Murni 21.5% Pulau Giliyang',
        'category' => 'TOUR',
        'partnerId' => $partner_15->id,
        'destinationId' => $dest_15->id,
        'description' => 'Pulau dengan kadar oksigen sangat tinggi; warga dikenal sehat dan berumur panjang. Cocok relaksasi dan terapi pernapasan. Jarak dari pusat kota: 35 km (60 menit via Jalan darat, lanjut kapal).',
        'price' => 85000,
        'durationMin' => 180,
        'capacityPerSlot' => 12,
        'minParticipants' => 1,
        'badge' => 'Oksigen 21.5%',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 285,
        'images' => json_decode('["https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Keliling Pulau Naik Motor Roda 3 (Dorkas)", "Kunjungan Titik Oksigen Tertinggi Dunia", "Kelapa Muda Segar"]', true),
        'safety' => json_decode('["Sangat aman untuk lansia dan terapi pernapasan"]', true),
    ]
);
echo "Wahana #15 siap: Paket Tur Terapi Oksigen Murni 21.5% Pulau Giliyang (Rp 85,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_15->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_15->capacityPerSlot,
                'booked' => 0,
                'price' => $act_15->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_16 = Activity::updateOrCreate(
    ['slug' => 'act-16-snorkeling-dan-menikmati-karang-alami-pantai-ropet-giliyang'],
    [
        'name' => 'Snorkeling & Menikmati Karang Alami Pantai Ropet Giliyang',
        'category' => 'SNORKELING',
        'partnerId' => $partner_16->id,
        'destinationId' => $dest_16->id,
        'description' => 'Pantai di Pulau Giliyang. Jarak dari pusat kota: 35 km (60 menit via Jalan darat, lanjut kapal).',
        'price' => 30000,
        'durationMin' => 60,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Karang Alami',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 300,
        'images' => json_decode('["https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Masker Snorkel & Fin Kaki Katak", "Pelampung Keselamatan", "Pemandu Laut Lokal"]', true),
        'safety' => json_decode('["Dilarang menginjak terumbu karang hidup"]', true),
    ]
);
echo "Wahana #16 siap: Snorkeling & Menikmati Karang Alami Pantai Ropet Giliyang (Rp 30,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_16->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_16->capacityPerSlot,
                'booked' => 0,
                'price' => $act_16->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_17 = Activity::updateOrCreate(
    ['slug' => 'act-17-eksplorasi-tebing-dan-karang-pantai-batu-cangge-giliyang'],
    [
        'name' => 'Eksplorasi Tebing & Karang Pantai Batu Cangge Giliyang',
        'category' => 'TOUR',
        'partnerId' => $partner_17->id,
        'destinationId' => $dest_17->id,
        'description' => 'Pantai berbatu di Pulau Giliyang. Jarak dari pusat kota: 35 km (60 menit via Jalan darat, lanjut kapal).',
        'price' => 25000,
        'durationMin' => 60,
        'capacityPerSlot' => 15,
        'minParticipants' => 1,
        'badge' => 'Tebing Karang',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 315,
        'images' => json_decode('["https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Tiket Masuk Jalur Tebing Karang", "Pemandu Jalur Pantai", "Spot Foto Sunset Terbaik"]', true),
        'safety' => json_decode('["Gunakan sandal/sepatu gunung yang tidak licin"]', true),
    ]
);
echo "Wahana #17 siap: Eksplorasi Tebing & Karang Pantai Batu Cangge Giliyang (Rp 25,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_17->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_17->capacityPerSlot,
                'booked' => 0,
                'price' => $act_17->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_18 = Activity::updateOrCreate(
    ['slug' => 'act-18-susur-celah-stalaktit-dan-kolam-alami-gua-air-giliyang'],
    [
        'name' => 'Susur Celah Stalaktit & Kolam Alami Gua Air Giliyang',
        'category' => 'TOUR',
        'partnerId' => $partner_18->id,
        'destinationId' => $dest_18->id,
        'description' => 'Gua alami di Pulau Giliyang. Jarak dari pusat kota: 35 km (60 menit via Jalan darat, lanjut kapal).',
        'price' => 25000,
        'durationMin' => 45,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Gua Alami',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 330,
        'images' => json_decode('["https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Senter Kepala (Headlamp)", "Pemandu Susur Gua Berpengalaman", "Tiket Masuk Konservasi Gua"]', true),
        'safety' => json_decode('["Hati-hati tetesan air dan bebatuan stalaktit"]', true),
    ]
);
echo "Wahana #18 siap: Susur Celah Stalaktit & Kolam Alami Gua Air Giliyang (Rp 25,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_18->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_18->capacityPerSlot,
                'booked' => 0,
                'price' => $act_18->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_19 = Activity::updateOrCreate(
    ['slug' => 'act-19-ekspedisi-sejarah-dan-geologi-gua-sarepa-giliyang'],
    [
        'name' => 'Ekspedisi Sejarah & Geologi Gua Sarepa Giliyang',
        'category' => 'TOUR',
        'partnerId' => $partner_19->id,
        'destinationId' => $dest_19->id,
        'description' => 'Gua alami di Pulau Giliyang. Jarak dari pusat kota: 35 km (60 menit via Jalan darat, lanjut kapal).',
        'price' => 25000,
        'durationMin' => 45,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Geowisata',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 345,
        'images' => json_decode('["https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Penerangan Headlamp", "Pemandu Arkeologi Lokal", "Buku Mini Sejarah Gua"]', true),
        'safety' => json_decode('["Dilarang mencoret-coret dinding gua"]', true),
    ]
);
echo "Wahana #19 siap: Ekspedisi Sejarah & Geologi Gua Sarepa Giliyang (Rp 25,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_19->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_19->capacityPerSlot,
                'booked' => 0,
                'price' => $act_19->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_20 = Activity::updateOrCreate(
    ['slug' => 'act-20-tiket-edukasi-dan-rangka-fosil-ikan-paus-raksasa-giliyang'],
    [
        'name' => 'Tiket Edukasi & Rangka Fosil Ikan Paus Raksasa Giliyang',
        'category' => 'TOUR',
        'partnerId' => $partner_20->id,
        'destinationId' => $dest_20->id,
        'description' => 'Fosil ikan paus yang bisa dilihat di Pulau Giliyang. Jarak dari pusat kota: 35 km (60 menit via Jalan darat, lanjut kapal).',
        'price' => 15000,
        'durationMin' => 45,
        'capacityPerSlot' => 20,
        'minParticipants' => 1,
        'badge' => 'Edukasi Bahari',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 360,
        'images' => json_decode('["https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Akses Melihat Rangka Paus Asli Puluhan Meter", "Penjelasan Edukasi Biologi Laut", "Foto Bersama"]', true),
        'safety' => json_decode('["Dilarang menduduki atau memegang rangka tulang yang rapuh"]', true),
    ]
);
echo "Wahana #20 siap: Tiket Edukasi & Rangka Fosil Ikan Paus Raksasa Giliyang (Rp 15,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_20->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_20->capacityPerSlot,
                'booked' => 0,
                'price' => $act_20->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_21 = Activity::updateOrCreate(
    ['slug' => 'act-21-paket-snorkeling-terumbu-karang-dan-nemo-pulau-gili-labak'],
    [
        'name' => 'Paket Snorkeling Terumbu Karang & Nemo Pulau Gili Labak',
        'category' => 'SNORKELING',
        'partnerId' => $partner_21->id,
        'destinationId' => $dest_21->id,
        'description' => 'Pasir putih halus, air jernih, snorkeling dan diving; sering dibandingkan dengan Bunaken oleh pemda. Sunset cantik. Jarak dari pusat kota: 15 km (35 menit via Jalan darat ke Pelabuhan Kombang, lanjut kapal sewa/open trip).',
        'price' => 120000,
        'durationMin' => 120,
        'capacityPerSlot' => 12,
        'minParticipants' => 1,
        'badge' => 'Bunaken-nya Madura',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 375,
        'images' => json_decode('["https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Set Lengkap Alat Snorkeling & Fin", "Life Jacket Pelampung", "Pemandu Bawah Air", "Dokumentasi GoPro Underwater"]', true),
        'safety' => json_decode('["Wajib mengenakan pelampung", "Ikuti instruksi pemandu demi kelestarian terumbu karang"]', true),
    ]
);
echo "Wahana #21 siap: Paket Snorkeling Terumbu Karang & Nemo Pulau Gili Labak (Rp 120,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_21->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_21->capacityPerSlot,
                'booked' => 0,
                'price' => $act_21->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_22 = Activity::updateOrCreate(
    ['slug' => 'act-22-paket-tur-eksplorasi-kepulauan-tropis-pulau-kangean'],
    [
        'name' => 'Paket Tur Eksplorasi Kepulauan Tropis Pulau Kangean',
        'category' => 'BOAT',
        'partnerId' => $partner_22->id,
        'destinationId' => $dest_22->id,
        'description' => 'Gugusan Kepulauan Kangean, potensi wisata bahari dan pantai yang masih alami. Jarak dari pusat kota: 11 km (25 menit via Jalan darat ke Kalianget, lanjut kapal/feri).',
        'price' => 150000,
        'durationMin' => 240,
        'capacityPerSlot' => 15,
        'minParticipants' => 1,
        'badge' => 'Kepulauan Terluar',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 390,
        'images' => json_decode('["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Perahu Jelajah Antar Teluk Kangean", "Pemandu Putra Daerah", "Kelapa Muda & Snack Khas"]', true),
        'safety' => json_decode('["Wajib membawa jaket penahan angin laut", "Perjalanan mengikuti jadwal kapal resmi"]', true),
    ]
);
echo "Wahana #22 siap: Paket Tur Eksplorasi Kepulauan Tropis Pulau Kangean (Rp 150,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_22->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_22->capacityPerSlot,
                'booked' => 0,
                'price' => $act_22->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_23 = Activity::updateOrCreate(
    ['slug' => 'act-23-snorkeling-surga-bawah-laut-virgin-pantai-saur-sapeken'],
    [
        'name' => 'Snorkeling Surga Bawah Laut Virgin Pantai Saur Sapeken',
        'category' => 'SNORKELING',
        'partnerId' => $partner_23->id,
        'destinationId' => $dest_23->id,
        'description' => 'Hampir seluruh area dikelilingi terumbu karang; ada Pantai Saur dan taman laut alami. Jarak dari pusat kota: 11 km (25 menit via Jalan darat ke Kalianget, lanjut kapal/feri).',
        'price' => 175000,
        'durationMin' => 180,
        'capacityPerSlot' => 8,
        'minParticipants' => 1,
        'badge' => 'Taman Laut Virgin',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 405,
        'images' => json_decode('["https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Sewa Perahu Tradisional Menuju Pantai Saur", "Alat Snorkeling Lengkap", "Makan Siang Ikan Bakar"]', true),
        'safety' => json_decode('["Wajib menggunakan pelampung saat di laut lepas"]', true),
    ]
);
echo "Wahana #23 siap: Snorkeling Surga Bawah Laut Virgin Pantai Saur Sapeken (Rp 175,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_23->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_23->capacityPerSlot,
                'booked' => 0,
                'price' => $act_23->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


$act_24 = Activity::updateOrCreate(
    ['slug' => 'act-24-ekspedisi-menyelam-dan-taman-laut-alami-pulau-masalembu'],
    [
        'name' => 'Ekspedisi Menyelam & Taman Laut Alami Pulau Masalembu',
        'category' => 'DIVING',
        'partnerId' => $partner_24->id,
        'destinationId' => $dest_24->id,
        'description' => 'Pulau terluar dengan taman laut alami, diminati penyelam dan pecinta olahraga bahari. Jarak dari pusat kota: 11 km (25 menit via Jalan darat ke Kalianget, lanjut kapal).',
        'price' => 200000,
        'durationMin' => 240,
        'capacityPerSlot' => 6,
        'minParticipants' => 1,
        'badge' => 'Diving Eksotis',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 420,
        'images' => json_decode('["https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"]', true),
        'includes' => json_decode('["Perahu Khusus Selam & Divemaster Berlisensi", "Tabung Scuba & Pemberat", "Makan Siang Nelayan Lokal"]', true),
        'safety' => json_decode('["Wajib memiliki lisensi selam minimal Open Water Diver", "Patuhi tabel dekompresi"]', true),
    ]
);
echo "Wahana #24 siap: Ekspedisi Menyelam & Taman Laut Alami Pulau Masalembu (Rp 200,000)" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {
        Schedule::updateOrCreate(
            [
                'activityId' => $act_24->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_24->capacityPerSlot,
                'booked' => 0,
                'price' => $act_24->price,
                'status' => 'AVAILABLE',
            ]
        );
    }
}


echo "=== SELESAI! SEMUA 24 WAHANA & DESTINASI BERHASIL DIAKTIFKAN ===" . PHP_EOL;