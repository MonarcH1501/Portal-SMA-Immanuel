import os
import glob
import openpyxl
import pymysql
import sqlite3
import json
import re
import sys
import time
from datetime import datetime
from decimal import Decimal

sys.stdout.reconfigure(encoding='utf-8')

print("==================================================================", flush=True)
print("FIX & CLEAN RE-IMPORT OF ALL GRADES (STRICT CLASS SCOPING)", flush=True)
print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", flush=True)
print("==================================================================", flush=True)

# 1. Connect to MySQL
mysql_conn = pymysql.connect(
    host='127.0.0.1',
    port=3306,
    user='root',
    password='',
    database='portal_ski',
    charset='utf8mb4',
    cursorclass=pymysql.cursors.DictCursor,
    autocommit=False
)
m_cur = mysql_conn.cursor()

# 2. Reset class_students from extracted_seed.json
seed_path = r"d:\Project\Portal SKI\backend\database\seeders\extracted_seed.json"
with open(seed_path, 'r', encoding='utf-8') as f:
    seed_data = json.load(f)

# Get class IDs for academic year 1
m_cur.execute("SELECT id, name FROM classes WHERE academic_year_id = 1")
classes_map = {r['name']: r['id'] for r in m_cur.fetchall()}

# Get all students map: nis -> id, and name -> id
m_cur.execute("SELECT id, nis, full_name FROM students")
all_students_db = m_cur.fetchall()
nis_to_student_id = {s['nis']: s['id'] for s in all_students_db}

def normalize_name(s):
    if not s:
        return ""
    clean = re.sub(r'[\.\,\']', ' ', str(s)).lower()
    return " ".join(clean.split())

name_to_student_id = {normalize_name(s['full_name']): s['id'] for s in all_students_db}

print("Resetting class_students for classes 1 to 16 to official roster...", flush=True)
# Delete existing enrollments for academic year 1 classes (classes 1..16)
m_cur.execute("DELETE FROM class_students WHERE class_id IN (SELECT id FROM classes WHERE academic_year_id = 1)")

now_str = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
official_enrolled_batch = []
class_expected_counts = {}

for c_name, st_list in seed_data.get('students', {}).items():
    cid = classes_map.get(c_name)
    if not cid:
        continue
    class_expected_counts[cid] = len(st_list)
    roll = 1
    for st in st_list:
        st_id = nis_to_student_id.get(st['nis'])
        if not st_id:
            st_id = name_to_student_id.get(normalize_name(st['name']))
        if st_id:
            official_enrolled_batch.append((cid, st_id, roll, now_str, now_str))
            roll += 1

m_cur.executemany("""
    INSERT INTO class_students (class_id, student_id, roll_number, created_at, updated_at)
    VALUES (%s, %s, %s, %s, %s)
""", official_enrolled_batch)
mysql_conn.commit()
print(f"Restored {len(official_enrolled_batch)} official student enrollments across 16 classes.", flush=True)

# 3. Clean up assessment_scores and student_course_grades for classes 1..16
print("Cleaning up old assessment_scores and student_course_grades for classes 1..16...", flush=True)
m_cur.execute("""
    DELETE FROM assessment_scores 
    WHERE course_assignment_id IN (SELECT id FROM course_assignments WHERE academic_year_id = 1)
""")
m_cur.execute("""
    DELETE FROM student_course_grades 
    WHERE course_assignment_id IN (SELECT id FROM course_assignments WHERE academic_year_id = 1)
""")
mysql_conn.commit()
print("Clean slate prepared for grades and assessment scores.", flush=True)

# 4. Reload official enrollments per class
m_cur.execute("""
    SELECT cs.class_id, cs.student_id, s.nis, s.full_name
    FROM class_students cs
    JOIN students s ON cs.student_id = s.id
    WHERE cs.class_id IN (SELECT id FROM classes WHERE academic_year_id = 1)
""")
class_enrolled = {}
for r in m_cur.fetchall():
    cid = r['class_id']
    if cid not in class_enrolled:
        class_enrolled[cid] = {'by_nis': {}, 'by_name': {}}
    class_enrolled[cid]['by_nis'][r['nis']] = r['student_id']
    # Also support NIS variations without hyphen or whitespace
    clean_nis = r['nis'].replace('-', '').strip()
    class_enrolled[cid]['by_nis'][clean_nis] = r['student_id']
    class_enrolled[cid]['by_name'][normalize_name(r['full_name'])] = r['student_id']

# 5. Load Subjects and Users
m_cur.execute("SELECT id, code, name, default_kktp FROM subjects")
subjects = {r['code']: r for r in m_cur.fetchall()}

m_cur.execute("SELECT id, name, email FROM users")
all_users = m_cur.fetchall()

# Subject Mappings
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
        for u in all_users:
            u_norm = normalize_name(u['name'])
            if norm in u_norm or u_norm in norm:
                return u['id']
        for u in all_users:
            u_norm = normalize_name(u['name'])
            for w in norm_words:
                if w in u_norm:
                    return u['id']
                    
    def_name = DEFAULT_TEACHERS.get(sub_code, 'Budi Santoso, S.Pd.')
    norm_def = normalize_name(def_name)
    for u in all_users:
        u_norm = normalize_name(u['name'])
        if norm_def in u_norm or u_norm in norm_def:
            return u['id']
            
    return 6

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

total_classes = 0
total_ca = 0
total_tps = 0
total_scores = 0
total_grades = 0

start_time = time.time()

for c_folder in class_folders:
    c_path = os.path.join(base_dir, c_folder)
    if not os.path.isdir(c_path):
        continue
    c_name = re.sub(r'\s*2627.*$', '', c_folder).strip()
    if c_name not in classes_map:
        continue
        
    class_id = classes_map[c_name]
    enrolled = class_enrolled.get(class_id, {'by_nis': {}, 'by_name': {}})
    
    xlsx_files = sorted(glob.glob(os.path.join(c_path, "*.xlsx")))
    print(f"\n>>> PROCESSING CLASS: {c_name} (ID: {class_id}, Official Students: {len(enrolled['by_name'])}, Files: {len(xlsx_files)})", flush=True)
    
    for f in xlsx_files:
        fn = os.path.basename(f)
        sub_raw_name, sub_code = detect_subject_code(fn)
        if not sub_code or sub_code not in subjects:
            continue
            
        sub_info = subjects[sub_code]
        sub_id = sub_info['id']
        default_kktp = sub_info['default_kktp'] or 70
        
        # Load workbook
        wb = openpyxl.load_workbook(f, data_only=True, read_only=True)
        sheets_data = {}
        for s in wb.sheetnames:
            try:
                sheets_data[s] = list(wb[s].iter_rows(values_only=True))
            except:
                sheets_data[s] = []
        wb.close()
        
        # 1. Sheet UTAMA
        teacher_raw = ''
        kktp_val = default_kktp
        if 'UTAMA' in sheets_data and len(sheets_data['UTAMA']) > 12:
            r_u = sheets_data['UTAMA']
            if len(r_u) > 5 and len(r_u[5]) > 2:
                teacher_raw = str(r_u[5][2] or '').strip()
            if len(r_u) > 12 and len(r_u[12]) > 2:
                kkm_c = clean_num(r_u[12][2])
                if kkm_c and 50 <= kkm_c <= 100:
                    kktp_val = kkm_c
                    
        teacher_id = find_teacher_id(teacher_raw, sub_code)
        
        # 2. Upsert course_assignments
        m_cur.execute("""
            INSERT INTO course_assignments 
            (academic_year_id, class_id, subject_id, teacher_id, kktp, weight_uh, weight_assignment, weight_tp_daily, weight_block, is_locked, created_at, updated_at)
            VALUES (1, %s, %s, %s, %s, 2.0, 1.0, 2.0, 1.0, 0, %s, %s)
            ON DUPLICATE KEY UPDATE 
                teacher_id = VALUES(teacher_id),
                kktp = VALUES(kktp),
                is_locked = 0,
                updated_at = VALUES(updated_at)
        """, (class_id, sub_id, teacher_id, kktp_val, now_str, now_str))
        
        m_cur.execute("SELECT id FROM course_assignments WHERE academic_year_id = 1 AND class_id = %s AND subject_id = %s", (class_id, sub_id))
        ca_id = m_cur.fetchone()['id']
        total_ca += 1

        # STRICT STUDENT MATCHER (ONLY MATCH STUDENTS OFFICIALLY IN THIS CLASS)
        def match_class_student(nis_val, name_val):
            s_nis = str(nis_val or '').strip()
            s_name = str(name_val or '').strip()
            norm_name = normalize_name(s_name)
            
            # 1. By NIS within class
            if s_nis and s_nis != '0' and s_nis != '-':
                if s_nis in enrolled['by_nis']:
                    return enrolled['by_nis'][s_nis]
                clean_nis = s_nis.replace('-', '').strip()
                if clean_nis in enrolled['by_nis']:
                    return enrolled['by_nis'][clean_nis]
                    
            # 2. By Name within class
            if norm_name and norm_name in enrolled['by_name']:
                return enrolled['by_name'][norm_name]
                
            # If not enrolled in this class, RETURN NONE (NEVER CROSS-ENROLL!)
            return None

        # 3. Sheet Blok (STRICT CHECK: must belong to current class)
        blok_scores = {}
        if 'Blok' in sheets_data:
            r_b = sheets_data['Blok']
            b_class = ''
            if len(r_b) > 4 and len(r_b[4]) > 1:
                b_class = str(r_b[4][1] or '').strip().upper()
                
            # Only process Sheet Blok if it matches current class or is empty/generic
            if not b_class or b_class == c_name.upper():
                for row in r_b[7:55]:
                    if len(row) < 5:
                        continue
                    st_id = match_class_student(row[1], row[3] if len(row) > 3 else None)
                    if not st_id:
                        continue
                    if st_id not in blok_scores:
                        blok_scores[st_id] = {}
                    for tp_idx in range(1, 11):
                        col_idx = 3 + tp_idx
                        if len(row) > col_idx:
                            b_sc = clean_num(row[col_idx])
                            if b_sc is not None:
                                blok_scores[st_id][tp_idx] = b_sc

        # 4. Sheet Teori
        teori_tp_scores = {}
        teori_final_scores = {}
        if 'Teori' in sheets_data:
            r_t = sheets_data['Teori']
            for row in r_t[7:55]:
                if len(row) < 5:
                    continue
                st_id = match_class_student(row[1], row[3] if len(row) > 3 else None)
                if not st_id:
                    continue
                teori_tp_scores[st_id] = {}
                for tp_idx in range(1, 11):
                    col_idx = 3 + tp_idx
                    if len(row) > col_idx:
                        sc = clean_num(row[col_idx])
                        if sc is not None:
                            teori_tp_scores[st_id][tp_idx] = sc
                
                f_sc = clean_num(row[14]) if len(row) > 14 else None
                nar = row[17] if len(row) > 17 else ""
                nar_clean = str(nar).strip() if nar else ""
                if any(err in nar_clean.upper() for err in ['#DIV/0', '#VALUE', '#REF', '#N/A', 'NAME?']):
                    nar_clean = ""
                
                if not nar_clean and f_sc is not None:
                    st_name = str(row[3] or '').strip() if len(row) > 3 else ''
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
                        'narrative': nar_clean
                    }

        # 5. TP Sheets (Teori-TP01 .. Teori-TP10)
        tp_sheets = [s for s in sheets_data.keys() if s.startswith('Teori-TP')]
        lo_map = {}
        student_tp_scores_map = {}
        
        # Batch LOs
        lo_batch = []
        for s in tp_sheets:
            try:
                tp_num = int(re.findall(r'\d+', s)[0])
            except:
                continue
            r_tp = sheets_data[s]
            desc = ""
            if len(r_tp) > 4:
                desc = (r_tp[4][1] if len(r_tp[4]) > 1 and r_tp[4][1] else (r_tp[4][2] if len(r_tp[4]) > 2 else "")) or ""
            desc = str(desc).strip()
            if not desc or desc == '-':
                desc = f"Tujuan Pembelajaran {tp_num}"
            short_name = desc[:50]
            tp_code = f"TP-{tp_num}"
            
            lo_batch.append((ca_id, tp_num, tp_code, short_name, desc, '', now_str, now_str))

        if lo_batch:
            m_cur.executemany("""
                INSERT INTO learning_objectives 
                (course_assignment_id, order_number, code, short_name, description, material_scope, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE 
                    code = VALUES(code),
                    short_name = VALUES(short_name),
                    description = VALUES(description),
                    updated_at = VALUES(updated_at)
            """, lo_batch)
            total_tps += len(lo_batch)

        # Retrieve LO IDs
        m_cur.execute("SELECT id, order_number FROM learning_objectives WHERE course_assignment_id = %s", (ca_id,))
        for r_lo in m_cur.fetchall():
            lo_map[r_lo['order_number']] = r_lo['id']

        # Collect Assessment Scores batch
        scores_batch = []
        for s in tp_sheets:
            try:
                tp_num = int(re.findall(r'\d+', s)[0])
            except:
                continue
            lo_id = lo_map.get(tp_num)
            if not lo_id:
                continue
            r_tp = sheets_data[s]
            
            for row in r_tp[7:55]:
                if len(row) < 5:
                    continue
                st_id = match_class_student(row[1], row[3] if len(row) > 3 else None)
                if not st_id:
                    continue
                
                uh_scores = {
                    "A": {"orig": clean_num(row[4]) if len(row) > 4 else None,
                          "rem1": clean_num(row[5]) if len(row) > 5 else None,
                          "rem2": clean_num(row[6]) if len(row) > 6 else None},
                    "B": {"orig": clean_num(row[7]) if len(row) > 7 else None,
                          "rem1": clean_num(row[8]) if len(row) > 8 else None,
                          "rem2": clean_num(row[9]) if len(row) > 9 else None},
                    "C": {"orig": clean_num(row[10]) if len(row) > 10 else None,
                          "rem1": clean_num(row[11]) if len(row) > 11 else None,
                          "rem2": clean_num(row[12]) if len(row) > 12 else None},
                }
                avg_uh = clean_num(row[13]) if len(row) > 13 else None
                
                tugas_list = []
                for t_col in range(14, 24):
                    if len(row) > t_col:
                        t_val = clean_num(row[t_col])
                        if t_val is not None:
                            tugas_list.append(t_val)
                avg_tugas = clean_num(row[24]) if len(row) > 24 else None
                tp_daily = clean_num(row[25]) if len(row) > 25 else None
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

                json_uh = json.dumps(uh_scores)
                json_tugas = json.dumps(tugas_list)
                
                scores_batch.append((
                    ca_id, lo_id, st_id, json_uh, json_tugas, avg_uh, avg_tugas,
                    tp_daily, blk, tp_final, pred, now_str, now_str
                ))

        if scores_batch:
            m_cur.executemany("""
                INSERT INTO assessment_scores 
                (course_assignment_id, learning_objective_id, student_id, uh_scores, assignment_scores, avg_uh, avg_assignment, tp_daily_score, block_score, tp_final_score, predicate, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE 
                    uh_scores = VALUES(uh_scores),
                    assignment_scores = VALUES(assignment_scores),
                    avg_uh = VALUES(avg_uh),
                    avg_assignment = VALUES(avg_assignment),
                    tp_daily_score = VALUES(tp_daily_score),
                    block_score = VALUES(block_score),
                    tp_final_score = VALUES(tp_final_score),
                    predicate = VALUES(predicate),
                    updated_at = VALUES(updated_at)
            """, scores_batch)
            total_scores += len(scores_batch)

        # 6. Student Course Grades batch
        grades_batch = []
        for st_id, g_info in teori_final_scores.items():
            final_sc = g_info['final_score']
            nar_desc = g_info['narrative']
            final_pred = get_predicate(final_sc, kktp_val)
            
            st_tps = student_tp_scores_map.get(st_id, [])
            highest_tp_id = None
            lowest_tp_id = None
            if st_tps:
                st_tps_sorted = sorted(st_tps, key=lambda x: x[1])
                lowest_tp_id = st_tps_sorted[0][0]
                highest_tp_id = st_tps_sorted[-1][0]
                
            grades_batch.append((
                ca_id, st_id, final_sc, final_pred, highest_tp_id, lowest_tp_id, nar_desc, now_str, now_str
            ))

        if grades_batch:
            m_cur.executemany("""
                INSERT INTO student_course_grades 
                (course_assignment_id, student_id, final_score, final_predicate, highest_tp_id, lowest_tp_id, narrative_description, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE 
                    final_score = VALUES(final_score),
                    final_predicate = VALUES(final_predicate),
                    highest_tp_id = VALUES(highest_tp_id),
                    lowest_tp_id = VALUES(lowest_tp_id),
                    narrative_description = VALUES(narrative_description),
                    updated_at = VALUES(updated_at)
            """, grades_batch)
            total_grades += len(grades_batch)
            
        mysql_conn.commit()

    total_classes += 1
    print(f"  [✓] Completed {c_name} with {len(enrolled['by_name'])} official students.", flush=True)

elapsed = time.time() - start_time
print("\n==================================================================", flush=True)
print("CLEAN RE-IMPORT COMPLETE!", flush=True)
print(f"Time Taken: {elapsed:.2f} seconds", flush=True)
print(f"Classes Processed: {total_classes}", flush=True)
print(f"Course Assignments Processed: {total_ca}", flush=True)
print(f"Learning Objectives Processed: {total_tps}", flush=True)
print(f"Assessment Scores Upserted: {total_scores}", flush=True)
print(f"Student Course Grades Upserted: {total_grades}", flush=True)
print("==================================================================", flush=True)

# 7. Mirror to SQLite
print("\nMirroring cleaned data to SQLite...", flush=True)
sqlite_path = r"d:\Project\Portal SKI\backend\database\database.sqlite"
sq_conn = sqlite3.connect(sqlite_path)
sq_cur = sq_conn.cursor()
sq_conn.execute("PRAGMA foreign_keys = OFF")

mirror_tables = [
    'academic_years',
    'users',
    'classes',
    'subjects',
    'students',
    'class_students',
    'course_assignments',
    'learning_objectives',
    'assessment_scores',
    'student_course_grades'
]

for tbl in mirror_tables:
    m_cur.execute(f"SELECT * FROM `{tbl}`")
    m_rows = m_cur.fetchall()
    sq_conn.execute(f"DELETE FROM `{tbl}`")
    if m_rows:
        cols = list(m_rows[0].keys())
        sq_cur.execute(f"PRAGMA table_info({tbl})")
        sq_cols = set(r[1] for r in sq_cur.fetchall())
        valid_cols = [c for c in cols if c in sq_cols]
        
        q_cols = ", ".join([f"`{c}`" for c in valid_cols])
        placeholders = ", ".join(["?" for _ in valid_cols])
        
        def convert_val(v):
            if isinstance(v, Decimal):
                return int(v) if v % 1 == 0 else float(v)
            return v
            
        data_tuples = [tuple(convert_val(row[c]) for c in valid_cols) for row in m_rows]
        sq_cur.executemany(f"INSERT INTO `{tbl}` ({q_cols}) VALUES ({placeholders})", data_tuples)
    print(f"  [✓] Mirrored `{tbl}`: {len(m_rows)} rows", flush=True)

sq_conn.commit()
sq_conn.execute("PRAGMA foreign_keys = ON")
sq_conn.close()
mysql_conn.close()

print("\nALL DATA FIXED AND SYNCHRONIZED SUCCESSFULLY!", flush=True)
