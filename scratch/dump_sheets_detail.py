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
    
    # Sheet 1 header and all columns
    s1_tree = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
    s1_rows = s1_tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheetData/{http://schemas.openxmlformats.org/spreadsheetml/2006/main}row')
    
    def parse_row(r):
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
        return cells

    s1_header = parse_row(s1_rows[0])
    print("=== SHEET 1 HEADERS ===")
    for i, h in enumerate(s1_header):
        print(f"Col {i}: {h}")

    # Sheet 4 Data_Siap_DB
    s4_tree = ET.fromstring(z.read('xl/worksheets/sheet4.xml'))
    s4_rows = s4_tree.findall('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}sheetData/{http://schemas.openxmlformats.org/spreadsheetml/2006/main}row')
    s4_header = parse_row(s4_rows[0])
    print("\n=== SHEET 4 HEADERS ===")
    for i, h in enumerate(s4_header):
        print(f"Col {i}: {h}")

    print("\n=== SHEET 4 ROWS ===")
    for r_idx, r in enumerate(s4_rows[1:], 1):
        cells = parse_row(r)
        print(f"Row {r_idx}: {cells}")
