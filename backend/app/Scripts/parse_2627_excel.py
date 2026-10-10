import openpyxl
import glob
import os
import json
import re

files_dir = r"d:\Project\Portal SKI\X E 2627"
files = sorted(glob.glob(os.path.join(files_dir, "*.xlsx")))

SUBJECT_MAP = {
    "01. PAK 2627.xlsx": ("PAK", 1, "Rostiani"),
    "02. PKN 2627.xlsx": ("PKN", 11, "Akuang"),
    "03. BIND 2627.xlsx": ("BIND", 4, "Dela Safitri"),
    "04. MTK 2627.xlsx": ("MAT", 2, None),
    "05. PKWU 2627.xlsx": ("SBK", 12, None),
    "06. PENJASORKES 2627.xlsx": ("PJOK", 9, "Margaretha Hiroh"),
    "07. TIK 2627.xlsx": ("INF", 5, "Ferry"),
    "08. FISIKA 2627.xlsx": ("FIS", 6, "Julianto"),
    "09. KIMIA 2627.xlsx": ("KIM", 8, "Mitha Yuniaristha Siahaan"),
    "10. BIOLOGI 2627.xlsx": ("BIO", 7, "Regina Hutapea"),
    "11. SEJARAH 2627.xlsx": ("SEJ", 10, None),
    "12. GEOGRAFI 2627.xlsx": ("GEO", 13, "Flapiana Minanti"),
    "13. SOSIOLOGI 2627.xlsx": ("SOS", 14, None),
    "14. EKONOMI 2627.xlsx": ("EKO", 15, None),
    "15. BING 2627.xlsx": ("BING", 3, None),
    "16. MANDARIN 2627.xlsx": ("BMAND", 16, None),
}

def clean_num(val):
    if val is None:
        return None
    s = str(val).strip()
    if not s or s == '-' or s == '\xa0':
        return None
    try:
        f = float(s)
        return int(f) if f.is_integer() else round(f, 2)
    except:
        return None

results = {}

for f in files:
    bn = os.path.basename(f)
    if bn not in SUBJECT_MAP:
        continue
    code, sub_id, teacher_hint = SUBJECT_MAP[bn]
    print(f"Processing {bn} ({code})...")
    
    wb = openpyxl.load_workbook(f, data_only=True)
    
    # 1. Sheet UTAMA
    ws_u = wb['UTAMA']
    teacher_cell = ws_u.cell(6, 3).value or ws_u.cell(6, 4).value or ''
    teacher_name = str(teacher_cell).strip()
    if '[DIISI' in teacher_name.upper() or not teacher_name:
        teacher_name = teacher_hint
        
    kkm_val = clean_num(ws_u.cell(13, 3).value) or 70
    
    # 2. Blok Sheet (if any)
    blok_scores = {} # nis -> {tp_idx: score}
    if 'Blok' in wb.sheetnames:
        ws_b = wb['Blok']
        for r in range(8, 55):
            nis = str(ws_b.cell(r, 2).value or '').strip()
            if not nis or not nis.startswith('26-'):
                continue
            blok_scores[nis] = {}
            for tp_idx in range(1, 11):
                col = 4 + tp_idx
                b_val = clean_num(ws_b.cell(r, col).value)
                if b_val is not None:
                    blok_scores[nis][tp_idx] = b_val
                    
    # 3. TP Sheets (Teori-TP01 .. Teori-TP10)
    tp_data = {} # tp_idx -> {desc, students: {nis -> {uh_scores, assignment_scores, avg_uh, avg_assignment, tp_daily, block_score, tp_final, predicate}}}
    tp_sheets = [s for s in wb.sheetnames if s.startswith('Teori-TP')]
    for s in tp_sheets:
        try:
            tp_num_str = re.findall(r'\d+', s)[0]
            tp_num = int(tp_num_str)
        except:
            continue
            
        ws_tp = wb[s]
        # TP Description from row 5
        desc = ws_tp.cell(5, 2).value or ws_tp.cell(5, 3).value or f"Tujuan Pembelajaran {tp_num}"
        desc = str(desc).strip()
        if not desc or desc == '-':
            desc = f"Tujuan Pembelajaran {tp_num}"
            
        tp_students = {}
        for r in range(8, 55):
            nis = str(ws_tp.cell(r, 2).value or '').strip()
            if not nis or not nis.startswith('26-'):
                continue
                
            # UH A, B, C
            uh_a = clean_num(ws_tp.cell(r, 5).value)
            rem_a1 = clean_num(ws_tp.cell(r, 6).value)
            rem_a2 = clean_num(ws_tp.cell(r, 7).value)
            
            uh_b = clean_num(ws_tp.cell(r, 8).value)
            rem_b1 = clean_num(ws_tp.cell(r, 9).value)
            rem_b2 = clean_num(ws_tp.cell(r, 10).value)
            
            uh_c = clean_num(ws_tp.cell(r, 11).value)
            rem_c1 = clean_num(ws_tp.cell(r, 12).value)
            rem_c2 = clean_num(ws_tp.cell(r, 13).value)
            
            uh_scores = {
                "A": {"orig": uh_a, "rem1": rem_a1, "rem2": rem_a2},
                "B": {"orig": uh_b, "rem1": rem_b1, "rem2": rem_b2},
                "C": {"orig": uh_c, "rem1": rem_c1, "rem2": rem_c2},
            }
            
            avg_uh = clean_num(ws_tp.cell(r, 14).value)
            
            # Tugas I..X
            tugas_list = []
            for t_col in range(15, 25):
                t_val = clean_num(ws_tp.cell(r, t_col).value)
                if t_val is not None:
                    tugas_list.append(t_val)
                    
            avg_tugas = clean_num(ws_tp.cell(r, 25).value)
            tp_daily = clean_num(ws_tp.cell(r, 26).value)
            
            # Blok score for this TP
            blk = blok_scores.get(nis, {}).get(tp_num)
            
            tp_students[nis] = {
                "uh_scores": uh_scores,
                "assignment_scores": tugas_list,
                "avg_uh": avg_uh,
                "avg_assignment": avg_tugas,
                "tp_daily_score": tp_daily,
                "block_score": blk,
            }
            
        tp_data[tp_num] = {
            "order_number": tp_num,
            "code": f"TP-{tp_num}",
            "description": desc,
            "students": tp_students
        }
        
    # 4. Teori Sheet (Summary of TPs and final score)
    teori_summary = {} # nis -> {tp_scores: {tp_num: score}, final_score: num, narrative: text}
    if 'Teori' in wb.sheetnames:
        ws_t = wb['Teori']
        for r in range(8, 55):
            nis = str(ws_t.cell(r, 2).value or '').strip()
            if not nis or not nis.startswith('26-'):
                continue
                
            scores = {}
            for tp_idx in range(1, 11):
                col = 4 + tp_idx
                sc = clean_num(ws_t.cell(r, col).value)
                if sc is not None:
                    scores[tp_idx] = sc
                    
            final_sc = clean_num(ws_t.cell(r, 15).value)
            narrative = ws_t.cell(r, 18).value
            narrative = str(narrative).strip() if narrative else ""
            
            teori_summary[nis] = {
                "tp_scores": scores,
                "final_score": final_sc,
                "narrative": narrative
            }

    results[code] = {
        "file": bn,
        "subject_code": code,
        "subject_id": sub_id,
        "teacher_name": teacher_name,
        "kktp": kkm_val,
        "tps": tp_data,
        "teori_summary": teori_summary
    }

output_path = r"d:\Project\Portal SKI\backend\app\Scripts\2627_parsed_data.json"
with open(output_path, "w", encoding="utf-8") as out:
    json.dump(results, out, ensure_ascii=False, indent=2)

print(f"\nSUCCESS! Parsed {len(results)} subjects to {output_path}")
