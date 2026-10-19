import os
import glob
import openpyxl
import sqlite3
import json
import re
import sys
from datetime import datetime

sys.stdout.reconfigure(encoding='utf-8')

db_path = r"d:\Project\Portal SKI\backend\database\database.sqlite"
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

# Enable pragmas for speed
conn.execute("PRAGMA journal_mode = WAL")
conn.execute("PRAGMA synchronous = NORMAL")
conn.execute("PRAGMA foreign_keys = OFF")

# 1. Subjects
cur.execute("SELECT id, code, name, default_kktp FROM subjects")
subjects = {r['code']: dict(r) for r in cur.fetchall()}

# 2. Classes (Academic Year 1)
cur.execute("SELECT id, name, level FROM classes WHERE academic_year_id = 1")
classes = {r['name']: dict(r) for r in cur.fetchall()}

# 3. Users
cur.execute("SELECT id, name, email FROM users")
all_users = [dict(r) for r in cur.fetchall()]

# 4. Students
cur.execute("SELECT id, nis, full_name FROM students")
all_students = [dict(r) for r in cur.fetchall()]
global_students_by_nis = {s['nis']: s['id'] for s in all_students}

def normalize_name(s):
    if not s:
        return ""
    # remove extra spaces, dots, lowercase
    clean = re.sub(r'[\.\,\']', ' ', str(s)).lower()
    return " ".join(clean.split())

global_students_by_name = {normalize_name(s['full_name']): s['id'] for s in all_students}

# 5. Enrolled students per class
cur.execute("""
    SELECT cs.class_id, cs.student_id, s.nis, s.full_name
    FROM class_students cs
    JOIN students s ON cs.student_id = s.id
""")
class_enrolled = {} # class_id -> {by_nis: {}, by_name: {}}
for r in cur.fetchall():
    cid = r['class_id']
    if cid not in class_enrolled:
        class_enrolled[cid] = {'by_nis': {}, 'by_name': {}}
    class_enrolled[cid]['by_nis'][r['nis']] = r['student_id']
    class_enrolled[cid]['by_name'][normalize_name(r['full_name'])] = r['student_id']

# Subject Mapping
SUBJECT_FILENAME_MAP = {
    'PAK': 'PAK',
    'PKN': 'PKN',
    'BIND': 'BIND',
    'MTK': 'MAT',
    'PKWU': 'SBK',
    'SBK': 'SBK',
    'PENJASORKES': 'PJOK',
    'TIK': 'INF',
    'FISIKA': 'FIS',
    'KIMIA': 'KIM',
    'BIOLOGI': 'BIO',
    'SEJARAH': 'SEJ',
    'GEOGRAFI': 'GEO',
    'SOSIOLOGI': 'SOS',
    'EKONOMI': 'EKO',
    'BING': 'BING',
    'MANDARIN': 'BMAND',
    'MATEMATIKA TK LANJUT': 'MTKL',
}

DEFAULT_TEACHERS = {
    'PAK': 'Rostiani',
    'PKN': 'Akuang',
    'BIND': 'Dela Safitri',
    'MAT': 'Jessica Arista',
    'SBK': 'Handoyo',
    'PJOK': 'Margaretha Hiroh',
    'INF': 'Ferry',
    'FIS': 'Julianto Julianto',
    'KIM': 'Mitha Yuniaristha Siahaan',
    'BIO': 'Regina Hutapea',
    'SEJ': 'Yosef Arif Gunawan, S.Sos, Gr.',
    'GEO': 'Flapiana Minanti',
    'SOS': 'Radha Novelina',
    'EKO': 'Desniat Ratnasari',
    'BING': 'Suhendra',
    'BMAND': 'Ang Kian Chye',
    'MTKL': 'Boni Fasius Hery',
}

def find_teacher_id(raw_teacher, sub_code):
    clean_raw = str(raw_teacher or '').strip()
    if clean_raw and '[DIISI' not in clean_raw.upper():
        norm = normalize_name(clean_raw)
        norm_words = [w for w in norm.split() if len(w) > 2]
        # Match exact
        for u in all_users:
            u_norm = normalize_name(u['name'])
            if norm in u_norm or u_norm in norm:
                return u['id']
        # Match words
        for u in all_users:
            u_norm = normalize_name(u['name'])
            for w in norm_words:
                if w in u_norm:
                    return u['id']
                    
    # Fallback default
    def_name = DEFAULT_TEACHERS.get(sub_code, 'Budi Santoso, S.Pd.')
    norm_def = normalize_name(def_name)
    for u in all_users:
        u_norm = normalize_name(u['name'])
        if norm_def in u_norm or u_norm in norm_def:
            return u['id']
            
    return 6 # Budi Santoso fallback

def detect_subject_code(filename):
    clean = re.sub(r'^\d+\.\s*', '', filename)
    clean = re.sub(r'\s*2627.*\.xlsx$', '', clean, flags=re.IGNORECASE).strip()
    sub_code = SUBJECT_FILENAME_MAP.get(clean.upper())
    return clean, sub_code

def clean_num(val):
    if val is None:
        return None
    s = str(val).strip()
    if not s or s == '-' or s == '\xa0' or s.upper() == 'NULL':
        return None
    try:
        f = float(s)
        return int(f) if f.is_integer() else round(f, 2)
    except:
        return None

def get_predicate(score, kktp):
    if score is None:
        return None
    if score >= 90:
        return 'A'
    if score >= 80:
        return 'B'
    if score >= kktp:
        return 'C'
    return 'D'

base_dir = r"d:\Project\Portal SKI\Daftar Nilai"
class_folders = sorted(os.listdir(base_dir))

total_classes_processed = 0
total_assignments_processed = 0
total_tps_processed = 0
total_scores_processed = 0
total_grades_processed = 0

print("==================================================================")
print("STARTING FULL IMPORT FOR ALL CLASSES AND ALL SUBJECTS")
print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
print("==================================================================")

now_str = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

for c_folder in class_folders:
    c_path = os.path.join(base_dir, c_folder)
    if not os.path.isdir(c_path):
        continue
    c_name = re.sub(r'\s*2627.*$', '', c_folder).strip()
    if c_name not in classes:
        print(f"Skipping unknown class folder: {c_folder}")
        continue
        
    class_info = classes[c_name]
    class_id = class_info['id']
    enrolled = class_enrolled.get(class_id, {'by_nis': {}, 'by_name': {}})
    
    xlsx_files = sorted(glob.glob(os.path.join(c_path, "*.xlsx")))
    print(f"\n>>> PROCESSING CLASS: {c_name} (ID: {class_id}, Enrolled: {len(enrolled['by_nis'])}, Files: {len(xlsx_files)})")
    
    for f in xlsx_files:
        fn = os.path.basename(f)
        sub_raw_name, sub_code = detect_subject_code(fn)
        if not sub_code or sub_code not in subjects:
            print(f"  [!] Unknown subject file: {fn}")
            continue
            
        sub_info = subjects[sub_code]
        sub_id = sub_info['id']
        default_kktp = sub_info['default_kktp'] or 70
        
        # Load workbook
        wb = openpyxl.load_workbook(f, data_only=True, read_only=True)
        
        # 1. Sheet UTAMA
        teacher_raw = ''
        kktp_val = default_kktp
        if 'UTAMA' in wb.sheetnames:
            ws_u = wb['UTAMA']
            t_cell = ws_u.cell(6, 3).value or ws_u.cell(6, 4).value or ''
            teacher_raw = str(t_cell).strip()
            
            kkm_cell = ws_u.cell(13, 3).value or ws_u.cell(13, 4).value
            clean_kkm = clean_num(kkm_cell)
            if clean_kkm and 50 <= clean_kkm <= 100:
                kktp_val = clean_kkm
                
        teacher_id = find_teacher_id(teacher_raw, sub_code)
        
        # 2. Ensure course_assignment in DB
        cur.execute("""
            SELECT id FROM course_assignments 
            WHERE academic_year_id = 1 AND class_id = ? AND subject_id = ?
        """, (class_id, sub_id))
        ca_row = cur.fetchone()
        if ca_row:
            ca_id = ca_row['id']
            cur.execute("""
                UPDATE course_assignments 
                SET teacher_id = ?, kktp = ?, is_locked = 0, updated_at = ?
                WHERE id = ?
            """, (teacher_id, kktp_val, now_str, ca_id))
        else:
            cur.execute("""
                INSERT INTO course_assignments 
                (academic_year_id, class_id, subject_id, teacher_id, kktp, weight_uh, weight_assignment, weight_tp_daily, weight_block, is_locked, created_at, updated_at)
                VALUES (1, ?, ?, ?, ?, 2.0, 1.0, 2.0, 1.0, 0, ?, ?)
            """, (class_id, sub_id, teacher_id, kktp_val, now_str, now_str))
            ca_id = cur.lastrowid
            
        total_assignments_processed += 1
        
        # Helper function to match student
        def match_student_id(nis_val, name_val):
            s_nis = str(nis_val or '').strip()
            s_name = str(name_val or '').strip()
            norm_name = normalize_name(s_name)
            
            # 1. Enrolled by NIS (if NIS is valid)
            if s_nis and s_nis != '0' and s_nis != '-' and s_nis in enrolled['by_nis']:
                return enrolled['by_nis'][s_nis]
            # 2. Enrolled by Name
            if norm_name and norm_name in enrolled['by_name']:
                return enrolled['by_name'][norm_name]
            # 3. Global by NIS
            if s_nis and s_nis != '0' and s_nis != '-' and s_nis in global_students_by_nis:
                st_id = global_students_by_nis[s_nis]
                # auto-enroll
                cur.execute("INSERT OR IGNORE INTO class_students (class_id, student_id, roll_number, created_at, updated_at) VALUES (?, ?, 1, ?, ?)",
                            (class_id, st_id, now_str, now_str))
                enrolled['by_nis'][s_nis] = st_id
                return st_id
            # 4. Global by Name
            if norm_name and norm_name in global_students_by_name:
                st_id = global_students_by_name[norm_name]
                cur.execute("INSERT OR IGNORE INTO class_students (class_id, student_id, roll_number, created_at, updated_at) VALUES (?, ?, 1, ?, ?)",
                            (class_id, st_id, now_str, now_str))
                enrolled['by_name'][norm_name] = st_id
                return st_id
            return None

        # 3. Sheet Blok
        blok_scores = {} # student_id -> {tp_idx: score}
        if 'Blok' in wb.sheetnames:
            ws_b = wb['Blok']
            for r in range(8, 60):
                val_nis = ws_b.cell(r, 2).value
                val_name = ws_b.cell(r, 4).value
                st_id = match_student_id(val_nis, val_name)
                if not st_id:
                    continue
                if st_id not in blok_scores:
                    blok_scores[st_id] = {}
                for tp_idx in range(1, 11):
                    b_sc = clean_num(ws_b.cell(r, 4 + tp_idx).value)
                    if b_sc is not None:
                        blok_scores[st_id][tp_idx] = b_sc

        # 4. Sheet Teori (Summary & Final TP scores)
        teori_tp_scores = {} # student_id -> {tp_idx: score}
        teori_final_scores = {} # student_id -> {final_score: num, narrative: text}
        if 'Teori' in wb.sheetnames:
            ws_t = wb['Teori']
            for r in range(8, 60):
                val_nis = ws_t.cell(r, 2).value
                val_name = ws_t.cell(r, 4).value
                st_id = match_student_id(val_nis, val_name)
                if not st_id:
                    continue
                teori_tp_scores[st_id] = {}
                for tp_idx in range(1, 11):
                    sc = clean_num(ws_t.cell(r, 4 + tp_idx).value)
                    if sc is not None:
                        teori_tp_scores[st_id][tp_idx] = sc
                
                f_sc = clean_num(ws_t.cell(r, 15).value)
                nar = ws_t.cell(r, 18).value
                nar_clean = str(nar).strip() if nar else ""
                # Check for formula errors
                if any(err in nar_clean.upper() for err in ['#DIV/0', '#VALUE', '#REF', '#N/A', 'NAME?']):
                    nar_clean = ""
                
                # Auto generate narrative if missing but score exists
                if not nar_clean and f_sc is not None:
                    st_name = str(val_name or '').strip()
                    sub_display = sub_info['name']
                    if f_sc >= 85:
                        nar_clean = f"{st_name} secara umum sudah menguasai kompetensi {sub_display} dengan sangat baik."
                    elif f_sc >= kktp_val:
                        nar_clean = f"{st_name} secara umum sudah menguasai kompetensi {sub_display} dengan baik."
                    else:
                        nar_clean = f"{st_name} secara umum perlu meningkatkan penguasaan kompetensi {sub_display}."

                if f_sc is not None or nar_clean:
                    teori_final_scores[st_id] = {
                        'final_score': f_sc,
                        'narrative': nar_clean,
                        'name': str(val_name or '').strip()
                    }

        # 5. TP Sheets (Teori-TP01 .. Teori-TP10)
        tp_sheets = [s for s in wb.sheetnames if s.startswith('Teori-TP')]
        lo_map = {} # tp_idx -> lo_id
        student_tp_scores_map = {} # student_id -> {tp_idx: (lo_id, tp_final_score)}
        
        for s in tp_sheets:
            try:
                tp_num = int(re.findall(r'\d+', s)[0])
            except:
                continue
                
            ws_tp = wb[s]
            desc = ws_tp.cell(5, 2).value or ws_tp.cell(5, 3).value or f"Tujuan Pembelajaran {tp_num}"
            desc = str(desc).strip()
            if not desc or desc == '-':
                desc = f"Tujuan Pembelajaran {tp_num}"
            short_name = desc[:50]
            tp_code = f"TP-{tp_num}"
            
            # Upsert LO
            cur.execute("""
                SELECT id FROM learning_objectives 
                WHERE course_assignment_id = ? AND order_number = ?
            """, (ca_id, tp_num))
            lo_row = cur.fetchone()
            if lo_row:
                lo_id = lo_row['id']
                cur.execute("""
                    UPDATE learning_objectives 
                    SET code = ?, short_name = ?, description = ?, updated_at = ?
                    WHERE id = ?
                """, (tp_code, short_name, desc, now_str, lo_id))
            else:
                cur.execute("""
                    INSERT INTO learning_objectives 
                    (course_assignment_id, order_number, code, short_name, description, material_scope, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, '', ?, ?)
                """, (ca_id, tp_num, tp_code, short_name, desc, now_str, now_str))
                lo_id = cur.lastrowid
                
            lo_map[tp_num] = lo_id
            total_tps_processed += 1
            
            # Read student scores for this TP
            for r in range(8, 60):
                val_nis = ws_tp.cell(r, 2).value
                val_name = ws_tp.cell(r, 4).value
                st_id = match_student_id(val_nis, val_name)
                if not st_id:
                    continue
                    
                uh_scores = {
                    "A": {"orig": clean_num(ws_tp.cell(r, 5).value), "rem1": clean_num(ws_tp.cell(r, 6).value), "rem2": clean_num(ws_tp.cell(r, 7).value)},
                    "B": {"orig": clean_num(ws_tp.cell(r, 8).value), "rem1": clean_num(ws_tp.cell(r, 9).value), "rem2": clean_num(ws_tp.cell(r, 10).value)},
                    "C": {"orig": clean_num(ws_tp.cell(r, 11).value), "rem1": clean_num(ws_tp.cell(r, 12).value), "rem2": clean_num(ws_tp.cell(r, 13).value)},
                }
                avg_uh = clean_num(ws_tp.cell(r, 14).value)
                
                tugas_list = []
                for t_col in range(15, 25):
                    t_val = clean_num(ws_tp.cell(r, t_col).value)
                    if t_val is not None:
                        tugas_list.append(t_val)
                avg_tugas = clean_num(ws_tp.cell(r, 25).value)
                tp_daily = clean_num(ws_tp.cell(r, 26).value)
                blk = blok_scores.get(st_id, {}).get(tp_num)
                
                tp_final = teori_tp_scores.get(st_id, {}).get(tp_num)
                if tp_final is None:
                    if tp_daily is not None and blk is not None:
                        tp_final = round(((2 * float(tp_daily)) + float(blk)) / 3, 0)
                    elif tp_daily is not None:
                        tp_final = round(float(tp_daily), 0)
                    elif blk is not None:
                        tp_final = round(float(blk), 0)
                    elif avg_uh is not None:
                        tp_final = round(float(avg_uh), 0)
                        
                has_any = (len(tugas_list) > 0 or avg_uh is not None or tp_daily is not None or blk is not None or tp_final is not None)
                for uk, uo in uh_scores.items():
                    if uo['orig'] is not None or uo['rem1'] is not None:
                        has_any = True
                        break
                        
                if not has_any:
                    continue
                    
                pred = get_predicate(tp_final, kktp_val)
                
                if st_id not in student_tp_scores_map:
                    student_tp_scores_map[st_id] = []
                if tp_final is not None:
                    student_tp_scores_map[st_id].append((lo_id, tp_final))
                
                cur.execute("""
                    SELECT id FROM assessment_scores 
                    WHERE course_assignment_id = ? AND learning_objective_id = ? AND student_id = ?
                """, (ca_id, lo_id, st_id))
                sc_row = cur.fetchone()
                json_uh = json.dumps(uh_scores)
                json_tugas = json.dumps(tugas_list)
                
                if sc_row:
                    cur.execute("""
                        UPDATE assessment_scores 
                        SET uh_scores = ?, assignment_scores = ?, avg_uh = ?, avg_assignment = ?,
                            tp_daily_score = ?, block_score = ?, tp_final_score = ?, predicate = ?, updated_at = ?
                        WHERE id = ?
                    """, (json_uh, json_tugas, avg_uh, avg_tugas, tp_daily, blk, tp_final, pred, now_str, sc_row['id']))
                else:
                    cur.execute("""
                        INSERT INTO assessment_scores 
                        (course_assignment_id, learning_objective_id, student_id, uh_scores, assignment_scores, avg_uh, avg_assignment, tp_daily_score, block_score, tp_final_score, predicate, created_at, updated_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, (ca_id, lo_id, st_id, json_uh, json_tugas, avg_uh, avg_tugas, tp_daily, blk, tp_final, pred, now_str, now_str))
                    
                total_scores_processed += 1

        # 6. Save Student Course Grades (Final Score and Narrative)
        for st_id, g_info in teori_final_scores.items():
            final_sc = g_info['final_score']
            nar_desc = g_info['narrative']
            final_pred = get_predicate(final_sc, kktp_val)
            
            # Determine highest and lowest TP
            st_tps = student_tp_scores_map.get(st_id, [])
            highest_tp_id = None
            lowest_tp_id = None
            if st_tps:
                st_tps_sorted = sorted(st_tps, key=lambda x: x[1])
                lowest_tp_id = st_tps_sorted[0][0]
                highest_tp_id = st_tps_sorted[-1][0]
                
            cur.execute("""
                SELECT id FROM student_course_grades 
                WHERE course_assignment_id = ? AND student_id = ?
            """, (ca_id, st_id))
            gr_row = cur.fetchone()
            if gr_row:
                cur.execute("""
                    UPDATE student_course_grades 
                    SET final_score = ?, final_predicate = ?, highest_tp_id = ?, lowest_tp_id = ?,
                        narrative_description = ?, updated_at = ?
                    WHERE id = ?
                """, (final_sc, final_pred, highest_tp_id, lowest_tp_id, nar_desc, now_str, gr_row['id']))
            else:
                cur.execute("""
                    INSERT INTO student_course_grades 
                    (course_assignment_id, student_id, final_score, final_predicate, highest_tp_id, lowest_tp_id, narrative_description, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (ca_id, st_id, final_sc, final_pred, highest_tp_id, lowest_tp_id, nar_desc, now_str, now_str))
                
            total_grades_processed += 1
            
        wb.close()
        print(f"  [✓] {sub_code} ({fn}): KKTP={kktp_val}, Teacher ID={teacher_id}, TPs={len(lo_map)}, Final Grades={len(teori_final_scores)}")

    # Commit after each class
    conn.commit()
    total_classes_processed += 1
    print(f"--- Completed Class {c_name} ({total_classes_processed}/16) ---")

conn.execute("PRAGMA foreign_keys = ON")
conn.close()

print("\n==================================================================")
print("SQLITE IMPORT COMPLETED SUCCESSFULLY!")
print(f"Classes Processed: {total_classes_processed}")
print(f"Course Assignments Processed: {total_assignments_processed}")
print(f"Learning Objectives (TPs) Processed: {total_tps_processed}")
print(f"Assessment Scores Upserted: {total_scores_processed}")
print(f"Student Course Grades Upserted: {total_grades_processed}")
print("==================================================================")
