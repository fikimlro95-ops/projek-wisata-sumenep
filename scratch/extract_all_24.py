import zipfile, xml.etree.ElementTree as ET, json

with zipfile.ZipFile('Data_Wisata_Sumenep.xlsx') as z:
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

    s_tree = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
    rows = s_tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheetData/{http://schemas.openxmlformats.org/spreadsheetml/2006/main}row')
    
    header = []
    data = []
    for r_idx, r in enumerate(rows):
        cells = []
        for c in r.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}c'):
            val = c.find('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}v')
            t = c.attrib.get('t')
            if val is not None:
                v_text = val.text
                if t == 's' and v_text.isdigit():
                    cells.append(shared_strings[int(v_text)])
                else:
                    cells.append(v_text)
            else:
                cells.append('')
        if r_idx == 0:
            header = cells
        else:
            if cells and len(cells) > 1 and cells[0].isdigit():
                item = dict(zip(header, cells))
                data.append(item)

    print('Total items extracted:', len(data))
    with open('scratch/sumenep_all_24.json', 'w', encoding='utf-8') as out:
        json.dump(data, out, indent=2, ensure_ascii=False)

    for d in data:
        print(f"[{d.get('No')}] {d.get('Nama Wisata')} | {d.get('Kategori Utama')} | Lat: {d.get('Latitude')}, Lng: {d.get('Longitude')} | Biaya: {d.get('Info Biaya')}")
