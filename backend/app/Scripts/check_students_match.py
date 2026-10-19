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

# Get students in DB by class
cur.execute("""
    SELECT c.name as class_name, s.id as student_id, s.nis, s.full_name
    FROM class_students cs
    JOIN classes c ON cs.class_id = c.id
    JOIN students s ON cs.student_id = s.id
    WHERE c.academic_year_id = 1
""")
db_students = {}
for r in cur.fetchall():
    c_name = r['class_name']
    if c_name not in db_students:
        db_students[c_name] = {}
    db_students[c_name][r['nis']] = dict(r)

base_dir = r"d:\Project\Portal SKI\Daftar Nilai"
class_folders = sorted(os.listdir(base_dir))

all_db_students_by_nis = {r['nis']: dict(r) for r in cur.execute("SELECT id, nis, full_name FROM students").fetchall()}

for c_folder in class_folders:
    c_path = os.path.join(base_dir, c_folder)
    if not os.path.isdir(c_path):
        continue
    c_name = re.sub(r'\s*2627.*$', '', c_folder).strip()
    c_students = db_students.get(c_name, {})
    
    # Pick first excel file to check student list
    files = sorted(glob.glob(os.path.join(c_path, "*.xlsx")))
    if not files:
        continue
        
    wb = openpyxl.load_workbook(files[0], data_only=True, read_only=True)
    ws = wb['Teori']
    
    excel_students = []
    for r in range(8, 60):
        val = ws.cell(r, 2).value
        if val is None:
            continue
        s_nis = str(val).strip()
        if not s_nis or s_nis == '-' or not re.search(r'\d', s_nis):
            continue
        s_name = str(ws.cell(r, 4).value or '').strip()
        excel_students.append((s_nis, s_name))
    wb.close()
    
    matched = 0
    missing_in_class = []
    missing_in_all = []
    for nis, name in excel_students:
        if nis in c_students:
            matched += 1
        elif nis in all_db_students_by_nis:
            missing_in_class.append((nis, name, all_db_students_by_nis[nis]['full_name']))
        else:
            missing_in_all.append((nis, name))
            
    print(f"[{c_folder}] -> DB '{c_name}': Excel has {len(excel_students)} students | Enrolled match: {matched}/{len(c_students)}")
    if missing_in_class:
        print(f"   Students in DB but not enrolled in this class: {len(missing_in_class)}")
        for m in missing_in_class[:3]:
            print(f"     {m}")
    if missing_in_all:
        print(f"   Students completely missing from DB: {len(missing_in_all)}")
        for m in missing_in_all[:3]:
            print(f"     {m}")
