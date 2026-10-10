import os
import re

sql_path = os.path.join('siska', 'database terbaru.sql')
with open(sql_path, 'r', encoding='utf-8', errors='ignore') as f:
    sql = f.read()

def show_sample(tbl):
    print(f"=== {tbl} ===")
    target = f"INSERT INTO `{tbl}`"
    idx = sql.find(target)
    if idx != -1:
        print(sql[idx:idx+1200])
    else:
        print("Not found")
    print()

for t in ['tb_pelanggaran_buku_merah', 'tb_sikap_kelas', 'tb_absen', 'tb_terlambat', 'tb_status_presensi', 'tb_prestasi', 'tb_ekskul']:
    show_sample(t)
