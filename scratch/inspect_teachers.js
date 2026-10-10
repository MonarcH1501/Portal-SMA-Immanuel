const fs = require('fs');

const content = fs.readFileSync('D:/Project/Portal SKI/Daftar Nama Guru.csv', 'utf8');
const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);
console.log('Headers:', lines[0]);

const emails = new Set();
const duplicates = [];
const teachers = [];

for (let i = 1; i < lines.length; i++) {
  const parts = lines[i].split(',');
  const name = parts[0]?.trim();
  let email = parts[2]?.trim().toLowerCase();
  const title = parts[9]?.trim();
  const dept = parts[10]?.trim();

  if (!email || !name) continue;

  if (emails.has(email)) {
    duplicates.push({ line: i + 1, name, email });
  }
  emails.add(email);
  teachers.push({ name, email, title, dept });
}

console.log('Total teachers:', teachers.length);
console.log('Duplicates:', duplicates);
console.log('First 5:', teachers.slice(0, 5));
console.log('Last 5:', teachers.slice(-5));
