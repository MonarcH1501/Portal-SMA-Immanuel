import os
import glob
import openpyxl
import sqlite3
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

db_path = r"d:\Project\Portal SKI\backend\database\database.sqlite"
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

# 1. Classes
cur.execute("SELECT id, name, level FROM classes WHERE academic_year_id = 1")
classes_db = {row['name']: dict(row) for row in cur.fetchall()}
print(f"Classes in DB (Academic Year 1): {list(classes_db.keys())}")

# 2. Subjects
cur.execute("SELECT id, code, name, default_kktp FROM subjects")
subjects_db = {row['code']: dict(row) for row in cur.fetchall()}
print(f"\nSubjects in DB ({len(subjects_db)}): {list(subjects_db.keys())}")

# 3. Users
cur.execute("SELECT id, name, email FROM users")
users_db = [dict(row) for row in cur.fetchall()]
print(f"Users in DB: {len(users_db)}")

# 4. Students by Class
cur.execute("""
    SELECT cs.class_id, c.name as class_name, s.id as student_id, s.nis, s.full_name
    FROM class_students cs
    JOIN classes c ON cs.class_id = c.id
    JOIN students s ON cs.student_id = s.id
    WHERE c.academic_year_id = 1
""")
students_by_class = {}
all_students_by_nis = {}
for row in cur.fetchall():
    c_name = row['class_name']
    if c_name not in students_by_class:
        students_by_class[c_name] = {}
    students_by_class[c_name][row['nis']] = dict(row)
    all_students_by_nis[row['nis']] = dict(row)

for c_name, st_dict in students_by_class.items():
    print(f"  Class {c_name}: {len(st_dict)} students enrolled")

# Map filenames to subject codes
# e.g.: '01. PAK 2627.xlsx', '04. MTK 2627.xlsx', '05. PKWU 2627.xlsx', '11. MATEMATIKA TK LANJUT 2627.xlsx', etc.
SUBJECT_FILENAME_MAP = {
    'PAK': 'PAK',
    'PKN': 'PKN',
    'BIND': 'BIND',
    'MTK': 'MAT',
    'PKWU': 'SBK', # in Grade X, PKWU is mapped to SBK or PKWU? Let's check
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
    'SBK': 'SBK',
    'MATEMATIKA TK LANJUT': 'MTKL',
}

def detect_subject_code(filename):
    # e.g. "01. PAK 2627.xlsx" -> "PAK"
    # "11. MATEMATIKA TK LANJUT 2627.xlsx" -> "MATEMATIKA TK LANJUT"
    # remove leading digits and dot
    clean = re.sub(r'^\d+\.\s*', '', filename)
    clean = re.sub(r'\s*2627.*\.xlsx$', '', clean, flags=re.IGNORECASE).strip()
    return clean, SUBJECT_FILENAME_MAP.get(clean.upper())

base_dir = r"d:\Project\Portal SKI\Daftar Nilai"
class_folders = sorted(os.listdir(base_dir))

print("\n--- Verifying All Folders & Files ---")
total_files = 0
unmatched_files = []
unmatched_classes = []

for c_folder in class_folders:
    c_path = os.path.join(base_dir, c_folder)
    if not os.path.isdir(c_path):
        continue
    # folder name e.g. "X E 2627" -> "X E"
    c_name = re.sub(r'\s*2627.*$', '', c_folder).strip()
    if c_name not in classes_db:
        unmatched_classes.append((c_folder, c_name))
        continue
        
    class_info = classes_db[c_name]
    class_students = students_by_class.get(c_name, {})
    xlsx_files = sorted(glob.glob(os.path.join(c_path, "*.xlsx")))
    total_files += len(xlsx_files)
    
    print(f"\nFolder: {c_folder} -> DB Class: {c_name} (ID {class_info['id']}, {len(class_students)} students)")
    for f in xlsx_files:
        fn = os.path.basename(f)
        sub_name, sub_code = detect_subject_code(fn)
        if not sub_code or (sub_code not in subjects_db and sub_code != 'MTKL'):
            unmatched_files.append((c_folder, fn, sub_name, sub_code))
            print(f"  [!] UNMATCHED FILE: {fn} -> detected '{sub_name}', code: {sub_code}")
        else:
            print(f"  [OK] {fn} -> Subject: {sub_code} ({sub_name})")

print(f"\nTotal files scanned: {total_files}")
print(f"Unmatched classes: {unmatched_classes}")
print(f"Unmatched files: {unmatched_files}")
