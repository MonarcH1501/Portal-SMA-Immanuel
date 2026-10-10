import os

sql_path = os.path.join('siska', 'database terbaru.sql')
with open(sql_path, 'r', encoding='utf-8', errors='ignore') as f:
    sql = f.read()

target = "INSERT INTO `tb_pelanggaran_buku_merah`"
idx = sql.find(target)
if idx != -1:
    end_idx = sql.find(';', idx)
    data = sql[idx:end_idx]
    lines = [l.strip() for l in data.split('\n') if l.strip().startswith('(')]
    print(f"Total pelanggaran master: {len(lines)}")
    categories = set()
    for l in lines:
        parts = l.lstrip('(').rstrip('),').split("', '")
        if len(parts) >= 3:
            categories.add(parts[1])
    print("Categories:", sorted(list(categories)))
    print("\nSample items:")
    for l in lines:
        print(" ", l)
