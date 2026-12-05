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

echo "=== MEMULAI SEEDING DATA WISATA & WAHANA SUMENEP ===" . PHP_EOL;

// 1. DATA MITRA / PARTNER (AKUN MENTAH UNTUK SETIAP WAHANA)
$partnersData = [
    'lombang' => [
        'name' => 'Pokdarwis Pantai Lombang',
        'ownerName' => 'H. Ahmad Fauzi',
        'email' => 'mitra.lombang@pantaigo.id',
        'phone' => '081234567801',
        'password' => 'password123',
        'location' => 'Kec. Batang-Batang, Sumenep, Madura',
        'description' => 'Kelompok Sadar Wisata pengelola resmi Pantai Lombang dan Hutan Cemara Udang.',
        'rating' => 4.9,
        'logoColor' => '#10B981',
        'avatarColor' => 'from-emerald-500 to-teal-600',
    ],
    'slopeng' => [
        'name' => 'Pokdarwis Pantai Slopeng',
        'ownerName' => 'Supriyadi',
        'email' => 'mitra.slopeng@pantaigo.id',
        'phone' => '081234567802',
        'password' => 'password123',
        'location' => 'Kec. Dasuk, Sumenep, Madura',
        'description' => 'Pengelola resmi keindahan gumuk pasir dan pesona pesisir Pantai Slopeng.',
        'rating' => 4.8,
        'logoColor' => '#F59E0B',
        'avatarColor' => 'from-amber-500 to-orange-600',
    ],
    'sembilan' => [
        'name' => 'Giligenting Bahari Tour',
        'ownerName' => 'Bambang Irawan',
        'email' => 'mitra.sembilan@pantaigo.id',
        'phone' => '081234567803',
        'password' => 'password123',
        'location' => 'Desa Bringsang, Giligenting, Sumenep',
        'description' => 'Operator penyeberangan kapal wisata dan wahana air Pantai Sembilan Giligenting.',
        'rating' => 4.9,
        'logoColor' => '#06B6D4',
        'avatarColor' => 'from-cyan-500 to-blue-600',
    ],
    'gililabak' => [
        'name' => 'Gili Labak Marine Adventure',
        'ownerName' => 'Kholilurrahman',
        'email' => 'mitra.gililabak@pantaigo.id',
        'phone' => '081234567804',
        'password' => 'password123',
        'location' => 'Pelabuhan Kombang / Talango, Sumenep',
        'description' => 'Penyedia paket open trip perahu, diving, dan snorkeling terumbu karang Pulau Gili Labak.',
        'rating' => 5.0,
        'logoColor' => '#3B82F6',
        'avatarColor' => 'from-blue-500 to-indigo-600',
    ],
    'giliyang' => [
        'name' => 'Giliyang Oxygen Tour',
        'ownerName' => 'M. Mansur',
        'email' => 'mitra.giliyang@pantaigo.id',
        'phone' => '081234567805',
        'password' => 'password123',
        'location' => 'Pelabuhan Dungkek & Pulau Giliyang, Sumenep',
        'description' => 'Pemandu dan operator resmi wisata kesehatan oksigen murni, gua laut, dan pantai Pulau Gili Iyang.',
        'rating' => 4.9,
        'logoColor' => '#14B8A6',
        'avatarColor' => 'from-teal-500 to-emerald-600',
    ],
    'lososa' => [
        'name' => 'Pengelola Wisata Lososa',
        'ownerName' => 'Drs. Hendro Wibowo',
        'email' => 'mitra.lososa@pantaigo.id',
        'phone' => '081234567806',
        'password' => 'password123',
        'location' => 'Kalianget Timur, Sumenep, Madura',
        'description' => 'Manajemen wisata rekreasi kolam renang dan pemandian keluarga Taman Lososa.',
        'rating' => 4.7,
        'logoColor' => '#EC4899',
        'avatarColor' => 'from-pink-500 to-rose-600',
    ],
    'kangean' => [
        'name' => 'Kangean Island Explorer',
        'ownerName' => 'Rizal Fahmi',
        'email' => 'mitra.kangean@pantaigo.id',
        'phone' => '081234567807',
        'password' => 'password123',
        'location' => 'Pelabuhan Kalianget - Arjasa Kangean, Sumenep',
        'description' => 'Ekspedisi bahari kepulauan terluar Sumenep, pesona terumbu karang virgin Pulau Sapeken & Kangean.',
        'rating' => 4.8,
        'logoColor' => '#8B5CF6',
        'avatarColor' => 'from-purple-500 to-indigo-600',
    ],
];

$partnerMap = [];

foreach ($partnersData as $key => $p) {
    // 1. User
    User::updateOrCreate(
        ['email' => $p['email']],
        [
            'name' => $p['ownerName'] . ' (' . $p['name'] . ')',
            'phone' => $p['phone'],
            'password' => Hash::make($p['password']),
            'role' => 'PARTNER',
            'avatarColor' => $p['avatarColor'],
        ]
    );

    // 2. Partner Profile
    $partner = Partner::updateOrCreate(
        ['email' => $p['email']],
        [
            'slug' => Str::slug($p['name']),
            'name' => $p['name'],
            'ownerName' => $p['ownerName'],
            'phone' => $p['phone'],
            'location' => $p['location'],
            'description' => $p['description'],
            'status' => 'VERIFIED',
            'rating' => $p['rating'],
            'logoColor' => $p['logoColor'],
        ]
    );

    $partnerMap[$key] = $partner->id;
    echo "-> Mitra {$p['name']} siap: {$p['email']} (ID: {$partner->id})" . PHP_EOL;
}

// 2. DATA DESTINASI WISATA SUMENEP
$destinationsData = [
    'lombang' => [
        'slug' => 'pantai-lombang',
        'name' => 'Pantai Lombang',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pantai ikonik Sumenep dengan hamparan pasir putih halus membentang luas dan deretan rimbun hutan pohon cemara udang langka yang memberikan suasana sangat teduh.',
        'image' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 380,
        'lat' => -6.902,
        'lng' => 113.992,
    ],
    'slopeng' => [
        'slug' => 'pantai-slopeng',
        'name' => 'Pantai Slopeng',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Keindahan pantai pesisir utara Sumenep yang dihiasi bukit pasir (gumuk pasir) alami berpadu dengan pohon siwalan dan cemara udang. Tempat paling eksotis untuk menikmati matahari terbenam.',
        'image' => 'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.8,
        'reviewCount' => 295,
        'lat' => -6.892,
        'lng' => 113.88,
    ],
    'sembilan' => [
        'slug' => 'pantai-sembilan-giligenting',
        'name' => 'Pantai Sembilan (Giligenting)',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Destinasi bahari pulau tropis dengan garis pasir putih yang meliuk unik menyerupai angka 9. Air laut biru tenang sangat cocok untuk berenang, snorkeling, dan wahana watersport.',
        'image' => 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 460,
        'lat' => -7.128,
        'lng' => 113.956,
    ],
    'gililabak' => [
        'slug' => 'pulau-gili-labak',
        'name' => 'Pulau Gili Labak',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Surga bawah laut Madura yang sering dijuluki Bunaken-nya Jawa Timur. Pasir seputih tepung dengan terumbu karang warna-warni dan air laut sebening kaca kristal.',
        'image' => 'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
        'rating' => 5.0,
        'reviewCount' => 520,
        'lat' => -7.21,
        'lng' => 114.03,
    ],
    'giliyang' => [
        'slug' => 'pulau-giliyang-oksigen',
        'name' => 'Pulau Giliyang (Pulau Oksigen)',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Pulau dengan kadar oksigen tertinggi kedua di dunia (21,5%). Menyajikan udara paling murni menyegarkan, tebing karang pantai Batu Cangge, Pantai Ropet, serta gua-gua alami bersejarah.',
        'image' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.9,
        'reviewCount' => 310,
        'lat' => -6.983,
        'lng' => 114.183,
    ],
    'lososa' => [
        'slug' => 'taman-lososa-kalianget',
        'name' => 'Taman Lososa Kalianget',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Wahana rekreasi pemandian air dan kolam renang anak keluarga dengan pemandangan pesisir selat Kalianget dan fasilitas kafe santai.',
        'image' => 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.7,
        'reviewCount' => 180,
        'lat' => -7.056,
        'lng' => 113.93,
    ],
    'kangean' => [
        'slug' => 'kepulauan-kangean-sapeken',
        'name' => 'Kepulauan Kangean & Sapeken',
        'city' => 'Sumenep',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => 'Gugusan pulau eksotis terluar di timur Madura dengan taman laut alami tak tersentuh, pantai pasir putih Pantai Saur, dan kekayaan terumbu karang menakjubkan.',
        'image' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        'rating' => 4.8,
        'reviewCount' => 140,
        'lat' => -6.992,
        'lng' => 115.36,
    ],
];

$destinationMap = [];

foreach ($destinationsData as $key => $dest) {
    $destination = Destination::updateOrCreate(
        ['slug' => $dest['slug']],
        $dest
    );
    $destinationMap[$key] = $destination->id;
    echo "-> Destinasi {$dest['name']} siap (ID: {$destination->id})" . PHP_EOL;
}

// 3. DATA WAHANA & AKTIVITAS SUMENEP
$activitiesData = [
    // 1. Pantai Lombang
    [
        'slug' => 'atv-jelajah-hutan-cemara-lombang',
        'name' => 'Sewa ATV & Jelajah Hutan Cemara Lombang',
        'category' => 'ATV',
        'partnerKey' => 'lombang',
        'destinationKey' => 'lombang',
        'description' => 'Rasakan sensasi berkendara ATV melintasi jalur berpasir putih dan menjelajahi sejuknya lorong-lorong hutan cemara udang khas Pantai Lombang. Aman dan didampingi pemandu.',
        'price' => 50000,
        'durationMin' => 30,
        'capacityPerSlot' => 6,
        'minParticipants' => 1,
        'badge' => 'Terpopuler',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 142,
        'images' => [
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Unit ATV 150cc matic siap pakai',
            'Helm pengaman & kacamata goggle',
            'Briefing rute & panduan instruktur',
            'Foto dokumentasi di spot terbaik'
        ],
        'safety' => [
            'Wajib menggunakan helm',
            'Anak di bawah 10 tahun wajib berboncengan dengan orang dewasa',
            'Patuhi jalur lintasan yang telah ditentukan pemandu'
        ],
    ],
    [
        'slug' => 'wisata-berkuda-pesisir-pantai-lombang',
        'name' => 'Wisata Menunggang Kuda Pesisir Lombang',
        'category' => 'TOUR',
        'partnerKey' => 'lombang',
        'destinationKey' => 'lombang',
        'description' => 'Nikmati pengalaman santai dan romantis menyusuri garis pantai pasir putih Pantai Lombang dengan menunggangi kuda jinak yang dipandu pawang berpengalaman.',
        'price' => 35000,
        'durationMin' => 20,
        'capacityPerSlot' => 4,
        'minParticipants' => 1,
        'badge' => 'Favorit Keluarga',
        'isFeatured' => false,
        'rating' => 4.8,
        'reviewCount' => 88,
        'images' => [
            'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Pawang kuda pendamping selama berkeliling',
            'Helm berkuda anak & dewasa',
            'Bebas spot foto estetik di bibir pantai'
        ],
        'safety' => [
            'Berat badan maksimal 85 kg',
            'Mengikuti instruksi pawang pemandu'
        ],
    ],

    // 2. Pantai Slopeng
    [
        'slug' => 'sandboarding-jelajah-gumuk-pasir-slopeng',
        'name' => 'Sandboarding & Jelajah Gumuk Pasir Slopeng',
        'category' => 'WATER_SPORT',
        'partnerKey' => 'slopeng',
        'destinationKey' => 'slopeng',
        'description' => 'Rasakan keseruan meluncur di atas bukit pasir alami Pantai Slopeng dengan papan sandboarding khusus. Satu-satunya spot gumuk pasir terluas di Madura timur!',
        'price' => 25000,
        'durationMin' => 45,
        'capacityPerSlot' => 8,
        'minParticipants' => 1,
        'badge' => 'Unik',
        'isFeatured' => true,
        'rating' => 4.8,
        'reviewCount' => 112,
        'images' => [
            'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Sewa papan seluncur pasir (sandboard)',
            'Wax pelicin papan',
            'Instruksi dasar meluncur oleh kru lokal'
        ],
        'safety' => [
            'Kenakan pakaian yang nyaman',
            'Hindari meluncur saat pasir sangat basah setelah hujan lebat'
        ],
    ],
    [
        'slug' => 'atv-beach-safari-pantai-slopeng',
        'name' => 'ATV Beach Safari Pantai Slopeng',
        'category' => 'ATV',
        'partnerKey' => 'slopeng',
        'destinationKey' => 'slopeng',
        'description' => 'Jelajahi garis pesisir Pantai Slopeng yang luas dengan motor ATV bertenaga sambil menikmati panorama pohon siwalan dan hembusan angin laut utara.',
        'price' => 45000,
        'durationMin' => 30,
        'capacityPerSlot' => 6,
        'minParticipants' => 1,
        'badge' => 'Seru',
        'isFeatured' => false,
        'rating' => 4.7,
        'reviewCount' => 74,
        'images' => [
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Unit ATV lengkap bensin',
            'Helm pelindung kepala',
            'Panduan rute pantai'
        ],
        'safety' => [
            'Tetap jaga kecepatan aman di keramaian pengunjung'
        ],
    ],

    // 3. Pantai Sembilan Giligenting
    [
        'slug' => 'banana-boat-pantai-sembilan-giligenting',
        'name' => 'Banana Boat Pantai Sembilan Giligenting',
        'category' => 'BANANA_BOAT',
        'partnerKey' => 'sembilan',
        'destinationKey' => 'sembilan',
        'description' => 'Tingkatkan keceriaan liburan di Pantai Sembilan bersama sahabat dan keluarga dengan wahana Banana Boat yang ditarik speed boat berkecepatan tinggi.',
        'price' => 35000,
        'durationMin' => 15,
        'capacityPerSlot' => 6,
        'minParticipants' => 3,
        'badge' => 'Paling Populer',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 230,
        'images' => [
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Jaket pelampung (Life jacket) berstandar internasional',
            'Speedboat & driver berpengalaman',
            'Bilas air tawar setelah bermain'
        ],
        'safety' => [
            'Wajib bisa berenang / nyaman di air',
            'Wajib mengenakan life jacket terkancing rapat'
        ],
    ],
    [
        'slug' => 'jetski-ride-pantai-sembilan',
        'name' => 'Jetski Ride Teluk Pantai Sembilan',
        'category' => 'JETSKI',
        'partnerKey' => 'sembilan',
        'destinationKey' => 'sembilan',
        'description' => 'Pacu adrenalin Anda membelah laut tenang dan jernih di teluk Pantai Sembilan yang berbentuk angka 9 dengan Jetski modern.',
        'price' => 125000,
        'durationMin' => 20,
        'capacityPerSlot' => 4,
        'minParticipants' => 1,
        'badge' => 'Adrenalin',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 96,
        'images' => [
            'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Unit Jetski 1100cc',
            'Life vest & instruktur pendamping (jika pemula)',
            'Bahan bakar penuh'
        ],
        'safety' => [
            'Instruksi keselamatan 5 menit sebelum bermain',
            'Dilarang melintasi area yang telah dipasangi pelampung batas berenang'
        ],
    ],

    // 4. Pulau Gili Labak
    [
        'slug' => 'snorkeling-trip-coral-gili-labak',
        'name' => 'Snorkeling Trip & Terumbu Karang Gili Labak',
        'category' => 'SNORKELING',
        'partnerKey' => 'gililabak',
        'destinationKey' => 'gililabak',
        'description' => 'Paket komplit snorkeling di surga bawah laut Gili Labak. Berenang bersama ribuan ikan hias nemo dan nikmati keindahan terumbu karang warna-warni yang masih sangat asri.',
        'price' => 120000,
        'durationMin' => 120,
        'capacityPerSlot' => 12,
        'minParticipants' => 1,
        'badge' => 'Best Seller',
        'isFeatured' => true,
        'rating' => 5.0,
        'reviewCount' => 312,
        'images' => [
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Satu set alat snorkeling (masker, snorkel, fin kaki katak)',
            'Life jacket keselamatan pelampung',
            'Guide snorkeling lokal berpengalaman',
            'Foto bawah air (underwater photo GoPro)'
        ],
        'safety' => [
            'Dilarang menginjak atau merusak karang',
            'Didampingi pemandu berlisensi di setiap sesi'
        ],
    ],
    [
        'slug' => 'sewa-perahu-island-hopping-gili-labak',
        'name' => 'Sewa Perahu Tradisional & Island Hopping Gili Labak',
        'category' => 'BOAT',
        'partnerKey' => 'gililabak',
        'destinationKey' => 'gililabak',
        'description' => 'Sewa perahu wisata tradisional bermesin dari Pelabuhan Kombang/Kalianget menuju Pulau Gili Labak (PP). Kapasitas privat untuk rombongan keluarga atau teman.',
        'price' => 350000,
        'durationMin' => 240,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Privat Trip',
        'isFeatured' => false,
        'rating' => 4.9,
        'reviewCount' => 84,
        'images' => [
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Perahu kayu tradisional PP ke Gili Labak',
            'Nahkoda & ABK terlatih',
            'Jaket pelampung semua penumpang',
            'Asuransi perjalanan laut'
        ],
        'safety' => [
            'Berangkat tepat waktu sesuai kondisi cuaca dan gelombang BMKG'
        ],
    ],

    // 5. Pulau Giliyang (Pulau Oksigen)
    [
        'slug' => 'wisata-terapi-oksigen-murni-giliyang',
        'name' => 'Paket Wisata Terapi Oksigen Murni Giliyang',
        'category' => 'TOUR',
        'partnerKey' => 'giliyang',
        'destinationKey' => 'giliyang',
        'description' => 'Nikmati udara tersegar di dunia di titik kadar oksigen 21,5% Pulau Giliyang. Tur kesehatan ini mencakup kunjungan ke Titik Oksigen, Gua Air, dan Pantai Ropet.',
        'price' => 85000,
        'durationMin' => 180,
        'capacityPerSlot' => 10,
        'minParticipants' => 1,
        'badge' => 'Wisata Sehat',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 175,
        'images' => [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Transportasi Dorkas (motor roda tiga khas Giliyang) keliling pulau',
            'Pemandu lokal ramah',
            'Tiket masuk spot Titik Oksigen & Gua Air',
            'Kelapa muda segar di bibir pantai'
        ],
        'safety' => [
            'Sangat ramah lansia dan anak-anak',
            'Gunakan alas kaki anti-selip saat masuk ke area gua'
        ],
    ],

    // 6. Taman Lososa Kalianget
    [
        'slug' => 'tiket-wahana-kolam-renang-taman-lososa',
        'name' => 'Tiket Wahana Kolam Renang & Pemandian Lososa',
        'category' => 'WATER_SPORT',
        'partnerKey' => 'lososa',
        'destinationKey' => 'lososa',
        'description' => 'Rekreasi air keluarga di pesisir Kalianget. Nikmati kolam renang anak dan dewasa dengan perosotan air, gazebo santai, dan panorama laut selat Madura.',
        'price' => 20000,
        'durationMin' => 120,
        'capacityPerSlot' => 25,
        'minParticipants' => 1,
        'badge' => 'Hemat',
        'isFeatured' => false,
        'rating' => 4.7,
        'reviewCount' => 95,
        'images' => [
            'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Akses seluruh kolam renang (anak & dewasa)',
            'Fasilitas kamar bilas & ruang ganti',
            'Pelampung anak'
        ],
        'safety' => [
            'Anak di bawah 6 tahun wajib didampingi orang tua di area kolam'
        ],
    ],

    // 7. Kepulauan Kangean & Sapeken
    [
        'slug' => 'eksplorasi-bahari-pantai-saur-sapeken',
        'name' => 'Eksplorasi Bahari & Snorkeling Pantai Saur Sapeken',
        'category' => 'TOUR',
        'partnerKey' => 'kangean',
        'destinationKey' => 'kangean',
        'description' => 'Petualangan eksotis mengelilingi gugusan pulau karang di Sapeken dan Pantai Saur. Temukan keajaiban taman laut alami kepulauan terluar Sumenep.',
        'price' => 175000,
        'durationMin' => 240,
        'capacityPerSlot' => 8,
        'minParticipants' => 2,
        'badge' => 'Eksotis',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => 62,
        'images' => [
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
        ],
        'includes' => [
            'Sewa perahu keliling spot karang Pantai Saur',
            'Perlengkapan snorkeling lengkap',
            'Pemandu putra daerah berpengalaman',
            'Makan siang ikan bakar khas pulau'
        ],
        'safety' => [
            'Wajib mengenakan life jacket',
            'Wajib mengikuti arahan jadwal cuaca nahkoda kapal'
        ],
    ],
];

// Buat Activities & Schedules
$today = Carbon::today('Asia/Jakarta');
$timeSlots = ['08:00', '10:00', '13:00', '15:30'];

foreach ($activitiesData as $actData) {
    $partnerId = $partnerMap[$actData['partnerKey']];
    $destinationId = $destinationMap[$actData['destinationKey']];

    $activity = Activity::updateOrCreate(
        ['slug' => $actData['slug']],
        [
            'name' => $actData['name'],
            'category' => $actData['category'],
            'partnerId' => $partnerId,
            'destinationId' => $destinationId,
            'description' => $actData['description'],
            'price' => $actData['price'],
            'durationMin' => $actData['durationMin'],
            'capacityPerSlot' => $actData['capacityPerSlot'],
            'minParticipants' => $actData['minParticipants'],
            'badge' => $actData['badge'],
            'isFeatured' => $actData['isFeatured'],
            'rating' => $actData['rating'],
            'reviewCount' => $actData['reviewCount'],
            'images' => $actData['images'],
            'includes' => $actData['includes'],
            'safety' => $actData['safety'],
        ]
    );

    echo "-> Wahana berhasil dibuat: {$activity->name} (Rp " . number_format($activity->price, 0, ',', '.') . ")" . PHP_EOL;

    // Buat slot jadwal untuk 14 hari ke depan
    for ($i = 0; $i < 14; $i++) {
        $dateStr = $today->copy()->addDays($i)->toDateString();
        foreach ($timeSlots as $t) {
            Schedule::updateOrCreate(
                [
                    'activityId' => $activity->id,
                    'date' => $dateStr,
                    'time' => $t,
                ],
                [
                    'capacity' => $activity->capacityPerSlot,
                    'booked' => 0,
                    'price' => $activity->price,
                    'status' => 'AVAILABLE',
                ]
            );
        }
    }
}

echo "=== SEEDING SELESAI! SEMUA DATA WISATA, MITRA, DESTINASI, & WAHANA SUMENEP SUDAH AKTIF DENGAN SEMPURNA! ===" . PHP_EOL;
