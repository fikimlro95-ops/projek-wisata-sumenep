import json

with open('scratch/data_siap_db_extracted.json', encoding='utf-8') as f:
    new_data = json.load(f)

from generate_seeder_24 import config_map

records = []

for it in new_data:
    no = int(it['id'])
    cfg = config_map[no]
    nama_wisata = it['nama_wisata']
    kec = it.get('kecamatan', 'Sumenep')
    
    # Accurate coordinates from new Excel
    lat = float(it['latitude']) if it.get('latitude') else -7.0
    lng = float(it['longitude']) if it.get('longitude') else 113.8
    maps_url = it.get('maps_url', '')
    navigasi_url = it.get('navigasi_url', '')
    status_koordinat = it.get('status_koordinat', '')
    
    clean_name = nama_wisata.lower().replace(' ', '-').replace('&', 'dan').replace("'", '').replace('(', '').replace(')', '')
    dest_slug = f"wisata-{clean_name}"
    
    dest_desc = it.get('deskripsi', nama_wisata)
    sub_kat = it.get('sub_kategori', '')
    if sub_kat and sub_kat != '-':
        dest_desc += f" (Kategori: {sub_kat})"

    act_name = cfg['actName']
    act_slug = f"act-{no}-{act_name.lower().replace(' ', '-').replace('&', 'dan').replace('\'', '').replace('(', '').replace(')', '').replace('.', '')}"
    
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
            'maps_url': maps_url,
            'navigasi_url': navigasi_url,
            'status_koordinat': status_koordinat,
        },
        'activity': {
            'slug': act_slug,
            'name': act_name,
            'category': cfg['category'],
            'description': it.get('deskripsi', act_name),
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

with open('scratch/synced_sumenep_24.json', 'w', encoding='utf-8') as out:
    json.dump(records, out, indent=2, ensure_ascii=False)

print(f"Generated {len(records)} synced records in scratch/synced_sumenep_24.json")
