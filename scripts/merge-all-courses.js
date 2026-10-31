const fs = require('fs');
const path = require('path');

const files = [
  'base_courses.json',
  'poly_courses.json',
  'iti_courses.json',
  'other10th_courses.json',
  'science12th_courses.json',
  'commerce12th_courses.json',
  'arts12th_courses.json',
  'open12th_courses.json'
];

let allCourses = [];
const idSet = new Set();

for (const file of files) {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    console.error(`File missing: ${filePath}`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log(`Loaded ${file}: ${data.length} courses`);
  for (const course of data) {
    if (idSet.has(course.id)) {
      console.warn(`Duplicate ID detected: ${course.id} in ${file}! Overwriting/Skipping.`);
    } else {
      idSet.add(course.id);
      allCourses.push(course);
    }
  }
}

console.log(`\nTotal unique courses merged: ${allCourses.length}`);

// Target path: data/courses.json
const targetPath = path.resolve(__dirname, '../data/courses.json');
fs.writeFileSync(targetPath, JSON.stringify(allCourses, null, 2), 'utf8');
console.log(`Successfully written to ${targetPath}`);
