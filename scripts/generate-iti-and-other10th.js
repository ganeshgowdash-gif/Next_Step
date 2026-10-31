/**
 * generate-iti-and-other10th.js
 * Generates all 13 ITI trades and 5 other 10th paths for Next Step Karnataka
 */

const fs = require('fs');
const path = require('path');

function createFeeNote(govt, govtKn, pvt, pvtKn, note, noteKn, source, sourceUrl) {
  return {
    govtText: govt,
    govtTextKn: govtKn,
    privateText: pvt,
    privateTextKn: pvtKn,
    note: note,
    noteKn: noteKn,
    source: source || "Department of Industrial Training & Employment (DITE Karnataka)",
    sourceUrl: sourceUrl || "https://kaushalya.karnataka.gov.in"
  };
}

function createItiRoadmap(tradeName, tradeNameKn, years) {
  return [
    { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th standard from state or central board.", descKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
    { step: 2, title: `ITI ${tradeName} Course`, titleKn: `ಐಟಿಐ ${tradeNameKn} ಕೋರ್ಸ್`, desc: `${years} years structured practical workshop training under NCVT / DGT curriculum.`, descKn: `ಎನ್‌ಸಿವಿಟಿ ಪಠ್ಯಕ್ರಮದಡಿ ${years} ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ವರ್ಕ್‌ಶಾಪ್ ತರಬೇತಿ.` },
    { step: 3, title: "AITT & National Trade Certificate (NTC)", titleKn: "ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿ ಪ್ರಮಾಣಪತ್ರ (NTC)", desc: "Clear All India Trade Test (AITT) to earn recognized NTC qualification.", descKn: "ಎಐಟಿಟಿ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿ ಪ್ರಮಾಣಪತ್ರ (NTC) ಪಡೆಯಿರಿ." },
    { step: 4, title: "National Apprenticeship (NAPS)", titleKn: "ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ತರಬೇತಿ (NAPS)", desc: "1-year industry apprenticeship with monthly stipend in BHEL, HAL, KSRTC, or Railways.", descKn: "ಬಿಎಚ್‌ಇಎಲ್, ಹೆಚ್‌ಎಎಲ್, ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಅಥವಾ ರೈಲ್ವೆಯಲ್ಲಿ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಸಹಿತ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್." },
    { step: 5, title: "Technician Career or Diploma Lateral Entry", titleKn: "ತಂತ್ರಜ್ಞ ವೃತ್ತಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಪ್ರವೇಶ", desc: "Join public/private sector as skilled Technician, or enter 2nd Year Polytechnic Diploma.", descKn: "ಸರ್ಕಾರಿ/ಖಾಸಗಿ ವಲಯದಲ್ಲಿ ನುರಿತ ತಂತ್ರಜ್ಞರಾಗಿ ಅಥವಾ ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ." }
  ];
}

const itiTrades = [
  {
    id: "iti-electrician",
    name: "ITI Electrician Trade",
    nameKn: "ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka / DITE",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka / DITE",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The highest-employed ITI trade in Karnataka. KPTCL, BESCOM, Metro, and private construction hire electricians on priority.",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಅತ್ಯಂತ ಜನಪ್ರಿಯ ಐಟಿಐ ಟ್ರೇಡ್; ಬೆಸ್ಕಾಂ, ಕೆಪಿಟಿಸಿಎಲ್ ಮತ್ತು ನಮ್ಮ ಮೆಟ್ರೋದಲ್ಲಿ ನಿರಂತರ ನೇಮಕಾತಿ.",
    overview: "Practical wiring, DC/AC machines, transformer maintenance, domestic/industrial electrical installations, circuit breakers, and electrical safety standards.",
    overviewKn: "ಮನೆ ಮತ್ತು ಕೈಗಾರಿಕಾ ವಿದ್ಯುತ್ ವೈರಿಂಗ್, ಮೋಟಾರ್ ರಿವೈಂಡಿಂಗ್, ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ನಿರ್ವಹಣೆ, ಸೌರ ಶಕ್ತಿ ಮತ್ತು ಸುರಕ್ಷತಾ ನಿಯಮಗಳ ತರಬೇತಿ.",
    whatYouStudy: "Trade Practical Wiring, Armature Rewinding, Electrical Measuring Instruments, AC Motors & Alternators, Power Generation, Transmission & Earthing.",
    whatYouStudyKn: "ವೈರಿಂಗ್ ಪ್ರಾಕ್ಟಿಕಲ್ಸ್, ಮೋಟಾರ್ ರಿವೈಂಡಿಂಗ್, ಎಲೆಕ್ಟ್ರಿಕಲ್ ಮೀಟರ್‌ಗಳು, ಆಲ್ಟರ್ನೇಟರ್ ಮತ್ತು ಅರ್ಥಿಂಗ್ ವಿಧಾನಗಳು.",
    coreSubjects: "Trade Theory, Trade Practical, Workshop Calculation & Science, Engineering Drawing, Employability Skills",
    coreSubjectsKn: "ಟ್ರೇಡ್ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ವೈರಿಂಗ್, ವರ್ಕ್‌ಶಾಪ್ ಗಣಿತ, ಇಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್",
    jobsAfter: [
      "Lineman / Junior Station Operator (JSO) in BESCOM, MESCOM, HESCOM, GESCOM, KPTCL",
      "Technician in Indian Railways (RRB ALP/Technician), BMRCL Metro, Licensed Independent Electrician"
    ],
    jobsAfterKn: [
      "ಬೆಸ್ಕಾಂ, ಮೆಸ್ಕಾಂ ಮತ್ತು ಕೆಪಿಟಿಸಿಎಲ್‌ನಲ್ಲಿ ಲೈನ್‌ಮನ್ / ಕಿರಿಯ ಸ್ಟೇಷನ್ ಆಪರೇಟರ್",
      "ಭಾರತೀಯ ರೈಲ್ವೆ ಮತ್ತು ನಮ್ಮ ಮೆಟ್ರೋದಲ್ಲಿ ಟೆಕ್ನಿಷಿಯನ್, ಲೈಸೆನ್ಸ್‌ಡ್ ಗುತ್ತಿಗೆದಾರ"
    ],
    startingSalary: "₹2.2 - 4.2 LPA / Govt Lineman Pay Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೨ ಲಕ್ಷ / ಸರ್ಕಾರಿ ಲೈನ್‌ಮನ್ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year Polytechnic Diploma in Electrical & Electronics Engineering (EEE).",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ (EEE) ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Electrician wiring circuit breakers and electrical distribution panel",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITIs provide free tool kit, uniform allowance, and free bus pass in Karnataka.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಬಸ್ ಪಾಸ್, ಯೂನಿಫಾರ್ಮ್ ಮತ್ತು ಟೂಲ್ ಕಿಟ್ ಭತ್ಯೆ ಇದೆ."),
    entrancePortal: {
      name: "Kaushalya Karnataka (DITE Portal)",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions across Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಐಟಿಐಗಳ ಕೇಂದ್ರೀಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Electrician", "ಎಲೆಕ್ಟ್ರಿಷಿಯನ್", 2),
    alternativeRoutes: [
      "Can sit for Electrical Inspectorate 'Wireman Permit' for independent residential contracting.",
      "Eligible for National Apprenticeship Certificate (NAC) with monthly stipend."
    ],
    alternativeRoutesKn: [
      "ವಿದ್ಯುತ್ ಇನ್ಸ್‌ಪೆಕ್ಟರೇಟ್ ವೈರ್‌ಮನ್ ಪರ್ಮಿಟ್ ಪಡೆದು ಸ್ವತಂತ್ರ ಗುತ್ತಿಗೆದಾರರಾಗಬಹುದು.",
      "ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಉದ್ಯೋಗ."
    ]
  },
  {
    id: "iti-fitter",
    name: "ITI Fitter Trade",
    nameKn: "ಐಟಿಐ ಫಿಟ್ಟರ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Top mechanical trade for heavy engineering, Indian Railways, HAL, BHEL and manufacturing workshops.",
    demandReasonKn: "ರೈಲ್ವೆ, ಹೆಚ್‌ಎಎಲ್, ಬಿಎಚ್‌ಇಎಲ್ ಮತ್ತು ಯಂತ್ರೋಪಕರಣ ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ಅತ್ಯಂತ ಬೇಡಿಕೆಯುಳ್ಳ ಮೆಕ್ಯಾನಿಕಲ್ ಟ್ರೇಡ್.",
    overview: "Precision bench fitting, metal filing, drilling, tapping, reaming, lathe operation, pipe fitting, and machine assembly.",
    overviewKn: "ಮೆಟಲ್ ಫಿಟ್ಟಿಂಗ್, ಡ್ರಿಲ್ಲಿಂಗ್, ಲ್ಯಾತ್ ಮಶಿನ್ ಕೆಲಸ, ಪೈಪ್ ಫಿಟ್ಟಿಂಗ್ ಮತ್ತು ಮೆಕ್ಯಾನಿಕಲ್ ಯಂತ್ರ ಜೋಡಣೆಯ ಸಮಗ್ರ ತರಬೇತಿ.",
    whatYouStudy: "Bench Work, Precision Measurement (Vernier/Micrometer), Drilling, Threading, Lathe Turning, Assembly, Hydraulics & Pneumatics basics.",
    whatYouStudyKn: "ಬೆಂಚ್ ಫಿಟ್ಟಿಂಗ್, ವರ್ನಿಯರ್ ಕ್ಯಾಲಿಪರ್ ಅಳತೆ, ಥ್ರೆಡ್ಡಿಂಗ್, ಲ್ಯಾತ್ ಟರ್ನಿಂಗ್ ಮತ್ತು ಯಂತ್ರ ಜೋಡಣೆ.",
    coreSubjects: "Fitter Theory, Workshop Practical, Engineering Drawing, Workshop Calculation",
    coreSubjectsKn: "ಫಿಟ್ಟರ್ ಥಿಯರಿ, ವರ್ಕ್‌ಶಾಪ್ ಪ್ರಾಕ್ಟಿಕಲ್, ಎಂಜಿನಿಯರಿಂಗ್ ಡ್ರಾಯಿಂಗ್, ಗಣಿತ",
    jobsAfter: [
      "Technician in Indian Railways (Loco Workshop, Carriage & Wagon), HAL, BHEL, BEML",
      "Machine Assembly Technician, Plant Maintenance Fitter, Ordnance Factory Worker"
    ],
    jobsAfterKn: [
      "ಭಾರತೀಯ ರೈಲ್ವೆ (ವರ್ಕ್‌ಶಾಪ್), ಹೆಚ್‌ಎಎಲ್, ಬಿಇಎಂಎಲ್ ಮತ್ತು ಬಿಎಚ್‌ಇಎಲ್‌ನಲ್ಲಿ ಟೆಕ್ನಿಷಿಯನ್",
      "ಪ್ಲಾಂಟ್ ಮೆಂಟೆನೆನ್ಸ್ ಫಿಟ್ಟರ್, ಮೆಕ್ಯಾನಿಕಲ್ ಅಸೆಂಬ್ಲಿ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹2.2 - 4.2 LPA / Railway Technician Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೨ ಲಕ್ಷ / ರೈಲ್ವೆ ಟೆಕ್ನಿಷಿಯನ್ ವೇತನ",
    higherStudies: "Lateral entry to 2nd year Polytechnic Diploma in Mechanical Engineering.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Metal bench filing, precision measurement and machinery fitting",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITI benefits include free training for eligible groups.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ಉಚಿತ ತರಬೇತಿ ಮತ್ತು ಸೌಲಭ್ಯಗಳು."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Fitter", "ಫಿಟ್ಟರ್", 2),
    alternativeRoutes: [
      "Direct eligibility for Indian Railway ALP (Assistant Loco Pilot) recruitment.",
      "Can transition to CNC Machine Operations or Tool & Die Making."
    ],
    alternativeRoutesKn: [
      "ಭಾರತೀಯ ರೈಲ್ವೆ ಅಸಿಸ್ಟೆಂಟ್ ಲೋಕೋ ಪೈಲಟ್ (ALP) ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ.",
      "ಸಿಎನ್‌ಸಿ ಯಂತ್ರಗಳು ಅಥವಾ ಟೂಲ್ & ಡೈ ಮೇಕಿಂಗ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "iti-welder",
    name: "ITI Welder Trade",
    nameKn: "ಐಟಿಐ ವೆಲ್ಡರ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 Year (2 Semesters)",
    durationKn: "೧ ವರ್ಷ (೨ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) or 8th standard in certain trades.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Shortest 1-year route to high-earning certified fabrication and pipeline welding roles in India and the Gulf region.",
    demandReasonKn: "ಕೇವಲ ೧ ವರ್ಷದಲ್ಲಿ ಉದ್ಯೋಗ ನೀಡುವ ಟ್ರೇಡ್; ಗಲ್ಫ್ ದೇಶಗಳು, ಪೈಪ್‌ಲೈನ್ ಮತ್ತು ಶಿಪ್‌ಯಾರ್ಡ್‌ಗಳಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಆದಾಯ.",
    overview: "Shielded Metal Arc Welding (SMAW), Gas Metal Arc (MIG/MAG), Gas Tungsten Arc (TIG), plasma cutting, and pipeline pressure welding.",
    overviewKn: "ಆರ್ಕ್ ವೆಲ್ಡಿಂಗ್, ಮಿಗ್ (MIG) ವೆಲ್ಡಿಂಗ್, ಟಿಗ್ (TIG) ವೆಲ್ಡಿಂಗ್, ಗ್ಯಾಸ್ ಕಟಿಂಗ್ ಮತ್ತು ಪೈಪ್‌ಲೈನ್ ವೆಲ್ಡಿಂಗ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Oxy-Acetylene Welding, Electric Arc Welding, TIG/MIG Welding of Steel & Aluminium, Plasma Cutting, Weld Inspection & Testing.",
    whatYouStudyKn: "ಆರ್ಕ್ ವೆಲ್ಡಿಂಗ್, ಸ್ಟೀಲ್ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ಟಿಗ್ ವೆಲ್ಡಿಂಗ್, ಪ್ಲಾಸ್ಮಾ ಕಟಿಂಗ್ ಮತ್ತು ವೆಲ್ಡಿಂಗ್ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ.",
    coreSubjects: "Welding Theory, Welding Practical, Workshop Calculation, Safety Regulations",
    coreSubjectsKn: "ವೆಲ್ಡಿಂಗ್ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ವೆಲ್ಡಿಂಗ್, ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",
    jobsAfter: [
      "Certified Pressure Vessel Welder, TIG/MIG Welder in L&T, BEML, Indian Railways",
      "High-paying Pipeline Welder in Gulf Oil & Gas (Saudi, UAE, Qatar, Kuwait)"
    ],
    jobsAfterKn: [
      "ಎಲ್‌ಅಂಡ್‌ಟಿ, ಬಿಇಎಂಎಲ್ ಮತ್ತು ರೈಲ್ವೆಯಲ್ಲಿ ಪ್ರಮಾಣೀಕೃತ ವೆಲ್ಡರ್",
      "ಗಲ್ಫ್ ದೇಶಗಳ ತೈಲ ಮತ್ತು ಅನಿಲ ಪೈಪ್‌ಲೈನ್ ಯೋಜನೆಗಳಲ್ಲಿ ವೆಲ್ಡರ್ (ತಿಂಗಳಿಗೆ ₹೬೦,೦೦೦ - ೧,೨೦,೦೦೦)"
    ],
    startingSalary: "₹2.2 - 4.0 LPA in India / ₹6.0 - 12.0 LPA in Middle East",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೦ ಲಕ್ಷ (ಭಾರತ) / ₹೬.೦ - ೧೨.೦ ಲಕ್ಷ (ಗಲ್ಫ್ ದೇಶಗಳು)",
    higherStudies: "Advanced CWB / AWS 6G Welder Certification or Diploma lateral entry.",
    higherStudiesKn: "ಅಂತಾರಾಷ್ಟ್ರೀಯ 6G ವೆಲ್ಡರ್ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಪ್ರವೇಶ.",
    interestTags: ["machines", "drawing-design"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Industrial sparks from high temperature TIG precision arc welding",
    smallFeeNote: createFeeNote("₹800 - ₹1,800/total", "₹೮೦೦ - ₹೧,೮೦೦/ಒಟ್ಟು", "₹15,000 - ₹28,000/yr", "₹೧೫,೦೦೦ - ₹೨೮,೦೦೦/ವರ್ಷ", "Govt ITIs provide free protective gear.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ಉಚಿತ ತರಬೇತಿ ಮತ್ತು ರಕ್ಷಣಾ ಸಾಧನಗಳು."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Welder", "ವೆಲ್ಡರ್", 1),
    alternativeRoutes: [
      "Obtain AWS (American Welding Society) 6G certification for overseas offshore oil rigs.",
      "Can open custom metal fabrication and structural gate fabrication enterprise."
    ],
    alternativeRoutesKn: [
      "ಅಂತರರಾಷ್ಟ್ರೀಯ 6G ವೆಲ್ಡಿಂಗ್ ಸರ್ಟಿಫಿಕೇಶನ್ ಮೂಲಕ ಸಮುದ್ರ ತೈಲ ರಿಗ್‌ಗಳಲ್ಲಿ ಕೆಲಸ.",
      "ಸ್ವಂತ ಮೆಟಲ್ ಫ್ಯಾಬ್ರಿಕೇಶನ್ ಮತ್ತು ಗ್ರಿಲ್ ನಿರ್ಮಾಣ ಸಂಸ್ಥೆ ಆರಂಭಿಸಬಹುದು."
    ]
  },
  {
    id: "iti-copa",
    name: "ITI Computer Operator & Programming Assistant (COPA)",
    nameKn: "ಐಟಿಐ ಕಂಪ್ಯೂಟರ್ ಆಪರೇಟರ್ & ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಅಸಿಸ್ಟೆಂಟ್ (COPA)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 Year (2 Semesters)",
    durationKn: "೧ ವರ್ಷ (೨ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The fastest 1-year IT qualification in Karnataka for government office data entry, accounting operations and computer center management.",
    demandReasonKn: "ಸರ್ಕಾರಿ ಕಚೇರಿಗಳು, ಬ್ಯಾಂಕುಗಳು ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳಲ್ಲಿ ಕಂಪ್ಯೂಟರ್ ಆಪರೇಟರ್ ಉದ್ಯೋಗಕ್ಕೆ ೧ ವರ್ಷದ ಸೂಕ್ತ ಕೋರ್ಸ್.",
    overview: "Computer hardware assembly, OS installation, MS Office advanced, internet cyber security, database management (MySQL), Python/JavaScript, and Tally accounting.",
    overviewKn: "ಕಂಪ್ಯೂಟರ್ ಹಾರ್ಡ್‌ವೇರ್, ಎಂಎಸ್ ಆಫೀಸ್, ಟ್ಯಾಲಿ ಜಿಎಸ್‌ಟಿ, ಇಂಟರ್ನೆಟ್ ಸೈಬರ್ ಸುರಕ್ಷತೆ, ಪೈಥಾನ್ ಮತ್ತು ವೆಬ್ ಡಿಸೈನ್ ತರಬೇತಿ.",
    whatYouStudy: "Computer Fundamentals, Hardware Maintenance, Windows & Linux, MS Office, Tally Prime, Web Design (HTML/CSS), Python Programming, Cyber Security basics.",
    whatYouStudyKn: "ಕಂಪ್ಯೂಟರ್ ಫಂಡಮೆಂಟಲ್ಸ್, ಎಂಎಸ್ ಆಫೀಸ್, ಟ್ಯಾಲಿ ಜಿಎಸ್‌ಟಿ, ವೆಬ್ ಡಿಸೈನ್, ಪೈಥಾನ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮತ್ತು ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ.",
    coreSubjects: "COPA Theory, Computer Practical, Employability Skills, Office Accounting",
    coreSubjectsKn: "ಕೋಪಾ ಥಿಯರಿ, ಕಂಪ್ಯೂಟರ್ ಲ್ಯಾಬ್ ಪ್ರಾಕ್ಟಿಕಲ್, ಎಂಪ್ಲಾಯಬಿಲಿಟಿ ಸ್ಕಿಲ್ಸ್",
    jobsAfter: [
      "Data Entry Operator in Karnataka Govt Departments (K-GIS, Seva Sindhu, Grama One)",
      "Computer Assistant in Commercial Banks, Office Computer Operator, BPO Technical Executive"
    ],
    jobsAfterKn: [
      "ಸೇವಾ ಸಿಂಧು, ಗ್ರಾಮ ಒನ್ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳಲ್ಲಿ ಡೇಟಾ ಎಂಟ್ರಿ ಆಪರೇಟರ್",
      "ಬ್ಯಾಂಕ್ ಕಂಪ್ಯೂಟರ್ ಅಸಿಸ್ಟೆಂಟ್, ಕಚೇರಿ ಕಂಪ್ಯೂಟರ್ ನಿರ್ವಾಹಕ, ಬಿಪಿಒ ಎಕ್ಸಿಕ್ಯೂಟಿವ್"
    ],
    startingSalary: "₹1.8 - 3.2 LPA / Fixed Contractual Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೧.೮ - ೩.೨ ಲಕ್ಷ / ಮಾಸಿಕ ₹೧೫,೦೦೦ - ೨೫,೦೦೦",
    higherStudies: "Direct lateral entry to 2nd year Polytechnic Diploma in Computer Science (CSE).",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ (CSE) ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["computers", "business"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Computer operator entering data and developing software web applications",
    smallFeeNote: createFeeNote("₹800 - ₹1,800/total", "₹೮೦೦ - ₹೧,೮೦೦/ಒಟ್ಟು", "₹12,000 - ₹25,000/yr", "₹೧೨,೦೦೦ - ₹೨೫,೦೦೦/ವರ್ಷ", "Available in all Govt ITIs across Karnataka.", "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("COPA", "ಕೋಪಾ", 1),
    alternativeRoutes: [
      "Can open independent CSC (Common Services Center) / Grama One citizen center.",
      "Can pursue BCA or Diploma in CSE via lateral entry."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಗ್ರಾಮ ಒನ್ / ಸಿಎಸ್‌ಸಿ ಆನ್‌ಲೈನ್ ನಾಗರಿಕ ಸೇವಾ ಕೇಂದ್ರ ಸ್ಥಾಪಿಸಬಹುದು.",
      "ಬಿಸಿಎ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಸಿಎಸ್‌ಇಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "iti-mechanic-motor-vehicle",
    name: "ITI Mechanic Motor Vehicle (MMV)",
    nameKn: "ಐಟಿಐ ಮೆಕ್ಯಾನಿಕ್ ಮೋಟಾರ್ ವೆಹಿಕಲ್ (MMV)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "KSRTC, BMTC, NWKRTC, KKRTC and authorized car dealerships (Maruti, Hyundai, Tata) conduct massive recruitment drives for MMV technicians.",
    demandReasonKn: "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ ಮತ್ತು ಆಟೋಮೊಬೈಲ್ ಡೀಲರ್‌ಶಿಪ್‌ಗಳಲ್ಲಿ ಮೋಟಾರ್ ವೆಹಿಕಲ್ ಮೆಕ್ಯಾನಿಕ್‌ಗಳಿಗೆ ನಿರಂತರ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಉದ್ಯೋಗ.",
    overview: "Overhauling of petrol and diesel engines, computerized MPFi/CRDi diagnostics, steering, transmission, ABS brakes, and vehicle road testing.",
    overviewKn: "ಪೆಟ್ರೋಲ್ ಮತ್ತು ಡೀಸೆಲ್ ಎಂಜಿನ್‌ಗಳು, ಸಿಆರ್‌ಡಿಐ ಇಂಜೆಕ್ಷನ್, ಗೇರ್‌ಬಾಕ್ಸ್, ಎಬಿಎಸ್ ಬ್ರೇಕ್ ಮತ್ತು ಕಂಪ್ಯೂಟರೀಕೃತ ಸ್ಕ್ಯಾನಿಂಗ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Engine Overhauling, Fuel Injection Systems, Automotive Electrical, Suspension & Steering, Wheel Alignment, Airbag & ABS safety systems.",
    whatYouStudyKn: "ಎಂಜಿನ್ ಓವರ್‌ಹಾಲಿಂಗ್, ಫ್ಯೂಯಲ್ ಇಂಜೆಕ್ಷನ್, ಆಟೋ ಎಲೆಕ್ಟ್ರಿಕಲ್, ವೀಲ್ ಅಲೈನ್‌ಮೆಂಟ್ ಮತ್ತು ಬ್ರೇಕ್ ಸಿಸ್ಟಮ್ಸ್.",
    coreSubjects: "MMV Theory, Trade Practical, Automotive Workshop Science, Engineering Drawing",
    coreSubjectsKn: "ಎಂಎಂವಿ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ಎಂಜಿನ್ ಕೆಲಸ, ಆಟೋಮೊಬೈಲ್ ಡ್ರಾಯಿಂಗ್",
    jobsAfter: [
      "Mechanic / Artisan in KSRTC, BMTC, NWKRTC, KKRTC State Transport Corporations",
      "Automotive Service Technician in Maruti Suzuki, Tata Motors, Toyota, Hyundai Service Centers"
    ],
    jobsAfterKn: [
      "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ ಸಾರಿಗೆ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮೆಕ್ಯಾನಿಕ್ / ಆರ್ಟಿಸನ್",
      "ಮಾರುತಿ ಸುಜುಕಿ, ಟೊಯೋಟಾ, ಹ್ಯುಂಡೈ ಶೋರೂಂಗಳಲ್ಲಿ ಸರ್ವಿಸ್ ಟೆಕ್ನಿಷಿಯನ್"
    ],
    startingSalary: "₹2.2 - 4.2 LPA / State Transport Pay Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೨ ಲಕ್ಷ / ಸಾರಿಗೆ ನಿಗಮದ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year Polytechnic Diploma in Automobile / Mechanical Engineering.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಆಟೋಮೊಬೈಲ್ / ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Vehicle mechanic working under car chassis with socket wrench tools",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Mechanic Motor Vehicle", "ಮೋಟಾರ್ ವೆಹಿಕಲ್ ಮೆಕ್ಯಾನಿಕ್", 2),
    alternativeRoutes: [
      "Can establish independent multi-brand four-wheeler garage.",
      "Eligible for driving instructor certification and KSRTC driver-cum-mechanic posts."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಮಲ್ಟಿಬ್ರಾಂಡ್ ಕಾರ್ ಗ್ಯಾರೇಜ್ ಆರಂಭಿಸಬಹುದು.",
      "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಚಾಲಕ-ಕಮ್-ಮೆಕ್ಯಾನಿಕ್ ಹುದ್ದೆಗಳಿಗೆ ಆದ್ಯತೆ."
    ]
  },
  {
    id: "iti-mechanic-diesel",
    name: "ITI Mechanic Diesel Trade",
    nameKn: "ಐಟಿಐ ಮೆಕ್ಯಾನಿಕ್ ಡೀಸೆಲ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 Year (2 Semesters)",
    durationKn: "೧ ವರ್ಷ (೨ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Fast 1-year trade with high recruitment in Indian Railways (Diesel Loco Sheds), heavy mining trucks, and marine diesel engines.",
    demandReasonKn: "ಕೇವಲ ೧ ವರ್ಷದಲ್ಲಿ ರೈಲ್ವೆ ಡೀಸೆಲ್ ಶೆಡ್‌ಗಳು ಮತ್ತು ಗಣಿ ಲಾರಿಗಳ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Heavy diesel engines, turbochargers, common rail diesel injection (CRDi), heavy generator sets, and earthmoving machinery maintenance.",
    overviewKn: "ಭಾರೀ ಡೀಸೆಲ್ ಎಂಜಿನ್‌ಗಳು, ಟರ್ಬೋಚಾರ್ಜರ್‌ಗಳು, ಜನರೇಟರ್ ಸೆಟ್‌ಗಳು ಮತ್ತು ಲಾರಿ/ಬಸ್‌ಗಳ ಡೀಸೆಲ್ ವ್ಯವಸ್ಥೆಗಳ ೧ ವರ್ಷದ ತರಬೇತಿ.",
    whatYouStudy: "Diesel Engine Components, Fuel Feed System, Turbocharger & Intercooler, Lubrication & Cooling Systems, Emission Control (BS-VI).",
    whatYouStudyKn: "ಡೀಸೆಲ್ ಎಂಜಿನ್ ಬಿಡಿಭಾಗಗಳು, ಫ್ಯೂಯಲ್ ಇಂಜೆಕ್ಟರ್‌ಗಳು, ಟರ್ಬೋಚಾರ್ಜರ್ ಮತ್ತು ಬಿಎಸ್-೬ ನಿಯಮಾವಳಿಗಳು.",
    coreSubjects: "Diesel Engine Theory, Engine Practical, Workshop Calculation, Safety Standards",
    coreSubjectsKn: "ಡೀಸೆಲ್ ಎಂಜಿನ್ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ಕಾರ್ಯಾಗಾರ, ಸುರಕ್ಷತಾ ತತ್ವಗಳು",
    jobsAfter: [
      "Technician in Indian Railways (Diesel Loco Sheds at KJM Krishnarajapuram, Hubballi)",
      "Heavy Earthmover Mechanic in BEML, Coal Mines, Caterpillar, JCB Service Centers"
    ],
    jobsAfterKn: [
      "ಭಾರತೀಯ ರೈಲ್ವೆ (ಕೃಷ್ಣರಾಜಪುರಂ ಮತ್ತು ಹುಬ್ಬಳ್ಳಿ ಡೀಸೆಲ್ ಶೆಡ್) ಟೆಕ್ನಿಷಿಯನ್",
      "ಬಿಇಎಂಎಲ್, ಜೆಸಿಬಿ ಮತ್ತು ಗಣಿ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಹೆವಿ ವೆಹಿಕಲ್ ಮೆಕ್ಯಾನಿಕ್"
    ],
    startingSalary: "₹2.2 - 4.0 LPA / Railway Technician Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೦ ಲಕ್ಷ / ರೈಲ್ವೆ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Apprenticeship in Indian Railways or Diploma lateral entry.",
    higherStudiesKn: "ರೈಲ್ವೆಯಲ್ಲಿ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಅಥವಾ ಡಿಪ್ಲೊಮಾಗೆ ಮುಂದುವರಿಕೆ.",
    interestTags: ["machines"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Heavy diesel engine fuel injection system and workshop tools",
    smallFeeNote: createFeeNote("₹800 - ₹1,800/total", "₹೮೦೦ - ₹೧,೮೦೦/ಒಟ್ಟು", "₹15,000 - ₹28,000/yr", "₹೧೫,೦೦೦ - ₹೨೮,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐ ನಿಯಮಿತ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Mechanic Diesel", "ಡೀಸೆಲ್ ಮೆಕ್ಯಾನಿಕ್", 1),
    alternativeRoutes: [
      "Direct pathway to Indian Railways RRB Assistant Loco Pilot / Technician examinations.",
      "Can work on marine boats in Karwar / Mangaluru ports."
    ],
    alternativeRoutesKn: [
      "ರೈಲ್ವೆ ಎಎಲ್‌ಪಿ (ALP) ಪರೀಕ್ಷೆಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.",
      "ಮಂಗಳೂರು ಮತ್ತು ಕಾರವಾರ ಬಂದರುಗಳಲ್ಲಿ ಬೋಟ್ ಮೆಕ್ಯಾನಿಕ್ ಕೆಲಸ."
    ]
  },
  {
    id: "iti-refrigeration-ac",
    name: "ITI Mechanic Refrigeration & Air Conditioning (RAC)",
    nameKn: "ಐಟಿಐ ರೆಫ್ರಿಜರೇಷನ್ & ಏರ್ ಕಂಡೀಷನಿಂಗ್ (RAC)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Huge expansion in IT tech parks, data centers (server cooling), cold storage warehouses, and commercial malls across Karnataka.",
    demandReasonKn: "ಐಟಿ ಪಾರ್ಕ್‌ಗಳು, ಡೇಟಾ ಸೆಂಟರ್‌ಗಳು, ಮಾಲ್‌ಗಳು ಮತ್ತು ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್‌ಗಳಲ್ಲಿ ಎಸಿ ಹಾಗೂ ಚಿಲ್ಲರ್ ಪ್ಲಾಂಟ್ ತಂತ್ರಜ್ಞರಿಗೆ ನಿರಂತರ ಬೇಡಿಕೆ.",
    overview: "Vapor compression cycle, domestic refrigerators, split/inverter ACs, centralized chillers, ducting, refrigerant recovery, and HVAC maintenance.",
    overviewKn: "ರೆಫ್ರಿಜರೇಟರ್‌ಗಳು, ಸ್ಪ್ಲಿಟ್/ಇನ್ವರ್ಟರ್ ಎಸಿ, ಕೇಂದ್ರೀಕೃತ ಚಿಲ್ಲರ್ ಪ್ಲಾಂಟ್‌ಗಳು, ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್ ಮತ್ತು ಹೆಚ್‌ವಿಎಸಿ (HVAC) ವ್ಯವಸ್ಥೆಗಳ ತರಬೇತಿ.",
    whatYouStudy: "Refrigeration Principles, Compressors & Condensers, Inverter AC Technology, Chilled Water Plants, HVAC Ducting, Refrigerant Gas Charging & Leak Detection.",
    whatYouStudyKn: "ಶೀತಲೀಕರಣ ತತ್ವಗಳು, ಕಂಪ್ರೆಸರ್‌ಗಳು, ಇನ್ವರ್ಟರ್ ಎಸಿ, ಗ್ಯಾಸ್ ಚಾರ್ಜಿಂಗ್ ಮತ್ತು ಸೆಂಟ್ರಲ್ ಎಸಿ ಡಕ್ಟಿಂಗ್.",
    coreSubjects: "RAC Theory, Practical Workshop, Brazing & Piping, Electrical Wiring of ACs",
    coreSubjectsKn: "ಆರ್‌ಎಸಿ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ವೈರಿಂಗ್ ಮತ್ತು ಪೈಪಿಂಗ್, ಗ್ಯಾಸ್ ಚಾರ್ಜಿಂಗ್",
    jobsAfter: [
      "HVAC Maintenance Technician in IT Tech Parks, Hospitals, Airport, Metro Rail",
      "Authorized Service Technician in Daikin, Voltas, Blue Star, Carrier, LG, Samsung"
    ],
    jobsAfterKn: [
      "ಐಟಿ ಪಾರ್ಕ್‌ಗಳು, ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ವಿಮಾನ ನಿಲ್ದಾಣಗಳಲ್ಲಿ ಹೆಚ್‌ವಿಎಸಿ (HVAC) ತಂತ್ರಜ್ಞ",
      "ಡೈಕಿನ್, ಬ್ಲೂಸ್ಟಾರ್ ಮತ್ತು ವೋಲ್ಟಾಸ್ ಕಂಪನಿಗಳಲ್ಲಿ ಎಸಿ ಸರ್ವಿಸ್ ಇಂಜಿನಿಯರ್"
    ],
    startingSalary: "₹2.4 - 4.5 LPA / High Gulf Recruitment ($500 - $1,200/mo)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೪ - ೪.೫ ಲಕ್ಷ / ಗಲ್ಫ್ ದೇಶಗಳಲ್ಲಿ ತಿಂಗಳಿಗೆ ₹೪೫,೦೦೦ - ೧,೦೦,೦೦೦",
    higherStudies: "Lateral entry to 2nd year Polytechnic Diploma in Mechanical / EEE.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಮೆಕ್ಯಾನಿಕಲ್ / ಇಇಇ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Air conditioning compressor HVAC refrigerant gauges and cooling pipes",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Mechanic RAC", "ರೆಫ್ರಿಜರೇಷನ್ & ಎಸಿ", 2),
    alternativeRoutes: [
      "Can set up independent AC installation, service and maintenance enterprise.",
      "High demand for certified HVAC technicians in Dubai, Qatar and Saudi Arabia."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಎಸಿ ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಮತ್ತು ಸರ್ವಿಸ್ ಕೇಂದ್ರ ಆರಂಭಿಸಬಹುದು.",
      "ಗಲ್ಫ್ ದೇಶಗಳಲ್ಲಿ ಹೆಚ್‌ವಿಎಸಿ ತಂತ್ರಜ್ಞರಿಗೆ ಅಪಾರ ಬೇಡಿಕೆ."
    ]
  },
  {
    id: "iti-plumber",
    name: "ITI Plumber Trade",
    nameKn: "ಐಟಿಐ ಪ್ಲಂಬರ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 Year (2 Semesters)",
    durationKn: "೧ ವರ್ಷ (೨ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) or 8th standard.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "BWSSB municipal water boards, high-rise apartment construction, and commercial plumbing projects face severe shortages of certified plumbers.",
    demandReasonKn: "ಬಿಡಬ್ಲ್ಯೂಎಸ್‌ಎಸ್‌ಬಿ, ಬಹುಮಹಡಿ ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು ಮತ್ತು ನಿರ್ಮಾಣ ಕ್ಷೇತ್ರದಲ್ಲಿ ಪರವಾನಗಿ ಪಡೆದ ಪ್ಲಂಬರ್‌ಗಳಿಗೆ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "Water supply systems, sanitary drainage, CPVC/GI pipe fitting, rainwater harvesting, pumps and valves installation, and firefighting pipeline laying.",
    overviewKn: "ನೀರು ಸರಬರಾಜು, ಒಳಚರಂಡಿ ಪೈಪ್‌ಲೈನ್, ಸಿಪಿವಿಸಿ ಮತ್ತು ಜಿಐ ಪೈಪ್ ಜೋಡಣೆ, ಮಳೆನೀರು ಕೊಯ್ಲು ಮತ್ತು ಪಂಪ್ ಅಳವಡಿಕೆಯ ೧ ವರ್ಷದ ತರಬೇತಿ.",
    whatYouStudy: "Plumbing Tools, Pipe Joints (GI/PVC/CPVC), Drainage Systems, Water Tanks, Sanitary Fixtures, Solar Water Heater Plumbing, Firefighting Piping.",
    whatYouStudyKn: "ಪೈಪ್ ಜಾಯಿಂಟ್‌ಗಳು, ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆ, ಸ್ಯಾನಿಟರಿ ಫಿಟ್ಟಿಂಗ್, ಸೋಲಾರ್ ವಾಟರ್ ಹೀಟರ್ ಪೈಪಿಂಗ್ ಮತ್ತು ವಾಟರ್ ಪಂಪ್‌ಗಳು.",
    coreSubjects: "Plumbing Theory, Trade Practical, Basic Drawing, Safety at Heights",
    coreSubjectsKn: "ಪ್ಲಂಬಿಂಗ್ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ಪೈಪ್ ಫಿಟ್ಟಿಂಗ್, ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",
    jobsAfter: [
      "Plumber / Pipe Fitter in Bangalore Water Supply & Sewerage Board (BWSSB), City Municipalities",
      "Plumbing Contractor in Sobha, Prestige, Brigade Projects, Independent Plumbing Business"
    ],
    jobsAfterKn: [
      "ಬಿಡಬ್ಲ್ಯೂಎಸ್‌ಎಸ್‌ಬಿ (BWSSB) ಮತ್ತು ನಗರ ಪಾಲಿಕೆಗಳಲ್ಲಿ ಪ್ಲಂಬಿಂಗ್ ತಂತ್ರಜ್ಞ",
      "ಪ್ರಮುಖ ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳಲ್ಲಿ ಪ್ಲಂಬಿಂಗ್ ಗುತ್ತಿಗೆದಾರ, ಸ್ವತಂತ್ರ ವೃತ್ತಿಪರ"
    ],
    startingSalary: "₹2.2 - 4.5 LPA / High daily contractor earnings (₹1,000 - ₹2,000/day)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೫ ಲಕ್ಷ / ದಿನಕ್ಕೆ ₹೧,೦೦೦ - ೨,೦೦೦ ಸಂಪಾದನೆ",
    higherStudies: "Advanced Firefighting Plumbing certification or lateral entry to Civil Diploma.",
    higherStudiesKn: "ಅಡ್ವಾನ್ಸ್‌ಡ್ ಫೈರ್ ಫೈಟಿಂಗ್ ಪ್ಲಂಬಿಂಗ್ ಅಥವಾ ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾಗೆ ಮುಂದುವರಿಕೆ.",
    interestTags: ["machines"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Plumbing pipe joints, valves and sanitary water distribution fittings",
    smallFeeNote: createFeeNote("₹800 - ₹1,800/total", "₹೮೦೦ - ₹೧,೮೦೦/ಒಟ್ಟು", "₹12,000 - ₹22,000/yr", "₹೧೨,೦೦೦ - ₹೨೨,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal & BWSSB",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮತ್ತು ಬಿಡಬ್ಲ್ಯೂಎಸ್‌ಎಸ್‌ಬಿ",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Plumber", "ಪ್ಲಂಬರ್", 1),
    alternativeRoutes: [
      "Can obtain BWSSB Licensed Plumber certificate to sign municipal connection drawings.",
      "Can set up sanitary hardware and plumbing installation firm."
    ],
    alternativeRoutesKn: [
      "ಬಿಡಬ್ಲ್ಯೂಎಸ್‌ಎಸ್‌ಬಿ ಅಧಿಕೃತ ಪ್ಲಂಬರ್ ಲೈಸೆನ್ಸ್ ಪಡೆದು ಅಧಿಕೃತ ಸಂಪರ್ಕ ನೀಡುವ ಅಧಿಕಾರ.",
      "ಸ್ವಂತ ಸ್ಯಾನಿಟರಿ ಮತ್ತು ಪ್ಲಂಬಿಂಗ್ ಗುತ್ತಿಗೆ ಸಂಸ್ಥೆ ಸ್ಥಾಪನೆ."
    ]
  },
  {
    id: "iti-turner",
    name: "ITI Turner Trade",
    nameKn: "ಐಟಿಐ ಟರ್ನರ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Precision machining on center lathes, capstan lathes and CNC turning centers forms the backbone of aerospace and auto-parts fabrication.",
    demandReasonKn: "ಏರೋಸ್ಪೇಸ್ ಮತ್ತು ಆಟೋ ಬಿಡಿಭಾಗಗಳ ತಯಾರಿಕೆಯಲ್ಲಿ ಲ್ಯಾತ್ ಮತ್ತು ಸಿಎನ್‌ಸಿ ಯಂತ್ರ ನಿರ್ವಾಹಕರಿಗೆ ಅಗತ್ಯ ತರಬೇತಿ.",
    overview: "Centre lathe operations, thread cutting, eccentric turning, boring, taper turning, knurling, and CNC turning machine operations.",
    overviewKn: "ಸೆಂಟರ್ ಲ್ಯಾತ್, ಥ್ರೆಡ್ ಕಟಿಂಗ್, ಟೇಪರ್ ಟರ್ನಿಂಗ್, ಬೋರಿಂಗ್ ಮತ್ತು ಸಿಎನ್‌ಸಿ ಟರ್ನಿಂಗ್ ಯಂತ್ರಗಳ ನಿಖರ ಮೆಟಲ್ ಕಟಿಂಗ್ ತರಬೇತಿ.",
    whatYouStudy: "Lathe Operations, Cutting Tool Geometry, Thread Cutting (Metric/BSW/Acme), CNC Turning Programming, Tolerance & Fits, Surface Finish.",
    whatYouStudyKn: "ಲ್ಯಾತ್ ಆಪರೇಷನ್ಸ್, ಕಟಿಂಗ್ ಟೂಲ್ಸ್, ಥ್ರೆಡ್ ಕಟಿಂಗ್, ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮತ್ತು ನಿಖರ ಅಳತೆಗಳು.",
    coreSubjects: "Turner Theory, Trade Practical, Workshop Calculation, Engineering Drawing",
    coreSubjectsKn: "ಟರ್ನರ್ ಥಿಯರಿ, ಪ್ರಾಯೋಗಿಕ ಲ್ಯಾತ್ ಕೆಲಸ, ವರ್ಕ್‌ಶಾಪ್ ಗಣಿತ",
    jobsAfter: [
      "Turner / Lathe Operator in HAL, ISRO, BEML, Indian Railways, Automotive Component Units",
      "CNC Turning Machine Operator, Precision Tool Maker"
    ],
    jobsAfterKn: [
      "ಹೆಚ್‌ಎಎಲ್, ಇಸ್ರೋ, ಬಿಇಎಂಎಲ್ ಮತ್ತು ರೈಲ್ವೆ ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಟರ್ನರ್",
      "ಸಿಎನ್‌ಸಿ ಟರ್ನಿಂಗ್ ಯಂತ್ರ ನಿರ್ವಾಹಕ, ನಿಖರ ಮೆಟಲ್ ಪಾರ್ಟ್ಸ್ ತಯಾರಕ"
    ],
    startingSalary: "₹2.2 - 4.2 LPA / Public Sector Technician Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೨ ಲಕ್ಷ / ಪಿಎಸ್‌ಯು ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Lateral entry to 2nd year Polytechnic Diploma in Mechanical Engineering.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Metal cutting lathe chuck and precision spindle turning component",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Turner", "ಟರ್ನರ್", 2),
    alternativeRoutes: [
      "Can specialize in CNC Fanuc / Siemens multi-axis programming.",
      "Eligible for Apprenticeship in defence aerospace production."
    ],
    alternativeRoutesKn: [
      "ಸಿಎನ್‌ಸಿ ಫ್ಯಾನುಕ್ / ಸೀಮೆನ್ಸ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್‌ನಲ್ಲಿ ಪರಿಣತಿ.",
      "ರಕ್ಷಣಾ ಏರೋಸ್ಪೇಸ್ ಉತ್ಪಾದನೆಯಲ್ಲಿ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್."
    ]
  },
  {
    id: "iti-machinist",
    name: "ITI Machinist Trade",
    nameKn: "ಐಟಿಐ ಮಶಿನಿಸ್ಟ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Machinists operate milling machines, shapers, slotters and precision surface grinders required in Peenya and Bommasandra industrial estates.",
    demandReasonKn: "ಪೀಣ್ಯ ಮತ್ತು ಬೊಮ್ಮಸಂದ್ರ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶಗಳಲ್ಲಿ ಮಿಲ್ಲಿಂಗ್ ಮತ್ತು ಗ್ರೈಂಡಿಂಗ್ ಯಂತ್ರ ತಂತ್ರಜ್ಞರಿಗೆ ಸದಾ ಅವಕಾಶ.",
    overview: "Milling machines, shapers, slotters, planers, surface grinders, cylindrical grinders, gear cutting, and CNC machining centers.",
    overviewKn: "ಮಿಲ್ಲಿಂಗ್ ಮಶಿನ್‌ಗಳು, ಶೇಪರ್, ಗ್ರೈಂಡರ್, ಗೇರ್ ಕಟಿಂಗ್ ಮತ್ತು ಸಿಎನ್‌ಸಿ ವರ್ಟಿಕಲ್ ಮಶಿನಿಂಗ್ ಸೆಂಟರ್‌ಗಳ (VMC) ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Shaping & Slotting, Milling (Spur/Helical Gear cutting), Precision Grinding, CNC Milling (VMC) Programming, Coordinate Measuring Machine (CMM).",
    whatYouStudyKn: "ಮಿಲ್ಲಿಂಗ್ ಪ್ರಕ್ರಿಯೆಗಳು, ಗೇರ್ ತಯಾರಿಕೆ, ಸಿಲಿಂಡ್ರಿಕಲ್ ಗ್ರೈಂಡಿಂಗ್ ಮತ್ತು ವಿಎಂಸಿ (VMC) ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್.",
    coreSubjects: "Machinist Theory, Machine Tool Practical, Workshop Calculation, Engineering Drawing",
    coreSubjectsKn: "ಮಶಿನಿಸ್ಟ್ ಥಿಯರಿ, ಮಶಿನ್ ಟೂಲ್ ಪ್ರಾಕ್ಟಿಕಲ್, ವರ್ಕ್‌ಶಾಪ್ ಗಣಿತ",
    jobsAfter: [
      "Machinist in HAL, ISRO, Titan Precision Engineering, Bosch, Indian Railways",
      "VMC / CNC Machine Operator, Tool Room Specialist"
    ],
    jobsAfterKn: [
      "ಹೆಚ್‌ಎಎಲ್, ಇಸ್ರೋ, ಟೈಟಾನ್ ಪ್ರಿಸಿಷನ್ ಮತ್ತು ಬಾಷ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮಶಿನಿಸ್ಟ್",
      "ಸಿಎನ್‌ಸಿ ವಿಎಂಸಿ ಆಪರೇಟರ್, ಟೂಲ್ ರೂಂ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹2.2 - 4.2 LPA / PSU Technician Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೨ ಲಕ್ಷ / ಪಿಎಸ್‌ಯು ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Lateral entry to 2nd year Polytechnic Diploma in Mechanical / Tool & Die Engineering.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಮೆಕ್ಯಾನಿಕಲ್ / ಟೂಲ್ & ಡೈ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Milling machine cutting metal gear teeth with coolant spray",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Machinist", "ಮಶಿನಿಸ್ಟ್", 2),
    alternativeRoutes: [
      "Can transition to GTTC Tool & Die Making or advanced CAD/CAM Mastercam certification.",
      "Eligible for Railway ALP and DRDO technician examinations."
    ],
    alternativeRoutesKn: [
      "ಜಿಟಿಟಿಸಿ ಅಥವಾ ಮಾಸ್ಟರ್‌ಕ್ಯಾಮ್ (Mastercam) ಸಿಎನ್‌ಸಿ ಸರ್ಟಿಫಿಕೇಶನ್‌ಗೆ ಮುಂದುವರಿಕೆ.",
      "ರೈಲ್ವೆ ಎಎಲ್‌ಪಿ ಮತ್ತು ಡಿಆರ್‌ಡಿಒ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "iti-draughtsman-civil",
    name: "ITI Draughtsman (Civil)",
    nameKn: "ಐಟಿಐ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್ (ಸಿವಿಲ್)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "PWD, Irrigation, Town Planning authorities and private builders hire certified AutoCAD draftsmen for municipal approval plans.",
    demandReasonKn: "ಪಿಡಬ್ಲ್ಯೂಡಿ, ನೀರಾವರಿ, ನಗರಾಭಿವೃದ್ಧಿ ಮತ್ತು ಬಿಲ್ಡರ್ಸ್‌ಗಳಲ್ಲಿ ಆಟೋಕ್ಯಾಡ್ ಸಿವಿಲ್ ನಕ್ಷೆ ತಯಾರಕರಿಗೆ ನಿರಂತರ ಬೇಡಿಕೆ.",
    overview: "Architectural and civil engineering drawing, site surveying, building plan approval drawings, 2D/3D AutoCAD, structural detailing, and building estimation.",
    overviewKn: "ಕಟ್ಟಡಗಳ ಸಿವಿಲ್ ನಕ್ಷೆ ತಯಾರಿಕೆ, ಆಟೋಕ್ಯಾಡ್ 2D/3D, ಸರ್ವೆ, ಸ್ಟ್ರಕ್ಚರಲ್ ಡೀಟೇಲಿಂಗ್ ಮತ್ತು ಅಂದಾಜು ಪಟ್ಟಿ ತಯಾರಿಕೆಯ ತರಬೇತಿ.",
    whatYouStudy: "Building Drawing, Surveying with Chain/Compass/Theodolite, RCC Detailing, Road & Bridge Drawing, AutoCAD, Building Bye-Laws, Quantity Estimation.",
    whatYouStudyKn: "ಕಟ್ಟಡ ರೇಖಾಚಿತ್ರ, ಸರ್ವೆ, ಆರ್‌ಸಿಸಿ ಡೀಟೇಲಿಂಗ್, ರಸ್ತೆ/ಸೇತುವೆ ನಕ್ಷೆ, ಆಟೋಕ್ಯಾಡ್ ಮತ್ತು ಅಂದಾಜು ವೆಚ್ಚ ಲೆಕ್ಕಾಚಾರ.",
    coreSubjects: "Draughtsman Civil Theory, AutoCAD Practical, Surveying, Workshop Calculation",
    coreSubjectsKn: "ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್ ಸಿವಿಲ್ ಥಿಯರಿ, ಆಟೋಕ್ಯಾಡ್ ಲ್ಯಾಬ್, ಸರ್ವೆ, ಗಣಿತ",
    jobsAfter: [
      "Draughtsman Grade-III / Tracer in PWD, RDPR, Irrigation, BBMP, BDA",
      "CAD Technician in Architectural Firms, Survey Assistant, Building Plan Consultant"
    ],
    jobsAfterKn: [
      "ಪಿಡಬ್ಲ್ಯೂಡಿ, ನೀರಾವರಿ ಮತ್ತು ಬಿಬಿಎಂಪಿಯಲ್ಲಿ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್ / ಟ್ರೇಸರ್",
      "ಆರ್ಕಿಟೆಕ್ಚರ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಸಿಎಡಿ ಟೆಕ್ನಿಷಿಯನ್, ಲೈಸೆನ್ಸ್‌ಡ್ ಬಿಲ್ಡಿಂಗ್ ಪ್ಲಾನರ್"
    ],
    startingSalary: "₹2.2 - 3.8 LPA / Govt Draughtsman Pay Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೩.೮ ಲಕ್ಷ / ಸರ್ಕಾರಿ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year Polytechnic Diploma in Civil Engineering.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["drawing-design", "maths"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Architectural CAD civil construction structural blueprint drafting",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹15,000 - ₹30,000/yr", "₹೧೫,೦೦೦ - ₹೩೦,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Draughtsman Civil", "ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್ ಸಿವಿಲ್", 2),
    alternativeRoutes: [
      "Can apply for Municipal Building Licensee permission to sign residential building plans.",
      "Can transition to GIS Mapping or Architecture Assistantship."
    ],
    alternativeRoutesKn: [
      "ಪಾಲಿಕೆಗಳಲ್ಲಿ ಕಟ್ಟಡ ನಕ್ಷೆ ಅನುಮೋದನೆಗೆ ಲೈಸೆನ್ಸ್‌ಡ್ ಪ್ಲಾನರ್ ಆಗಿ ನೋಂದಣಿ.",
      "ಜಿಐಎಸ್ ಮ್ಯಾಪಿಂಗ್ ಅಥವಾ ಆರ್ಕಿಟೆಕ್ಚರ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "iti-draughtsman-mechanical",
    name: "ITI Draughtsman (Mechanical)",
    nameKn: "ಐಟಿಐ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್ (ಮೆಕ್ಯಾನಿಕಲ್)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Mechanical drafting, 3D solid modeling (SolidWorks/Inventor) and machine assembly drawings for manufacturing enterprises.",
    demandReasonKn: "ಉತ್ಪಾದನಾ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಯಂತ್ರೋಪಕರಣಗಳ 3D ಮಾಡೆಲಿಂಗ್ (ಸಾಲಿಡ್‌ವರ್ಕ್ಸ್) ಮತ್ತು ನಕ್ಷೆ ತಯಾರಿಕೆಗೆ ಬೇಡಿಕೆ.",
    overview: "Machine component drawing, assembly and disassembly drawings, limits, fits and tolerances, SolidWorks / AutoCAD 3D modeling.",
    overviewKn: "ಯಂತ್ರಗಳ ಬಿಡಿಭಾಗಗಳ ರೇಖಾಚಿತ್ರ, 3D ಸಾಲಿಡ್ ಮಾಡೆಲಿಂಗ್, ಅಸೆಂಬ್ಲಿ ಡ್ರಾಯಿಂಗ್ ಮತ್ತು ಮೆಕ್ಯಾನಿಕಲ್ ಡ್ರಾಫ್ಟಿಂಗ್ ತರಬೇತಿ.",
    whatYouStudy: "Machine Drawing, Fasteners, Gears, Bearings, Couplings, Assembly Drawing, 2D AutoCAD, 3D CAD Modeling (SolidWorks/Catia).",
    whatYouStudyKn: "ಮಶಿನ್ ಡ್ರಾಯಿಂಗ್, ಗೇರ್‌ಗಳು, ಬೇರಿಂಗ್‌ಗಳು, ಆಟೋಕ್ಯಾಡ್ ಮತ್ತು 3D ಸಾಲಿಡ್‌ವರ್ಕ್ಸ್ ಮಾಡೆಲಿಂಗ್.",
    coreSubjects: "Mechanical Drafting Theory, CAD Lab Practical, Machine Design basics, Workshop Math",
    coreSubjectsKn: "ಮೆಕ್ಯಾನಿಕಲ್ ಡ್ರಾಫ್ಟಿಂಗ್, ಸಿಎಡಿ ಲ್ಯಾಬ್, ಯಂತ್ರ ವಿನ್ಯಾಸ, ವರ್ಕ್‌ಶಾಪ್ ಗಣಿತ",
    jobsAfter: [
      "Mechanical CAD Draftsman in HAL, ISRO, DRDO, Automotive Ancillary Units",
      "3D CAD Modeler, Design Assistant in tooling and machine manufacturing firms"
    ],
    jobsAfterKn: [
      "ಹೆಚ್‌ಎಎಲ್, ಇಸ್ರೋ ಮತ್ತು ಆಟೋಮೊಬೈಲ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮೆಕ್ಯಾನಿಕಲ್ ಸಿಎಡಿ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್",
      "3D ಸಿಎಡಿ ಮಾಡೆಲರ್, ಯಂತ್ರ ವಿನ್ಯಾಸ ಸಹಾಯಕ"
    ],
    startingSalary: "₹2.2 - 4.0 LPA / Technical Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೦ ಲಕ್ಷ / ತಾಂತ್ರಿಕ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year Polytechnic Diploma in Mechanical Engineering.",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["drawing-design", "machines"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Mechanical CAD gear mechanism 3D modeling blueprint on workstation",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹15,000 - ₹30,000/yr", "₹೧೫,೦೦೦ - ₹೩೦,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Draughtsman Mechanical", "ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್ ಮೆಕ್ಯಾನಿಕಲ್", 2),
    alternativeRoutes: [
      "Can progress to 3D Product Design, Tool Design, or Reverse Engineering.",
      "Eligible for Railway Carriage & Wagon technician roles."
    ],
    alternativeRoutesKn: [
      "3D ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನ್ ಅಥವಾ ಟೂಲ್ ಡಿಸೈನ್‌ಗೆ ಮುಂದುವರಿಕೆ.",
      "ರೈಲ್ವೆ ಕ್ಯಾರೇಜ್ & ವ್ಯಾಗನ್ ತಂತ್ರಜ್ಞ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "iti-electronic-mechanic",
    name: "ITI Electronic Mechanic Trade",
    nameKn: "ಐಟಿಐ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮೆಕ್ಯಾನಿಕ್ ಟ್ರೇಡ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (4 Semesters)",
    durationKn: "೨ ವರ್ಷಗಳು (೪ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via Kaushalya Karnataka",
    entranceExamsKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Huge recruitment in BEL, ISRO, defense electronics production, and electronic consumer goods manufacturing.",
    demandReasonKn: "ಬಿಇಎಲ್, ಇಸ್ರೋ ಮತ್ತು ಗ್ರಾಹಕ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಉತ್ಪಾದನಾ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಸರ್ಕ್ಯೂಟ್ ಟೆಕ್ನಿಷಿಯನ್‌ಗಳಿಗೆ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Soldering, SMD rework, PCB assembly, testing of audio/video systems, power supplies (SMPS/UPS), microcontrollers, and communication equipment.",
    overviewKn: "ಪಿಸಿಬಿ ಅಸೆಂಬ್ಲಿ, ಸಾಲ್ಡರಿಂಗ್, ಎಸ್‌ಎಂಡಿ (SMD) ಕಾಂಪೊನೆಂಟ್ಸ್, ಎಸ್‌ಎಂಪಿಸಿ ಪವರ್ ಸಪ್ಲೈ, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್ ಮತ್ತು ಕಮ್ಯುನಿಕೇಷನ್ ಸಾಧನಗಳ ರಿಪೇರಿ ತರಬೇತಿ.",
    whatYouStudy: "Active & Passive Components, Soldering & De-soldering, Power Supplies, Digital Electronics, Microcontrollers, Fiber Optics, CCTV & Security Systems.",
    whatYouStudyKn: "ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಕಾಂಪೊನೆಂಟ್ಸ್, ಸಾಲ್ಡರಿಂಗ್, ಡಿಜಿಟಲ್ ಸರ್ಕ್ಯೂಟ್‌ಗಳು, ಸಿಸಿಟಿವಿ ಅಳವಡಿಕೆ ಮತ್ತು ಆಪ್ಟಿಕಲ್ ಫೈಬರ್ ತಂತ್ರಜ್ಞಾನ.",
    coreSubjects: "Electronic Theory, Trade Practical, Digital Circuits Lab, Safety Regulations",
    coreSubjectsKn: "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಥಿಯರಿ, ಪ್ರಾಕ್ಟಿಕಲ್ ಲ್ಯಾಬ್, ಡಿಜಿಟಲ್ ಸರ್ಕ್ಯೂಟ್ಸ್, ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು",
    jobsAfter: [
      "Electronic Technician in BEL, ISRO, DRDO, BSNL, Indian Railways (Signal & Telecom)",
      "SMD Assembly Line Operator, CCTV & Security System Engineer, Medical Equipment Technician"
    ],
    jobsAfterKn: [
      "ಬಿಇಎಲ್, ಇಸ್ರೋ ಮತ್ತು ಭಾರತೀಯ ರೈಲ್ವೆ (ಸಿಗ್ನಲ್ & ಟೆಲಿಕಾಂ) ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಟೆಕ್ನಿಷಿಯನ್",
      "ಸಿಸಿಟಿವಿ ಮತ್ತು ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಗಳ ಇಂಜಿನಿಯರ್, ವೈದ್ಯಕೀಯ ಉಪಕರಣಗಳ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹2.2 - 4.2 LPA / Defense PSU Technical Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೨ - ೪.೨ ಲಕ್ಷ / ಪಿಎಸ್‌ಯು ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year Polytechnic Diploma in Electronics & Communication (ECE).",
    higherStudiesKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಕಮ್ಯುನಿಕೇಷನ್ (ECE) ಡಿಪ್ಲೊಮಾಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["computers", "machines"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Soldering electronic circuit board components with precision iron",
    smallFeeNote: createFeeNote("₹1,200 - ₹2,500/total", "₹೧,೨೦೦ - ₹೨,೫೦೦/ಒಟ್ಟು", "₹18,000 - ₹35,000/yr", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Govt ITI benefits apply.", "ಸರ್ಕಾರಿ ಐಟಿಐಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "Kaushalya Karnataka Portal & BEL",
      nameKn: "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಮತ್ತು ಬಿಇಎಲ್",
      url: "https://kaushalya.karnataka.gov.in/",
      note: "Centralized ITI admissions.",
      noteKn: "ಐಟಿಐ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createItiRoadmap("Electronic Mechanic", "ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮೆಕ್ಯಾನಿಕ್", 2),
    alternativeRoutes: [
      "Direct pathway to Indian Railway Signal & Telecommunication maintainer posts.",
      "Can set up independent electronics repair, home automation and CCTV consultancy."
    ],
    alternativeRoutesKn: [
      "ರೈಲ್ವೆ ಸಿಗ್ನಲ್ & ಟೆಲಿಕಾಂ ಮೇಂಟೆನರ್ ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.",
      "ಸ್ವಂತ ಸಿಸಿಟಿವಿ ಅಳವಡಿಕೆ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಸರ್ವಿಸ್ ಸಂಸ್ಥೆ ಆರಂಭಿಸಬಹುದು."
    ]
  }
];

// 5 Other 10th routes
const other10thRoutes = [
  {
    id: "gttc-tool-die",
    name: "GTTC Diploma in Tool & Die Making (4 Years)",
    nameKn: "ಜಿಟಿಟಿಸಿ ಟೂಲ್ & ಡೈ ಮೇಕಿಂಗ್ ಡಿಪ್ಲೊಮಾ (೪ ವರ್ಷ)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (including 1 Year Industry Internship)",
    durationKn: "೪ ವರ್ಷಗಳು (೧ ವರ್ಷ ಕೈಗಾರಿಕಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ಸಹಿತ)",
    eligibility: "Pass in 10th (SSLC) with minimum 50% marks in Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "GTTC State Common Entrance Test / 10th Merit Admission",
    entranceExamKn: "ಜಿಟಿಟಿಸಿ ರಾಜ್ಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ / ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "GTTC State Common Entrance Test / 10th Merit Admission",
    entranceExamsKn: "ಜಿಟಿಟಿಸಿ ರಾಜ್ಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ / ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "GTTC boasts near 100% placement track record across Bengaluru and international tool manufacturing centres with guaranteed stipends.",
    demandReasonKn: "ಜಿಟಿಟಿಸಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ತರಬೇತಿ ಪಡೆದವರಿಗೆ ಗ್ಯಾರಂಟಿ ಸ್ಟೈಫಂಡ್ ಸಹಿತ ನೂರಕ್ಕೆ ನೂರು ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Government Tool Room & Training Centre (GTTC) flagship program in precision plastic injection moulds, press tools, dies, CNC programming and CAD/CAM.",
    overviewKn: "ಸರ್ಕಾರಿ ಟೂಲ್ ರೂಂ ಮತ್ತು ತರಬೇತಿ ಕೇಂದ್ರದ (GTTC) ಪ್ರತಿಷ್ಠಿತ ಕೋರ್ಸ್; ಪ್ಲಾಸ್ಟಿಕ್ ಮೋಲ್ಡ್ಸ್, ಪ್ರೆಸ್ ಟೂಲ್ಸ್, ಡೈಸ್ ಮತ್ತು ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ತರಬೇತಿ.",
    whatYouStudy: "Press Tool Design, Plastic Mould Design, Die Casting Dies, CNC Milling & Turning, Wire EDM, CMM Metrology, 1-year Industry Internship.",
    whatYouStudyKn: "ಪ್ರೆಸ್ ಟೂಲ್ ಡಿಸೈನ್, ಪ್ಲಾಸ್ಟಿಕ್ ಮೋಲ್ಡ್ ವಿನ್ಯಾಸ, ವೈರ್ ಇಡಿಎಂ (EDM), ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮತ್ತು ೧ ವರ್ಷದ ಇಂಟರ್ನ್‌ಶಿಪ್.",
    coreSubjects: "Tool Design, CNC Machining, Metallurgy, Metrology, Mould Making Practical",
    coreSubjectsKn: "ಟೂಲ್ ಡಿಸೈನ್, ಸಿಎನ್‌ಸಿ ಯಂತ್ರಗಳು, ಮೆಟಲರ್ಜಿ, ಮೋಲ್ಡ್ ಮೇಕಿಂಗ್",
    jobsAfter: [
      "Tool & Die Designer, CNC Programmer in Toyota, Bosch, Volvo, Titan, HAL",
      "Production Specialist in Denmark, Germany and Gulf manufacturing firms"
    ],
    jobsAfterKn: [
      "ಟೊಯೋಟಾ, ಬಾಷ್, ಟೈಟಾನ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಟೂಲ್ & ಡೈ ಡಿಸೈನರ್, ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮರ್",
      "ಜರ್ಮನಿ, ಡೆನ್ಮಾರ್ಕ್ ಮತ್ತು ಗಲ್ಫ್ ದೇಶಗಳಲ್ಲಿ ಕೈಗಾರಿಕಾ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹3.5 - 6.5 LPA / ₹8.0 - 16.0 LPA (International placements)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ವಿದೇಶಗಳಲ್ಲಿ ₹೮.೦ - ೧೬.೦ ಲಕ್ಷ",
    higherStudies: "Lateral entry to 2nd year B.E. in Tool Engineering / Mechanical / Production via DCET.",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಟೂಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಮೆಕ್ಯಾನಿಕಲ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "GTTC precision tool and die press machinery workshop",
    smallFeeNote: createFeeNote("₹15,000 - ₹25,000/yr", "₹೧೫,೦೦೦ - ₹೨೫,೦೦೦/ವರ್ಷ", "Govt Society Training", "ಸರ್ಕಾರಿ ಸ್ವಾಯತ್ತ ಸಂಸ್ಥೆ", "Stipend of ₹8,000 - ₹12,000/mo provided during 4th year industrial internship.", "೪ನೇ ವರ್ಷದ ಕೈಗಾರಿಕಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ಅವಧಿಯಲ್ಲಿ ಮಾಸಿಕ ₹೮,೦೦೦ - ೧೨,೦೦೦ ಸ್ಟೈಫಂಡ್ ದೊರೆಯುತ್ತದೆ.", "Government Tool Room & Training Centre (GTTC)", "https://gttc.karnataka.gov.in/"),
    entrancePortal: {
      name: "GTTC Karnataka Official Portal",
      nameKn: "ಜಿಟಿಟಿಸಿ ಕರ್ನಾಟಕ ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
      url: "https://gttc.karnataka.gov.in/",
      note: "Admission portal across 30+ GTTC training centres in Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ೩೦ಕ್ಕೂ ಹೆಚ್ಚು ಜಿಟಿಟಿಸಿ ಕೇಂದ್ರಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass with 50%+ in Maths and Science.", descKn: "ಗಣಿತ-ವಿಜ್ಞಾನದಲ್ಲಿ ೫೦% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "GTTC Entrance / Merit Admission", titleKn: "ಜಿಟಿಟಿಸಿ ಪ್ರವೇಶ", desc: "Apply online on GTTC portal for nearest center.", descKn: "ಜಿಟಿಟಿಸಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹತ್ತಿರದ ಕೇಂದ್ರಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "Years 1 to 3: Intensive Training", titleKn: "೧ ರಿಂದ ೩ನೇ ವರ್ಷ: ತೀವ್ರ ತರಬೇತಿ", desc: "Rigorous shop floor precision machining, CAD design and CNC programming.", descKn: "ವರ್ಕ್‌ಶಾಪ್ ಯಂತ್ರಗಳು, ಸಿಎಡಿ ವಿನ್ಯಾಸ ಮತ್ತು ಸಿಎನ್‌ಸಿ ತರಬೇತಿ." },
      { step: 4, title: "Year 4: Paid Industry Internship", titleKn: "೪ನೇ ವರ್ಷ: ಸ್ಟೈಫಂಡ್ ಸಹಿತ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Full-time industrial internship in leading manufacturing companies with stipend.", descKn: "ಪ್ರಮುಖ ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್‌ನೊಂದಿಗೆ ಪ್ರಾಯೋಗಿಕ ಕಾರ್ಯ." },
      { step: 5, title: "Global Tooling Career / BE Lateral", titleKn: "ಜಾಗತಿಕ ಟೂಲಿಂಗ್ ವೃತ್ತಿ / ಬಿಇ ಪ್ರವೇಶ", desc: "Senior Tool Maker, CAD/CAM Specialist or join 2nd year B.E.", descKn: "ಹಿರಿಯ ಟೂಲ್ ಮೇಕರ್, ಸಿಎಡಿ ತಜ್ಞ ಅಥವಾ ೨ನೇ ವರ್ಷದ ಬಿಇಗೆ ಪ್ರವೇಶ." }
    ],
    alternativeRoutes: [
      "Direct pathway to German and Danish precision manufacturing employment.",
      "Eligible for lateral entry to B.E. Mechanical / Manufacturing."
    ],
    alternativeRoutesKn: [
      "ವಿದೇಶಿ ನಿಖರ ಉತ್ಪಾದನಾ ಕಂಪನಿಗಳಿಗೆ ನೇರ ಉದ್ಯೋಗಾವಕಾಶ.",
      "ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ."
    ]
  },
  {
    id: "paramedical-diploma-10th",
    name: "Paramedical Diplomas (DMLT, X-Ray, Health Inspector - 3 Yrs)",
    nameKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಡಿಪ್ಲೊಮಾ (DMLT, ಎಕ್ಸ್‌ರೇ, ಹೆಲ್ತ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್)",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years for 10th Pass (2 Years for PU Science)",
    durationKn: "೩ ವರ್ಷಗಳು (೧೦ನೇ ನಂತರ) / ೨ ವರ್ಷಗಳು (ಪಿಯು ನಂತರ)",
    eligibility: "Pass in 10th (SSLC) with Science subjects.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via Paramedical Board Karnataka (PMBK)",
    entranceExamKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಕರ್ನಾಟಕ (PMBK) ಮೂಲಕ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via Paramedical Board Karnataka (PMBK)",
    entranceExamsKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಕರ್ನಾಟಕ (PMBK) ಮೂಲಕ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Hospitals, diagnostic laboratories, and government PHCs across all 31 districts of Karnataka continuously recruit paramedical technicians.",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ೩೧ ಜಿಲ್ಲೆಗಳ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಖಾಸಗಿ ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಲ್ಯಾಬ್ ಟೆಕ್ನಿಷಿಯನ್, ಎಕ್ಸ್‌ರೇ ತಜ್ಞರಿಗೆ ನಿರಂತರ ಬೇಡಿಕೆ.",
    overview: "Diagnostic medical laboratory technology (DMLT), medical imaging/X-Ray (DMXT), health inspector certification, and operation theatre technology (DOT).",
    overviewKn: "ವೈದ್ಯಕೀಯ ರಕ್ತ ಪರೀಕ್ಷೆ (DMLT), ಎಕ್ಸ್‌ರೇ ಮತ್ತು ಸ್ಕ್ಯಾನಿಂಗ್ (DMXT), ಆರೋಗ್ಯ ಪರಿವೀಕ್ಷಕ (Health Inspector) ಮತ್ತು ಆಪರೇಷನ್ ಥಿಯೇಟರ್ ತಂತ್ರಜ್ಞಾನ.",
    whatYouStudy: "Clinical Biochemistry, Pathology, Microbiology, Hematology, Blood Banking, Radiation Safety, Community Hygiene & Epidemic Prevention.",
    whatYouStudyKn: "ಕ್ಲಿನಿಕಲ್ ಬಯೋಕೆಮಿಸ್ಟ್ರಿ, ಮೈಕ್ರೋಬಯಾಲಜಿ, ರಕ್ತ ಪರೀಕ್ಷೆ, ಕ್ಷ-ಕಿರಣ (X-Ray) ಸುರಕ್ಷತೆ ಮತ್ತು ಸಾಂಕ್ರಾಮಿಕ ರೋಗ ನಿಯಂತ್ರಣ.",
    coreSubjects: "Pathology, Microbiology, Biochemistry, Diagnostic Techniques, Hospital Ethics",
    coreSubjectsKn: "ಪೆಥಾಲಜಿ, ಮೈಕ್ರೋಬಯಾಲಜಿ, ಬಯೋಕೆಮಿಸ್ಟ್ರಿ, ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ತಂತ್ರಗಳು",
    jobsAfter: [
      "Medical Laboratory Technician in Govt District Hospitals, Jayadeva, Victoria, Manipal, Anand Diagnostic",
      "Health Inspector / Junior Health Assistant in BBMP, Health & Family Welfare Department, PHCs"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆಗಳು, ಜಯದೇವ, ವಿಕ್ಟೋರಿಯಾ ಮತ್ತು ಖಾಸಗಿ ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಮೆಡಿಕಲ್ ಲ್ಯಾಬ್ ಟೆಕ್ನಿಷಿಯನ್",
      "ಬಿಬಿಎಂಪಿ ಮತ್ತು ಆರೋಗ್ಯ ಇಲಾಖೆಯಲ್ಲಿ ಹೆಲ್ತ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ / ಕಿರಿಯ ಆರೋಗ್ಯ ಸಹಾಯಕ"
    ],
    startingSalary: "₹2.4 - 4.5 LPA / Health Department Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೪ - ೪.೫ ಲಕ್ಷ / ಆರೋಗ್ಯ ಇಲಾಖೆ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Lateral entry to 2nd year B.Sc Medical Laboratory Technology (B.Sc MLT) or B.Sc Imaging.",
    higherStudiesKn: "೨ನೇ ವರ್ಷದ ಬಿಎಸ್ಸಿ ಮೆಡಿಕಲ್ ಲ್ಯಾಬ್ ಟೆಕ್ನಾಲಜಿ (B.Sc MLT) ಪದವಿಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/nursing-healthcare.jpg",
    imageCredit: "Photo by Hush Naidoo Jade on Unsplash",
    imageAlt: "Healthcare medical laboratory microscope diagnostic tests",
    smallFeeNote: createFeeNote("₹4,000 - ₹8,000/yr", "₹೪,೦೦೦ - ₹೮,೦೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Centralized counselling under Karnataka Paramedical Board.", "ಕರ್ನಾಟಕ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಮಂಡಳಿ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ಪ್ರವೇಶ.", "Paramedical Board Karnataka (PMBK)", "http://www.pmbkarnataka.org/"),
    entrancePortal: {
      name: "Paramedical Board Karnataka (PMBK)",
      nameKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಕರ್ನಾಟಕ",
      url: "http://www.pmbkarnataka.org/",
      note: "Centralized admission and examination board for all paramedical courses.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಕೋರ್ಸ್‌ಗಳ ಅಧಿಕೃತ ಮಂಡಳಿ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass with Science.", descKn: "ವಿಜ್ಞಾನ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PMBK Centralized Application", titleKn: "ಪಿಎಂಬಿಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ", desc: "Apply on Paramedical Board portal for district medical college quotas.", descKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "3-Year Paramedical Course", titleKn: "೩ ವರ್ಷಗಳ ಕೋರ್ಸ್", desc: "Theory, laboratory diagnostics, and clinical hospital rotations.", descKn: "ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ ಮತ್ತು ಅಧ್ಯಯನ." },
      { step: 4, title: "Board Certification & Registration", titleKn: "ಮಂಡಳಿಯ ಪ್ರಮಾಣಪತ್ರ", desc: "Register as certified Paramedical Practitioner with Karnataka Board.", descKn: "ಕರ್ನಾಟಕ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಮಂಡಳಿಯಲ್ಲಿ ನೋಂದಾಯಿತರಾಗಿ." },
      { step: 5, title: "Hospital Diagnostic Career", titleKn: "ಆಸ್ಪತ್ರೆ / ಲ್ಯಾಬ್ ವೃತ್ತಿ", desc: "Laboratory Technologist, Health Inspector or start diagnostic collection center.", descKn: "ಲ್ಯಾಬ್ ಟೆಕ್ನಿಷಿಯನ್, ಹೆಲ್ತ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ ಅಥವಾ ಸ್ವಂತ ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ಕೇಂದ್ರ." }
    ],
    alternativeRoutes: [
      "Can open own diagnostic blood collection center or X-Ray clinic with radiologist tie-up.",
      "Eligible for Junior Health Assistant (Male/Female) government recruitments."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ರಕ್ತ ಪರೀಕ್ಷಾ ಸಂಗ್ರಹ ಕೇಂದ್ರ ಅಥವಾ ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ಕ್ಲಿನಿಕ್ ಆರಂಭಿಸಬಹುದು.",
      "ಸರ್ಕಾರಿ ಕಿರಿಯ ಆರೋಗ್ಯ ಸಹಾಯಕರ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "sainik-school-entry",
    name: "Sainik School & Military College Cadets (NDA Foundation)",
    nameKn: "ಸೈನಿಕ ಶಾಲೆ ಮತ್ತು ಮಿಲಿಟರಿ ಕಾಲೇಜು ಪ್ರವೇಶ (NDA ತಳಹದಿ)",
    level: "after_10th",
    category: "govt_defence",
    pathGroup: "govt_defence",
    pathGroupKn: "ಸರ್ಕಾರಿ ಮತ್ತು ರಕ್ಷಣಾ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "2 Years (PU Science + Military Training)",
    durationKn: "೨ ವರ್ಷಗಳು (ಪಿಯು ವಿಜ್ಞಾನ + ಮಿಲಿಟರಿ ತರಬೇತಿ)",
    eligibility: "Class 10 pass with medical fitness standards prescribed by Armed Forces.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣತೆ ಮತ್ತು ರಕ್ಷಣಾ ಪಡೆಗಳ ದೈಹಿಕ ಫಿಟ್‌ನೆಸ್.",
    entranceExam: "All India Sainik School Entrance Examination (AISSEE / NTA) & Medical Board",
    entranceExamKn: "ಅಖಿಲ ಭಾರತ ಸೈನಿಕ ಶಾಲೆ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ (AISSEE) ಮತ್ತು ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ",
    entranceExams: "All India Sainik School Entrance Examination (AISSEE / NTA) & Medical Board",
    entranceExamsKn: "ಅಖಿಲ ಭಾರತ ಸೈನಿಕ ಶಾಲೆ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ (AISSEE) ಮತ್ತು ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ",
    demandTag: "high-demand",
    demandReason: "The premier disciplined pipeline for Karnataka boys and girls aiming to become commissioned officers in Indian Army, Navy and Air Force.",
    demandReasonKn: "ಭಾರತೀಯ ಸೇನೆ, ನೌಕಾಪಡೆ ಮತ್ತು ವಾಯುಪಡೆಯಲ್ಲಿ ಕಮಿಷನ್ಡ್ ಆಫೀಸರ್ ಆಗಲು ಕರ್ನಾಟಕದ ಬಾಲಕ-ಬಾಲಕಿಯರ ಹೆಮ್ಮೆಯ ಮಾರ್ಗ.",
    overview: "Rigorous residential 10+2 Science education coupled with military drill, physical obstacle training, leadership development and direct NDA mentoring.",
    overviewKn: "ಸೈನಿಕ ಶಾಲೆಗಳಲ್ಲಿ (ವಿಜಯಪುರ, ಕೊಡಗು) ಪಿಯು ವಿಜ್ಞಾನ ಶಿಕ್ಷಣದೊಂದಿಗೆ ಶಿಸ್ತು, ಕಮಾಂಡೋ ಡ್ರಿಲ್, ನಾಯಕತ್ವ ಮತ್ತು ಎನ್‌ಡಿಎ ತರಬೇತಿ.",
    whatYouStudy: "CBSE / State PU Science (Physics, Chemistry, Maths), Obstacle Courses, Military History, Cross-Country Running, Firing Training, SSB Interview Prep.",
    whatYouStudyKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಗಣಿತ, ಭೌತಶಾಸ್ತ್ರ), ಕ್ರಾಸ್ ಕಂಟ್ರಿ ಓಟ, ಶೂಟಿಂಗ್ ತರಬೇತಿ, ರಕ್ಷಣಾ ಇತಿಹಾಸ ಮತ್ತು ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ ತಯಾರಿ.",
    coreSubjects: "Physics, Mathematics, Chemistry, Physical Fitness, Officer Like Qualities (OLQ)",
    coreSubjectsKn: "ಭೌತಶಾಸ್ತ್ರ, ಗಣಿತ, ದೈಹಿಕ ಶಿಕ್ಷಣ, ನಾಯಕತ್ವ ಗುಣಗಳು",
    jobsAfter: [
      "Lieutenant in Indian Army, Sub-Lieutenant in Indian Navy, Flying Officer in Indian Air Force",
      "Short Service Commissioned Officer, NDA Cadet"
    ],
    jobsAfterKn: [
      "ಭಾರತೀಯ ಸೇನೆಯಲ್ಲಿ ಲೆಫ್ಟಿನೆಂಟ್, ನೌಕಾಪಡೆಯಲ್ಲಿ ಸಬ್-ಲೆಫ್ಟಿನೆಂಟ್, ವಾಯುಪಡೆಯಲ್ಲಿ ಫ್ಲೈಯಿಂಗ್ ಆಫೀಸರ್",
      "ರಾಷ್ಟ್ರೀಯ ರಕ್ಷಣಾ ಅಕಾಡೆಮಿ (NDA) ಕೆಡೆಟ್"
    ],
    startingSalary: "₹56,100/mo (Stipend during NDA/IMA training) + ₹1.0 - 1.8 LPA per month as Officer",
    startingSalaryKn: "ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ₹೫೬,೧೦೦/ತಿಂಗಳಿಗೆ + ಕಮಿಷನ್ ಆದ ನಂತರ ₹೧.೦ - ೧.೮ ಲಕ್ಷ/ತಿಂಗಳು",
    higherStudies: "Degree from Jawaharlal Nehru University (JNU) via National Defence Academy (NDA Khadakwasla).",
    higherStudiesKn: "ರಾಷ್ಟ್ರೀಯ ರಕ್ಷಣಾ ಅಕಾಡೆಮಿ (NDA) ಮೂಲಕ ಜೆಎನ್‌ಯು (JNU) ಪದವಿ.",
    interestTags: ["sports-defence", "maths"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Military cadet uniform training drill and leadership obstacle exercise",
    smallFeeNote: createFeeNote("₹85,000 - ₹1,40,000/yr (heavily subsidized)", "₹೮೫,೦೦೦ - ₹೧,೪೦,೦೦೦/ವರ್ಷ", "Residential Academy", "ವಸತಿ ಶಾಲೆ", "Karnataka Govt provides substantial fee scholarship for domicile cadets based on parental income.", "ಕರ್ನಾಟಕ ಸರ್ಕಾರವು ರಾಜ್ಯದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆದಾಯ ಆಧಾರಿತ ಉದಾರ ಶುಲ್ಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೀಡುತ್ತದೆ.", "Sainik School Society / Ministry of Defence", "https://sainikschoolsociety.in/"),
    entrancePortal: {
      name: "Sainik School Society & NTA",
      nameKn: "ಸೈನಿಕ ಸ್ಕೂಲ್ ಸೊಸೈಟಿ ಮತ್ತು ಎನ್‌ಟಿಎ",
      url: "https://exams.nta.ac.in/AISSEE/",
      note: "Official national admission testing portal.",
      noteKn: "ಅಖಿಲ ಭಾರತ ಸೈನಿಕ ಶಾಲೆ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with high physical fitness and medical standards.", descKn: "ಉತ್ತಮ ಅಂಕ ಮತ್ತು ದೈಹಿಕ ಅರ್ಹತೆಯೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "AISSEE Class 11 Admission", titleKn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆ", desc: "Appear for national entrance test for Sainik School Bijapur / Kodagu.", descKn: "ವಿಜಯಪುರ ಅಥವಾ ಕೊಡಗು ಸೈನಿಕ ಶಾಲೆಗೆ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "2 Years NDA Mentorship", titleKn: "೨ ವರ್ಷಗಳ ತರಬೇತಿ", desc: "PU Science with intensive SSB interview coaching and outdoor drill.", descKn: "ಪಿಯು ವಿಜ್ಞಾನ ಮತ್ತು ಸೇನಾ ಸಂದರ್ಶನದ ೨ ವರ್ಷಗಳ ವಸತಿ ತರಬೇತಿ." },
      { step: 4, title: "UPSC NDA Written Exam & SSB", titleKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಪರೀಕ್ಷೆ", desc: "Clear national UPSC NDA examination and 5-day SSB interview board.", descKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಪರೀಕ್ಷೆ ಮತ್ತು ೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ ಪಾಸು ಮಾಡಿ." },
      { step: 5, title: "National Defence Academy (NDA)", titleKn: "ರಾಷ್ಟ್ರೀಯ ರಕ್ಷಣಾ ಅಕಾಡೆಮಿ (NDA)", desc: "Join NDA Khadakwasla, Pune as Gentlemen/Lady Cadet to become Armed Forces Officer.", descKn: "ಪುಣೆಯ ಎನ್‌ಡಿಎ ಸೇರಿ ಭಾರತೀಯ ಸೇನೆಯಲ್ಲಿ ಉನ್ನತ ಅಧಿಕಾರಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "If not selected in NDA: eligible for technical entry schemes (TES) in Indian Army.",
      "Eligible for KCET Engineering, Central Armed Police Forces (CAPF) and merchant navy."
    ],
    alternativeRoutesKn: [
      "ಎನ್‌ಡಿಎ ಸಿಗದಿದ್ದರೆ: ಸೇನಾ ತಾಂತ್ರಿಕ ಎಂಟ್ರಿ (TES) ಅಥವಾ ಕೆಸಿಇಟಿ ಇಂಜಿನಿಯರಿಂಗ್.",
      "ಕೇಂದ್ರ ಸಶಸ್ತ್ರ ಮೀಸಲು ಪಡೆಗಳು (CAPF) ಮತ್ತು ಮರ್ಚೆಂಟ್ ನೇವಿ ಪ್ರವೇಶ."
    ]
  },
  {
    id: "navodaya-kv-stream",
    name: "JNV & Kendriya Vidyalaya 10+2 Transition",
    nameKn: "ಜವಾಹರ್ ನವೋದಯ & ಕೇಂದ್ರೀಯ ವಿದ್ಯಾಲಯ ೧೦+೨ ಪ್ರವೇಶ",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (Class 11 & 12 CBSE)",
    durationKn: "೨ ವರ್ಷಗಳು (೧೧ & ೧೨ನೇ ಸಿಬಿಎಸ್‌ಇ)",
    eligibility: "Pass in 10th standard from rural schools (for JNV) or defence/central govt wards/merit (for KV).",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣತೆ (ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನವೋದಯದಲ್ಲಿ ಆದ್ಯತೆ).",
    entranceExam: "JNV Lateral Entry Selection Test (Class 11) / KV Merit Enrollment",
    entranceExamKn: "ಜೆಎನ್‌ವಿ ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ / ಕೆವಿ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "JNV Lateral Entry Selection Test (Class 11) / KV Merit Enrollment",
    entranceExamsKn: "ಜೆಎನ್‌ವಿ ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ / ಕೆವಿ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "100% free high-quality residential CBSE education for rural students in JNV, with unmatched track record in JEE and NEET.",
    demandReasonKn: "ಗ್ರಾಮೀಣ ಪ್ರತಿಭೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ವಸತಿ ಸಹಿತ ಅತ್ಯುನ್ನತ ಸಿಬಿಎಸ್‌ಇ ಶಿಕ್ಷಣ ಮತ್ತು ಜೆಇಇ/ನೀಟ್ ಉಚಿತ ತರಬೇತಿ.",
    overview: "Central government CBSE residential education in Jawahar Navodaya Vidyalayas (one in every Karnataka district) and Kendriya Vidyalayas.",
    overviewKn: "ಕರ್ನಾಟಕದ ಪ್ರತಿಯೊಂದು ಜಿಲ್ಲೆಯಲ್ಲಿರುವ ಜವಾಹರ್ ನವೋದಯ ವಿದ್ಯಾಲಯಗಳಲ್ಲಿ (JNV) ಉಚಿತ ಸಿಬಿಎಸ್‌ಇ ಶಿಕ್ಷಣ, ವಸತಿ ಮತ್ತು ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾ ತಯಾರಿ.",
    whatYouStudy: "CBSE Class 11 & 12 Science (PCM/PCB) or Commerce, Advanced Labs, Smart Classroom Learning, Integrated JEE/NEET Foundation.",
    whatYouStudyKn: "ಸಿಬಿಎಸ್‌ಇ ೧೧ & ೧೨ನೇ ವಿಜ್ಞಾನ ಅಥವಾ ವಾಣಿಜ್ಯ, ಸ್ಮಾರ್ಟ್ ಕ್ಲಾಸ್‌ರೂಮ್ ಮತ್ತು ನೀಟ್/ಜೆಇಇ ತರಬೇತಿ.",
    coreSubjects: "CBSE Curriculum (Science / Commerce / Humanities), Sports, Co-curricular Activities",
    coreSubjectsKn: "ಸಿಬಿಎಸ್‌ಇ ಪಠ್ಯಕ್ರಮ, ಕ್ರೀಡೆ, ವ್ಯಕ್ತಿತ್ವ ವಿಕಸನ",
    jobsAfter: [
      "Direct pathway to IITs, NITs, AIIMS, Central Universities via JEE/NEET/CUET",
      "Eligible for all national competitive scholarships and civil services preparation"
    ],
    jobsAfterKn: [
      "ಐಐಟಿ, ಎನ್‌ಐಟಿ, ಏಮ್ಸ್ ಮತ್ತು ಕೇಂದ್ರ ವಿವಿಗಳಿಗೆ ಜೆಇಇ/ನೀಟ್ ಮೂಲಕ ಪ್ರವೇಶ",
      "ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದ ಉನ್ನತ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳಿಗೆ ನೇರ ಮುನ್ನಡೆ"
    ],
    startingSalary: "Academic Foundation Stage",
    startingSalaryKn: "ಶೈಕ್ಷಣಿಕ ಅಡಿಪಾಯ ಹಂತ",
    higherStudies: "B.Tech (IIT/NIT), MBBS (AIIMS), B.Sc Research (IISc), Central University Honors via CUET.",
    higherStudiesKn: "ಐಐಟಿ/ಎನ್‌ಐಟಿಗಳಲ್ಲಿ ಬಿ.ಟೆಕ್, ಏಮ್ಸ್‌ನಲ್ಲಿ ಎಂಬಿಬಿಎಸ್, ಐಐಎಸ್ಸಿ ಸಂಶೋಧನೆ.",
    interestTags: ["maths", "biology", "teaching"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Students studying in residential school library with modern books",
    smallFeeNote: createFeeNote("100% Free (JNV)", "ಸಂಪೂರ್ಣ ಉಚಿತ (ನವೋದಯ)", "Nominal (KV ₹800/mo)", "ಕಡಿಮೆ ಶುಲ್ಕ (ಕೆವಿ)", "Free boarding, lodging, uniforms and textbooks for all students in Navodaya Vidyalayas.", "ನವೋದಯ ವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಊಟ, ವಸತಿ, ಯೂನಿಫಾರ್ಮ್ ಮತ್ತು ಪುಸ್ತಕಗಳು ಸಂಪೂರ್ಣ ಉಚಿತ.", "Navodaya Vidyalaya Samiti (NVS)", "https://navodaya.gov.in/"),
    entrancePortal: {
      name: "Navodaya Vidyalaya Samiti Portal",
      nameKn: "ನವೋದಯ ವಿದ್ಯಾಲಯ ಸಮಿತಿ ಪೋರ್ಟಲ್",
      url: "https://navodaya.gov.in/",
      note: "Class 11 lateral entry registration portal.",
      noteKn: "೧೧ನೇ ತರಗತಿ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th from any rural or government school.", descKn: "ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "JNV Class 11 Lateral Test", titleKn: "ನವೋದಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ", desc: "Appear for NVS lateral selection exam held in every district.", descKn: "ಜಿಲ್ಲಾವಾರು ನಡೆಯುವ ನವೋದಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "2-Year Free Residential 10+2", titleKn: "೨ ವರ್ಷ ಉಚಿತ ವಸತಿ ಶಿಕ್ಷಣ", desc: "Enjoy 100% free food, stay, textbooks and digital learning.", descKn: "ಉಚಿತ ವಸತಿ, ಊಟ ಮತ್ತು ಅತ್ಯುತ್ತಮ ಸಿಬಿಎಸ್‌ಇ ಶಿಕ್ಷಣ." },
      { step: 4, title: "JEE / NEET / CUET Cracking", titleKn: "ಜೆಇಇ / ನೀಟ್ ಪರೀಕ್ಷೆಗಳು", desc: "Benefit from high-standard in-house coaching in JNV campuses.", descKn: "ಕ್ಯಾಂಪಸ್‌ನಲ್ಲಿಯೇ ಉಚಿತ ಜೆಇಇ/ನೀಟ್ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾ ತರಬೇತಿ." },
      { step: 5, title: "Premier Higher Education", titleKn: "ಉನ್ನತ ಶಿಕ್ಷಣ ಪ್ರವೇಶ", desc: "Join IITs, NIT Surathkal, AIIMS or Central Universities.", descKn: "ಐಐಟಿ, ಎನ್‌ಐಟಿ ಸುರತ್ಕಲ್, ಏಮ್ಸ್ ಅಥವಾ ಐಐಎಸ್ಸಿ ಸೇರಿ." }
    ],
    alternativeRoutes: [
      "Can choose Kendriya Vidyalaya (KV) in district headquarters if seats are available.",
      "Eligible for Prime Minister's special scholarship programs."
    ],
    alternativeRoutesKn: [
      "ಜಿಲ್ಲಾ ಕೇಂದ್ರಗಳ ಕೇಂದ್ರೀಯ ವಿದ್ಯಾಲಯಗಳಲ್ಲಿಯೂ (KV) ಪ್ರವೇಶ ಪಡೆಯಬಹುದು.",
      "ಪ್ರಧಾನಮಂತ್ರಿ ವಿಶೇಷ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "apprenticeship-pmkvy",
    name: "National Apprenticeship (NAPS) & PMKVY Skill Certifications",
    nameKn: "ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ (NAPS) & ಪಿಎಂಕೆವಿವೈ ಕೌಶಲ್ಯ ಕೋರ್ಸ್‌ಗಳು",
    level: "after_10th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "6 Months to 1 Year (with Monthly Stipend)",
    durationKn: "೬ ತಿಂಗಳಿಂದ ೧ ವರ್ಷ (ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಸಹಿತ)",
    eligibility: "Pass in 10th standard (SSLC) with minimum 14 years age.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಉತ್ತೀರ್ಣತೆ ಮತ್ತು ಕನಿಷ್ಠ ೧೪ ವರ್ಷ ವಯಸ್ಸು.",
    entranceExam: "Direct Registration on Skill India Digital Portal & Apprenticeship Gateway",
    entranceExamKn: "ಸ್ಕಿಲ್ ಇಂಡಿಯಾ ಡಿಜಿಟಲ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೇರ ನೋಂದಣಿ",
    entranceExams: "Direct Registration on Skill India Digital Portal & Apprenticeship Gateway",
    entranceExamsKn: "ಸ್ಕಿಲ್ ಇಂಡಿಯಾ ಡಿಜಿಟಲ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೇರ ನೋಂದಣಿ",
    demandTag: "high-demand",
    demandReason: "Karnataka Yuva Nidhi and Central Government NAPS mandate monthly stipend (₹7,000 - ₹12,000) for on-the-job training in recognized industries.",
    demandReasonKn: "ಕಲಿಕೆಯ ಜೊತೆಗೆ ಮಾಸಿಕ ₹೭,೦೦೦ - ೧೨,೦೦೦ ಸರ್ಕಾರಿ ಸ್ಟೈಫಂಡ್ ನೀಡುವ ಆನ್-ದಿ-ಜಾಬ್ ತರಬೇತಿ ಯೋಜನೆ.",
    overview: "Direct on-the-job apprenticeship in industries under National Apprenticeship Promotion Scheme (NAPS) and NSDC certified short-term skill programs.",
    overviewKn: "ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ನೇರ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ, ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಕೌಶಲ್ಯ ಪ್ರಮಾಣಪತ್ರ ನೀಡುವ ಅಧಿಕೃತ ಕೇಂದ್ರ/ರಾಜ್ಯ ಯೋಜನೆ.",
    whatYouStudy: "On-the-job Shop Floor Skills, Industrial Safety, CNC Operations, Warehouse Logistics, Retail Operations, Solar Panel Installation, Quality Assurance.",
    whatYouStudyKn: "ಕೈಗಾರಿಕಾ ಪ್ರಾಯೋಗಿಕ ಕೆಲಸ, ಸುರಕ್ಷತಾ ನಿಯಮಗಳು, ಸಿಎನ್‌ಸಿ ಮಶಿನಿಂಗ್, ಲಾಜಿಸ್ಟಿಕ್ಸ್, ಸೋಲಾರ್ ಅಳವಡಿಕೆ ಮತ್ತು ಕ್ವಾಲಿಟಿ ಅಶ್ಯುರೆನ್ಸ್.",
    coreSubjects: "On-the-job Training, Workplace Safety, Basic Digital Literacy, Domain Specific Practical",
    coreSubjectsKn: "ಆನ್-ದಿ-ಜಾಬ್ ತರಬೇತಿ, ಸುರಕ್ಷತೆ, ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ, ಪ್ರಾಯೋಗಿಕ ಕೆಲಸ",
    jobsAfter: [
      "Permanent Machine Operator, Quality Inspector, Certified Solar Technician in Toyota, Bosch, TVS",
      "Logistics Associate, Warehouse Inventory Executive, E-Commerce Delivery Operations Lead"
    ],
    jobsAfterKn: [
      "ಟೊಯೋಟಾ, ಟಿವಿಎಸ್ ಮತ್ತು ಬಾಷ್‌ನಲ್ಲಿ ಕಾಯಂ ಮೆಷಿನ್ ಆಪರೇಟರ್, ಕ್ವಾಲಿಟಿ ಇನ್‌ಸ್ಪೆಕ್ಟರ್",
      "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಅಸೋಸಿಯೇಟ್, ವೇರ್‌ಹೌಸ್ ಇನ್ವೆಂಟರಿ ನಿರ್ವಾಹಕ"
    ],
    startingSalary: "₹7,000 - 12,000/mo (During Apprenticeship) / ₹2.2 - 3.8 LPA (Regular Job)",
    startingSalaryKn: "ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ₹೭,೦೦೦ - ೧೨,೦೦೦/ತಿಂಗಳು / ಕಾಯಂ ನಂತರ ₹೨.೨ - ೩.೮ ಲಕ್ಷ",
    higherStudies: "National Apprenticeship Certificate (NAC) allows admission into technical certification and ITI diplomas.",
    higherStudiesKn: "ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಮುಂದಿನ ಉನ್ನತ ಕೌಶಲ್ಯ ಶಿಕ್ಷಣಕ್ಕೆ ಮುಂದುವರಿಯಬಹುದು.",
    interestTags: ["machines", "business"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Industrial worker learning hands-on factory skills with safety helmet",
    smallFeeNote: createFeeNote("100% Free + Paid Stipend", "ಸಂಪೂರ್ಣ ಉಚಿತ + ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್", "No fees", "ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ", "Government of India directly credits monthly stipend contribution into student's Aadhaar linked bank account.", "ಕೇಂದ್ರ ಸರ್ಕಾರವು ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಜಮೆ ಮಾಡುತ್ತದೆ.", "Ministry of Skill Development & Entrepreneurship", "https://www.apprenticeshipindia.gov.in/"),
    entrancePortal: {
      name: "Skill India Digital & Apprenticeship India Portal",
      nameKn: "ಸ್ಕಿಲ್ ಇಂಡಿಯಾ ಡಿಜಿಟಲ್ ಮತ್ತು ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಪೋರ್ಟಲ್",
      url: "https://www.apprenticeshipindia.gov.in/",
      note: "Official national portal to find verified paid apprenticeships across Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ಸ್ಟೈಫಂಡ್ ಸಹಿತ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಹುಡುಕುವ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with minimum 14 years age.", descKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Register on Apprenticeship India", titleKn: "ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಪೋರ್ಟಲ್ ನೋಂದಣಿ", desc: "Complete e-KYC on apprenticeshipindia.gov.in with Aadhaar.", descKn: "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ನೋಂದಣಿ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 3, title: "Apply to Karnataka Industries", titleKn: "ಕೈಗಾರಿಕೆಗಳಿಗೆ ಅರ್ಜಿ", desc: "Select opportunities in Bengaluru, Mysuru, Belagavi, Hubballi or coastal belt.", descKn: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಕೈಗಾರಿಕಾ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "Earn While You Learn (1 Year)", titleKn: "ಕಲಿಯುತ್ತಾ ಸಂಪಾದನೆ", desc: "Receive hands-on technical skills with guaranteed monthly stipend.", descKn: "ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಪಡೆಯುತ್ತಾ ಪ್ರಾಯೋಗಿಕ ಕೌಶಲ್ಯ ಕಲಿಯಿರಿ." },
      { step: 5, title: "NAC Certificate & Employment", titleKn: "ಎನ್‌ಎಸಿ ಪ್ರಮಾಣಪತ್ರ & ಕಾಯಂ ಉದ್ಯೋಗ", desc: "Earn National Apprenticeship Certificate for permanent company placement.", descKn: "ರಾಷ್ಟ್ರೀಯ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಕಂಪನಿಯಲ್ಲಿ ಕಾಯಂ ಉದ್ಯೋಗ ಪಡೆಯಿರಿ." }
    ],
    alternativeRoutes: [
      "Can transition to ITI trades or GTTC diploma programs.",
      "Eligible for Karnataka Yuva Nidhi financial and skilling assistance."
    ],
    alternativeRoutesKn: [
      "ಐಟಿಐ ಅಥವಾ ಜಿಟಿಟಿಸಿ ತಾಂತ್ರಿಕ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಕರ್ನಾಟಕ ಯುವನಿಧಿ ಯೋಜನೆಯ ಸೌಲಭ್ಯಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  }
];

const total10thOther = itiTrades.length + other10thRoutes.length;
console.log("Adding 13 ITI trades + 5 other routes. Count:", total10thOther);

fs.writeFileSync(path.join(__dirname, 'iti_courses.json'), JSON.stringify(itiTrades, null, 2));
fs.writeFileSync(path.join(__dirname, 'other10th_courses.json'), JSON.stringify(other10thRoutes, null, 2));
