import sqlite3
import openpyxl
import os
from datetime import datetime

excel_path = r"d:\Project\Portal SKI\X E\0. REKAP - 10E.xlsx"
db_path = r"d:\Project\Portal SKI\backend\database\database.sqlite"

wb = openpyxl.load_workbook(excel_path, data_only=True)
conn = sqlite3.connect(db_path)
cur = conn.cursor()

now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# 1. Academic Year 2025/2026
cur.execute("SELECT id FROM academic_years WHERE code = '2025/2026' AND semester = 'ganjil'")
row = cur.fetchone()
if row:
    ay_id = row[0]
else:
    cur.execute("INSERT INTO academic_years (code, semester, is_active, created_at, updated_at) VALUES ('2025/2026', 'ganjil', 0, ?, ?)", (now, now))
    ay_id = cur.lastrowid

# Homeroom teacher Yosef Arif
cur.execute("SELECT id FROM users WHERE email = 'yosef.arif@ski.sch.id' OR name LIKE '%Yosef%' LIMIT 1")
user_row = cur.fetchone()
wali_id = user_row[0] if user_row else 1
# Update his full title if needed
if user_row:
    cur.execute("UPDATE users SET name = 'Yosef Arif Gunawan, S.Sos, Gr.' WHERE id = ?", (wali_id,))

# 2. Class Sample Class (2025/2026)
cur.execute("SELECT id FROM classes WHERE academic_year_id = ? AND name IN ('Sample Class', 'X E')", (ay_id,))
class_row = cur.fetchone()
if class_row:
    class_id = class_row[0]
    cur.execute("UPDATE classes SET homeroom_teacher_id = ?, name = 'Sample Class' WHERE id = ?", (wali_id, class_id))
else:
    cur.execute("INSERT INTO classes (academic_year_id, name, level, unit, jurusan, homeroom_teacher_id, created_at, updated_at) VALUES (?, 'Sample Class', 'X', 'Reguler', 'Kurnas', ?, ?, ?)", (ay_id, wali_id, now, now))
    class_id = cur.lastrowid

print(f"Academic Year ID: {ay_id}, Class ID: {class_id}, Wali ID: {wali_id}")

# 3. Standard 16 Subjects configuration
subjects_config = [
    # (code, name, kktp, order, parent_group, is_post_block, teacher_email)
    ('PAK', 'Pendidikan Agama dan Budi Pekerti', 70, 1, None, 0, 'anie@ski.sch.id'),
    ('PKN', 'Pendidikan Pancasila', 70, 2, None, 1, 'akuang@ski.sch.id'),
    ('BIND', 'Bahasa Indonesia', 70, 3, None, 0, 'dela.safitri@ski.sch.id'),
    ('MAT', 'Matematika', 70, 4, None, 0, 'jessica.arista@ski.sch.id'),
    ('SBK', 'Seni Budaya dan Keterampilan', 70, 5, None, 1, 'regina@ski.sch.id'),
    ('PJOK', 'Penjasorkes', 70, 6, None, 0, 'margaretha.hiroh@ski.sch.id'),
    ('INF', 'Informatika', 70, 7, None, 0, 'ferry@ski.sch.id'),
    ('FIS', 'Fisika', 70, 8, 'IPA', 0, 'julianto@ski.sch.id'),
    ('KIM', 'Kimia', 70, 9, 'IPA', 0, 'deri_a@ski.sch.id'),
    ('BIO', 'Biologi', 70, 10, 'IPA', 0, 'regina@ski.sch.id'),
    ('SEJ', 'Sejarah', 70, 11, 'IPS', 0, 'yosef.arif@ski.sch.id'),
    ('GEO', 'Geografi', 70, 12, 'IPS', 0, 'makarius.sidi@ski.sch.id'),
    ('SOS', 'Sosiologi', 70, 13, 'IPS', 0, 'radha@ski.sch.id'),
    ('EKO', 'Ekonomi', 70, 14, 'IPS', 0, 'desniat.ratnasari@ski.sch.id'),
    ('BING', 'Bahasa Inggris', 70, 15, None, 0, 'suhendra@ski.sch.id'),
    ('BMAND', 'Bahasa Mandarin', 70, 16, None, 0, 'ang_kian@ski.sch.id'),
]

subject_ids = {}
for code, name, kktp, order_no, group, post_block, teacher_email in subjects_config:
    cur.execute("SELECT id FROM subjects WHERE code = ?", (code,))
    s_row = cur.fetchone()
    if s_row:
        s_id = s_row[0]
        cur.execute("UPDATE subjects SET name = ?, default_kktp = ?, order_number = ?, parent_group = ?, is_post_block = ? WHERE id = ?",
                    (name, kktp, order_no, group, post_block, s_id))
    else:
        cur.execute("INSERT INTO subjects (code, name, default_kktp, order_number, parent_group, is_post_block, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                    (code, name, kktp, order_no, group, post_block, now, now))
        s_id = cur.lastrowid
    subject_ids[code] = s_id

    # Find teacher
    cur.execute("SELECT id FROM users WHERE email = ? LIMIT 1", (teacher_email,))
    t_row = cur.fetchone()
    t_id = t_row[0] if t_row else None

    # Course Assignment for Class X E (2025/2026)
    cur.execute("SELECT id FROM course_assignments WHERE academic_year_id = ? AND class_id = ? AND subject_id = ?", (ay_id, class_id, s_id))
    ca_row = cur.fetchone()
    if ca_row:
        ca_id = ca_row[0]
        cur.execute("UPDATE course_assignments SET teacher_id = ?, kktp = ? WHERE id = ?", (t_id, kktp, ca_id))
    else:
        cur.execute("INSERT INTO course_assignments (academic_year_id, class_id, subject_id, teacher_id, kktp, weight_uh, weight_assignment, weight_tp_daily, weight_block, is_locked, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 0.70, 0.30, 0.80, 0.20, 0, ?, ?)",
                    (ay_id, class_id, s_id, t_id, kktp, now, now))
        ca_id = cur.lastrowid

    # Create 10 TP objectives for this assignment if not exist
    for tp_num in range(1, 11):
        tp_code = f"TP {tp_num:02d}"
        cur.execute("SELECT id FROM learning_objectives WHERE course_assignment_id = ? AND order_number = ?", (ca_id, tp_num))
        if not cur.fetchone():
            cur.execute("INSERT INTO learning_objectives (course_assignment_id, order_number, code, short_name, description, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                        (ca_id, tp_num, tp_code, f"Materi {tp_code}", f"Tujuan Pembelajaran {tp_num} {name}", now, now))

print("Subjects and course assignments configured successfully.")

# 4. Import Students from sheet ABSEN
ws_absen = wb["ABSEN"]
students_map = {} # roll_no -> student_id

for r in range(5, ws_absen.max_row + 1):
    roll = ws_absen.cell(r, 1).value
    nis = str(ws_absen.cell(r, 2).value or '').strip()
    name = str(ws_absen.cell(r, 3).value or '').strip()
    if not name or not roll:
        continue
    roll = int(roll)
    nis = nis.replace('\xa0', '').strip()
    
    # Check or insert student by NIS
    cur.execute("SELECT id FROM students WHERE nis = ?", (nis,))
    st_row = cur.fetchone()
    if st_row:
        st_id = st_row[0]
        cur.execute("UPDATE students SET full_name = ? WHERE id = ?", (name, st_id))
    else:
        nisn = f"00{nis.replace('-', '')}"
        cur.execute("SELECT id FROM students WHERE nisn = ?", (nisn,))
        if cur.fetchone():
            nisn = f"00{nis.replace('-', '')}_{roll}"
        cur.execute("INSERT INTO students (nis, nisn, full_name, gender, status, created_at, updated_at) VALUES (?, ?, ?, 'L', 'aktif', ?, ?)",
                    (nis, nisn, name, now, now))
        st_id = cur.lastrowid
        
    students_map[roll] = st_id
    
    # Enroll in class
    cur.execute("INSERT OR REPLACE INTO class_students (class_id, student_id, roll_number, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
                (class_id, st_id, roll, now, now))
                
    # Attendance: col 28=S, col 29=I, col 30=A
    sakit = int(ws_absen.cell(r, 28).value or 0)
    izin = int(ws_absen.cell(r, 29).value or 0)
    alpa = int(ws_absen.cell(r, 30).value or 0)
    
    cur.execute("INSERT OR REPLACE INTO student_attendances (academic_year_id, class_id, student_id, sakit, izin, alpa, notes, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?)",
                (ay_id, class_id, st_id, sakit, izin, alpa, now, now))

print(f"Imported {len(students_map)} students and attendance records.")

# 5. Import Grades from Sheet RAPOR(PERUBAHAN)
ws_rapor = wb["RAPOR(PERUBAHAN)"]

# Map RAPOR column prefixes to subject codes
col_map = [
    ("AGM", "PAK"),
    ("PKN", "PKN"),
    ("BIND", "BIND"),
    ("MTKW", "MAT"),
    ("SBK", "SBK"),
    ("PJOK", "PJOK"),
    ("TIK", "INF"),
    ("FIS-SOS", "FIS"), # Note in RAPOR(PERUBAHAN) columns are named FIS-SOS, BIO-GEO, KIM-EKO or similar
]

# Let's read header row 1 to map columns
header_cols = {}
for c in range(1, ws_rapor.max_column + 1):
    val = ws_rapor.cell(1, c).value
    if val:
        header_cols[val.strip()] = c

# Subject sheet list for direct exact grades reading:
sheet_to_sub = {
    'AGM': 'PAK',
    'PKN': 'PKN',
    'BIND': 'BIND',
    'MTK': 'MAT',
    'SBK': 'SBK',
    'PJOK': 'PJOK',
    'TIK': 'INF',
    'FIS': 'FIS',
    'KIM': 'KIM',
    'BIO': 'BIO',
    'SEJ': 'SEJ',
    'GEO': 'GEO',
    'SOS': 'SOS',
    'EKO': 'EKO',
    'BING': 'BING',
    'BMAND': 'BMAND',
}

for sheet_name, sub_code in sheet_to_sub.items():
    if sheet_name not in wb.sheetnames:
        continue
    ws_sub = wb[sheet_name]
    s_id = subject_ids[sub_code]
    
    # Get course assignment id
    cur.execute("SELECT id FROM course_assignments WHERE academic_year_id = ? AND class_id = ? AND subject_id = ?", (ay_id, class_id, s_id))
    ca_id = cur.fetchone()[0]
    
    # Get learning objectives for this assignment
    cur.execute("SELECT order_number, id FROM learning_objectives WHERE course_assignment_id = ?", (ca_id,))
    lo_map = dict(cur.fetchall()) # order_number -> lo_id
    
    for r in range(8, ws_sub.max_row + 1):
        roll_val = ws_sub.cell(r, 1).value
        name_val = ws_sub.cell(r, 4).value
        if not roll_val or not name_val:
            continue
        try:
            roll = int(roll_val)
        except:
            continue
            
        st_id = students_map.get(roll)
        if not st_id:
            continue
            
        # TP 1 to 10 are columns 5 to 14
        for tp_idx in range(1, 11):
            lo_id = lo_map.get(tp_idx)
            if not lo_id:
                continue
            raw_score = ws_sub.cell(r, 4 + tp_idx).value
            score_num = None
            if raw_score not in [None, '-', '']:
                try:
                    score_num = float(raw_score)
                except:
                    score_num = None
                    
            if score_num is not None:
                uh_json = f'{{"A": {{"orig": {score_num}, "rem1": null, "rem2": null}}}}'
                cur.execute("""
                    INSERT OR REPLACE INTO assessment_scores 
                    (course_assignment_id, learning_objective_id, student_id, uh_scores, assignment_scores, avg_uh, avg_assignment, tp_daily_score, block_score, tp_final_score, predicate, created_at, updated_at)
                    VALUES (?, ?, ?, ?, '[]', ?, null, ?, null, ?, 'B', ?, ?)
                """, (ca_id, lo_id, st_id, uh_json, score_num, score_num, score_num, now, now))

conn.commit()
conn.close()
print("All authentic X E grades and attendance seeded successfully into SQLite!")
