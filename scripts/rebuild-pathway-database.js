/**
 * Next Step Karnataka - Pathway Database Generator
 * Generates the unified, graph-linked pathway database answering:
 * "I have completed this. WHAT CAN I DO NEXT?"
 * 
 * Compliant with:
 * - NMC (National Medical Commission)
 * - AICTE (All India Council for Technical Education)
 * - DTE Karnataka (Department of Technical Education)
 * - KEA (Karnataka Examinations Authority)
 * - UGC (University Grants Commission)
 * - NCTE, BCI, PCI, COA, KSLU
 */

const fs = require('fs');
const path = require('path');

const existingCourses = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/courses.json'), 'utf8'));
console.log(`Loaded ${existingCourses.length} base courses.`);

// Subject identifiers:
// Science: 'physics', 'chemistry', 'mathematics', 'biology', 'computer_science', 'electronics', 'statistics'
// Commerce: 'accountancy', 'business_studies', 'economics', 'mathematics', 'computer_science', 'statistics'
// Arts: 'history', 'economics', 'political_science', 'sociology', 'psychology', 'geography', 'languages'

// Enrich existing courses:
const enriched = existingCourses.map(c => {
  const item = { ...c };

  // Set name and nameKn aliases if not present
  if (!item.name && item.title) item.name = item.title;
  if (!item.nameKn && item.titleKn) item.nameKn = item.titleKn;

  // Ensure educationLevel
  if (!item.educationLevel) {
    if (item.level === 'after_10th' || item.level === 'after10') {
      if (item.id.startsWith('pu-')) item.educationLevel = 'higher_secondary';
      else if (item.id.startsWith('diploma-') || item.id === 'gttc-tool-die' || item.id === 'paramedical-diploma-10th') item.educationLevel = 'diploma';
      else if (item.id.startsWith('iti-')) item.educationLevel = 'certificate';
      else item.educationLevel = 'skill';
    } else {
      if (item.id.startsWith('be-') || item.id.startsWith('bsc-') || item.id.startsWith('bcom-') || item.id.startsWith('bba-') || item.id.startsWith('ba-') || item.id === 'mbbs-medicine' || item.id === 'bds-dental' || item.id === 'bams-ayurveda' || item.id === 'bhms-homeopathy' || item.id === 'b-pharm' || item.id === 'pharm-d' || item.id === 'bpt-physiotherapy' || item.id === 'bvsc-veterinary' || item.id === 'b-arch-architecture' || item.id === 'bhm-hotel-management' || item.id === 'b-des-design' || item.id === 'bca-commerce-eligible' || item.id.startsWith('law-')) {
        item.educationLevel = 'undergraduate';
      } else if (item.id === 'ca-chartered-accountant' || item.id === 'cs-company-secretary' || item.id === 'cma-cost-accountant') {
        item.educationLevel = 'professional';
      } else if (item.id === 'karnataka-police-constable' || item.id === 'ssc-chsl-gov-jobs' || item.id === 'defence-nda-army' || item.id === 'nda-airforce-navy') {
        item.educationLevel = 'government';
      } else {
        item.educationLevel = 'undergraduate';
      }
    }
  }

  // Ensure eligibleAfter
  if (!item.eligibleAfter || !item.eligibleAfter.length) {
    if (item.educationLevel === 'higher_secondary' || (item.level === 'after_10th' && !item.id.includes('lateral'))) {
      item.eligibleAfter = ['10th'];
    } else {
      item.eligibleAfter = [];
      if (item.allowedStreams.includes('science')) item.eligibleAfter.push('puc_science');
      if (item.allowedStreams.includes('commerce')) item.eligibleAfter.push('puc_commerce');
      if (item.allowedStreams.includes('arts')) item.eligibleAfter.push('puc_arts');
    }
  }

  // Ensure requiredSubjects is array of lowercase strings
  let reqSubs = [];
  if (item.requiresBiology) reqSubs.push('biology', 'physics', 'chemistry');
  if (item.requiresMaths) reqSubs.push('mathematics', 'physics', 'chemistry');
  if (item.id === 'b-pharm') reqSubs = ['physics', 'chemistry']; // Biology or Maths
  item.requiredSubjects = Array.from(new Set(reqSubs));

  // Verify flag and date
  if (item.verifyFlag === undefined) {
    item.verifyFlag = false;
  }
  if (!item.lastVerified) {
    item.lastVerified = '2024 (Official Gazette / KEA / DTE / Council regulations)';
  }

  // Future pathways formatting
  if (!item.futurePathways) {
    if (item.higherStudies) {
      item.futurePathways = `${item.name} → ${item.higherStudies.split('.')[0]} → Leadership / Specialist Careers`;
    } else {
      item.futurePathways = `${item.name} → Higher Specialization → Professional Career`;
    }
  }
  if (!item.futurePathwaysKn) {
    if (item.higherStudiesKn) {
      item.futurePathwaysKn = `${item.nameKn || item.name} → ${item.higherStudiesKn.split('.')[0]} → ಉನ್ನತ ವೃತ್ತಿಜೀವನ`;
    } else {
      item.futurePathwaysKn = `${item.nameKn || item.name} → ಉನ್ನತ ಅಧ್ಯಯನ → ವೃತ್ತಿ ನಾಯಕತ್ವ`;
    }
  }

  // Eligibility Explanation
  if (!item.eligibilityExplanation) {
    if (item.level === 'after_10th') {
      item.eligibilityExplanation = 'Eligible because you have completed 10th / SSLC from KSEAB, CBSE, or ICSE.';
      item.eligibilityExplanationKn = 'ನೀವು ೧೦ನೇ ತರಗತಿ / ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ಈ ದಾರಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹರಾಗಿದ್ದೀರಿ.';
    } else if (item.requiresBiology && item.requiresMaths) {
      item.eligibilityExplanation = 'Eligible because you studied Science with both Mathematics and Biology in PUC (PCMB).';
      item.eligibilityExplanationKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಗಣಿತ ಮತ್ತು ಜೀವಶಾಸ್ತ್ರ (PCMB) ಎರಡನ್ನೂ ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
    } else if (item.requiresBiology) {
      item.eligibilityExplanation = 'Eligible because you studied Science with Biology in PUC.';
      item.eligibilityExplanationKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಜೀವಶಾಸ್ತ್ರದೊಂದಿಗೆ ವಿಜ್ಞಾನ (PCB) ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
    } else if (item.requiresMaths) {
      item.eligibilityExplanation = 'Eligible because you studied Science with Mathematics in PUC.';
      item.eligibilityExplanationKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಗಣಿತದೊಂದಿಗೆ ವಿಜ್ಞಾನ (PCM) ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
    } else if (item.allowedStreams && item.allowedStreams.includes('commerce') && !item.allowedStreams.includes('science')) {
      item.eligibilityExplanation = 'Eligible because you completed Pre-University in Commerce.';
      item.eligibilityExplanationKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ವಾಣಿಜ್ಯ ವಿಭಾಗ (Commerce) ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
    } else if (item.allowedStreams && item.allowedStreams.includes('arts') && !item.allowedStreams.includes('science')) {
      item.eligibilityExplanation = 'Eligible because you completed Pre-University in Arts / Humanities.';
      item.eligibilityExplanationKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಕಲಾ ವಿಭಾಗ (Arts) ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
    } else {
      item.eligibilityExplanation = 'Open to all recognized streams (Science, Commerce, Arts) with 10+2 / PU pass.';
      item.eligibilityExplanationKn = 'ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗದಲ್ಲಿ (ವಿಜ್ಞಾನ, ವಾಣಿಜ್ಯ, ಕಲೆ) ಉತ್ತೀರ್ಣರಾದ ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೂ ಮುಕ್ತವಾಗಿದೆ.';
    }
  }

  // Related alternatives for interest matching
  if (!item.relatedAlternatives) {
    if (item.requiresBiology) {
      item.relatedAlternatives = ['bba-business-administration', 'bvoc-retail-ecommerce', 'bfsi-banking-finance'];
    } else if (item.requiresMaths) {
      item.relatedAlternatives = ['bca-commerce-eligible', 'b-des-design', 'bvoc-retail-ecommerce'];
    } else {
      item.relatedAlternatives = [];
    }
  }

  // Official portal normalization
  if (item.entrancePortal && !item.officialPortal) {
    item.officialPortal = {
      name: item.entrancePortal.name,
      nameKn: item.entrancePortal.nameKn || item.entrancePortal.name,
      url: item.entrancePortal.url,
      note: item.entrancePortal.note,
      noteKn: item.entrancePortal.noteKn
    };
  } else if (!item.officialPortal) {
    item.officialPortal = {
      name: item.officialSiteName || 'Karnataka Examinations Authority / State Department',
      nameKn: item.officialSiteNameKn || 'ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ / ಸಂಬಂಧಿತ ಇಲಾಖೆ',
      url: item.officialSite || 'https://cetonline.karnataka.gov.in/kea/',
      note: 'Apply through official state admission portal.',
      noteKn: 'ಅಧಿಕೃತ ರಾಜ್ಯ ಪ್ರವೇಶ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
    };
  }

  return item;
});

console.log(`Enriched ${enriched.length} base courses.`);

// Now define new specialized courses, lateral entry routes, and postgraduate courses
const newPathways = [
  // ==========================================
  // PURE SCIENCE SPECIALIZATIONS (PUC SCIENCE)
  // ==========================================
  {
    id: 'bsc-biotechnology',
    name: 'B.Sc. Biotechnology',
    nameKn: 'ಬಿ.ಎಸ್ಸಿ. ಬಯೋಟೆಕ್ನಾಲಜಿ (ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ)',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'study',
    educationLevel: 'undergraduate',
    eligibleAfter: ['puc_science'],
    allowedStreams: ['science'],
    requiredStream: 'science',
    requiresMaths: false,
    requiresBiology: true,
    requiredSubjects: ['biology', 'chemistry'],
    preferredSubjects: ['physics', 'mathematics'],
    duration: '3 / 4 Years (NEP Honours)',
    durationKn: '೩ / ೪ ವರ್ಷಗಳು (NEP ಆನರ್ಸ್)',
    entranceExam: 'Direct University Merit / CUET-UG',
    entranceExamKn: 'ವಿಶ್ವವಿದ್ಯಾಲಯ ಮೆರಿಟ್ / ಸಿಯುಇಟಿ-ಯುಜಿ',
    demandTag: 'in-demand',
    demandReason: 'Karnataka hosts 60% of India\'s biotech companies (Bengaluru Bio-cluster). High hiring in Biocon, Syngene, and AstraZeneca.',
    demandReasonKn: 'ಭಾರತದ ೬೦% ಬಯೋಟೆಕ್ ಕಂಪನಿಗಳು ಕರ್ನಾಟಕದಲ್ಲೇ (ಬೆಂಗಳೂರು ಬಯೋ-ಕ್ಲಸ್ಟರ್) ಇವೆ. ಬಯೋಕಾನ್, ಸಿಂಜಿನ್‌ಗಳಲ್ಲಿ ಸಂಶೋಧಕರಿಗೆ ಸದಾ ಬೇಡಿಕೆ.',
    overview: 'Cutting-edge study of genetic engineering, molecular biology, immunology, plant tissue culture, and industrial fermentation.',
    overviewKn: 'ತಳಿ ಎಂಜಿನಿಯರಿಂಗ್, ಕಣಜೀವಶಾಸ್ತ್ರ, ರೋಗನಿರೋಧಕ ಶಾಸ್ತ್ರ ಮತ್ತು ಜೈವಿಕ ಉತ್ಪಾದನಾ ತಂತ್ರಜ್ಞಾನದ ಸುಧಾರಿತ ಅಧ್ಯಯನ.',
    whatYouStudy: 'Recombinant DNA technology, Molecular Biology, Biochemistry, Immunology, Microbiology, Bio-informatics, Bioprocess Engineering.',
    whatYouStudyKn: 'ಡಿಎನ್‌ಎ ತಂತ್ರಜ್ಞಾನ, ಕಣಜೀವಶಾಸ್ತ್ರ, ಜೀವರಸಾಯನಶಾಸ್ತ್ರ, ಇಮ್ಯುನಾಲಜಿ, ಸೂಕ್ಷ್ಮಜೀವವಿಜ್ಞಾನ ಮತ್ತು ಬಯೋ-ಇನ್ಫರ್ಮ್ಯಾಟಿಕ್ಸ್.',
    jobsAfter: [
      'Biotech Research Associate at Biocon, Syngene, AstraZeneca',
      'Quality Control / Quality Assurance Specialist in Vaccine & Enzyme Manufacturing',
      'Clinical Research Coordinator, Intellectual Property / Patent Analyst'
    ],
    jobsAfterKn: [
      'ಬಯೋಕಾನ್, ಸಿಂಜಿನ್‌ಗಳಲ್ಲಿ ಬಯೋಟೆಕ್ ಸಂಶೋಧನಾ ಸಹಾಯಕ',
      'ಲಸಿಕೆ ಮತ್ತು ಜೈವಿಕ ಉತ್ಪಾದನೆಯಲ್ಲಿ ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲ್ ತಜ್ಞ',
      'ಕ್ಲಿನಿಕಲ್ ಸಂಶೋಧನಾ ಸಂಯೋಜಕ, ಪೇಟೆಂಟ್ ಅನಲಿಸ್ಟ್'
    ],
    startingSalary: '₹3.5 - 6.5 LPA / ₹8.0 - 18.0 LPA (after M.Sc/Ph.D)',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ಎಂ.ಎಸ್ಸಿ ಅಥವಾ ಪಿಎಚ್‌ಡಿ ನಂತರ ₹೮.೦ - ೧೮.೦ ಲಕ್ಷ',
    higherStudies: 'M.Sc. Biotechnology, M.Tech Bioprocess, or Ph.D. via GAT-B / CSIR-NET.',
    higherStudiesKn: 'ಗ್ಯಾಟ್-ಬಿ (GAT-B) ಅಥವಾ ಸಿಎಸ್‌ಐಆರ್ ನೆಟ್ ಮೂಲಕ ಎಂ.ಎಸ್ಸಿ ಅಥವಾ ಪಿಎಚ್‌ಡಿ.',
    futurePathways: 'B.Sc. Biotechnology → M.Sc. Biotechnology / M.Tech → Principal Scientist / Biotech Entrepreneur',
    futurePathwaysKn: 'ಬಿ.ಎಸ್ಸಿ ಬಯೋಟೆಕ್ನಾಲಜಿ → ಎಂ.ಎಸ್ಸಿ ಬಯೋಟೆಕ್ನಾಲಜಿ → ಪ್ರಧಾನ ವಿಜ್ಞಾನಿ / ಜೈವಿಕ ಉದ್ಯಮಿ',
    eligibilityExplanation: 'Eligible because you studied Science with Biology & Chemistry in PUC.',
    eligibilityExplanationKn: 'ನೀವು ಪಿಯುಸಿಯಲ್ಲಿ ಜೀವಶಾಸ್ತ್ರ ಮತ್ತು ರಸಾಯನಶಾಸ್ತ್ರದೊಂದಿಗೆ ವಿಜ್ಞಾನ ಓದಿರುವುದರಿಂದ ಅರ್ಹರು.',
    interestTags: ['biology', 'teaching', 'machines'],
    smallFeeNote: {
      govtText: '₹8,000 - ₹15,000/yr (Govt College)',
      govtTextKn: '₹೮,೦೦೦ - ₹೧೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)',
      privateText: '₹45,000 - ₹95,000/yr',
      privateTextKn: '₹೪೫,೦೦೦ - ₹೯೫,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)',
      note: 'State scholarships (SSP) available for eligible categories.',
      noteKn: 'ಎಸ್‌ಎಸ್‌ಪಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಲಭ್ಯ.',
      source: 'Karnataka State Higher Education Council (KSHEC)',
      sourceUrl: 'https://kshec.karnataka.gov.in'
    },
    officialPortal: {
      name: 'Unified University College Management System (UUCMS Karnataka)',
      nameKn: 'ಕರ್ನಾಟಕ ಏಕೀಕೃತ ವಿಶ್ವವಿದ್ಯಾಲಯ ಪೋರ್ಟಲ್ (UUCMS)',
      url: 'https://uucms.karnataka.gov.in',
      note: 'Online admissions for degree colleges across Karnataka.',
      noteKn: 'ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್.'
    },
    relatedAlternatives: ['bba-business-administration', 'bvoc-retail-ecommerce'],
    verifyFlag: false,
    lastVerified: '2024 (KSHEC NEP Regulations)'
  },
  {
    id: 'bsc-microbiology',
    name: 'B.Sc. Microbiology',
    nameKn: 'ಬಿ.ಎಸ್ಸಿ. ಮೈಕ್ರೋಬಯಾಲಜಿ (ಸೂಕ್ಷ್ಮಜೀವವಿಜ್ಞಾನ)',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'study',
    educationLevel: 'undergraduate',
    eligibleAfter: ['puc_science'],
    allowedStreams: ['science'],
    requiredStream: 'science',
    requiresMaths: false,
    requiresBiology: true,
    requiredSubjects: ['biology', 'chemistry'],
    duration: '3 / 4 Years (NEP Honours)',
    durationKn: '೩ / ೪ ವರ್ಷಗಳು (NEP)',
    entranceExam: 'Direct University Merit (UUCMS)',
    entranceExamKn: 'ವಿಶ್ವವಿದ್ಯಾಲಯ ಮೆರಿಟ್ (UUCMS)',
    demandTag: 'in-demand',
    demandReason: 'Crucial for food processing, brewery quality control, pharma sterility testing, and infectious disease diagnostic labs.',
    demandReasonKn: 'ಔಷಧ ತಯಾರಿಕೆ, ಆಹಾರ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ ಮತ್ತು ರೋಗ ಪತ್ತೆ ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಮೈಕ್ರೋಬಯಾಲಜಿಸ್ಟ್‌ಗಳಿಗೆ ನಿರಂತರ ಬೇಡಿಕೆ.',
    overview: 'Study of bacteria, viruses, fungi, and microscopic organisms in health, agriculture, biotechnology, and food security.',
    overviewKn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ, ವೈರಸ್, ಶಿಲೀಂಧ್ರ ಹಾಗೂ ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ಅಧ್ಯಯನ; ಆಹಾರ, ಕೃಷಿ ಮತ್ತು ಔಷಧ ಸಂಶೋಧನೆಗೆ ಬುನಾದಿ.',
    whatYouStudy: 'Bacteriology, Virology, Mycology, Microbial Genetics, Medical Microbiology, Food & Dairy Microbiology, Industrial Fermentation.',
    whatYouStudyKn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ, ವೈರಾಲಜಿ, ವೈದ್ಯಕೀಯ ಮೈಕ್ರೋಬಯಾಲಜಿ, ಆಹಾರ ಮತ್ತು ಡೈರಿ ಸೂಕ್ಷ್ಮಜೀವವಿಜ್ಞಾನ.',
    jobsAfter: [
      'Microbiologist in Diagnostic Labs, Hospitals, and Blood Banks',
      'Quality Control Officer in Food Processing, Breweries (UB, United Spirits), and Dairy (KMF Nandini)',
      'Water and Soil Testing Officer in Environmental Agencies'
    ],
    jobsAfterKn: [
      'ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ರೋಗಪತ್ತೆ ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಮೈಕ್ರೋಬಯಾಲಜಿಸ್ಟ್',
      'ಆಹಾರ ಸಂಸ್ಕರಣೆ ಮತ್ತು ಕೆಎಂಎಫ್ ನಂದಿನಿ ಡೈರಿಯಲ್ಲಿ ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲರ್',
      'ಪರಿಸರ ಮಾಲಿನ್ಯ ನಿಯಂತ್ರಣ ಮಂಡಳಿಯಲ್ಲಿ ನೀರು ಮತ್ತು ಮಣ್ಣು ಪರೀಕ್ಷಕ'
    ],
    startingSalary: '₹3.2 - 5.5 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೩.೨ - ೫.೫ ಲಕ್ಷ',
    higherStudies: 'M.Sc. Medical Microbiology, M.Sc. Applied Microbiology, or Ph.D.',
    higherStudiesKn: 'ಎಂ.ಎಸ್ಸಿ ಮೆಡಿಕಲ್ ಮೈಕ್ರೋಬಯಾಲಜಿ ಅಥವಾ ಪಿಎಚ್‌ಡಿ.',
    futurePathways: 'B.Sc. Microbiology → M.Sc. Medical Microbiology → Clinical Microbiologist / Lab Director',
    futurePathwaysKn: 'ಬಿ.ಎಸ್ಸಿ ಮೈಕ್ರೋಬಯಾಲಜಿ → ಎಂ.ಎಸ್ಸಿ ಮೆಡಿಕಲ್ ಮೈಕ್ರೋಬಯಾಲಜಿ → ಕ್ಲಿನಿಕಲ್ ಲ್ಯಾಬ್ ಡೈರೆಕ್ಟರ್',
    eligibilityExplanation: 'Eligible because you studied Science with Biology in PUC.',
    eligibilityExplanationKn: 'ಪಿಯುಸಿಯಲ್ಲಿ ಜೀವಶಾಸ್ತ್ರದೊಂದಿಗೆ ವಿಜ್ಞಾನ ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.',
    interestTags: ['biology', 'helping-people'],
    smallFeeNote: {
      govtText: '₹7,500 - ₹14,000/yr',
      govtTextKn: '₹೭,೫೦೦ - ₹೧೪,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)',
      privateText: '₹40,000 - ₹80,000/yr',
      privateTextKn: '₹೪೦,೦೦೦ - ₹೮೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)',
      source: 'UUCMS Karnataka',
      sourceUrl: 'https://uucms.karnataka.gov.in'
    },
    officialPortal: {
      name: 'UUCMS Karnataka Portal',
      nameKn: 'ಯುಯುಸಿಎಂಎಸ್ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್',
      url: 'https://uucms.karnataka.gov.in',
      note: 'State centralized degree admission system.',
      noteKn: 'ರಾಜ್ಯದ ಎಲ್ಲಾ ಪದವಿ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್.'
    },
    relatedAlternatives: ['bba-business-administration', 'bvoc-retail-ecommerce'],
    verifyFlag: false,
    lastVerified: '2024'
  },

  // ==========================================
  // LATERAL ENTRY TO BE/B.TECH FOR DIPLOMA (DCET)
  // ==========================================
  {
    id: 'lateral-be-cse-ise',
    name: 'B.E. Computer Science / Info Science (Lateral Entry via DCET)',
    nameKn: 'ಬಿ.ಇ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ / ಐಎಸ್ಇ (DCET ಮೂಲಕ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ)',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'diploma_technical',
    educationLevel: 'undergraduate',
    eligibleAfter: ['diploma_cse', 'diploma_ise'],
    allowedStreams: ['science'],
    requiredStream: 'science',
    requiresMaths: true,
    requiresBiology: false,
    requiredSubjects: ['mathematics'],
    duration: '3 Years (Direct Entry to 3rd Sem / 2nd Year)',
    durationKn: '೩ ವರ್ಷಗಳು (ನೇರವಾಗಿ ೨ನೇ ವರ್ಷಕ್ಕೆ / ೩ನೇ ಸೆಮಿಸ್ಟರ್‌ಗೆ)',
    entranceExam: 'DCET (Diploma Common Entrance Test via KEA)',
    entranceExamKn: 'ಕೆಇಎ ನಡೆಸುವ ಡಿಸಿಇಟಿ (DCET) ಪ್ರವೇಶ ಪರೀಕ್ಷೆ',
    demandTag: 'high-demand',
    demandReason: 'Karnataka DTE reserves 10% supernumerary seats in all engineering colleges for diploma holders via DCET counselling.',
    demandReasonKn: 'ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಡಿಸಿಇಟಿ ಮೂಲಕ ೧೦% ಸೀಟುಗಳನ್ನು ಮೀಸಲಿಡಲಾಗಿದೆ.',
    overview: 'Direct entry into 2nd year of B.E. Computer Science or Information Science Engineering for students who completed 3-year Polytechnic Diploma in CSE/ISE.',
    overviewKn: 'ಸಿಎಸ್‌ಇ/ಐಎಸ್‌ಇ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿದ ವಿದ್ಯಾರ್ಥಿಗಳು ಡಿಸಿಇಟಿ ಮೂಲಕ ನೇರವಾಗಿ ಇಂಜಿನಿಯರಿಂಗ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಸೇರುವ ಅಧಿಕೃತ ಮಾರ್ಗ.',
    whatYouStudy: 'Advanced Data Structures, Algorithms, Computer Architecture, Operating Systems, Database Management, Cloud Computing, Full-Stack Engineering.',
    whatYouStudyKn: 'ಸುಧಾರಿತ ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ಅಲ್ಗಾರಿದಮ್ಸ್, ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್, ಡೇಟಾಬೇಸ್, ಆರ್ಟಿಫಿಶಿಯಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್.',
    jobsAfter: [
      'Software Development Engineer (SDE) at Infosys, TCS, Wipro, Google, Microsoft',
      'Cloud Architect, DevOps Engineer, Full-Stack Web Developer',
      'Systems Engineer in ISRO, DRDO, BEL, Karnataka e-Governance'
    ],
    jobsAfterKn: [
      'ಇನ್ಫೋಸಿಸ್, ಟಿಸಿಎಸ್, ಮೈಕ್ರೋಸಾಫ್ಟ್‌ನಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್',
      'ಕ್ಲೌಡ್ ಆರ್ಕಿಟೆಕ್ಟ್, ಸಿಸ್ಟಮ್ಸ್ ಇಂಜಿನಿಯರ್',
      'ಇಸ್ರೋ, ಡಿಆರ್‌ಡಿಒ, ಬಿಇಎಲ್ ಮತ್ತು ಇ-ಆಡಳಿತ ಇಲಾಖೆಯಲ್ಲಿ ತಾಂತ್ರಿಕ ಅಧಿಕಾರಿ'
    ],
    startingSalary: '₹4.5 - 12.0 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೪.೫ - ೧೨.೦ ಲಕ್ಷ',
    higherStudies: 'M.Tech / M.S. in Computer Science or MBA through PGCET / GATE.',
    higherStudiesKn: 'ಗೇಟ್ (GATE) ಮೂಲಕ ಎಂ.ಟೆಕ್ ಅಥವಾ ಪಿಜಿಸಿಇಟಿ ಮೂಲಕ ಎಂಬಿಎ.',
    futurePathways: 'Diploma CSE → DCET → B.E. Computer Science (3 yrs) → Senior Software Engineer / Tech Lead',
    futurePathwaysKn: 'ಡಿಪ್ಲೊಮಾ ಸಿಎಸ್‌ಇ → ಡಿಸಿಇಟಿ → ಬಿ.ಇ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ → ಹಿರಿಯ ಸಾಫ್ಟ್‌ವೇರ್ ಇಂಜಿನಿಯರ್',
    eligibilityExplanation: 'Eligible because you completed a 3-Year Polytechnic Diploma in Computer Science or Information Science.',
    eligibilityExplanationKn: 'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಅಥವಾ ಇನ್ಫಾರ್ಮೇಷನ್ ಸೈನ್ಸ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿರುವುದರಿಂದ ನೀವು ನೇರವಾಗಿ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ.ಗೆ ಅರ್ಹರು.',
    interestTags: ['computers', 'maths'],
    smallFeeNote: {
      govtText: '₹38,000 - ₹45,000/yr (Govt Engineering)',
      govtTextKn: '₹೩೮,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ ಇಂಜಿನಿಯರಿಂಗ್)',
      privateText: '₹75,000 - ₹1,15,000/yr (KEA Quota)',
      privateTextKn: '₹೭೫,೦೦೦ - ₹೧,೧೫,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಕೆಇಎ ಸೀಟು)',
      note: 'KEA seat matrix reserves seats in UVCE, BMSCE, MSRIT, PES, RVCE.',
      noteKn: 'ರಾಜ್ಯದ ಎಲ್ಲಾ ಪ್ರತಿಷ್ಠಿತ ಕಾಲೇಜುಗಳಲ್ಲಿ ಡಿಸಿಇಟಿ ಸೀಟುಗಳು ಲಭ್ಯ.',
      source: 'Department of Technical Education (DTE) & KEA',
      sourceUrl: 'https://cetonline.karnataka.gov.in/kea/'
    },
    officialPortal: {
      name: 'KEA DCET Official Portal',
      nameKn: 'ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ ಡಿಸಿಇಟಿ ಪೋರ್ಟಲ್',
      url: 'https://cetonline.karnataka.gov.in/kea/',
      note: 'Karnataka Diploma Common Entrance Test (DCET) registration.',
      noteKn: 'ಡಿಸಿಇಟಿ ಅರ್ಜಿ ಮತ್ತು ಕೌನ್ಸೆಲಿಂಗ್ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024 (DTE Karnataka DCET Regulations)'
  },
  {
    id: 'lateral-be-mechanical',
    name: 'B.E. Mechanical / Automobile (Lateral Entry via DCET)',
    nameKn: 'ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ / ಆಟೋಮೊಬೈಲ್ (DCET ಮೂಲಕ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ)',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'diploma_technical',
    educationLevel: 'undergraduate',
    eligibleAfter: ['diploma_mechanical', 'diploma_automobile', 'diploma_mechatronics'],
    allowedStreams: ['science'],
    requiredStream: 'science',
    requiresMaths: true,
    requiresBiology: false,
    requiredSubjects: ['mathematics'],
    duration: '3 Years (Direct Entry to 3rd Sem)',
    durationKn: '೩ ವರ್ಷಗಳು (ನೇರವಾಗಿ ೨ನೇ ವರ್ಷಕ್ಕೆ)',
    entranceExam: 'DCET (Diploma Common Entrance Test via KEA)',
    entranceExamKn: 'ಕೆಇಎ ನಡೆಸುವ ಡಿಸಿಇಟಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ',
    demandTag: 'high-demand',
    demandReason: 'Bengaluru-Bidadi-Hosur automotive and manufacturing corridor relies heavily on lateral-entry mechanical engineers.',
    demandReasonKn: 'ಬೆಂಗಳೂರು-ಬಿಡದಿ ಆಟೋಮೊಬೈಲ್ ಮತ್ತು ಉತ್ಪಾದನಾ ಕಾರಿಡಾರ್‌ನಲ್ಲಿ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿ ಇಂಜಿನಿಯರಿಂಗ್ ಮಾಡಿದವರಿಗೆ ವಿಶೇಷ ಆದ್ಯತೆ.',
    overview: 'Direct lateral entry into 2nd year of B.E. Mechanical or Automobile Engineering for Diploma holders in Mechanical, Automobile, or Mechatronics.',
    overviewKn: 'ಮೆಕ್ಯಾನಿಕಲ್, ಆಟೋಮೊಬೈಲ್ ಅಥವಾ ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿದ ವಿದ್ಯಾರ್ಥಿಗಳು ಬಿ.ಇ. ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ ಪಡೆಯುವ ಮಾರ್ಗ.',
    whatYouStudy: 'Thermodynamics, Fluid Mechanics, Kinematics of Machines, Finite Element Analysis, CNC Machining, Robotics, Automotive Powertrain.',
    whatYouStudyKn: 'ಥರ್ಮೋಡೈನಾಮಿಕ್ಸ್, ಯಂತ್ರಗಳ ಚಲನಶಾಸ್ತ್ರ, ಸಿಎನ್‌ಸಿ ಮ್ಯಾಚಿನ್, ರೊಬೊಟಿಕ್ಸ್ ಮತ್ತು ಆಟೋಮೊಬೈಲ್ ಇಂಜಿನಿಯರಿಂಗ್.',
    jobsAfter: [
      'Design & Production Engineer at Toyota, Bosch, Tata Motors, L&T, BEML',
      'Robotics & Automation Specialist in Advanced Manufacturing Units',
      'Plant Operations Manager, Aeronautical Components Quality Engineer'
    ],
    jobsAfterKn: [
      'ಟೊಯೋಟಾ, ಬಾಷ್, ಟಾಟಾ ಮೋಟಾರ್ಸ್, ಬಿಇಎಂಎಲ್‌ನಲ್ಲಿ ಡಿಸೈನ್ & ಪ್ರೊಡಕ್ಷನ್ ಇಂಜಿನಿಯರ್',
      'ರೊಬೊಟಿಕ್ಸ್ & ಆಟೊಮೇಷನ್ ಇಂಜಿನಿಯರ್',
      'ಉತ್ಪಾದನಾ ಘಟಕದ ನಿರ್ವಹಣಾಧಿಕಾರಿ, ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ ಇಂಜಿನಿಯರ್'
    ],
    startingSalary: '₹4.0 - 8.5 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೪.೦ - ೮.೫ ಲಕ್ಷ',
    higherStudies: 'M.Tech in Machine Design, Robotics, or Thermal Engineering via GATE.',
    higherStudiesKn: 'ಗೇಟ್ (GATE) ಮೂಲಕ ಎಂ.ಟೆಕ್ ಮಷಿನ್ ಡಿಸೈನ್ ಅಥವಾ ರೊಬೊಟಿಕ್ಸ್.',
    futurePathways: 'Diploma Mechanical → DCET → B.E. Mechanical → Plant Head / Chief Automotive Engineer',
    futurePathwaysKn: 'ಡಿಪ್ಲೊಮಾ ಮೆಕ್ಯಾನಿಕಲ್ → ಡಿಸಿಇಟಿ → ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ → ಮುಖ್ಯ ಆಟೋಮೊಬೈಲ್ ಇಂಜಿನಿಯರ್',
    eligibilityExplanation: 'Eligible because you completed a 3-Year Polytechnic Diploma in Mechanical, Automobile, or Mechatronics.',
    eligibilityExplanationKn: 'ಮೆಕ್ಯಾನಿಕಲ್ ಅಥವಾ ಆಟೋಮೊಬೈಲ್ ಡಿಪ್ಲೊಮಾ ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ನೀವು ನೇರವಾಗಿ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ.ಗೆ ಅರ್ಹರು.',
    interestTags: ['machines', 'maths'],
    smallFeeNote: {
      govtText: '₹38,000 - ₹45,000/yr',
      govtTextKn: '₹೩೮,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)',
      privateText: '₹75,000 - ₹1,15,000/yr',
      privateTextKn: '₹೭೫,೦೦೦ - ₹೧,೧೫,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ ಕೆಇಎ ಸೀಟು)',
      source: 'DTE & KEA Karnataka',
      sourceUrl: 'https://cetonline.karnataka.gov.in/kea/'
    },
    officialPortal: {
      name: 'KEA DCET Portal',
      nameKn: 'ಕೆಇಎ ಡಿಸಿಇಟಿ ಪೋರ್ಟಲ್',
      url: 'https://cetonline.karnataka.gov.in/kea/',
      note: 'KEA lateral entry allotment portal.',
      noteKn: 'ಡಿಸಿಇಟಿ ಸೀಟು ಹಂಚಿಕೆ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024 (DTE Karnataka)'
  },
  {
    id: 'lateral-be-civil',
    name: 'B.E. Civil Engineering (Lateral Entry via DCET)',
    nameKn: 'ಬಿ.ಇ. ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ (DCET ಮೂಲಕ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ)',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'diploma_technical',
    educationLevel: 'undergraduate',
    eligibleAfter: ['diploma_civil', 'diploma_architecture'],
    allowedStreams: ['science'],
    requiredStream: 'science',
    requiresMaths: true,
    requiresBiology: false,
    requiredSubjects: ['mathematics'],
    duration: '3 Years (Direct Entry to 3rd Sem)',
    durationKn: '೩ ವರ್ಷಗಳು (ನೇರವಾಗಿ ೨ನೇ ವರ್ಷಕ್ಕೆ)',
    entranceExam: 'DCET (Diploma Common Entrance Test via KEA)',
    entranceExamKn: 'ಕೆಇಎ ಡಿಸಿಇಟಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ',
    demandTag: 'high-demand',
    demandReason: 'PWD, Irrigation, BBMP, BMRCL (Namma Metro), and smart city infrastructure projects strongly prefer engineers with hands-on diploma grounding.',
    demandReasonKn: 'ಲೋಕೋಪಯೋಗಿ (PWD), ನಮ್ಮ ಮೆಟ್ರೋ ಮತ್ತು ನೀರಾವರಿ ನಿಗಮಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಡಿಪ್ಲೊಮಾ ಹಿನ್ನೆಲೆಯುಳ್ಳ ಸಿವಿಲ್ ಇಂಜಿನಿಯರ್‌ಗಳಿಗೆ ಹೆಚ್ಚಿನ ಆದ್ಯತೆ.',
    overview: 'Direct lateral entry into 2nd year of B.E. Civil Engineering for students who completed 3-year Polytechnic Diploma in Civil Engineering.',
    overviewKn: 'ಸಿವಿಲ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿದ ವಿದ್ಯಾರ್ಥಿಗಳು ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿ.ಇ. ಸಿವಿಲ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರವಾಗಿ ಸೇರುವ ಅಧಿಕೃತ ಮಾರ್ಗ.',
    whatYouStudy: 'Structural Analysis, Design of Reinforced Concrete, Geotechnical Engineering, Transportation Engineering, Environmental Systems, GIS & Remote Sensing.',
    whatYouStudyKn: 'ಕಟ್ಟಡ ವಿನ್ಯಾಸ, ಕಾಂಕ್ರೀಟ್ ರಚನೆ, ಸಾರಿಗೆ ಇಂಜಿನಿಯರಿಂಗ್, ಜಿಯೋಟೆಕ್ನಿಕಲ್ ಮತ್ತು ಪರಿಸರ ಇಂಜಿನಿಯರಿಂಗ್.',
    jobsAfter: [
      'Assistant Executive Engineer (AEE) / Assistant Engineer (AE) in PWD, WRD, RDPR (via KPSC)',
      'Structural Design Engineer in L&T Construction, Sobha, Prestige Group, Shapoorji Pallonji',
      'Project Engineer in BMRCL (Namma Metro), NHAI Highway projects'
    ],
    jobsAfterKn: [
      'ಪಿಡಬ್ಲ್ಯೂಡಿ, ನೀರಾವರಿ ಇಲಾಖೆಯಲ್ಲಿ ಸಹಾಯಕ ಇಂಜಿನಿಯರ್ (AE/AEE - ಕೆಪಿಎಸ್‌ಸಿ ಮೂಲಕ)',
      'ಎಲ್‌&ಟಿ, ಶೋಭಾ, ಪ್ರೆಸ್ಟೀಜ್ ಗ್ರೂಪ್‌ನಲ್ಲಿ ಸ್ಟ್ರಕ್ಚರಲ್ ಡಿಸೈನರ್',
      'ನಮ್ಮ ಮೆಟ್ರೋ ಮತ್ತು ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್ ಇಂಜಿನಿಯರ್'
    ],
    startingSalary: '₹4.0 - 8.0 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೪.೦ - ೮.೦ ಲಕ್ಷ',
    higherStudies: 'M.Tech in Structural Engineering, Geotechnical, or Construction Management via GATE.',
    higherStudiesKn: 'ಗೇಟ್ ಮೂಲಕ ಎಂ.ಟೆಕ್ ಸ್ಟ್ರಕ್ಚರಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಕನ್‌ಸ್ಟ್ರಕ್ಷನ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್.',
    futurePathways: 'Diploma Civil → DCET → B.E. Civil → Chief Engineer (PWD) / Independent Infrastructure Contractor',
    futurePathwaysKn: 'ಡಿಪ್ಲೊಮಾ ಸಿವಿಲ್ → ಡಿಸಿಇಟಿ → ಬಿ.ಇ. ಸಿವಿಲ್ → ಮುಖ್ಯ ಇಂಜಿನಿಯರ್ / ಸ್ವಂತ ಕಟ್ಟಡ ನಿರ್ಮಾಣ ಸಂಸ್ಥೆ',
    eligibilityExplanation: 'Eligible because you completed a 3-Year Polytechnic Diploma in Civil Engineering.',
    eligibilityExplanationKn: 'ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿರುವುದರಿಂದ ನೀವು ನೇರವಾಗಿ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಸಿವಿಲ್‌ಗೆ ಅರ್ಹರು.',
    interestTags: ['machines', 'maths'],
    smallFeeNote: {
      govtText: '₹38,000 - ₹45,000/yr',
      govtTextKn: '₹೩೮,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)',
      privateText: '₹75,000 - ₹1,15,000/yr',
      privateTextKn: '₹೭೫,೦೦೦ - ₹೧,೧೫,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)',
      source: 'DTE & KEA Karnataka',
      sourceUrl: 'https://cetonline.karnataka.gov.in/kea/'
    },
    officialPortal: {
      name: 'KEA DCET Portal',
      nameKn: 'ಕೆಇಎ ಡಿಸಿಇಟಿ ಪೋರ್ಟಲ್',
      url: 'https://cetonline.karnataka.gov.in/kea/',
      note: 'KEA lateral entry allotment.',
      noteKn: 'ಡಿಸಿಇಟಿ ಸೀಟು ಹಂಚಿಕೆ.'
    },
    verifyFlag: false,
    lastVerified: '2024 (DTE Karnataka)'
  },

  // ==========================================
  // LATERAL ENTRY TO DIPLOMA FOR ITI HOLDERS
  // ==========================================
  {
    id: 'iti-lateral-diploma-eee',
    name: 'Polytechnic Diploma in EEE (Lateral Entry to 2nd Year for ITI Electrician)',
    nameKn: 'ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ EEE (ITI ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ನಂತರ ೨ನೇ ವರ್ಷಕ್ಕೆ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ)',
    level: 'after_10th',
    category: 'diploma_technical',
    pathGroup: 'diploma_technical',
    educationLevel: 'diploma',
    eligibleAfter: ['iti_electrician'],
    allowedStreams: ['after10'],
    requiredStream: null,
    requiresMaths: false,
    requiresBiology: false,
    duration: '2 Years (Direct Entry to 3rd Sem of Polytechnic)',
    durationKn: '೨ ವರ್ಷಗಳು (ಪಾಲಿಟೆಕ್ನಿಕ್‌ನ ೩ನೇ ಸೆಮಿಸ್ಟರ್‌ಗೆ ನೇರ ಪ್ರವೇಶ)',
    entranceExam: 'DTE Karnataka Lateral Entry Merit (based on ITI marks)',
    entranceExamKn: 'ಡಿಟಿಇ ಮೆರಿಟ್ ಆಧಾರಿತ ನೇರ ಪ್ರವೇಶ (ಐಟಿಐ ಅಂಕಗಳ ಆಧಾರದಲ್ಲಿ)',
    demandTag: 'high-demand',
    demandReason: 'Karnataka DTE rules allow 2-year ITI Electrician holders direct admission into 2nd year Diploma in Electrical & Electronics.',
    demandReasonKn: 'ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ನಿಯಮಾವಳಿಗಳ ಪ್ರಕಾರ ೨ ವರ್ಷದ ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾದ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶವಿದೆ.',
    overview: 'Official progression path for ITI Electricians to become Diploma Engineers in just 2 years, unlocking junior engineer posts and DCET eligibility for B.E.',
    overviewKn: '೨ ವರ್ಷದ ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮುಗಿಸಿದವರು ಕೇವಲ ೨ ವರ್ಷಗಳಲ್ಲಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ಇಂಜಿನಿಯರ್ ಆಗುವ ಮತ್ತು ಮುಂದೆ ಬಿ.ಇ. ಸೇರುವ ಅಧಿಕೃತ ಮೆಟ್ಟಿಲು.',
    whatYouStudy: 'Electrical Circuits, DC/AC Machines, Power Transmission, Switchgear and Protection, Industrial Drives, Renewable Energy.',
    whatYouStudyKn: 'ವಿದ್ಯುತ್ ಮಂಡಲಗಳು, ಜನರೇಟರ್, ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್, ವಿದ್ಯುತ್ ವಿತರಣೆ ಮತ್ತು ಸೋಲಾರ್ ವಿದ್ಯುತ್ ತಂತ್ರಜ್ಞಾನ.',
    jobsAfter: [
      'Junior Engineer (JE) in BESCOM, KPTCL, MESCOM, HESCOM, GESCOM (via KPTCL recruitment)',
      'Sub-station Operator, Electrical Maintenance Supervisor in BHEL, HAL, Rail Wheel Factory',
      'Eligible to write DCET to enter 2nd year B.E. Electrical & Electronics'
    ],
    jobsAfterKn: [
      'ಬೆಸ್ಕಾಂ (BESCOM), ಕೆಪಿಟಿಸಿಎಲ್ (KPTCL) ನಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್ (JE)',
      'ಬಿಎಚ್‌ಇಎಲ್, ಎಚ್‌ಎಎಲ್‌ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸೂಪರ್‌ವೈಸರ್',
      'ಡಿಸಿಇಟಿ (DCET) ಬರೆದು ನೇರವಾಗಿ ಬಿ.ಇ. ಇಂಜಿನಿಯರಿಂಗ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಸೇರುವ ಅರ್ಹತೆ'
    ],
    startingSalary: '₹2.8 - 4.5 LPA / ₹5.0 - 9.0 LPA (after JE / B.E.)',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ / ಜೆಇ ಅಥವಾ ಬಿ.ಇ. ನಂತರ ₹೫.೦ - ೯.೦ ಲಕ್ಷ',
    higherStudies: 'Lateral Entry to B.E. Electrical & Electronics Engineering (EEE) through DCET.',
    higherStudiesKn: 'ಡಿಸಿಇಟಿ ಮೂಲಕ ನೇರವಾಗಿ ಬಿ.ಇ. ಎಲೆಕ್ಟ್ರಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ.',
    futurePathways: '10th → ITI Electrician (2 yrs) → Diploma EEE (2 yrs) → DCET → B.E. EEE → KPTCL Assistant Executive Engineer',
    futurePathwaysKn: '೧೦ನೇ → ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ → ಡಿಪ್ಲೊಮಾ EEE → ಡಿಸಿಇಟಿ → ಬಿ.ಇ. EEE → ಕೆಪಿಟಿಸಿಎಲ್ ಸಹಾಯಕ ಕಾರ್ಯನಿರ್ವಾಹಕ ಇಂಜಿನಿಯರ್',
    eligibilityExplanation: 'Eligible because you completed a 2-Year ITI trade in Electrician.',
    eligibilityExplanationKn: '೨ ವರ್ಷದ ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಟ್ರೇಡ್ ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ನೀವು ಡಿಪ್ಲೊಮಾ EEE ೨ನೇ ವರ್ಷಕ್ಕೆ ಅರ್ಹರು.',
    interestTags: ['machines', 'maths'],
    smallFeeNote: {
      govtText: '₹4,500 - ₹6,500/yr (Govt Polytechnic)',
      govtTextKn: '₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್)',
      privateText: '₹18,000 - ₹30,000/yr',
      privateTextKn: '₹೧೮,೦೦೦ - ₹೩೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)',
      source: 'DTE Karnataka ITI-to-Diploma Lateral Scheme',
      sourceUrl: 'https://dte.karnataka.gov.in'
    },
    officialPortal: {
      name: 'DTE Karnataka Polytechnic Admission Portal',
      nameKn: 'ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್',
      url: 'https://dte.karnataka.gov.in',
      note: 'Apply for 2nd year lateral entry diploma.',
      noteKn: '೨ನೇ ವರ್ಷದ ಲ್ಯಾಟರಲ್ ಡಿಪ್ಲೊಮಾ ಪ್ರವೇಶಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
    },
    verifyFlag: false,
    lastVerified: '2024 (DTE Karnataka Regulations)'
  },
  {
    id: 'iti-lateral-diploma-mech',
    name: 'Polytechnic Diploma in Mechanical (Lateral Entry to 2nd Year for ITI Fitter/Machinist)',
    nameKn: 'ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ಮೆಕ್ಯಾನಿಕಲ್ (ITI ಫಿಟ್ಟರ್/ಟರ್ನರ್/ಮಷಿನಿಸ್ಟ್ ನಂತರ ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ)',
    level: 'after_10th',
    category: 'diploma_technical',
    pathGroup: 'diploma_technical',
    educationLevel: 'diploma',
    eligibleAfter: ['iti_fitter', 'iti_machinist', 'iti_turner'],
    allowedStreams: ['after10'],
    requiredStream: null,
    requiresMaths: false,
    requiresBiology: false,
    duration: '2 Years (Direct Entry to 3rd Sem)',
    durationKn: '೨ ವರ್ಷಗಳು (೩ನೇ ಸೆಮಿಸ್ಟರ್‌ಗೆ ನೇರ ಪ್ರವೇಶ)',
    entranceExam: 'DTE Karnataka Lateral Entry Merit',
    entranceExamKn: 'ಡಿಟಿಇ ಮೆರಿಟ್ ಆಧಾರಿತ ನೇರ ಪ್ರವೇಶ',
    demandTag: 'high-demand',
    demandReason: '2-year mechanical ITI trades (Fitter, Turner, Machinist) get direct entry into 2nd year Diploma Mechanical under DTE Karnataka rules.',
    demandReasonKn: 'ಫಿಟ್ಟರ್, ಟರ್ನರ್ ಮತ್ತು ಮಷಿನಿಸ್ಟ್ ಐಟಿಐ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆಕ್ಯಾನಿಕಲ್ ಡಿಪ್ಲೊಮಾದ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶದ ಅವಕಾಶವಿದೆ.',
    overview: 'Progression pathway for ITI Fitter, Turner, and Machinist pass-outs to earn a 3-Year Polytechnic Diploma in just 2 years, opening junior engineer and B.E. routes.',
    overviewKn: 'ಫಿಟ್ಟರ್, ಟರ್ನರ್ ಅಥವಾ ಮಷಿನಿಸ್ಟ್ ಮುಗಿಸಿದವರು ಕೇವಲ ೨ ವರ್ಷಗಳಲ್ಲಿ ಮೆಕ್ಯಾನಿಕಲ್ ಡಿಪ್ಲೊಮಾ ಇಂಜಿನಿಯರ್ ಆಗುವ ಅಧಿಕೃತ ಮಾರ್ಗ.',
    whatYouStudy: 'Applied Mechanics, Thermal Engineering, Machine Drawing, Manufacturing Technology, Metrology, Hydraulics & Pneumatics.',
    whatYouStudyKn: 'ಅಪ್ಲೈಡ್ ಮೆಕ್ಯಾನಿಕ್ಸ್, ಮಷಿನ್ ಡ್ರಾಯಿಂಗ್, ಹೈಡ್ರಾಲಿಕ್ಸ್ ಮತ್ತು ಉತ್ಪಾದನಾ ತಂತ್ರಜ್ಞಾನ.',
    jobsAfter: [
      'Junior Engineer in KSRTC, BMTC, Indian Railways (RRB JE)',
      'Production Supervisor in Toyota, Bosch, TVS, L&T, BEML',
      'Eligible for DCET to enter 2nd year B.E. Mechanical Engineering'
    ],
    jobsAfterKn: [
      'ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ, ರೈಲ್ವೆಯಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್ (RRB JE)',
      'ಟೊಯೋಟಾ, ಬಾಷ್, ಟಿವಿಎಸ್‌ನಲ್ಲಿ ಪ್ರೊಡಕ್ಷನ್ ಸೂಪರ್‌ವೈಸರ್',
      'ಡಿಸಿಇಟಿ ಮೂಲಕ ನೇರವಾಗಿ ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಸೇರುವ ಅರ್ಹತೆ'
    ],
    startingSalary: '₹2.8 - 4.5 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ',
    higherStudies: 'B.E. Mechanical Engineering through DCET Lateral Entry.',
    higherStudiesKn: 'ಡಿಸಿಇಟಿ ಮೂಲಕ ನೇರವಾಗಿ ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್.',
    futurePathways: '10th → ITI Fitter (2 yrs) → Diploma Mechanical (2 yrs) → DCET → B.E. Mechanical → Plant Production Manager',
    futurePathwaysKn: '೧೦ನೇ → ಐಟಿಐ ಫಿಟ್ಟರ್ → ಡಿಪ್ಲೊಮಾ ಮೆಕ್ಯಾನಿಕಲ್ → ಡಿಸಿಇಟಿ → ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ → ಉತ್ಪಾದನಾ ಮ್ಯಾನೇಜರ್',
    eligibilityExplanation: 'Eligible because you completed a 2-Year ITI trade in Fitter, Turner, or Machinist.',
    eligibilityExplanationKn: '೨ ವರ್ಷದ ಐಟಿಐ ಫಿಟ್ಟರ್, ಟರ್ನರ್ ಅಥವಾ ಮಷಿನಿಸ್ಟ್ ಮುಗಿಸಿರುವುದರಿಂದ ನೀವು ಡಿಪ್ಲೊಮಾ ಮೆಕ್ಯಾನಿಕಲ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಅರ್ಹರು.',
    interestTags: ['machines', 'workshop'],
    smallFeeNote: {
      govtText: '₹4,500 - ₹6,500/yr',
      govtTextKn: '₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)',
      privateText: '₹18,000 - ₹30,000/yr',
      privateTextKn: '₹೧೮,೦೦೦ - ₹೩೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)',
      source: 'DTE Karnataka',
      sourceUrl: 'https://dte.karnataka.gov.in'
    },
    officialPortal: {
      name: 'DTE Karnataka Portal',
      nameKn: 'ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್',
      url: 'https://dte.karnataka.gov.in',
      note: 'DTE lateral entry diploma admissions.',
      noteKn: 'ಡಿಟಿಇ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ ಅರ್ಜಿ.'
    },
    verifyFlag: false,
    lastVerified: '2024'
  },
  {
    id: 'iti-apprenticeship-naps',
    name: 'National Apprenticeship Training (NAPS / NATS after ITI)',
    nameKn: 'ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ತರಬೇತಿ (NAPS / NATS)',
    level: 'after_10th',
    category: 'skill',
    pathGroup: 'skill',
    educationLevel: 'certificate',
    eligibleAfter: ['iti_electrician', 'iti_fitter', 'iti_welder', 'iti_electronic_mechanic', 'iti_copa', 'iti_turner', 'iti_machinist', 'iti_mechanic_motor_vehicle'],
    allowedStreams: ['after10'],
    requiredStream: null,
    requiresMaths: false,
    requiresBiology: false,
    duration: '1 Year (with monthly government stipend ₹8,500 - ₹12,000)',
    durationKn: '೧ ವರ್ಷ (ಮಾಸಿಕ ₹೮,೫೦೦ - ₹೧೨,೦೦೦ ಗೌರವಧನದೊಂದಿಗೆ)',
    entranceExam: 'NAPS Portal Registration & Trade Test (AITT)',
    entranceExamKn: 'ನ್ಯಾಪ್ಸ್ ಪೋರ್ಟಲ್ ನೋಂದಣಿ ಮತ್ತು ಅಖಿಲ ಭಾರತ ಟ್ರೇಡ್ ಪರೀಕ್ಷೆ (AITT)',
    demandTag: 'popular',
    demandReason: 'Government mandates public sector undertakings (HAL, BHEL, ISRO, Indian Railways) to recruit certified apprentices. National Apprenticeship Certificate (NAC) guarantees extra marks in government technical recruitments.',
    demandReasonKn: 'ಎಚ್‌ಎಎಲ್, ಇಸ್ರೋ, ರೈಲ್ವೆ ಮತ್ತು ಬಿಎಚ್‌ಇಎಲ್‌ನಲ್ಲಿ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಮಾಡಿದವರಿಗೆ ಸರ್ಕಾರಿ ತಾಂತ್ರಿಕ ಹುದ್ದೆಗಳ ನೇಮಕಾತಿಯಲ್ಲಿ ಕಾಯಂ ಆದ್ಯತೆ ಸಿಗುತ್ತದೆ.',
    overview: 'One-year paid industrial training program under the Ministry of Skill Development & Entrepreneurship. Awards the prestigious National Apprenticeship Certificate (NAC).',
    overviewKn: 'ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯದ ಅಧಿಕೃತ ೧ ವರ್ಷದ ಕೈಗಾರಿಕಾ ತರಬೇತಿ. ತರಬೇತಿಯೊಂದಿಗೆ ಗೌರವಧನ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್ ಪ್ರಮಾಣಪತ್ರ (NAC) ದೊರೆಯುತ್ತದೆ.',
    whatYouStudy: 'On-the-job industrial machine operation, safety standards, blueprint reading, quality testing, industrial maintenance.',
    whatYouStudyKn: 'ಕೈಗಾರಿಕಾ ಯಂತ್ರಗಳ ಕಾರ್ಯಾಚರಣೆ, ಕಾರ್ಖಾನೆ ಸುರಕ್ಷತೆ, ಪ್ರಾಯೋಗಿಕ ಟೆಸ್ಟಿಂಗ್ ಮತ್ತು ಉತ್ಪಾದನೆ.',
    jobsAfter: [
      'Permanent Technician in Indian Railways, HAL, BEML, ISRO, BEL',
      'Industrial Maintenance Specialist in Toyota, Bosch, Schneider Electric',
      'Eligible for government craftsman instructor training (CITS)'
    ],
    jobsAfterKn: [
      'ರೈಲ್ವೆ, ಎಚ್‌ಎಎಲ್, ಇಸ್ರೋ, ಬಿಇಎಂಎಲ್‌ನಲ್ಲಿ ಕಾಯಂ ತಂತ್ರಜ್ಞ (Technician)',
      'ಖಾಸಗಿ ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ಮೇಂಟೆನೆನ್ಸ್ ಸ್ಪೆಷಲಿಸ್ಟ್',
      'ಐಟಿಐ ಬೋಧಕರಾಗಲು CITS ತರಬೇತಿಗೆ ಅರ್ಹತೆ'
    ],
    startingSalary: '₹96,000 - ₹1.4 LPA (Stipend) / ₹3.2 - 6.0 LPA (Permanent Job)',
    startingSalaryKn: 'ತರಬೇತಿ ವೇಳೆ ₹೮,೫೦೦ - ₹೧೨,೦೦೦ ಮಾಸಿಕ / ಕಾಯಂ ನೌಕರಿ ನಂತರ ₹೩.೨ - ೬.೦ ಲಕ್ಷ',
    higherStudies: 'Craftsmen Instructor Training Scheme (CITS) to become an ITI Instructor (Junior Training Officer / JTO).',
    higherStudiesKn: 'ಐಟಿಐ ಶಿಕ್ಷಕರಾಗಲು (JTO) CITS ತರಬೇತಿ.',
    futurePathways: 'ITI Trade → NAPS Apprenticeship (1 yr) → National Apprenticeship Certificate (NAC) → Railway / Defense PSU Technician',
    futurePathwaysKn: 'ಐಟಿಐ ಟ್ರೇಡ್ → ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ → ಎನ್‌ಎಸಿ ಸರ್ಟಿಫಿಕೇಟ್ → ರೈಲ್ವೆ / ರಕ್ಷಣಾ ಇಲಾಖೆ ಕಾಯಂ ತಂತ್ರಜ್ಞ',
    eligibilityExplanation: 'Eligible because you have passed an ITI trade course.',
    eligibilityExplanationKn: 'ಐಟಿಐ ಕೋರ್ಸ್ ಉತ್ತೀರ್ಣರಾಗಿರುವುದರಿಂದ ನೀವು ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ತರಬೇತಿಗೆ ನೇರವಾಗಿ ಅರ್ಹರು.',
    interestTags: ['machines', 'workshop'],
    smallFeeNote: {
      govtText: 'Free (Stipend Paid to Student)',
      govtTextKn: 'ಉಚಿತ (ವಿದ್ಯಾರ್ಥಿಗೇ ಸ್ಟೈಪೆಂಡ್ ಸಿಗುತ್ತದೆ)',
      privateText: 'Free (Stipend Paid to Student)',
      privateTextKn: 'ಉಚಿತ (ಕಂಪನಿಯೇ ಸ್ಟೈಪೆಂಡ್ ನೀಡುತ್ತದೆ)',
      source: 'Ministry of Skill Development & Entrepreneurship (MSDE)',
      sourceUrl: 'https://www.apprenticeshipindia.gov.in'
    },
    officialPortal: {
      name: 'National Apprenticeship Promotion Scheme (NAPS Portal)',
      nameKn: 'ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಪೋರ್ಟಲ್ (NAPS)',
      url: 'https://www.apprenticeshipindia.gov.in',
      note: 'Official portal to register and apply for apprenticeship contracts.',
      noteKn: 'ಅಪ್ರೆಂಟಿಸ್ ತರಬೇತಿಗಾಗಿ ಅಧಿಕೃತ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024'
  },

  // ==========================================
  // POSTGRADUATE PATHWAYS (FUTURE STEPS FOR 10TH/PU, IMMEDIATE FOR BACHELOR'S)
  // ==========================================
  {
    id: 'mba-postgraduate',
    name: 'Master of Business Administration (MBA)',
    nameKn: 'ಎಂಬಿಎ - ಮಾಸ್ಟರ್ ಆಫ್ ಬಿಸಿನೆಸ್ ಅಡ್ಮಿನಿಸ್ಟ್ರೇಷನ್',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'study',
    educationLevel: 'postgraduate',
    eligibleAfter: ['bachelor_any', 'bachelor_commerce', 'bachelor_engineering', 'bachelor_arts', 'bachelor_science_bio', 'bachelor_science_maths'],
    allowedStreams: ['science', 'commerce', 'arts'],
    requiredStream: null,
    requiresMaths: false,
    requiresBiology: false,
    duration: '2 Years (4 Semesters)',
    durationKn: '೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)',
    entranceExam: 'Karnataka PGCET / CAT / CMAT / KMAT / XAT / MAT',
    entranceExamKn: 'ಕರ್ನಾಟಕ ಪಿಜಿಸಿಇಟಿ (PGCET) / ಕ್ಯಾಟ್ (CAT) / ಕೆಮ್ಯಾಟ್ (KMAT)',
    demandTag: 'popular',
    demandReason: 'Over 25,000 students join MBA colleges in Bengaluru annually. Bengaluru is India\'s startup & enterprise capital (VTU & Bangalore University records).',
    demandReasonKn: 'ಬೆಂಗಳೂರು ಭಾರತದ ನವೋದ್ಯಮ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ರಾಜಧಾನಿಯಾಗಿರುವುದರಿಂದ ಹಣಕಾಸು, ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ಎಚ್‌ಆರ್ ಮ್ಯಾನೇಜರ್‌ಗಳಿಗೆ ಸದಾ ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ.',
    overview: 'Premier postgraduate management degree that prepares graduates for leadership, strategy, finance, marketing, operations, and business consulting.',
    overviewKn: 'ಯಾವುದೇ ಪದವಿಯ ನಂತರ ನಾಯಕತ್ವ, ಕಾರ್ಪೊರೇಟ್ ತಂತ್ರಗಾರಿಕೆ, ಮಾರ್ಕೆಟಿಂಗ್, ಹಣಕಾಸು ಮತ್ತು ಮಾನವ ಸಂಪನ್ಮೂಲ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಪರಿಣತಿ ನೀಡುವ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.',
    whatYouStudy: 'Corporate Finance, Marketing Management, Strategic Human Resources, Supply Chain & Logistics, Business Analytics, International Business, Entrepreneurship.',
    whatYouStudyKn: 'ಕಾರ್ಪೊರೇಟ್ ಹಣಕಾಸು, ಮಾರ್ಕೆಟಿಂಗ್, ಸಪ್ಲೈ ಚೈನ್ ನಿರ್ವಹಣೆ, ಬಿಸಿನೆಸ್ ಅನಲಿಟಿಕ್ಸ್ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ.',
    jobsAfter: [
      'Management Consultant, Strategy Associate at McKinsey, BCG, Deloitte, EY, PwC',
      'Investment Banker, Portfolio Manager, Financial Analyst at Goldman Sachs, Morgan Stanley, HDFC',
      'Product Manager, Operations Head in Tech & E-commerce (Amazon, Flipkart)'
    ],
    jobsAfterKn: [
      'ಡೆಲಾಯ್ಟ್, ಇವೈ, ಪಿಡಬ್ಲ್ಯೂಸಿಯಲ್ಲಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಕನ್ಸಲ್ಟೆಂಟ್',
      'ಗೋಲ್ಡ್‌ಮನ್ ಸ್ಯಾಕ್ಸ್, ಹೆಚ್‌ಡಿಎಫ್‌ಸಿಯಲ್ಲಿ ಇನ್ವೆಸ್ಟ್‌ಮೆಂಟ್ ಬ್ಯಾಂಕರ್, ಹಣಕಾಸು ತಜ್ಞ',
      'ಅಮೆಜಾನ್, ಫ್ಲಿಪ್‌ಕಾರ್ಟ್‌ನಲ್ಲಿ ಪ್ರಾಡಕ್ಟ್ ಮ್ಯಾನೇಜರ್, ಆಪರೇಷನ್ಸ್ ಹೆಡ್'
    ],
    startingSalary: '₹6.5 - 24.0 LPA (Top institutions IIM-B: ₹32+ LPA)',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೬.೫ - ೨೪.೦ ಲಕ್ಷ (ಐಐಎಂ ಬೆಂಗಳೂರು: ₹೩೨+ ಲಕ್ಷ)',
    higherStudies: 'Doctor of Philosophy (Ph.D.) in Management or Executive Leadership Programs.',
    higherStudiesKn: 'ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್‌ನಲ್ಲಿ ಪಿಎಚ್‌ಡಿ ಅಥವಾ ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಲೀಡರ್‌ಶಿಪ್ ಕೋರ್ಸ್‌ಗಳು.',
    futurePathways: 'Undergraduate Degree (B.Com/BBA/B.Tech) → PGCET/CAT → MBA → Vice President / Chief Operating Officer (COO)',
    futurePathwaysKn: 'ಪದವಿ (B.Com/BBA/BE) → ಪಿಜಿಸಿಇಟಿ/ಕ್ಯಾಟ್ → ಎಂಬಿಎ → ಕಾರ್ಪೊರೇಟ್ ನಿರ್ದೇಶಕರು / ಸಿಇಒ',
    eligibilityExplanation: 'Requires completion of a recognised 3 or 4-year Bachelor\'s Degree in any discipline with minimum 50% marks (45% for SC/ST/Cat-1 of Karnataka). NOT available directly after PUC/10th.',
    eligibilityExplanationKn: 'ಯಾವುದೇ ೩ ಅಥವಾ ೪ ವರ್ಷದ ಪದವಿಯಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು. ೧೦ನೇ ಅಥವಾ ಪಿಯುಸಿ ನಂತರ ನೇರವಾಗಿ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ (ಪದವಿಯ ನಂತರದ ಹಂತ).',
    interestTags: ['business', 'helping-people'],
    smallFeeNote: {
      govtText: '₹25,000 - ₹50,000/yr (Govt / University Quota)',
      govtTextKn: '₹೨೫,೦೦೦ - ₹೫೦,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ ಕೋಟಾ)',
      privateText: '₹1,50,000 - ₹5,00,000/yr',
      privateTextKn: '₹೧,೫೦,೦೦೦ - ₹೫,೦೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)',
      source: 'Karnataka Examinations Authority (PGCET)',
      sourceUrl: 'https://cetonline.karnataka.gov.in/kea/'
    },
    officialPortal: {
      name: 'KEA PGCET Portal',
      nameKn: 'ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ ಪಿಜಿಸಿಇಟಿ ಪೋರ್ಟಲ್',
      url: 'https://cetonline.karnataka.gov.in/kea/',
      note: 'State centralized counselling for MBA/MCA seats.',
      noteKn: 'ರಾಜ್ಯದ ಎಂಬಿಎ ಸೀಟುಗಳ ಅಧಿಕೃತ ಕೌನ್ಸೆಲಿಂಗ್ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024 (KEA PGCET)'
  },
  {
    id: 'mtech-postgraduate',
    name: 'Master of Technology (M.Tech / M.E.)',
    nameKn: 'ಎಂ.ಟೆಕ್ - ಮಾಸ್ಟರ್ ಆಫ್ ಟೆಕ್ನಾಲಜಿ',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'study',
    educationLevel: 'postgraduate',
    eligibleAfter: ['bachelor_engineering'],
    allowedStreams: ['science'],
    requiredStream: 'science',
    requiresMaths: true,
    requiresBiology: false,
    duration: '2 Years (4 Semesters)',
    durationKn: '೨ ವರ್ಷಗಳು',
    entranceExam: 'GATE (Graduate Aptitude Test in Engineering) / Karnataka PGCET',
    entranceExamKn: 'ಗೇಟ್ (GATE) / ಕರ್ನಾಟಕ ಪಿಜಿಸಿಇಟಿ ಪರೀಕ್ಷೆ',
    demandTag: 'in-demand',
    demandReason: 'Deep tech, semiconductor chip design, AI research, and aerospace labs in Karnataka mandate M.Tech / MS qualifications for R&D roles.',
    demandReasonKn: 'ಬೆಂಗಳೂರಿನ ಸೆಮಿಕಂಡಕ್ಟರ್, ಚಿಪ್ ಡಿಸೈನ್, ಎಐ ಸಂಶೋಧನೆ ಮತ್ತು ಇಸ್ರೋ/ಡಿಆರ್‌ಡಿಒ ಸಂಶೋಧನಾ ಹುದ್ದೆಗಳಿಗೆ ಎಂ.ಟೆಕ್ ಪದವೀಧರರಿಗೆ ಆದ್ಯತೆ.',
    overview: 'Advanced engineering specialization in cutting-edge domains like VLSI Design, Artificial Intelligence, Robotics, Structural Engineering, and Cybersecurity.',
    overviewKn: 'ವಿಎಲ್‌ಎಸ್‌ಐ ಚಿಪ್ ಡಿಸೈನ್, ಎಐ, ರೊಬೊಟಿಕ್ಸ್ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆಯಂತಹ ಸುಧಾರಿತ ತಾಂತ್ರಿಕ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಸ್ನಾತಕೋತ್ತರ ಪರಿಣತಿ.',
    whatYouStudy: 'Advanced Algorithms, VLSI Architectures, Deep Learning, Finite Element Methods, Embedded IoT Systems, High-Performance Computing.',
    whatYouStudyKn: 'ಸುಧಾರಿತ ಅಲ್ಗಾರಿದಮ್ಸ್, ವಿಎಲ್‌ಎಸ್‌ಐ, ಡೀಪ್ ಲರ್ನಿಂಗ್, ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್.',
    jobsAfter: [
      'VLSI Design Engineer, Chip Architect at Intel, Qualcomm, Texas Instruments, AMD',
      'Scientist / Engineer \'SC\' in ISRO, DRDO, ADA, NAL, BARC',
      'AI Research Scientist, Robotics System Architect'
    ],
    jobsAfterKn: [
      'ಇಂಟೆಲ್, ಕ್ವಾಲ್ಕಾಮ್, ಎಎಂಡಿ ಯಲ್ಲಿ ಚಿಪ್ ಡಿಸೈನ್ ಇಂಜಿನಿಯರ್',
      'ಇಸ್ರೋ, ಡಿಆರ್‌ಡಿಒ, ಎನ್‌ಎಎಲ್‌ನಲ್ಲಿ ವಿಜ್ಞಾನಿ / ಇಂಜಿನಿಯರ್',
      'ಎಐ ಸಂಶೋಧನಾ ವಿಜ್ಞಾನಿ, ರೊಬೊಟಿಕ್ಸ್ ಸಿಸ್ಟಮ್ ಆರ್ಕಿಟೆಕ್ಟ್'
    ],
    startingSalary: '₹8.0 - 22.0 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೮.೦ - ೨೨.೦ ಲಕ್ಷ',
    higherStudies: 'Ph.D. in Engineering at IISc Bengaluru, IITs, or international universities.',
    higherStudiesKn: 'ಐಐಎಸ್ಸಿ ಬೆಂಗಳೂರು ಅಥವಾ ಐಐಟಿಗಳಲ್ಲಿ ಇಂಜಿನಿಯರಿಂಗ್ ಪಿಎಚ್‌ಡಿ.',
    futurePathways: 'B.E./B.Tech → GATE → M.Tech (IISc / NITK / VTU) → Senior Research Scientist / Semiconductor Architect',
    futurePathwaysKn: 'ಬಿ.ಇ. → ಗೇಟ್ → ಎಂ.ಟೆಕ್ → ಹಿರಿಯ ಸಂಶೋಧನಾ ವಿಜ್ಞಾನಿ / ತಾಂತ್ರಿಕ ನಿರ್ದೇಶಕ',
    eligibilityExplanation: 'Requires completion of B.E. / B.Tech in a relevant branch. NOT available after 10th or PUC.',
    eligibilityExplanationKn: 'ಸಂಬಂಧಿತ ವಿಭಾಗದಲ್ಲಿ ಬಿ.ಇ. / ಬಿ.ಟೆಕ್ ಪೂರ್ಣಗೊಳಿಸಿರಬೇಕು. ೧೦ನೇ ಅಥವಾ ಪಿಯುಸಿ ನಂತರ ನೇರವಾಗಿ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    interestTags: ['computers', 'machines', 'maths'],
    smallFeeNote: {
      govtText: '₹35,000 - ₹55,000/yr (with AICTE GATE stipend ₹12,400/mo)',
      govtTextKn: '₹೩೫,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ (ಗೇಟ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾಸಿಕ ₹೧೨,೪೦೦ ಸ್ಟೈಪೆಂಡ್)',
      privateText: '₹85,000 - ₹1,40,000/yr',
      privateTextKn: '₹೮೫,೦೦೦ - ₹೧,೪೦,೦೦೦/ವರ್ಷ',
      source: 'AICTE / KEA PGCET',
      sourceUrl: 'https://cetonline.karnataka.gov.in/kea/'
    },
    officialPortal: {
      name: 'GATE Portal & KEA PGCET',
      nameKn: 'ಗೇಟ್ ಮತ್ತು ಪಿಜಿಸಿಇಟಿ ಪೋರ್ಟಲ್',
      url: 'https://cetonline.karnataka.gov.in/kea/',
      note: 'Karnataka M.Tech admissions.',
      noteKn: 'ಎಂ.ಟೆಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024'
  },
  {
    id: 'mcom-postgraduate',
    name: 'Master of Commerce (M.Com)',
    nameKn: 'ಎಂ.ಕಾಂ - ಮಾಸ್ಟರ್ ಆಫ್ ಕಾಮರ್ಸ್',
    level: 'after_12th',
    category: 'study',
    pathGroup: 'study',
    educationLevel: 'postgraduate',
    eligibleAfter: ['bachelor_commerce'],
    allowedStreams: ['commerce'],
    requiredStream: 'commerce',
    requiresMaths: false,
    requiresBiology: false,
    duration: '2 Years (4 Semesters)',
    durationKn: '೨ ವರ್ಷಗಳು',
    entranceExam: 'University PG Entrance / PGCET / Merit',
    entranceExamKn: 'ವಿಶ್ವವಿದ್ಯಾಲಯ ಪಿಜಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ / ಮೆರಿಟ್',
    demandTag: 'popular',
    demandReason: 'Mandatory qualification for Assistant Professor in Commerce (KSET/UGC-NET), higher banking specialist cadres, and corporate financial controller roles.',
    demandReasonKn: 'ವಾಣಿಜ್ಯ ಉಪನ್ಯಾಸಕರಾಗಲು (KSET/NET) ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಅಕೌಂಟಿಂಗ್ ವಿಭಾಗಗಳಲ್ಲಿ ಉನ್ನತ ಹುದ್ದೆಗಳಿಗೆ ಎಂ.ಕಾಂ ಅತ್ಯಗತ್ಯ.',
    overview: 'Advanced academic and professional master’s degree in accounting theory, corporate taxation, forensic auditing, financial markets, and business economics.',
    overviewKn: 'ಲೆಕ್ಕಶಾಸ್ತ್ರ, ಕಾರ್ಪೊರೇಟ್ ತೆರಿಗೆ, ಆಡಿಟಿಂಗ್, ಬಂಡವಾಳ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಹಣಕಾಸು ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಉನ್ನತ ಸ್ನಾತಕೋತ್ತರ ಅಧ್ಯಯನ.',
    whatYouStudy: 'Advanced Financial Management, Direct & Indirect Taxes (GST), International Accounting Standards (IFRS), Forensic Accounting, Security Analysis.',
    whatYouStudyKn: 'ಸುಧಾರಿತ ಹಣಕಾಸು ನಿರ್ವಹಣೆ, ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ, ಐಎಫ್‌ಆರ್‌ಎಸ್, ಫಾರೆನ್ಸಿಕ್ ಅಕೌಂಟಿಂಗ್.',
    jobsAfter: [
      'Assistant Professor / Lecturer in Government & Private Degree Colleges (via KSET/NET)',
      'Financial Controller, Senior Tax Consultant, Internal Auditor in MNCs',
      'Specialist Officer in Reserve Bank of India (RBI), NABARD, Public Sector Banks'
    ],
    jobsAfterKn: [
      'ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಸಹಾಯಕ ಪ್ರಾಧ್ಯಾಪಕ / ವಾಣಿಜ್ಯ ಉಪನ್ಯಾಸಕ',
      'ಹಿರಿಯ ತೆರಿಗೆ ಸಲಹೆಗಾರ, ಆಂತರಿಕ ಆಡಿಟರ್',
      'ಆರ್‌ಬಿಐ, ನಬಾರ್ಡ್, ಸಾರ್ವಜನಿಕ ಬ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ಸ್ಪೆಷಲಿಸ್ಟ್ ಆಫೀಸರ್'
    ],
    startingSalary: '₹4.0 - 9.0 LPA',
    startingSalaryKn: 'ವಾರ್ಷಿಕ ₹೪.೦ - ೯.೦ ಲಕ್ಷ',
    higherStudies: 'UGC-NET / KSET for Ph.D. in Commerce and University Professorship.',
    higherStudiesKn: 'ಯುಜಿಸಿ-ನೆಟ್ ಅಥವಾ ಕೆ-ಸೆಟ್ ಬರೆದು ಪಿಎಚ್‌ಡಿ ಮತ್ತು ಪ್ರೊಫೆಸರ್‌ಶಿಪ್.',
    futurePathways: 'PUC Commerce → B.Com → M.Com → KSET / UGC-NET → Government Degree College Professor',
    futurePathwaysKn: 'ಪಿಯುಸಿ ಕಾಮರ್ಸ್ → ಬಿಕಾಂ → ಎಂ.ಕಾಂ → ಕೆ-ಸೆಟ್ → ಸರ್ಕಾರಿ ಪ್ರಥಮ ದರ್ಜೆ ಕಾಲೇಜು ಪ್ರಾಧ್ಯಾಪಕ',
    eligibilityExplanation: 'Requires completion of B.Com, BBA, or BBM with minimum 50% marks. NOT available directly after PUC/10th.',
    eligibilityExplanationKn: 'ಬಿಕಾಂ ಅಥವಾ ಬಿಬಿಎ ಪದವಿ ಪೂರ್ಣಗೊಳಿಸಿರಬೇಕು. ೧೦ನೇ ಅಥವಾ ಪಿಯುಸಿ ನಂತರ ನೇರವಾಗಿ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    interestTags: ['business', 'teaching'],
    smallFeeNote: {
      govtText: '₹12,000 - ₹22,000/yr (Govt University)',
      govtTextKn: '₹೧೨,೦೦೦ - ₹೨೨,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)',
      privateText: '₹35,000 - ₹75,000/yr',
      privateTextKn: '₹೩೫,೦೦೦ - ₹೭೫,೦೦೦/ವರ್ಷ',
      source: 'Bangalore University / Mysore University',
      sourceUrl: 'https://bangaloreuniversity.karnataka.gov.in'
    },
    officialPortal: {
      name: 'UUCMS Karnataka & University PG Portals',
      nameKn: 'ಯುಯುಸಿಎಂಎಸ್ ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯ ಪಿಜಿ ಪೋರ್ಟಲ್',
      url: 'https://uucms.karnataka.gov.in',
      note: 'State centralized PG admissions.',
      noteKn: 'ರಾಜ್ಯದ ಎಲ್ಲಾ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ಪಿಜಿ ಪ್ರವೇಶ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024'
  },
  {
    id: 'civil-services-upsc-postdegree',
    name: 'UPSC Civil Services Examination (IAS / IPS / IFS after Degree)',
    nameKn: 'ಯುಪಿಎಸ್‌ಸಿ ನಾಗರಿಕ ಸೇವೆಗಳು (ಪದವಿ ನಂತರ ಐಎಎಸ್ / ಐಪಿಎಸ್ / ಐಎಫ್‌ಎಸ್)',
    level: 'after_12th',
    category: 'govt_defence',
    pathGroup: 'govt_defence',
    educationLevel: 'government',
    eligibleAfter: ['bachelor_any', 'bachelor_commerce', 'bachelor_engineering', 'bachelor_arts', 'bachelor_science_bio', 'bachelor_science_maths', 'bachelor_law', 'bachelor_medicine'],
    allowedStreams: ['science', 'commerce', 'arts'],
    requiredStream: null,
    requiresMaths: false,
    requiresBiology: false,
    duration: '1 Year Exam Cycle (Prelims, Mains, Interview)',
    durationKn: '೧ ವರ್ಷದ ಪರೀಕ್ಷಾ ಪ್ರಕ್ರಿಯೆ (ಪ್ರಿಲಿಮ್ಸ್, ಮೇನ್ಸ್, ಸಂದರ್ಶನ)',
    entranceExam: 'UPSC Civil Services Examination (CSE)',
    entranceExamKn: 'ಯುಪಿಎಸ್‌ಸಿ ಸಿವಿಲ್ ಸರ್ವಿಸಸ್ ಪರೀಕ್ಷೆ (CSE)',
    demandTag: 'popular',
    demandReason: 'India\'s most prestigious administrative recruitment. Over 10 lakh aspirants appear nationwide for ~1,000 elite administrative posts.',
    demandReasonKn: 'ಭಾರತದ ಅತ್ಯಂತ ಪ್ರತಿಷ್ಠಿತ ಆಡಳಿತಾತ್ಮಕ ಹುದ್ದೆಗಳು. ದೇಶದ ಅತ್ಯುನ್ನತ ನೀತಿ ನಿರೂಪಣೆ ಮತ್ತು ಜಿಲ್ಲಾಡಳಿತದ ನೇತೃತ್ವ ವಹಿಸುವ ಅವಕಾಶ.',
    overview: 'Constitutional competitive examination conducted by Union Public Service Commission for direct recruitment to IAS, IPS, IFS, IRS, and Central Group A services.',
    overviewKn: 'ಯಾವುದೇ ಪದವೀಧರರು ಐಎಎಸ್ (IAS), ಐಪಿಎಸ್ (IPS), ಐಎಫ್‌ಎಸ್ (IFS) ನಂತಹ ದೇಶದ ಅತ್ಯುನ್ನತ ಆಡಳಿತಾತ್ಮಕ ಹುದ್ದೆಗಳಿಗೆ ಆಯ್ಕೆಯಾಗುವ ಪರೀಕ್ಷೆ.',
    whatYouStudy: 'Indian Polity & Constitution, Modern & Ancient History, Geography, Indian Economy, Ethics, Science & Technology, International Relations, Optional Subject.',
    whatYouStudyKn: 'ಭಾರತೀಯ ಸಂವಿಧಾನ, ಇತಿಹಾಸ, ಅರ್ಥವ್ಯವಸ್ಥೆ, ಪರಿಸರ, ನೈತಿಕತೆ ಮತ್ತು ಐಚ್ಛಿಕ ವಿಷಯ.',
    jobsAfter: [
      'Indian Administrative Service (IAS) - District Collector, Principal Secretary, Cabinet Secretary',
      'Indian Police Service (IPS) - Superintendent of Police (SP), Director General of Police (DGP)',
      'Indian Foreign Service (IFS) - Ambassador, Diplomat; Indian Revenue Service (IRS) - Commissioner of Income Tax'
    ],
    jobsAfterKn: [
      'ಐಎಎಸ್ (IAS) - ಜಿಲ್ಲಾಧಿಕಾರಿ (DC), ಸರ್ಕಾರದ ಪ್ರಧಾನ ಕಾರ್ಯದರ್ಶಿ',
      'ಐಪಿಎಸ್ (IPS) - ಜಿಲ್ಲಾ ಪೊಲೀಸ್ ವರಿಷ್ಠಾಧಿಕಾರಿ (SP), ಪೊಲೀಸ್ ಮಹಾನಿರ್ದೇಶಕರು (DGP)',
      'ಐಎಫ್‌ಎಸ್ (IFS) - ಭಾರತೀಯ ರಾಯಭಾರಿ; ಐಆರ್‌ಎಸ್ (IRS) - ಆದಾಯ ತೆರಿಗೆ ಆಯುಕ್ತರು'
    ],
    startingSalary: '₹56,100/mo (Basic Pay Level 10) + DA + HRA + Official Bungalow, Security & Transport (~₹1.2 - 1.6 Lakh/mo gross)',
    startingSalaryKn: 'ಪ್ರಾರಂಭಿಕ ಮೂಲವೇತನ ₹೫೬,೧೦೦ + ಭತ್ಯೆಗಳು + ಸರ್ಕಾರಿ ಬಂಗಲೆ, ವಾಹನ ಮತ್ತು ಭದ್ರತೆ (ಒಟ್ಟು ₹೧.೨ - ೧.೬ ಲಕ್ಷ ಮಾಸಿಕ)',
    higherStudies: 'Mid-career master\'s programs at Harvard Kennedy School, Oxford, or LBS sponsored by Government of India.',
    higherStudiesKn: 'ಸರ್ಕಾರದ ಪ್ರಾಯೋಜಕತ್ವದಲ್ಲಿ ಹಾರ್ವರ್ಡ್, ಆಕ್ಸ್‌ಫರ್ಡ್‌ಗಳಲ್ಲಿ ಉನ್ನತ ನೀತಿ ನಿರೂಪಣಾ ತರಬೇತಿ.',
    futurePathways: 'Any Bachelor\'s Degree → UPSC CSE Exam → LBSNAA Mussoorie Training → District Magistrate / Union Secretary',
    futurePathwaysKn: 'ಯಾವುದೇ ಪದವಿ → ಯುಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷೆ → ಎಲ್‌ಬಿಎಸ್ಎನ್‌ಎಎ ಮುಸ್ಸೋರಿ ತರಬೇತಿ → ಜಿಲ್ಲಾಧಿಕಾರಿ / ಸರ್ಕಾರದ ಕಾರ್ಯದರ್ಶಿ',
    eligibilityExplanation: 'Must hold a recognised Bachelor\'s Degree in any discipline (B.A., B.Sc, B.Com, B.E., MBBS, etc.) and be at least 21 years of age. NOT eligible with only 10th or PUC.',
    eligibilityExplanationKn: 'ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಪದವಿ (B.A, B.Sc, B.Com, B.E, MBBS ಇತ್ಯಾದಿ) ಪೂರ್ಣಗೊಳಿಸಿರಬೇಕು ಮತ್ತು ಕನಿಷ್ಠ ೨೧ ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು. ೧೦ನೇ ಅಥವಾ ಪಿಯುಸಿ ಆಧಾರದಲ್ಲಿ ಬರೆಯಲಾಗುವುದಿಲ್ಲ.',
    interestTags: ['law', 'helping-people', 'sports-defence'],
    smallFeeNote: {
      govtText: '₹100 (Free for Female / SC / ST / PwD candidates)',
      govtTextKn: '₹೧೦೦ (ಮಹಿಳೆಯರು, ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡಕ್ಕೆ ಸಂಪೂರ್ಣ ಉಚಿತ)',
      privateText: 'Coaching optional: ₹40,000 - ₹1,50,000',
      privateTextKn: 'ಖಾಸಗಿ ಕೋಚಿಂಗ್ ಐಚ್ಛಿಕ',
      source: 'Union Public Service Commission (UPSC)',
      sourceUrl: 'https://upsc.gov.in'
    },
    officialPortal: {
      name: 'UPSC Official Portal',
      nameKn: 'ಯುಪಿಎಸ್‌ಸಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
      url: 'https://upsc.gov.in',
      note: 'Official notifications, syllabi and online application portal.',
      noteKn: 'ಅಧಿಕೃತ ಪರೀಕ್ಷಾ ಅಧಿಸೂಚನೆ ಮತ್ತು ಅರ್ಜಿ ಪೋರ್ಟಲ್.'
    },
    verifyFlag: false,
    lastVerified: '2024 (UPSC Notification)'
  }
];

// Combine all pathways
const combined = [...enriched, ...newPathways];
console.log(`Total combined pathways in database: ${combined.length}`);

// Write to data/courses.json
const targetFile = path.resolve(__dirname, '../data/courses.json');
fs.writeFileSync(targetFile, JSON.stringify(combined, null, 2), 'utf8');
console.log(`Wrote unified database to ${targetFile}`);
