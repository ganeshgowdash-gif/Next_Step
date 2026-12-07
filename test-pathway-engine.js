/**
 * Next Step Karnataka - Pathway Engine Automated Test Suite
 * Tests all requirements from Section 9 of User Mandate.
 */

const fs = require('fs');
const path = require('path');
const PathwayEngine = require('./js/engine.js');

const courses = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'data/courses.json'), 'utf8'));

let passed = 0;
let failed = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    console.log(`  [PASS] ${testName}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${testName} - ${details}`);
    failed++;
  }
}

console.log('================================================================');
console.log('NEXT STEP KARNATAKA - PATHWAY ENGINE AUTOMATED TEST SUITE');
console.log('================================================================\n');

// 1. PUC COMMERCE
console.log('--- Test 1: PUC Commerce (Any subjects) ---');
const commRes = PathwayEngine.getNextOptions('puc_completed', 'commerce', ['accountancy', 'business_studies', 'economics', 'mathematics'], '', ['finance', 'business'], courses);
const commEligibleIds = commRes.eligibleCourses.map(c => c.id);

assert(!commEligibleIds.includes('be-btech-cse'), 'PUC Commerce: no B.E./B.Tech CSE');
assert(!commEligibleIds.includes('be-btech-mechanical'), 'PUC Commerce: no B.E./B.Tech Mechanical');
assert(!commEligibleIds.includes('mbbs-medicine'), 'PUC Commerce: no MBBS');
assert(!commEligibleIds.includes('bds-dental'), 'PUC Commerce: no BDS');
assert(!commEligibleIds.includes('bams-ayurveda'), 'PUC Commerce: no BAMS');
assert(!commEligibleIds.includes('bsc-nursing'), 'PUC Commerce: no B.Sc Nursing');
assert(!commEligibleIds.includes('b-pharm'), 'PUC Commerce: no B.Pharm');
assert(!commEligibleIds.includes('bsc-agriculture'), 'PUC Commerce: no B.Sc Agriculture');
assert(!commEligibleIds.includes('bsc-biotechnology'), 'PUC Commerce: no B.Sc Biotechnology');

assert(commEligibleIds.includes('bcom-regular'), 'PUC Commerce: B.Com Regular is eligible');
assert(commEligibleIds.includes('bba-business-administration'), 'PUC Commerce: BBA is eligible');
assert(commEligibleIds.includes('ca-chartered-accountant'), 'PUC Commerce: CA Foundation is eligible');
assert(commEligibleIds.includes('cma-cost-accountant'), 'PUC Commerce: CMA is eligible');
assert(commEligibleIds.includes('cs-company-secretary'), 'PUC Commerce: CS is eligible');
assert(commEligibleIds.includes('law-ba-llb'), 'PUC Commerce: Law (BA LLB) is eligible');

// No MBA as an immediate option
assert(!commEligibleIds.includes('mba-postgraduate'), 'PUC Commerce: MBA is NOT an immediate option');
assert(!commRes.futureSteps.some(c => c.educationLevel === 'postgraduate'), 'PUC Commerce: postgraduate courses are not shown as next options');
assert(!commEligibleIds.some(id => id.startsWith('pu-') || id.startsWith('diploma-') || id === 'polytechnic-lateral-12th'), 'PUC Commerce: no post-10th or Diploma route is recommended');

console.log(`  -> Commerce eligible options: ${commRes.totalEligible}, Future steps: ${commRes.futureSteps.length}\n`);

// 2. PUC ARTS
console.log('--- Test 2: PUC Arts ---');
const artsRes = PathwayEngine.getNextOptions('puc_completed', 'arts', ['history', 'economics', 'political_science', 'sociology'], '', ['law', 'helping-people'], courses);
const artsEligibleIds = artsRes.eligibleCourses.map(c => c.id);

assert(!artsEligibleIds.includes('be-btech-cse'), 'PUC Arts: no engineering (BE CSE)');
assert(!artsEligibleIds.includes('mbbs-medicine'), 'PUC Arts: no medical (MBBS)');
assert(!artsEligibleIds.includes('b-pharm'), 'PUC Arts: no pharmacy (B.Pharm)');
assert(!artsEligibleIds.includes('bsc-biotechnology'), 'PUC Arts: no pure science (B.Sc Biotech)');
assert(artsEligibleIds.includes('ba-liberal-arts'), 'PUC Arts: BA Liberal Arts is eligible');
assert(artsEligibleIds.includes('law-ba-llb'), 'PUC Arts: Law (BA LLB) is eligible');
assert(artsEligibleIds.includes('ba-journalism-media'), 'PUC Arts: Journalism is eligible');
assert(!artsEligibleIds.includes('mba-postgraduate'), 'PUC Arts: MBA is NOT an immediate option');
assert(!artsEligibleIds.some(id => id.startsWith('pu-') || id.startsWith('diploma-') || id === 'polytechnic-lateral-12th'), 'PUC Arts: no post-10th or Diploma route is recommended');

console.log(`  -> Arts eligible options: ${artsRes.totalEligible}\n`);

// 3. PUC SCIENCE PCM
console.log('--- Test 3: PUC Science PCM (Maths=true, Bio=false) ---');
const pcmRes = PathwayEngine.getNextOptions('puc_completed', 'science', ['physics', 'chemistry', 'mathematics', 'computer_science'], '', ['computers', 'maths'], courses);
const pcmEligibleIds = pcmRes.eligibleCourses.map(c => c.id);

assert(pcmEligibleIds.includes('be-btech-cse'), 'PUC Science PCM: Engineering shown (BE CSE)');
assert(pcmEligibleIds.includes('be-btech-ece'), 'PUC Science PCM: Engineering shown (BE ECE)');
assert(pcmEligibleIds.includes('b-arch-architecture'), 'PUC Science PCM: Architecture shown');
assert(pcmEligibleIds.includes('b-pharm'), 'PUC Science PCM: B.Pharm shown (PCI allows PCM)');
assert(!pcmEligibleIds.includes('mbbs-medicine'), 'PUC Science PCM: MBBS NOT shown');
assert(!pcmEligibleIds.includes('bds-dental'), 'PUC Science PCM: BDS NOT shown');
assert(!pcmEligibleIds.includes('bsc-nursing'), 'PUC Science PCM: B.Sc Nursing NOT shown');
assert(!pcmEligibleIds.includes('bsc-biotechnology'), 'PUC Science PCM: B.Sc Biotech NOT shown without Biology');
assert(!pcmEligibleIds.some(id => id.startsWith('pu-') || id.startsWith('diploma-') || id === 'polytechnic-lateral-12th'), 'PUC Science PCMC: no post-10th or Diploma route is recommended');

console.log(`  -> PCM eligible options: ${pcmRes.totalEligible}\n`);

// 4. PUC SCIENCE PCB
console.log('--- Test 4: PUC Science PCB (Maths=false, Bio=true) ---');
const pcbRes = PathwayEngine.getNextOptions('puc_completed', 'science', ['physics', 'chemistry', 'biology'], '', ['biology', 'helping-people'], courses);
const pcbEligibleIds = pcbRes.eligibleCourses.map(c => c.id);

assert(pcbEligibleIds.includes('mbbs-medicine'), 'PUC Science PCB: MBBS shown');
assert(pcbEligibleIds.includes('bds-dental'), 'PUC Science PCB: BDS Dental shown');
assert(pcbEligibleIds.includes('bams-ayurveda'), 'PUC Science PCB: BAMS Ayurveda shown');
assert(pcbEligibleIds.includes('bsc-nursing'), 'PUC Science PCB: B.Sc Nursing shown');
assert(pcbEligibleIds.includes('bsc-agriculture'), 'PUC Science PCB: B.Sc Agriculture shown');
assert(pcbEligibleIds.includes('bsc-biotechnology'), 'PUC Science PCB: B.Sc Biotechnology shown');
assert(pcbEligibleIds.includes('b-pharm'), 'PUC Science PCB: B.Pharm shown');
assert(!pcbEligibleIds.includes('be-btech-cse'), 'PUC Science PCB: BE CSE NOT shown');
assert(!pcbEligibleIds.includes('be-btech-mechanical'), 'PUC Science PCB: BE Mechanical NOT shown');
assert(!pcbEligibleIds.includes('b-arch-architecture'), 'PUC Science PCB: B.Arch NOT shown');

console.log(`  -> PCB eligible options: ${pcbRes.totalEligible}\n`);

// 5. PUC SCIENCE PCMB
console.log('--- Test 5: PUC Science PCMB (Both Maths and Bio) ---');
const pcmbRes = PathwayEngine.getNextOptions('puc_completed', 'science', ['physics', 'chemistry', 'mathematics', 'biology'], '', ['computers', 'biology'], courses);
const pcmbEligibleIds = pcmbRes.eligibleCourses.map(c => c.id);

assert(pcmbEligibleIds.includes('be-btech-cse'), 'PUC Science PCMB: Engineering (BE CSE) shown');
assert(pcmbEligibleIds.includes('mbbs-medicine'), 'PUC Science PCMB: Medical (MBBS) shown');
assert(pcmbEligibleIds.includes('bsc-nursing'), 'PUC Science PCMB: Nursing shown');
assert(pcmbEligibleIds.includes('b-pharm'), 'PUC Science PCMB: Pharmacy shown');

console.log(`  -> PCMB eligible options: ${pcmbRes.totalEligible}\n`);

// 6. COMMERCE STUDENT WITH BIOTECHNOLOGY INTEREST
console.log('--- Test 6: Commerce Student who selects Biotechnology interest ---');
const commBioRes = PathwayEngine.getNextOptions('puc_completed', 'commerce', ['accountancy', 'business_studies', 'economics'], '', ['biology'], courses);
const commBioIds = commBioRes.eligibleCourses.map(c => c.id);

assert(!commBioIds.includes('bsc-biotechnology'), 'Commerce with Bio interest: B.Sc Biotechnology is NOT shown in eligible');
assert(commBioRes.interestMismatches.length > 0, 'Commerce with Bio interest: explanatory mismatch advice generated');
assert(commBioRes.interestMismatches[0].message.includes('Biology & Healthcare'), 'Commerce with Bio interest: explains why and provides alternative routes');

console.log(`  -> Mismatch advice message verified.\n`);

// 7. DIPLOMA CSE
console.log('--- Test 7: Diploma CSE ---');
const dipCseRes = PathwayEngine.getNextOptions('diploma', '', [], 'cse', ['computers'], courses);
const dipCseIds = dipCseRes.eligibleCourses.map(c => c.id);

assert(dipCseIds.includes('lateral-be-cse-ise'), 'Diploma CSE: related BE route shown (Lateral B.E. CSE/ISE)');
assert(!dipCseIds.includes('lateral-be-mechanical'), 'Diploma CSE: unrelated Mechanical BE route NOT shown');
assert(!dipCseIds.includes('lateral-be-civil'), 'Diploma CSE: unrelated Civil BE route NOT shown');
assert(!dipCseIds.includes('mbbs-medicine'), 'Diploma CSE: MBBS NOT shown');

console.log(`  -> Diploma CSE options: ${dipCseRes.totalEligible}\n`);

// 8. ITI ELECTRICIAN
console.log('--- Test 8: ITI Electrician ---');
const itiRes = PathwayEngine.getNextOptions('iti', '', [], 'electrician', ['machines'], courses);
const itiIds = itiRes.eligibleCourses.map(c => c.id);

assert(itiIds.includes('iti-lateral-diploma-eee'), 'ITI Electrician: related Diploma lateral route shown (Diploma EEE)');
assert(itiIds.includes('iti-apprenticeship-naps'), 'ITI Electrician: NAPS Apprenticeship shown');
assert(!itiIds.includes('be-btech-cse'), 'ITI Electrician: no direct B.E. engineering degree');
assert(!itiIds.includes('lateral-be-mechanical'), 'ITI Electrician: no direct lateral B.E.');

console.log(`  -> ITI Electrician options: ${itiRes.totalEligible}\n`);

// 9. AFTER 10TH (SSLC)
console.log('--- Test 9: Class 10 / SSLC ---');
const tenthRes = PathwayEngine.getNextOptions('10th', '', [], '', [], courses);
const tenthIds = tenthRes.eligibleCourses.map(c => c.id);

// Check all PU combinations present
assert(tenthIds.includes('pu-science-pcmb'), '10th: PU Science PCMB appears');
assert(tenthIds.includes('pu-commerce-ceba'), '10th: PU Commerce CEBA appears');
assert(tenthIds.includes('pu-arts-heps'), '10th: PU Arts HEPS appears');

// Check all 20 diploma branches present
const samplePoly = ['diploma-civil', 'diploma-mechanical', 'diploma-eee', 'diploma-ece', 'diploma-cse', 'diploma-automobile', 'diploma-architecture', 'diploma-pharmacy'];
samplePoly.forEach(p => {
  assert(tenthIds.includes(p), `10th: Polytechnic branch ${p} appears`);
});

// Check ITI trades present
const sampleIti = ['iti-electrician', 'iti-fitter', 'iti-welder', 'iti-copa', 'iti-electronic-mechanic'];
sampleIti.forEach(t => {
  assert(tenthIds.includes(t), `10th: ITI trade ${t} appears`);
});

assert(tenthIds.includes('gttc-tool-die'), '10th: GTTC tool & die appears');
assert(!tenthIds.includes('be-btech-cse'), '10th: no direct B.E.');
assert(!tenthIds.includes('mba-postgraduate'), '10th: no postgraduate MBA');

console.log(`  -> Total 10th options: ${tenthRes.totalEligible}\n`);

// 10. STUDENT WITH ONLY 10TH OR PUC NEVER GETS POSTGRADUATE AS IMMEDIATE
console.log('--- Test 10: Strict Postgrad Guard for 10th and PUC ---');
const allTenthEligible = tenthRes.eligibleCourses;
const allPucEligible = commRes.eligibleCourses.concat(artsRes.eligibleCourses, pcmRes.eligibleCourses, pcbRes.eligibleCourses);

const anyTenthPostgrad = allTenthEligible.some(c => c.educationLevel === 'postgraduate');
const anyPucPostgrad = allPucEligible.some(c => c.educationLevel === 'postgraduate');

assert(!anyTenthPostgrad, 'Guard: 10th student never gets any postgraduate course as immediate option');
assert(!anyPucPostgrad, 'Guard: PUC student never gets any postgraduate course as immediate option');

// But a Bachelor's degree holder DOES get postgraduate options:
const bachRes = PathwayEngine.getNextOptions('bachelor', '', [], 'commerce', [], courses);
const bachIds = bachRes.eligibleCourses.map(c => c.id);
assert(bachIds.includes('mba-postgraduate'), 'Bachelor: MBA is shown as immediate next option');
assert(bachIds.includes('mcom-postgraduate'), 'Bachelor Commerce: M.Com is shown as immediate next option');

console.log(`  -> Postgrad guard strictly verified.\n`);

// 11. INELIGIBLE SEARCH RETURNS "WHY NOT" EXPLANATION
console.log('--- Test 11: Ineligible Course Evaluation & Search Advice ---');
// Commerce student evaluating B.E. Mechanical
const beMechCourse = courses.find(c => c.id === 'be-btech-mechanical');
const evalResult = PathwayEngine.evaluateEligibility(beMechCourse, {
  qualification: 'puc_completed',
  stream: 'commerce',
  branchOrTrade: '',
  subjectSet: new Set(['accountancy', 'business_studies', 'economics']),
  hasPhysics: false,
  hasChemistry: false,
  hasMaths: false,
  hasBiology: false,
  is10th: false,
  isPUC: true,
  isDiploma: false,
  isITI: false,
  isBachelor: false
});

assert(!evalResult.eligible, 'Commerce searching B.E. Mech: returned ineligible');
assert(evalResult.reason.includes('AICTE/NMC') || evalResult.reason.includes('Physics'), 'Commerce searching B.E. Mech: explains missing subjects');
assert(evalResult.alternativeRoute.includes('NIOS') || evalResult.alternativeRoute.includes('Diploma'), 'Commerce searching B.E. Mech: provides actionable alternative route');

console.log(`\n================================================================`);
console.log(`TEST SUITE RESULTS: ${passed} PASSED, ${failed} FAILED`);
console.log('================================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('\nALL 11 PATHWAY ENGINE TEST SUITES PASSED FLAWLESSLY!\n');
}
