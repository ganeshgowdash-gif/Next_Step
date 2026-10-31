const fs = require('fs');
const path = require('path');

const coursesPath = path.resolve(__dirname, '../data/courses.json');
const courses = JSON.parse(fs.readFileSync(coursesPath, 'utf8'));

// Updates to allowedStreams based on official university & council regulations:
const streamUpdates = {
  'law-ba-llb': ['arts', 'commerce', 'science'],
  'ba-journalism-media': ['arts', 'commerce', 'science'],
  'bba-business-administration': ['commerce', 'science', 'arts'],
  'ca-chartered-accountant': ['commerce', 'science', 'arts'],
  'cs-company-secretary': ['commerce', 'science', 'arts'],
  'cma-cost-accountant': ['commerce', 'science', 'arts'],
  'bca-commerce-eligible': ['commerce', 'science'],
  'bfsi-banking-finance': ['commerce', 'science', 'arts'],
  'bvoc-retail-ecommerce': ['commerce', 'science', 'arts'],
  'bcom-regular': ['commerce', 'science'],
  'bcom-honours-cma': ['commerce', 'science'],
  'ba-liberal-arts': ['arts', 'commerce', 'science'],
  'bfa-fine-arts': ['arts', 'commerce', 'science'],
  'bsw-social-work': ['arts', 'commerce', 'science'],
  'bed-integrated-itep': ['arts', 'science', 'commerce'],
  'civil-services-foundation': ['arts', 'commerce', 'science'],
  'ba-languages-linguistics': ['arts', 'commerce', 'science']
};

for (const c of courses) {
  if (streamUpdates[c.id]) {
    c.allowedStreams = streamUpdates[c.id];
  }
}

fs.writeFileSync(coursesPath, JSON.stringify(courses, null, 2), 'utf8');
console.log('Successfully updated allowedStreams in data/courses.json');
