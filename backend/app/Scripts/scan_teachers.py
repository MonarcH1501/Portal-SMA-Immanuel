import os
import glob
import openpyxl
import sqlite3
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

base_dir = r"d:\Project\Portal SKI\Daftar Nilai"
class_folders = sorted(os.listdir(base_dir))

db_path = r"d:\Project\Portal SKI\backend\database\database.sqlite"
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

# Ensure MTKL exists in SQLite
cur.execute("SELECT id FROM subjects WHERE code = 'MTKL'")
row = cur.fetchone()
if not row:
    cur.execute("INSERT INTO subjects (id, code, name, default_kktp, created_at, updated_at) VALUES (17, 'MTKL', 'Matematika Tingkat Lanjut', 75, datetime('now'), datetime('now'))")
    conn.commit()
    print("Added MTKL (ID 17) to SQLite subjects.")

cur.execute("SELECT id, name, email FROM users")
users = [dict(r) for r in cur.fetchall()]

def find_teacher_id(name_str):
    if not name_str or '[DIISI' in name_str.upper():
        return None
    # clean titles
    clean = re.sub(r'(S\.Pd|M\.Sc|M\.Pd|Gr|S\.Si|S\.E|S\.Kom|\.|\,)', ' ', name_str, flags=re.IGNORECASE).strip().lower()
    clean_words = [w for w in clean.split() if len(w) > 2]
    
    # 1. Exact match
    for u in users:
        u_clean = u['name'].strip().lower()
        if clean in u_clean or u_clean in clean:
            return u['id'], u['name']
            
    # 2. Word match
    for u in users:
        u_clean = u['name'].strip().lower()
        for w in clean_words:
            if w in u_clean:
                return u['id'], u['name']
                
    return None

teachers_found = {}
missing_teachers = set()

for c_folder in class_folders:
    c_path = os.path.join(base_dir, c_folder)
    if not os.path.isdir(c_path):
        continue
    for f in sorted(glob.glob(os.path.join(c_path, "*.xlsx"))):
        fn = os.path.basename(f)
        try:
            wb = openpyxl.load_workbook(f, data_only=True, read_only=True)
            if 'UTAMA' in wb.sheetnames:
                ws = wb['UTAMA']
                t_name = ws.cell(6, 3).value or ws.cell(6, 4).value or ''
                t_name = str(t_name).strip()
                match = find_teacher_id(t_name)
                if match:
                    teachers_found[t_name] = match
                else:
                    missing_teachers.add((c_folder, fn, t_name))
            wb.close()
        except Exception as e:
            print(f"Error reading {fn}: {e}")

print(f"\nTeachers successfully matched ({len(teachers_found)}):")
for raw, (u_id, u_name) in sorted(teachers_found.items()):
    print(f"  '{raw}' -> User ID {u_id} ({u_name})")

print(f"\nUnmatched or placeholder teachers ({len(missing_teachers)}):")
for c_folder, fn, raw in sorted(missing_teachers):
    print(f"  [{c_folder}] {fn}: '{raw}'")
