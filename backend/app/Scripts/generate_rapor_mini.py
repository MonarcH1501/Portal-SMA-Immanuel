import sys
import json
import argparse
import docx
from copy import deepcopy

def fill_student_page(doc, start_p_idx, start_tbl_idx, student_data):
    """
    Fills student data into the paragraphs and tables starting from start_p_idx and start_tbl_idx.
    """
    paragraphs = doc.paragraphs[start_p_idx:start_p_idx + 25]
    for p in paragraphs:
        if 'Nama Peserta Didik' in p.text:
            p.text = f"Nama Peserta Didik \t: {student_data['nama']}\tKelas\t: {student_data['kelas']}"
        elif 'Nomor Induk' in p.text:
            p.text = f"Nomor Induk\t: {student_data['nis']}\tTahun Pelajaran\t: {student_data['tahun']}"
        elif 'Pontianak,' in p.text:
            p.text = f"\t\t\tPontianak, {student_data['tanggal']}"
        elif '........................................' in p.text:
            p.text = f"........................................\t\t{student_data['wali_kelas']}"
            
    # Table 1: Nilai Hasil Belajar
    t1 = doc.tables[start_tbl_idx]
    sub_map = [
        (2, 0),  # Agama
        (3, 1),  # Pancasila
        (4, 2),  # B. Indonesia
        (5, 3),  # Matematika
        (6, 4),  # Seni Budaya / PKWU
        (7, 5),  # Penjasorkes
        (8, 6),  # Informatika
        (10, 7), # Fisika
        (11, 8), # Kimia
        (12, 9), # Biologi
        (14, 10),# Sejarah
        (15, 11),# Geografi
        (16, 12),# Sosiologi
        (17, 13),# Ekonomi
        (18, 14),# B. Inggris
        (19, 15),# B. Mandarin
    ]
    
    subjects = student_data.get('subjects', [])
    for row_idx, sub_idx in sub_map:
        if sub_idx < len(subjects):
            sub = subjects[sub_idx]
            row = t1.rows[row_idx]
            if 'kkm' in sub and sub['kkm']:
                row.cells[2].text = str(sub['kkm'])
            tps = sub.get('tp', [])
            for tp_i in range(7):
                tp_val = tps[tp_i] if tp_i < len(tps) else '-'
                row.cells[3 + tp_i].text = str(tp_val)
            row.cells[10].text = str(sub.get('rerata', '-'))
            
    # IPA Header Rerata
    t1.rows[9].cells[10].text = str(student_data.get('ipa_rerata', '-'))
    # IPS Header Rerata
    t1.rows[13].cells[10].text = str(student_data.get('ips_rerata', '-'))
    
    # Table 2: Attendance
    t2 = doc.tables[start_tbl_idx + 1]
    att = student_data.get('attendance', {})
    t2.rows[1].cells[2].text = str(att.get('sakit', 0))
    t2.rows[2].cells[2].text = str(att.get('izin', 0))
    t2.rows[3].cells[2].text = str(att.get('alpa', 0))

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
