import openpyxl, json, os

manifest_path = r'c:\Users\hp\Desktop\Osintgram-master\pantaigo-laravel\scratch\sumenep_authentic_photos.json'
excel_path = r'c:\Users\hp\Desktop\Osintgram-master\pantaigo-laravel\Data_Wisata_Sumenep_Foto_Koordinat.xlsx'

with open(manifest_path, 'r', encoding='utf-8') as f:
    manifest = json.load(f)

wb = openpyxl.load_workbook(excel_path)

# 1. Update Sheet: Data Wisata
ws1 = wb['Data Wisata']
for row in range(2, ws1.max_row + 1):
    no_val = ws1.cell(row, 1).value
    if no_val and str(no_val).isdigit():
        no = str(no_val)
        item = manifest.get(no)
        if item:
            imgs = item.get('images', [])
            f1 = imgs[0] if len(imgs) > 0 else ''
            f2 = imgs[1] if len(imgs) > 1 else ''
            f3 = imgs[2] if len(imgs) > 2 else ''
            
            ws1.cell(row, 31, f1) # Foto 1
            ws1.cell(row, 32, f2) # Foto 2
            ws1.cell(row, 33, f3) # Foto 3
            ws1.cell(row, 34, 'Wikimedia Commons (CC-BY / Public Domain)') # Kredit
            ws1.cell(row, 35, 'Tersedia (Autentik & Terverifikasi)') # Status Foto
            print(f"Data Wisata #{no} ({item['name']}): Foto 1={f1}")

# 2. Update Sheet: Data_Siap_DB
if 'Data_Siap_DB' in wb.sheetnames:
    ws_db = wb['Data_Siap_DB']
    for row in range(2, ws_db.max_row + 1):
        id_val = ws_db.cell(row, 1).value
        if id_val and str(id_val).isdigit():
            no = str(id_val)
            item = manifest.get(no)
            if item:
                imgs = item.get('images', [])
                f1 = imgs[0] if len(imgs) > 0 else ''
                f2 = imgs[1] if len(imgs) > 1 else ''
                f3 = imgs[2] if len(imgs) > 2 else ''
                
                ws_db.cell(row, 12, f1) # foto_1
                ws_db.cell(row, 13, f2) # foto_2
                ws_db.cell(row, 14, f3) # foto_3
                ws_db.cell(row, 15, 'Wikimedia Commons (CC-BY / Public Domain)') # kredit_foto
                print(f"Data_Siap_DB #{no}: foto_1={f1}")

try:
    wb.save(excel_path)
    print("\n=== FILE EXCEL BERHASIL DIUPDATE DENGAN FOTO ASLI AUTENTIK! ===")
except PermissionError:
    alt_path = r'c:\Users\hp\Desktop\Osintgram-master\pantaigo-laravel\Data_Wisata_Sumenep_Foto_Koordinat_Updated.xlsx'
    wb.save(alt_path)
    print(f"\n[INFO] File Excel asli sedang dibuka di Microsoft Excel.")
    print(f"[INFO] Versi terupdate dengan foto asli berhasil disimpan ke: {alt_path}")
