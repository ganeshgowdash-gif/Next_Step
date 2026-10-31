/**
 * generate-12th-arts.js
 * Generates all 12th Arts / Humanities degrees and careers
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
    source: source || "Karnataka State Higher Education Council (UUCMS)",
    sourceUrl: sourceUrl || "https://uucms.karnataka.gov.in/"
  };
}

const artsCourses = [
  {
    id: "ba-liberal-arts",
    name: "B.A. (History, Economics, Political Science, Sociology, Psychology)",
    nameKn: "ಬಿ.ಎ (ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ರಾಜ್ಯಶಾಸ್ತ್ರ, ಸಮಾಜಶಾಸ್ತ್ರ, ಮನಃಶಾಸ್ತ್ರ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours under NEP Karnataka)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ರಾಜ್ಯ ಶಿಕ್ಷಣ ನೀತಿಯಡಿ ಆನರ್ಸ್)",
    eligibility: "Pass in 10+2 / Pre-University Examination in Arts / Commerce / Science.",
    eligibilityKn: "ಪಿಯುಸಿ ಕಲೆ, ವಾಣಿಜ್ಯ ಅಥವಾ ವಿಜ್ಞಾನದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS Portal / College Merit List",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS Portal / College Merit List",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The most versatile humanities degree in Karnataka, providing direct syllabus alignment for UPSC Civil Services and KPSC KAS examinations.",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಅತ್ಯಂತ ಜನಪ್ರಿಯ ಕಲಾ ಪದವಿ; ಯುಪಿಎಸ್‌ಸಿ ಮತ್ತು ಕೆಪಿಎಸ್‌ಸಿ ಕೆಎಎಸ್ ಪರೀಕ್ಷೆಗಳ ಪಠ್ಯಕ್ರಮಕ್ಕೆ ನೇರ ಹೊಂದಾಣಿಕೆ ನೀಡುತ್ತದೆ.",
    overview: "In-depth study of history, economics, governance, sociology, and psychology. Cultivates critical thinking, analytical writing, and constitutional awareness.",
    overviewKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ಸಂವಿಧಾನ, ಸಮಾಜ ಮತ್ತು ಮನೋವಿಜ್ಞಾನದ ಆಳವಾದ ಅಧ್ಯಯನ. ವಿಶ್ಲೇಷಣಾತ್ಮಕ ಚಿಂತನೆ ಮತ್ತು ನಾಗರಿಕ ಪ್ರಜ್ಞೆಯನ್ನು ಬೆಳೆಸುವ ಸಮಗ್ರ ಪದವಿ.",
    whatYouStudy: "Indian History, Karnataka Heritage, World Civilizations, Public Economics, Indian Constitution & Polity, Sociological Theories, Developmental Psychology, Research Methodology.",
    whatYouStudyKn: "ಭಾರತದ ಇತಿಹಾಸ, ಕರ್ನಾಟಕದ ಪರಂಪರೆ, ಭಾರತೀಯ ಸಂವಿಧಾನ, ಸಾರ್ವಜನಿಕ ಅರ್ಥಶಾಸ್ತ್ರ, ಸಮಾಜಶಾಸ್ತ್ರ ಮತ್ತು ಸಂಶೋಧನಾ ವಿಧಾನಗಳು.",
    coreSubjects: "History, Economics, Political Science, Sociology, Developmental Psychology",
    coreSubjectsKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ರಾಜ್ಯಶಾಸ್ತ್ರ, ಸಮಾಜಶಾಸ್ತ್ರ, ಮನಃಶಾಸ್ತ್ರ",
    jobsAfter: [
      "Civil Services Officer (IAS, IPS, KAS via UPSC / KPSC examinations)",
      "High School & Pre-University Teacher / Lecturer (after B.Ed / M.A.)",
      "Public Policy Analyst, Research Associate in NGOs, Think Tanks, and Development Sector",
      "Content Strategist, Corporate Communications Associate, Social Development Officer"
    ],
    jobsAfterKn: [
      "ಯುಪಿಎಸ್‌ಸಿ / ಕೆಪಿಎಸ್‌ಸಿ ಮೂಲಕ ಐಎಎಸ್, ಐಪಿಎಸ್, ಕೆಎಎಸ್ ನಾಗರಿಕ ಸೇವಾ ಅಧಿಕಾರಿ",
      "ಬಿ.ಎಡ್ / ಎಂ.ಎ. ನಂತರ ಹೈಸ್ಕೂಲ್ ಶಿಕ್ಷಕರು, ಪಿಯು ಉಪನ್ಯಾಸಕರು",
      "ಸಾರ್ವಜನಿಕ ನೀತಿ ವಿಶ್ಲೇಷಕ, ಎನ್‌ಜಿಒ ಮತ್ತು ಸಂಶೋಧನಾ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಸಂಶೋಧಕ",
      "ಕಾರ್ಪೊರೇಟ್ ಕಮ್ಯುನಿಕೇಷನ್ ಮತ್ತು ಸಾಮಾಜಿಕ ಅಭಿವೃದ್ಧಿ ಅಧಿಕಾರಿ"
    ],
    startingSalary: "₹3.0 - 6.5 LPA / State Gazetted Pay Scale (KAS)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೬.೫ ಲಕ್ಷ / ಕೆಎಎಸ್ ಅಧಿಕಾರಿ ವೇತನ",
    higherStudies: "M.A. in specialized discipline, 3-Year LL.B (Law), B.Ed (Teacher Education), or Master of Social Work (MSW).",
    higherStudiesKn: "ಎಂ.ಎ. ಸ್ನಾತಕೋತ್ತರ ಪದವಿ, ೩ ವರ್ಷಗಳ ಎಲ್ಎಲ್‌ಬಿ (ಕಾನೂನು), ಬಿ.ಎಡ್ ಅಥವಾ ಎಂಎಸ್‌ಡಬ್ಲ್ಯೂ.",
    interestTags: ["law", "teaching", "helping-people"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Humanities academic books constitutional law and political philosophy",
    smallFeeNote: createFeeNote("₹3,500 - ₹8,000/yr (Govt Colleges)", "₹೩,೫೦೦ - ₹೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹25,000 - ₹65,000/yr (Private Autonomous)", "₹೨೫,೦೦೦ - ₹೬೫,೦೦೦/ವರ್ಷ", "100% free education for girls and SC/ST students in all Government First Grade Colleges (GFGC) in Karnataka.", "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಪ್ರಥಮ ದರ್ಜೆ ಕಾಲೇಜುಗಳಲ್ಲಿ (GFGC) ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಶಿಕ್ಷಣ."),
    entrancePortal: {
      name: "Karnataka UUCMS Admission Portal",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized degree admission portal for all Karnataka universities.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ವಿವಿ ಪದವಿ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Arts Pass", titleKn: "ಪಿಯು ಕಲೆ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with humanities subjects.", descKn: "ಪಿಯುಸಿ ಕಲಾ ವಿಭಾಗದಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "UUCMS Application", titleKn: "ಯುಯುಸಿಎಂಎಸ್ ಅರ್ಜಿ", desc: "Select preferred subject combination (HEPS, HESP, etc.) in degree college.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇಷ್ಟದ ಸಂಯೋಜನೆ ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 3, title: "3 to 4 Years Analytical Study", titleKn: "೩-೪ ವರ್ಷಗಳ ಅಧ್ಯಯನ", desc: "Master history, constitutional laws, economic principles, and essay writing.", descKn: "ಇತಿಹಾಸ, ಸಂವಿಧಾನ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಪ್ರಬಂಧ ರಚನೆ ತರಬೇತಿ." },
      { step: 4, title: "Competitive Exam Preparation", titleKn: "ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾ ತಯಾರಿ", desc: "Prepare alongside for UPSC Civil Services, KPSC KAS, FDA, SDA, or B.Ed.", descKn: "ಯುಪಿಎಸ್‌ಸಿ, ಕೆಪಿಎಸ್‌ಸಿ ಕೆಎಎಸ್ ಅಥವಾ ಬಿ.ಎಡ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಸಿದ್ಧತೆ." },
      { step: 5, title: "Public Administration / Education", titleKn: "ಸಾರ್ವಜನಿಕ ಆಡಳಿತ / ಶಿಕ್ಷಣ", desc: "Join government administrative services, teaching, or policy research.", descKn: "ಗೆಜೆಟೆಡ್ ಆಡಳಿತಾಧಿಕಾರಿ, ಕಾಲೇಜು ಉಪನ್ಯಾಸಕರು ಅಥವಾ ಸಂಶೋಧಕರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to 3-Year LL.B (Law) after graduation.",
      "Eligible for State and Central Uniformed Police and Sub-Inspector (PSI) recruitments."
    ],
    alternativeRoutesKn: [
      "ಪದವಿಯ ನಂತರ ೩ ವರ್ಷಗಳ ಎಲ್ಎಲ್‌ಬಿ ಕಾನೂನು ಪದವಿಗೆ ಪ್ರವೇಶ.",
      "ಪೊಲೀಸ್ ಸಬ್-ಇನ್ಸ್‌ಪೆಕ್ಟರ್ (PSI) ಮತ್ತು ರಕ್ಷಣಾ ಸೇವೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "ba-journalism-media",
    name: "B.A. in Journalism & Mass Communication (BJMC / Media)",
    nameKn: "ಬಿ.ಎ ಪತ್ರಿಕೋದ್ಯಮ & ಸಮೂಹ ಮಾಧ್ಯಮ (BJMC)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours under NEP)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು",
    eligibility: "Pass in 10+2 / PU Examination in Arts / Science / Commerce with strong language proficiency.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಭಾಷಾ ಪ್ರಾವೀಣ್ಯತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS / College Entrance Test",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS / College Entrance Test",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Karnataka's vibrant Kannada and English media industry (20+ news channels, major dailies, digital portals, podcasting) demands trained journalists.",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ಸುದ್ದಿ ವಾಹಿನಿಗಳು, ದಿನಪತ್ರಿಕೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಮಾಧ್ಯಮಗಳಲ್ಲಿ ತರಬೇತಿ ಪಡೆದ ಪತ್ರಕರ್ತರಿಗೆ ಸದಾ ಅವಕಾಶ.",
    overview: "Print journalism, broadcast news reporting, television anchoring, video editing, photojournalism, digital media ethics, and public relations.",
    overviewKn: "ಮುದ್ರಣ ಪತ್ರಿಕೋದ್ಯಮ, ಟಿವಿ ಸುದ್ದಿ ನಿರೂಪಣೆ, ವೀಡಿಯೊ ಎಡಿಟಿಂಗ್, ಡಿಜಿಟಲ್ ಮೀಡಿಯಾ, ಫೋಟೋ ಜರ್ನಲಿಸಂ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ (PR) ತರಬೇತಿ.",
    whatYouStudy: "Reporting & Editing, Broadcast Journalism, Media Law & Ethics, Photojournalism, Digital Content Creation, Public Relations, Advertising, Documentary Filmmaking.",
    whatYouStudyKn: "ಸುದ್ದಿ ಸಂಗ್ರಹ ಮತ್ತು ಸಂಪಾದನೆ, ಟಿವಿ ಆಂಕರಿಂಗ್, ಮಾಧ್ಯಮ ಕಾನೂನುಗಳು, ಡಿಜಿಟಲ್ ಕಂಟೆಂಟ್ ರಚನೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ.",
    coreSubjects: "News Reporting, Media Law, Broadcast News, Digital Journalism, Public Relations",
    coreSubjectsKn: "ವರದಿಗಾರಿಕೆ, ಮಾಧ್ಯಮ ಕಾನೂನು, ಟಿವಿ ನ್ಯೂಸ್, ಡಿಜಿಟಲ್ ಜರ್ನಲಿಸಂ",
    jobsAfter: [
      "News Reporter / Correspondent in Prajavani, Vijayavani, Deccan Herald, The Hindu",
      "TV News Anchor, Video Producer in TV9 Kannada, Suvarna News, NewsFirst, Public TV",
      "Public Relations (PR) Officer, Corporate Communications Lead, Digital Media Manager"
    ],
    jobsAfterKn: [
      "ಪ್ರಜಾವಾಣಿ, ವಿಜಯವಾಣಿ, ಡೆಕ್ಕನ್ ಹೆರಾಲ್ಡ್ ದಿನಪತ್ರಿಕೆಗಳಲ್ಲಿ ವರದಿಗಾರ / ಉಪಸಂಪಾದಕ",
      "ಟಿವಿ೯, ಸುವರ್ಣ ನ್ಯೂಸ್, ಪಬ್ಲಿಕ್ ಟಿವಿ ವಾಹಿನಿಗಳಲ್ಲಿ ಸುದ್ದಿ ನಿರೂಪಕ, ವೀಡಿಯೊ ನಿರ್ಮಾಪಕ",
      "ಕಾರ್ಪೊರೇಟ್ ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕಾಧಿಕಾರಿ (PRO), ಡಿಜಿಟಲ್ ಮೀಡಿಯಾ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹3.0 - 6.0 LPA / Fast growth in broadcast anchoring",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೬.೦ ಲಕ್ಷ / ಸುದ್ದಿ ವಾಹಿನಿಗಳಲ್ಲಿ ಉತ್ತಮ ವೇತನ",
    higherStudies: "M.A. in Journalism & Mass Communication, Master of Electronic Media, or Film & Television Production.",
    higherStudiesKn: "ಎಂ.ಎ. ಪತ್ರಿಕೋದ್ಯಮ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮೀಡಿಯಾ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["law", "drawing-design", "helping-people"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Television news broadcasting camera studio and journalism microphone interview",
    smallFeeNote: createFeeNote("₹6,000 - ₹15,000/yr (Govt Colleges)", "₹೬,೦೦೦ - ₹೧೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹45,000 - ₹1,10,000/yr (Private Media Institutes)", "₹೪೫,೦೦೦ - ₹೧,೧೦,೦೦೦/ವರ್ಷ", "Media studio training included.", "ಮಾಧ್ಯಮ ಸ್ಟುಡಿಯೋ ತರಬೇತಿ ಒಳಗೊಂಡಿದೆ.", "Karnataka State Higher Education Council (UUCMS)", "https://uucms.karnataka.gov.in/"),
    entrancePortal: {
      name: "UUCMS & Indian Institute of Mass Communication",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ ಮತ್ತು ಐಐಎಂಸಿ",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized degree admissions.",
      noteKn: "ಪದವಿ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass (Arts / Any Stream)", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with curiosity and strong language ability.", descKn: "ಉತ್ತಮ ಭಾಷಾ ಜ್ಞಾನದೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Enroll in Journalism Degree", titleKn: "ಪತ್ರಿಕೋದ್ಯಮ ಪದವಿ ಪ್ರವೇಶ", desc: "Apply via UUCMS in premier journalism colleges.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪತ್ರಿಕೋದ್ಯಮ ಕಾಲೇಜು ಆಯ್ಕೆ." },
      { step: 3, title: "Studio & Field Reporting", titleKn: "ಸ್ಟುಡಿಯೋ & ಫೀಲ್ಡ್ ವರದಿ", desc: "Write college news bulletins, conduct live interviews, and edit broadcast video.", descKn: "ಪ್ರಾಯೋಗಿಕ ವರದಿಗಾರಿಕೆ, ಟಿವಿ ಸುದ್ದಿ ವಾಚನ ಮತ್ತು ವೀಡಿಯೊ ಎಡಿಟಿಂಗ್." },
      { step: 4, title: "Media House Internship", titleKn: "ಮಾಧ್ಯಮ ಸಂಸ್ಥೆ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Full-time reporting internship at leading newspaper bureaus or news channels.", descKn: "ಪ್ರಮುಖ ದಿನಪತ್ರಿಕೆ ಅಥವಾ ಸುದ್ದಿ ವಾಹಿನಿಯಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Journalist / News Anchor", titleKn: "ಪತ್ರಕರ್ತ / ಸುದ್ದಿ ನಿರೂಪಕ", desc: "Join print, television or digital media as professional investigative journalist.", descKn: "ದಿನಪತ್ರಿಕೆ ಅಥವಾ ಟಿವಿ ಚಾನೆಲ್‌ನಲ್ಲಿ ವೃತ್ತಿಪರ ಪತ್ರಕರ್ತರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Podcasting, YouTube Journalism, Corporate PR, or Advertising Copywriting.",
      "Eligible for Karnataka Information Department (Varthe Ilakhe) officer examinations."
    ],
    alternativeRoutesKn: [
      "ಪಾಡ್‌ಕಾಸ್ಟಿಂಗ್, ಯೂಟ್ಯೂಬ್ ಜರ್ನಲಿಸಂ ಅಥವಾ ಜಾಹೀರಾತು ರಂಗಕ್ಕೆ ಮುಂದುವರಿಕೆ.",
      "ಕರ್ನಾಟಕ ವಾರ್ತಾ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ ಇಲಾಖೆಯ ಅಧಿಕಾರಿ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "law-ba-llb",
    name: "5-Year Integrated B.A. LL.B (Law & Judiciary)",
    nameKn: "೫ ವರ್ಷಗಳ ಬಿ.ಎ. ಎಲ್ಎಲ್‌ಬಿ (ಕಾನೂನು & ನ್ಯಾಯಾಂಗ ಪದವಿ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "5 Years (10 Semesters)",
    durationKn: "೫ ವರ್ಷಗಳು (೧೦ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Examination in Arts / Commerce / Science with minimum 45% marks (40% for SC/ST). CLAT score for NLUs or direct merit under KSLU.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಕನಿಷ್ಠ ೪೫% ಅಂಕಗಳು (೪೦% ಮೀಸಲಾತಿಗೆ) ಹಾಗೂ ಕ್ಲಾಟ್ (CLAT) ಅಥವಾ ಕೆಎಸ್‌ಎಲ್‌ಯು ಮೆರಿಟ್ ಪ್ರವೇಶ.",
    entranceExam: "CLAT (Common Law Admission Test) / KSLU Karnataka State Law University Merit",
    entranceExamKn: "ಕ್ಲಾಟ್ (CLAT) ಅಥವಾ ಕರ್ನಾಟಕ ರಾಜ್ಯ ಕಾನೂನು ವಿಶ್ವವಿದ್ಯಾಲಯ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "CLAT (Common Law Admission Test) / KSLU Karnataka State Law University Merit",
    entranceExamsKn: "ಕ್ಲಾಟ್ (CLAT) ಅಥವಾ ಕರ್ನಾಟಕ ರಾಜ್ಯ ಕಾನೂನು ವಿಶ್ವವಿದ್ಯಾಲಯ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "National Law School of India University (NLSIU Bengaluru) is India's #1 ranked law school, producing supreme court advocates, judges and corporate counsels.",
    demandReasonKn: "ಬೆಂಗಳೂರಿನ ಎನ್‌ಎಲ್‌ಎಸ್‌ಐಯು (NLSIU) ಭಾರತದ ನಂಬರ್ ೧ ಕಾನೂನು ವಿಶ್ವವಿದ್ಯಾಲಯವಾಗಿದ್ದು, ನ್ಯಾಯಾಧೀಶರು ಮತ್ತು ವಕೀಲರಾಗಲು ಅತ್ಯುತ್ತಮ ಮಾರ್ಗ.",
    overview: "Constitutional law, criminal law (IPC/BNS), civil procedure, corporate law, human rights, moot court litigation, and judicial preparation approved by Bar Council of India (BCI).",
    overviewKn: "ಭಾರತೀಯ ಸಂವಿಧಾನ, ಕ್ರಿಮಿನಲ್ ಕಾನೂನು, ಸಿವಿಲ್ ಪ್ರೊಸೀಜರ್, ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು, ಮಾನವ ಹಕ್ಕುಗಳು ಮತ್ತು ನ್ಯಾಯಾಲಯ ಪ್ರಾಕ್ಟೀಸ್ ಕುರಿತ ಬಾರ್ ಕೌನ್ಸಿಲ್ ಮಾನ್ಯತೆ ಪಡೆದ ೫ ವರ್ಷಗಳ ಪದವಿ.",
    whatYouStudy: "Constitutional Law, Law of Torts, Criminal Law, Family Law, Jurisprudence, Property Law, Environmental Law, Corporate Law, Civil & Criminal Procedure, Moot Court Practice.",
    whatYouStudyKn: "ಸಂವಿಧಾನ ಕಾನೂನು, ಅಪರಾಧ ಕಾನೂನು, ಕೌಟುಂಬಿಕ ಕಾನೂನು, ಆಸ್ತಿ ಕಾನೂನು, ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು ಮತ್ತು ಮೂಟ್ ಕೋರ್ಟ್ ತರಬೇತಿ.",
    coreSubjects: "Constitutional Law, Criminal Law, Civil Procedure, Corporate Law, Evidence Act",
    coreSubjectsKn: "ಸಂವಿಧಾನ ಕಾನೂನು, ಕ್ರಿಮಿನಲ್ ಕಾನೂನು, ಸಾಕ್ಷ್ಯ ಕಾಯ್ದೆ, ಸಿವಿಲ್ ಪ್ರೊಸೀಜರ್",
    jobsAfter: [
      "Civil Judge / Judicial Magistrate (via Karnataka Judicial Service Examination)",
      "Advocate in High Court of Karnataka, District & Sessions Courts, Supreme Court of India",
      "Corporate Legal Counsel, Cyber Law Specialist, Public Prosecutor (PP)"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕ ನ್ಯಾಯಾಂಗ ಪರೀಕ್ಷೆ (Civil Judge Exam) ಮೂಲಕ ಸಿವಿಲ್ ನ್ಯಾಯಾಧೀಶರು",
      "ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ ಮತ್ತು ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳಲ್ಲಿ ವಕೀಲರು",
      "ಕಾರ್ಪೊರೇಟ್ ಕಂಪನಿಗಳಲ್ಲಿ ಲೀಗಲ್ ಅಡ್ವೈಸರ್, ಸರ್ಕಾರಿ ಅಭಿಯೋಜಕರು (Public Prosecutor)"
    ],
    startingSalary: "₹4.5 - 9.0 LPA / ₹15.0 - 35.0 LPA (at top tier corporate law firms)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೯.೦ ಲಕ್ಷ / ಕಾರ್ಪೊರೇಟ್ ಲೀಗಲ್ ಫರ್ಮ್‌ಗಳಲ್ಲಿ ₹೧೫.೦ - ೩೫.೦ ಲಕ್ಷ",
    higherStudies: "CLAT-PG for LL.M (Master of Laws) in Corporate Law, Constitutional Law, or Intellectual Property.",
    higherStudiesKn: "ಕ್ಲಾಟ್-ಪಿಜಿ ಮೂಲಕ ಎಲ್ಎಲ್ಎಂ (LL.M) ಸ್ನಾತಕೋತ್ತರ ಪದವಿ ಮತ್ತು ಪಿಹೆಚ್‌ಡಿ.",
    interestTags: ["law", "helping-people"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Lady justice statue scales of justice legal gavel and constitutional law books",
    smallFeeNote: createFeeNote("₹15,000 - ₹35,000/yr (Govt Law Colleges / KSLU)", "₹೧೫,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹85,000 - ₹2,50,000/yr (Private / NLSIU)", "₹೮೫,೦೦೦ - ₹೨,೫೦,೦೦೦/ವರ್ಷ", "Bar Council of India (BCI) recognized.", "ಬಾರ್ ಕೌನ್ಸಿಲ್ ಆಫ್ ಇಂಡಿಯಾ ಮಾನ್ಯತೆ ಪಡೆದ ಕಾಲೇಜುಗಳು.", "Bar Council of India (BCI) / KSLU", "https://kslu.karnataka.gov.in/"),
    entrancePortal: {
      name: "Consortium of NLUs (CLAT) & KSLU Portal",
      nameKn: "ಸಿಎಲ್‌ಎಟಿ (CLAT) ಮತ್ತು ಕೆಎಸ್‌ಎಲ್‌ಯು ಪೋರ್ಟಲ್",
      url: "https://consortiumofnlus.ac.in/",
      note: "National entrance test for NLUs and KSLU Hubballi portal for state colleges.",
      noteKn: "ರಾಷ್ಟ್ರೀಯ ಕಾನೂನು ಶಾಲೆಗಳ ಪ್ರವೇಶಕ್ಕೆ ಕ್ಲಾಟ್ ಪರೀಕ್ಷೆ."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with minimum 45% marks.", descKn: "ಕನಿಷ್ಠ ೪೫% ಅಂಕಗಳೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Appear for CLAT / Apply to Law Colleges", titleKn: "ಕ್ಲಾಟ್ ಪರೀಕ್ಷೆ / ಅರ್ಜಿ ಸಲ್ಲಿಕೆ", desc: "Appear for national CLAT or apply to KSLU affiliated law colleges in Karnataka.", descKn: "ಕ್ಲಾಟ್ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ ಅಥವಾ ಕೆಎಸ್‌ಎಲ್‌ಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "5 Years Integrated Study", titleKn: "೫ ವರ್ಷಗಳ ಕಾನೂನು ಶಿಕ್ಷಣ", desc: "Study BA subjects alongside legal statutes, moot court trials, and legal aid clinics.", descKn: "ಕಾನೂನು ಅಧ್ಯಯನ, ಮೂಟ್ ಕೋರ್ಟ್ ಸ್ಪರ್ಧೆಗಳು ಮತ್ತು ಲೀಗಲ್ ಏಡ್ ತರಬೇತಿ." },
      { step: 4, title: "Court Internship & Bar Enrollment", titleKn: "ನ್ಯಾಯಾಲಯ ಇಂಟರ್ನ್‌ಶಿಪ್ & ಬಾರ್ ನೋಂದಣಿ", desc: "Intern under Senior Advocates; enroll with Karnataka State Bar Council (KSBC).", descKn: "ಹಿರಿಯ ವಕೀಲರ ಬಳಿ ಇಂಟರ್ನ್‌ಶಿಪ್ ಮುಗಿಸಿ ಬಾರ್ ಕೌನ್ಸಿಲ್‌ನಲ್ಲಿ ವಕೀಲರಾಗಿ ನೋಂದಾಯಿಸಿ." },
      { step: 5, title: "AIBE Exam & Advocate / Judge Practice", titleKn: "ಎಐಬಿಇ ಪರೀಕ್ಷೆ & ವಕೀಲ ವೃತ್ತಿ / ಜಡ್ಜ್", desc: "Clear All India Bar Examination (AIBE) for permanent license to practice; attempt Civil Judge exams.", descKn: "ಎಐಬಿಇ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ ಕೋರ್ಟ್‌ಗಳಲ್ಲಿ ವಕಾಲತ್ತು ನಡೆಸಿ ಅಥವಾ ಜಡ್ಜ್ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." }
    ],
    alternativeRoutes: [
      "Can join Corporate Law firms or in-house legal departments of tech companies.",
      "Eligible for Judge Advocate General (JAG Department in Indian Army/Navy)."
    ],
    alternativeRoutesKn: [
      "ಕಾರ್ಪೊರೇಟ್ ಲೀಗಲ್ ಸಂಸ್ಥೆಗಳು ಅಥವಾ ಎಂಎನ್‌ಸಿ ಕಂಪನಿಗಳ ಲೀಗಲ್ ಹೆಡ್ ಆಗಬಹುದು.",
      "ಸೇನೆಯಲ್ಲಿ ಜಡ್ಜ್ ಅಡ್ವೊಕೇಟ್ ಜನರಲ್ (JAG) ನೇರ ಆಫೀಸರ್ ಹುದ್ದೆಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "bfa-fine-arts",
    name: "Bachelor of Fine Arts (BFA - Painting, Sculpture, Applied Art)",
    nameKn: "ಬಿಎಫ್‌ಎ (ಲಲಿತಕಲಾ ಪದವಿ - BFA)",
    level: "after_12th",
    category: "entrepreneurship",
    pathGroup: "entrepreneurship",
    pathGroupKn: "ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಇತರ",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU in any stream with creative drawing aptitude.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಚಿತ್ರಕಲಾ ಸಾಮರ್ಥ್ಯ.",
    entranceExam: "Creative Drawing Aptitude Test & Portfolio Evaluation",
    entranceExamKn: "ಚಿತ್ರಕಲಾ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಪೋರ್ಟ್‌ಫೋಲಿಯೋ ಮೌಲ್ಯಮಾಪನ",
    entranceExams: "Creative Drawing Aptitude Test & Portfolio Evaluation",
    entranceExamsKn: "ಚಿತ್ರಕಲಾ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಪೋರ್ಟ್‌ಫೋಲಿಯೋ ಮೌಲ್ಯಮಾಪನ",
    demandTag: "none",
    demandReason: "Karnataka Chitrakala Parishath and state art academies nurture high-value careers in commercial advertising, UI design, and contemporary art galleries.",
    demandReasonKn: "ಚಿತ್ರಕಲಾ ಪರಿಷತ್ತು ಮತ್ತು ಕಲಾ ಅಕಾಡೆಮಿಗಳು ಕಮರ್ಷಿಯಲ್ ಆರ್ಟ್, ಜಾಹೀರಾತು ಮತ್ತು ಅನಿಮೇಷನ್ ಸ್ಟುಡಿಯೋಗಳಿಗೆ ಅತ್ಯುತ್ತಮ ವೇದಿಕೆ ಒದಗಿಸುತ್ತವೆ.",
    overview: "Studio training in painting, sculpture, applied art, graphic design, calligraphy, digital concept art, and art history.",
    overviewKn: "ಚಿತ್ರಕಲೆ, ಶಿಲ್ಪಕಲೆ, ಕಮರ್ಷಿಯಲ್ ಅಪ್ಲೈಡ್ ಆರ್ಟ್, ಗ್ರಾಫಿಕ್ ಡಿಸೈನ್, ಕಾಲಿಗ್ರಫಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಕಾನ್ಸೆಪ್ಟ್ ಆರ್ಟ್ ಕುರಿತ ೪ ವರ್ಷಗಳ ಪ್ರತಿಷ್ಠಿತ ಲಲಿತಕಲಾ ಪದವಿ.",
    whatYouStudy: "Drawing & Anatomy, History of Indian & Western Art, Composition & Painting, Sculpture & Modeling, Applied Art (Branding, Advertising), Digital Illustration.",
    whatYouStudyKn: "ಡ್ರಾಯಿಂಗ್, ಕಲಾ ಇತಿಹಾಸ, ಆಯಿಲ್/ವಾಟರ್ ಕಲರ್ ಪೇಂಟಿಂಗ್, ಶಿಲ್ಪಕಲೆ, ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಇಲಸ್ಟ್ರೇಷನ್.",
    coreSubjects: "Painting, Sculpture, Applied Art, Graphic Illustration, Art History",
    coreSubjectsKn: "ಚಿತ್ರಕಲೆ, ಶಿಲ್ಪಕಲೆ, ಅಪ್ಲೈಡ್ ಆರ್ಟ್, ಗ್ರಾಫಿಕ್ ಇಲಸ್ಟ್ರೇಷನ್",
    jobsAfter: [
      "Art Director / Creative Director in Advertising Agencies (Ogilvy, Dentsu)",
      "Concept Artist, Character Designer in Gaming & Animation Studios",
      "Professional Fine Artist / Gallery Exhibitor, Sculptor, Art Conservator"
    ],
    jobsAfterKn: [
      "ಜಾಹೀರಾತು ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಆರ್ಟ್ ಡೈರೆಕ್ಟರ್ / ಕ್ರಿಯೇಟಿವ್ ಡೈರೆಕ್ಟರ್",
      "ಗೇಮಿಂಗ್ ಮತ್ತು ಅನಿಮೇಷನ್ ಕಂಪನಿಗಳಲ್ಲಿ ಕಾನ್ಸೆಪ್ಟ್ ಆರ್ಟಿಸ್ಟ್, ಕ್ಯಾರೆಕ್ಟರ್ ಡಿಸೈನರ್",
      "ವೃತ್ತಿಪರ ಚಿತ್ರಕಲಾವಿದರು, ಶಿಲ್ಪಕಲಾ ತಜ್ಞರು, ಕಲಾ ಗ್ಯಾಲರಿ ಮಾಲೀಕರು"
    ],
    startingSalary: "₹3.5 - 7.5 LPA / High valuation for original canvas artwork",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೭.೫ ಲಕ್ಷ / ಕಲಾಕೃತಿಗಳಿಗೆ ಅತ್ಯುತ್ತಮ ಮೌಲ್ಯ",
    higherStudies: "MFA (Master of Fine Arts) in Painting, Printmaking, or Sculpture.",
    higherStudiesKn: "ಎಂಎಫ್‌ಎ (MFA) ಲಲಿತಕಲಾ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["drawing-design", "business"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Fine art canvas painting oil color palette brushes and easel",
    smallFeeNote: createFeeNote("₹12,000 - ₹28,000/yr (Govt / Parishath Colleges)", "₹೧೨,೦೦೦ - ₹೨೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹45,000 - ₹95,000/yr (Private)", "₹೪೫,೦೦೦ - ₹೯೫,೦೦೦/ವರ್ಷ", "Offered at College of Fine Arts, Karnataka Chitrakala Parishath, Bengaluru.", "ಕರ್ನಾಟಕ ಚಿತ್ರಕಲಾ ಪರಿಷತ್ತು, ಬೆಂಗಳೂರು ಮತ್ತು ಮೈಸೂರು ವಿವಿಗಳಲ್ಲಿ ಲಭ್ಯ.", "Karnataka Chitrakala Parishath", "https://karnatakachitrakalaparishath.com/"),
    entrancePortal: {
      name: "Karnataka Chitrakala Parishath & UUCMS",
      nameKn: "ಕರ್ನಾಟಕ ಚಿತ್ರಕಲಾ ಪರಿಷತ್ತು ಮತ್ತು ಯುಯುಸಿಎಂಎಸ್",
      url: "https://karnatakachitrakalaparishath.com/",
      note: "Admission includes drawing practical assessment and portfolio interview.",
      noteKn: "ಪ್ರಾಯೋಗಿಕ ಚಿತ್ರಕಲಾ ಪರೀಕ್ಷೆಯ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with creative portfolio.", descKn: "ಚಿತ್ರಕಲಾ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Aptitude Drawing Test", titleKn: "ಚಿತ್ರಕಲಾ ಪರೀಕ್ಷೆ", desc: "Appear for studio drawing and visualization test at art college.", descKn: "ಕಾಲೇಜಿನಲ್ಲಿ ನಡೆಯುವ ಡ್ರಾಯಿಂಗ್ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "4 Years Studio Immersion", titleKn: "೪ ವರ್ಷಗಳ ಕಲಾ ಅಧ್ಯಯನ", desc: "Master oil painting, sculpture casting, and digital Adobe Illustrator/Photoshop.", descKn: "ತೈಲವರ್ಣ ಚಿತ್ರಕಲೆ, ಶಿಲ್ಪಕಲೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಗ್ರಾಫಿಕ್ಸ್ ತರಬೇತಿ." },
      { step: 4, title: "Annual Art Exhibitions", titleKn: "ವಾರ್ಷಿಕ ಕಲಾ ಪ್ರದರ್ಶನ", desc: "Display artworks at Chitra Santhe and leading national art galleries.", descKn: "ಚಿತ್ರಸಂತೆ ಮತ್ತು ಕಲಾ ಗ್ಯಾಲರಿಗಳಲ್ಲಿ ಕಲಾಕೃತಿಗಳ ಪ್ರದರ್ಶನ." },
      { step: 5, title: "Creative Director / Artist", titleKn: "ಕ್ರಿಯೇಟಿವ್ ಡೈರೆಕ್ಟರ್ / ಕಲಾವಿದ", desc: "Work in advertising, gaming animation or practice as professional studio artist.", descKn: "ಜಾಹೀರಾತು ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಆರ್ಟ್ ಡೈರೆಕ್ಟರ್ ಅಥವಾ ಸ್ವತಂತ್ರ ಕಲಾವಿದರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to UI/UX Product Design, Animation, or Visual Effects (VFX).",
      "Eligible for Art Master / Drawing Teacher in state schools."
    ],
    alternativeRoutesKn: [
      "ಯುಐ/ಯುಎಕ್ಸ್ (UI/UX) ಡಿಸೈನ್, ಅನಿಮೇಷನ್ ಅಥವಾ ವಿಎಫ್‌ಎಕ್ಸ್‌ಗೆ ಮುಂದುವರಿಕೆ.",
      "ಸರ್ಕಾರಿ ಶಾಲೆಗಳಲ್ಲಿ ಚಿತ್ರಕಲಾ ಶಿಕ್ಷಕರ (Drawing Master) ಹುದ್ದೆಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "bsw-social-work",
    name: "BSW (Bachelor of Social Work)",
    nameKn: "ಬಿಎಸ್‌ಡಬ್ಲ್ಯೂ (ಸಮಾಜ ಕಾರ್ಯ ಪದವಿ - BSW)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours under NEP)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು",
    eligibility: "Pass in 10+2 / PU Examination in Arts / Commerce / Science.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS Portal",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS Portal",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Corporate Social Responsibility (CSR) mandatory spends under Companies Act have created professional vacancies in social welfare programs.",
    demandReasonKn: "ಕಂಪನಿಗಳ ಸಿಎಸ್‌ಆರ್ (CSR) ಸಾಮಾಜಿಕ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳಲ್ಲಿ ಸಮಾಜ ಕಾರ್ಯಕರ್ತರಿಗೆ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗ.",
    overview: "Community development, medical and psychiatric social work, child rights, rural empowerment, correctional administration, and NGO leadership.",
    overviewKn: "ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ, ಸಮುದಾಯ ಸಬಲೀಕರಣ, ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಮೆಡಿಕಲ್ ಸೋಷಿಯಲ್ ವರ್ಕ್, ಮಕ್ಕಳ ಹಕ್ಕುಗಳು ಮತ್ತು ಎನ್‌ಜಿಒ ನಿರ್ವಹಣೆಯ ಪ್ರಾಯೋಗಿಕ ಪದವಿ.",
    whatYouStudy: "Social Work Philosophy, Social Problems in India, Community Organization, Social Case Work, Social Group Work, Rural & Tribal Camps, Field Work Practicum.",
    whatYouStudyKn: "ಸಮಾಜ ಕಾರ್ಯದ ತತ್ವಗಳು, ಭಾರತದ ಸಾಮಾಜಿಕ ಸಮಸ್ಯೆಗಳು, ಸಮುದಾಯ ಸಂಘಟನೆ, ಕೌನ್ಸಿಲಿಂಗ್ ಮತ್ತು ಹಳ್ಳಿಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಸಮಾಜ ಸೇವಾ ಕ್ಯಾಂಪ್‌ಗಳು.",
    coreSubjects: "Social Case Work, Community Organization, Social Welfare Administration, Field Work Practicum",
    coreSubjectsKn: "ಸಮಾಜ ಕಾರ್ಯ ವಿಧಾನಗಳು, ಸಮುದಾಯ ಸಂಘಟನೆ, ಫೀಲ್ಡ್ ವರ್ಕ್ ಪ್ರಾಕ್ಟಿಕಲ್",
    jobsAfter: [
      "CSR Project Officer in Infosys Foundation, Tata Trusts, Azim Premji Foundation",
      "Medical Social Worker in Government & Charitable Hospitals (Kidwai, NIMHANS)",
      "Child Protection Officer in Women & Child Development Department, NGO Director"
    ],
    jobsAfterKn: [
      "ಇನ್ಫೋಸಿಸ್ ಫೌಂಡೇಶನ್, ಅಜೀಮ್ ಪ್ರೇಮ್‌ಜಿ ಫೌಂಡೇಶನ್ ಮುಂತಾದ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಸಿಎಸ್‌ಆರ್ ಆಫೀಸರ್",
      "ನಿಮ್ಹಾನ್ಸ್ ಮತ್ತು ಕಿದ್ವಾಯಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಮೆಡಿಕಲ್ ಸೋಷಿಯಲ್ ವರ್ಕರ್",
      "ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ ಇಲಾಖೆಯಲ್ಲಿ ಚೈಲ್ಡ್ ಪ್ರೊಟೆಕ್ಷನ್ ಆಫೀಸರ್"
    ],
    startingSalary: "₹3.0 - 5.5 LPA / ₹6.0 - 12.0 LPA (UN / International NGOs)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೫.೫ ಲಕ್ಷ / ಅಂತರರಾಷ್ಟ್ರೀಯ ಎನ್‌ಜಿಒಗಳಲ್ಲಿ ₹೬.೦ - ೧೨.೦ ಲಕ್ಷ",
    higherStudies: "MSW (Master of Social Work) in HR / Medical Psychiatric / Community Development.",
    higherStudiesKn: "ಎಂಎಸ್‌ಡಬ್ಲ್ಯೂ (MSW) ಸ್ನಾತಕೋತ್ತರ ಪದವಿ (ಹೆಚ್‌ಆರ್ ಅಥವಾ ಮೆಡಿಕಲ್ ಸೋಷಿಯಲ್ ವರ್ಕ್).",
    interestTags: ["helping-people", "teaching"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Community social worker empowering rural village families and children",
    smallFeeNote: createFeeNote("₹4,000 - ₹9,000/yr (Govt Colleges)", "₹೪,೦೦೦ - ₹೯,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹25,000 - ₹55,000/yr (Private Autonomous)", "₹೨೫,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ", "Offered across all major university colleges in Karnataka.", "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪ್ರಮುಖ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ.", "Karnataka State Higher Education Council (UUCMS)", "https://uucms.karnataka.gov.in/"),
    entrancePortal: {
      name: "Karnataka UUCMS Admission Portal",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized degree admission portal.",
      noteKn: "ಪದವಿ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with desire to serve society.", descKn: "ಸಮಾಜ ಸೇವೆಯ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Enroll in BSW Program", titleKn: "ಬಿಎಸ್‌ಡಬ್ಲ್ಯೂ ಪ್ರವೇಶ", desc: "Apply via UUCMS for college seat.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "Field Work & Community Visits", titleKn: "ಫೀಲ್ಡ್ ವರ್ಕ್ & ಕ್ಯಾಂಪ್‌ಗಳು", desc: "Weekly fieldwork in slums, rural villages, and correctional institutions.", descKn: "ವಾರದಲ್ಲಿ ೨ ದಿನ ಹಳ್ಳಿಗಳು ಮತ್ತು ಕೊಳಚೆ ಪ್ರದೇಶಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಸಮಾಜ ಸೇವೆ." },
      { step: 4, title: "NGO & Hospital Internship", titleKn: "ಎನ್‌ಜಿಒ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Full-time project internship in child welfare, mental health or rural water.", descKn: "ಮಕ್ಕಳ ಕಲ್ಯಾಣ ಅಥವಾ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "CSR Officer / Social Leader", titleKn: "ಸಿಎಸ್‌ಆರ್ ಆಫೀಸರ್ / ನಾಯಕ", desc: "Join corporate CSR foundations, government welfare departments, or lead UN projects.", descKn: "ಕಾರ್ಪೊರೇಟ್ ಸಿಎಸ್‌ಆರ್ ಫೌಂಡೇಶನ್ ಅಥವಾ ಸರ್ಕಾರಿ ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆಯಲ್ಲಿ ಅಧಿಕಾರಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition directly to Corporate Human Resource Management (HR) via MSW.",
      "Eligible for Karnataka Social Welfare Department Gazetted Officer posts."
    ],
    alternativeRoutesKn: [
      "ಎಂಎಸ್‌ಡಬ್ಲ್ಯೂ ನಂತರ ಕಾರ್ಪೊರೇಟ್ ಹೆಚ್‌ಆರ್ (HR) ಮ್ಯಾನೇಜರ್ ಆಗಬಹುದು.",
      "ಕರ್ನಾಟಕ ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ ಗೆಜೆಟೆಡ್ ಅಧಿಕಾರಿ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "bed-integrated-itep",
    name: "4-Year Integrated B.A.-B.Ed / ITEP (Teacher Education under NCTE)",
    nameKn: "೪ ವರ್ಷಗಳ ಇಂಟಿಗ್ರೇಟೆಡ್ ಬಿ.ಎ-ಬಿ.ಎಡ್ / ಐಟಿಇಪಿ (ಶಿಕ್ಷಕರ ಶಿಕ್ಷಣ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "4 Years (Saves 1 Full Year compared to conventional BA + B.Ed)",
    durationKn: "೪ ವರ್ಷಗಳು (ಸಾಂಪ್ರದಾಯಿಕ ಬಿಎ+ಬಿಎಡ್‌ಗಿಂತ ೧ ವರ್ಷ ಉಳಿತಾಯ)",
    eligibility: "Pass in 10+2 / PU Examination in Arts / Commerce / Science with minimum 50% marks (45% for SC/ST). NCET examination mandatory under National Testing Agency.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳು (೪೫% ಮೀಸಲಾತಿಗೆ) ಹಾಗೂ ಎನ್‌ಟಿಎ ನಡೆಸುವ ಎನ್‌ಸಿಇಟಿ (NCET) ಅರ್ಹತೆ.",
    entranceExam: "NCET (National Common Entrance Test conducted by NTA / NCTE)",
    entranceExamKn: "ಎನ್‌ಟಿಎ ನಡೆಸುವ ರಾಷ್ಟ್ರೀಯ ಶಿಕ್ಷಕರ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ (NCET)",
    entranceExams: "NCET (National Common Entrance Test conducted by NTA / NCTE)",
    entranceExamsKn: "ಎನ್‌ಟಿಎ ನಡೆಸುವ ರಾಷ್ಟ್ರೀಯ ಶಿಕ್ಷಕರ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ (NCET)",
    demandTag: "popular",
    demandReason: "National Education Policy (NEP) mandates 4-Year ITEP as the minimum qualification for school teachers across India from 2030 onwards.",
    demandReasonKn: "ರಾಷ್ಟ್ರೀಯ ಶಿಕ್ಷಣ ನೀತಿಯಡಿ (NEP) ೨೦೩೦ರಿಂದ ಶಾಲೆಗಳಲ್ಲಿ ಶಿಕ್ಷಕರಾಗಲು ೪ ವರ್ಷಗಳ ಐಟಿಇಪಿ ಪದವಿ ಕಡ್ಡಾಯವಾಗಿದೆ.",
    overview: "Integrated Teacher Education Programme (ITEP) accredited by National Council for Teacher Education (NCTE) combining liberal arts degree with advanced pedagogy.",
    overviewKn: "ರಾಷ್ಟ್ರೀಯ ಶಿಕ್ಷಕರ ಶಿಕ್ಷಣ ಮಂಡಳಿ (NCTE) ಮಾನ್ಯತೆ ಪಡೆದ ೪ ವರ್ಷಗಳ ಸಂಯೋಜಿತ ಶಿಕ್ಷಕರ ಪದವಿ; ಪದವಿ ಮತ್ತು ಬಿ.ಎಡ್ ಎರಡನ್ನೂ ಒಂದೇ ಕೋರ್ಸ್‌ನಲ್ಲಿ ನೀಡುತ್ತದೆ.",
    whatYouStudy: "Disciplinary Major in History/Polity/Economics, Child Psychology & Learning, Pedagogy of Social Sciences, Classroom Technology, Assessment & Evaluation, School Internship.",
    whatYouStudyKn: "ಕಲಾ ವಿಷಯಗಳು (ಇತಿಹಾಸ/ಸಂವಿಧಾನ), ಮಕ್ಕಳ ಮನೋವಿಜ್ಞಾನ, ಬೋಧನಾ ಕಲೆ, ಶಾಲೆಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಬೋಧನಾ ತರಬೇತಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಶಿಕ್ಷಣ.",
    coreSubjects: "Disciplinary Arts Major, Child Pedagogy, Educational Technology, School Internship",
    coreSubjectsKn: "ಕಲಾ ವಿಷಯಗಳು, ಮಕ್ಕಳ ಬೋಧನಾ ಶಾಸ್ತ್ರ, ಶೈಕ್ಷಣಿಕ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "Trained Graduate Teacher (TGT) in Kendriya Vidyalaya (KVS), Navodaya (NVS), Sainik Schools",
      "Government High School Teacher in Karnataka (via Karnataka TET & GPSTR examinations)",
      "Senior Social Science Educator in Private CBSE / ICSE International Schools"
    ],
    jobsAfterKn: [
      "ಕೇಂದ್ರೀಯ ವಿದ್ಯಾಲಯ (KVS) ಮತ್ತು ನವೋದಯಗಳಲ್ಲಿ (NVS) ಟಿಜಿಟಿ ಶಿಕ್ಷಕರು",
      "ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲಾ ಶಿಕ್ಷಕರು (K-TET ಮತ್ತು ಶಿಕ್ಷಕರ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆ ಮೂಲಕ)",
      "ಸಿಬಿಎಸ್‌ಇ ಮತ್ತು ಅಂತಾರಾಷ್ಟ್ರೀಯ ಶಾಲೆಗಳಲ್ಲಿ ಹಿರಿಯ ಶಿಕ್ಷಕರು"
    ],
    startingSalary: "₹3.8 - 7.5 LPA / State & Central Government Teacher Pay Scales",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೮ - ೭.೫ ಲಕ್ಷ / ಸರ್ಕಾರಿ ಶಿಕ್ಷಕರ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "M.A. in specialized subject or M.Ed (Master of Education) / Ph.D in Educational Studies.",
    higherStudiesKn: "ಎಂ.ಎ. ಅಥವಾ ಎಂ.ಎಡ್ (M.Ed) ಶಿಕ್ಷಣ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["teaching", "helping-people"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "High school classroom teacher explaining history lesson to students on blackboard",
    smallFeeNote: createFeeNote("₹12,000 - ₹25,000/yr (Govt Universities)", "₹೧೨,೦೦೦ - ₹೨೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹40,000 - ₹85,000/yr (Aided/Private)", "₹೪೦,೦೦೦ - ₹೮೫,೦೦೦/ವರ್ಷ", "Offered at Regional Institute of Education (RIE Mysuru), Central University of Karnataka, Bangalore University.", "ಆರ್‌ಐಇ (RIE) ಮೈಸೂರು, ಕರ್ನಾಟಕ ಕೇಂದ್ರೀಯ ವಿವಿ ಮತ್ತು ಬೆಂಗಳೂರು ವಿವಿಗಳಲ್ಲಿ ಲಭ್ಯ.", "National Council for Teacher Education (NCTE) / NTA", "https://ncte.gov.in/"),
    entrancePortal: {
      name: "NTA NCET Portal & RIE Mysuru",
      nameKn: "ಎನ್‌ಟಿಎ ಎನ್‌ಸಿಇಟಿ ಮತ್ತು ಆರ್‌ಐಇ ಮೈಸೂರು",
      url: "https://ncet.nta.ac.in/",
      note: "Official national entrance test for 4-year integrated teacher education.",
      noteKn: "೪ ವರ್ಷಗಳ ಇಂಟಿಗ್ರೇಟೆಡ್ ಶಿಕ್ಷಕರ ಪದವಿಯ ರಾಷ್ಟ್ರೀಯ ಪ್ರವೇಶ ಪರೀಕ್ಷಾ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with minimum 50% marks.", descKn: "ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Appear for NTA NCET Exam", titleKn: "ಎನ್‌ಸಿಇಟಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ", desc: "Write national computer-based test conducted across Karnataka centres.", descKn: "ಎನ್‌ಟಿಎ ನಡೆಸುವ ರಾಷ್ಟ್ರೀಯ ಎನ್‌ಸಿಇಟಿ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "Allotment in RIE Mysuru / Universities", titleKn: "ಸೀಟು ಆಯ್ಕೆ", desc: "Secure seat in prestigious Regional Institute of Education (RIE Mysuru) or State University.", descKn: "ಪ್ರತಿಷ್ಠಿತ ಆರ್‌ಐಇ ಮೈಸೂರು ಅಥವಾ ರಾಜ್ಯ ವಿವಿಗಳಲ್ಲಿ ಸೀಟು ಆಯ್ಕೆ." },
      { step: 4, title: "4 Years Integrated Degree", titleKn: "೪ ವರ್ಷಗಳ ಸಂಯೋಜಿತ ಪದವಿ", desc: "Simultaneous mastery of degree subjects and full semester school teaching internship.", descKn: "ಕಲಾ ಪದವಿ ಮತ್ತು ಶಾಲೆಗಳಲ್ಲಿ ಬೋಧನಾ ತರಬೇತಿ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 5, title: "CTET / K-TET & Teacher Appointment", titleKn: "ಶಿಕ್ಷಕರ ಅರ್ಹತಾ ಪರೀಕ್ಷೆ & ನೇಮಕಾತಿ", desc: "Clear Central TET or Karnataka TET for immediate appointment as Government High School Teacher.", descKn: "ಟಿಇಟಿ ಪಾಸು ಮಾಡಿ ಸರ್ಕಾರಿ ಅಥವಾ ಕೇಂದ್ರೀಯ ವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಕಾಯಂ ಶಿಕ್ಷಕರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Educational Content Development in EdTech companies.",
      "Eligible for Block Education Officer (BEO) competitive examinations via KPSC."
    ],
    alternativeRoutesKn: [
      "ಎಡ್‌ಟೆಕ್ ಕಂಪನಿಗಳಲ್ಲಿ ಶೈಕ್ಷಣಿಕ ಕಂಟೆಂಟ್ ಡೆವಲಪರ್ ಆಗಬಹುದು.",
      "ಕೆಪಿಎಸ್‌ಸಿ ಮೂಲಕ ಕ್ಷೇತ್ರ ಶಿಕ್ಷಣಾಧಿಕಾರಿ (BEO) ಗೆಜೆಟೆಡ್ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "civil-services-foundation",
    name: "Civil Services & Public Administration Preparation (KAS / UPSC)",
    nameKn: "ನಾಗರಿಕ ಸೇವೆಗಳು & ಸಾರ್ವಜನಿಕ ಆಡಳಿತ ತಯಾರಿ (KAS / UPSC)",
    level: "after_12th",
    category: "govt_defence",
    pathGroup: "govt_defence",
    pathGroupKn: "ಸರ್ಕಾರಿ ಮತ್ತು ರಕ್ಷಣಾ",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (During Graduation)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ಪದವಿಯ ಅವಧಿಯಲ್ಲಿ)",
    eligibility: "Any degree pass (12th pass can begin foundational preparation). Minimum age 21 at time of preliminary exam.",
    eligibilityKn: "ಯಾವುದೇ ಪದವಿ ಉತ್ತೀರ್ಣತೆ (ಪಿಯುಸಿ ನಂತರವೇ ತಯಾರಿ ಆರಂಭಿಸಬಹುದು).",
    entranceExam: "KPSC Gazetted Probationers Exam (KAS) / UPSC Civil Services Examination (CSE)",
    entranceExamKn: "ಕೆಪಿಎಸ್‌ಸಿ ಗೆಜೆಟೆಡ್ ಪ್ರೊಬೇಷನರ್ಸ್ ಪರೀಕ್ಷೆ (ಕೆಎಎಸ್) / ಯುಪಿಎಸ್‌ಸಿ ಸಿವಿಲ್ ಸರ್ವೀಸಸ್ (ಐಎಎಸ್)",
    entranceExams: "KPSC Gazetted Probationers Exam (KAS) / UPSC Civil Services Examination (CSE)",
    entranceExamsKn: "ಕೆಪಿಎಸ್‌ಸಿ ಗೆಜೆಟೆಡ್ ಪ್ರೊಬೇಷನರ್ಸ್ ಪರೀಕ್ಷೆ (ಕೆಎಎಸ್) / ಯುಪಿಎಸ್‌ಸಿ ಸಿವಿಲ್ ಸರ್ವೀಸಸ್ (ಐಎಎಸ್)",
    demandTag: "popular",
    demandReason: "The pinnacle of administrative authority and public service leadership in Karnataka (Assistant Commissioner, Tahsildar, DySP).",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಅತ್ಯುನ್ನತ ಆಡಳಿತಾತ್ಮಕ ಗೌರವ ಮತ್ತು ಅಧಿಕಾರ; ಅಸಿಸ್ಟೆಂಟ್ ಕಮಿಷನರ್, ತಹಶೀಲ್ದಾರ್, ಡಿವೈಎಸ್ಪಿ ಹುದ್ದೆಗಳು.",
    overview: "Structured pathway for students to utilize their graduation years for mastering General Studies, Indian Polity, Karnataka History, Economics, and current affairs.",
    overviewKn: "ಪದವಿ ವ್ಯಾಸಂಗದ ಜೊತೆಯಲ್ಲೇ ಭಾರತೀಯ ಸಂವಿಧಾನ, ಆಡಳಿತ, ಇತಿಹಾಸ, ಆರ್ಥಿಕ ನೀತಿಗಳು ಮತ್ತು ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳ ಸಮಗ್ರ ಸಿದ್ಧತಾ ಮಾರ್ಗ.",
    whatYouStudy: "Indian Polity & Governance, Modern Indian History, Karnataka Administration & Land Reforms, Economic Survey, Geography, Ethics & Integrity, Essay Writing.",
    whatYouStudyKn: "ಭಾರತೀಯ ಸಂವಿಧಾನ, ಕರ್ನಾಟಕದ ಆಡಳಿತ ಮತ್ತು ಭೂಸುಧಾರಣೆಗಳು, ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ನೀತಿಶಾಸ್ತ್ರ ಮತ್ತು ಪ್ರಬಂಧ ರಚನೆ.",
    coreSubjects: "Indian Constitution, Indian History & Culture, Geography, Economy, Ethics & Aptitude",
    coreSubjectsKn: "ಸಂವಿಧಾನ, ಇತಿಹಾಸ, ಭೂಗೋಳ, ಆರ್ಥಿಕತೆ, ನೀತಿಶಾಸ್ತ್ರ",
    jobsAfter: [
      "Assistant Commissioner (KAS Junior Scale), Commercial Tax Officer (CTO), Tahsildar (Grade-II)",
      "Deputy Superintendent of Police (DySP in Karnataka Police via KPSC)",
      "IAS (Indian Administrative Service), IPS, IFS Officers (via UPSC)"
    ],
    jobsAfterKn: [
      "ಕೆಎಎಸ್ ಅಸಿಸ್ಟೆಂಟ್ ಕಮಿಷನರ್, ವಾಣಿಜ್ಯ ತೆರಿಗೆ ಅಧಿಕಾರಿ (CTO), ತಹಶೀಲ್ದಾರ್",
      "ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಡಿವೈಎಸ್ಪಿ (DySP via KPSC)",
      "ಯುಪಿಎಸ್‌ಸಿ ಮೂಲಕ ಐಎಎಸ್ (IAS), ಐಪಿಎಸ್ (IPS) ಅಧಿಕಾರಿ"
    ],
    startingSalary: "₹52,650 - ₹97,100/mo (KAS State Pay Scale) / Level-10 Central Pay Scale for IAS",
    startingSalaryKn: "ತಿಂಗಳಿಗೆ ₹೫೨,೬೫೦ - ೯೭,೧೦೦ + ಸರ್ಕಾರಿ ಸೌಲಭ್ಯಗಳು",
    higherStudies: "In-service Master of Public Administration (MPA) at LBSNAA Mussoorie or Administrative Training Institute (ATI Mysuru).",
    higherStudiesKn: "ಮೈಸೂರಿನ ಎಟಿಐ (ATI) ಮತ್ತು ಮಸ್ಸೂರಿಯ ಲಾಲ್ ಬಹದ್ದೂರ್ ಶಾಸ್ತ್ರಿ ಅಕಾಡೆಮಿಯಲ್ಲಿ ಉನ್ನತ ಆಡಳಿತ ತರಬೇತಿ.",
    interestTags: ["law", "helping-people"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Karnataka Vidhana Soudha government secretariat legislative administrative building",
    smallFeeNote: createFeeNote("Free / Nominal Examination Fees", "ನಾಮಮಾತ್ರ ಪರೀಕ್ಷಾ ಶುಲ್ಕ", "Optional coaching: ₹35,000 - ₹90,000", "ಸ್ವಯಂ ಅಧ್ಯಯನ ಅಥವಾ ಕೋಚಿಂಗ್", "Social Welfare Department & Backward Classes Department provide free residential civil services coaching stipends in Karnataka.", "ಕರ್ನಾಟಕ ಸಮಾಜ ಕಲ್ಯಾಣ ಮತ್ತು ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಇಲಾಖೆಗಳು ಅರ್ಹರಿಗೆ ಉಚಿತ ವಸತಿ ಸಹಿತ ಐಎಎಸ್/ಕೆಎಎಸ್ ಕೋಚಿಂಗ್ ನೀಡುತ್ತವೆ.", "Karnataka Public Service Commission (KPSC)", "https://kpsc.kar.nic.in/"),
    entrancePortal: {
      name: "Karnataka Public Service Commission (KPSC) & UPSC",
      nameKn: "ಕರ್ನಾಟಕ ಲೋಕಸೇವಾ ಆಯೋಗ ಮತ್ತು ಯುಪಿಎಸ್‌ಸಿ",
      url: "https://kpsc.kar.nic.in/",
      note: "Official recruitment portals for state and national civil services.",
      noteKn: "ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ನಾಗರಿಕ ಸೇವೆಗಳ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "Choose Graduation with Syllabus Overlap", titleKn: "ಪೂರಕ ಪದವಿ ಆಯ್ಕೆ", desc: "Enroll in B.A. (History, Polity, Economics) or Law for natural syllabus coverage.", descKn: "ಪರೀಕ್ಷಾ ಪಠ್ಯಕ್ರಮಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುವ ಬಿ.ಎ. ಅಥವಾ ಕಾನೂನು ಪದವಿ ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 2, title: "Years 1 to 3: NCERT & Newspaper Rigor", titleKn: "೧-೩ನೇ ವರ್ಷ: ಅಡಿಪಾಯ ಅಧ್ಯಯನ", desc: "Master basic NCERT textbooks, Karnataka State Board books, and daily newspapers.", descKn: "ಎನ್‌ಸಿಇಆರ್‌ಟಿ ಪುಸ್ತಕಗಳು, ಕರ್ನಾಟಕ ಇತಿಹಾಸ ಮತ್ತು ದಿನಪತ್ರಿಕೆಗಳ ಆಳವಾದ ಓದು." },
      { step: 3, title: "Graduate & Reach 21 Years", titleKn: "ಪದವಿ ಪೂರ್ಣ & ೨೧ ವರ್ಷ", desc: "Attain minimum degree graduation and age requirement of 21 years.", descKn: "ಪದವಿ ಪೂರ್ಣಗೊಳಿಸಿ ಕನಿಷ್ಠ ೨೧ ವರ್ಷ ವಯೋಮಿತಿ ತಲುಪಿ." },
      { step: 4, title: "Clear Preliminary & Main Examinations", titleKn: "ಪ್ರಿಲಿಮ್ಸ್ & ಮೇನ್ಸ್ ಪರೀಕ್ಷೆಗಳು", desc: "Pass General Studies objective prelims and descriptive written mains examination.", descKn: "ಪ್ರಿಲಿಮ್ಸ್ ಮತ್ತು ಲಿಖಿತ ಮೇನ್ಸ್ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 5, title: "Personality Interview & Gazetted Posting", titleKn: "ಸಂದರ್ಶನ & ಗೆಜೆಟೆಡ್ ನೇಮಕಾತಿ", desc: "Clear personality board interview to be appointed as Assistant Commissioner / Tahsildar / DySP.", descKn: "ಸಂದರ್ಶನ ಪಾಸು ಮಾಡಿ ಅಸಿಸ್ಟೆಂಟ್ ಕಮಿಷನರ್ ಅಥವಾ ತಹಶೀಲ್ದಾರ್ ಆಗಿ ಸರ್ಕಾರಿ ಸೇವೆಗೆ ಸೇರಿ." }
    ],
    alternativeRoutes: [
      "Can appear for FDA (First Division Assistant), SDA, and PDO (Panchayat Development Officer) exams.",
      "Eligible for Karnataka Police Sub-Inspector (PSI) direct recruitment."
    ],
    alternativeRoutesKn: [
      "ಎಫ್‌ಡಿಎ, ಎಸ್‌ಡಿಎ ಮತ್ತು ಪಿಡಿಒ ಪರೀಕ್ಷೆಗಳಿಗೂ ಇದೇ ತಯಾರಿ ಅನ್ವಯಿಸುತ್ತದೆ.",
      "ಪೊಲೀಸ್ ಸಬ್-ಇನ್ಸ್‌ಪೆಕ್ಟರ್ (PSI) ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ನೇರ ಸಿದ್ಧತೆ."
    ]
  },
  {
    id: "ba-languages-linguistics",
    name: "B.A. in Languages & Translation Studies (Kannada / English / Foreign)",
    nameKn: "ಬಿ.ಎ ಭಾಷೆಗಳು & ಭಾಷಾಂತರ ಅಧ್ಯಯನ (ಕನ್ನಡ / ಇಂಗ್ಲಿಷ್ / ವಿದೇಶಿ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು",
    eligibility: "Pass in 10+2 / PU in Arts / Commerce / Science with passion for languages.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಭಾಷಾ ಆಸಕ್ತಿ.",
    entranceExam: "Direct Merit Admission via UUCMS / Central University CUET",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS / Central University CUET",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "High demand for certified translators in Legislative Assembly, Courts, AI language localization (Google/Microsoft Indic projects), and MNCs.",
    demandReasonKn: "ವಿಧಾನಸೌಧ, ನ್ಯಾಯಾಲಯಗಳು, ಗೂಗಲ್/ಮೈಕ್ರೋಸಾಫ್ಟ್ ಕನ್ನಡ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (Indic AI) ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು ಮತ್ತು ವಿದೇಶಿ ಭಾಷಾ ತಜ್ಞರಿಗೆ ಹೆಚ್ಚಿನ ಅವಕಾಶ.",
    overview: "Classical and modern linguistics, translation techniques between English and Kannada/Hindi/Foreign languages (French, German, Japanese), and computational linguistics.",
    overviewKn: "ಭಾಷಾಶಾಸ್ತ್ರ, ಕನ್ನಡ-ಇಂಗ್ಲಿಷ್ ಭಾಷಾಂತರ ತಂತ್ರಜ್ಞಾನ, ವಿದೇಶಿ ಭಾಷೆಗಳು (ಜಪಾನೀಸ್, ಜರ್ಮನ್, ಫ್ರೆಂಚ್) ಮತ್ತು ಭಾಷಾ ಸಾಹಿತ್ಯದ ಉನ್ನತ ಪದವಿ.",
    whatYouStudy: "Structure of Language, Phonetics, Syntax, Translation Theory, Literary Criticism, Computational Linguistics, Multilingual Localization.",
    whatYouStudyKn: "ಭಾಷಾ ರಚನೆ, ಶಬ್ದಶಾಸ್ತ್ರ, ಅನುವಾದ ತಂತ್ರಗಳು, ಸಾಹಿತ್ಯ ವಿಮರ್ಶೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಲೋಕಲೈಸೇಶನ್.",
    coreSubjects: "Linguistics, Translation Theory, Comparative Literature, Indic Localization",
    coreSubjectsKn: "ಭಾಷಾಶಾಸ್ತ್ರ, ಭಾಷಾಂತರ ತತ್ವಗಳು, ತೌಲನಿಕ ಸಾಹಿತ್ಯ",
    jobsAfter: [
      "Official Language Translator in Vidhana Soudha, High Court, Central Government Ministries",
      "Localization Specialist / Language Quality Associate in Google, Amazon, Microsoft, Netflix",
      "Corporate Foreign Language Interpreter (Japanese / German / French) for IT Companies"
    ],
    jobsAfterKn: [
      "ವಿಧಾನಸೌಧ, ಹೈಕೋರ್ಟ್ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದಲ್ಲಿ ಅಧಿಕೃತ ಭಾಷಾಂತರಕಾರರು",
      "ಗೂಗಲ್, ಅಮೆಜಾನ್ ಮತ್ತು ಮೈಕ್ರೋಸಾಫ್ಟ್‌ನಲ್ಲಿ ಕನ್ನಡ ಲೋಕಲೈಸೇಶನ್ ತಜ್ಞ",
      "ಐಟಿ ಕಂಪನಿಗಳಲ್ಲಿ ಜಪಾನೀಸ್ ಅಥವಾ ಜರ್ಮನ್ ಭಾಷಾ ಇಂಟರ್‌ಪ್ರಿಟರ್ (ತಿಂಗಳಿಗೆ ₹೬೦,೦೦೦ - ೧,೫೦,೦೦೦)"
    ],
    startingSalary: "₹3.5 - 7.0 LPA / ₹8.0 - 18.0 LPA (Foreign Language Specialist)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೭.೦ ಲಕ್ಷ / ವಿದೇಶಿ ಭಾಷೆಗಳಲ್ಲಿ ₹೮.೦ - ೧೮.೦ ಲಕ್ಷ",
    higherStudies: "M.A. in Linguistics / English / Kannada, Diploma in Foreign Languages, or Ph.D.",
    higherStudiesKn: "ಎಂ.ಎ. ಭಾಷಾಶಾಸ್ತ್ರ ಅಥವಾ ಭಾಷಾ ಸಂಶೋಧನೆ.",
    interestTags: ["teaching", "helping-people"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Multilingual classical literature dictionary and translation manuscript books",
    smallFeeNote: createFeeNote("₹3,500 - ₹8,000/yr (Govt Colleges)", "₹೩,೫೦೦ - ₹೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹25,000 - ₹60,000/yr (Private)", "₹೨೫,೦೦೦ - ₹೬೦,೦೦೦/ವರ್ಷ", "Offered across all state universities in Karnataka.", "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ವಿವಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ.", "Karnataka State Higher Education Council (UUCMS)", "https://uucms.karnataka.gov.in/"),
    entrancePortal: {
      name: "UUCMS & Central University of Karnataka",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ ಮತ್ತು ಕೇಂದ್ರೀಯ ವಿವಿ",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized degree admissions.",
      noteKn: "ಪದವಿ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with love for literature and languages.", descKn: "ಭಾಷಾ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Enroll in Language Degree", titleKn: "ಭಾಷಾ ಪದವಿ ಪ್ರವೇಶ", desc: "Apply via UUCMS for specialized language major.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "Learn Foreign / Indic Languages", titleKn: "ದ್ವಿಭಾಷಾ ತಜ್ಞತೆ", desc: "Master English, Kannada and third foreign language (Japanese/German/French).", descKn: "ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ವಿದೇಶಿ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಾವೀಣ್ಯತೆ ಪಡೆಯಿರಿ." },
      { step: 4, title: "Translation Certification", titleKn: "ಅನುವಾದ ಪ್ರಮಾಣಪತ್ರ", desc: "Complete official legal, technical and literary translation internships.", descKn: "ನ್ಯಾಯಾಂಗ ಮತ್ತು ಸಾಹಿತ್ಯಿಕ ಭಾಷಾಂತರ ತರಬೇತಿ." },
      { step: 5, title: "Government Translator / Tech Localization", titleKn: "ಸರ್ಕಾರಿ ಭಾಷಾಂತರಕಾರ / ಟೆಕ್ ಉದ್ಯೋಗ", desc: "Join government departments or global tech giants as Indic Language Specialist.", descKn: "ಸರ್ಕಾರಿ ಭಾಷಾಂತರಕಾರರಾಗಿ ಅಥವಾ ಗೂಗಲ್/ಅಮೆಜಾನ್‌ನಲ್ಲಿ ಲೋಕಲೈಸೇಶನ್ ತಜ್ಞರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Language Teaching / Assistant Professorship via UGC NET.",
      "Eligible for Civil Services with Kannada Literature optional."
    ],
    alternativeRoutesKn: [
      "ಯುಜಿಸಿ ನೆಟ್ ಬರೆದು ಕಾಲೇಜು ಸಹಾಯಕ ಪ್ರಾಧ್ಯಾಪಕರಾಗಬಹುದು.",
      "ಕನ್ನಡ ಸಾಹಿತ್ಯ ಐಚ್ಛಿಕ ವಿಷಯದೊಂದಿಗೆ ಐಎಎಸ್/ಕೆಎಎಸ್ ಪರೀಕ್ಷೆಗೆ ಸಿದ್ಧತೆ."
    ]
  }
];

console.log("Generating 12th Arts courses. Total:", artsCourses.length);
fs.writeFileSync(path.join(__dirname, 'arts12th_courses.json'), JSON.stringify(artsCourses, null, 2));
