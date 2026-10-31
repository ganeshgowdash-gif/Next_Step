/**
 * generate-all-courses.js
 * Comprehensive dataset generator for Next Step Karnataka
 * Assembles all verified courses for:
 * - 10th: PU Combinations, 20 Polytechnic branches, 13 ITI trades, GTTC, Paramedical, Sainik, KV/JNV, Apprenticeship
 * - 12th Science: Medical/Dental/AYUSH/Nursing/Vet/Agri (Bio required), Engineering/BArch/NDA (Maths required), Pure Science
 * - 12th Commerce: B.Com, BBA, CA, CS, CMA, BCA, BFSI, B.Voc
 * - 12th Arts: BA, Law, Journalism, BFA, BSW, Integrated B.Ed, Civil Services, Languages
 * - Open to All PU: BHM, B.Des, Law, Defence Army, Police, SSC CHSL, Aviation, Lateral Diplomas
 */

const fs = require('fs');
const path = require('path');

// Helper to create fee note
function createFeeNote(govt, govtKn, pvt, pvtKn, note, noteKn, source, sourceUrl) {
  return {
    govtText: govt,
    govtTextKn: govtKn,
    privateText: pvt,
    privateTextKn: pvtKn,
    note: note,
    noteKn: noteKn,
    source: source || "Government of Karnataka Official Gazette & Fee Regulatory Committee",
    sourceUrl: sourceUrl || "https://dte.karnataka.gov.in"
  };
}

// Helper to create roadmap for polytechnic diploma
function createDiplomaRoadmap(branchName, branchNameKn) {
  return [
    { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass SSLC with Science and Mathematics.", descKn: "ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
    { step: 2, title: `Diploma in ${branchName}`, titleKn: `${branchNameKn} ಡಿಪ್ಲೊಮಾ`, desc: "3 years (6 semesters) hands-on technical training under DTE Karnataka C-20 syllabus.", descKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಸಿ-೨೦ ಪಠ್ಯಕ್ರಮದಡಿ ೩ ವರ್ಷಗಳ (೬ ಸೆಮಿಸ್ಟರ್) ಪ್ರಾಯೋಗಿಕ ತಾಂತ್ರಿಕ ತರಬೇತಿ." },
    { step: 3, title: "DCET Karnataka (KEA)", titleKn: "ಡಿಸಿಇಟಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ", desc: "Appear for Diploma Common Entrance Test (DCET) conducted by KEA.", descKn: "ಕೆಇಎ ನಡೆಸುವ ಡಿಪ್ಲೊಮಾ ಸಾಮಾನ್ಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ (DCET) ಬರೆಯಿರಿ." },
    { step: 4, title: "Lateral Entry to B.E. / B.Tech", titleKn: "ಇಂಜಿನಿಯರಿಂಗ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ", desc: "Direct lateral entry into 2nd Year (3rd Semester) B.E. across VTU and state engineering colleges.", descKn: "ವಿಟಿಯು ಮತ್ತು ರಾಜ್ಯದ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ೨ನೇ ವರ್ಷಕ್ಕೆ (೩ನೇ ಸೆಮಿಸ್ಟರ್) ನೇರ ಪ್ರವೇಶ." },
    { step: 5, title: "Industry Engineer / Public Sector", titleKn: "ಕೈಗಾರಿಕಾ ಇಂಜಿನಿಯರ್ / ಸಾರ್ವಜನಿಕ ವಲಯ", desc: "Junior Engineer (JE) in PWD, KPTCL, KPCL, Railways (RRB JE), or private multinational industries.", descKn: "ಪಿಡಬ್ಲ್ಯೂಡಿ, ಕೆಪಿಟಿಸಿಎಲ್, ರೈಲ್ವೆ ಅಥವಾ ಖಾಸಗಿ ಕಂಪನಿಗಳಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್." }
  ];
}

// Helper to create roadmap for ITI trade
function createItiRoadmap(tradeName, tradeNameKn, years) {
  return [
    { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th standard from state or central board.", descKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
    { step: 2, title: `ITI ${tradeName} Training`, titleKn: `ಐಟಿಐ ${tradeNameKn} ತರಬೇತಿ`, desc: `${years} years structured practical workshop training under NCVT / DGT curriculum.`, descKn: `ಎನ್‌ಸಿವಿಟಿ ಪಠ್ಯಕ್ರಮದಡಿ ${years} ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ವರ್ಕ್‌ಶಾಪ್ ತರಬೇತಿ.` },
    { step: 3, title: "AITT & National Trade Certificate (NTC)", titleKn: "ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿ ಪ್ರಮಾಣಪತ್ರ (NTC)", desc: "Clear All India Trade Test (AITT) to earn recognized NTC qualification.", descKn: "ಎಐಟಿಟಿ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿ ಪ್ರಮಾಣಪತ್ರ (NTC) ಪಡೆಯಿರಿ." },
    { step: 4, title: "National Apprenticeship (NAPS)", titleKn: "ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ತರಬೇತಿ (NAPS)", desc: "1-year industry apprenticeship with monthly stipend in BHEL, HAL, KSRTC, or Railways.", descKn: "ಬಿಎಚ್‌ಇಎಲ್, ಹೆಚ್‌ಎಎಲ್, ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಅಥವಾ ರೈಲ್ವೆಯಲ್ಲಿ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ಸಹಿತ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್." },
    { step: 5, title: "Technician Career or Diploma Lateral Entry", titleKn: "ತಂತ್ರಜ್ಞ ವೃತ್ತಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಪ್ರವೇಶ", desc: "Join public/private sector as skilled Technician, or enter 2nd Year Polytechnic Diploma.", descKn: "ಸರ್ಕಾರಿ/ಖಾಸಗಿ ವಲಯದಲ್ಲಿ ನುರಿತ ತಂತ್ರಜ್ಞರಾಗಿ ಅಥವಾ ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ." }
  ];
}

// Load base courses (PU combinations)
const baseCourses = require('./base_courses.json');

// 20 Polytechnic Branches
const polytechnicBranches = [
  {
    id: "diploma-civil",
    name: "Diploma in Civil Engineering",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics from KSEAB or equivalent.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via DTE Karnataka; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇಗೆ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via DTE Karnataka; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇಗೆ ನೇರ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Major infrastructure projects (Namma Metro, Bengaluru Ring Roads, Smart Cities) drive sustained demand for Site Engineers (DTE 2024).",
    demandReasonKn: "ನಮ್ಮ ಮೆಟ್ರೋ, ರಿಂಗ್ ರೋಡ್‌ಗಳು ಮತ್ತು ವಸತಿ ಯೋಜನೆಗಳಿಂದಾಗಿ ಸಿವಿಲ್ ಸೈಟ್ ಇಂಜಿನಿಯರ್‌ಗಳಿಗೆ ನಿರಂತರ ಬೇಡಿಕೆ (DTE ೨೦೨೪).",
    overview: "Practical training in building construction, surveying, soil mechanics, structural drafting, concrete technology, and project estimation.",
    overviewKn: "ಕಟ್ಟಡ ನಿರ್ಮಾಣ, ಸರ್ವೆ, ಕಾಂಕ್ರೀಟ್ ತಂತ್ರಜ್ಞಾನ, ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ, ನಕ್ಷೆ ತಯಾರಿಕೆ ಮತ್ತು ಅಂದಾಜು ವೆಚ್ಚ ಲೆಕ್ಕಾಚಾರದ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Construction Materials, Surveying with Total Station/GPS, AutoCAD, Structural Analysis, Soil Mechanics, Water Supply & Sanitary Engineering.",
    whatYouStudyKn: "ಕಟ್ಟಡ ಸಾಮಗ್ರಿಗಳು, ಜಿಪಿಎಸ್ ಸರ್ವೆ, ಆಟೋಕ್ಯಾಡ್ ಡ್ರಾಯಿಂಗ್, ಕಾಂಕ್ರೀಟ್ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ನೀರು ಸರಬರಾಜು ಇಂಜಿನಿಯರಿಂಗ್.",
    coreSubjects: "Surveying, Construction Technology, CAD Drafting, Hydraulics, Estimating & Costing",
    coreSubjectsKn: "ಸರ್ವೆ, ನಿರ್ಮಾಣ ತಂತ್ರಜ್ಞಾನ, ಸಿಎಡಿ ಡ್ರಾಯಿಂಗ್, ಜಲಶಾಸ್ತ್ರ ಮತ್ತು ಅಂದಾಜು ಪಟ್ಟಿ",
    jobsAfter: [
      "Junior Engineer (JE) in PWD, Irrigation, BBMP, RDPR",
      "Site Engineer, CAD Draftsman, Quality Control Inspector, Building Contractor"
    ],
    jobsAfterKn: [
      "ಪಿಡಬ್ಲ್ಯೂಡಿ, ನೀರಾವರಿ, ಬಿಬಿಎಂಪಿ ಮತ್ತು ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿಯಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್ (JE)",
      "ಸೈಟ್ ಇಂಜಿನಿಯರ್, ಆಟೋಕ್ಯಾಡ್ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್, ಗುಣಮಟ್ಟ ಪರಿವೀಕ್ಷಕ, ಸಿವಿಲ್ ಗುತ್ತಿಗೆದಾರ"
    ],
    startingSalary: "₹2.8 - 4.5 LPA (Direct Diploma) / ₹4.5 - 8.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ (ಡಿಪ್ಲೊಮಾ ನಂತರ) / ₹೪.೫ - ೮.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry directly into 2nd year B.E. Civil Engineering through DCET Karnataka (KEA).",
    higherStudiesKn: "ಕೆಇಎ ನಡೆಸುವ ಡಿಸಿಇಟಿ (DCET) ಪರೀಕ್ಷೆ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["drawing-design", "maths", "machines"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Civil construction site surveying and structural engineering",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Govt polytechnics offer tuition fee exemption for SC/ST and girl students.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಇದೆ."),
    entrancePortal: {
      name: "Department of Technical Education (DTE) Karnataka",
      nameKn: "ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆ (DTE) ಕರ್ನಾಟಕ",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic diploma admission portal across Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪಾಲಿಟೆಕ್ನಿಕ್ ಕಾಲೇಜುಗಳ ಕೇಂದ್ರೀಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Civil Engineering", "ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Can appear for PWD/Irrigation sub-overseer exams directly after 3 years.",
      "Can transition to Architectural Assistantship or Interior Design."
    ],
    alternativeRoutesKn: [
      "೩ ವರ್ಷಗಳ ನಂತರ ನೇರವಾಗಿ ಪಿಡಬ್ಲ್ಯೂಡಿ ಸಬ್-ಓವರ್ಸೀಯರ್ ಪರೀಕ್ಷೆಗಳನ್ನು ಬರೆಯಬಹುದು.",
      "ಆರ್ಕಿಟೆಕ್ಚರ್ ಅಥವಾ ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ ಕ್ಷೇತ್ರಕ್ಕೂ ಬದಲಾಗಬಹುದು."
    ]
  },
  {
    id: "diploma-mechanical",
    name: "Diploma in Mechanical Engineering",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Automotive, aerospace and precision machinery hubs in Bengaluru, Belagavi and Hosur hire diploma mechanical engineers consistently.",
    demandReasonKn: "ಬೆಂಗಳೂರು, ಬೆಳಗಾವಿ ಮತ್ತು ಹೊಸೂರಿನ ಆಟೋಮೊಬೈಲ್ ಮತ್ತು ಯಂತ್ರೋಪಕರಣ ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ನಿರಂತರ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Comprehensive technical program in machinery design, manufacturing processes, thermodynamics, CAD/CAM, and CNC machine operations.",
    overviewKn: "ಯಂತ್ರಗಳ ವಿನ್ಯಾಸ, ಉತ್ಪಾದನಾ ಪ್ರಕ್ರಿಯೆಗಳು, ಸಿಎನ್‌ಸಿ ಮಶಿನ್ ಆಪರೇಷನ್, ಥರ್ಮೋಡೈನಾಮಿಕ್ಸ್ ಮತ್ತು ಕ್ಯಾಡ್/ಕ್ಯಾಮ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Manufacturing Technology, Thermodynamics, Fluid Power, Strength of Materials, CNC Programming, Machine Drawing, Industrial Automation.",
    whatYouStudyKn: "ಉತ್ಪಾದನಾ ತಂತ್ರಜ್ಞಾನ, ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಯಂತ್ರ ರೇಖಾಚಿತ್ರ, ದ್ರವ ಯಂತ್ರಶಾಸ್ತ್ರ ಮತ್ತು ಕೈಗಾರಿಕಾ ಆಟೋಮೇಷನ್.",
    coreSubjects: "Workshop Practice, Machine Design, CNC Machining, Thermal Engineering, Industrial Management",
    coreSubjectsKn: "ವರ್ಕ್‌ಶಾಪ್ ಪ್ರಾಕ್ಟೀಸ್, ಮಶಿನ್ ಡಿಸೈನ್, ಸಿಎನ್‌ಸಿ ಯಂತ್ರಗಳು, ಥರ್ಮಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    jobsAfter: [
      "Junior Engineer in KSRTC, Indian Railways, HAL, BHEL, ISRO",
      "Production Supervisor, CNC Programmer, Maintenance Technician, Tool Designer"
    ],
    jobsAfterKn: [
      "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಭಾರತೀಯ ರೈಲ್ವೆ, ಹೆಚ್‌ಎಎಲ್, ಇಸ್ರೋ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್",
      "ಉತ್ಪಾದನಾ ಮೇಲ್ವಿಚಾರಕ, ಸಿಎನ್‌ಸಿ ಪ್ರೋಗ್ರಾಮರ್, ಪ್ಲಾಂಟ್ ಮೆಂಟೆನೆನ್ಸ್ ಇಂಜಿನಿಯರ್"
    ],
    startingSalary: "₹2.8 - 4.5 LPA / ₹5.0 - 9.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ / ₹೫.೦ - ೯.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Mechanical / Aerospace / Mechatronics via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ / ಏರೋಸ್ಪೇಸ್ / ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "drawing-design", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Mechanical lathe workshop and precision tool engineering",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Subsidized fees in government polytechnics; tool kit provided in practical workshops.", "ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized Diploma Admission.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Mechanical Engineering", "ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Eligible for Merchant Navy (Marine Engineering rating).",
      "Can branch into Robotics or EV Vehicle Technology."
    ],
    alternativeRoutesKn: [
      "ಮರ್ಚೆಂಟ್ ನೇವಿ (ಮೆರೈನ್ ಇಂಜಿನಿಯರಿಂಗ್) ಸೇರಲು ಅರ್ಹತೆ.",
      "ರೊಬೊಟಿಕ್ಸ್ ಅಥವಾ ಇವಿ ವಾಹನ ತಂತ್ರಜ್ಞಾನಕ್ಕೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-eee",
    name: "Diploma in Electrical & Electronics Engineering (EEE)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಎಲೆಕ್ಟ್ರಿಕಲ್ & ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್ (EEE)",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "KPTCL, BESCOM, solar renewable energy projects and EV charging stations recruit EEE diploma holders continuously.",
    demandReasonKn: "ಕೆಪಿಟಿಸಿಎಲ್, ಬೆಸ್ಕಾಂ, ಸೌರಶಕ್ತಿ ಯೋಜನೆಗಳು ಮತ್ತು ಇವಿ ಚಾರ್ಜಿಂಗ್ ನೆಟ್‌ವರ್ಕ್‌ಗಳಲ್ಲಿ ವಿದ್ಯುತ್ ಇಂಜಿನಿಯರ್‌ಗಳಿಗೆ ನಿರಂತರ ಬೇಡಿಕೆ.",
    overview: "Training in electrical power generation, transmission, transformers, electric motors, power electronics, PLC automation and wiring regulations.",
    overviewKn: "ವಿದ್ಯುತ್ ಉತ್ಪಾದನೆ, ಪ್ರಸರಣ, ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್‌ಗಳು, ಮೋಟಾರ್‌ಗಳು, ಸೌರ ಶಕ್ತಿ ಮತ್ತು ಪಿಎಲ್‌ಸಿ ಆಟೋಮೇಷನ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Electrical Circuit Theory, Electrical Machines (AC/DC), Transmission & Distribution, Power Electronics, Switchgear & Protection, Renewable Energy Systems.",
    whatYouStudyKn: "ವಿದ್ಯುತ್ ಸರ್ಕ್ಯೂಟ್‌ಗಳು, ಎಲೆಕ್ಟ್ರಿಕಲ್ ಮಶಿನ್‌ಗಳು, ಟ್ರಾನ್ಸ್‌ಮಿಷನ್, ಸ್ವಿಚ್‌ಗೇರ್ ಮತ್ತು ಸೌರ/ಪವನ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ.",
    coreSubjects: "AC/DC Machines, Power Systems, Industrial Automation, Electrical Estimation, Electronic Devices",
    coreSubjectsKn: "ವಿದ್ಯುತ್ ಯಂತ್ರಗಳು, ಪವರ್ ಸಿಸ್ಟಮ್ಸ್, ಕೈಗಾರಿಕಾ ಆಟೋಮೇಷನ್, ವಿದ್ಯುತ್ ಅಂದಾಜು ಪಟ್ಟಿ",
    jobsAfter: [
      "Junior Engineer in KPTCL, BESCOM, KPCL, BMRCL (Metro), Indian Railways",
      "Electrical Supervisor (Grade-A License eligible), Solar PV Installation Engineer, Substation Operator"
    ],
    jobsAfterKn: [
      "ಕೆಪಿಟಿಸಿಎಲ್, ಬೆಸ್ಕಾಂ, ನಮ್ಮ ಮೆಟ್ರೋ ಮತ್ತು ರೈಲ್ವೆಯಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್",
      "ಸರ್ಕಾರಿ ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸೂಪರ್‌ವೈಸರ್, ಸಬ್‌ಸ್ಟೇಷನ್ ಆಪರೇಟರ್, ಸೋಲಾರ್ ಇಂಜಿನಿಯರ್"
    ],
    startingSalary: "₹3.0 - 5.0 LPA / ₹5.0 - 9.5 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೫.೦ ಲಕ್ಷ / ₹೫.೦ - ೯.೫ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. in EEE, Renewable Energy, or ECE via DCET Karnataka.",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಇಇಇ ಅಥವಾ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Electrical substation power transformers and distribution grid",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Standard DTE Karnataka polytechnic fee guidelines.", "ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ನಿಯಮಿತ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Electrical & Electronics", "ಎಲೆಕ್ಟ್ರಿಕಲ್ & ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್"),
    alternativeRoutes: [
      "Eligible to sit for Karnataka Electrical Inspectorate 'Supervisor Permit' examination.",
      "Direct entry to EV battery manufacturing and smart grid automation."
    ],
    alternativeRoutesKn: [
      "ಕರ್ನಾಟಕ ವಿದ್ಯುತ್ ಇನ್ಸ್‌ಪೆಕ್ಟರೇಟ್ ಸೂಪರ್‌ವೈಸರ್ ಪರವಾನಗಿ ಪರೀಕ್ಷೆಗೆ ಅರ್ಹತೆ.",
      "ಇವಿ ಬ್ಯಾಟರಿ ಉತ್ಪಾದನೆ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಗ್ರಿಡ್ ಕೈಗಾರಿಕೆಗಳಲ್ಲಿ ಉದ್ಯೋಗ."
    ]
  },
  {
    id: "diploma-ece",
    name: "Diploma in Electronics & Communication Engineering (ECE)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಕಮ್ಯುನಿಕೇಷನ್ (ECE)",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Karnataka's massive electronics, telecom (5G) and defence R&D infrastructure generates huge demand for ECE technicians.",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, 5G ಟೆಲಿಕಾಂ ಮತ್ತು ರಕ್ಷಣಾ ಸಂಶೋಧನಾ ಸಂಸ್ಥೆಗಳಲ್ಲಿ (BEL, ISRO) ಇಸಿಇ ತಂತ್ರಜ್ಞರಿಗೆ ಅಪಾರ ಬೇಡಿಕೆ.",
    overview: "Hardware, microcontrollers, embedded IoT systems, digital communication, signal processing, and consumer electronics.",
    overviewKn: "ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, ಎಂಬೆಡೆಡ್ ಐಒಟಿ ಸಿಸ್ಟಮ್ಸ್, 5G ಸಂವಹನ, ಸಿಗ್ನಲ್ ಪ್ರೊಸೆಸಿಂಗ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Analog & Digital Electronics, Microcontrollers (8051, ARM), Embedded C, Optical Fiber, Mobile Communication, VLSI basics, IoT Sensors.",
    whatYouStudyKn: "ಅನಲಾಗ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, ಎಂಬೆಡೆಡ್ ಸಿ, ಆಪ್ಟಿಕಲ್ ಫೈಬರ್ ಮತ್ತು ಐಒಟಿ ಸೆನ್ಸರ್‌ಗಳು.",
    coreSubjects: "Digital Electronics, Microcontrollers, Communication Engineering, Embedded Systems, Industrial Electronics",
    coreSubjectsKn: "ಡಿಜಿಟಲ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, ಸಂವಹನ ಇಂಜಿನಿಯರಿಂಗ್, ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್",
    jobsAfter: [
      "Technical Assistant in ISRO, DRDO, BEL, BSNL, Indian Air Force",
      "Embedded Systems Tester, Telecom Network Engineer, Hardware Service Specialist"
    ],
    jobsAfterKn: [
      "ಇಸ್ರೋ, ಡಿಆರ್‌ಡಿಒ, ಬಿಇಎಲ್ ಮತ್ತು ಬಿಎಸ್‌ಎನ್‌ಎಲ್‌ನಲ್ಲಿ ತಾಂತ್ರಿಕ ಸಹಾಯಕ",
      "ಎಂಬೆಡೆಡ್ ಟೆಸ್ಟಿಂಗ್ ಇಂಜಿನಿಯರ್, ಟೆಲಿಕಾಂ ನೆಟ್‌ವರ್ಕ್ ತಂತ್ರಜ್ಞ, ಹಾರ್ಡ್‌ವೇರ್ ತಜ್ಞ"
    ],
    startingSalary: "₹3.0 - 5.0 LPA / ₹5.5 - 10.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೫.೦ ಲಕ್ಷ / ₹೫.೫ - ೧೦.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. ECE / Telecommunication / Robotics via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಇಸಿಇ / ರೊಬೊಟಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["computers", "machines", "maths"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Microcontroller circuit chips and wireless communication modules",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Standard DTE polytechnic guidelines.", "ಡಿಟಿಇ ಕಾಲೇಜು ನಿಯಮಿತ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Electronics & Communication", "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಕಮ್ಯುನಿಕೇಷನ್"),
    alternativeRoutes: [
      "Direct recruitment opportunities in Bharat Electronics Limited (BEL Apprenticeship).",
      "Can transition to IT software or Cyber-Physical systems."
    ],
    alternativeRoutesKn: [
      "ಭಾರತ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಲಿಮಿಟೆಡ್ (BEL) ನಲ್ಲಿ ನೇರ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಮತ್ತು ನೇಮಕಾತಿ.",
      "ಸಾಫ್ಟ್‌ವೇರ್ ಅಥವಾ ಸೈಬರ್ ಫಿಸಿಕಲ್ ಸಿಸ್ಟಮ್ಸ್‌ಗೆ ಬದಲಾಗಬಹುದು."
    ]
  },
  {
    id: "diploma-cse",
    name: "Diploma in Computer Science & Engineering (CSE)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ & ಇಂಜಿನಿಯರಿಂಗ್ (CSE)",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The fastest pathway to early IT employment and lateral entry into top Karnataka engineering colleges for Computer Science.",
    demandReasonKn: "ಐಟಿ ಉದ್ಯೋಗಕ್ಕೆ ಅತಿ ಶೀಘ್ರ ಪ್ರವೇಶ ಮತ್ತು ಡಿಸಿಇಟಿ ಮೂಲಕ ಅಗ್ರ ಬಿಇ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಕಾಲೇಜುಗಳಿಗೆ ಪ್ರವೇಶ ಪಡೆಯುವ ಜನಪ್ರಿಯ ಮಾರ್ಗ.",
    overview: "Software development, data structures, Python, Java, web technologies, database administration, and computer networks under DTE C-20 syllabus.",
    overviewKn: "ಪ್ರೋಗ್ರಾಮಿಂಗ್ (ಪೈಥಾನ್, ಜಾವಾ, ಸಿ), ವೆಬ್ ಡೆವಲಪ್‌ಮೆಂಟ್, ಡೇಟಾಬೇಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ನೆಟ್‌ವರ್ಕ್ಸ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "C Programming, Data Structures, Java, Python, Web Development (HTML/CSS/JS), Database Management (MySQL), Computer Networks, Operating Systems.",
    whatYouStudyKn: "ಸಿ ಮತ್ತು ಪೈಥಾನ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ಜಾವಾ, ವೆಬ್ ಡಿಸೈನ್, ಮೈಎಸ್‌ಕ್ಯೂಎಲ್ ಡೇಟಾಬೇಸ್ ಮತ್ತು ನೆಟ್‌ವರ್ಕಿಂಗ್.",
    coreSubjects: "Programming in C/Python, Data Structures, DBMS, Web Technologies, Computer Networks",
    coreSubjectsKn: "ಸಿ/ಪೈಥಾನ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ಡಿಬಿಎಂಎಸ್, ವೆಬ್ ತಂತ್ರಜ್ಞಾನಗಳು",
    jobsAfter: [
      "Junior Software Developer, Web Designer, IT Support Specialist, Database Operator",
      "Network Administrator, System Analyst in IT firms and Karnataka State e-Governance"
    ],
    jobsAfterKn: [
      "ಜೂನಿಯರ್ ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್, ವೆಬ್ ಡಿಸೈನರ್, ಐಟಿ ಸಪೋರ್ಟ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್",
      "ಡೇಟಾಬೇಸ್ ಆಪರೇಟರ್, ನೆಟ್‌ವರ್ಕ್ ಅಡ್ಮಿನಿಸ್ಟ್ರೇಟರ್, ಇ-ಆಡಳಿತ ಕೇಂದ್ರ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹3.2 - 5.5 LPA / ₹6.0 - 14.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೨ - ೫.೫ ಲಕ್ಷ / ₹೬.೦ - ೧೪.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Computer Science / AI / Information Science via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ / ಎಐ / ಐಎಸ್‌ಇಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["computers", "maths"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Computer programming editor and software code architecture",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹30,000 - ₹55,000/yr", "₹೩೦,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ", "Govt polytechnics have subsidized computer lab fees.", "ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಉಚಿತ/ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Computer Science", "ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್"),
    alternativeRoutes: [
      "Can transition to BCA, B.Sc Computer Science, or Cyber Security certifications.",
      "Eligible for technical posts in Karnataka State Police (Wireless/Cyber Crime)."
    ],
    alternativeRoutesKn: [
      "ಬಿಸಿಎ ಅಥವಾ ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ಟಿಫಿಕೇಶನ್‌ಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ವೈರ್‌ಲೆಸ್ ಮತ್ತು ಸೈಬರ್ ಕ್ರೈಂ ವಿಭಾಗದ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "diploma-ise",
    name: "Diploma in Information Science & Technology",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಇನ್ಫರ್ಮೇಷನ್ ಸೈನ್ಸ್ & ಟೆಕ್ನಾಲಜಿ",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Close parallel to Computer Science with emphasis on cloud databases, enterprise IT infrastructure and software systems.",
    demandReasonKn: "ಕ್ಲೌಡ್ ಡೇಟಾಬೇಸ್ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಐಟಿ ಸಿಸ್ಟಮ್ಸ್‌ಗೆ ಒತ್ತು ನೀಡುವ ಪ್ರಮುಖ ತಾಂತ್ರಿಕ ವಿಭಾಗ.",
    overview: "Covers software engineering, cloud storage, web services, database architecture, and information security.",
    overviewKn: "ಸಾಫ್ಟ್‌ವೇರ್ ಇಂಜಿನಿಯರಿಂಗ್, ಕ್ಲೌಡ್ ತಂತ್ರಜ್ಞಾನ, ಡೇಟಾಬೇಸ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಮತ್ತು ಮಾಹಿತಿ ಭದ್ರತೆ ಕುರಿತ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Object Oriented Programming, Database Systems, Computer Security, Cloud Computing Basics, Web Frameworks, Networking.",
    whatYouStudyKn: "ಜಾವಾ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡೇಟಾಬೇಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಮತ್ತು ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ ಮೂಲಗಳು.",
    coreSubjects: "OOP with Java, DBMS, Information Security, Cloud Services, Software Testing",
    coreSubjectsKn: "ಜಾವಾ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡಿಬಿಎಂಎಸ್, ಮಾಹಿತಿ ಭದ್ರತೆ, ಸಾಫ್ಟ್‌ವೇರ್ ಟೆಸ್ಟಿಂಗ್",
    jobsAfter: [
      "Information Security Associate, Cloud Support Associate, Software Quality Analyst",
      "Network Administrator, Web Developer"
    ],
    jobsAfterKn: [
      "ಮಾಹಿತಿ ಭದ್ರತಾ ಸಹಾಯಕ, ಕ್ಲೌಡ್ ಸಪೋರ್ಟ್ ಎಂಜಿನಿಯರ್, ಸಾಫ್ಟ್‌ವೇರ್ ಟೆಸ್ಟರ್",
      "ವೆಬ್ ಡೆವಲಪರ್, ನೆಟ್‌ವರ್ಕ್ ನಿರ್ವಾಹಕ"
    ],
    startingSalary: "₹3.2 - 5.5 LPA / ₹6.0 - 13.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೨ - ೫.೫ ಲಕ್ಷ / ₹೬.೦ - ೧೩.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. ISE / CSE / AI via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಐಎಸ್‌ಇ / ಸಿಎಸ್‌ಇಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["computers", "maths"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Information technology systems and cloud server data",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹30,000 - ₹55,000/yr", "₹೩೦,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ", "Standard DTE polytechnic guidelines.", "ಡಿಟಿಇ ಕಾಲೇಜು ನಿಯಮಿತ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Information Science", "ಇನ್ಫರ್ಮೇಷನ್ ಸೈನ್ಸ್"),
    alternativeRoutes: [
      "Can switch to BCA, Cloud Computing certifications (AWS / Azure), or IT Service desks."
    ],
    alternativeRoutesKn: [
      "ಬಿಸಿಎ ಅಥವಾ ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಸರ್ಟಿಫಿಕೇಶನ್‌ಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-automobile",
    name: "Diploma in Automobile Engineering",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಆಟೋಮೊಬೈಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "The transformation of Karnataka into an Electric Vehicle (EV) manufacturing hub creates huge opportunities in EV assembly and diagnostics.",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಕ್ ವೆಹಿಕಲ್ (EV) ಉತ್ಪಾದನೆ ಹೆಚ್ಚುತ್ತಿರುವುದರಿಂದ ವಾಹನ ತಂತ್ರಜ್ಞರಿಗೆ ಮತ್ತು ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ತಜ್ಞರಿಗೆ ಹೆಚ್ಚಿನ ಅವಕಾಶ.",
    overview: "Internal combustion engines, chassis design, vehicle electrical systems, hybrid/EV drivetrains, transmission, and diagnostic workshop tools.",
    overviewKn: "ಎಂಜಿನ್ ವಿನ್ಯಾಸ, ವಾಹನ ವಿದ್ಯುತ್ ವ್ಯವಸ್ಥೆಗಳು, ಹೈಬ್ರಿಡ್ ಮತ್ತು ಇವಿ ತಂತ್ರಜ್ಞಾನ, ಗೇರ್‌ಬಾಕ್ಸ್ ಮತ್ತು ಕಂಪ್ಯೂಟರೀಕೃತ ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ತರಬೇತಿ.",
    whatYouStudy: "Automobile Engines, Chassis & Transmission, Auto Electrical & Electronics, Electric & Hybrid Vehicles, Vehicle Body Engineering, Garage Management.",
    whatYouStudyKn: "ವಾಹನ ಎಂಜಿನ್‌ಗಳು, ಚಾಸಿಸ್, ಆಟೋ ಎಲೆಕ್ಟ್ರಿಕಲ್, ಎಲೆಕ್ಟ್ರಿಕ್ ವಾಹನಗಳು (EV), ಬಾಡಿ ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಗ್ಯಾರೇಜ್ ನಿರ್ವಹಣೆ.",
    coreSubjects: "Auto Engines, Auto Electrical, Vehicle Dynamics, EV Powertrains, Garage Practice",
    coreSubjectsKn: "ಆಟೋ ಎಂಜಿನ್‌ಗಳು, ವಾಹನ ಎಲೆಕ್ಟ್ರಿಕಲ್, ಇವಿ ಪವರ್‌ಟ್ರೇನ್, ಗ್ಯಾರೇಜ್ ಪ್ರಾಕ್ಟೀಸ್",
    jobsAfter: [
      "Motor Vehicle Inspector (MVI / AMVI in Transport Department / RTO Karnataka)",
      "Automobile Service Engineer in Toyota, Tata Motors, TVS, Ather Energy, KSRTC Depot Manager"
    ],
    jobsAfterKn: [
      "ಆರ್‌ಟಿಒ ಸಾರಿಗೆ ಇಲಾಖೆಯಲ್ಲಿ ಅಸಿಸ್ಟೆಂಟ್ ಮೋಟಾರ್ ವೆಹಿಕಲ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ (AMVI)",
      "ಟೊಯೋಟಾ, ಟಾಟಾ ಮೋಟಾರ್ಸ್, ಏಥರ್ ಎನರ್ಜಿ ಮತ್ತು ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿಯಲ್ಲಿ ಸರ್ವಿಸ್ ಇಂಜಿನಿಯರ್"
    ],
    startingSalary: "₹2.8 - 4.5 LPA / ₹5.0 - 9.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ / ₹೫.೦ - ೯.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Automobile / Mechanical via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಆಟೋಮೊಬೈಲ್ ಅಥವಾ ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Automobile vehicle engine diagnostics and workshop chassis assembly",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Standard DTE polytechnic guidelines.", "ಡಿಟಿಇ ಕಾಲೇಜು ನಿಯಮಿತ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Automobile Engineering", "ಆಟೋಮೊಬೈಲ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Eligible for RTO Motor Vehicle Inspector competitive examinations via KPSC.",
      "Can set up automated multibrand service workshop or EV charging station."
    ],
    alternativeRoutesKn: [
      "ಕೆಪಿಎಸ್‌ಸಿ ಮೂಲಕ ಆರ್‌ಟಿಒ ಮೋಟಾರ್ ವೆಹಿಕಲ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ.",
      "ಸ್ವಂತ ಮಲ್ಟಿಬ್ರಾಂಡ್ ಆಟೋ ವರ್ಕ್‌ಶಾಪ್ ಅಥವಾ ಇವಿ ಸರ್ವಿಸ್ ಕೇಂದ್ರ ಸ್ಥಾಪನೆ."
    ]
  },
  {
    id: "diploma-architecture",
    name: "Diploma in Architecture Assistantship",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಅಸಿಸ್ಟೆಂಟ್‌ಶಿಪ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Leads to B.Arch via NATA",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ನಾಟಾ ಮೂಲಕ ಬಿ.ಆರ್ಕ್ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Leads to B.Arch via NATA",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ನಾಟಾ ಮೂಲಕ ಬಿ.ಆರ್ಕ್ ಪ್ರವೇಶ",
    demandTag: "emerging",
    demandReason: "Real estate expansion and smart building regulations generate steady openings for architectural draftsmen and 3D visualizers.",
    demandReasonKn: "ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಸಿಟಿ ನಿರ್ಮಾಣದಲ್ಲಿ ಆರ್ಕಿಟೆಕ್ಚರಲ್ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್‌ಗಳು ಮತ್ತು 3D ಮಾಡೆಲರ್‌ಗಳಿಗೆ ಉತ್ತಮ ಬೇಡಿಕೆ.",
    overview: "Training in architectural drafting, 3D building modeling (BIM/Revit), interior layout, landscape design, and municipal building bye-laws.",
    overviewKn: "ಕಟ್ಟಡಗಳ ವಾಸ್ತುಶಿಲ್ಪ ವಿನ್ಯಾಸ, 3D ಮಾಡೆಲಿಂಗ್ (ರೆವಿಟ್/ಆಟೋಕ್ಯಾಡ್), ಇಂಟೀರಿಯರ್ ಲೇಔಟ್ ಮತ್ತು ಪಾಲಿಕೆ ನಿಯಮಾವಳಿಗಳ ತರಬೇತಿ.",
    whatYouStudy: "Architectural Drawing, History of Architecture, Building Materials & Construction, AutoCAD & Revit, Landscape Design, Climatology.",
    whatYouStudyKn: "ವಾಸ್ತುಶಿಲ್ಪ ರೇಖಾಚಿತ್ರ, ಕಟ್ಟಡ ನಿರ್ಮಾಣ, ಆಟೋಕ್ಯಾಡ್, 3D ರೆವಿಟ್ ಮಾಡೆಲಿಂಗ್ ಮತ್ತು ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್ ವಿನ್ಯಾಸ.",
    coreSubjects: "Architectural Design Studio, Building Construction, 3D Computer Modeling, Climatology, Structural Systems",
    coreSubjectsKn: "ಆರ್ಕಿಟೆಕ್ಚರಲ್ ಡಿಸೈನ್ ಸ್ಟುಡಿಯೋ, 3D ಕಂಪ್ಯೂಟರ್ ಮಾಡೆಲಿಂಗ್, ಕಟ್ಟಡ ನಿರ್ಮಾಣ",
    jobsAfter: [
      "Junior Architect Assistant, Architectural 3D Visualizer, BIM Modeler",
      "Draftsman in Town Planning Authorities (BDA, MUDA, KUDA), Interior Layout Designer"
    ],
    jobsAfterKn: [
      "ಆರ್ಕಿಟೆಕ್ಟ್ ಸಹಾಯಕ, 3D ವಿಶ್ಯುಲೈಸರ್, ಬಿಐಎಂ (BIM) ಮಾಡೆಲರ್",
      "ಬಿಡಿಎ, ಮೂಡಾ ಮತ್ತು ನಗರಾಭಿವೃದ್ಧಿ ಪ್ರಾಧಿಕಾರಗಳಲ್ಲಿ ಡ್ರಾಫ್ಟ್ಸ್‌ಮನ್"
    ],
    startingSalary: "₹2.8 - 4.8 LPA / ₹5.0 - 9.0 LPA (after B.Arch)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೮ ಲಕ್ಷ / ₹೫.೦ - ೯.೦ ಲಕ್ಷ (ಬಿ.ಆರ್ಕ್ ನಂತರ)",
    higherStudies: "Direct eligibility to write NATA for admission to 5-Year B.Arch (Bachelor of Architecture).",
    higherStudiesKn: "ನಾಟಾ (NATA) ಪರೀಕ್ಷೆ ಬರೆದು ೫ ವರ್ಷಗಳ ಬಿ.ಆರ್ಕ್ ಪದವಿಗೆ ಪ್ರವೇಶ ಪಡೆಯಲು ಸಂಪೂರ್ಣ ಅರ್ಹತೆ.",
    interestTags: ["drawing-design", "maths"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Architectural blueprint layouts and 3D CAD building models",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹28,000 - ₹50,000/yr", "₹೨೮,೦೦೦ - ₹೫೦,೦೦೦/ವರ್ಷ", "Standard DTE polytechnic guidelines.", "ಡಿಟಿಇ ಕಾಲೇಜು ನಿಯಮಿತ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal & Council of Architecture",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮತ್ತು ಕೌನ್ಸಿಲ್ ಆಫ್ ಆರ್ಕಿಟೆಕ್ಚರ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Architecture Assistantship", "ಆರ್ಕಿಟೆಕ್ಚರ್ ಅಸಿಸ್ಟೆಂಟ್‌ಶಿಪ್"),
    alternativeRoutes: [
      "Can launch independent building drafting and 3D visualization studio.",
      "Eligible for B.Des (Interior Design) or B.Plan (Urban Planning)."
    ],
    alternativeRoutesKn: [
      "ಸ್ವತಂತ್ರ ಬಿಲ್ಡಿಂಗ್ ಪ್ಲಾನಿಂಗ್ ಮತ್ತು 3D ವಿಶ್ಯುಲೈಸೇಶನ್ ಸ್ಟುಡಿಯೋ ಆರಂಭಿಸಬಹುದು.",
      "ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ ಅಥವಾ ನಗರ ಯೋಜನಾ ಪದವಿಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-chemical",
    name: "Diploma in Chemical Engineering",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಕೆಮಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Mangaluru refinery hub (MRPL), fertilizers (MCF) and pharmaceutical industrial belts recruit chemical diploma holders heavily.",
    demandReasonKn: "ಮಂಗಳೂರು ಸಂಸ್ಕರಣಾಗಾರ (MRPL), ರಸಗೊಬ್ಬರ (MCF) ಮತ್ತು ಔಷಧ ಉದ್ಯಮ ವಲಯಗಳಲ್ಲಿ ಕೆಮಿಕಲ್ ಇಂಜಿನಿಯರ್‌ಗಳಿಗೆ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗ.",
    overview: "Training in industrial chemical processes, distillation columns, reaction vessels, polymer synthesis, safety protocols, and plant operations.",
    overviewKn: "ರಾಸಾಯನಿಕ ಪ್ರಕ್ರಿಯೆಗಳು, ಡಿಸ್ಟಿಲೇಶನ್, ರಿಯಾಕ್ಟರ್‌ಗಳು, ಪಾಲಿಮರ್ ಉತ್ಪಾದನೆ ಮತ್ತು ಕೈಗಾರಿಕಾ ಸುರಕ್ಷತೆಯ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Fluid Flow, Heat Transfer, Mass Transfer, Chemical Reaction Engineering, Chemical Process Technology, Industrial Safety & Pollution Control.",
    whatYouStudyKn: "ದ್ರವ ಹರಿವು, ಶಾಖ ವರ್ಗಾವಣೆ, ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು, ಕೈಗಾರಿಕಾ ಸುರಕ್ಷತೆ ಮತ್ತು ಮಾಲಿನ್ಯ ನಿಯಂತ್ರಣ.",
    coreSubjects: "Fluid Mechanics, Heat Transfer, Mass Transfer Operations, Process Technology, Industrial Safety",
    coreSubjectsKn: "ದ್ರವ ಯಂತ್ರಶಾಸ್ತ್ರ, ಶಾಖ ವರ್ಗಾವಣೆ, ಪ್ರಕ್ರಿಯೆ ತಂತ್ರಜ್ಞಾನ, ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",
    jobsAfter: [
      "Process Plant Operator, Chemical Plant Technician in MRPL, MCF, ONGC, IOCL",
      "Quality Control Chemist, Water Treatment Plant Superintendent, Safety Inspector"
    ],
    jobsAfterKn: [
      "ಎಂಆರ್‌ಪಿಎಲ್, ಒಎನ್‌ಜಿಸಿ ಮತ್ತು ಐಒಸಿಎಲ್‌ನಲ್ಲಿ ಪ್ರೊಸೆಸ್ ಪ್ಲಾಂಟ್ ಆಪರೇಟರ್",
      "ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ ತಂತ್ರಜ್ಞ, ನೀರು ಶುದ್ಧೀಕರಣ ಘಟಕ ಮೇಲ್ವಿಚಾರಕ, ಸುರಕ್ಷತಾ ಇನ್ಸ್‌ಪೆಕ್ಟರ್"
    ],
    startingSalary: "₹3.2 - 5.2 LPA / ₹5.5 - 10.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೨ - ೫.೨ ಲಕ್ಷ / ₹೫.೫ - ೧೦.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Chemical / Petrochemical / Polymer Science via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಕೆಮಿಕಲ್ ಅಥವಾ ಪೆಟ್ರೋಕೆಮಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Chemical plant refinery pipes and distillation chambers",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Offered at Govt Polytechnic Mangaluru, Belagavi and others.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Chemical Engineering", "ಕೆಮಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Eligible for Apprenticeship in petrochemical public sector undertakings (PSUs).",
      "Can transition to Environmental Engineering or Food Processing."
    ],
    alternativeRoutesKn: [
      "ಪೆಟ್ರೋಕೆಮಿಕಲ್ ಸಾರ್ವಜನಿಕ ವಲಯದ ಸಂಸ್ಥೆಗಳಲ್ಲಿ (PSU) ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್.",
      "ಪರಿಸರ ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಆಹಾರ ಸಂಸ್ಕರಣಾ ತಂತ್ರಜ್ಞಾನಕ್ಕೆ ಬದಲಾಗಬಹುದು."
    ]
  },
  {
    id: "diploma-mining",
    name: "Diploma in Mining Engineering",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಮೈನಿಂಗ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Kolar Gold Fields, Ballari iron ore belts and Coal India conduct regular campus recruitments for mining diploma holders.",
    demandReasonKn: "ಬಳ್ಳಾರಿ ಕಬ್ಬಿಣದ ಅದಿರು ವಲಯ ಮತ್ತು ಕೋಲ್ ಇಂಡಿಯಾ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮೈನಿಂಗ್ ತಂತ್ರಜ್ಞರಿಗೆ ನಿರಂತರ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Specialized training in mineral extraction, mine surveying, rock blasting safety, ventilation engineering, and environmental compliance.",
    overviewKn: "ಖನಿಜ ಹೊರತೆಗೆಯುವಿಕೆ, ಗಣಿ ಸರ್ವೆ, ಬ್ಲಾಸ್ಟಿಂಗ್ ಸುರಕ್ಷತೆ, ವೆಂಟಿಲೇಶನ್ ಮತ್ತು ಪರಿಸರ ನಿಯಮಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Elements of Mining, Mine Surveying, Surface Mining, Underground Coal/Metal Mining, Blasting Technology, Mine Environmental Engineering.",
    whatYouStudyKn: "ಗಣಿಗಾರಿಕೆಯ ತತ್ವಗಳು, ಗಣಿ ಸರ್ವೆ, ಮೇಲ್ಮೈ ಗಣಿಗಾರಿಕೆ, ಸುರಂಗ ಗಣಿಗಾರಿಕೆ, ಬ್ಲಾಸ್ಟಿಂಗ್ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಸುರಕ್ಷತೆ.",
    coreSubjects: "Mine Surveying, Surface Mining Technology, Mine Environmental Engineering, Mineral Dressing, Mining Legislation",
    coreSubjectsKn: "ಗಣಿ ಸರ್ವೆ, ಮೇಲ್ಮೈ ಗಣಿಗಾರಿಕೆ, ಪರಿಸರ ಇಂಜಿನಿಯರಿಂಗ್, ಗಣಿ ಶಾಸನಗಳು",
    jobsAfter: [
      "Overman / Mining Sirdar in Coal India, NMDC, Hutti Gold Mines, KIOCL",
      "Mine Surveyor, Assistant Drilling Engineer, Quarry Operations Manager"
    ],
    jobsAfterKn: [
      "ಕೋಲ್ ಇಂಡಿಯಾ, ಎನ್‌ಎಂಡಿಸಿ, ಹಟ್ಟಿ ಚಿನ್ನದ ಗಣಿ ಮತ್ತು ಕೆಐಒಸಿಎಲ್‌ನಲ್ಲಿ ಮೈನಿಂಗ್ ಸರ್ದಾರ್ / ಓವರ್‌ಮನ್",
      "ಗಣಿ ಸರ್ವೇಯರ್, ಡ್ರಿಲ್ಲಿಂಗ್ ಅಸಿಸ್ಟೆಂಟ್, ಕ್ವಾರಿ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹3.5 - 6.5 LPA / ₹6.5 - 12.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ₹೬.೫ - ೧೨.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Mining Engineering at premier institutions via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಮೈನಿಂಗ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Mining quarry equipment and mineral extraction machinery",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Offered at Govt Polytechnic KGF, Ballari, and others.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ಕೆಜಿಎಫ್ ಮತ್ತು ಬಳ್ಳಾರಿಯಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal & DGMS",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮತ್ತು ಡಿಜಿಎಂಎಸ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Mining Engineering", "ಮೈನಿಂಗ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Eligible to appear for DGMS Gas Testing and Overman Certificate of Competency.",
      "Can transition to Civil Engineering or Geological survey positions."
    ],
    alternativeRoutesKn: [
      "ಡಿಜಿಎಂಎಸ್ (DGMS) ಓವರ್‌ಮನ್ ಪ್ರಮಾಣಪತ್ರ ಪರೀಕ್ಷೆ ಬರೆಯಲು ಅರ್ಹತೆ.",
      "ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಭೂವೈಜ್ಞಾನಿಕ ಸರ್ವೇ ಹುದ್ದೆಗಳಿಗೆ ಬದಲಾಗಬಹುದು."
    ]
  },
  {
    id: "diploma-textile",
    name: "Diploma in Textile Technology",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಟೆಕ್ಸ್‌ಟೈಲ್ ಟೆಕ್ನಾಲಜಿ",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Karnataka's silk and garment export hubs in Bengaluru, Doddaballapura and Davanagere require certified textile supervisors.",
    demandReasonKn: "ಬೆಂಗಳೂರು, ದೊಡ್ಡಬಳ್ಳಾಪುರ ಮತ್ತು ದಾವಣಗೆರೆಯ ರೇಷ್ಮೆ ಹಾಗೂ ಗಾರ್ಮೆಂಟ್ಸ್ ರಫ್ತು ಉದ್ಯಮದಲ್ಲಿ ನುರಿತ ಮೇಲ್ವಿಚಾರಕರಿಗೆ ಬೇಡಿಕೆ.",
    overview: "Fibre science, yarn spinning, fabric weaving, knitting, dyeing, finishing, and quality inspection of textiles.",
    overviewKn: "ನೂಲು ಉತ್ಪಾದನೆ, ನೇಯ್ಗೆ, ರೇಷ್ಮೆ ಸಂಸ್ಕರಣೆ, ಬಟ್ಟೆ ಬಣ್ಣ ಹಾಕುವಿಕೆ ಮತ್ತು ಗುಣಮಟ್ಟ ತಪಾಸಣೆಯ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Fibre Science, Yarn Manufacture, Fabric Manufacture, Textile Chemical Processing, Testing of Textiles, Garment Technology.",
    whatYouStudyKn: "ನೂಲು ತಂತ್ರಜ್ಞಾನ, ಬಟ್ಟೆ ತಯಾರಿಕೆ, ಟೆಕ್ಸ್‌ಟೈಲ್ ಕೆಮಿಕಲ್ ಪ್ರೊಸೆಸಿಂಗ್ ಮತ್ತು ಬಟ್ಟೆ ಪರೀಕ್ಷಾ ವಿಧಾನಗಳು.",
    coreSubjects: "Spinning Technology, Weaving Mechanisms, Textile Chemistry, Testing & Quality Control",
    coreSubjectsKn: "ನೂಲು ತಂತ್ರಜ್ಞಾನ, ನೇಯ್ಗೆ ಪ್ರಕ್ರಿಯೆ, ಕೆಮಿಕಲ್ ಪ್ರೊಸೆಸಿಂಗ್, ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲ್",
    jobsAfter: [
      "Spinning / Weaving Master, Quality Assurance Inspector in Raymond, Arvind, Shahi Exports",
      "Sericulture Department Technical Officer, Fabric Sourcing Manager"
    ],
    jobsAfterKn: [
      "ನೇಯ್ಗೆ ಮಾಸ್ಟರ್, ಗಾರ್ಮೆಂಟ್ಸ್ ಗುಣಮಟ್ಟ ಪರಿವೀಕ್ಷಕ, ರೇಷ್ಮೆ ಇಲಾಖೆ ತಾಂತ್ರಿಕ ಅಧಿಕಾರಿ",
      "ಅರವಿಂದ್, ರೇಮಂಡ್ಸ್ ಮತ್ತು ಶಾಹಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ಸ್‌ನಲ್ಲಿ ಪ್ರೊಡಕ್ಷನ್ ಸೂಪರ್‌ವೈಸರ್"
    ],
    startingSalary: "₹2.6 - 4.2 LPA / ₹4.5 - 7.5 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೬ - ೪.೨ ಲಕ್ಷ / ₹೪.೫ - ೭.೫ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. / B.Tech in Textile Technology or Fashion & Apparel Design via DCET.",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಟೆಕ್ ಟೆಕ್ಸ್‌ಟೈಲ್ ಅಥವಾ ಫ್ಯಾಷನ್ ಅಪ್ಯಾರಲ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["drawing-design", "machines"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Textile weaving looms and automated fabric spinning machinery",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹22,000 - ₹40,000/yr", "₹೨೨,೦೦೦ - ₹೪೦,೦೦೦/ವರ್ಷ", "Offered at Govt Polytechnic Davanagere and others.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ದಾವಣಗೆರೆ ಮತ್ತು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Textile Technology", "ಟೆಕ್ಸ್‌ಟೈಲ್ ತಂತ್ರಜ್ಞಾನ"),
    alternativeRoutes: [
      "Can transition to Fashion Designing (B.Des / NIFT) or Apparel Merchandising."
    ],
    alternativeRoutesKn: [
      "ಫ್ಯಾಷನ್ ಡಿಸೈನಿಂಗ್ (NIFT) ಅಥವಾ ಗಾರ್ಮೆಂಟ್ ಮರ್ಚಂಡೈಸಿಂಗ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-printing",
    name: "Diploma in Printing Technology",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಪ್ರಿಂಟಿಂಗ್ ಟೆಕ್ನಾಲಜಿ",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Packaging, digital publishing and security printing presses in Bengaluru retain high placement rates for printing diploma engineers.",
    demandReasonKn: "ಪ್ಯಾಕೇಜಿಂಗ್ ಉದ್ಯಮ, ಡಿಜಿಟಲ್ ಪ್ರಿಂಟಿಂಗ್ ಮತ್ತು ಸೆಕ್ಯುರಿಟಿ ಮುದ್ರಣಾಲಯಗಳಲ್ಲಿ ನಿರಂತರ ಉದ್ಯೋಗ ಬೇಡಿಕೆ.",
    overview: "Offset printing, flexography, digital press operations, color management, packaging engineering, and publication prepress workflows.",
    overviewKn: "ಆಫ್‌ಸೆಟ್ ಪ್ರಿಂಟಿಂಗ್, ಫ್ಲೆಕ್ಸೋಗ್ರಫಿ, ಡಿಜಿಟಲ್ ಮುದ್ರಣ ಯಂತ್ರಗಳು, ಬಣ್ಣ ನಿರ್ವಹಣೆ ಮತ್ತು ಪ್ಯಾಕೇಜಿಂಗ್ ತಂತ್ರಜ್ಞಾನದ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Offset Printing, Flexo & Gravure, Digital Printing, Color Science, Packaging Technology, Pre-press Techniques.",
    whatYouStudyKn: "ಆಫ್‌ಸೆಟ್ ಮುದ್ರಣ, ಡಿಜಿಟಲ್ ಪ್ರೆಸ್, ಪ್ಯಾಕೇಜಿಂಗ್ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಪ್ರಿ-ಪ್ರೆಸ್ ಗ್ರಾಫಿಕ್ಸ್.",
    coreSubjects: "Printing Processes, Digital Prepress, Color Management, Packaging Design, Print Quality Control",
    coreSubjectsKn: "ಮುದ್ರಣ ಪ್ರಕ್ರಿಯೆಗಳು, ಡಿಜಿಟಲ್ ಪ್ರಿ-ಪ್ರೆಸ್, ಪ್ಯಾಕೇಜಿಂಗ್ ಡಿಸೈನ್, ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲ್",
    jobsAfter: [
      "Print Production Supervisor, Packaging Development Specialist in ITC, Huhtamaki, Manipal Group",
      "Government Press Technical Officer, Security Printing Specialist (RBI presses)"
    ],
    jobsAfterKn: [
      "ಐಟಿಸಿ, ಮಣಿಪಾಲ್ ಗ್ರೂಪ್ ಮುಂತಾದ ಪ್ರಮುಖ ಮುದ್ರಣ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಪ್ರೊಡಕ್ಷನ್ ಇಂಜಿನಿಯರ್",
      "ಸರ್ಕಾರಿ ಮುದ್ರಣಾಲಯ ತಾಂತ್ರಿಕ ಅಧಿಕಾರಿ, ಆರ್‌ಬಿಐ ನೋಟು ಮುದ್ರಣಾಲಯ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹2.8 - 4.8 LPA / ₹5.0 - 8.5 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೮ ಲಕ್ಷ / ₹೫.೦ - ೮.೫ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Printing & Packaging Technology via DCET.",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಪ್ರಿಂಟಿಂಗ್ & ಪ್ಯಾಕೇಜಿಂಗ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["drawing-design", "machines"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Digital commercial printing press and packaging machinery",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Offered at Govt Institute of Printing Technology, Bengaluru.", "ಸರ್ಕಾರಿ ಪ್ರಿಂಟಿಂಗ್ ತಂತ್ರಜ್ಞಾನ ಸಂಸ್ಥೆ, ಬೆಂಗಳೂರಿನಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Printing Technology", "ಪ್ರಿಂಟಿಂಗ್ ತಂತ್ರಜ್ಞಾನ"),
    alternativeRoutes: [
      "Can transition to Graphic Design, UI/UX, or Packaging Engineering."
    ],
    alternativeRoutesKn: [
      "ಗ್ರಾಫಿಕ್ ಡಿಸೈನ್, ಯುಐ/ಯುಎಕ್ಸ್ ಅಥವಾ ಪ್ಯಾಕೇಜಿಂಗ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-pharmacy",
    name: "Diploma in Pharmacy (D.Pharm)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಫಾರ್ಮಸಿ (ಡಿ.ಫಾರ್ಮ್)",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "10th pass for integrated programs OR 10+2 Science under PCI regulations in Karnataka.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ ಅಥವಾ ಪಿಯು ವಿಜ್ಞಾನ ಉತ್ತೀರ್ಣತೆ (ಪಿಸಿಐ ನಿಯಮಾವಳಿಗಳಂತೆ).",
    entranceExam: "Direct Merit Admission via Board of Examining Authority (DTE Karnataka)",
    entranceExamKn: "ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (ಡಿಟಿಇ) ಮೂಲಕ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via Board of Examining Authority (DTE Karnataka)",
    entranceExamsKn: "ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (ಡಿಟಿಇ) ಮೂಲಕ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Mandatory qualification to obtain a Registered Pharmacist license and operate a retail/wholesale pharmacy in Karnataka.",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್ ಪರವಾನಗಿ ಪಡೆಯಲು ಮತ್ತು ಮೆಡಿಕಲ್ ಶಾಪ್ ತೆರೆಯಲು ಕಡ್ಡಾಯ ಅರ್ಹತೆ.",
    overview: "Dispensing medicines, pharmacology, human anatomy, pharmaceutical chemistry, drug store management, and hospital pharmacy training.",
    overviewKn: "ಔಷಧ ತಯಾರಿಕೆ, ವಿತರಣೆ, ಮಾನವ ಅಂಗರಚನಾಶಾಸ್ತ್ರ, ಫಾರ್ಮಾಸ್ಯುಟಿಕಲ್ ಕೆಮಿಸ್ಟ್ರಿ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಫಾರ್ಮಸಿ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, Human Anatomy & Physiology, Social Pharmacy, Pharmacology, Hospital & Clinical Pharmacy.",
    whatYouStudyKn: "ಔಷಧ ತಯಾರಿಕೆ, ಫಾರ್ಮಾ ಕೆಮಿಸ್ಟ್ರಿ, ಸಸ್ಯಜನ್ಯ ಔಷಧಗಳು, ಮಾನವ ಶರೀರಶಾಸ್ತ್ರ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಫಾರ್ಮಸಿ.",
    coreSubjects: "Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Drug Store Management",
    coreSubjectsKn: "ಫಾರ್ಮಾಸ್ಯೂಟಿಕ್ಸ್, ಫಾರ್ಮಾಕಾಲಜಿ, ಮೆಡಿಸಿನ್ ಕೆಮಿಸ್ಟ್ರಿ, ಡ್ರಗ್ ಸ್ಟೋರ್ ನಿರ್ವಹಣೆ",
    jobsAfter: [
      "Registered Pharmacist in Government Hospitals, Apollo Pharmacy, MedPlus",
      "Licensed Retail/Wholesale Medical Store Owner, Medical Representative"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಪ್ರಮುಖ ಫಾರ್ಮಸಿಗಳಲ್ಲಿ ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್",
      "ಸ್ವಂತ ಮೆಡಿಕಲ್ ಶಾಪ್ ಮಾಲೀಕರು, ಮೆಡಿಕಲ್ ರೆಪ್ರೆಸೆಂಟೇಟಿವ್ (MR)"
    ],
    startingSalary: "₹2.5 - 4.5 LPA / Own Medical Store Business",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೫ - ೪.೫ ಲಕ್ಷ / ಸ್ವಂತ ಮೆಡಿಕಲ್ ಸ್ಟೋರ್ ಆದಾಯ",
    higherStudies: "Lateral entry to 2nd year B.Pharm (Bachelor of Pharmacy) through KCET KEA.",
    higherStudiesKn: "ಕೆಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಫಾರ್ಮ್ (B.Pharm) ಪದವಿಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["biology", "helping-people", "business"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Pharmaceutical medicines dispensing and drug research vials",
    smallFeeNote: createFeeNote("₹5,000 - ₹9,000/yr", "₹೫,೦೦೦ - ₹೯,೦೦೦/ವರ್ಷ", "₹45,000 - ₹90,000/yr", "₹೪೫,೦೦೦ - ₹೯೦,೦೦೦/ವರ್ಷ", "PCI recognized govt and private pharmacy colleges in Karnataka.", "ಪಿಸಿಐ ಮಾನ್ಯತೆ ಪಡೆದ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಕಾಲೇಜುಗಳು.", "Pharmacy Council of India (PCI) / DTE", "https://www.pci.nic.in/"),
    entrancePortal: {
      name: "Board of Examining Authority (D.Pharm) Karnataka",
      nameKn: "ಡಿ.ಫಾರ್ಮ್ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ ಕರ್ನಾಟಕ",
      url: "https://beadpharmacy.org/",
      note: "Official portal for D.Pharm admissions and examinations.",
      noteKn: "ಡಿ.ಫಾರ್ಮ್ ಪ್ರವೇಶ ಮತ್ತು ಪರೀಕ್ಷಾ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "10th / PU Pass", titleKn: "೧೦ನೇ / ಪಿಯು ಉತ್ತೀರ್ಣತೆ", desc: "Pass qualifying examination.", descKn: "ಅರ್ಹತಾ ಪರೀಕ್ಷೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "D.Pharm Course (2 Yrs)", titleKn: "ಡಿ.ಫಾರ್ಮ್ ಕೋರ್ಸ್ (೨ ವರ್ಷ)", desc: "2 years theory and lab practicals in pharmacology.", descKn: "ಔಷಧ ವಿಜ್ಞಾನದ ೨ ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 3, title: "Hospital Practical Training", titleKn: "ಆಸ್ಪತ್ರೆ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ", desc: "500 hours hands-on training in recognized government or district hospital.", descKn: "ಮಾನ್ಯತೆ ಪಡೆದ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ೫೦೦ ಗಂಟೆಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 4, title: "KSPC Registration", titleKn: "ಕರ್ನಾಟಕ ಫಾರ್ಮಸಿ ಕೌನ್ಸಿಲ್ ನೋಂದಣಿ", desc: "Register with Karnataka State Pharmacy Council (KSPC) for license.", descKn: "ಕೆಎಸ್‌ಪಿಸಿ ಕೌನ್ಸಿಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ ಲೈಸೆನ್ಸ್ ಪಡೆಯಿರಿ." },
      { step: 5, title: "Licensed Pharmacy / Career", titleKn: "ಲೈಸೆನ್ಸ್‌ಡ್ ಫಾರ್ಮಸಿಸ್ಟ್ / ಉದ್ಯಮ", desc: "Open own retail medical store or work as Hospital Pharmacist.", descKn: "ಸ್ವಂತ ಮೆಡಿಕಲ್ ಶಾಪ್ ಆರಂಭಿಸಿ ಅಥವಾ ಆಸ್ಪತ್ರೆ ಫಾರ್ಮಸಿಸ್ಟ್ ಆಗಿ." }
    ],
    alternativeRoutes: [
      "Can proceed directly to 2nd year B.Pharm via lateral entry.",
      "Eligible for Drug Inspector exam after subsequent B.Pharm completion."
    ],
    alternativeRoutesKn: [
      "ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿ ಮೂಲಕ ನೇರವಾಗಿ ೨ನೇ ವರ್ಷದ ಬಿ.ಫಾರ್ಮ್ ಸೇರಬಹುದು.",
      "ನಂತರ ಬಿ.ಫಾರ್ಮ್ ಮುಗಿಸಿ ಡ್ರಗ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ ಪರೀಕ್ಷೆ ಬರೆಯಬಹುದು."
    ]
  },
  {
    id: "diploma-hotel-management",
    name: "Diploma in Hotel Management & Catering Technology (HMCT)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ & ಕ್ಯಾಟರಿಂಗ್ (HMCT)",
    level: "after_10th",
    category: "entrepreneurship",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via DTE Karnataka",
    entranceExamKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via DTE Karnataka",
    entranceExamsKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "emerging",
    demandReason: "Booming luxury hospitality, cruise liners, resorts in Coorg/Chikkamagaluru, and cloud kitchens hire HMCT diploma holders rapidly.",
    demandReasonKn: "ಐಷಾರಾಮಿ ಹೋಟೆಲ್‌ಗಳು, ಕೂರ್ಗ್/ಚಿಕ್ಕಮಗಳೂರು ರೆಸಾರ್ಟ್‌ಗಳು ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಕ್ರೂಸ್ ಶಿಪ್‌ಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Food production, culinary arts, front office operations, food and beverage service, housekeeping, and hotel accounting.",
    overviewKn: "ಪಾಕಶಾಸ್ತ್ರ (ಅಡುಗೆ ಕಲೆ), ಹೋಟೆಲ್ ಫ್ರಂಟ್ ಆಫೀಸ್, ಫುಡ್ ಅಂಡ್ ಬೆವರೇಜ್ ಸರ್ವಿಸ್ ಮತ್ತು ಅತಿಥಿ ಸತ್ಕಾರ ನಿರ್ವಹಣೆಯ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Food Production Principles, Bakery & Confectionery, F&B Service, Front Office Management, Accommodation Operations, Hospitality Law.",
    whatYouStudyKn: "ಆಹಾರ ತಯಾರಿಕೆ, ಬೇಕರಿ ಕಲೆ, ಅತಿಥಿ ಸತ್ಕಾರ, ಹೌಸ್‌ಕೀಪಿಂಗ್ ಮತ್ತು ಹೋಟೆಲ್ ಲೆಕ್ಕಪತ್ರ ನಿರ್ವಹಣೆ.",
    coreSubjects: "Culinary Arts, Food & Beverage Service, Front Office Operations, Housekeeping, Hospitality Accounting",
    coreSubjectsKn: "ಪಾಕಶಾಸ್ತ್ರ, ಫುಡ್ ಸರ್ವಿಸ್, ಫ್ರಂಟ್ ಆಫೀಸ್, ಹೌಸ್‌ಕೀಪಿಂಗ್, ಹೋಟೆಲ್ ಅಕೌಂಟಿಂಗ್",
    jobsAfter: [
      "Commis Chef, Restaurant Manager, Front Desk Supervisor in Taj, Marriott, Oberoi",
      "Cruise Ship Hospitality Executive, Flight Catering Officer, Resort General Manager"
    ],
    jobsAfterKn: [
      "ತಾಜ್, ಮ್ಯಾರಿಯಟ್ ಮುಂತಾದ ಹೋಟೆಲ್‌ಗಳಲ್ಲಿ ಚೆಫ್, ರೆಸ್ಟೋರೆಂಟ್ ಮ್ಯಾನೇಜರ್, ಫ್ರಂಟ್ ಡೆಸ್ಕ್ ಮ್ಯಾನೇಜರ್",
      "ಕ್ರೂಸ್ ಶಿಪ್ ಅತಿಥಿ ಸತ್ಕಾರ ಅಧಿಕಾರಿ, ಏರ್‌ಲೈನ್ ಕ್ಯಾಟರಿಂಗ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹2.8 - 5.0 LPA / Tax-free on Cruise Liners ($800 - $1,800/mo)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೫.೦ ಲಕ್ಷ / ಕ್ರೂಸ್ ಶಿಪ್‌ಗಳಲ್ಲಿ ತಿಂಗಳಿಗೆ ₹೭೦,೦೦೦ - ೧,೫೦,೦೦೦",
    higherStudies: "Lateral entry to BHM (Bachelor of Hotel Management) or degree in Tourism & Hospitality.",
    higherStudiesKn: "ಬಿಹೆಚ್‌ಎಂ (BHM) ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಪದವಿಗೆ ನೇರ ಮುಂದುವರಿಕೆ.",
    interestTags: ["cooking", "helping-people", "business"],
    image: "assets/images/hotel-culinary.jpg",
    imageCredit: "Photo by Fabrizio Manno on Unsplash",
    imageAlt: "Culinary kitchen food preparation and luxury hotel plating",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹35,000 - ₹75,000/yr", "₹೩೫,೦೦೦ - ₹೭೫,೦೦೦/ವರ್ಷ", "Offered at Govt Polytechnic Ramanagara, Bengaluru, etc.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್‌ಗಳಲ್ಲಿ ಕಡಿಮೆ ವೆಚ್ಚದ ತರಬೇತಿ."),
    entrancePortal: {
      name: "DTE Karnataka Portal & NCHMCT",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮತ್ತು ಎನ್‌ಸಿಹೆಚ್‌ಎಂಸಿಟಿ",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("HMCT", "ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್"),
    alternativeRoutes: [
      "Direct international placements on international cruise ships and luxury airlines.",
      "Can start own cloud kitchen, restaurant or boutique catering business."
    ],
    alternativeRoutesKn: [
      "ಅಂತರರಾಷ್ಟ್ರೀಯ ಕ್ರೂಸ್ ಶಿಪ್ ಮತ್ತು ಏರ್‌ಲೈನ್‌ಗಳಲ್ಲಿ ನೇರ ಉದ್ಯೋಗ.",
      "ಸ್ವಂತ ರೆಸ್ಟೋರೆಂಟ್, ಬೇಕರಿ ಅಥವಾ ಕ್ಯಾಟರಿಂಗ್ ಉದ್ಯಮ ಆರಂಭಿಸಬಹುದು."
    ]
  },
  {
    id: "diploma-commercial-practice",
    name: "Diploma in Commercial Practice (DCP)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಕಮರ್ಷಿಯಲ್ ಪ್ರಾಕ್ಟೀಸ್ (DCP)",
    level: "after_10th",
    category: "study",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via DTE Karnataka; Lateral Entry to B.Com",
    entranceExamKn: "ಡಿಟಿಇ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ಬಿಕಾಂಗೆ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via DTE Karnataka; Lateral Entry to B.Com",
    entranceExamsKn: "ಡಿಟಿಇ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ಬಿಕಾಂಗೆ ನೇರ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Recognized as equivalent to PUC Commerce for degree and government jobs, offering dual skills in stenography, Tally and office automation.",
    demandReasonKn: "ಪಿಯುಸಿ ಕಾಮರ್ಸ್‌ಗೆ ಸಮಾನಾಂತರ ಮಾನ್ಯತೆ ಹೊಂದಿದೆ; ಟ್ಯಾಲಿ, ಶಾರ್ಟ್‌ಹ್ಯಾಂಡ್ ಮತ್ತು ಆಫೀಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    overview: "Modern office management, corporate secretarial practice, financial accounting, computerized taxation (Tally/GST), business law, and shorthand.",
    overviewKn: "ಕಾರ್ಪೊರೇಟ್ ಕಚೇರಿ ನಿರ್ವಹಣೆ, ಕಂಪ್ಯೂಟರೀಕೃತ ಲೆಕ್ಕಶಾಸ್ತ್ರ (ಟ್ಯಾಲಿ/ಜಿಎಸ್‌ಟಿ), ಶಾರ್ಟ್‌ಹ್ಯಾಂಡ್ ಮತ್ತು ವ್ಯವಹಾರ ಕಾನೂನುಗಳ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Financial Accounting, Business Law, Principles of Management, Shorthand (English/Kannada), Typewriting, Tally Prime, Office Automation, E-Commerce.",
    whatYouStudyKn: "ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರ, ವ್ಯವಹಾರ ಕಾನೂನು, ಶಾರ್ಟ್‌ಹ್ಯಾಂಡ್, ಟೈಪಿಂಗ್, ಟ್ಯಾಲಿ ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಕಚೇರಿ ಆಟೋಮೇಷನ್.",
    coreSubjects: "Accountancy, Commercial Law, Computerized Accounting (Tally), Stenography, Office Management",
    coreSubjectsKn: "ಲೆಕ್ಕಶಾಸ್ತ್ರ, ವಾಣಿಜ್ಯ ಕಾನೂನು, ಟ್ಯಾಲಿ ಜಿಎಸ್‌ಟಿ, ಸ್ಟೆನೋಗ್ರಫಿ, ಆಫೀಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್",
    jobsAfter: [
      "Stenographer / Personal Secretary in High Court of Karnataka, KPSC, Vidhana Soudha",
      "Executive Assistant, Senior Accounts Executive in corporate offices, Office Superintendent"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್, ಕೆಪಿಎಸ್‌ಸಿ ಮತ್ತು ವಿಧಾನಸೌಧದಲ್ಲಿ ಸ್ಟೆನೋಗ್ರಾಫರ್ / ಆಪ್ತ ಕಾರ್ಯದರ್ಶಿ",
      "ಕಾರ್ಪೊರೇಟ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಅಸಿಸ್ಟೆಂಟ್, ಹಿರಿಯ ಅಕೌಂಟೆಂಟ್"
    ],
    startingSalary: "₹2.6 - 4.5 LPA / Govt Pay Scale Grade-C",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೬ - ೪.೫ ಲಕ್ಷ / ಸರ್ಕಾರಿ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year B.Com / BBA in universities across Karnataka.",
    higherStudiesKn: "ಕರ್ನಾಟಕದ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ೨ನೇ ವರ್ಷದ ಬಿ.ಕಾಂ ಅಥವಾ ಬಿಬಿಎ ಪದವಿಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["business", "computers"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Commercial office executive work and financial accounts spreadsheets",
    smallFeeNote: createFeeNote("₹4,000 - ₹5,500/yr", "₹೪,೦೦೦ - ₹೫,೫೦೦/ವರ್ಷ", "₹20,000 - ₹35,000/yr", "₹೨೦,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Offered at Govt Residential Women's Polytechnic and General Polytechnics.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್‌ಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Commercial Practice", "ಕಮರ್ಷಿಯಲ್ ಪ್ರಾಕ್ಟೀಸ್"),
    alternativeRoutes: [
      "Direct entry into judicial and government stenographer recruitment with high quota availability.",
      "Can transition to Company Secretary (CS) professional course."
    ],
    alternativeRoutesKn: [
      "ನ್ಯಾಯಾಂಗ ಮತ್ತು ಸರ್ಕಾರಿ ಸ್ಟೆನೋಗ್ರಾಫರ್ ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಸ್ಪರ್ಧೆ.",
      "ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿ (CS) ಕೋರ್ಸ್‌ಗೆ ಸುಲಭ ಮುಂದುವರಿಕೆ."
    ]
  },
  {
    id: "diploma-agriculture",
    name: "Diploma in Agricultural Engineering & Farm Mechanization",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಅಗ್ರಿಕಲ್ಚರಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "emerging",
    demandReason: "Drip irrigation, tractor automation, drone spraying and modern agro-processing units create strong opportunities in rural Karnataka.",
    demandReasonKn: "ಹನಿ ನೀರಾವರಿ, ಕೃಷಿ ಡ್ರೋನ್, ಟ್ರ್ಯಾಕ್ಟರ್ ಉಪಕರಣಗಳು ಮತ್ತು ಆಧುನಿಕ ಆಹಾರ ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಲ್ಲಿ ತಂತ್ರಜ್ಞರಿಗೆ ಬೇಡಿಕೆ.",
    overview: "Tractors and farm machinery, drip and sprinkler irrigation, soil conservation, post-harvest processing, and precision farming technologies.",
    overviewKn: "ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳು, ಹನಿ ನೀರಾವರಿ, ಮಣ್ಣು ಮತ್ತು ಜಲ ಸಂರಕ್ಷಣೆ, ಕೊಯ್ಲೋತ್ತರ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಆಧುನಿಕ ಕೃಷಿ ಯಾಂತ್ರೀಕರಣದ ತರಬೇತಿ.",
    whatYouStudy: "Farm Power & Machinery, Soil & Water Conservation, Irrigation & Drainage, Post-Harvest Technology, Renewable Energy in Agriculture, Greenhouse Tech.",
    whatYouStudyKn: "ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳು, ಹನಿ ನೀರಾವರಿ, ಕೊಯ್ಲೋತ್ತರ ಸಂಸ್ಕರಣೆ, ಹಸಿರುಮನೆ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಜಲ ಸಂರಕ್ಷಣೆ.",
    coreSubjects: "Farm Machinery, Irrigation Engineering, Soil Conservation, Post-Harvest Processing, Agro-Energy",
    coreSubjectsKn: "ಕೃಷಿ ಯಂತ್ರಗಳು, ನೀರಾವರಿ ಇಂಜಿನಿಯರಿಂಗ್, ಮಣ್ಣು ಸಂರಕ್ಷಣೆ, ಕೊಯ್ಲೋತ್ತರ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "Agricultural Assistant / Technical Officer in Karnataka Agriculture Department",
      "Field Service Engineer in John Deere, Mahindra Tractors, Jain Irrigation, Agro-Drone Operator"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆಯಲ್ಲಿ ತಾಂತ್ರಿಕ ಸಹಾಯಕ / ಕೃಷಿ ಅಧಿಕಾರಿ",
      "ಮಹೀಂದ್ರಾ, ಜಾನ್ ಡಿಯರ್ ಮತ್ತು ಜೈನ್ ನೀರಾವರಿ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಫೀಲ್ಡ್ ಇಂಜಿನಿಯರ್, ಕೃಷಿ ಡ್ರೋನ್ ಪೈಲಟ್"
    ],
    startingSalary: "₹2.8 - 4.5 LPA / ₹5.0 - 8.5 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ / ₹೫.೦ - ೮.೫ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.Tech Agricultural Engineering through DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಟೆಕ್ ಅಗ್ರಿಕಲ್ಚರಲ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["farming", "machines", "maths"],
    image: "assets/images/agriculture-field.jpg",
    imageCredit: "Photo by Jesse Gardner on Unsplash",
    imageAlt: "Modern mechanized agricultural tractor farming equipment",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Specialized polytechnic institutions in Karnataka.", "ಕರ್ನಾಟಕದ ಆಯ್ದ ಪಾಲಿಟೆಕ್ನಿಕ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal & UAS Bangalore/Dharwad",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮತ್ತು ಕೃಷಿ ವಿವಿ",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Agricultural Engineering", "ಅಗ್ರಿಕಲ್ಚರಲ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Eligible for Krishik Quota (Agriculturist Quota) in university degrees.",
      "Can set up Custom Hiring Centre (CHC) for farm implements under govt subsidy."
    ],
    alternativeRoutesKn: [
      "ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಕೃಷಿಕ ಕೋಟಾ ಅಡಿಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಅಧ್ಯಯನಕ್ಕೆ ಅರ್ಹತೆ.",
      "ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿಯಡಿ ಕೃಷಿ ಯಂತ್ರ ಬಾಡಿಗೆ ಸೇವಾ ಕೇಂದ್ರ (CHC) ಆರಂಭಿಸಬಹುದು."
    ]
  },
  {
    id: "diploma-fashion-garment",
    name: "Diploma in Fashion & Garment Technology",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಫ್ಯಾಷನ್ & ಗಾರ್ಮೆಂಟ್ ಟೆಕ್ನಾಲಜಿ",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE Karnataka; Lateral Entry to B.Tech Fashion",
    entranceExamKn: "ಡಿಟಿಇ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ಬಿ.ಟೆಕ್ ಫ್ಯಾಷನ್‌ಗೆ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE Karnataka; Lateral Entry to B.Tech Fashion",
    entranceExamsKn: "ಡಿಟಿಇ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ಬಿ.ಟೆಕ್ ಫ್ಯಾಷನ್‌ಗೆ ನೇರ ಪ್ರವೇಶ",
    demandTag: "emerging",
    demandReason: "Bengaluru is India's garment export capital with over 1,200 export apparel factories needing pattern makers and merchandisers.",
    demandReasonKn: "ಬೆಂಗಳೂರು ಭಾರತದ ಪ್ರಮುಖ ಗಾರ್ಮೆಂಟ್ಸ್ ರಫ್ತು ಕೇಂದ್ರವಾಗಿದ್ದು, ಪ್ಯಾಟರ್ನ್ ಮೇಕರ್ಸ್ ಮತ್ತು ಮರ್ಚಂಡೈಸರ್‌ಗಳಿಗೆ ಸದಾ ಬೇಡಿಕೆ ಇದೆ.",
    overview: "Garment construction, apparel design, computerized pattern making (CAD), textile testing, fashion illustration, and merchandising.",
    overviewKn: "ಉಡುಪು ವಿನ್ಯಾಸ, ಪ್ಯಾಟರ್ನ್ ಮೇಕಿಂಗ್ (ಕ್ಯಾಡ್), ಫ್ಯಾಷನ್ ರೇಖಾಚಿತ್ರ, ಬಟ್ಟೆ ಹೊಲಿಗೆ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಗಾರ್ಮೆಂಟ್ ಮರ್ಚಂಡೈಸಿಂಗ್ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Garment Construction, Pattern Making, Fashion Illustration, Textile Science, Computer Aided Fashion Design, Apparel Quality Control.",
    whatYouStudyKn: "ಉಡುಪು ಹೊಲಿಗೆ ತಂತ್ರಜ್ಞಾನ, ಪ್ಯಾಟರ್ನ್ ಮೇಕಿಂಗ್, ಕಂಪ್ಯೂಟರ್ ಫ್ಯಾಷನ್ ಡಿಸೈನ್ (CAD) ಮತ್ತು ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ.",
    coreSubjects: "Pattern Drafting, Garment Manufacturing, Fashion CAD, Quality Assurance, Apparel Merchandising",
    coreSubjectsKn: "ಪ್ಯಾಟರ್ನ್ ಡ್ರಾಫ್ಟಿಂಗ್, ಉಡುಪು ತಯಾರಿಕೆ, ಫ್ಯಾಷನ್ ಕ್ಯಾಡ್, ಮರ್ಚಂಡೈಸಿಂಗ್",
    jobsAfter: [
      "Fashion Designer Assistant, Apparel Merchandiser, Pattern Master in Shahi Exports, Gokaldas",
      "Quality Assurance Auditor, Boutique Owner, Costume Stylist"
    ],
    jobsAfterKn: [
      "ಫ್ಯಾಷನ್ ಡಿಸೈನರ್, ಗಾರ್ಮೆಂಟ್ ಮರ್ಚಂಡೈಸರ್, ಗೋಕುಲ್‌ದಾಸ್ ಮತ್ತು ಶಾಹಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ಸ್‌ನಲ್ಲಿ ಪ್ಯಾಟರ್ನ್ ಮಾಸ್ಟರ್",
      "ಬುಟಿಕ್ ಮಾಲೀಕರು, ಕಾಸ್ಟ್ಯೂಮ್ ಸ್ಟೈಲಿಸ್ಟ್, ಕ್ವಾಲಿಟಿ ಆಡಿಟರ್"
    ],
    startingSalary: "₹2.6 - 4.5 LPA / ₹5.0 - 9.0 LPA (after B.Des/B.Tech)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೬ - ೪.೫ ಲಕ್ಷ / ₹೫.೦ - ೯.೦ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.Tech Fashion Technology / Silk Technology or B.Des Fashion.",
    higherStudiesKn: "೨ನೇ ವರ್ಷದ ಬಿ.ಟೆಕ್ ಫ್ಯಾಷನ್ ಅಥವಾ ಬಿ.ಡಿಸೈನ್ ಫ್ಯಾಷನ್‌ಗೆ ಮುಂದುವರಿಕೆ.",
    interestTags: ["drawing-design", "business"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Fashion apparel sketching, fabric swatches and garment tailoring",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹25,000 - ₹45,000/yr", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Offered at Govt Women's Polytechnic Bengaluru, Hubballi, etc.", "ಸರ್ಕಾರಿ ಮಹಿಳಾ ಪಾಲಿಟೆಕ್ನಿಕ್‌ಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal & NIFT",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮತ್ತು ನಿಫ್ಟ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Fashion & Garment", "ಫ್ಯಾಷನ್ & ಗಾರ್ಮೆಂಟ್"),
    alternativeRoutes: [
      "Can prepare for NIFT Entrance Examination for premier national fashion degrees.",
      "Can launch independent boutique brand or online apparel store."
    ],
    alternativeRoutesKn: [
      "ನಿಫ್ಟ್ (NIFT) ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಬರೆದು ರಾಷ್ಟ್ರೀಯ ಫ್ಯಾಷನ್ ಸಂಸ್ಥೆಗಳಿಗೆ ಪ್ರವೇಶ.",
      "ಸ್ವಂತ ಬೊಟಿಕ್ ಅಥವಾ ಆನ್‌ಲೈನ್ ಉಡುಪು ಬ್ರ್ಯಾಂಡ್ ಆರಂಭಿಸಬಹುದು."
    ]
  },
  {
    id: "diploma-interior-design",
    name: "Diploma in Interior Design & Decoration",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ & ಡೆಕೋರೇಶನ್",
    level: "after_10th",
    category: "entrepreneurship",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 10th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit Admission via DTE Karnataka",
    entranceExamKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit Admission via DTE Karnataka",
    entranceExamsKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Urban residential interior furnishing in Bengaluru, Mysuru and Mangaluru has exploded, making modular interior designers highly sought after.",
    demandReasonKn: "ಬೆಂಗಳೂರು, ಮೈಸೂರು ಮತ್ತು ಮಂಗಳೂರಿನ ವಸತಿ ಹಾಗೂ ವಾಣಿಜ್ಯ ಕಟ್ಟಡಗಳಲ್ಲಿ ಇಂಟೀರಿಯರ್ ಡಿಸೈನರ್‌ಗಳಿಗೆ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "Spatial planning, 3D interior rendering (SketchUp/3ds Max), lighting, materials, modular furniture, and turnkey residential execution.",
    overviewKn: "ಆಂತರಿಕ ವಿನ್ಯಾಸ (ಇಂಟೀರಿಯರ್), 3D ರೆಂಡರಿಂಗ್, ಮಾಡ್ಯುಲರ್ ಕಿಚನ್, ಲೈಟಿಂಗ್, ಪೀಠೋಪಕರಣಗಳು ಮತ್ತು ಒಳಾಂಗಣ ಸೌಂದರ್ಯೀಕರಣದ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Interior Design Studio, Furniture Design, AutoCAD, 3ds Max / SketchUp, Materials & Finishes, Building Services (Plumbing & Electrical), Estimation.",
    whatYouStudyKn: "ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್, ಫರ್ನಿಚರ್ ವಿನ್ಯಾಸ, 3ds Max, ಸ್ಕೆಚ್‌ಅಪ್, ಬಣ್ಣಗಳು ಮತ್ತು ಲೈಟಿಂಗ್, ಅಂದಾಜು ಪಟ್ಟಿ.",
    coreSubjects: "Interior Studio Design, Furniture Design, 3D Digital Modeling, Services & Lighting, Project Management",
    coreSubjectsKn: "ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ ಸ್ಟುಡಿಯೋ, 3D ಮಾಡೆಲಿಂಗ್, ಪೀಠೋಪಕರಣ ವಿನ್ಯಾಸ, ಪ್ರಾಜೆಕ್ಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್",
    jobsAfter: [
      "Interior Designer in Livspace, HomeLane, Design Cafe, Architecture Firms",
      "Modular Kitchen Specialist, 3D Visualizer, Turnkey Interior Contractor"
    ],
    jobsAfterKn: [
      "ಲೈವ್‌ಸ್ಪೇಸ್, ಹೋಮ್‌ಲೇನ್ ಮುಂತಾದ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಇಂಟೀರಿಯರ್ ಡಿಸೈನರ್",
      "ಮಾಡ್ಯುಲರ್ ಕಿಚನ್ ತಜ್ಞ, 3D ವಿಶ್ಯುಲೈಸರ್, ಸ್ವತಂತ್ರ ಇಂಟೀರಿಯರ್ ಗುತ್ತಿಗೆದಾರ"
    ],
    startingSalary: "₹3.0 - 6.0 LPA / High margin in independent projects",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೬.೦ ಲಕ್ಷ / ಸ್ವಂತ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳಲ್ಲಿ ಉತ್ತಮ ಲಾಭ",
    higherStudies: "Direct entry to B.Des Interior Design or B.Sc Interior Architecture.",
    higherStudiesKn: "ಬಿ.ಡಿಸೈನ್ (B.Des) ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ ಪದವಿಗೆ ಮುಂದುವರಿಕೆ.",
    interestTags: ["drawing-design", "business"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Modern interior architecture room layout and 3D floor plan",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹35,000 - ₹75,000/yr", "₹೩೫,೦೦೦ - ₹೭೫,೦೦೦/ವರ್ಷ", "Govt and aided polytechnics offer subsidized training.", "ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Interior Design", "ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್"),
    alternativeRoutes: [
      "Can establish independent interior execution consultancy.",
      "Eligible for B.Des or Architecture degree routes."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್ ಸಂಸ್ಥೆ ಆರಂಭಿಸಬಹುದು.",
      "ಬಿ.ಡಿಸೈನ್ ಅಥವಾ ಆರ್ಕಿಟೆಕ್ಚರ್ ಪದವಿಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-mechatronics",
    name: "Diploma in Mechatronics Engineering",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE / GTTC; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ / ಜಿಟಿಟಿಸಿ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE / GTTC; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ / ಜಿಟಿಟಿಸಿ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Industrial robotics, automated smart factories (Industry 4.0), and medical device automation require hybrid mechanical + electronic engineers.",
    demandReasonKn: "ಕೈಗಾರಿಕಾ ರೊಬೊಟಿಕ್ಸ್, ಸ್ಮಾರ್ಟ್ ಫ್ಯಾಕ್ಟರಿಗಳು (ಇಂಡಸ್ಟ್ರಿ 4.0) ಮತ್ತು ಯಾಂತ್ರೀಕೃತ ಆಟೋಮೇಷನ್‌ಗೆ ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಇಂಜಿನಿಯರ್‌ಗಳು ಅಗತ್ಯ.",
    overview: "Hybrid engineering discipline uniting mechanical systems, electronics, pneumatics, PLCs, industrial robotics, and computer control.",
    overviewKn: "ಮೆಕ್ಯಾನಿಕಲ್, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ರೊಬೊಟಿಕ್ಸ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ನಿಯಂತ್ರಣ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಒಳಗೊಂಡ ಆಧುನಿಕ ಹೈಬ್ರಿಡ್ ಇಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ.",
    whatYouStudy: "Sensors & Actuators, Microcontrollers, PLC Programming, Industrial Robotics, Pneumatics & Hydraulics, CAD/CAM, Digital Control Systems.",
    whatYouStudyKn: "ಸೆನ್ಸರ್‌ಗಳು, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, ಪಿಎಲ್‌ಸಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಕೈಗಾರಿಕಾ ರೊಬೊಟಿಕ್ಸ್, ಹೈಡ್ರಾಲಿಕ್ಸ್ ಮತ್ತು ಸಿಎನ್‌ಸಿ ನಿಯಂತ್ರಣ.",
    coreSubjects: "PLC & Automation, Industrial Robotics, Microcontrollers, Pneumatic Systems, Mechatronics System Design",
    coreSubjectsKn: "ಪಿಎಲ್‌ಸಿ ಆಟೋಮೇಷನ್, ರೊಬೊಟಿಕ್ಸ್, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್, ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಸಿಸ್ಟಮ್ ಡಿಸೈನ್",
    jobsAfter: [
      "Robotics Technician, Automation Engineer in Bosch, Toyota, Festo, ABB",
      "Maintenance Engineer in automated manufacturing plants, Aerospace Automation Associate"
    ],
    jobsAfterKn: [
      "ಬಾಷ್, ಟೊಯೋಟಾ, ಎಬಿಬಿ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ರೊಬೊಟಿಕ್ಸ್ ತಂತ್ರಜ್ಞ, ಆಟೋಮೇಷನ್ ಇಂಜಿನಿಯರ್",
      "ಸ್ಮಾರ್ಟ್ ಮ್ಯಾನುಫ್ಯಾಕ್ಚರಿಂಗ್ ಪ್ಲಾಂಟ್‌ಗಳಲ್ಲಿ ಆಟೋಮೇಷನ್ ಮೇಲ್ವಿಚಾರಕ"
    ],
    startingSalary: "₹3.5 - 6.0 LPA / ₹6.5 - 12.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೦ ಲಕ್ಷ / ₹೬.೫ - ೧೨.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. Mechatronics / Robotics / Automation via DCET.",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ / ರೊಬೊಟಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "computers", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Industrial robotic arm automated factory assembly line",
    smallFeeNote: createFeeNote("₹4,500 - ₹8,000/yr", "₹೪,೫೦೦ - ₹೮,೦೦೦/ವರ್ಷ", "₹30,000 - ₹60,000/yr", "₹೩೦,೦೦೦ - ₹೬೦,೦೦೦/ವರ್ಷ", "Offered at Govt Polytechnics and GTTC centres across Karnataka.", "ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ಮತ್ತು ಜಿಟಿಟಿಸಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal & GTTC",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮತ್ತು ಜಿಟಿಟಿಸಿ",
      url: "https://gttc.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Mechatronics Engineering", "ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್"),
    alternativeRoutes: [
      "Certified Siemens / Festo PLC automation credentials.",
      "Can transition to Aerospace automation and Electric Vehicle assembly."
    ],
    alternativeRoutesKn: [
      "ಸೀಮೆನ್ಸ್ ಅಥವಾ ಫೆಸ್ಟೋ ಪಿಎಲ್‌ಸಿ ಆಟೋಮೇಷನ್ ಸರ್ಟಿಫಿಕೇಶನ್ ಪಡೆಯಬಹುದು.",
      "ಏರೋಸ್ಪೇಸ್ ಮತ್ತು ಇವಿ ವಾಹನಗಳ ಆಟೋಮೇಷನ್ ರಂಗಕ್ಕೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "diploma-cyber-physical",
    name: "Diploma in Cyber Physical Systems & Data Analytics",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಸೈಬರ್ ಫಿಸಿಕಲ್ ಸಿಸ್ಟಮ್ಸ್ & ಡೇಟಾ ಅನಾಲಿಟಿಕ್ಸ್",
    level: "after_10th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years (6 Semesters)",
    durationKn: "೩ ವರ್ಷಗಳು (೬ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10th (SSLC) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    entranceExams: "Direct 10th Merit via DTE; Lateral Entry to BE via DCET",
    entranceExamsKn: "ಡಿಟಿಇ ೧೦ನೇ ಮೆರಿಟ್ ಪ್ರವೇಶ; ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿಇ ಪ್ರವೇಶ",
    demandTag: "emerging",
    demandReason: "Introduced under Karnataka DTE C-20 curriculum to prepare students for connected IoT smart devices, cloud servers, and industrial data analytics.",
    demandReasonKn: "ಕರ್ನಾಟಕ ಡಿಟಿಇ ಸಿ-೨೦ ಪಠ್ಯಕ್ರಮದಲ್ಲಿ ಆರಂಭಿಸಲಾದ ನೂತನ ಕೋರ್ಸ್; ಐಒಟಿ ಸ್ಮಾರ್ಟ್ ಸಾಧನಗಳು ಮತ್ತು ಡೇಟಾ ಅನಾಲಿಟಿಕ್ಸ್‌ಗೆ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.",
    overview: "Cutting-edge curriculum connecting physical sensors with internet cloud networks, data telemetry, Python analytics, and industrial IoT cybersecurity.",
    overviewKn: "ಸೆನ್ಸರ್‌ಗಳನ್ನು ಇಂಟರ್ನೆಟ್ ಕ್ಲೌಡ್‌ಗೆ ಜೋಡಿಸುವ ಐಒಟಿ (IoT), ಪೈಥಾನ್ ಡೇಟಾ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಅತ್ಯಾಧುನಿಕ ಡಿಪ್ಲೊಮಾ ಕೋರ್ಸ್.",
    whatYouStudy: "IoT Architecture, Sensor Interfacing, Python for Data Science, Cloud Analytics (AWS IoT), Cyber Security in CPS, Edge Computing.",
    whatYouStudyKn: "ಐಒಟಿ ತಂತ್ರಜ್ಞಾನ, ಸೆನ್ಸರ್ ಇಂಟರ್‌ಫೇಸಿಂಗ್, ಪೈಥಾನ್ ಡೇಟಾ ಸೈನ್ಸ್, ಕ್ಲೌಡ್ ಅನಾಲಿಟಿಕ್ಸ್ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆ.",
    coreSubjects: "Cyber Physical Architectures, Sensor Networks, Python Analytics, Cloud Computing, Industrial IoT Security",
    coreSubjectsKn: "ಸೈಬರ್ ಫಿಸಿಕಲ್ ಸಿಸ್ಟಮ್ಸ್, ಸೆನ್ಸರ್ ನೆಟ್‌ವರ್ಕ್ಸ್, ಪೈಥಾನ್ ಅನಾಲಿಟಿಕ್ಸ್, ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್",
    jobsAfter: [
      "IoT Systems Technician, Industrial Data Associate, Smart Factory Field Specialist",
      "Network Telemetry Technician in Smart City grids, renewable energy and automotive telemetry"
    ],
    jobsAfterKn: [
      "ಐಒಟಿ ಸಿಸ್ಟಮ್ಸ್ ತಂತ್ರಜ್ಞ, ಕೈಗಾರಿಕಾ ಡೇಟಾ ಸಹಾಯಕ, ಸ್ಮಾರ್ಟ್ ಸಿಟಿ ನೆಟ್‌ವರ್ಕ್ ಟೆಕ್ನಿಷಿಯನ್",
      "ಸ್ಮಾರ್ಟ್ ಫ್ಯಾಕ್ಟರಿ ಫೀಲ್ಡ್ ಇಂಜಿನಿಯರ್, ಟೆಲಿಮೆಟ್ರಿ ತಂತ್ರಜ್ಞ"
    ],
    startingSalary: "₹3.5 - 5.8 LPA / ₹6.0 - 13.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೫.೮ ಲಕ್ಷ / ₹೬.೦ - ೧೩.೦ ಲಕ್ಷ (ಬಿಇ ನಂತರ)",
    higherStudies: "Lateral entry to 2nd year B.E. in AI & Data Science / CSE / IoT via DCET (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಎಐ & ಡೇಟಾ ಸೈನ್ಸ್ / ಸಿಎಸ್‌ಇಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["computers", "maths", "machines"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Connected IoT cloud sensors and industrial cyber physical network",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ", "₹30,000 - ₹55,000/yr", "₹೩೦,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ", "Available in selected upgraded Government Polytechnics.", "ಕರ್ನಾಟಕದ ಆಯ್ದ ಸುಸಜ್ಜಿತ ಸರ್ಕಾರಿ ಪಾಲಿಟೆಕ್ನಿಕ್‌ಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized polytechnic admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: createDiplomaRoadmap("Cyber Physical Systems", "ಸೈಬರ್ ಫಿಸಿಕಲ್ ಸಿಸ್ಟಮ್ಸ್"),
    alternativeRoutes: [
      "Direct entry to data analyst roles or cloud certifications (AWS / Google Cloud).",
      "Can transition to Computer Science or Robotics engineering."
    ],
    alternativeRoutesKn: [
      "ಡೇಟಾ ಅನಾಲಿಟಿಕ್ಸ್ ಅಥವಾ ಕ್ಲೌಡ್ ಸರ್ಟಿಫಿಕೇಶನ್‌ಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಅಥವಾ ರೊಬೊಟಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ಬದಲಾಗಬಹುದು."
    ]
  }
];

// Write progress
console.log("Adding 20 Polytechnic branches. Total so far:", baseCourses.length + polytechnicBranches.length);
fs.writeFileSync(path.join(__dirname, 'poly_courses.json'), JSON.stringify(polytechnicBranches, null, 2));
