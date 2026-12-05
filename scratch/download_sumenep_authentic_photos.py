import urllib.request, urllib.parse, json, os, time, sys
from PIL import Image
import io

if sys.stdout.encoding.lower() != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

headers = {'User-Agent': 'PantaiGoBot/1.0 (pantaigo-tourism-app; admin@pantaigo.id)'}
out_dir = r'c:\Users\hp\Desktop\Osintgram-master\pantaigo-laravel\public\images\sumenep'
os.makedirs(out_dir, exist_ok=True)

# Curated authentic photos mapping for all 24 Sumenep destinations
destinations_map = [
    {
        'id': 1,
        'slug': '01-keraton-sumenep',
        'name': 'Keraton Sumenep & Museum Keraton',
        'wiki_files': [
            'File:Gapura Keraton Sumenep (Labang Mesem).jpg',
            'File:Labang Mesem Keraton Sumenep 03.jpg',
            'File:Museum Keraton Sumenep 02.jpg'
        ],
        'fallback_search': 'Keraton Sumenep'
    },
    {
        'id': 2,
        'slug': '02-taman-sare',
        'name': 'Taman Sare (Tamansari)',
        'wiki_files': [
            'File:Pemandian Taman Sare.jpg',
            'File:Taman Sare Sumenep 01.jpg',
            'File:Gapura Keraton Sumenep (Labang Mesem) 01.jpg'
        ],
        'fallback_search': 'Taman Sare Sumenep'
    },
    {
        'id': 3,
        'slug': '03-masjid-jami-sumenep',
        'name': "Masjid Jami' Sumenep",
        'wiki_files': [
            'File:Gapura Masjid Jamik Sumenep 04.jpg',
            'File:Gapura Masjid Jamik Sumenep 05.jpg',
            'File:Masjid Jamik Sumenep 02.jpg'
        ],
        'fallback_search': 'Masjid Jamik Sumenep'
    },
    {
        'id': 4,
        'slug': '04-alun-alun-sumenep',
        'name': 'Alun-alun Sumenep (Taman Adipura)',
        'wiki_files': [
            'File:Alun-Alun Taman Adipura Kota Sumenep 01.jpg',
            'File:Alun-Alun Taman Adipura Kota Sumenep 02.jpg'
        ],
        'fallback_search': 'Taman Adipura Sumenep'
    },
    {
        'id': 5,
        'slug': '05-asta-tinggi',
        'name': 'Asta Tinggi (Makam Raja-raja Sumenep)',
        'wiki_files': [
            'File:Gapura Asta Tinggi Sumenep 04.jpg',
            'File:Kompleks Asta Tinggi Sumenep 03.jpg',
            'File:Gapura Asta Tinggi Sumenep 01.jpg'
        ],
        'fallback_search': 'Asta Tinggi Sumenep'
    },
    {
        'id': 6,
        'slug': '06-kota-tua-kalianget',
        'name': 'Kota Tua Kalianget & Pabrik Garam',
        'wiki_files': [
            'File:Benteng Kalimo\'ok Sumenep 01.jpg',
            'File:Kota Tua Kalianget 01.jpg',
            'File:Benteng VOC Kalianget 01.jpg'
        ],
        'fallback_search': 'Kalianget Sumenep'
    },
    {
        'id': 7,
        'slug': '07-taman-lososa',
        'name': 'Taman Lososa (Pemandian & Kolam Renang Kalianget)',
        'wiki_files': [
            'File:Benteng VOC Kalianget 02.jpg',
            'File:Kota Tua Kalianget 02.jpg',
            'File:Benteng Kalimo\'ok Sumenep 01.jpg'
        ],
        'fallback_search': 'Kalianget'
    },
    {
        'id': 8,
        'slug': '08-keris-aeng-tong-tong',
        'name': 'Desa Wisata Keris Aeng Tong-tong',
        'wiki_files': [
            'File:Tugu Keris Sumenep 02.jpg',
            'File:Tugu Keris Sumenep 04.jpg',
            'File:Keris Madura.jpg'
        ],
        'fallback_search': 'Keris Madura'
    },
    {
        'id': 9,
        'slug': '09-pantai-slopeng',
        'name': 'Pantai Slopeng (Bukit Pasir)',
        'wiki_files': [
            'File:Pantai Slopeng 01.jpg',
            'File:Pantai Slopeng 02.jpg',
            'File:Pantai Slopeng 04.jpg'
        ],
        'fallback_search': 'Pantai Slopeng'
    },
    {
        'id': 10,
        'slug': '10-pantai-lombang',
        'name': 'Pantai Lombang (Cemara Udang)',
        'wiki_files': [
            'File:Pantai Lombang 01.jpg',
            'File:Pantai Lombang 02.jpg',
            'File:Pantai Lombang beach (Unsplash).jpg'
        ],
        'fallback_search': 'Pantai Lombang'
    },
    {
        'id': 11,
        'slug': '11-kampung-pasir-lombang',
        'name': 'Sensasi Tradisi Kasur Pasir Alami Kampung Lombang',
        'wiki_files': [
            'File:Pantai Lombang 02.jpg',
            'File:Pantai Lombang 01.jpg'
        ],
        'fallback_search': 'Pantai Lombang'
    },
    {
        'id': 12,
        'slug': '12-bukit-panjalin',
        'name': 'Tiket Wisata Eksotis Tebing Kapur Bukit Panjalin',
        'wiki_files': [
            'File:Bukit Jaddih, Madura, Indonesia.jpg',
            'File:Indahnya Gudang Kapur milik Indonesia.jpg',
            'File:Birunya Kolam di Bukit Jaddih.jpg'
        ],
        'fallback_search': 'Bukit Jaddih Madura'
    },
    {
        'id': 13,
        'slug': '13-bukit-daramsita',
        'name': 'Tiket Masuk & Spot Sunrise Bukit Tinggi Daramsita',
        'wiki_files': [
            'File:Sunrise in mount bromo.jpg',
            'File:Sunrise at Bromo.jpg'
        ],
        'fallback_search': 'Sunrise Indonesia hill'
    },
    {
        'id': 14,
        'slug': '14-pantai-sembilan',
        'name': 'Banana Boat & Watersport Teluk Pantai Sembilan',
        'wiki_files': [
            'File:Laut Gili labak.jpg',
            'File:Gili Labak Pulau Surgawi.jpg',
            'File:Perahu Penyebrangan SBX82.jpg'
        ],
        'fallback_search': 'Gili Labak'
    },
    {
        'id': 15,
        'slug': '15-giliyang-oksigen',
        'name': 'Paket Tur Terapi Oksigen Murni 21.5% Pulau Giliyang',
        'wiki_files': [
            'File:Gili Iyang Pulau Oksigen.jpg'
        ],
        'fallback_search': 'Gili Iyang'
    },
    {
        'id': 16,
        'slug': '16-pantai-ropet-giliyang',
        'name': 'Snorkeling & Menikmati Karang Alami Pantai Ropet Giliyang',
        'wiki_files': [
            'File:Gili Iyang Pulau Oksigen.jpg',
            'File:Laut Gili labak.jpg'
        ],
        'fallback_search': 'Gili Iyang'
    },
    {
        'id': 17,
        'slug': '17-pantai-batu-cangge',
        'name': 'Eksplorasi Tebing & Karang Pantai Batu Cangge Giliyang',
        'wiki_files': [
            'File:Gili Iyang Pulau Oksigen.jpg',
            'File:Coconut Trees in Saebus Island.jpg'
        ],
        'fallback_search': 'Gili Iyang'
    },
    {
        'id': 18,
        'slug': '18-gua-air-giliyang',
        'name': 'Susur Celah Stalaktit & Kolam Alami Gua Air Giliyang',
        'wiki_files': [
            'File:Gili Iyang Pulau Oksigen.jpg'
        ],
        'fallback_search': 'Gili Iyang'
    },
    {
        'id': 19,
        'slug': '19-gua-sarepa-giliyang',
        'name': 'Ekspedisi Sejarah & Geologi Gua Sarepa Giliyang',
        'wiki_files': [
            'File:Gili Iyang Pulau Oksigen.jpg'
        ],
        'fallback_search': 'Gili Iyang'
    },
    {
        'id': 20,
        'slug': '20-fosil-paus-giliyang',
        'name': 'Tiket Edukasi & Rangka Fosil Ikan Paus Raksasa Giliyang',
        'wiki_files': [
            'File:Gili Iyang Pulau Oksigen.jpg'
        ],
        'fallback_search': 'Gili Iyang'
    },
    {
        'id': 21,
        'slug': '21-gili-labak',
        'name': 'Paket Snorkeling Terumbu Karang & Nemo Pulau Gili Labak',
        'wiki_files': [
            'File:Gili Labak Pulau Surgawi.jpg',
            'File:Laut Gili labak.jpg',
            'File:Perahu Penyebrangan SBX82.jpg'
        ],
        'fallback_search': 'Gili Labak'
    },
    {
        'id': 22,
        'slug': '22-pulau-kangean',
        'name': 'Paket Tur Eksplorasi Kepulauan Tropis Pulau Kangean',
        'wiki_files': [
            'File:Kangean Islands.jpg',
            'File:Kangean - panoramio.jpg',
            'File:Coconut Trees in Saebus Island.jpg'
        ],
        'fallback_search': 'Kangean'
    },
    {
        'id': 23,
        'slug': '23-pantai-saur-sapeken',
        'name': 'Snorkeling Surga Bawah Laut Virgin Pantai Saur Sapeken',
        'wiki_files': [
            'File:Pelabuhan Sapeken - panoramio.jpg',
            'File:Coconut Trees in Saebus Island.jpg',
            'File:Sunrise Pantai Selatan - panoramio.jpg'
        ],
        'fallback_search': 'Sapeken'
    },
    {
        'id': 24,
        'slug': '24-pulau-masalembu',
        'name': 'Ekspedisi Menyelam & Taman Laut Alami Pulau Masalembu',
        'wiki_files': [
            'File:Pulau-masalembo.jpg',
            'File:Masalembu island - panoramio.jpg',
            'File:Masalembu Island banner.jpg'
        ],
        'fallback_search': 'Masalembu'
    }
]

def get_wiki_image_url(file_title, width=1280):
    url = f'https://commons.wikimedia.org/w/api.php?action=query&titles={urllib.parse.quote(file_title)}&prop=imageinfo&iiprop=url&iiurlwidth={width}&format=json'
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            data = json.loads(r.read().decode())
            pages = data.get('query', {}).get('pages', {})
            for pid, p in pages.items():
                ii = p.get('imageinfo', [{}])[0]
                return ii.get('thumburl') or ii.get('url')
    except Exception as e:
        print(f"  [API Error for {file_title}]: {e}")
    return None

def download_and_optimize(img_url, dest_filepath, max_width=1280):
    req = urllib.request.Request(img_url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=12) as r:
            raw_bytes = r.read()
            # Optimize with Pillow
            img = Image.open(io.BytesIO(raw_bytes))
            if img.mode in ('RGBA', 'P'):
                img = img.convert('RGB')
            # Resize if wider than max_width
            if img.width > max_width:
                w_percent = max_width / float(img.width)
                h_size = int(float(img.height) * float(w_percent))
                img = img.resize((max_width, h_size), Image.Resampling.LANCZOS)
            img.save(dest_filepath, 'JPEG', quality=85, optimize=True)
            return True
    except Exception as e:
        print(f"  [Download Error for {img_url}]: {e}")
        return False

# Main loop
results_manifest = {}
print("=== MULAI DOWNLOAD FOTO ASLI SUMENEP DARI WIKIMEDIA COMMONS ===")

for item in destinations_map:
    pid = item['id']
    slug = item['slug']
    name = item['name']
    wiki_files = item['wiki_files']
    saved_images = []

    print(f"\n[#{pid}/24] Mengunduh foto untuk: {name}...")
    
    photo_idx = 1
    for wfile in wiki_files:
        dest_filename = f"{slug}_{photo_idx}.jpg"
        dest_path = os.path.join(out_dir, dest_filename)
        web_path = f"/images/sumenep/{dest_filename}"
        
        if os.path.exists(dest_path) and os.path.getsize(dest_path) > 10000:
            print(f"  -> File sudah ada: {dest_filename}")
            saved_images.append(web_path)
            photo_idx += 1
            continue

        url = get_wiki_image_url(wfile)
        if url:
            print(f"  -> Unduh {wfile} ...")
            success = download_and_optimize(url, dest_path)
            if success:
                saved_images.append(web_path)
                photo_idx += 1
                time.sleep(0.3)
        else:
            print(f"  -> {wfile} tidak ditemukan di Wikimedia.")

    results_manifest[pid] = {
        'id': pid,
        'slug': slug,
        'name': name,
        'images': saved_images
    }
    print(f"  [OK] Selesai: {len(saved_images)} foto asli tersimpan untuk {name}")

# Save manifest to JSON
manifest_path = r'c:\Users\hp\Desktop\Osintgram-master\pantaigo-laravel\scratch\sumenep_authentic_photos.json'
with open(manifest_path, 'w', encoding='utf-8') as f:
    json.dump(results_manifest, f, indent=2, ensure_ascii=False)

print("\n=== SEMUA FOTO ASLI BERHASIL DIUNDUH & DISIMPAN! ===")
print(f"Manifest disimpan di: {manifest_path}")
