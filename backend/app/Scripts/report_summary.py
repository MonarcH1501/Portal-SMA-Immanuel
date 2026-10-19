import pymysql
import sys

sys.stdout.reconfigure(encoding='utf-8')

conn = pymysql.connect(
    host='127.0.0.1',
    port=3306,
    user='root',
    password='',
    database='portal_ski',
    charset='utf8mb4',
    cursorclass=pymysql.cursors.DictCursor
)
cur = conn.cursor()

print("=" * 88)
print(f"{'KELAS':<10} | {'MAPEL':<7} | {'SISWA':<7} | {'TP COUNT':<10} | {'NILAI TP':<10} | {'NILAI AKHIR':<12}")
print("=" * 88)

cur.execute("SELECT id, name FROM classes WHERE academic_year_id = 1 ORDER BY id")
classes = cur.fetchall()

tot_mapel = 0
tot_siswa = 0
tot_tp = 0
tot_tpsc = 0
tot_fg = 0

for c in classes:
    cid = c['id']
    cname = c['name']
    
    cur.execute("SELECT count(*) as cnt FROM course_assignments WHERE class_id = %s AND academic_year_id = 1", (cid,))
    n_mapel = cur.fetchone()['cnt']
    
    cur.execute("SELECT count(*) as cnt FROM class_students WHERE class_id = %s", (cid,))
    n_siswa = cur.fetchone()['cnt']
    
    cur.execute("""
        SELECT count(*) as cnt FROM learning_objectives 
        WHERE course_assignment_id IN (SELECT id FROM course_assignments WHERE class_id = %s AND academic_year_id = 1)
    """, (cid,))
    n_tp = cur.fetchone()['cnt']
    
    cur.execute("""
        SELECT count(*) as cnt FROM assessment_scores 
        WHERE course_assignment_id IN (SELECT id FROM course_assignments WHERE class_id = %s AND academic_year_id = 1)
    """, (cid,))
    n_tpsc = cur.fetchone()['cnt']
    
    cur.execute("""
        SELECT count(*) as cnt FROM student_course_grades 
        WHERE course_assignment_id IN (SELECT id FROM course_assignments WHERE class_id = %s AND academic_year_id = 1)
    """, (cid,))
    n_fg = cur.fetchone()['cnt']
    
    print(f"{cname:<10} | {n_mapel:<7} | {n_siswa:<7} | {n_tp:<10} | {n_tpsc:<10} | {n_fg:<12}")
    
    tot_mapel += n_mapel
    tot_siswa += n_siswa
    tot_tp += n_tp
    tot_tpsc += n_tpsc
    tot_fg += n_fg

print("=" * 88)
print(f"{'TOTAL':<10} | {tot_mapel:<7} | {tot_siswa:<7} | {tot_tp:<10} | {tot_tpsc:<10} | {tot_fg:<12}")
print("=" * 88)

conn.close()
