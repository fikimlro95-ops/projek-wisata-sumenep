import zipfile, xml.etree.ElementTree as ET, json

with zipfile.ZipFile('Data_Wisata_Sumenep_Foto_Koordinat.xlsx') as z:
    shared_strings = []
    if 'xl/sharedStrings.xml' in z.namelist():
        tree = ET.fromstring(z.read('xl/sharedStrings.xml'))
        for si in tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}si'):
            t = si.find('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t')
            if t is not None:
                shared_strings.append(t.text or '')
            else:
                r_texts = [r.find('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t').text or '' for r in si.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}r') if r.find('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t') is not None]
                shared_strings.append(''.join(r_texts))

    s4_tree = ET.fromstring(z.read('xl/worksheets/sheet4.xml'))
    rows = s4_tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheetData/{http://schemas.openxmlformats.org/spreadsheetml/2006/main}row')
    
    def parse_row(r):
        cells = []
        for c in r.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}c'):
            val = c.find('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}v')
            t = c.attrib.get('t')
            v = ''
            if val is not None:
                if t == 's' and val.text.isdigit():
                    v = shared_strings[int(val.text)]
                else:
                    v = val.text
            cells.append(v)
        return cells

    header = parse_row(rows[0])
    items = []
    for r in rows[1:]:
        cells = parse_row(r)
        if cells and len(cells) > 1 and cells[0].isdigit():
            # Pad cells to header length if shorter
            while len(cells) < len(header):
                cells.append('')
            item = dict(zip(header, cells))
            items.append(item)

    print(f"Extracted {len(items)} items from Data_Siap_DB")
    with open('scratch/data_siap_db_extracted.json', 'w', encoding='utf-8') as out:
        json.dump(items, out, indent=2, ensure_ascii=False)

    for it in items:
        print(f"#{it['id']} {it['nama_wisata']} | Lat: {it['latitude']}, Lng: {it['longitude']} | Status: {it['status_koordinat']}")
