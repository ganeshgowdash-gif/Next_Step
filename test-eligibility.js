/**
 * Next Step Karnataka - Eligibility Engine Automated Test Suite
 * Validates official eligibility criteria for NMC, AICTE, KEA, DTE, UGC, and KSLU.
 */

const fs = require('fs');
const path = require('path');

const courses = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'data/courses.json'), 'utf8'));

function getEligibleCourses(level, stream, subjects, customList) {
  const allCourses = customList || courses;

  const is10th = (level === 'after10' || level === 'after_10th' || level === '10th' || level === 'sslc');
  const is12th = (level === 'after12' || level === 'after_12th' || level === '12th' || level === 'pu');

  if (is10th) {
    return allCourses.filter(c => c.level === 'after_10th' || c.level === 'after10');
  }

  const normStream = (stream || 'science').toLowerCase().trim();

  let hasMaths = false;
  let hasBiology = false;
  let combination = '';

  if (Array.isArray(subjects)) {
    hasMaths = subjects.some(s => typeof s === 'string' && /math/i.test(s));
    hasBiology = subjects.some(s => typeof s === 'string' && /bio/i.test(s));
  } else if (subjects && typeof subjects === 'object') {
    combination = (subjects.combination || '').toUpperCase().trim();
    if (typeof subjects.hasMaths === 'boolean') {
      hasMaths = subjects.hasMaths;
    }
    if (typeof subjects.hasBiology === 'boolean') {
      hasBiology = subjects.hasBiology;
    }

    if (combination) {
      if (combination === 'PCMB') {
        if (typeof subjects.hasMaths !== 'boolean') hasMaths = true;
        if (typeof subjects.hasBiology !== 'boolean') hasBiology = true;
      } else if (['PCMC', 'PCME', 'PCMS'].includes(combination)) {
        if (typeof subjects.hasMaths !== 'boolean') hasMaths = true;
        if (typeof subjects.hasBiology !== 'boolean') hasBiology = false;
      } else if (combination === 'PCB') {
        if (typeof subjects.hasMaths !== 'boolean') hasMaths = false;
        if (typeof subjects.hasBiology !== 'boolean') hasBiology = true;
      }
    }
  }

  const after12Courses = allCourses.filter(c => c.level === 'after_12th' || c.level === 'after12');

  return after12Courses.filter(course => {
    const allowed = course.allowedStreams || ['science', 'commerce', 'arts'];

    if (normStream !== 'any') {
      if (!allowed.includes(normStream) && !allowed.includes('all')) {
        return false;
      }
    }

    if (course.requiresBiology && !hasBiology) {
      return false;
    }

    if (course.requiresMaths && !hasMaths) {
      return false;
    }

    if (normStream === 'commerce' || normStream === 'arts') {
      if ((course.requiresBiology || course.requiresMaths) && !allowed.includes(normStream)) {
        return false;
      }
    }

    return true;
  });
}

// ==========================================
// TEST SUITE EXECUTION
// ==========================================
let failures = 0;
let passed = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    console.log(`  PASS: ${testName}`);
    passed++;
  } else {
    console.error(`  FAIL: ${testName} - ${details}`);
    failures++;
  }
}

console.log('====================================================');
console.log('NEXT STEP KARNATAKA - ELIGIBILITY ENGINE TEST SUITE');
console.log('====================================================\n');

// 1. COMMERCE STUDENT
console.log('--- Test 1: Commerce Student ---');
const commCourses = getEligibleCourses('after12', 'commerce', { hasMaths: false, hasBiology: false, combination: 'CEBA' });
const commIds = commCourses.map(c => c.id);

assert(!commIds.includes('mbbs-medicine'), 'Commerce: no MBBS');
assert(!commIds.includes('bds-dental'), 'Commerce: no BDS');
assert(!commIds.includes('bams-ayurveda'), 'Commerce: no BAMS');
assert(!commIds.includes('bsc-nursing'), 'Commerce: no BSc Nursing');
assert(!commIds.includes('bsc-agriculture'), 'Commerce: no BSc Agriculture');
assert(!commIds.includes('be-btech-cse'), 'Commerce: no BE/BTech CSE');
assert(!commIds.includes('be-btech-mechanical'), 'Commerce: no BE/BTech Mechanical');
assert(!commIds.includes('b-pharm'), 'Commerce: no B.Pharm');

assert(commIds.includes('bcom-regular'), 'Commerce: B.Com Regular shown');
assert(commIds.includes('bba-business-administration'), 'Commerce: BBA shown');
assert(commIds.includes('ca-chartered-accountant'), 'Commerce: CA Foundation shown');
assert(commIds.includes('cs-company-secretary'), 'Commerce: CS CSEET shown');
assert(commIds.includes('cma-cost-accountant'), 'Commerce: CMA Foundation shown');
assert(commIds.includes('bca-commerce-eligible'), 'Commerce: BCA (Commerce eligible) shown');
assert(commIds.includes('bfsi-banking-finance'), 'Commerce: Banking & Finance shown');
assert(commIds.includes('bhm-hotel-management'), 'Commerce: Hotel Management shown');
assert(commIds.includes('law-ba-llb'), 'Commerce: Law (BA LLB) shown');
assert(commIds.includes('b-des-design'), 'Commerce: Design (B.Des) shown');
assert(commIds.includes('ba-journalism-media'), 'Commerce: Mass Communication/Journalism shown');
assert(commIds.includes('defence-nda-army'), 'Commerce: NDA Army Wing shown');
assert(commIds.includes('karnataka-police-constable'), 'Commerce: Karnataka Police Constable shown');

console.log(`  -> Total eligible courses for Commerce: ${commCourses.length}\n`);

// 2. ARTS STUDENT
console.log('--- Test 2: Arts Student ---');
const artsCourses = getEligibleCourses('after12', 'arts', { hasMaths: false, hasBiology: false, combination: 'HEPS' });
const artsIds = artsCourses.map(c => c.id);

assert(!artsIds.includes('mbbs-medicine'), 'Arts: no MBBS');
assert(!artsIds.includes('bds-dental'), 'Arts: no BDS');
assert(!artsIds.includes('bams-ayurveda'), 'Arts: no BAMS');
assert(!artsIds.includes('be-btech-cse'), 'Arts: no BE/BTech');
assert(!artsIds.includes('b-pharm'), 'Arts: no B.Pharm');
assert(!artsIds.includes('bsc-nursing'), 'Arts: no BSc Nursing');

assert(artsIds.includes('ba-liberal-arts'), 'Arts: BA Liberal Arts shown');
assert(artsIds.includes('law-ba-llb'), 'Arts: Law (BA LLB) shown');
assert(artsIds.includes('ba-journalism-media'), 'Arts: Journalism shown');
assert(artsIds.includes('bfa-fine-arts'), 'Arts: Fine Arts (BFA) shown');
assert(artsIds.includes('b-des-design'), 'Arts: Design (B.Des) shown');
assert(artsIds.includes('bhm-hotel-management'), 'Arts: Hotel Management shown');
assert(artsIds.includes('bed-integrated-itep'), 'Arts: Integrated B.Ed (ITEP) shown');
assert(artsIds.includes('civil-services-foundation'), 'Arts: Civil Services Preparation shown');
assert(artsIds.includes('ba-languages-linguistics'), 'Arts: Languages shown');
assert(artsIds.includes('karnataka-police-constable'), 'Arts: Police Constable shown');
assert(artsIds.includes('defence-nda-army'), 'Arts: NDA Army Wing shown');

console.log(`  -> Total eligible courses for Arts: ${artsCourses.length}\n`);

// 3. PCM STUDENT
console.log('--- Test 3: PCM Student (Science, Maths=true, Bio=false) ---');
const pcmCourses = getEligibleCourses('after12', 'science', { hasMaths: true, hasBiology: false, combination: 'PCMC' });
const pcmIds = pcmCourses.map(c => c.id);

assert(pcmIds.includes('be-btech-cse'), 'PCM: BE CSE shown');
assert(pcmIds.includes('be-btech-ece'), 'PCM: BE ECE shown');
assert(pcmIds.includes('be-btech-mechanical'), 'PCM: BE Mechanical shown');
assert(pcmIds.includes('be-btech-civil'), 'PCM: BE Civil shown');
assert(pcmIds.includes('b-arch-architecture'), 'PCM: B.Arch shown');
assert(pcmIds.includes('nda-airforce-navy'), 'PCM: NDA Air Force / Navy shown');
assert(pcmIds.includes('bsc-pure-science-iisc'), 'PCM: IISc BS Pure Science shown');
assert(pcmIds.includes('b-pharm'), 'PCM: B.Pharm shown (PCI allows PCM)');

assert(!pcmIds.includes('mbbs-medicine'), 'PCM: no MBBS');
assert(!pcmIds.includes('bds-dental'), 'PCM: no BDS');
assert(!pcmIds.includes('bams-ayurveda'), 'PCM: no BAMS');
assert(!pcmIds.includes('bhms-homeopathy'), 'PCM: no BHMS');
assert(!pcmIds.includes('bsc-nursing'), 'PCM: no BSc Nursing');
assert(!pcmIds.includes('bsc-agriculture'), 'PCM: no BSc Agriculture');
assert(!pcmIds.includes('bvsc-veterinary'), 'PCM: no BVSc Veterinary');

console.log(`  -> Total eligible courses for PCM: ${pcmCourses.length}\n`);

// 4. PCB STUDENT
console.log('--- Test 4: PCB Student (Science, Maths=false, Bio=true) ---');
const pcbCourses = getEligibleCourses('after12', 'science', { hasMaths: false, hasBiology: true, combination: 'PCB' });
const pcbIds = pcbCourses.map(c => c.id);

assert(pcbIds.includes('mbbs-medicine'), 'PCB: MBBS shown');
assert(pcbIds.includes('bds-dental'), 'PCB: BDS Dental shown');
assert(pcbIds.includes('bams-ayurveda'), 'PCB: BAMS Ayurveda shown');
assert(pcbIds.includes('bhms-homeopathy'), 'PCB: BHMS Homeopathy shown');
assert(pcbIds.includes('bsc-nursing'), 'PCB: BSc Nursing shown');
assert(pcbIds.includes('bsc-agriculture'), 'PCB: BSc Agriculture shown');
assert(pcbIds.includes('bvsc-veterinary'), 'PCB: BVSc Veterinary shown');
assert(pcbIds.includes('bsc-allied-health'), 'PCB: BSc Allied Health shown');
assert(pcbIds.includes('bpt-physiotherapy'), 'PCB: BPT Physiotherapy shown');
assert(pcbIds.includes('b-pharm'), 'PCB: B.Pharm shown');

assert(!pcbIds.includes('be-btech-cse'), 'PCB: no BE CSE');
assert(!pcbIds.includes('be-btech-ece'), 'PCB: no BE ECE');
assert(!pcbIds.includes('be-btech-mechanical'), 'PCB: no BE Mechanical');
assert(!pcbIds.includes('be-btech-civil'), 'PCB: no BE Civil');
assert(!pcbIds.includes('b-arch-architecture'), 'PCB: no B.Arch Architecture');
assert(!pcbIds.includes('nda-airforce-navy'), 'PCB: no NDA Airforce/Navy');
assert(!pcbIds.includes('bsc-pure-science-iisc'), 'PCB: no IISc BS');

console.log(`  -> Total eligible courses for PCB: ${pcbCourses.length}\n`);

// 5. PCMB STUDENT
console.log('--- Test 5: PCMB Student (Science, Maths=true, Bio=true) ---');
const pcmbCourses = getEligibleCourses('after12', 'science', { hasMaths: true, hasBiology: true, combination: 'PCMB' });
const pcmbIds = pcmbCourses.map(c => c.id);

assert(pcmbIds.includes('mbbs-medicine'), 'PCMB: MBBS shown');
assert(pcmbIds.includes('bds-dental'), 'PCMB: BDS shown');
assert(pcmbIds.includes('bsc-nursing'), 'PCMB: BSc Nursing shown');
assert(pcmbIds.includes('bsc-agriculture'), 'PCMB: BSc Agriculture shown');
assert(pcmbIds.includes('be-btech-cse'), 'PCMB: BE CSE shown');
assert(pcmbIds.includes('be-btech-ece'), 'PCMB: BE ECE shown');
assert(pcmbIds.includes('b-arch-architecture'), 'PCMB: B.Arch shown');
assert(pcmbIds.includes('nda-airforce-navy'), 'PCMB: NDA Air Force / Navy shown');
assert(pcmbIds.includes('b-pharm'), 'PCMB: B.Pharm shown');

console.log(`  -> Total eligible courses for PCMB: ${pcmbCourses.length}\n`);

// 6. AFTER 10TH STUDENT
console.log('--- Test 6: After 10th Student ---');
const tenthCourses = getEligibleCourses('after10', null, null);
const tenthIds = tenthCourses.map(c => c.id);

const polyBranches = [
  'diploma-civil', 'diploma-mechanical', 'diploma-eee', 'diploma-ece', 'diploma-cse',
  'diploma-ise', 'diploma-automobile', 'diploma-architecture', 'diploma-chemical',
  'diploma-mining', 'diploma-textile', 'diploma-printing', 'diploma-pharmacy',
  'diploma-hotel-management', 'diploma-commercial-practice', 'diploma-agriculture',
  'diploma-fashion-garment', 'diploma-interior-design', 'diploma-mechatronics',
  'diploma-cyber-physical'
];

const itiTrades = [
  'iti-electrician', 'iti-fitter', 'iti-welder', 'iti-copa',
  'iti-mechanic-motor-vehicle', 'iti-mechanic-diesel', 'iti-refrigeration-ac',
  'iti-plumber', 'iti-turner', 'iti-machinist', 'iti-draughtsman-civil',
  'iti-draughtsman-mechanical', 'iti-electronic-mechanic'
];

let allPolyPresent = true;
for (const b of polyBranches) {
  if (!tenthIds.includes(b)) {
    console.error(`Missing poly branch: ${b}`);
    allPolyPresent = false;
  }
}
assert(allPolyPresent, `After 10th: all ${polyBranches.length} polytechnic diploma branches appear`);

let allItiPresent = true;
for (const t of itiTrades) {
  if (!tenthIds.includes(t)) {
    console.error(`Missing ITI trade: ${t}`);
    allItiPresent = false;
  }
}
assert(allItiPresent, `After 10th: all ${itiTrades.length} ITI trades appear`);

assert(tenthIds.includes('gttc-tool-die'), 'After 10th: GTTC tool & die appears');
assert(tenthIds.includes('paramedical-diploma-10th'), 'After 10th: Paramedical diploma appears');
assert(tenthIds.includes('sainik-school-entry'), 'After 10th: Sainik School entry appears');
assert(tenthIds.includes('navodaya-kv-stream'), 'After 10th: Navodaya / KV stream appears');
assert(tenthIds.includes('apprenticeship-pmkvy'), 'After 10th: Apprenticeship PMKVY appears');

console.log(`  -> Total courses for After 10th: ${tenthCourses.length}\n`);

console.log('====================================================');
console.log(`TEST SUMMARY: ${passed} PASSED, ${failures} FAILED`);
console.log('====================================================');

if (failures > 0) {
  process.exit(1);
} else {
  console.log('\nALL ELIGIBILITY ENGINE TESTS PASSED PERFECTLY!\n');
}
