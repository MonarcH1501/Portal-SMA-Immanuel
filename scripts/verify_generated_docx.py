import os
import docx

def safe_str(val):
    return str(val).encode('ascii', errors='replace').decode('ascii')

file_path = 'docs/Proposal_TA_Steven_Edmund_Pratama_23110021.docx'
size = os.path.getsize(file_path)
print(f"File size: {size / 1024:.2f} KB")

doc = docx.Document(file_path)
print(f"Total paragraphs: {len(doc.paragraphs)}")
print(f"Total tables: {len(doc.tables)}")

# Check logo in cover
logo_found = False
for i, p in enumerate(doc.paragraphs[:15]):
    for r in p.runs:
        if 'graphic' in r._element.xml:
            print(f"[OK] Logo image found in Paragraph {i}")
            logo_found = True
if not logo_found:
    print("WARNING: Logo image not found!")

# Check cover text
print("\n--- COVER TEXT PREVIEW ---")
for i in [0, 1, 2, 4, 5, 7, 11, 12, 14, 15, 16, 17]:
    if i < len(doc.paragraphs):
        print(f"P{i:02d}: {safe_str(doc.paragraphs[i].text)}")

# Check tables summary
print("\n--- TABLES SUMMARY ---")
for i, tbl in enumerate(doc.tables):
    rows_cnt = len(tbl.rows)
    cols_cnt = len(tbl.columns)
    first_cell = safe_str(tbl.rows[0].cells[0].text.replace('\n', ' ')[:30])
    last_cell = safe_str(tbl.rows[-1].cells[-1].text.replace('\n', ' ')[:30])
    print(f"Table {i:02d}: {rows_cnt} rows x {cols_cnt} cols | First: {repr(first_cell)} | Last: {repr(last_cell)}")

# Check Headings in body
print("\n--- MAIN HEADINGS PREVIEW ---")
for i, p in enumerate(doc.paragraphs):
    if p.style.name in ['Heading 1', 'HD-BAB1', 'HD-BAB2', 'HD-BAB3', 'Heading 2', 'Caption']:
        print(f"[{p.style.name}] {safe_str(p.text.strip().replace(chr(10), ' '))}")

# Check total word count
total_words = sum(len(p.text.split()) for p in doc.paragraphs)
for tbl in doc.tables:
    for row in tbl.rows:
        for cell in row.cells:
            total_words += sum(len(p.text.split()) for p in cell.paragraphs)
print(f"\nTotal estimated word count: {total_words} words")
