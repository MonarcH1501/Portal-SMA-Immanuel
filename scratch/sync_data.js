const fs = require('fs');
const path = require('path');

const csvPath = 'D:/Project/Portal SKI/Daftar Nama Guru.csv';
const jsonPath = 'D:/Project/Portal SKI/backend/database/seeders/extracted_seed.json';

// Read existing JSON
const existingData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

// Read CSV
let csvRaw = fs.readFileSync(csvPath, 'utf8');
if (csvRaw.charCodeAt(0) === 0xFEFF) {
  csvRaw = csvRaw.slice(1);
}

const lines = csvRaw.split(/\r?\n/).filter(l => l.trim().length > 0);
const headers = lines[0].split(',');
console.log('CSV Headers:', headers);

const teachers = [];
const seenEmails = new Set();

for (let i = 1; i < lines.length; i++) {
  const parts = lines[i].split(',');
  const name = parts[0]?.trim();
  let email = parts[2]?.trim().toLowerCase();
  const title = parts[9]?.trim() || 'Guru';
  const dept = parts[10]?.trim() || 'SMA';

  if (!name || !email) continue;
  if (seenEmails.has(email)) continue;
  seenEmails.add(email);

  const nipIndex = (teachers.length + 1).toString().padStart(3, '0');
  teachers.push({
    name,
    email,
    nip: `G-${nipIndex}`,
    title,
    dept,
  });
}

console.log(`Parsed ${teachers.length} teachers from CSV.`);

existingData.teachers = teachers;

fs.writeFileSync(jsonPath, JSON.stringify(existingData, null, 2), 'utf8');
console.log('Successfully updated extracted_seed.json with teachers data!');
