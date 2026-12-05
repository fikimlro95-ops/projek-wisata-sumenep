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

    wb_tree = ET.fromstring(z.read('xl/workbook.xml'))
    sheets = wb_tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheets/{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheet')
    
    for idx, s in enumerate(sheets, 1):
        name = s.attrib['name']
        print(f"\n================ SHEET {idx}: {name} ================")
        sheet_file = f'xl/worksheets/sheet{idx}.xml'
        if sheet_file in z.namelist():
            s_tree = ET.fromstring(z.read(sheet_file))
            rows = s_tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheetData/{http://schemas.openxmlformats.org/spreadsheetml/2006/main}row')
            print(f"Total rows: {len(rows)}")
            for r_idx, r in enumerate(rows[:5]):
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
                print(f"R{r_idx}: {cells}")
