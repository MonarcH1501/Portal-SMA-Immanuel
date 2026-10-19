import os
import glob
import openpyxl

base_dir = r"d:\Project\Portal SKI\Daftar Nilai"
class_folders = sorted(os.listdir(base_dir))

print(f"Found {len(class_folders)} class folders in {base_dir}:")

file_patterns = {}
subject_filenames = set()

for c_folder in class_folders:
    c_path = os.path.join(base_dir, c_folder)
    if not os.path.isdir(c_path):
        continue
    xlsx_files = sorted(glob.glob(os.path.join(c_path, "*.xlsx")))
    print(f"\n--- Class: {c_folder} ({len(xlsx_files)} files) ---")
    file_list = []
    for f in xlsx_files:
        fn = os.path.basename(f)
        file_list.append(fn)
        subject_filenames.add(fn)
    print("Files:", ", ".join(file_list))

print("\n--- All Unique Filenames Across All Classes ---")
for s in sorted(subject_filenames):
    print(f"  {s}")
