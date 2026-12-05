import json

with open('scratch/sumenep_all_24.json', encoding='utf-8') as f:
    items = json.load(f)

from generate_seeder_24 import config_map

records = []

for it in items:
    no = int(it['No'])
    cfg = config_map[no]
    nama_wisata = it['Nama Wisata']
    kec = it.get('Kecamatan', 'Sumenep')
    lat = float(it.get('Latitude', -7.0))
    lng = float(it.get('Longitude', 113.8))
    
    clean_name = nama_wisata.lower().replace(' ', '-').replace('&', 'dan').replace("'", '').replace('(', '').replace(')', '')
    dest_slug = f"wisata-{clean_name}"
    
    jarak = it.get('Jarak dari Pusat Kota Sumenep (km)', '-')
    waktu = it.get('Estimasi Waktu Darat (menit)', '-')
    moda = it.get('Moda Akses', '-')
    penyeberangan = it.get('Penyeberangan Laut (jika ada)', '-')
    
    dest_desc = it.get('Daya Tarik & Aktivitas', nama_wisata)
    tips = it.get('Catatan Fasilitas / Tips', '')
    if tips and tips != '-':
        dest_desc += f" (Tips: {tips})"

    act_name = cfg['actName']
    act_slug = f"act-{no}-{act_name.lower().replace(' ', '-').replace('&', 'dan').replace('\'', '').replace('(', '').replace(')', '').replace('.', '')}"
    
    act_desc = it.get('Daya Tarik & Aktivitas', act_name)
    act_desc += f" Jarak dari pusat kota Sumenep: {jarak} km (estimasi {waktu} menit via {moda})."
    if penyeberangan and penyeberangan != '-':
        act_desc += f" Penyeberangan laut: {penyeberangan}."

    partner_name = cfg['partnerName']
    partner_slug = partner_name.lower().replace(' ', '-').replace('&', 'dan').replace("'", '').replace('(', '').replace(')', '').replace('.', '')

    record = {
        'no': no,
        'partner': {
            'name': partner_name,
            'ownerName': cfg['ownerName'],
            'email': cfg['partnerEmail'],
            'phone': f"081234567{no:03d}",
            'password': 'password123',
            'location': f"Kec. {kec}, Sumenep, Madura",
            'description': f"Operator dan pengelola resmi wahana {nama_wisata} di Kec. {kec}, Sumenep, Madura.",
            'logoColor': '#FF8A3D',
            'slug': partner_slug,
        },
        'destination': {
            'slug': dest_slug,
            'name': nama_wisata,
            'city': f"Sumenep ({kec})",
            'province': 'Jawa Timur',
            'island': 'Madura',
            'description': dest_desc,
            'image': cfg['images'][0],
            'rating': 4.9,
            'reviewCount': 50 + no * 12,
            'lat': lat,
            'lng': lng,
            'jarakKm': jarak,
            'estimasiMenit': waktu,
            'modaAkses': moda,
            'penyeberangan': penyeberangan,
        },
        'activity': {
            'slug': act_slug,
            'name': act_name,
            'category': cfg['category'],
            'description': act_desc,
            'price': cfg['price'],
            'durationMin': cfg['durationMin'],
            'capacityPerSlot': cfg['capacityPerSlot'],
            'minParticipants': 1,
            'badge': cfg['badge'],
            'isFeatured': True,
            'rating': 4.9,
            'reviewCount': 60 + no * 15,
            'images': cfg['images'],
            'includes': cfg['includes'],
            'safety': cfg['safety'],
        }
    }
    records.append(record)

with open('scratch/sumenep_all_24_data.json', 'w', encoding='utf-8') as out:
    json.dump(records, out, indent=2, ensure_ascii=False)

print(f"Successfully wrote {len(records)} records to scratch/sumenep_all_24_data.json")
