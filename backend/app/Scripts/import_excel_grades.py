import os
import glob
import openpyxl
import pymysql
import sqlite3
import json
import re
import sys
import argparse
from datetime import datetime

sys.stdout.reconfigure(encoding='utf-8')

SUBJECT_FILENAME_MAP = {
    'PAK': 'PAK',
    'PAI': 'PAK',
    'AGAMA': 'PAK',
    'PKN': 'PKN',
    'PANCASILA': 'PKN',
    'PPKN': 'PKN',
    'BIND': 'BIND',
    'B.IND': 'BIND',
    'B. INDONESIA': 'BIND',
    'BAHASA INDONESIA': 'BIND',
    'MTK': 'MAT',
    'MAT': 'MAT',
    'MATEMATIKA': 'MAT',
    'PKWU': 'SBK',
    'SBK': 'SBK',
    'SENI BUDAYA': 'SBK',
    'SENI': 'SBK',
    'PENJASORKES': 'PJOK',
    'PJOK': 'PJOK',
    'PENJAS': 'PJOK',
    'TIK': 'INF',
    'INF': 'INF',
    'INFORMATIKA': 'INF',
    'FISIKA': 'FIS',
    'FIS': 'FIS',
    'KIMIA': 'KIM',
    'KIM': 'KIM',
    'BIOLOGI': 'BIO',
    'BIO': 'BIO',
    'SEJARAH': 'SEJ',
    'SEJ': 'SEJ',
    'SEJARAH INDONESIA': 'SEJ',
    'GEOGRAFI': 'GEO',
    'GEO': 'GEO',
    'SOSIOLOGI': 'SOS',
    'SOS': 'SOS',
    'EKONOMI': 'EKO',
    'EKO': 'EKO',
    'BING': 'BING',
    'B.ING': 'BING',
    'B. INGGRIS': 'BING',
    'BAHASA INGGRIS': 'BING',
    'MANDARIN': 'BMAND',
    'B. MANDARIN': 'BMAND',
    'BAHASA MANDARIN': 'BMAND',
    'BMAND': 'BMAND',
    'MATEMATIKA TK LANJUT': 'MTKL',
    'MATEMATIKA TINGKAT LANJUT': 'MTKL',
    'MTKL': 'MTKL',
    'MTK LANJUT': 'MTKL',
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

def normalize_name(s):
    if not s:
        return ""
    clean = re.sub(r'[\.\,\']', ' ', str(s)).lower()
    return " ".join(clean.split())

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

def detect_subject_code(filename, raw_subject=None):
    if raw_subject:
        cleaned_raw = re.sub(r'[\.\,\-_]', ' ', str(raw_subject)).strip().upper()
        if cleaned_raw in SUBJECT_FILENAME_MAP:
            return raw_subject, SUBJECT_FILENAME_MAP[cleaned_raw]
        for k, v in SUBJECT_FILENAME_MAP.items():
            if k == cleaned_raw or k in cleaned_raw:
                return raw_subject, v

    fn_base = os.path.basename(filename)
    clean = re.sub(r'^\d+\.\s*', '', fn_base)
    clean = re.sub(r'\s*2627.*\.xlsx$', '', clean, flags=re.IGNORECASE).strip()
    sub_code = SUBJECT_FILENAME_MAP.get(clean.upper())
    if sub_code:
        return clean, sub_code

    for k, v in SUBJECT_FILENAME_MAP.items():
        if re.search(r'\b' + re.escape(k) + r'\b', clean, re.IGNORECASE):
            return clean, v

    return clean, None

def detect_class_name(filename, raw_class=None, available_classes=None):
    if raw_class:
        c_str = str(raw_class).strip().upper()
        c_str = re.sub(r'^KELAS\s*', '', c_str)
        if available_classes and c_str in available_classes:
            return c_str
        # Check partial match
        if available_classes:
            for ac in available_classes:
                if ac.upper() == c_str:
                    return ac

    # Match in filename or folder path (e.g. "X E", "XI G", "XII-E", "XII E 2627")
    search_text = filename.replace('\\', '/')
    pattern = r'\b(X|XI|XII)[\s\-_]*([E-J])\b'
    m = re.findall(pattern, search_text, re.IGNORECASE)
    if m:
        level, sub = m[-1]
        c_name = f"{level.upper()} {sub.upper()}"
        if available_classes and c_name in available_classes:
            return c_name

    return None

def process_file(file_path, mysql_conn, sqlite_conn, target_assignment_id=None):
    m_cur = mysql_conn.cursor()
    now_str = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

    # Load cache
    m_cur.execute("SELECT id, code, name, default_kktp FROM subjects")
    subjects_by_code = {r['code']: r for r in m_cur.fetchall()}
    subjects_by_id = {r['id']: r for r in subjects_by_code.values()}

    m_cur.execute("SELECT id, name, level FROM classes WHERE academic_year_id = 1")
    classes_by_name = {r['name']: r for r in m_cur.fetchall()}
    classes_by_id = {r['id']: r for r in classes_by_name.values()}

    m_cur.execute("SELECT id, name, email FROM users")
    all_users = m_cur.fetchall()

    m_cur.execute("SELECT id, nis, full_name FROM students")
    all_students = m_cur.fetchall()
    global_students_by_nis = {s['nis']: s['id'] for s in all_students}
    global_students_by_name = {normalize_name(s['full_name']): s['id'] for s in all_students}

    fn_display = re.sub(r'^[0-9a-fA-F]{13}_', '', os.path.basename(file_path))

    # Open workbook
    if not os.path.exists(file_path):
        return {"status": "error", "file": fn_display, "message": f"File tidak ditemukan: {file_path}"}

    try:
        wb = openpyxl.load_workbook(file_path, data_only=True, read_only=True)
        sheets_data = {}
        for s in wb.sheetnames:
            try:
                sheets_data[s] = list(wb[s].iter_rows(values_only=True))
            except:
                sheets_data[s] = []
        wb.close()
    except Exception as e:
        return {"status": "error", "file": fn_display, "message": f"Gagal membaca Excel: {str(e)}"}

    # Extract UTAMA
    raw_class = None
    raw_subject = None
    teacher_raw = ''
    kktp_val = None

    if 'UTAMA' in sheets_data:
        r_u = sheets_data['UTAMA']
        if len(r_u) > 1 and len(r_u[1]) > 2:
            raw_class = str(r_u[1][2] or '').strip()
        if len(r_u) > 4 and len(r_u[4]) > 2:
            raw_subject = str(r_u[4][2] or '').strip()
        if len(r_u) > 5 and len(r_u[5]) > 2:
            teacher_raw = str(r_u[5][2] or '').strip()
        if len(r_u) > 12 and len(r_u[12]) > 2:
            kkm_c = clean_num(r_u[12][2])
            if kkm_c and 50 <= kkm_c <= 100:
                kktp_val = kkm_c

    # Resolve class & subject
    class_id = None
    sub_id = None
    sub_code = None
    ca_id = target_assignment_id

    if target_assignment_id:
        m_cur.execute("SELECT * FROM course_assignments WHERE id = %s", (target_assignment_id,))
        ca_row = m_cur.fetchone()
        if ca_row:
            class_id = ca_row['class_id']
            sub_id = ca_row['subject_id']
            sub_info = subjects_by_id.get(sub_id)
            sub_code = sub_info['code'] if sub_info else None
            if not kktp_val:
                kktp_val = int(ca_row['kktp']) if ca_row['kktp'] else 70

    if not class_id:
        c_name = detect_class_name(file_path, raw_class, set(classes_by_name.keys()))
        if not c_name or c_name not in classes_by_name:
            return {
                "status": "error",
                "file": fn_display,
                "message": f"Kelas tidak terdeteksi dari file (info di sheet UTAMA: '{raw_class}'). Pastikan kelas sesuai (contoh: 'XI G', 'X E')."
            }
        class_id = classes_by_name[c_name]['id']

    if not sub_code:
        _, sub_code = detect_subject_code(file_path, raw_subject)
        if not sub_code or sub_code not in subjects_by_code:
            return {
                "status": "error",
                "file": fn_display,
                "message": f"Mata pelajaran tidak terdeteksi dari file (info di sheet UTAMA: '{raw_subject}')."
            }
        sub_info = subjects_by_code[sub_code]
        sub_id = sub_info['id']
        if not kktp_val:
            kktp_val = sub_info['default_kktp'] or 70

    sub_info = subjects_by_code[sub_code]
    class_info = classes_by_id[class_id]
    c_name = class_info['name']
    sub_name = sub_info['name']

    if not kktp_val:
        kktp_val = sub_info['default_kktp'] or 70

    # Resolve Teacher
    def find_teacher():
        clean_raw = str(teacher_raw or '').strip()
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

    teacher_id = find_teacher()

    # Load enrolled students for this class
    m_cur.execute("""
        SELECT cs.student_id, s.nis, s.full_name
        FROM class_students cs
        JOIN students s ON cs.student_id = s.id
        WHERE cs.class_id = %s
    """, (class_id,))
    enrolled_by_nis = {}
    enrolled_by_name = {}
    for r in m_cur.fetchall():
        enrolled_by_nis[r['nis']] = r['student_id']
        enrolled_by_name[normalize_name(r['full_name'])] = r['student_id']

    # Upsert course_assignment
    if not ca_id:
        m_cur.execute("""
            INSERT INTO course_assignments 
            (academic_year_id, class_id, subject_id, teacher_id, kktp, weight_uh, weight_assignment, weight_tp_daily, weight_block, is_locked, created_at, updated_at)
            VALUES (1, %s, %s, %s, %s, 0.70, 0.30, 0.80, 0.20, 0, %s, %s)
            ON DUPLICATE KEY UPDATE 
                teacher_id = VALUES(teacher_id),
                kktp = VALUES(kktp),
                is_locked = 0,
                updated_at = VALUES(updated_at)
        """, (class_id, sub_id, teacher_id, kktp_val, now_str, now_str))

        m_cur.execute("SELECT id FROM course_assignments WHERE academic_year_id = 1 AND class_id = %s AND subject_id = %s", (class_id, sub_id))
        ca_id = m_cur.fetchone()['id']
    else:
        m_cur.execute("UPDATE course_assignments SET kktp = %s, updated_at = %s WHERE id = %s", (kktp_val, now_str, ca_id))

    def match_student_id(nis_val, name_val):
        s_nis = str(nis_val or '').strip()
        s_name = str(name_val or '').strip()
        norm_name = normalize_name(s_name)

        if s_nis and s_nis != '0' and s_nis != '-' and s_nis in enrolled_by_nis:
            return enrolled_by_nis[s_nis]
        if norm_name and norm_name in enrolled_by_name:
            return enrolled_by_name[norm_name]
        if s_nis and s_nis != '0' and s_nis != '-' and s_nis in global_students_by_nis:
            st_id = global_students_by_nis[s_nis]
            m_cur.execute("INSERT IGNORE INTO class_students (class_id, student_id, roll_number, created_at, updated_at) VALUES (%s, %s, 1, %s, %s)",
                          (class_id, st_id, now_str, now_str))
            enrolled_by_nis[s_nis] = st_id
            return st_id
        if norm_name and norm_name in global_students_by_name:
            st_id = global_students_by_name[norm_name]
            m_cur.execute("INSERT IGNORE INTO class_students (class_id, student_id, roll_number, created_at, updated_at) VALUES (%s, %s, 1, %s, %s)",
                          (class_id, st_id, now_str, now_str))
            enrolled_by_name[norm_name] = st_id
            return st_id
        return None

    # Parse Blok scores
    blok_scores = {}
    if 'Blok' in sheets_data:
        r_b = sheets_data['Blok']
        for row in r_b[7:55]:
            if len(row) < 5:
                continue
            st_id = match_student_id(row[1], row[3] if len(row) > 3 else None)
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

    # Parse Teori scores
    teori_tp_scores = {}
    teori_final_scores = {}
    if 'Teori' in sheets_data:
        r_t = sheets_data['Teori']
        for row in r_t[7:55]:
            if len(row) < 5:
                continue
            st_id = match_student_id(row[1], row[3] if len(row) > 3 else None)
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

    # TP Sheets (Teori-TP01 .. Teori-TP10)
    tp_sheets = [s for s in sheets_data.keys() if s.startswith('Teori-TP')]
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
                short_name = VALUES(short_name),
                description = VALUES(description),
                updated_at = VALUES(updated_at)
        """, lo_batch)

    # Get all active LOs for this assignment
    m_cur.execute("SELECT id, order_number FROM learning_objectives WHERE course_assignment_id = %s ORDER BY order_number", (ca_id,))
    lo_rows = m_cur.fetchall()
    lo_map = {r['order_number']: r['id'] for r in lo_rows}

    # Collect detailed TP UH scores if Teori-TP sheet exists
    student_tp_scores_map = {}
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
            st_id = match_student_id(row[1], row[3] if len(row) > 3 else None)
            if not st_id:
                continue
            if st_id not in student_tp_scores_map:
                student_tp_scores_map[st_id] = {}

            # UH A, B, C & Remedial
            uh_a_orig = clean_num(row[4]) if len(row) > 4 else None
            uh_a_rem1 = clean_num(row[5]) if len(row) > 5 else None
            uh_a_rem2 = clean_num(row[6]) if len(row) > 6 else None

            uh_b_orig = clean_num(row[7]) if len(row) > 7 else None
            uh_b_rem1 = clean_num(row[8]) if len(row) > 8 else None
            uh_b_rem2 = clean_num(row[9]) if len(row) > 9 else None

            uh_c_orig = clean_num(row[10]) if len(row) > 10 else None
            uh_c_rem1 = clean_num(row[11]) if len(row) > 11 else None
            uh_c_rem2 = clean_num(row[12]) if len(row) > 12 else None

            avg_uh = clean_num(row[13]) if len(row) > 13 else None

            # Tugas 1 s/d 10 (col 14 to 23)
            tugas_list = []
            for col_idx in range(14, 24):
                val_t = clean_num(row[col_idx]) if len(row) > col_idx else None
                tugas_list.append(val_t)

            # Trim trailing Nones so we don't save trailing empty cells
            while tugas_list and tugas_list[-1] is None:
                tugas_list.pop()

            avg_tgs = clean_num(row[24]) if len(row) > 24 else None
            tp_daily = clean_num(row[25]) if len(row) > 25 else None

            # Fallbacks if formula values weren't cached in Excel
            if avg_uh is None and uh_a_orig is not None:
                uh_vals = [v for v in [uh_a_orig, uh_b_orig, uh_c_orig] if v is not None]
                if uh_vals:
                    avg_uh = round(sum(uh_vals) / len(uh_vals), 1)

            if avg_tgs is None and tugas_list:
                valid_t = [v for v in tugas_list if v is not None]
                if valid_t:
                    avg_tgs = round(sum(valid_t) / len(valid_t), 1)

            if tp_daily is None and avg_uh is not None and avg_tgs is not None:
                tp_daily = round((avg_uh * 0.70) + (avg_tgs * 0.30), 1)

            student_tp_scores_map[st_id][lo_id] = {
                'uh_a': {'orig': uh_a_orig, 'rem1': uh_a_rem1, 'rem2': uh_a_rem2},
                'uh_b': {'orig': uh_b_orig, 'rem1': uh_b_rem1, 'rem2': uh_b_rem2},
                'uh_c': {'orig': uh_c_orig, 'rem1': uh_c_rem1, 'rem2': uh_c_rem2},
                'tugas_list': tugas_list,
                'avg_uh': avg_uh,
                'avg_tgs': avg_tgs,
                'tp_daily': tp_daily,
            }

    # Insert assessment scores
    score_batch = []
    all_st_ids = set(teori_tp_scores.keys()) | set(blok_scores.keys()) | set(student_tp_scores_map.keys())

    for st_id in all_st_ids:
        for tp_num, lo_id in lo_map.items():
            dtl = student_tp_scores_map.get(st_id, {}).get(lo_id, {})
            b_sc = blok_scores.get(st_id, {}).get(tp_num)

            tp_daily = dtl.get('tp_daily')
            if tp_daily is None:
                tp_daily = teori_tp_scores.get(st_id, {}).get(tp_num)

            tp_final = teori_tp_scores.get(st_id, {}).get(tp_num)
            if tp_final is None:
                if tp_daily is not None and b_sc is not None:
                    tp_final = round((float(tp_daily) * 0.8 + float(b_sc) * 0.2), 0)
                elif tp_daily is not None:
                    tp_final = round(float(tp_daily), 0)
                elif b_sc is not None:
                    tp_final = round(float(b_sc), 0)

            if tp_daily is None and tp_final is None and b_sc is None and not dtl:
                continue

            uh_json = json.dumps({
                'A': dtl.get('uh_a', {'orig': None, 'rem1': None, 'rem2': None}),
                'B': dtl.get('uh_b', {'orig': None, 'rem1': None, 'rem2': None}),
                'C': dtl.get('uh_c', {'orig': None, 'rem1': None, 'rem2': None})
            })
            tgs_json = json.dumps(dtl.get('tugas_list', []))
            pred = get_predicate(tp_final or tp_daily, kktp_val)

            score_batch.append((
                ca_id, lo_id, st_id, uh_json, tgs_json,
                dtl.get('avg_uh'), dtl.get('avg_tgs'),
                tp_daily, b_sc, tp_final, pred,
                now_str, now_str
            ))

    if score_batch:
        m_cur.executemany("""
            INSERT INTO assessment_scores 
            (course_assignment_id, learning_objective_id, student_id, uh_scores, assignment_scores, 
             avg_uh, avg_assignment, tp_daily_score, block_score, tp_final_score, predicate, created_at, updated_at)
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
        """, score_batch)

    # Insert final grades
    grade_batch = []
    for st_id, fin in teori_final_scores.items():
        f_sc = fin['final_score']
        nar = fin['narrative']
        pred = get_predicate(f_sc, kktp_val)

        # find highest and lowest tp
        highest_tp_id = None
        lowest_tp_id = None
        st_tps = []
        for tp_num, lo_id in lo_map.items():
            sc = student_tp_scores_map.get(st_id, {}).get(lo_id, {}).get('tp_final')
            if sc is None:
                sc = teori_tp_scores.get(st_id, {}).get(tp_num)
            if sc is not None:
                st_tps.append((lo_id, sc))

        if st_tps:
            st_tps_sorted = sorted(st_tps, key=lambda x: x[1])
            lowest_tp_id = st_tps_sorted[0][0]
            highest_tp_id = st_tps_sorted[-1][0]

        grade_batch.append((
            ca_id, st_id, f_sc, pred, highest_tp_id, lowest_tp_id, nar, now_str, now_str
        ))

    if grade_batch:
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
        """, grade_batch)

    mysql_conn.commit()

    fn_display = re.sub(r'^[0-9a-fA-F]{13}_', '', os.path.basename(file_path))

    return {
        "status": "success",
        "file": fn_display,
        "class_name": c_name,
        "subject_name": sub_name,
        "subject_code": sub_code,
        "assignment_id": ca_id,
        "students_imported": len(all_st_ids),
        "tps_count": len(lo_map),
        "kktp": kktp_val,
        "message": f"Berhasil mengimpor {len(all_st_ids)} siswa dan {len(lo_map)} TP"
    }

def main():
    parser = argparse.ArgumentParser(description="Import Excel grades into Portal SKI")
    parser.add_argument("--files", nargs="*", help="List of file paths")
    parser.add_argument("--json", help="Path to JSON file containing list of files")
    parser.add_argument("--assignment_id", type=int, help="Optional target assignment ID")
    args = parser.parse_args()

    files = []
    if args.json and os.path.exists(args.json):
        with open(args.json, 'r', encoding='utf-8') as f:
            data = json.load(f)
            files = data.get('files', [])
    elif args.files:
        files = args.files

    if not files:
        print(json.dumps({"status": "error", "message": "Tidak ada file yang diberikan"}))
        return

    # MySQL connection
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

    results = []
    success_count = 0
    fail_count = 0

    for f in files:
        res = process_file(f, mysql_conn, None, args.assignment_id)
        if res.get('status') == 'success':
            success_count += 1
        else:
            fail_count += 1
        results.append(res)

    mysql_conn.close()

    # Run quick SQLite sync
    try:
        sync_script = os.path.join(os.path.dirname(__file__), 'sync_mysql_to_sqlite.py')
        if os.path.exists(sync_script):
            os.system(f'python "{sync_script}" >nul 2>&1')
    except:
        pass

    output = {
        "status": "success" if success_count > 0 else "error",
        "total_files": len(files),
        "successful_count": success_count,
        "failed_count": fail_count,
        "results": results
    }
    print(json.dumps(output, ensure_ascii=False))

if __name__ == '__main__':
    main()
