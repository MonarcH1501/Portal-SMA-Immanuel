import os
import re
import docx
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

def add_formatted_runs(p, text, base_font="Times New Roman", base_size=12, default_bold=False, default_italic=False):
    """Parses markdown inline bold and italic tags and adds formatted runs."""
    pattern = re.compile(r'(\*\*\*.*?\*\*\*|\*\*.*?\*\*|\*.*?\*|`.*?`)')
    tokens = pattern.split(text)
    for token in tokens:
        if not token:
            continue
        is_bold = default_bold
        is_italic = default_italic
        clean_text = token
        font_name = base_font
        font_size = base_size
        
        if token.startswith('***') and token.endswith('***'):
            clean_text = token[3:-3]
            is_bold = True
            is_italic = True
        elif token.startswith('**') and token.endswith('**'):
            clean_text = token[2:-2]
            is_bold = True
        elif token.startswith('*') and token.endswith('*'):
            clean_text = token[1:-1]
            is_italic = True
        elif token.startswith('`') and token.endswith('`'):
            clean_text = token[1:-1]
            font_name = "Consolas"
            font_size = base_size - 1
            
        r = p.add_run(clean_text)
        r.bold = is_bold
        r.italic = is_italic
        r.font.name = font_name
        r.font.size = Pt(font_size)

def style_academic_table(table, col_widths=None):
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'  <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>'
        f'  <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>'
        f'  <w:left w:val="none"/>'
        f'  <w:right w:val="none"/>'
        f'  <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        f'  <w:insideV w:val="none"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)
    
    header_tr = table.rows[0]._tr.get_or_add_trPr()
    header_tr.append(parse_xml(f'<w:tblHeader {nsdecls("w")}/>'))
    header_tr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
    
    for cell in table.rows[0].cells:
        shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="F2F4F7"/>')
        cell._tc.get_or_add_tcPr().append(shd)
        
    for row in table.rows:
        trPr = row._tr.get_or_add_trPr()
        trPr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
        for j, cell in enumerate(row.cells):
            tcPr = cell._tc.get_or_add_tcPr()
            tcMar = parse_xml(
                f'<w:tcMar {nsdecls("w")}>'
                f'  <w:top w:w="80" w:type="dxa"/>'
                f'  <w:bottom w:w="80" w:type="dxa"/>'
                f'  <w:left w:w="120" w:type="dxa"/>'
                f'  <w:right w:w="120" w:type="dxa"/>'
                f'</w:tcMar>'
            )
            tcPr.append(tcMar)
            if col_widths and j < len(col_widths):
                cell.width = col_widths[j]

def parse_part_blocks(text):
    lines = text.strip().split('\n')
    if lines and lines[0].startswith('###'):
        lines = lines[1:]
        
    blocks = []
    i = 0
    n = len(lines)
    
    while i < n:
        line = lines[i].strip()
        if not line:
            i += 1
            continue
            
        if line.startswith('#### '):
            blocks.append(('heading4', line[5:].strip()))
            i += 1
            continue
            
        if line.startswith('**Tabel ') or line.startswith('Tabel '):
            clean_cap = line.replace('**', '').strip()
            blocks.append(('caption', clean_cap))
            i += 1
            continue
            
        if line.startswith('|') and i + 1 < n and re.match(r'^\|[-:\s|]+\|$', lines[i+1].strip()):
            headers = [c.strip() for c in line.split('|')[1:-1]]
            i += 2
            data_rows = []
            while i < n and lines[i].strip().startswith('|'):
                row_cells = [c.strip() for c in lines[i].strip().split('|')[1:-1]]
                data_rows.append(row_cells)
                i += 1
            blocks.append(('table', headers, data_rows))
            continue
            
        m_bullet = re.match(r'^[-*]\s+(.+)$', line)
        if m_bullet:
            blocks.append(('bullet', m_bullet.group(1)))
            i += 1
            continue
            
        m_num = re.match(r'^(\d+[\.\)])\s+(.+)$', line)
        if m_num:
            blocks.append(('numbered', m_num.group(1), m_num.group(2)))
            i += 1
            continue
            
        para_lines = [line]
        i += 1
        while i < n:
            next_line = lines[i].strip()
            if not next_line:
                break
            if next_line.startswith('#### ') or next_line.startswith('|') or re.match(r'^[-*]\s+', next_line) or re.match(r'^\d+[\.\)]\s+', next_line) or next_line.startswith('**Tabel ') or next_line.startswith('Tabel '):
                break
            para_lines.append(next_line)
            i += 1
        blocks.append(('paragraph', ' '.join(para_lines)))
        
    return blocks

def render_blocks_after(doc, curr_elem, blocks, table_widths_map=None):
    """Renders parsed blocks sequentially right after curr_elem."""
    for b in blocks:
        b_type = b[0]
        if b_type == 'paragraph':
            if b[1] in ['---', '***'] or b[1].startswith('#'):
                continue
            p = doc.add_paragraph()
            p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.line_spacing = 1.5
            p.paragraph_format.space_after = Pt(6)
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.first_line_indent = Inches(0.5)
            add_formatted_runs(p, b[1], base_font="Times New Roman", base_size=12)
            curr_elem.addnext(p._p)
            curr_elem = p._p
            
        elif b_type == 'numbered':
            p = doc.add_paragraph()
            p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.line_spacing = 1.5
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.left_indent = Inches(0.5)
            p.paragraph_format.first_line_indent = -Inches(0.25)
            r_num = p.add_run(f"{b[1]} ")
            r_num.font.name = "Times New Roman"
            r_num.font.size = Pt(12)
            r_num.bold = True
            add_formatted_runs(p, b[2], base_font="Times New Roman", base_size=12)
            curr_elem.addnext(p._p)
            curr_elem = p._p
            
        elif b_type == 'bullet':
            p = doc.add_paragraph()
            p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.line_spacing = 1.5
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.left_indent = Inches(0.5)
            p.paragraph_format.first_line_indent = -Inches(0.2)
            r_bul = p.add_run("• ")
            r_bul.font.name = "Times New Roman"
            r_bul.font.size = Pt(12)
            r_bul.bold = True
            add_formatted_runs(p, b[1], base_font="Times New Roman", base_size=12)
            curr_elem.addnext(p._p)
            curr_elem = p._p
            
        elif b_type == 'heading4':
            p = doc.add_paragraph()
            p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.line_spacing = 1.5
            p.paragraph_format.space_before = Pt(12)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.first_line_indent = Inches(0)
            r = p.add_run(b[1])
            r.font.name = "Times New Roman"
            r.font.size = Pt(12)
            r.bold = True
            curr_elem.addnext(p._p)
            curr_elem = p._p
            
        elif b_type == 'caption':
            p = doc.add_paragraph()
            p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.line_spacing = 1.15
            p.paragraph_format.space_before = Pt(12)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.first_line_indent = Inches(0)
            r = p.add_run(b[1])
            r.font.name = "Times New Roman"
            r.font.size = Pt(11)
            r.bold = True
            curr_elem.addnext(p._p)
            curr_elem = p._p
            
        elif b_type == 'table':
            headers, data_rows = b[1], b[2]
            tbl = doc.add_table(rows=len(data_rows) + 1, cols=len(headers))
            widths = None
            if table_widths_map:
                for k, w_list in table_widths_map.items():
                    if any(k.lower() in str(h).lower() for h in headers[:2]):
                        widths = w_list
                        break
            style_academic_table(tbl, widths)
            
            # Check if this is the Gantt chart table
            is_gantt = any("tahapan" in str(h).lower() for h in headers)
            
            for j, h in enumerate(headers):
                cell = tbl.rows[0].cells[j]
                p_c = cell.paragraphs[0]
                p_c.paragraph_format.line_spacing = 1.15
                p_c.paragraph_format.space_after = Pt(2)
                p_c.paragraph_format.space_before = Pt(2)
                p_c.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
                add_formatted_runs(p_c, h, base_font="Times New Roman", base_size=10, default_bold=True)
                
            for r_idx, row_data in enumerate(data_rows):
                row = tbl.rows[r_idx + 1]
                for c_idx, val in enumerate(row_data):
                    if c_idx < len(row.cells):
                        cell = row.cells[c_idx]
                        p_c = cell.paragraphs[0]
                        p_c.paragraph_format.line_spacing = 1.15
                        p_c.paragraph_format.space_after = Pt(2)
                        p_c.paragraph_format.space_before = Pt(2)
                        
                        # Gantt chart special shading for schedule bar
                        if is_gantt and c_idx >= 2 and ('█' in val or '??' in val or val.strip() != ''):
                            p_c.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
                            # Add Gantt bar shading
                            shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="4A6FA5"/>')
                            cell._tc.get_or_add_tcPr().append(shd)
                            # Put clean indicator text
                            r_bar = p_c.add_run("■")
                            r_bar.font.name = "Times New Roman"
                            r_bar.font.size = Pt(10)
                            r_bar.font.color.rgb = RGBColor(255, 255, 255) # white symbol
                            r_bar.bold = True
                        else:
                            if c_idx == 0 or (len(row_data) > 4 and c_idx >= len(row_data) - 4 and len(val) <= 4):
                                p_c.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
                            else:
                                p_c.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
                            add_formatted_runs(p_c, val, base_font="Times New Roman", base_size=10)
                        
            curr_elem.addnext(tbl._tbl)
            curr_elem = tbl._tbl
            
    return curr_elem

def build_proposal_docx():
    print("Starting official Proposal TA DOCX generation...")
    template_path = 'docs/Template Proposal TA STI ITBSS rev2.docx'
    output_path = 'docs/Proposal_TA_Steven_Edmund_Pratama_23110021.docx'
    md_path = 'docs/PROPOSAL_TA_STEVEN_EDMUND_ITBSS.md'
    
    doc = docx.Document(template_path)
    
    with open(md_path, 'r', encoding='utf-8') as f:
        md_content = f.read()
    parts = re.split(r'\n(?=#{1,3}\s+)', md_content)
    print(f"Loaded markdown with {len(parts)} parts.")
    
    # 1. Update Cover (Paragraphs 0-17)
    print("Updating Cover Page...")
    doc.paragraphs[0].text = "RANCANG BANGUN SISTEM INFORMASI AKADEMIK BERBASIS WEB"
    doc.paragraphs[1].text = "MENGGUNAKAN METODE RAPID APPLICATION DEVELOPMENT"
    doc.paragraphs[2].text = "(STUDI KASUS: SMA KRISTEN IMMANUEL PONTIANAK)"
    doc.paragraphs[4].text = "PROPOSAL TUGAS AKHIR"
    doc.paragraphs[5].text = "SKRIPSI"
    doc.paragraphs[7].text = "Disusun untuk memenuhi salah satu syarat memperoleh gelar Sarjana Komputer pada Program Studi Sistem dan Teknologi Informasi"
    # Paragraph 9 has logo - preserve!
    doc.paragraphs[11].text = "STEVEN EDMUND PRATAMA"
    doc.paragraphs[12].text = "23110021"
    doc.paragraphs[14].text = "PROGRAM STUDI SISTEM DAN TEKNOLOGI INFORMASI"
    doc.paragraphs[15].text = "INSTITUT TEKNOLOGI DAN BISNIS SABDA SETIA"
    doc.paragraphs[16].text = "PONTIANAK"
    
    p17 = doc.paragraphs[17]
    for r in p17.runs:
        if '[TAHUN]' in r.text or 'TAHUN' in r.text:
            r.text = r.text.replace('[TAHUN]', '2026').replace('TAHUN', '2026')
    if '2026' not in p17.text:
        p17.text = '2026'
        
    for idx in [0, 1, 2, 4, 5, 11, 12, 14, 15, 16, 17]:
        p = doc.paragraphs[idx]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for r in p.runs:
            r.font.name = "Times New Roman"
            r.font.size = Pt(14)
            r.bold = True
            
    doc.paragraphs[7].alignment = WD_ALIGN_PARAGRAPH.CENTER
    for r in doc.paragraphs[7].runs:
        r.font.name = "Times New Roman"
        r.font.size = Pt(12)
        r.bold = False

    # 2. Update Table 0 & 1 (Lembar Pengesahan)
    print("Updating Table 0 & 1 (Lembar Pengesahan)...")
    t0 = doc.tables[0]
    t0.rows[1].cells[2].text = "Steven Edmund Pratama"
    t0.rows[2].cells[2].text = "23110021"
    t0.rows[3].cells[2].text = "SISTEM DAN TEKNOLOGI INFORMASI"
    t0.rows[4].cells[2].text = "SKRIPSI"
    t0.rows[5].cells[2].text = "Sistem Informasi Akademik Berbasis Web"
    t0.rows[6].cells[2].text = "Rancang Bangun Sistem Informasi Akademik Berbasis Web Menggunakan Metode Rapid Application Development (Studi Kasus: SMA Kristen Immanuel Pontianak)"
    for row in t0.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(11)
                    
    t1 = doc.tables[1]
    t1.rows[0].cells[3].text = "Pontianak, 24 Oktober 2026"
    t1.rows[6].cells[0].text = "Filbert Ivander, S.Kom., M.T.I."
    t1.rows[6].cells[3].text = "Daniel Oktodeli Sihombing, S.T., M.Kom."
    t1.rows[7].cells[0].text = "NUPTK. 4338771672130323"
    t1.rows[7].cells[3].text = "NUPTK. 5359764665130203"
    for row in t1.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(11)

    # 3. Update Table 2 & 3 (Lembar Pernyataan Keaslian Isi)
    print("Updating Table 2 & 3 (Lembar Pernyataan Keaslian)...")
    t2 = doc.tables[2]
    t2.rows[1].cells[2].text = "Steven Edmund Pratama"
    t2.rows[2].cells[2].text = "23110021"
    t2.rows[3].cells[2].text = "SISTEM DAN TEKNOLOGI INFORMASI"
    t2.rows[4].cells[2].text = "SKRIPSI"
    t2.rows[5].cells[2].text = "Sistem Informasi Akademik Berbasis Web"
    t2.rows[6].cells[2].text = "Rancang Bangun Sistem Informasi Akademik Berbasis Web Menggunakan Metode Rapid Application Development (Studi Kasus: SMA Kristen Immanuel Pontianak)"
    for row in t2.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(11)
                    
    t3 = doc.tables[3]
    t3.rows[0].cells[3].text = "Pontianak, 24 Oktober 2026"
    t3.rows[4].cells[3].text = "Steven Edmund Pratama"
    t3.rows[5].cells[3].text = "NIM. 23110021"
    for row in t3.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(11)

    # 4. Update Table 4 & 5 and AI Statement Checklist
    print("Updating Table 4, Checklist, & Table 5 (Pernyataan AI)...")
    t4 = doc.tables[4]
    t4.rows[1].cells[2].text = "Steven Edmund Pratama"
    t4.rows[2].cells[2].text = "23110021"
    t4.rows[3].cells[2].text = "SISTEM DAN TEKNOLOGI INFORMASI"
    t4.rows[4].cells[2].text = "Rancang Bangun Sistem Informasi Akademik Berbasis Web Menggunakan Metode Rapid Application Development (Studi Kasus: SMA Kristen Immanuel Pontianak)"
    for row in t4.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(11)
                    
    for p in doc.paragraphs[33:45]:
        if "Melakukan curah pendapat" in p.text:
            p.text = "[X] Melakukan curah pendapat (brainstorming) untuk identifikasi masalah awal."
        elif "kerangka teori pada Bab II" in p.text:
            p.text = "[X] Membantu merumuskan kerangka teori pada Bab II."
        elif "tata bahasa, ejaan" in p.text:
            p.text = "[X] Membantu memperbaiki tata bahasa, ejaan, dan gaya penulisan pada keseluruhan naskah."
        elif "visualisasi data pada Bab IV" in p.text:
            p.text = "[   ] Mencari alternatif atau ide untuk visualisasi data pada Bab IV."
        elif "debugging kode program" in p.text:
            p.text = "[X] Membantu dalam proses debugging kode program yang digunakan dalam penelitian."
        elif "Lainnya:" in p.text:
            p.text = "[   ] Lainnya: ........................................................................................................."
        for r in p.runs:
            r.font.name = "Times New Roman"
            r.font.size = Pt(12)
            
    t5 = doc.tables[5]
    t5.rows[0].cells[2].text = "Pontianak, 24 Oktober 2026"
    t5.rows[4].cells[2].text = "Steven Edmund Pratama"
    t5.rows[5].cells[2].text = "NIM. 23110021"
    for row in t5.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(11)

    # 5. Update Table 6 (Lampiran 1 Log AI)
    print("Updating Table 6 (Lampiran 1 Log Pemanfaatan AI)...")
    t6 = doc.tables[6]
    ai_entries = [
        ("1",
         "Curah pendapat (brainstorming) identifikasi akar masalah tata kelola nilai Kurikulum Merdeka dan formulasi judul penelitian",
         "Claude 3.5 Sonnet / Antigravity AI",
         "\"Analisis alur pengelolaan daftar nilai (dafnil) 19 sheet di SMA dengan Kurikulum Merdeka dan identifikasi rumusan masalah untuk pengembangan SIAKAD menggunakan metode RAD.\"",
         "Saran perbandingan efisiensi spreadsheet vs web terpusat, alur penilaian formatif-sumatif berbobot, komputasi remedial capping KKTP, dan metodologi RAD.",
         "Bab I (Pendahuluan - Latar Belakang). Digunakan sebagai inspirasi awal diskusi, disintesis dan diformulasikan ulang secara mandiri."),
        ("2",
         "Eksplorasi referensi landasan teori, metodologi evaluasi System Usability Scale (SUS), dan perumusan kerangka pikir",
         "ChatGPT / Google Scholar AI",
         "\"Berikan sintesis literatur standar perhitungan skor SUS menurut John Brooke (1996) dan tahapan Rapid Application Development menurut James Martin (1991).\"",
         "Rumus konversi skor SUS, 10 item baku instrumen versi Bahasa Indonesia terstandar, dan pembagian 4 fase kerja RAD.",
         "Bab II (Landasan Teori) dan Bab III (Instrumen Penelitian). Diverifikasi ke buku teks rujukan primer dan jurnal bereputasi."),
        ("3",
         "Bantuan perancangan skenario pengujian fungsional Black-box dan optimasi tata bahasa akademik",
         "Antigravity AI",
         "\"Susun matriks skenario black-box testing untuk pengujian pembatasan hak akses role (RBAC) dan logika komputasi nilai akhir Kurikulum Merdeka.\"",
         "Tabel skenario uji modul otentikasi, otorisasi Wali Kelas/Guru Piket/Sekretaris, kalkulasi nilai akhir berbobot, dan perbaikan ejaan baku akademik.",
         "Bab III (Tabel 3.1 Skenario Uji) dan naskah keseluruhan. Diadaptasi sesuai modul riil yang diimplementasikan pada Portal SKI.")
    ]
    
    t6.rows[0].cells[1].text = ai_entries[0][0]
    t6.rows[1].cells[1].text = ai_entries[0][1]
    t6.rows[2].cells[1].text = ai_entries[0][2]
    t6.rows[3].cells[1].text = ai_entries[0][3]
    t6.rows[4].cells[1].text = ai_entries[0][4]
    t6.rows[5].cells[1].text = ai_entries[0][5]
    
    t6.rows[7].cells[1].text = ai_entries[1][0]
    t6.rows[8].cells[1].text = ai_entries[1][1]
    t6.rows[9].cells[1].text = ai_entries[1][2]
    t6.rows[10].cells[1].text = ai_entries[1][3]
    t6.rows[11].cells[1].text = ai_entries[1][4]
    t6.rows[12].cells[1].text = ai_entries[1][5]
    
    t6.rows[14].cells[1].text = ai_entries[2][0]
    t6.rows[15].cells[1].text = ai_entries[2][1]
    t6.rows[16].cells[1].text = ai_entries[2][2]
    t6.rows[17].cells[1].text = ai_entries[2][3]
    t6.rows[18].cells[1].text = ai_entries[2][4]
    t6.rows[19].cells[1].text = ai_entries[2][5]
    
    for row in t6.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.name = "Times New Roman"
                    r.font.size = Pt(10)

    # 6. Locate Anchors and Remove Only Placeholders Safely
    print("Locating heading anchors...")
    orig_paras = list(doc.paragraphs)
    
    p_latar = None
    p_rumus = None
    p_ruang = None
    p_tujuan = None
    p_manfaat = None
    p_sistematika = None
    
    p_teori = None
    p_terdahulu = None
    p_bab3 = None
    
    p_kerangka = None
    p_metode_rad = None
    p_kumpul = None
    p_instrumen = None
    p_sampel = None
    p_alat = None
    p_lokasi = None
    
    p_daftar_pustaka = None
    p_lampiran = None
    
    for i, p in enumerate(orig_paras):
        txt = p.text.strip()
        if txt == 'Latar Belakang':
            p_latar = p
        elif txt == 'Rumusan Masalah':
            p_rumus = p
        elif txt == 'Ruang Lingkup Masalah':
            p_ruang = p
        elif txt == 'Tujuan Penelitian':
            p_tujuan = p
        elif txt == 'Manfaat Penelitian':
            p_manfaat = p
        elif txt == 'Sistematika Penulisan':
            p_sistematika = p
        elif txt == 'Landasan Teori':
            p_teori = p
        elif txt == 'Penelitian Terdahulu':
            p_terdahulu = p
        elif 'BAB III' in txt and 'METODOLOGI' in txt:
            p_bab3 = p
        elif txt == 'Kerangka Pemikiran Penelitian':
            p_kerangka = p
        elif 'Metode Perancangan atau Pengembangan' in txt:
            p_metode_rad = p
        elif txt == 'Metode Pengumpulan Data':
            p_kumpul = p
        elif txt == 'Instrumen Penelitian':
            p_instrumen = p
        elif txt == 'Populasi dan Sampel':
            p_sampel = p
        elif txt == 'Alat dan Bahan':
            p_alat = p
        elif txt == 'Lokasi dan Waktu Penelitian':
            p_lokasi = p
        elif 'DAFTAR PUSTAKA' in txt and p.style.name == 'Heading 1':
            p_daftar_pustaka = p
        elif 'LAMPIRAN' in txt and p.style.name == 'Heading 1':
            p_lampiran = p

    # Collect placeholders precisely by range
    to_remove = []
    
    idx_teori = orig_paras.index(p_teori)
    idx_terdahulu = orig_paras.index(p_terdahulu)
    idx_bab3 = orig_paras.index(p_bab3)
    idx_pustaka = orig_paras.index(p_daftar_pustaka)
    idx_lampiran = orig_paras.index(p_lampiran)
    
    # 1. Everything strictly between Landasan Teori and Penelitian Terdahulu
    for p in orig_paras[idx_teori+1 : idx_terdahulu]:
        to_remove.append(p)
        
    # 2. Everything between Penelitian Terdahulu and Bab III except the page break paragraph
    for p in orig_paras[idx_terdahulu+1 : idx_bab3]:
        has_page_break = any(b.attrib.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}type', 'page') == 'page' for r in p.runs for b in r._element.xpath('.//w:br'))
        if not has_page_break:
            to_remove.append(p)
            
    # 3. Everything between Daftar Pustaka and Lampiran except the page break paragraph
    for p in orig_paras[idx_pustaka+1 : idx_lampiran]:
        has_page_break = any(b.attrib.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}type', 'page') == 'page' for r in p.runs for b in r._element.xpath('.//w:br'))
        if not has_page_break:
            to_remove.append(p)
            
    print(f"Safely removing {len(to_remove)} template placeholder paragraphs...")
    for p in to_remove:
        try:
            p._element.getparent().remove(p._element)
        except Exception as e:
            pass
        
    p_metode_rad.text = "Metode Pengembangan Sistem (Rapid Application Development)"
    for r in p_metode_rad.runs:
        r.font.name = "Times New Roman"
        r.font.size = Pt(12)
        r.bold = True

    # Column width mapping
    table_widths = {
        'Peneliti': [Inches(0.30), Inches(0.85), Inches(0.95), Inches(0.70), Inches(0.90), Inches(0.90), Inches(0.90)],
        'Modul': [Inches(0.35), Inches(1.10), Inches(1.35), Inches(1.20), Inches(1.50)],
        'Pernyataan': [Inches(0.35), Inches(3.40), Inches(0.35), Inches(0.35), Inches(0.35), Inches(0.35), Inches(0.35)],
        'Peran': [Inches(0.35), Inches(1.85), Inches(1.00), Inches(2.30)],
        'Kategori': [Inches(1.40), Inches(1.50), Inches(2.60)],
        'Tahapan': [Inches(0.35), Inches(2.75), Inches(0.60), Inches(0.60), Inches(0.60), Inches(0.60)]
    }

    # 7. Render BAB I
    print("Rendering BAB I Content...")
    curr = p_latar._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[8]), table_widths)
    
    curr = p_rumus._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[9]), table_widths)
    
    curr = p_ruang._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[10]), table_widths)
    
    curr = p_tujuan._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[11]), table_widths)
    
    curr = p_manfaat._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[12]), table_widths)
    
    curr = p_sistematika._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[13]), table_widths)

    # 8. Render BAB II
    print("Rendering BAB II Content (Landasan Teori & Penelitian Terdahulu)...")
    curr = p_teori._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[15]), table_widths)
    
    curr = p_terdahulu._p
    b_terdahulu = parse_part_blocks(parts[16])
    b_table21 = [('caption', 'Tabel 2.1 Matriks Sintesis Komparasi Penelitian Terdahulu')] + parse_part_blocks(parts[17])
    curr = render_blocks_after(doc, curr, b_terdahulu + b_table21, table_widths)

    # 9. Render BAB III
    print("Rendering BAB III Content (Metodologi Penelitian & Tabel Uji)...")
    curr = p_kerangka._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[19]), table_widths)
    
    curr = p_metode_rad._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[20]), table_widths)
    
    curr = p_kumpul._p
    curr = render_blocks_after(doc, curr, parse_part_blocks(parts[21]), table_widths)
    
    curr = p_instrumen._p
    b_inst = parse_part_blocks(parts[22])
    b_t31 = [('caption', 'Tabel 3.1 Rencana Skenario Pengujian Black-box Testing Portal SKI')] + parse_part_blocks(parts[23])
    b_t32 = [('caption', 'Tabel 3.2 Kuesioner Baku System Usability Scale (SUS) Versi Bahasa Indonesia')] + parse_part_blocks(parts[24])
    curr = render_blocks_after(doc, curr, b_inst + b_t31 + b_t32, table_widths)
    
    curr = p_sampel._p
    b_sampel = parse_part_blocks(parts[25])
    b_t33 = [('caption', 'Tabel 3.3 Komposisi Responden Uji Usabilitas (Purposive Sampling)')] + parse_part_blocks(parts[26])
    curr = render_blocks_after(doc, curr, b_sampel + b_t33, table_widths)
    
    curr = p_alat._p
    b_alat = parse_part_blocks(parts[27])
    b_t34 = [('caption', 'Tabel 3.4 Spesifikasi Perangkat Keras dan Perangkat Lunak Penelitian')] + parse_part_blocks(parts[28])
    curr = render_blocks_after(doc, curr, b_alat + b_t34, table_widths)
    
    curr = p_lokasi._p
    b_lokasi = parse_part_blocks(parts[29])
    b_t35 = [('caption', 'Tabel 3.5 Jadwal Rencana Kerja Penelitian (Gantt Chart 4 Bulan)')] + parse_part_blocks(parts[30])
    curr = render_blocks_after(doc, curr, b_lokasi + b_t35, table_widths)

    # 10. Render DAFTAR PUSTAKA
    print("Rendering DAFTAR PUSTAKA (APA 7th Edition)...")
    curr = p_daftar_pustaka._p
    b_pustaka = parse_part_blocks(parts[31])
    for b in b_pustaka:
        if b[0] == 'paragraph':
            if b[1].startswith('#'):
                continue
            p = doc.add_paragraph()
            p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.line_spacing = 1.5
            p.paragraph_format.space_after = Pt(6)
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.left_indent = Inches(0.5)
            p.paragraph_format.first_line_indent = -Inches(0.5)
            add_formatted_runs(p, b[1], base_font="Times New Roman", base_size=12)
            curr.addnext(p._p)
            curr = p._p

    print(f"Saving final proposal document to: {output_path}...")
    doc.save(output_path)
    print("Document generated successfully!")

if __name__ == '__main__':
    build_proposal_docx()
