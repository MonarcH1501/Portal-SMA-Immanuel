import os
import glob
import openpyxl
import sys

sys.stdout.reconfigure(encoding='utf-8')

base_dir = r"d:\Project\Portal SKI\Daftar Nilai"
sample_files = [
    os.path.join(base_dir, "X E 2627", "01. PAK 2627.xlsx"),
    os.path.join(base_dir, "X F 2627", "04. MTK 2627.xlsx"),
    os.path.join(base_dir, "XI E 2627", "01. PAK 2627.xlsx"),
    os.path.join(base_dir, "XI E 2627", "11. MATEMATIKA TK LANJUT 2627.xlsx"),
    os.path.join(base_dir, "XII E 2627", "01. PAK 2627.xlsx"),
    os.path.join(base_dir, "XII I 2627", "12. GEOGRAFI 2627.xlsx"),
]

for fp in sample_files:
    if not os.path.exists(fp):
        print(f"File not found: {fp}")
        continue
    print(f"\n==========================================")
    print(f"Analyzing: {fp}")
    wb = openpyxl.load_workbook(fp, data_only=True)
    print(f"Sheet names: {wb.sheetnames}")
    
    if 'UTAMA' in wb.sheetnames:
        ws_u = wb['UTAMA']
        # Print some header cells
        for r in range(1, 15):
            row_vals = [f"Col{c}: {ws_u.cell(r, c).value}" for c in range(1, 6) if ws_u.cell(r, c).value is not None]
            if row_vals:
                print(f"  UTAMA R{r}: " + " | ".join(row_vals))
                
    # Check first TP sheet
    tp_sheets = [s for s in wb.sheetnames if 'TP' in s or s.startswith('Teori-')]
    print(f"  TP Sheets found: {tp_sheets}")
    
    # Check student rows in first available TP sheet or Teori
    target_sheet = tp_sheets[0] if tp_sheets else ('Teori' if 'Teori' in wb.sheetnames else None)
    if target_sheet:
        ws = wb[target_sheet]
        print(f"  Sample rows from sheet '{target_sheet}':")
        for r in range(7, 12):
            vals = [f"C{c}={repr(ws.cell(r, c).value)}" for c in range(1, 8)]
            print(f"    Row {r}: " + ", ".join(vals))
            
    # Check Teori sheet
    if 'Teori' in wb.sheetnames:
        ws_t = wb['Teori']
        print(f"  Sample rows from sheet 'Teori':")
        for r in range(7, 12):
            vals = [f"C{c}={repr(ws_t.cell(r, c).value)}" for c in range(1, 6)]
            vals.append(f"C15={repr(ws_t.cell(r, 15).value)}")
            vals.append(f"C18={repr(ws_t.cell(r, 18).value)[:30] if ws_t.cell(r, 18).value else 'None'}")
            print(f"    Row {r}: " + ", ".join(vals))
