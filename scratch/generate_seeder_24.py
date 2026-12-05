import json, os

with open('scratch/sumenep_all_24.json', encoding='utf-8') as f:
    items = json.load(f)

# Curated configurations for each item
config_map = {
    1: {
        'partnerEmail': 'mitra.keraton@pantaigo.id',
        'partnerName': 'Balai Pelestari Keraton & Museum Sumenep',
        'ownerName': 'R.P. Abdurrahman',
        'category': 'TOUR',
        'price': 10000,
        'durationMin': 90,
        'capacityPerSlot': 30,
        'badge': 'Wisata Sejarah',
        'actName': 'Tiket Masuk & Tur Edukasi Keraton Sumenep',
        'images': [
            'https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Akses Museum Keraton & Kereta Kencana', 'Pemandu Sejarah Lokal', 'Brosur Silsilah Bangsawan Sumenep'],
        'safety': ['Dilarang menyentuh benda pusaka tanpa izin', 'Jaga kesopanan berpakaian']
    },
    2: {
        'partnerEmail': 'mitra.tamansare@pantaigo.id',
        'partnerName': 'Pengelola Cagar Budaya Taman Sare',
        'ownerName': 'Siti Maryam',
        'category': 'TOUR',
        'price': 5000,
        'durationMin': 45,
        'capacityPerSlot': 20,
        'badge': 'Cagar Budaya',
        'actName': 'Tiket Masuk Kolam Bersejarah Taman Sare',
        'images': [
            'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Tiket Masuk Area Taman Sare', 'Akses Kolam & Gazebo', 'Spot Foto Estetik'],
        'safety': ['Hati-hati lantai licin di sekitar kolam pemandian', 'Dilarang membuang sampah ke dalam kolam']
    },
    3: {
        'partnerEmail': 'mitra.masjidjami@pantaigo.id',
        'partnerName': 'Ta\'mir & Pemandu Religi Masjid Jami\'',
        'ownerName': 'K.H. Zainal Arifin',
        'category': 'TOUR',
        'price': 5000,
        'durationMin': 45,
        'capacityPerSlot': 40,
        'badge': 'Wisata Religi',
        'actName': 'Tur Arsitektur & Religi Masjid Jami\' Sumenep',
        'images': [
            'https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Infaq Pemeliharaan Masjid', 'Pemandu Sejarah Akulturasi Arsitektur', 'Air Mineral'],
        'safety': ['Wajib berbusana sopan dan menutup aurat', 'Menjaga ketenangan ibadah']
    },
    4: {
        'partnerEmail': 'mitra.alunalun@pantaigo.id',
        'partnerName': 'Paguyuban Rekreasi Alun-alun Sumenep',
        'ownerName': 'Herman Susanto',
        'category': 'WATER_SPORT',
        'price': 15000,
        'durationMin': 30,
        'capacityPerSlot': 15,
        'badge': 'Rekreasi Kota',
        'actName': 'Sewa Sepeda Listrik & Wahana Alun-alun Sumenep',
        'images': [
            'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Unit Sepeda Listrik / Skuter Matic', 'Helm Anak & Dewasa', 'Akses Jalur Khusus Alun-alun'],
        'safety': ['Kecepatan dibatasi 15 km/jam', 'Gunakan jalur yang telah ditentukan']
    },
    5: {
        'partnerEmail': 'mitra.astatinggi@pantaigo.id',
        'partnerName': 'Yayasan Pengelola Makam Asta Tinggi',
        'ownerName': 'R.B. Mukhlis',
        'category': 'TOUR',
        'price': 10000,
        'durationMin': 60,
        'capacityPerSlot': 25,
        'badge': 'Ziarah & Religi',
        'actName': 'Ziarah Budaya & Wisata Religi Asta Tinggi',
        'images': [
            'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Pemandu Ziarah Makam Para Raja', 'Buku Panduan Doa & Sejarah', 'Kupon Parkir'],
        'safety': ['Jaga adab kesopanan dan kesucian area makam', 'Lepas alas kaki saat memasuki cungkup']
    },
    6: {
        'partnerEmail': 'mitra.kotatua@pantaigo.id',
        'partnerName': 'Kalianget Heritage Community',
        'ownerName': 'Budi Hartono',
        'category': 'TOUR',
        'price': 25000,
        'durationMin': 90,
        'capacityPerSlot': 15,
        'badge': 'Heritage Kolonial',
        'actName': 'Heritage Walking Tour Kota Tua Kalianget & Pabrik Garam',
        'images': [
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Pemandu Bangunan Bersejarah Belanda', 'Kunjungan Tambak Garam Tertua', 'Air Kelapa Muda'],
        'safety': ['Gunakan alas kaki yang nyaman', 'Kenakan topi atau payung pelindung matahari']
    },
    7: {
        'partnerEmail': 'mitra.lososa@pantaigo.id',
        'partnerName': 'Pengelola Wisata Rekreasi Lososa',
        'ownerName': 'Drs. Hendro Wibowo',
        'category': 'WATER_SPORT',
        'price': 20000,
        'durationMin': 120,
        'capacityPerSlot': 30,
        'badge': 'Wahana Air Keluarga',
        'actName': 'Tiket Wahana Kolam Renang & Pemandian Lososa',
        'images': [
            'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Tiket Masuk Kolam Dewasa & Anak', 'Akses Gazebo Pantai', 'Kamar Bilas Air Bersih'],
        'safety': ['Anak di bawah 6 tahun wajib didampingi orang tua', 'Gunakan pakaian renang yang layak']
    },
    8: {
        'partnerEmail': 'mitra.aengtongtong@pantaigo.id',
        'partnerName': 'Paguyuban Empu Keris Aeng Tong-tong',
        'ownerName': 'Empu Sanusi',
        'category': 'TOUR',
        'price': 35000,
        'durationMin': 90,
        'capacityPerSlot': 12,
        'badge': 'Warisan UNESCO',
        'actName': 'Workshop Menempa & Edukasi Budaya Keris Aeng Tong-tong',
        'images': [
            'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1590059390047-51f3353592eb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Praktik Tempa Besi Keris Bersama Empu', 'Penjelasan Filosofi Pamor & Dapur', 'Souvenir Miniatur Keris'],
        'safety': ['Wajib menggunakan sarung tangan pelindung saat di dekat tungku api', 'Jaga jarak aman dari percikan tempa']
    },
    9: {
        'partnerEmail': 'mitra.slopeng@pantaigo.id',
        'partnerName': 'Pokdarwis Pantai Slopeng',
        'ownerName': 'Supriyadi',
        'category': 'ATV',
        'price': 45000,
        'durationMin': 30,
        'capacityPerSlot': 10,
        'badge': 'Gumuk Pasir',
        'actName': 'ATV Safari & Sandboarding Gumuk Pasir Pantai Slopeng',
        'images': [
            'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Unit ATV 150cc Siap Pakai', 'Papan Sandboarding Khusus Pasir', 'Helm Pelindung & Goggle'],
        'safety': ['Wajib memakai helm pengaman', 'Patuhi batas wilayah berkendara']
    },
    10: {
        'partnerEmail': 'mitra.lombang@pantaigo.id',
        'partnerName': 'Pokdarwis Pantai Lombang',
        'ownerName': 'H. Ahmad Fauzi',
        'category': 'ATV',
        'price': 50000,
        'durationMin': 30,
        'capacityPerSlot': 10,
        'badge': 'Hutan Cemara',
        'actName': 'Sewa ATV & Jelajah Hutan Cemara Udang Pantai Lombang',
        'images': [
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Unit ATV Matic Bertenaga', 'Helm Pengaman & Panduan Rute', 'Dokumentasi Foto'],
        'safety': ['Wajib mengenakan helm', 'Anak kecil wajib berboncengan dengan orang dewasa']
    },
    11: {
        'partnerEmail': 'mitra.kampungpasir@pantaigo.id',
        'partnerName': 'Komunitas Budaya Kasur Pasir Lombang',
        'ownerName': 'Mulyadi',
        'category': 'TOUR',
        'price': 20000,
        'durationMin': 60,
        'capacityPerSlot': 15,
        'badge': 'Tradisi Unik',
        'actName': 'Sensasi Tradisi Kasur Pasir Alami Kampung Lombang',
        'images': [
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Sesi Terapi Tidur di Pasir Halus', 'Edukasi Khasiat Pasir Bagi Tubuh', 'Teh Hangat Tradisional'],
        'safety': ['Gunakan pakaian santai', 'Bilas air tawar setelah sesi selesai']
    },
    12: {
        'partnerEmail': 'mitra.panjalin@pantaigo.id',
        'partnerName': 'Pengelola Wisata Bukit Panjalin',
        'ownerName': 'Sukardi',
        'category': 'TOUR',
        'price': 15000,
        'durationMin': 60,
        'capacityPerSlot': 20,
        'badge': 'Spot Foto Eksotis',
        'actName': 'Tiket Wisata Eksotis Tebing Kapur Bukit Panjalin',
        'images': [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Tiket Masuk Kawasan Tebing Kapur', 'Akses Semua Spot Foto Instagramable', 'Kupon Parkir'],
        'safety': ['Hati-hati di tepian jurang tebing kapur', 'Gunakan sepatu anti selip']
    },
    13: {
        'partnerEmail': 'mitra.daramsita@pantaigo.id',
        'partnerName': 'Pokdarwis Bukit Tinggi Daramsita',
        'ownerName': 'Wahyu Hidayat',
        'category': 'TOUR',
        'price': 15000,
        'durationMin': 60,
        'capacityPerSlot': 20,
        'badge': 'Panorama Bukit',
        'actName': 'Tiket Masuk & Spot Sunrise Bukit Tinggi Daramsita',
        'images': [
            'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Tiket Masuk Puncak Bukit', 'Akses Gardu Pandang 360 Derajat', 'Spot Foto Sayap & Rumah Pohon'],
        'safety': ['Berhati-hati saat menaiki tangga gardu pandang']
    },
    14: {
        'partnerEmail': 'mitra.sembilan@pantaigo.id',
        'partnerName': 'Giligenting Bahari Tour',
        'ownerName': 'Bambang Irawan',
        'category': 'BANANA_BOAT',
        'price': 35000,
        'durationMin': 20,
        'capacityPerSlot': 8,
        'badge': 'Pantai Angka 9',
        'actName': 'Banana Boat & Watersport Teluk Pantai Sembilan',
        'images': [
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Unit Banana Boat & Speedboat Penarik', 'Life Jacket Pelampung Standar Internasional', 'Bilas Air Bersih'],
        'safety': ['Wajib mengenakan pelampung terkancing rapat', 'Bisa berenang atau tenang saat di air laut']
    },
    15: {
        'partnerEmail': 'mitra.giliyang@pantaigo.id',
        'partnerName': 'Giliyang Oxygen Tour',
        'ownerName': 'M. Mansur',
        'category': 'TOUR',
        'price': 85000,
        'durationMin': 180,
        'capacityPerSlot': 12,
        'badge': 'Oksigen 21.5%',
        'actName': 'Paket Tur Terapi Oksigen Murni 21.5% Pulau Giliyang',
        'images': [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Keliling Pulau Naik Motor Roda 3 (Dorkas)', 'Kunjungan Titik Oksigen Tertinggi Dunia', 'Kelapa Muda Segar'],
        'safety': ['Sangat aman untuk lansia dan terapi pernapasan']
    },
    16: {
        'partnerEmail': 'mitra.ropet@pantaigo.id',
        'partnerName': 'Pokdarwis Pantai Ropet Giliyang',
        'ownerName': 'Achmad Subroto',
        'category': 'SNORKELING',
        'price': 30000,
        'durationMin': 60,
        'capacityPerSlot': 10,
        'badge': 'Karang Alami',
        'actName': 'Snorkeling & Menikmati Karang Alami Pantai Ropet Giliyang',
        'images': [
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Masker Snorkel & Fin Kaki Katak', 'Pelampung Keselamatan', 'Pemandu Laut Lokal'],
        'safety': ['Dilarang menginjak terumbu karang hidup']
    },
    17: {
        'partnerEmail': 'mitra.batucangge@pantaigo.id',
        'partnerName': 'Batu Cangge Adventure',
        'ownerName': 'Lukman Hakim',
        'category': 'TOUR',
        'price': 25000,
        'durationMin': 60,
        'capacityPerSlot': 15,
        'badge': 'Tebing Karang',
        'actName': 'Eksplorasi Tebing & Karang Pantai Batu Cangge Giliyang',
        'images': [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Tiket Masuk Jalur Tebing Karang', 'Pemandu Jalur Pantai', 'Spot Foto Sunset Terbaik'],
        'safety': ['Gunakan sandal/sepatu gunung yang tidak licin']
    },
    18: {
        'partnerEmail': 'mitra.guaair@pantaigo.id',
        'partnerName': 'Pemandu Geowisata Gua Air Giliyang',
        'ownerName': 'Haris Munandar',
        'category': 'TOUR',
        'price': 25000,
        'durationMin': 45,
        'capacityPerSlot': 10,
        'badge': 'Gua Alami',
        'actName': 'Susur Celah Stalaktit & Kolam Alami Gua Air Giliyang',
        'images': [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Senter Kepala (Headlamp)', 'Pemandu Susur Gua Berpengalaman', 'Tiket Masuk Konservasi Gua'],
        'safety': ['Hati-hati tetesan air dan bebatuan stalaktit']
    },
    19: {
        'partnerEmail': 'mitra.guasarepa@pantaigo.id',
        'partnerName': 'Geowisata Gua Sarepa',
        'ownerName': 'Zainuddin',
        'category': 'TOUR',
        'price': 25000,
        'durationMin': 45,
        'capacityPerSlot': 10,
        'badge': 'Geowisata',
        'actName': 'Ekspedisi Sejarah & Geologi Gua Sarepa Giliyang',
        'images': [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Penerangan Headlamp', 'Pemandu Arkeologi Lokal', 'Buku Mini Sejarah Gua'],
        'safety': ['Dilarang mencoret-coret dinding gua']
    },
    20: {
        'partnerEmail': 'mitra.fosilpaus@pantaigo.id',
        'partnerName': 'Museum Fosil Bahari Giliyang',
        'ownerName': 'Mahfud',
        'category': 'TOUR',
        'price': 15000,
        'durationMin': 45,
        'capacityPerSlot': 20,
        'badge': 'Edukasi Bahari',
        'actName': 'Tiket Edukasi & Rangka Fosil Ikan Paus Raksasa Giliyang',
        'images': [
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Akses Melihat Rangka Paus Asli Puluhan Meter', 'Penjelasan Edukasi Biologi Laut', 'Foto Bersama'],
        'safety': ['Dilarang menduduki atau memegang rangka tulang yang rapuh']
    },
    21: {
        'partnerEmail': 'mitra.gililabak@pantaigo.id',
        'partnerName': 'Gili Labak Marine Adventure',
        'ownerName': 'Kholilurrahman',
        'category': 'SNORKELING',
        'price': 120000,
        'durationMin': 120,
        'capacityPerSlot': 12,
        'badge': 'Bunaken-nya Madura',
        'actName': 'Paket Snorkeling Terumbu Karang & Nemo Pulau Gili Labak',
        'images': [
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Set Lengkap Alat Snorkeling & Fin', 'Life Jacket Pelampung', 'Pemandu Bawah Air', 'Dokumentasi GoPro Underwater'],
        'safety': ['Wajib mengenakan pelampung', 'Ikuti instruksi pemandu demi kelestarian terumbu karang']
    },
    22: {
        'partnerEmail': 'mitra.kangean@pantaigo.id',
        'partnerName': 'Kangean Island Explorer',
        'ownerName': 'Rizal Fahmi',
        'category': 'BOAT',
        'price': 150000,
        'durationMin': 240,
        'capacityPerSlot': 15,
        'badge': 'Kepulauan Terluar',
        'actName': 'Paket Tur Eksplorasi Kepulauan Tropis Pulau Kangean',
        'images': [
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Perahu Jelajah Antar Teluk Kangean', 'Pemandu Putra Daerah', 'Kelapa Muda & Snack Khas'],
        'safety': ['Wajib membawa jaket penahan angin laut', 'Perjalanan mengikuti jadwal kapal resmi']
    },
    23: {
        'partnerEmail': 'mitra.sapeken@pantaigo.id',
        'partnerName': 'Sapeken Marine Eco-Tour',
        'ownerName': 'Faris Alatas',
        'category': 'SNORKELING',
        'price': 175000,
        'durationMin': 180,
        'capacityPerSlot': 8,
        'badge': 'Taman Laut Virgin',
        'actName': 'Snorkeling Surga Bawah Laut Virgin Pantai Saur Sapeken',
        'images': [
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Sewa Perahu Tradisional Menuju Pantai Saur', 'Alat Snorkeling Lengkap', 'Makan Siang Ikan Bakar'],
        'safety': ['Wajib menggunakan pelampung saat di laut lepas']
    },
    24: {
        'partnerEmail': 'mitra.masalembu@pantaigo.id',
        'partnerName': 'Masalembu Deep Sea Diving',
        'ownerName': 'Kapten Baharuddin',
        'category': 'DIVING',
        'price': 200000,
        'durationMin': 240,
        'capacityPerSlot': 6,
        'badge': 'Diving Eksotis',
        'actName': 'Ekspedisi Menyelam & Taman Laut Alami Pulau Masalembu',
        'images': [
            'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544551763-77ef2d0cf96c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
        ],
        'includes': ['Perahu Khusus Selam & Divemaster Berlisensi', 'Tabung Scuba & Pemberat', 'Makan Siang Nelayan Lokal'],
        'safety': ['Wajib memiliki lisensi selam minimal Open Water Diver', 'Patuhi tabel dekompresi']
    }
}

# Generate PHP script content
php_lines = [
    '<?php',
    '',
    'require __DIR__ . \'/../vendor/autoload.php\';',
    '$app = require_once __DIR__ . \'/../bootstrap/app.php\';',
    '$kernel = $app->make(Illuminate\\Contracts\\Console\\Kernel::class);',
    '$kernel->bootstrap();',
    '',
    'use App\\Models\\User;',
    'use App\\Models\\Partner;',
    'use App\\Models\\Destination;',
    'use App\\Models\\Activity;',
    'use App\\Models\\Schedule;',
    'use Illuminate\\Support\\Facades\\Hash;',
    'use Illuminate\\Support\\Str;',
    'use Carbon\\Carbon;',
    '',
    'echo "=== MEMULAI SEEDING 24 WAHANA & DESTINASI SUMENEP ===" . PHP_EOL;',
    '',
    '// 1. DATA USER & PARTNER',
    '$partners = [];'
]

for it in items:
    no = int(it['No'])
    cfg = config_map[no]
    name = cfg['partnerName']
    owner = cfg['ownerName']
    email = cfg['partnerEmail']
    kec = it.get('Kecamatan', 'Sumenep')
    loc = f"Kec. {kec}, Sumenep, Madura"
    desc = f"Operator dan pengelola resmi wisata {it.get('Nama Wisata')} di {loc}."
    color = "#FF8A3D"
    
    php_lines.append(f"""
// #{no}: {name}
$user_{no} = User::updateOrCreate(
    ['email' => '{email}'],
    [
        'name' => '{owner} ({name})',
        'phone' => '081234567{no:03d}',
        'password' => Hash::make('password123'),
        'role' => 'PARTNER',
        'avatarColor' => 'from-blue-500 to-cyan-500',
    ]
);

$partner_{no} = Partner::updateOrCreate(
    ['email' => '{email}'],
    [
        'slug' => Str::slug('{name}'),
        'name' => '{name}',
        'ownerName' => '{owner}',
        'phone' => '081234567{no:03d}',
        'location' => '{loc}',
        'description' => '{desc}',
        'status' => 'VERIFIED',
        'rating' => 4.9,
        'logoColor' => '{color}',
    ]
);
echo "Mitra #{no} siap: {email}" . PHP_EOL;
""")

php_lines.append('\n// 2. DATA DESTINASI (LENGKAP DENGAN KOORDINAT LAT/LNG)\n')

for it in items:
    no = int(it['No'])
    cfg = config_map[no]
    nama_wisata = it['Nama Wisata']
    clean_name = it['Nama Wisata'].lower().replace(' ', '-').replace('&', 'dan').replace("'", '').replace('(', '').replace(')', '')
    slug = f"wisata-{clean_name}"
    kec = it.get('Kecamatan', 'Sumenep')
    lat = float(it.get('Latitude', -7.0))
    lng = float(it.get('Longitude', 113.8))
    desc = it.get('Daya Tarik & Aktivitas', nama_wisata).replace("'", "\\'")
    tips = it.get('Catatan Fasilitas / Tips', '').replace("'", "\\'")
    if tips:
        desc += f" (Tips: {tips})"
    img = cfg['images'][0]

    php_lines.append(f"""
$dest_{no} = Destination::updateOrCreate(
    ['slug' => '{slug}'],
    [
        'name' => '{nama_wisata}',
        'city' => 'Sumenep ({kec})',
        'province' => 'Jawa Timur',
        'island' => 'Madura',
        'description' => '{desc}',
        'image' => '{img}',
        'rating' => 4.9,
        'reviewCount' => {50 + no * 12},
        'lat' => {lat},
        'lng' => {lng},
    ]
);
echo "Destinasi #{no} siap: {nama_wisata} ({lat}, {lng})" . PHP_EOL;
""")

php_lines.append('\n// 3. DATA AKTIVITAS / WAHANA & SCHEDULES\n')
php_lines.append('$today = Carbon::today(\'Asia/Jakarta\');')
php_lines.append('$timeSlots = [\'08:00\', \'10:00\', \'13:00\', \'15:30\'];\n')

for it in items:
    no = int(it['No'])
    cfg = config_map[no]
    act_name = cfg['actName']
    slug = f"act-{no}-{act_name.lower().replace(' ', '-').replace('&', 'dan').replace('\'', '').replace('(', '').replace(')', '').replace('.', '')}"
    cat = cfg['category']
    price = cfg['price']
    dur = cfg['durationMin']
    cap = cfg['capacityPerSlot']
    badge = cfg['badge']
    imgs_json = json.dumps(cfg['images']).replace("'", "\\'")
    inc_json = json.dumps(cfg['includes']).replace("'", "\\'")
    saf_json = json.dumps(cfg['safety']).replace("'", "\\'")
    desc = it.get('Daya Tarik & Aktivitas', act_name).replace("'", "\\'")
    jarak = it.get('Jarak dari Pusat Kota Sumenep (km)', '-')
    waktu = it.get('Estimasi Waktu Darat (menit)', '-')
    moda = it.get('Moda Akses', '-')
    desc += f" Jarak dari pusat kota: {jarak} km ({waktu} menit via {moda})."

    php_lines.append(f"""
$act_{no} = Activity::updateOrCreate(
    ['slug' => '{slug}'],
    [
        'name' => '{act_name}',
        'category' => '{cat}',
        'partnerId' => $partner_{no}->id,
        'destinationId' => $dest_{no}->id,
        'description' => '{desc}',
        'price' => {price},
        'durationMin' => {dur},
        'capacityPerSlot' => {cap},
        'minParticipants' => 1,
        'badge' => '{badge}',
        'isFeatured' => true,
        'rating' => 4.9,
        'reviewCount' => {60 + no * 15},
        'images' => json_decode('{imgs_json}', true),
        'includes' => json_decode('{inc_json}', true),
        'safety' => json_decode('{saf_json}', true),
    ]
);
echo "Wahana #{no} siap: {act_name} (Rp {price:,})" . PHP_EOL;

for ($i = 0; $i < 14; $i++) {{
    $dateStr = $today->copy()->addDays($i)->toDateString();
    foreach ($timeSlots as $t) {{
        Schedule::updateOrCreate(
            [
                'activityId' => $act_{no}->id,
                'date' => $dateStr,
                'time' => $t,
            ],
            [
                'capacity' => $act_{no}->capacityPerSlot,
                'booked' => 0,
                'price' => $act_{no}->price,
                'status' => 'AVAILABLE',
            ]
        );
    }}
}}
""")

php_lines.append('\necho "=== SELESAI! SEMUA 24 WAHANA & DESTINASI BERHASIL DIAKTIFKAN ===" . PHP_EOL;')

with open('scratch/seed_all_24_sumenep.php', 'w', encoding='utf-8') as out:
    out.write('\n'.join(php_lines))

print('Seeder script scratch/seed_all_24_sumenep.php generated successfully!')
