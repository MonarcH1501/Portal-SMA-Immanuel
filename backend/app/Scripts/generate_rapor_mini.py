import sys
import json
import argparse
import docx
from copy import deepcopy

def set_cell_text(cell, text):
    """
    Sets text in a cell while preserving run formatting (font name, size, bold).
    """
    if cell.paragraphs and cell.paragraphs[0].runs:
        cell.paragraphs[0].runs[0].text = str(text)
        for r in cell.paragraphs[0].runs[1:]:
            r.text = ''
    else:
        cell.text = str(text)

def fill_student_page(doc, start_p_idx, start_tbl_idx, student_data):
    """
    Fills student data into the paragraphs and tables starting from start_p_idx and start_tbl_idx.
    Supports both Grade 10 (20 rows) and Grade 11/12 (16 rows) templates.
    """
    t1 = doc.tables[start_tbl_idx]
    is_grade_11_12 = student_data.get('template_type') == 'grade11_12' or len(t1.rows) == 16

    paragraphs = doc.paragraphs[start_p_idx:start_p_idx + 25]
    for p in paragraphs:
        if 'Nama Peserta Didik' in p.text:
            if is_grade_11_12:
                p.text = f"Nama Peserta Didik \t: {student_data['nama']}\tKelas / Semester\t: {student_data['kelas']}"
            else:
                p.text = f"Nama Peserta Didik \t: {student_data['nama']}\tKelas\t: {student_data['kelas']}"
        elif 'Nomor Induk' in p.text:
            p.text = f"Nomor Induk\t: {student_data['nis']}\tTahun Pelajaran\t: {student_data['tahun']}"
        elif 'TAHUN PELAJARAN' in p.text:
            tahun_clean = student_data['tahun'].replace('/', '-')
            p.text = f"TAHUN PELAJARAN {tahun_clean}"
            if p.runs:
                p.runs[0].bold = True
        elif 'Pontianak,' in p.text:
            p.text = f"\t\t\tPontianak, {student_data['tanggal']}"
            if p.runs:
                p.runs[0].bold = True
        elif '........................................' in p.text:
            p.text = f"........................................\t\t{student_data['wali_kelas']}"
            if p.runs:
                p.runs[0].bold = True

    # Table 1: Nilai Hasil Belajar
    subjects = student_data.get('subjects', [])

    if is_grade_11_12:
        # Grade 11 & 12 layout:
        # Row 3 to 10: Kelompok A (Wajib 1 - 8)
        # Row 12 to 15: Kelompok B (Peminatan / Pilihan 9 - 12)

        # Kelompok A (Wajib 1-8)
        for i in range(8):
            row_idx = 3 + i
            if i < len(subjects) and row_idx < len(t1.rows):
                sub = subjects[i]
                row = t1.rows[row_idx]
                if 'kkm' in sub and sub['kkm']:
                    set_cell_text(row.cells[2], sub['kkm'])
                tps = sub.get('tp', [])
                for tp_i in range(7):
                    tp_val = tps[tp_i] if tp_i < len(tps) else '-'
                    set_cell_text(row.cells[3 + tp_i], tp_val)
                set_cell_text(row.cells[10], sub.get('rerata', '-'))

        # Kelompok B (Pilihan 9-12)
        for i in range(4):
            sub_idx = 8 + i
            row_idx = 12 + i
            if sub_idx < len(subjects) and row_idx < len(t1.rows):
                sub = subjects[sub_idx]
                row = t1.rows[row_idx]
                if 'name' in sub and sub['name']:
                    set_cell_text(row.cells[1], sub['name'])
                if 'kkm' in sub and sub['kkm']:
                    set_cell_text(row.cells[2], sub['kkm'])
                tps = sub.get('tp', [])
                for tp_i in range(7):
                    tp_val = tps[tp_i] if tp_i < len(tps) else '-'
                    set_cell_text(row.cells[3 + tp_i], tp_val)
                set_cell_text(row.cells[10], sub.get('rerata', '-'))
    else:
        # Grade 10 layout (20 rows)
        sub_map = [
            (2, 0),   # Agama
            (3, 1),   # Pancasila
            (4, 2),   # B. Indonesia
            (5, 3),   # Matematika
            (6, 4),   # Seni Budaya / PKWU
            (7, 5),   # Penjasorkes
            (8, 6),   # Informatika
            (10, 7),  # Fisika
            (11, 8),  # Kimia
            (12, 9),  # Biologi
            (14, 10), # Sejarah
            (15, 11), # Geografi
            (16, 12), # Sosiologi
            (17, 13), # Ekonomi
            (18, 14), # B. Inggris
            (19, 15), # B. Mandarin
        ]

        for row_idx, sub_idx in sub_map:
            if sub_idx < len(subjects) and row_idx < len(t1.rows):
                sub = subjects[sub_idx]
                row = t1.rows[row_idx]
                if 'kkm' in sub and sub['kkm']:
                    set_cell_text(row.cells[2], sub['kkm'])
                tps = sub.get('tp', [])
                for tp_i in range(7):
                    tp_val = tps[tp_i] if tp_i < len(tps) else '-'
                    set_cell_text(row.cells[3 + tp_i], tp_val)
                set_cell_text(row.cells[10], sub.get('rerata', '-'))

        # IPA Header Rerata
        if len(t1.rows) > 9:
            set_cell_text(t1.rows[9].cells[10], student_data.get('ipa_rerata', '-'))
        # IPS Header Rerata
        if len(t1.rows) > 13:
            set_cell_text(t1.rows[13].cells[10], student_data.get('ips_rerata', '-'))

    # Table 2: Attendance
    t2 = doc.tables[start_tbl_idx + 1]
    att = student_data.get('attendance', {})
    sakit = att.get('sakit', 0)
    izin = att.get('izin', 0)
    alpa = att.get('alpa', 0)

    def fmt_att(val):
        if is_grade_11_12 and (val == 0 or val == '0' or val is None):
            return '-'
        return str(val) if val is not None else '0'

    set_cell_text(t2.rows[1].cells[2], fmt_att(sakit))
    set_cell_text(t2.rows[2].cells[2], fmt_att(izin))
    set_cell_text(t2.rows[3].cells[2], fmt_att(alpa))

def generate_rapor(template_path, output_path, data):
    students = data.get('students', [])
    if not students:
        raise ValueError("No student data provided")
        
    doc = docx.Document(template_path)
    tmpl_doc = docx.Document(template_path)
    
    # First student fills initial template
    fill_student_page(doc, 0, 0, students[0])
    
    # Subsequent students
    for idx, st in enumerate(students[1:], 1):
        # Add section break for new page
        sec = doc.add_section()
        sec.page_width = tmpl_doc.sections[0].page_width
        sec.page_height = tmpl_doc.sections[0].page_height
        sec.top_margin = tmpl_doc.sections[0].top_margin
        sec.bottom_margin = tmpl_doc.sections[0].bottom_margin
        sec.left_margin = tmpl_doc.sections[0].left_margin
        sec.right_margin = tmpl_doc.sections[0].right_margin
        
        start_p = len(doc.paragraphs)
        start_tbl = len(doc.tables)
        
        # Clone elements
        for el in tmpl_doc.element.body:
            tag = el.tag.split('}')[-1]
            if tag in ['p', 'tbl']:
                cloned = deepcopy(el)
                doc.element.body.append(cloned)
                
        fill_student_page(doc, start_p, start_tbl, st)
        
    doc.save(output_path)
    print(f"Successfully generated Rapor Mini for {len(students)} student(s): {output_path}")

def main():
    parser = argparse.ArgumentParser(description="Generate Rapor Mini DOCX")
    parser.add_argument("--input", required=True, help="Path to input JSON file")
    parser.add_argument("--template", required=True, help="Path to template DOCX file")
    parser.add_argument("--output", required=True, help="Path to output DOCX file")
    
    args = parser.parse_args()
    
    with open(args.input, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    generate_rapor(args.template, args.output, data)

if __name__ == '__main__':
    main()
