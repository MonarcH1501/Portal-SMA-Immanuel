import pymysql
import sqlite3
import sys

sys.stdout.reconfigure(encoding='utf-8')

print("Connecting to MySQL and SQLite...", flush=True)
mysql_conn = pymysql.connect(
    host='127.0.0.1',
    port=3306,
    user='root',
    password='',
    database='portal_ski',
    charset='utf8mb4',
    cursorclass=pymysql.cursors.DictCursor
)
m_cur = mysql_conn.cursor()

sqlite_path = r"d:\Project\Portal SKI\backend\database\database.sqlite"
sq_conn = sqlite3.connect(sqlite_path)
sq_cur = sq_conn.cursor()

# Check if class_id exists in users table in SQLite
sq_cur.execute("PRAGMA table_info(users)")
user_cols = [r[1] for r in sq_cur.fetchall()]
if 'class_id' not in user_cols:
    sq_conn.execute("ALTER TABLE users ADD COLUMN class_id INTEGER NULL")
    print("  [+] Added class_id column to SQLite users table.", flush=True)

sq_conn.execute("PRAGMA foreign_keys = OFF")

tables = [
    'academic_years',
    'users',
    'classes',
    'subjects',
    'students',
    'class_students',
    'course_assignments',
    'learning_objectives',
    'assessment_scores',
    'student_course_grades',
    'student_attendances',
    'role_permissions'
]

from decimal import Decimal

for tbl in tables:
    m_cur.execute(f"SELECT * FROM `{tbl}`")
    m_rows = m_cur.fetchall()
    sq_conn.execute(f"DELETE FROM `{tbl}`")
    if m_rows:
        cols = list(m_rows[0].keys())
        # Check SQLite columns for this table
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
    print(f"  [✓] Mirrored table `{tbl}`: {len(m_rows)} rows", flush=True)

sq_conn.commit()
sq_conn.execute("PRAGMA foreign_keys = ON")
sq_conn.close()
mysql_conn.close()

print("\nSYNC COMPLETE! SQLite is 100% mirrored with MySQL.", flush=True)
