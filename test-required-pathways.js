const fs = require('fs');
const PathwayEngine = require('./js/engine.js');

const courses = JSON.parse(fs.readFileSync('./data/courses.json', 'utf8'));
let passed = 0;
let failed = 0;

function check(condition, label, details = '') {
  if (condition) {
    console.log(`  PASS: ${label}`);
    passed++;
  } else {
    console.error(`  FAIL: ${label}${details ? ` - ${details}` : ''}`);
    failed++;
  }
}

function ids(result) {
  return result.eligibleCourses.map(course => course.id);
}

console.log('NEXT STEP REQUIRED PROFILE PATHWAY TESTS');
check(courses.every(course =>
  course.name &&
  course.minimumEntryQualification &&
  course.educationStage &&
  Array.isArray(course.eligiblePreviousStreams) &&
  Array.isArray(course.requiredSubjects) &&
  course.nextPossibleEducationStage &&
  course.duration &&
  course.eligibilityConditions
), 'Course database: all entries declare stage, entry qualification and eligibility fields');

const after10 = PathwayEngine.getNextOptions('10th', '', [], '', [], courses);
const after10Ids = ids(after10);
check(after10Ids.includes('pu-science-pcmb'), '10th: PU Science PCMB appears');
check(after10Ids.includes('pu-commerce-ceba'), '10th: PU Commerce CEBA appears');
check(after10Ids.includes('pu-arts-heps'), '10th: PU Arts HEPS appears');
check(after10Ids.includes('diploma-cse'), '10th: Polytechnic CSE appears');
check(after10Ids.includes('iti-electrician'), '10th: ITI Electrician appears');
check(!after10Ids.some(id => id.includes('postgraduate')), '10th: no postgraduate course is immediate');

const pcmb = PathwayEngine.getNextOptions('puc_completed', 'science', ['physics', 'chemistry', 'mathematics', 'biology'], '', [], courses);
const pcmbIds = ids(pcmb);
check(pcmbIds.includes('mbbs-medicine'), 'PCMB: MBBS appears');
check(pcmbIds.includes('be-btech-cse'), 'PCMB: Engineering appears');
check(!pcmbIds.includes('mba-postgraduate'), 'PCMB: MBA is not immediate');
check(!pcmbIds.some(id => id.startsWith('pu-') || id.startsWith('diploma-') || id === 'polytechnic-lateral-12th'), 'PCMB: no earlier-stage PUC or Diploma appears');
check(pcmb.futureSteps.length === 0, 'PCMB: no postgraduate route is presented as a next option');
check(pcmb.eligibleCourses.every(course => course.level === 'after_12th' && course.educationLevel !== 'postgraduate' && course.educationLevel !== 'doctorate'), 'PCMB: all immediate options belong to the PUC-entry stage');

const pucSecond = PathwayEngine.getNextOptions('puc_2nd', 'science', ['physics', 'chemistry', 'mathematics', 'biology'], '', [], courses);
check(ids(pucSecond).includes('mbbs-medicine'), '2nd PUC profile: eligible degrees appear');
check(!ids(pucSecond).some(id => id.startsWith('pu-') || id.startsWith('diploma-')), '2nd PUC profile: no repeated PUC or Diploma appears');

const pcmc = PathwayEngine.getNextOptions('puc_completed', 'science', ['physics', 'chemistry', 'mathematics', 'computer_science'], '', [], courses);
const pcmcIds = ids(pcmc);
check(pcmcIds.includes('be-btech-cse'), 'PCMC: Engineering appears');
check(!pcmcIds.includes('mbbs-medicine'), 'PCMC: MBBS does not appear');

const commerce = PathwayEngine.getNextOptions('puc_completed', 'commerce', ['accountancy', 'business_studies', 'economics'], '', [], courses);
const commerceIds = ids(commerce);
check(commerceIds.includes('bcom-regular'), 'Commerce: B.Com appears');
check(commerceIds.includes('bba-business-administration'), 'Commerce: BBA appears');
check(commerceIds.includes('law-ba-llb'), 'Commerce: 5-year integrated LLB appears');
check(commerceIds.includes('law-integrated-bcom-llb'), 'Commerce: B.Com LL.B appears');
check(!commerceIds.some(id => id.startsWith('be-') || id.startsWith('lateral-be-')), 'Commerce: no engineering appears');
check(!commerceIds.includes('mbbs-medicine'), 'Commerce: no MBBS appears');
check(commerce.eligibleCourses.every(course => course.level === 'after_12th' && course.educationLevel !== 'postgraduate'), 'Commerce: no earlier or postgraduate stage appears');

const arts = PathwayEngine.getNextOptions('puc_completed', 'arts', ['history', 'economics', 'political_science'], '', [], courses);
const artsIds = ids(arts);
check(artsIds.includes('ba-liberal-arts'), 'Arts: BA appears');
check(artsIds.includes('law-ba-llb'), 'Arts: 5-year BA LL.B appears');
check(artsIds.includes('bfa-fine-arts'), 'Arts: Fine Arts appears');
check(!artsIds.includes('be-btech-cse'), 'Arts: no BE/B.Tech appears');
check(arts.eligibleCourses.every(course => course.level === 'after_12th' && course.educationLevel !== 'postgraduate'), 'Arts: no earlier or postgraduate stage appears');

const diplomaCse = PathwayEngine.getNextOptions('diploma', '', [], 'cse', [], courses);
const diplomaCseIds = ids(diplomaCse);
check(diplomaCseIds.includes('lateral-be-cse-ise'), 'Diploma CSE: CSE/ISE lateral BE appears');
check(diplomaCseIds.includes('diploma-employment-pathway'), 'Diploma: employment route appears with vacancy-specific verification');
check(!diplomaCseIds.includes('lateral-be-mechanical'), 'Diploma CSE: no Mechanical lateral BE');
check(diplomaCse.eligibleCourses.every(course => course.id.startsWith('lateral-be-') || course.eligibleAfter.some(entry => entry.startsWith('diploma_'))), 'Diploma CSE: no PUC or ITI-stage course appears');

const diplomaMechanical = PathwayEngine.getNextOptions('diploma', '', [], 'mechanical', [], courses);
const diplomaMechanicalIds = ids(diplomaMechanical);
check(diplomaMechanicalIds.includes('lateral-be-mechanical'), 'Diploma Mechanical: Mechanical lateral BE appears');
check(!diplomaMechanicalIds.includes('lateral-be-cse-ise'), 'Diploma Mechanical: no CSE/ISE lateral BE');

const itiElectrician = PathwayEngine.getNextOptions('iti', '', [], 'electrician', [], courses);
const itiElectricianIds = ids(itiElectrician);
check(itiElectricianIds.includes('iti-lateral-diploma-eee'), 'ITI Electrician: related Diploma EEE appears');
check(itiElectricianIds.includes('iti-apprenticeship-naps'), 'ITI Electrician: NAPS appears');
check(itiElectricianIds.includes('iti-employment-pathway'), 'ITI: trade-related employment route appears with vacancy-specific verification');
check(!itiElectricianIds.some(id => id.startsWith('be-') || id.startsWith('lateral-be-')), 'ITI Electrician: no direct BE appears');

const itiFitter = PathwayEngine.getNextOptions('iti', '', [], 'fitter', [], courses);
const itiFitterIds = ids(itiFitter);
check(itiFitterIds.includes('iti-lateral-diploma-mech'), 'ITI Fitter: related Diploma Mechanical appears');
check(!itiFitterIds.includes('iti-lateral-diploma-eee'), 'ITI Fitter: no EEE Diploma lateral route');

const ba = PathwayEngine.getNextOptions('bachelor', 'arts', [], 'ba_humanities', [], courses);
const baIds = ids(ba);
check(baIds.includes('ma-postgraduate'), 'BA graduate: M.A. appears');
check(baIds.includes('llb-3-year'), 'BA graduate: 3-year LL.B. appears');
check(baIds.includes('mba-postgraduate'), 'BA graduate: MBA appears');
check(baIds.includes('ca-chartered-accountant') && baIds.includes('cs-company-secretary'), 'BA graduate: eligible professional qualifications appear');
check(!baIds.includes('mtech-postgraduate'), 'BA graduate: no M.Tech');
check(!baIds.some(id => id.startsWith('pu-') || id.startsWith('be-')), 'BA graduate: no earlier-stage PUC or bachelor course appears');
check(ba.eligibleCourses.every(course => course.educationLevel !== 'undergraduate'), 'BA graduate: no undergraduate course appears');

const bcom = PathwayEngine.getNextOptions('bachelor', 'commerce', [], 'bcom_bba', [], courses);
const bcomIds = ids(bcom);
check(bcomIds.includes('mcom-postgraduate'), 'B.Com graduate: M.Com appears');
check(bcomIds.includes('mba-postgraduate'), 'B.Com graduate: MBA appears');
check(bcomIds.includes('llb-3-year'), 'B.Com graduate: 3-year LL.B. appears');
check(bcomIds.includes('ca-chartered-accountant') && bcomIds.includes('cma-cost-accountant') && bcomIds.includes('cs-company-secretary'), 'B.Com graduate: eligible professional qualifications appear');
check(!bcomIds.includes('mtech-postgraduate'), 'B.Com graduate: no M.Tech');
check(!bcomIds.some(id => id.startsWith('pu-') || id.startsWith('bcom-') || id === 'bba-business-administration'), 'B.Com graduate: no earlier-stage PUC or bachelor course appears');

const bsc = PathwayEngine.getNextOptions('bachelor', 'science', [], 'bsc_bio', [], courses);
const bscIds = ids(bsc);
check(bscIds.includes('msc-postgraduate'), 'B.Sc graduate: M.Sc. appears');
check(bscIds.includes('mba-postgraduate'), 'B.Sc graduate: MBA appears');
check(!bscIds.includes('mtech-postgraduate'), 'B.Sc graduate: no M.Tech');

const be = PathwayEngine.getNextOptions('bachelor', 'science', [], 'b_e_btech', [], courses);
const beIds = ids(be);
check(beIds.includes('mtech-postgraduate'), 'BE graduate: M.Tech appears');
check(beIds.includes('mba-postgraduate'), 'BE graduate: MBA appears');
check(beIds.includes('mca-postgraduate'), 'BE graduate: MCA appears');
check(!beIds.includes('mcom-postgraduate'), 'BE graduate: no M.Com');

const master = PathwayEngine.getNextOptions('master', '', [], '', [], courses);
const masterIds = ids(master);
check(masterIds.includes('phd-doctorate'), 'Master graduate: Ph.D. / research appears');
check(!masterIds.includes('mba-postgraduate') && !masterIds.includes('mcom-postgraduate'), 'Master graduate: no repeated postgraduate course appears');
check(!masterIds.some(id => id.startsWith('pu-') || id.startsWith('be-') || id.startsWith('bcom-')), 'Master graduate: no earlier-stage course appears');
check(master.eligibleCourses.every(course => course.educationLevel === 'doctorate' || course.educationLevel === 'government'), 'Master graduate: only doctoral or eligible employment routes appear');
check(master.futureSteps.length === 0, 'Master graduate: no repeated postgraduate or lower-stage future route appears');

const diplomaVerification = diplomaCse.ineligibleCourses.find(course => course.id === 'lateral-be-mechanical');
check(Boolean(diplomaVerification), 'Diploma CSE: unrelated route is explained, not silently omitted');

console.log(`\nRESULT: ${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
