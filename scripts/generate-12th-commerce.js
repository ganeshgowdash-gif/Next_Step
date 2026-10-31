/**
 * generate-12th-commerce.js
 * Generates all 12th Commerce degree and professional courses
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

const commerceCourses = [
  {
    id: "bcom-regular",
    name: "B.Com (Corporate Accounting, Taxation & Banking)",
    nameKn: "ಬಿಕಾಂ (ಕಾರ್ಪೊರೇಟ್ ಅಕೌಂಟಿಂಗ್, ತೆರಿಗೆ & ಬ್ಯಾಂಕಿಂಗ್)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours under NEP)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ರಾಜ್ಯ ಶಿಕ್ಷಣ ನೀತಿಯಡಿ ಆನರ್ಸ್)",
    eligibility: "Pass in 10+2 / Pre-University Examination in Commerce / Science from recognized board.",
    eligibilityKn: "ಪಿಯುಸಿ ವಾಣಿಜ್ಯ ಅಥವಾ ವಿಜ್ಞಾನದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS Portal / College Merit List",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS Portal / College Merit List",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The highest undergraduate enrollment course in Karnataka with over 1.8 lakh annual admissions across state universities (UUCMS Data 2024).",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ವಾರ್ಷಿಕ ೧.೮ ಲಕ್ಷಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿಗಳು ದಾಖಲಾಗುವ ಅತ್ಯಂತ ಜನಪ್ರಿಯ ಪದವಿ (UUCMS ೨೦೨೪).",
    overview: "Financial accounting, corporate law, income tax, GST compliance, auditing, banking operations, and financial management across Karnataka universities.",
    overviewKn: "ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರ, ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ, ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು, ಆಡಿಟಿಂಗ್ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಕಾರ್ಯಾಚರಣೆಗಳ ಸಮಗ್ರ ಪದವಿ.",
    whatYouStudy: "Financial Accounting, Corporate Accounting, Business Law, Income Tax Law & Practice, Goods & Services Tax (GST), Auditing & Assurance, Financial Management, Cost Accounting.",
    whatYouStudyKn: "ಕಾರ್ಪೊರೇಟ್ ಅಕೌಂಟಿಂಗ್, ಆದಾಯ ತೆರಿಗೆ, ಜಿಎಸ್‌ಟಿ, ಆಡಿಟಿಂಗ್, ವೆಚ್ಚ ಲೆಕ್ಕಪತ್ರ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ತತ್ವಗಳು.",
    coreSubjects: "Corporate Accounting, Income Tax Law, GST Compliance, Auditing, Financial Management",
    coreSubjectsKn: "ಕಾರ್ಪೊರೇಟ್ ಅಕೌಂಟಿಂಗ್, ಆದಾಯ ತೆರಿಗೆ, ಜಿಎಸ್‌ಟಿ, ಆಡಿಟಿಂಗ್",
    jobsAfter: [
      "Tax Consultant, Corporate Accountant, Financial Analyst in Big 4 (Deloitte, EY, PwC, KPMG)",
      "Probationary Officer / Clerk in Public & Private Sector Banks (SBI, Canara, HDFC)",
      "Accounts Executive, Auditor Assistant, Payroll Manager"
    ],
    jobsAfterKn: [
      "ಡೆಲಾಯ್ಟ್, ಇವೈ, ಕೆಪಿಎಂಜಿ ಮುಂತಾದ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಅಕೌಂಟೆಂಟ್, ತೆರಿಗೆ ಸಲಹೆಗಾರ",
      "ಕೆನರಾ ಬ್ಯಾಂಕ್, ಎಸ್‌ಬಿಐ ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ಪ್ರೊಬೇಷನರಿ ಆಫೀಸರ್ / ಕ್ಲರ್ಕ್",
      "ಕಾರ್ಪೊರೇಟ್ ಅಕೌಂಟೆಂಟ್, ಆಡಿಟ್ ಸಹಾಯಕ"
    ],
    startingSalary: "₹3.5 - 6.5 LPA / ₹7.0 - 14.0 LPA (with professional certifications)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ವೃತ್ತಿಪರ ಪ್ರಮಾಣಪತ್ರಗಳೊಂದಿಗೆ ₹೭.೦ - ೧೪.೦ ಲಕ್ಷ",
    higherStudies: "M.Com, MBA Finance, Chartered Accountancy (CA Inter), CMA, CS, or ACCA.",
    higherStudiesKn: "ಎಂ.ಕಾಂ, ಎಂಬಿಎ ಫೈನಾನ್ಸ್, ಸಿಎ (CA), ಸಿಎಂಎ, ಸಿಎಸ್ ಅಥವಾ ಎಸಿಸಿಎ (ACCA).",
    interestTags: ["business", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Commerce accounting balance sheets and corporate tax audit calculations",
    smallFeeNote: createFeeNote("₹4,000 - ₹12,000/yr (Govt / Aided Colleges)", "₹೪,೦೦೦ - ₹೧೨,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹35,000 - ₹95,000/yr (Private Autonomous)", "₹೩೫,೦೦೦ - ₹೯೫,೦೦೦/ವರ್ಷ", "Fee concessions for girl students and SC/ST candidates in all government colleges.", "ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಇದೆ."),
    entrancePortal: {
      name: "Karnataka UUCMS Admission Portal",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized admission for all government, aided and private university colleges.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ಪದವಿ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Commerce Pass", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th Commerce with good marks.", descKn: "ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ಪಿಯುಸಿ ವಾಣಿಜ್ಯ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "UUCMS Application", titleKn: "ಯುಯುಸಿಎಂಎಸ್ ಅರ್ಜಿ", desc: "Apply on state portal for desired university colleges.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಾಲೇಜುಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "3-4 Years B.Com Studies", titleKn: "೩-೪ ವರ್ಷಗಳ ಅಧ್ಯಯನ", desc: "Master accounting standards, corporate taxation, and Tally/Excel modeling.", descKn: "ಲೆಕ್ಕಪತ್ರ, ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಟ್ಯಾಲಿ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 4, title: "Corporate Internship & Tax Projects", titleKn: "ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Practical internship with Chartered Accountants or corporate finance teams.", descKn: "ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್ ಬಳಿ ಅಥವಾ ಕಂಪನಿಗಳಲ್ಲಿ ಆಡಿಟ್ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Finance Professional / Banker", titleKn: "ಹಣಕಾಸು ವೃತ್ತಿ / ಬ್ಯಾಂಕಿಂಗ್", desc: "Join corporate finance departments, MNC audit firms, or clear banking exams.", descKn: "ಕಾರ್ಪೊರೇಟ್ ಕಂಪನಿಗಳಲ್ಲಿ ಅಕೌಂಟೆಂಟ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can prepare alongside for CA Foundation, CMA Foundation, or Banking competitive exams.",
      "Eligible for Law (3-Year LL.B after graduation) and Civil Services (UPSC/KPSC)."
    ],
    alternativeRoutesKn: [
      "ಪದವಿಯ ಜೊತೆಯಲ್ಲೇ ಸಿಎ ಅಥವಾ ಸಿಎಂಎ ಪರೀಕ್ಷೆಗಳನ್ನು ಬರೆಯಬಹುದು.",
      "ಪದವಿಯ ನಂತರ ೩ ವರ್ಷಗಳ ಎಲ್ಎಲ್‌ಬಿ ಕಾನೂನು ಪದವಿ ಅಥವಾ ಕೆಎಎಸ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "bcom-honours-cma",
    name: "B.Com (Honours with Integrated CMA / ACCA)",
    nameKn: "ಬಿಕಾಂ ಆನರ್ಸ್ (ಸಿಎಂಎ / ಎಸಿಸಿಎ ಸಂಯೋಜಿತ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು",
    eligibility: "Pass in 10+2 / PU Commerce with minimum 55% aggregate.",
    eligibilityKn: "ಪಿಯುಸಿ ವಾಣಿಜ್ಯದಲ್ಲಿ ಕನಿಷ್ಠ ೫೫% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission / College Aptitude Test",
    entranceExamKn: "ಕಾಲೇಜು ಮೆರಿಟ್ ಪಟ್ಟಿ / ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    entranceExams: "Direct Merit Admission / College Aptitude Test",
    entranceExamsKn: "ಕಾಲೇಜು ಮೆರಿಟ್ ಪಟ್ಟಿ / ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    demandTag: "high-demand",
    demandReason: "Global accounting credentials (ACCA UK / US CMA) integrated with degree fast-tracks students to international finance hubs.",
    demandReasonKn: "ಜಾಗತಿಕ ಅಕೌಂಟಿಂಗ್ ಪ್ರಮಾಣಪತ್ರಗಳಾದ ಎಸಿಸಿಎ (ACCA) ಮತ್ತು ಸಿಎಂಎ ಪದವಿಯ ಜೊತೆಯಲ್ಲೇ ಲಭಿಸುವುದರಿಂದ ಜಾಗತಿಕ ಕಂಪನಿಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ಆದ್ಯತೆ.",
    overview: "Specialized B.Com integrating global management accounting curricula (ACCA UK / US CMA) exempting candidates from multiple foundation papers.",
    overviewKn: "ಜಾಗತಿಕ ನಿರ್ವಹಣಾ ಲೆಕ್ಕಪತ್ರ ಸಂಸ್ಥೆಗಳಾದ ಎಸಿಸಿಎ (ACCA) ಮತ್ತು ಯುಎಸ್ ಸಿಎಂಎ (US CMA) ಪಠ್ಯಕ್ರಮವನ್ನು ಒಳಗೊಂಡ ಪ್ರತಿಷ್ಠಿತ ಪದವಿ.",
    whatYouStudy: "International Financial Reporting Standards (IFRS), Strategic Management Accounting, Corporate Financial Strategy, Global Taxation, Advanced Performance Management.",
    whatYouStudyKn: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಹಣಕಾಸು ವರದಿ (IFRS), ಕಾರ್ಯತಂತ್ರ ಲೆಕ್ಕಪತ್ರ, ಜಾಗತಿಕ ತೆರಿಗೆ ನಿಯಮಗಳು ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್.",
    coreSubjects: "IFRS Accounting, Strategic Financial Management, Cost & Performance Management, International Tax",
    coreSubjectsKn: "ಐಎಫ್‌ಆರ್‌ಎಸ್, ಸ್ಟ್ರಾಟೆಜಿಕ್ ಫೈನಾನ್ಸ್, ಅಂತಾರಾಷ್ಟ್ರೀಯ ತೆರಿಗೆ",
    jobsAfter: [
      "International Management Accountant, Financial Controller, Audit Senior in Big 4 Global Delivery Centers",
      "Treasury Analyst, Equity Research Specialist, Global Risk Consultant"
    ],
    jobsAfterKn: [
      "ಬಿಗ್-೪ ಜಾಗತಿಕ ಕೇಂದ್ರಗಳಲ್ಲಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಕೌಂಟೆಂಟ್, ಆಡಿಟ್ ಸೀನಿಯರ್",
      "ಇನ್ವೆಸ್ಟ್‌ಮೆಂಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಅನಲಿಸ್ಟ್, ಗ್ಲೋಬಲ್ ಫೈನಾನ್ಸ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹5.5 - 11.0 LPA (with ACCA/CMA papers cleared)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೫.೫ - ೧೧.೦ ಲಕ್ಷ (ಎಸಿಸಿಎ/ಸಿಎಂಎ ಸಹಿತ)",
    higherStudies: "Full ACCA membership, US CPA, MBA Finance at IIMs, or CFA (Chartered Financial Analyst).",
    higherStudiesKn: "ಸಿಎಫ್‌ಎ (CFA), ಯುಎಸ್ ಸಿಪಿಎ (US CPA) ಅಥವಾ ಐಐಎಂಗಳಲ್ಲಿ ಎಂಬಿಎ.",
    interestTags: ["business", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "International accounting ledger and global finance currency calculations",
    smallFeeNote: createFeeNote("₹35,000 - ₹65,000/yr (Govt Autonomous)", "₹೩೫,೦೦೦ - ₹೬೫,೦೦೦/ವರ್ಷ", "₹90,000 - ₹1,80,000/yr (Private Autonomous)", "₹೯೦,೦೦೦ - ₹೧,೮೦,೦೦೦/ವರ್ಷ", "ACCA / CMA registration and exam fees payable directly to certifying bodies.", "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಸಂಸ್ಥೆಗಳ ಪರೀಕ್ಷಾ ಶುಲ್ಕ ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತದೆ.", "Institute of Management Accountants (IMA) / ACCA", "https://www.accaglobal.com/"),
    entrancePortal: {
      name: "UUCMS & ACCA Global",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ ಮತ್ತು ಎಸಿಸಿಎ ಗ್ಲೋಬಲ್",
      url: "https://www.accaglobal.com/",
      note: "Admission via university autonomous colleges.",
      noteKn: "ಸ್ವಾಯತ್ತ ಕಾಲೇಜುಗಳ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Commerce Pass", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with 55%+ marks.", descKn: "೫೫% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Enrol in Integrated Program", titleKn: "ಸಂಯೋಜಿತ ಪದವಿ ಪ್ರವೇಶ", desc: "Select colleges offering integrated ACCA/CMA coaching with B.Com.", descKn: "ಎಸಿಸಿಎ ಸಂಯೋಜಿತ ಕಾಲೇಜುಗಳಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "Clear Professional Papers", titleKn: "ವೃತ್ತಿಪರ ಪರೀಕ್ಷೆಗಳು", desc: "Clear ACCA Applied Skills and Strategic Professional exams alongside college.", descKn: "ಪದವಿಯ ಜೊತೆಯಲ್ಲೇ ಅಂತರರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆಗಳನ್ನು ಪಾಸು ಮಾಡಿ." },
      { step: 4, title: "MNC Internship", titleKn: "ಎಂಎನ್‌ಸಿ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Complete 1-year corporate finance or audit internship in global firms.", descKn: "ಜಾಗತಿಕ ಲೆಕ್ಕಪರಿಶೋಧನಾ ಕಂಪನಿಗಳಲ್ಲಿ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Global Finance Career", titleKn: "ಜಾಗತಿಕ ಹಣಕಾಸು ವೃತ್ತಿ", desc: "Work as Certified Global Management Accountant in India or overseas.", descKn: "ಭಾರತ ಅಥವಾ ವಿದೇಶಗಳಲ್ಲಿ ಉನ್ನತ ಹಣಕಾಸು ಅಧಿಕಾರಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can proceed to Chartered Financial Analyst (CFA) or Investment Banking.",
      "Eligible for corporate CFO leadership tracks."
    ],
    alternativeRoutesKn: [
      "ಚಾರ್ಟರ್ಡ್ ಫೈನಾನ್ಷಿಯಲ್ ಅನಲಿಸ್ಟ್ (CFA) ಅಥವಾ ಇನ್ವೆಸ್ಟ್‌ಮೆಂಟ್ ಬ್ಯಾಂಕಿಂಗ್‌ಗೆ ಮುಂದುವರಿಕೆ.",
      "ಕಾರ್ಪೊರೇಟ್ ಸಿಎಫ್‌ಒ ನಾಯಕತ್ವಕ್ಕೆ ಉತ್ತಮ ಹೆಜ್ಜೆ."
    ]
  },
  {
    id: "bba-business-administration",
    name: "BBA (Bachelor of Business Administration & Analytics)",
    nameKn: "ಬಿಬಿಎ (ವ್ಯವಹಾರ ಆಡಳಿತ & ಅನಾಲಿಟಿಕ್ಸ್ - BBA)",
    level: "after_12th",
    category: "entrepreneurship",
    pathGroup: "entrepreneurship",
    pathGroupKn: "ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಇತರ",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours under NEP)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ರಾಜ್ಯ ಶಿಕ್ಷಣ ನೀತಿಯಡಿ ಆನರ್ಸ್)",
    eligibility: "Pass in 10+2 / PU in Commerce / Science / Arts from recognized board.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS / College Entrance Test",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS / College Entrance Test",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The premier undergraduate leadership degree for students aiming for Corporate Management, Startups, Digital Marketing, and MBA entrance.",
    demandReasonKn: "ಕಾರ್ಪೊರೇಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಸ್ಟಾರ್ಟಪ್‌ಗಳು, ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ಐಐಎಂ ಎಂಬಿಎ ಆಕಾಂಕ್ಷಿಗಳಿಗೆ ಅತ್ಯುತ್ತಮ ಪದವಿ.",
    overview: "Marketing management, human resources (HR), business analytics, corporate finance, supply chain logistics, and entrepreneurship development.",
    overviewKn: "ಮಾರ್ಕೆಟಿಂಗ್, ಮಾನವ ಸಂಪನ್ಮೂಲ (HR), ಬಿಸಿನೆಸ್ ಅನಾಲಿಟಿಕ್ಸ್, ಹಣಕಾಸು ನಿರ್ವಹಣೆ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆಯ ಪ್ರಾಯೋಗಿಕ ಪದವಿ.",
    whatYouStudy: "Principles of Management, Marketing Management, Financial Management, Human Resource Management, Business Analytics (Excel/PowerBI), Strategic Management, Entrepreneurship.",
    whatYouStudyKn: "ವ್ಯವಹಾರ ನಿರ್ವಹಣೆಯ ತತ್ವಗಳು, ಮಾರ್ಕೆಟಿಂಗ್, ಮಾನವ ಸಂಪನ್ಮೂಲ (HR), ಬಿಸಿನೆಸ್ ಅನಾಲಿಟಿಕ್ಸ್ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ ಅಭಿವೃದ್ಧಿ.",
    coreSubjects: "Marketing Management, Financial Management, Human Resources, Business Analytics, Strategic Planning",
    coreSubjectsKn: "ಮಾರ್ಕೆಟಿಂಗ್, ಹಣಕಾಸು ನಿರ್ವಹಣೆ, ಮಾನವ ಸಂಪನ್ಮೂಲ, ಬಿಸಿನೆಸ್ ಅನಾಲಿಟಿಕ್ಸ್",
    jobsAfter: [
      "Business Development Associate, Marketing Executive, Brand Manager",
      "Human Resources (HR) Executive, Operations Associate, Retail Chain Store Manager",
      "Entrepreneur / Startup Founder, Management Consultant"
    ],
    jobsAfterKn: [
      "ಬಿಸಿನೆಸ್ ಡೆವಲಪ್‌ಮೆಂಟ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್, ಮಾರ್ಕೆಟಿಂಗ್ ಮ್ಯಾನೇಜರ್, ಬ್ರ್ಯಾಂಡ್ ಮ್ಯಾನೇಜರ್",
      "ಕಾರ್ಪೊರೇಟ್ ಹೆಚ್‌ಆರ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್, ಆಪರೇಷನ್ಸ್ ಮ್ಯಾನೇಜರ್, ಸ್ವಂತ ಸ್ಟಾರ್ಟಪ್ ಸಂಸ್ಥಾಪಕ",
      "ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಕನ್ಸಲ್ಟೆಂಟ್"
    ],
    startingSalary: "₹3.8 - 7.5 LPA / ₹9.0 - 18.0 LPA (after top MBA)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೮ - ೭.೫ ಲಕ್ಷ / ಐಐಎಂ ಎಂಬಿಎ ನಂತರ ₹೯.೦ - ೧೮.೦ ಲಕ್ಷ",
    higherStudies: "CAT examination for MBA at IIMs, XAT, SNAP, or international Master in Management (MIM).",
    higherStudiesKn: "ಕ್ಯಾಟ್ (CAT) ಪರೀಕ್ಷೆ ಮೂಲಕ ಐಐಎಂಗಳಲ್ಲಿ ಎಂಬಿಎ ಅಥವಾ ವಿದೇಶಿ ವಿವಿಗಳಲ್ಲಿ ಎಂಐಎಂ (MIM).",
    interestTags: ["business", "helping-people"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Business management strategy presentation meeting and marketing analytics",
    smallFeeNote: createFeeNote("₹6,000 - ₹18,000/yr (Govt / Aided Colleges)", "₹೬,೦೦೦ - ₹೧೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹45,000 - ₹1,20,000/yr (Private Autonomous)", "₹೪೫,೦೦೦ - ₹೧,೨೦,೦೦೦/ವರ್ಷ", "Available across all government and private degree colleges.", "ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ."),
    entrancePortal: {
      name: "Karnataka UUCMS Admission Portal",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
      url: "https://uucms.karnataka.gov.in/",
      note: "Unified university college admission portal in Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ವಿವಿ ಪದವಿ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Examination Pass", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th from any recognized stream.", descKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "UUCMS Application", titleKn: "ಯುಯುಸಿಎಂಎಸ್ ಅರ್ಜಿ", desc: "Choose BBA in university or autonomous colleges.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಬಿಬಿಎ ಕಾಲೇಜು ಆಯ್ಕೆ." },
      { step: 3, title: "3-Year Core Management", titleKn: "೩ ವರ್ಷಗಳ ನಿರ್ವಹಣಾ ಶಿಕ್ಷಣ", desc: "Case studies, live brand presentations, and business simulation competitions.", descKn: "ಕೇಸ್ ಸ್ಟಡೀಸ್, ಮಾರ್ಕೆಟಿಂಗ್ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು ಮತ್ತು ಪ್ರಸ್ತುತಿಗಳು." },
      { step: 4, title: "Corporate Summer Internship", titleKn: "ಕಾರ್ಪೊರೇಟ್ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Practical 2-month summer internship in sales, marketing, HR, or finance.", descKn: "ಕಂಪನಿಗಳಲ್ಲಿ ಮಾರ್ಕೆಟಿಂಗ್ ಅಥವಾ ಹೆಚ್‌ಆರ್ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Corporate Management / MBA", titleKn: "ನಿರ್ವಹಣಾ ವೃತ್ತಿ / ಎಂಬಿಎ", desc: "Corporate management trainee, startup founder, or prepare for CAT / IIM admission.", descKn: "ಕಾರ್ಪೊರೇಟ್ ಮ್ಯಾನೇಜರ್ ಆಗಿ ಅಥವಾ ಕ್ಯಾಟ್ ಬರೆದು ಐಐಎಂ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." }
    ],
    alternativeRoutes: [
      "Can specialize in BBA Aviation, BBA Logistics & Supply Chain, or BBA Digital Marketing.",
      "Eligible for 5-Year Integrated BBA LL.B or Banking Exams."
    ],
    alternativeRoutesKn: [
      "ಏವಿಯೇಷನ್ ಬಿಬಿಎ, ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಬಿಬಿಎ ಅಥವಾ ಡಿಜಿಟಲ್ ಮಾರ್ಕೆಟಿಂಗ್‌ನಲ್ಲಿ ವಿಶೇಷತೆ.",
      "ಕಾನೂನು (BBA LLB) ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಮುಂದುವರಿಕೆ."
    ]
  },
  {
    id: "ca-chartered-accountant",
    name: "Chartered Accountancy (CA - ICAI Foundation Route)",
    nameKn: "ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆನ್ಸಿ (ಸಿಎ - CA ICAI)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "4.5 to 5 Years (Foundation + Inter + 2 Yrs Mandatory Articleship + Final)",
    durationKn: "೪.೫ ರಿಂದ ೫ ವರ್ಷಗಳು (ಫೌಂಡೇಶನ್ + ಇಂಟರ್ + ೨ ವರ್ಷ ಆರ್ಟಿಕಲ್‌ಶಿಪ್ + ಫೈನಲ್)",
    eligibility: "Pass in 10+2 / PU Examination in Commerce / Science / Arts. Registration with ICAI for CA Foundation.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಐಸಿಎಐ (ICAI) ಸಂಸ್ಥೆಯಲ್ಲಿ ನೋಂದಣಿ.",
    entranceExam: "CA Foundation Exam (conducted thrice a year in Jan, May/June, Sept by ICAI)",
    entranceExamKn: "ಐಸಿಎಐ ನಡೆಸುವ ಸಿಎ ಫೌಂಡೇಶನ್ ರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆ",
    entranceExams: "CA Foundation Exam (conducted thrice a year in Jan, May/June, Sept by ICAI)",
    entranceExamsKn: "ಐಸಿಎಐ ನಡೆಸುವ ಸಿಎ ಫೌಂಡೇಶನ್ ರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "The highest prestige accounting qualification in India with statutory audit signing authority mandated under Companies Act 2013.",
    demandReasonKn: "ಭಾರತದ ಅತ್ಯುನ್ನತ ಮತ್ತು ಅತ್ಯಂತ ಪ್ರತಿಷ್ಠಿತ ಹಣಕಾಸು ಅರ್ಹತೆ; ಕಂಪನಿಗಳ ಆಡಿಟ್ ವರದಿಗಳಿಗೆ ಸಹಿ ಮಾಡುವ ಏಕೈಕ ಕಾನೂನುಬದ್ಧ ಅಧಿಕಾರ.",
    overview: "Statutory auditing, forensic accounting, corporate taxation, mergers & acquisitions, financial advisory, and business strategy governed by Institute of Chartered Accountants of India.",
    overviewKn: "ಕಂಪನಿಗಳ ಆಡಿಟಿಂಗ್, ಆದಾಯ ತೆರಿಗೆ ಮತ್ತು ಜಿಎಸ್‌ಟಿ ಸಲಹೆ, ಕಾರ್ಪೊರೇಟ್ ಹಣಕಾಸು ಮತ್ತು ವ್ಯಾಪಾರ ತಂತ್ರಗಾರಿಕೆಯ ಅತ್ಯುನ್ನತ ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿಪರ ಕೋರ್ಸ್.",
    whatYouStudy: "Accounting Principles, Mercantile Law, Quantitative Aptitude, Corporate Laws, Cost Accounting, Taxation (Direct/Indirect), Advanced Auditing, Financial Reporting.",
    whatYouStudyKn: "ಅಕೌಂಟಿಂಗ್ ತತ್ವಗಳು, ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು, ಆದಾಯ ತೆರಿಗೆ ಮತ್ತು ಜಿಎಸ್‌ಟಿ, ಆಡಿಟಿಂಗ್, ವೆಚ್ಚ ಲೆಕ್ಕಪತ್ರ ಮತ್ತು ಹಣಕಾಸು ವರದಿ.",
    coreSubjects: "Financial Reporting, Advanced Auditing, Direct & Indirect Tax, Strategic Financial Management",
    coreSubjectsKn: "ಫೈನಾನ್ಷಿಯಲ್ ರಿಪೋರ್ಟಿಂಗ್, ಅಡ್ವಾನ್ಸ್‌ಡ್ ಆಡಿಟಿಂಗ್, ಕಾರ್ಪೊರೇಟ್ ತೆರಿಗೆ, ಸ್ಟ್ರಾಟೆಜಿಕ್ ಫೈನಾನ್ಸ್",
    jobsAfter: [
      "Practicing Chartered Accountant (Partner in CA Audit Firm / Proprietary Practice)",
      "Chief Financial Officer (CFO), Vice President of Finance in MNCs, Big 4 Audit Director",
      "Tax Consultant, Forensic Auditor, Investment Banker"
    ],
    jobsAfterKn: [
      "ಸ್ವತಂತ್ರ ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್ (ಸ್ವಂತ ಆಡಿಟ್ ಫರ್ಮ್ ಮಾಲೀಕರು / ಪಾಲುದಾರರು)",
      "ಕಾರ್ಪೊರೇಟ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಚೀಫ್ ಫೈನಾನ್ಷಿಯಲ್ ಆಫೀಸರ್ (CFO), ಬಿಗ್-೪ ಆಡಿಟ್ ಡೈರೆಕ್ಟರ್",
      "ತೆರಿಗೆ ಸಲಹೆಗಾರ, ಫೋರೆನ್ಸಿಕ್ ಆಡಿಟರ್, ಇನ್ವೆಸ್ಟ್‌ಮೆಂಟ್ ಬ್ಯಾಂಕರ್"
    ],
    startingSalary: "₹9.0 - 22.0 LPA (Immediate Campus Placement) / Unlimited in Independent Practice",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೯.೦ - ೨೨.೦ ಲಕ್ಷ (ಕ್ಯಾಂಪಸ್ ನೇಮಕಾತಿ) / ಸ್ವಂತ ಪ್ರಾಕ್ಟೀಸ್‌ನಲ್ಲಿ ಅಪಾರ ಆದಾಯ",
    higherStudies: "Post-Qualification Diplomas in Forensic Accounting, International Taxation, DISA, or CFA.",
    higherStudiesKn: "ಫೋರೆನ್ಸಿಕ್ ಅಕೌಂಟಿಂಗ್, ಅಂತರರಾಷ್ಟ್ರೀಯ ತೆರಿಗೆ ಅಥವಾ ಸಿಎಫ್‌ಎ (CFA) ವಿಶೇಷತೆ.",
    interestTags: ["business", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Chartered accountant statutory audit report signing and corporate financial statements",
    smallFeeNote: createFeeNote("₹9,800 (Foundation) + ₹18,000 (Inter) + ₹22,000 (Final) ICAI Exam Fees", "₹೯,೮೦೦ (ಫೌಂಡೇಶನ್) + ₹೧೮,೦೦೦ (ಇಂಟರ್) + ₹೨೨,೦೦೦ (ಫೈನಲ್) ಅಧಿಕೃತ ಶುಲ್ಕ", "Self-study or optional private coaching", "ಸ್ವಯಂ ಅಧ್ಯಯನ ಅಥವಾ ಕೋಚಿಂಗ್", "Monthly stipend (₹4,000 - ₹15,000/mo) is paid to students during mandatory 2-year articleship training.", "೨ ವರ್ಷಗಳ ಕಡ್ಡಾಯ ಆರ್ಟಿಕಲ್‌ಶಿಪ್ ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ದೊರೆಯುತ್ತದೆ.", "Institute of Chartered Accountants of India (ICAI)", "https://www.icai.org/"),
    entrancePortal: {
      name: "Institute of Chartered Accountants of India (ICAI)",
      nameKn: "ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್ಸ್ ಆಫ್ ಇಂಡಿಯಾ",
      url: "https://www.icai.org/",
      note: "Official national body governing CA registration, articleship, and examinations.",
      noteKn: "ಸಿಎ ನೋಂದಣಿ ಮತ್ತು ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸುವ ಭಾರತದ ಅಧಿಕೃತ ಸಂಸ್ಥೆ."
    },
    roadmap: [
      { step: 1, title: "Register with ICAI after 12th", titleKn: "ಐಸಿಎಐ ನೋಂದಣಿ", desc: "Register for CA Foundation course on icai.org.", descKn: "೧೨ನೇ ತರಗತಿಯ ನಂತರ ಐಸಿಎಐ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಿಎ ಫೌಂಡೇಶನ್‌ಗೆ ನೋಂದಾಯಿಸಿ." },
      { step: 2, title: "Clear CA Foundation", titleKn: "ಸಿಎ ಫೌಂಡೇಶನ್ ಪರೀಕ್ಷೆ", desc: "Clear 4 foundation papers (Accounting, Law, Math/Stats, Economics).", descKn: "೪ ಪತ್ರಿಕೆಗಳ ಸಿಎ ಫೌಂಡೇಶನ್ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 3, title: "CA Intermediate & IT Training", titleKn: "ಸಿಎ ಇಂಟರ್ಮಿಡಿಯೆಟ್", desc: "Clear Group 1 & Group 2; complete ICITSS soft skills and computer training.", descKn: "ಗ್ರೂಪ್ ೧ ಮತ್ತು ಗ್ರೂಪ್ ೨ ಪರೀಕ್ಷೆಗಳು ಹಾಗೂ ಕಂಪ್ಯೂಟರ್ ತರಬೇತಿ." },
      { step: 4, title: "2 Years Mandatory Articleship", titleKn: "೨ ವರ್ಷಗಳ ಆರ್ಟಿಕಲ್‌ಶಿಪ್", desc: "Work full-time under practicing CA firm auditing companies with monthly stipend.", descKn: "ಸಿಎ ಫರ್ಮ್‌ನಲ್ಲಿ ಕಂಪನಿಗಳ ಆಡಿಟಿಂಗ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ (ಸ್ಟೈಫಂಡ್ ಸಹಿತ)." },
      { step: 5, title: "Clear CA Final & Membership", titleKn: "ಸಿಎ ಫೈನಲ್ & ಸದಸ್ಯತ್ವ", desc: "Pass CA Final examination to become Fellow Chartered Accountant (FCA).", descKn: "ಸಿಎ ಫೈನಲ್ ಪಾಸು ಮಾಡಿ ಅಧಿಕೃತ ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್ ಆಗಿ ಪ್ರಾಕ್ಟೀಸ್ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can simultaneously pursue regular or distance B.Com degree.",
      "If unable to clear Final: intermediate qualification yields high-paying Corporate Senior Accountant jobs."
    ],
    alternativeRoutesKn: [
      "ಸಿಎ ಜೊತೆಯಲ್ಲೇ ಬಿ.ಕಾಂ ಪದವಿಯನ್ನು ಮುಂದುವರಿಸಬಹುದು.",
      "ಸಿಎ ಇಂಟರ್ಮಿಡಿಯೆಟ್ ಮುಗಿಸಿದವರಿಗೂ ಕಾರ್ಪೊರೇಟ್ ಕಂಪನಿಗಳಲ್ಲಿ ಹಿರಿಯ ಅಕೌಂಟೆಂಟ್ ಹುದ್ದೆ ಲಭ್ಯ."
    ]
  },
  {
    id: "cs-company-secretary",
    name: "Company Secretary (CS - ICSI CSEET Route)",
    nameKn: "ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿ (ಸಿಎಸ್ - CS ICSI)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (CSEET + Executive + 21 Months Practical Training + Professional)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ಸಿಎಸ್‌ಇಇಟಿ + ಎಕ್ಸಿಕ್ಯೂಟಿವ್ + ತರಬೇತಿ + ಪ್ರೊಫೆಷನಲ್)",
    eligibility: "Pass in 10+2 / PU Examination in any stream (Commerce / Science / Arts). Registration with ICSI.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಮತ್ತು ಐಸಿಎಸ್‌ಐ (ICSI) ಸಂಸ್ಥೆಯಲ್ಲಿ ನೋಂದಣಿ.",
    entranceExam: "CSEET (CS Executive Entrance Test conducted 4 times a year by ICSI)",
    entranceExamKn: "ಐಸಿಎಸ್‌ಐ ನಡೆಸುವ ಸಿಎಸ್‌ಇಇಟಿ (CSEET) ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    entranceExams: "CSEET (CS Executive Entrance Test conducted 4 times a year by ICSI)",
    entranceExamsKn: "ಐಸಿಎಸ್‌ಐ ನಡೆಸುವ ಸಿಎಸ್‌ಇಇಟಿ (CSEET) ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "Companies Act mandates every listed company and company with paid-up capital of ₹10+ crores to appoint a Whole-Time Company Secretary.",
    demandReasonKn: "ಷೇರು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ನೋಂದಾಯಿತ ಪ್ರತಿಯೊಂದು ಕಂಪನಿಗೂ ಕಾಯಂ ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿ (CS) ನೇಮಕ ಕಡ್ಡಾಯ.",
    overview: "Corporate governance, board compliance, Securities Exchange Board of India (SEBI) regulations, corporate restructuring, and commercial legal advisory.",
    overviewKn: "ಕಾರ್ಪೊರೇಟ್ ಆಡಳಿತ, ಸೆಬಿ (SEBI) ಷೇರು ಮಾರುಕಟ್ಟೆ ನಿಯಮಾವಳಿಗಳು, ಕಂಪನಿ ಕಾನೂನು ಮತ್ತು ಮಂಡಳಿ ನಿರ್ದೇಶಕರ ಸಲಹಾಕಾರರ ಅತ್ಯುನ್ನತ ವೃತ್ತಿಪರ ಕೋರ್ಸ್.",
    whatYouStudy: "Company Law, Securities Laws & Capital Markets, Corporate Restructuring, Insolvency, Economic & Commercial Laws, Tax Laws, Secretarial Audit.",
    whatYouStudyKn: "ಕಂಪನಿ ಕಾನೂನು, ಸೆಬಿ ಷೇರು ಮಾರುಕಟ್ಟೆ ನಿಯಮಗಳು, ಕಾರ್ಪೊರೇಟ್ ಪುನರ್ರಚನೆ, ದಿವಾಳಿತನ ಕಾನೂನು ಮತ್ತು ಸೆಕ್ರೆಟೇರಿಯಲ್ ಆಡಿಟ್.",
    coreSubjects: "Company Law, Securities Laws, Corporate Governance, Economic Laws, Drafting & Appearances",
    coreSubjectsKn: "ಕಂಪನಿ ಕಾನೂನು, ಷೇರು ಮಾರುಕಟ್ಟೆ ಕಾನೂನು, ಕಾರ್ಪೊರೇಟ್ ಗವರ್ನೆನ್ಸ್",
    jobsAfter: [
      "Company Secretary / Chief Governance Officer in Listed Companies (Infosys, Wipro, Tata)",
      "Legal & Compliance Head, Secretarial Auditor, Independent Practicing CS",
      "Corporate Legal Advisor on National Company Law Tribunal (NCLT) matters"
    ],
    jobsAfterKn: [
      "ಇನ್ಫೋಸಿಸ್, ಟಾಟಾ ಮುಂತಾದ ನೋಂದಾಯಿತ ಕಂಪನಿಗಳಲ್ಲಿ ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿ (CS)",
      "ಕಾರ್ಪೊರೇಟ್ ಲೀಗಲ್ ಹೆಡ್, ಕಾಂಪ್ಲೈಯನ್ಸ್ ಡೈರೆಕ್ಟರ್, ಸ್ವತಂತ್ರ ಪ್ರಾಕ್ಟೀಸಿಂಗ್ ಸಿಎಸ್",
      "ಎನ್‌ಸಿಎಲ್‌ಟಿ (NCLT) ಟ್ರಿಬ್ಯೂನಲ್ ಕಾನೂನು ಸಲಹೆಗಾರ"
    ],
    startingSalary: "₹6.5 - 14.0 LPA / ₹18.0 - 35.0 LPA (Senior Leadership in Listed Firms)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೫ - ೧೪.೦ ಲಕ್ಷ / ಹಿರಿಯ ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿಯಾಗಿ ₹೧೮.೦ - ೩೫.೦ ಲಕ್ಷ",
    higherStudies: "LL.B (Law Degree), Master of Corporate Governance, or Ph.D in Corporate Law.",
    higherStudiesKn: "ಕಾನೂನು ಪದವಿ (LL.B) ಅಥವಾ ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು ಸಂಶೋಧನೆ.",
    interestTags: ["business", "law"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Corporate boardroom meeting company law governance compliance documents",
    smallFeeNote: createFeeNote("₹1,500 (CSEET) + ₹10,600 (Executive) + ₹13,000 (Professional)", "₹೧,೫೦೦ (ಸಿಎಸ್‌ಇಇಟಿ) + ₹೧೦,೬೦೦ (ಎಕ್ಸಿಕ್ಯೂಟಿವ್) + ₹೧೩,೦೦೦ (ಪ್ರೊಫೆಷನಲ್)", "Affordable professional qualification", "ಕಡಿಮೆ ವೆಚ್ಚದ ಉನ್ನತ ವೃತ್ತಿಪರ ಕೋರ್ಸ್", "Stipend of ₹6,000 - ₹15,000/mo is paid during mandatory practical management training.", "ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ದೊರೆಯುತ್ತದೆ.", "Institute of Company Secretaries of India (ICSI)", "https://www.icsi.edu/"),
    entrancePortal: {
      name: "Institute of Company Secretaries of India (ICSI)",
      nameKn: "ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಕಂಪನಿ ಸೆಕ್ರೆಟರೀಸ್ ಆಫ್ ಇಂಡಿಯಾ",
      url: "https://www.icsi.edu/",
      note: "Official national body governing CS examinations and training.",
      noteKn: "ಸಿಎಸ್ ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸುವ ಭಾರತದ ಅಧಿಕೃತ ಸಂಸ್ಥೆ."
    },
    roadmap: [
      { step: 1, title: "Register for CSEET", titleKn: "ಸಿಎಸ್‌ಇಇಟಿ ನೋಂದಣಿ", desc: "Online computer-based test conducted 4 times a year.", descKn: "ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಿಎಸ್‌ಇಇಟಿ ಪರೀಕ್ಷೆಗೆ ನೋಂದಾಯಿಸಿ." },
      { step: 2, title: "Clear CSEET Exam", titleKn: "ಸಿಎಸ್‌ಇಇಟಿ ಪರೀಕ್ಷೆ", desc: "Test in Business Communication, Legal Aptitude and Current Affairs.", descKn: "ಕಾನೂನು ಸಾಮರ್ಥ್ಯ ಮತ್ತು ವ್ಯವಹಾರ ಸಂವಹನ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 3, title: "CS Executive Program", titleKn: "ಸಿಎಸ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್", desc: "Master Company Law, Securities Law and Corporate Tax.", descKn: "ಕಂಪನಿ ಕಾನೂನು ಮತ್ತು ಷೇರು ಮಾರುಕಟ್ಟೆ ನಿಯಮಗಳ ಅಧ್ಯಯನ." },
      { step: 4, title: "21 Months Practical Training", titleKn: "೨೧ ತಿಂಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ", desc: "Train in corporate legal department of listed company or under practicing CS.", descKn: "ನೋಂದಾಯಿತ ಕಂಪನಿ ಅಥವಾ ಹಿರಿಯ ಸಿಎಸ್ ಬಳಿ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 5, title: "CS Professional & Membership", titleKn: "ಸಿಎಸ್ ಪ್ರೊಫೆಷನಲ್ & ಸದಸ್ಯತ್ವ", desc: "Clear Professional exam and become Associate Member of ICSI (ACS).", descKn: "ಅಂತಿಮ ಪರೀಕ್ಷೆ ಮುಗಿಸಿ ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿಯಾಗಿ ನೇಮಕಗೊಳ್ಳಿ." }
    ],
    alternativeRoutes: [
      "Can easily combine CS with 3-Year LL.B to become top-tier Corporate Legal Counsel.",
      "Eligible for Independent Director board appointments."
    ],
    alternativeRoutesKn: [
      "ಸಿಎಸ್ ಜೊತೆಗೆ ಎಲ್ಎಲ್‌ಬಿ (LL.B) ಮಾಡಿದರೆ ಕಾರ್ಪೊರೇಟ್ ಲೀಗಲ್ ರಂಗದಲ್ಲಿ ಅಗ್ರ ಸ್ಥಾನ.",
      "ಕಂಪನಿಗಳ ಮಂಡಳಿಯಲ್ಲಿ ಸ್ವತಂತ್ರ ನಿರ್ದೇಶಕರಾಗಲು ಅರ್ಹತೆ."
    ]
  },
  {
    id: "cma-cost-accountant",
    name: "Cost and Management Accountant (CMA - ICMAI Foundation)",
    nameKn: "ಕಾಸ್ಟ್ & ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಕೌಂಟೆಂಟ್ (ಸಿಎಂಎ - CMA ICMAI)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3.5 to 4.5 Years (Foundation + Inter + 15 Months Practical Training + Final)",
    durationKn: "೩.೫ ರಿಂದ ೪.೫ ವರ್ಷಗಳು (ಫೌಂಡೇಶನ್ + ಇಂಟರ್ + ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ + ಫೈನಲ್)",
    eligibility: "Pass in 10+2 / PU Examination in Commerce / Science / Arts. Registration with ICMAI.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಮತ್ತು ಐಸಿಎಂಎಐ (ICMAI) ಸಂಸ್ಥೆಯಲ್ಲಿ ನೋಂದಣಿ.",
    entranceExam: "CMA Foundation Examination (conducted twice a year by ICMAI)",
    entranceExamKn: "ಐಸಿಎಂಎಐ ನಡೆಸುವ ಸಿಎಂಎ ಫೌಂಡೇಶನ್ ರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆ",
    entranceExams: "CMA Foundation Examination (conducted twice a year by ICMAI)",
    entranceExamsKn: "ಐಸಿಎಂಎಐ ನಡೆಸುವ ಸಿಎಂಎ ಫೌಂಡೇಶನ್ ರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆ",
    demandTag: "high-demand",
    demandReason: "Manufacturing, infrastructure and mining sectors in Karnataka mandate statutory Cost Audit and cost optimization expertise.",
    demandReasonKn: "ಉತ್ಪಾದನಾ ಕಾರ್ಖಾನೆಗಳು, ಗಣಿಗಾರಿಕೆ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ ಕಂಪನಿಗಳಲ್ಲಿ ವೆಚ್ಚ ನಿಯಂತ್ರಣ ಮತ್ತು ಕಾಸ್ಟ್ ಆಡಿಟಿಂಗ್ ಕಡ್ಡಾಯ.",
    overview: "Industrial cost accounting, budget forecasting, strategic cost management, inventory control, pricing policy, and performance analysis.",
    overviewKn: "ಉತ್ಪಾದನಾ ವೆಚ್ಚ ಲೆಕ್ಕಪತ್ರ (Cost Accounting), ಬಜೆಟ್ ಯೋಜನೆ, ಬೆಲೆ ನಿಗದಿ ತಂತ್ರಗಳು ಮತ್ತು ಕೈಗಾರಿಕಾ ಆಡಿಟಿಂಗ್ ಕುರಿತ ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿಪರ ಕೋರ್ಸ್.",
    whatYouStudy: "Cost & Management Accounting, Financial Accounting, Corporate Law, Operations Management, Strategic Management, Cost Audit & Assurance, Direct & Indirect Taxation.",
    whatYouStudyKn: "ವೆಚ್ಚ ಲೆಕ್ಕಪತ್ರ, ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು, ಕಾರ್ಯಾಚರಣೆ ನಿರ್ವಹಣೆ, ತೆರಿಗೆ ಮತ್ತು ಕಾಸ್ಟ್ ಆಡಿಟ್ ತತ್ವಗಳು.",
    coreSubjects: "Cost Accounting, Operations Management, Strategic Cost Management, Cost Audit",
    coreSubjectsKn: "ಕಾಸ್ಟ್ ಅಕೌಂಟಿಂಗ್, ಆಪರೇಷನ್ಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಕಾಸ್ಟ್ ಆಡಿಟ್",
    jobsAfter: [
      "Cost Auditor in Manufacturing, Steel, Automobile, Pharma, Oil & Gas Industries",
      "Financial Analyst, Plant Controller, Budget Manager in PSUs (BHEL, HAL, SAIL, NTPC)",
      "Practicing Cost Accountant with independent firm"
    ],
    jobsAfterKn: [
      "ಉತ್ಪಾದನಾ, ಸ್ಟೀಲ್ ಮತ್ತು ಫಾರ್ಮಾ ಕಂಪನಿಗಳಲ್ಲಿ ಕಾಸ್ಟ್ ಆಡಿಟರ್",
      "ಬಿಎಚ್‌ಇಎಲ್, ಹೆಚ್‌ಎಎಲ್, ಎನ್‌ಟಿಪಿಸಿ ಮುಂತಾದ ಪಿಎಸ್‌ಯುಗಳಲ್ಲಿ ಬಜೆಟ್ ಮ್ಯಾನೇಜರ್",
      "ಸ್ವತಂತ್ರ ಕಾಸ್ಟ್ ಅಕೌಂಟೆಂಟ್ (ಪ್ರಾಕ್ಟೀಸಿಂಗ್ ಸಿಎಂಎ)"
    ],
    startingSalary: "₹6.0 - 13.0 LPA / Unlimited in independent practice",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೦ - ೧೩.೦ ಲಕ್ಷ / ಸ್ವಂತ ಪ್ರಾಕ್ಟೀಸ್‌ನಲ್ಲಿ ಉತ್ತಮ ಆದಾಯ",
    higherStudies: "Fellow of ICMAI (FCMA), International CMA (IMA USA), or Executive MBA.",
    higherStudiesKn: "ಎಫ್‌ಸಿಎಂಎ ಸದಸ್ಯತ್ವ, ಅಮೆರಿಕನ್ ಸಿಎಂಎ ಅಥವಾ ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಎಂಬಿಎ.",
    interestTags: ["business", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Industrial cost accounting audit spreadsheet and factory plant valuation",
    smallFeeNote: createFeeNote("₹6,000 (Foundation) + ₹23,100 (Inter) + ₹25,000 (Final)", "₹೬,೦೦೦ (ಫೌಂಡೇಶನ್) + ₹೨೩,೧೦೦ (ಇಂಟರ್) + ₹೨೫,೦೦೦ (ಫೈನಲ್)", "Affordable statutory professional qualification", "ಕಡಿಮೆ ವೆಚ್ಚದ ಉನ್ನತ ವೃತ್ತಿಪರ ಕೋರ್ಸ್", "Paid industrial training stipend (₹6,000 - ₹12,000/mo) provided during 15-month training.", "೧೫ ತಿಂಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿಯಲ್ಲಿ ಮಾಸಿಕ ಸ್ಟೈಫಂಡ್ ದೊರೆಯುತ್ತದೆ.", "Institute of Cost Accountants of India (ICMAI)", "https://icmai.in/"),
    entrancePortal: {
      name: "Institute of Cost Accountants of India (ICMAI)",
      nameKn: "ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ಆಫ್ ಕಾಸ್ಟ್ ಅಕೌಂಟೆಂಟ್ಸ್ ಆಫ್ ಇಂಡಿಯಾ",
      url: "https://icmai.in/",
      note: "Official national body governing Cost and Management Accountancy in India.",
      noteKn: "ಕಾಸ್ಟ್ ಅಕೌಂಟೆನ್ಸಿ ಪರೀಕ್ಷೆ ಮತ್ತು ತರಬೇತಿ ನಡೆಸುವ ಭಾರತದ ಅಧಿಕೃತ ಸಂಸ್ಥೆ."
    },
    roadmap: [
      { step: 1, title: "Register for CMA Foundation", titleKn: "ಸಿಎಂಎ ಫೌಂಡೇಶನ್ ನೋಂದಣಿ", desc: "Register online on icmai.in after 12th.", descKn: "೧೨ನೇ ತರಗತಿಯ ನಂತರ ಐಸಿಎಂಎಐ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ." },
      { step: 2, title: "Clear CMA Foundation", titleKn: "ಫೌಂಡೇಶನ್ ಪರೀಕ್ಷೆ", desc: "Clear 4 foundational papers in accounting, law, math and business.", descKn: "೪ ಪತ್ರಿಕೆಗಳ ಫೌಂಡೇಶನ್ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 3, title: "CMA Intermediate Course", titleKn: "ಸಿಎಂಎ ಇಂಟರ್ಮಿಡಿಯೆಟ್", desc: "Study cost management, operations, taxation and company law.", descKn: "ವೆಚ್ಚ ನಿರ್ವಹಣೆ ಮತ್ತು ತೆರಿಗೆ ಪತ್ರಿಕೆಗಳನ್ನು ಪಾಸು ಮಾಡಿ." },
      { step: 4, title: "15 Months Practical Industrial Training", titleKn: "೧೫ ತಿಂಗಳ ಕೈಗಾರಿಕಾ ತರಬೇತಿ", desc: "Full-time practical training in manufacturing plant or cost accounting firm.", descKn: "ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಉತ್ಪಾದನಾ ವೆಚ್ಚ ಲೆಕ್ಕಪತ್ರ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 5, title: "CMA Final & Licensure", titleKn: "ಸಿಎಂಎ ಫೈನಲ್ & ಸದಸ್ಯತ್ವ", desc: "Clear Final exams and become Associate Member of ICMAI (ACMA).", descKn: "ಫೈನಲ್ ಪರೀಕ್ಷೆ ಮುಗಿಸಿ ಕಾಸ್ಟ್ ಅಕೌಂಟೆಂಟ್ ಆಗಿ ನೇಮಕಗೊಳ್ಳಿ." }
    ],
    alternativeRoutes: [
      "Can combine CMA with regular B.Com degree seamlessly.",
      "High lateral recognition in Indian Public Sector Undertakings (PSUs)."
    ],
    alternativeRoutesKn: [
      "ಬಿ.ಕಾಂ ಜೊತೆಯಲ್ಲೇ ಸಿಎಂಎ ಅಧ್ಯಯನ ಮಾಡಬಹುದು.",
      "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪಿಎಸ್‌ಯು (PSU) ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಹಣಕಾಸು ಹುದ್ದೆಗಳಿಗೆ ಹೆಚ್ಚಿನ ಆದ್ಯತೆ."
    ]
  },
  {
    id: "bca-commerce-eligible",
    name: "BCA (Bachelor of Computer Applications for Commerce Students)",
    nameKn: "ಬಿಸಿಎ (ವಾಣಿಜ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಂಪ್ಯೂಟರ್ ಅಪ್ಲಿಕೇಷನ್ಸ್ ಪದವಿ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours under NEP Karnataka)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ರಾಜ್ಯ ಶಿಕ್ಷಣ ನೀತಿಯಡಿ ಆನರ್ಸ್)",
    eligibility: "Pass in 10+2 / PU Commerce (with Accountancy / Mathematics / Computer Science) with minimum 45% aggregate in Karnataka universities.",
    eligibilityKn: "ಪಿಯುಸಿ ವಾಣಿಜ್ಯದಲ್ಲಿ (ಅಕೌಂಟೆನ್ಸಿ/ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್) ಕನಿಷ್ಠ ೪೫% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS Portal / College Merit List",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS Portal / College Merit List",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Allows Commerce students to build high-paying software programming careers and enter Bengaluru's IT sector without science/engineering background.",
    demandReasonKn: "ವಿಜ್ಞಾನ ಅಥವಾ ಇಂಜಿನಿಯರಿಂಗ್ ಹಿನ್ನೆಲೆ ಇಲ್ಲದಿದ್ದರೂ ವಾಣಿಜ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳು ಸಾಫ್ಟ್‌ವೇರ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ರಂಗಕ್ಕೆ ಪ್ರವೇಶಿಸಲು ಅತ್ಯುತ್ತಮ ಮಾರ್ಗ.",
    overview: "Software programming, fullstack web development, Python, Java, database administration, mobile apps, and cloud fundamentals across Karnataka universities.",
    overviewKn: "ಪ್ರೋಗ್ರಾಮಿಂಗ್ (ಪೈಥಾನ್, ಜಾವಾ, ಸಿ++), ವೆಬ್ ಡೆವಲಪ್‌ಮೆಂಟ್, ಮೊಬೈಲ್ ಆ್ಯಪ್ಸ್, ಡೇಟಾಬೇಸ್ ಮತ್ತು ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್‌ನ ಸಮಗ್ರ ಕಂಪ್ಯೂಟರ್ ಪದವಿ.",
    whatYouStudy: "Programming in C, Python, Object-Oriented Java, Data Structures, Relational DBMS (MySQL), Web Programming (HTML/CSS/React), Mobile App Development, Software Engineering.",
    whatYouStudyKn: "ಸಿ, ಪೈಥಾನ್, ಜಾವಾ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ವೆಬ್ ಡಿಸೈನ್, ಆ್ಯಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್ ಡೆವಲಪ್‌ಮೆಂಟ್ ಮತ್ತು ಡೇಟಾಬೇಸ್.",
    coreSubjects: "Programming in Python & Java, Data Structures, DBMS, Web Development, Cloud Computing",
    coreSubjectsKn: "ಪೈಥಾನ್ & ಜಾವಾ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ಡಿಬಿಎಂಎಸ್, ವೆಬ್ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "Software Developer, Web Application Engineer in Infosys, TCS, Wipro, Cognizant, Accenture",
      "FinTech Software Associate, Database Administrator, IT Quality Assurance Tester",
      "Fullstack Web Developer, Cloud Support Associate"
    ],
    jobsAfterKn: [
      "ಇನ್ಫೋಸಿಸ್, ಟಿಸಿಎಸ್, ವಿಪ್ರೋ ಮತ್ತು ಕಾಗ್ನಿಜೆಂಟ್‌ನಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್",
      "ಫಿನ್‌ಟೆಕ್ ಸಾಫ್ಟ್‌ವೇರ್ ತಜ್ಞ, ಡೇಟಾಬೇಸ್ ನಿರ್ವಾಹಕ, ವೆಬ್ ಡೆವಲಪರ್"
    ],
    startingSalary: "₹3.5 - 6.5 LPA / ₹7.0 - 15.0 LPA (after MCA / Product firms)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ಎಂಸಿಎ ನಂತರ ₹೭.೦ - ೧೫.೦ ಲಕ್ಷ",
    higherStudies: "Master of Computer Applications (MCA via KEA PGCET), M.Sc Computer Science, or MBA IT.",
    higherStudiesKn: "ಕೆಇಎ ಪಿಜಿಸಿಇಟಿ (PGCET) ಪರೀಕ್ಷೆ ಮೂಲಕ ಎಂಸಿಎ (MCA) ಅಥವಾ ಎಂಬಿಎ.",
    interestTags: ["computers", "business"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Computer programming software screen and code editor web development",
    smallFeeNote: createFeeNote("₹15,000 - ₹30,000/yr (Govt / Aided Colleges)", "₹೧೫,೦೦೦ - ₹೩೦,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹45,000 - ₹95,000/yr (Private Autonomous)", "₹೪೫,೦೦೦ - ₹೯೫,೦೦೦/ವರ್ಷ", "Offered across all major university constituent colleges in Karnataka.", "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪ್ರಮುಖ ವಿವಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ.", "Karnataka State Higher Education Council (UUCMS)", "https://uucms.karnataka.gov.in/"),
    entrancePortal: {
      name: "Karnataka UUCMS Admission Portal",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized degree admission portal for all Karnataka universities.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ವಿವಿ ಪದವಿ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Commerce Pass", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with Accountancy / Commerce.", descKn: "ವಾಣಿಜ್ಯ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Apply on UUCMS Portal", titleKn: "ಯುಯುಸಿಎಂಎಸ್ ಅರ್ಜಿ", desc: "Select BCA in government, aided or autonomous colleges.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಬಿಸಿಎ ಕಾಲೇಜು ಆಯ್ಕೆ." },
      { step: 3, title: "3-4 Years Practical Coding", titleKn: "೩-೪ ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ಕೋಡಿಂಗ್", desc: "Master coding languages, web frameworks, and database architecture.", descKn: "ಪ್ರೋಗ್ರಾಮಿಂಗ್, ವೆಬ್ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಡೇಟಾಬೇಸ್ ಅಧ್ಯಯನ." },
      { step: 4, title: "Live Software Projects", titleKn: "ಪ್ರಾಜೆಕ್ಟ್ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Build fullstack applications and complete industry internship.", descKn: "ನೈಜ ಸಾಫ್ಟ್‌ವೇರ್ ಅಪ್ಲಿಕೇಷನ್‌ಗಳನ್ನು ನಿರ್ಮಿಸಿ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 5, title: "IT Placement / MCA Degree", titleKn: "ಐಟಿ ಉದ್ಯೋಗ / ಎಂಸಿಎ", desc: "Join IT multinational on campus placement or clear PGCET for MCA.", descKn: "ಕ್ಯಾಂಪಸ್ ಇಂಟರ್ವ್ಯೂ ಮೂಲಕ ಸಾಫ್ಟ್‌ವೇರ್ ಕಂಪನಿ ಸೇರಿ ಅಥವಾ ಎಂಸಿಎ ಮಾಡಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Cyber Security, Cloud Operations, or Digital Marketing.",
      "Eligible for banking software operations (Finacle / BaNCS systems)."
    ],
    alternativeRoutesKn: [
      "ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ ಅಥವಾ ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಬ್ಯಾಂಕಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ನಿರ್ವಹಣಾ ಹುದ್ದೆಗಳಿಗೆ ಆದ್ಯತೆ."
    ]
  },
  {
    id: "bfsi-banking-finance",
    name: "Banking & Financial Services (BFSI Certification & Degree)",
    nameKn: "ಬ್ಯಾಂಕಿಂಗ್ & ಹಣಕಾಸು ಸೇವೆಗಳು (BFSI ಕೋರ್ಸ್)",
    level: "after_12th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 to 3 Years (Diploma / B.Com Banking)",
    durationKn: "೧ ರಿಂದ ೩ ವರ್ಷಗಳು",
    eligibility: "Pass in 10+2 / PU Commerce from recognized board.",
    eligibilityKn: "ಪಿಯುಸಿ ವಾಣಿಜ್ಯದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission / BFSI Sector Skill Council Assessment",
    entranceExamKn: "ಮೆರಿಟ್ ಪ್ರವೇಶ / ಬಿಎಫ್‌ಎಸ್‌ಐ ಮಂಡಳಿ ಮೌಲ್ಯಮಾಪನ",
    entranceExams: "Direct Merit Admission / BFSI Sector Skill Council Assessment",
    entranceExamsKn: "ಮೆರಿಟ್ ಪ್ರವೇಶ / ಬಿಎಫ್‌ಎಸ್‌ಐ ಮಂಡಳಿ ಮೌಲ್ಯಮಾಪನ",
    demandTag: "popular",
    demandReason: "India's BFSI sector is projected to create 5.5 lakh entry-level banking and fintech jobs by 2026 (BFSI Sector Skill Council 2024).",
    demandReasonKn: "ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಫಿನ್‌ಟೆಕ್ ಕ್ಷೇತ್ರದಲ್ಲಿ ೨೦೨೬ರ ವೇಳೆಗೆ ೫.೫ ಲಕ್ಷ ಹೊಸ ಉದ್ಯೋಗಗಳು ಸೃಷ್ಟಿಯಾಗಲಿವೆ (BFSI ಕೌನ್ಸಿಲ್ ೨೦೨೪).",
    overview: "Retail banking operations, loan credit appraisal, KYC anti-money laundering, mutual funds (NISM certification), insurance underwriting, and FinTech tools.",
    overviewKn: "ರೀಟೇಲ್ ಬ್ಯಾಂಕಿಂಗ್, ಸಾಲ ಮಂಜೂರಾತಿ ಪ್ರಕ್ರಿಯೆ, ಕೆವೈಸಿ ನಿಯಮಗಳು, ಮ್ಯೂಚುವಲ್ ಫಂಡ್ಸ್ (NISM), ವಿಮೆ ಮತ್ತು ಫಿನ್‌ಟೆಕ್ ಅಪ್ಲಿಕೇಷನ್‌ಗಳ ತರಬೇತಿ.",
    whatYouStudy: "Banking Operations, Credit Risk Appraisal, Foreign Exchange Basics, NISM Mutual Fund Regulations, IRDA Insurance Compliance, FinTech Digital Wallets.",
    whatYouStudyKn: "ಬ್ಯಾಂಕಿಂಗ್ ಕಾರ್ಯಾಚರಣೆ, ಕ್ರೆಡಿಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಮ್ಯೂಚುವಲ್ ಫಂಡ್ಸ್ (NISM), ವಿಮಾ ನಿಯಮಗಳು ಮತ್ತು ಫಿನ್‌ಟೆಕ್ ಅಪ್ಲಿಕೇಷನ್ಸ್.",
    coreSubjects: "Banking Operations, Credit Analysis, NISM Mutual Funds, Insurance Underwriting, FinTech Payments",
    coreSubjectsKn: "ಬ್ಯಾಂಕಿಂಗ್ ಆಪರೇಷನ್ಸ್, ಕ್ರೆಡಿಟ್ ಅನಾಲಿಸಿಸ್, ಮ್ಯೂಚುವಲ್ ಫಂಡ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್",
    jobsAfter: [
      "Bank Officer / Customer Relationship Manager in HDFC Bank, ICICI Bank, Axis Bank, Canara Bank",
      "Loan Credit Executive, Financial Planning Consultant, Wealth Management Associate"
    ],
    jobsAfterKn: [
      "ಹೆಚ್‌ಡಿಎಫ್‌ಸಿ, ಐಸಿಐಸಿಐ, ಕೆನರಾ ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ಕಸ್ಟಮರ್ ರಿಲೇಶನ್‌ಶಿಪ್ ಮ್ಯಾನೇಜರ್",
      "ಸಾಲ ಮಂಜೂರಾತಿ ಅಧಿಕಾರಿ, ಮ್ಯೂಚುವಲ್ ಫಂಡ್ಸ್ ಸಲಹೆಗಾರ, ವೆಲ್ತ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹3.0 - 5.5 LPA / Bank Officer Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೫.೫ ಲಕ್ಷ / ಬ್ಯಾಂಕ್ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "JAIIB / CAIIB certification by Indian Institute of Banking & Finance (IIBF) or MBA Banking.",
    higherStudiesKn: "ಐಐಬಿಎಫ್ ನಡೆಸುವ ಜೆಎಐಐಬಿ (JAIIB) ಮತ್ತು ಸಿಎಐಐಬಿ (CAIIB) ಪರೀಕ್ಷೆಗಳು.",
    interestTags: ["business", "helping-people"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Commercial bank counter banking officer counting cash and processing loan documents",
    smallFeeNote: createFeeNote("₹15,000 - ₹35,000/total", "₹೧೫,೦೦೦ - ₹೩೫,೦೦೦/ಒಟ್ಟು", "Bank sponsored programs available", "ಬ್ಯಾಂಕ್ ಪ್ರಾಯೋಜಿತ ಕೋರ್ಸ್‌ಗಳು ಲಭ್ಯ", "National Institute of Securities Markets (NISM) certified.", "ಸೆಬಿ ಮಾನ್ಯತೆ ಪಡೆದ ಎನ್‌ಐಎಸ್‌ಎಂ ಸರ್ಟಿಫಿಕೇಶನ್.", "BFSI Sector Skill Council of India", "https://bfsissc.com/"),
    entrancePortal: {
      name: "BFSI Sector Skill Council & IIBF",
      nameKn: "ಬಿಎಫ್‌ಎಸ್‌ಐ ಕೌನ್ಸಿಲ್ ಮತ್ತು ಐಐಬಿಎಫ್",
      url: "https://www.iibf.org.in/",
      note: "Official banking certification portal.",
      noteKn: "ಅಧಿಕೃತ ಬ್ಯಾಂಕಿಂಗ್ ಪ್ರಮಾಣಪತ್ರ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Commerce Pass", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th Commerce with interest in finance.", descKn: "ವಾಣಿಜ್ಯ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "BFSI Training / Degree", titleKn: "ಬ್ಯಾಂಕಿಂಗ್ ತರಬೇತಿ", desc: "Complete B.Com Banking or dedicated BFSI certificate program.", descKn: "ಬ್ಯಾಂಕಿಂಗ್ ತರಬೇತಿ ಅಥವಾ ಪದವಿ ಪ್ರವೇಶ." },
      { step: 3, title: "Clear NISM & IRDA Modules", titleKn: "ಎನ್‌ಐಎಸ್‌ಎಂ ಪರೀಕ್ಷೆಗಳು", desc: "Earn regulatory licenses for mutual fund and insurance advisory.", descKn: "ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಮತ್ತು ವಿಮೆ ಸಲಹಾ ಪರವಾನಗಿ ಪಡೆಯಿರಿ." },
      { step: 4, title: "Bank Campus Recruitment", titleKn: "ಬ್ಯಾಂಕ್ ನೇಮಕಾತಿ", desc: "Selected by commercial banks or FinTech payment aggregators.", descKn: "ಖಾಸಗಿ ಅಥವಾ ಸರ್ಕಾರಿ ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ನೇಮಕಾತಿ." },
      { step: 5, title: "Branch Manager / Credit Head", titleKn: "ಬ್ರಾಂಚ್ ಮ್ಯಾನೇಜರ್ ವೃತ್ತಿ", desc: "Advance through JAIIB/CAIIB promotions to lead bank branches.", descKn: "ಬ್ಯಾಂಕ್ ಬ್ರಾಂಚ್ ಮ್ಯಾನೇಜರ್ ಅಥವಾ ಕ್ರೆಡಿಟ್ ಮುಖ್ಯಸ್ಥರಾಗಿ ಮುನ್ನಡೆಯಿರಿ." }
    ],
    alternativeRoutes: [
      "Can prepare for IBPS / SBI PO & Clerical competitive examinations.",
      "Eligible for FinTech startup operations."
    ],
    alternativeRoutesKn: [
      "ಐಬಿಪಿಎಸ್ ಮತ್ತು ಎಸ್‌ಬಿಐ ಬ್ಯಾಂಕಿಂಗ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ನೇರ ಸಿದ್ಧತೆ.",
      "ಫಿನ್‌ಟೆಕ್ ಸ್ಟಾರ್ಟಪ್‌ಗಳಲ್ಲಿ ಉದ್ಯೋಗಾವಕಾಶ."
    ]
  },
  {
    id: "bvoc-retail-ecommerce",
    name: "B.Voc in E-Commerce & Retail Supply Chain",
    nameKn: "ಬಿ.ವೋಕ್ ಇ-ಕಾಮರ್ಸ್ & ರೀಟೇಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್",
    level: "after_12th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years (with multiple exit options: Diploma after Yr 1, Advanced Diploma after Yr 2)",
    durationKn: "೩ ವರ್ಷಗಳು (ಮಲ್ಟಿಪಲ್ ಎಕ್ಸಿಟ್ ಆಯ್ಕೆ ಸಹಿತ)",
    eligibility: "Pass in 10+2 / PU in Commerce / Arts / Science from recognized board.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via UUCMS",
    entranceExamKn: "ಯುಯುಸಿಎಂಎಸ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via UUCMS",
    entranceExamsKn: "ಯುಯುಸಿಎಂಎಸ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ",
    demandTag: "emerging",
    demandReason: "Karnataka's booming e-commerce warehouses (Amazon, Flipkart fulfillment hubs around Nelamangala/Hosur) hire logistics leads rapidly.",
    demandReasonKn: "ಬೆಂಗಳೂರಿನ ನೆಲಮಂಗಲ ಮತ್ತು ಹೊಸೂರು ವಲಯದ ಬೃಹತ್ ಇ-ಕಾಮರ್ಸ್ ವೇರ್‌ಹೌಸ್‌ಗಳಲ್ಲಿ ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಮತ್ತು ಇ-ಕಾಮರ್ಸ್ ತಜ್ಞರಿಗೆ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "UGC approved vocational degree in online catalog management, warehouse operations, inventory tracking, courier logistics, and digital consumer marketing.",
    overviewKn: "ಯುಜಿಸಿ ಮಾನ್ಯತೆ ಪಡೆದ ಕೋರ್ಸ್; ಇ-ಕಾಮರ್ಸ್ ಪೋರ್ಟಲ್ ನಿರ್ವಹಣೆ, ವೇರ್‌ಹೌಸ್ ಲಾಜಿಸ್ಟಿಕ್ಸ್, ಇನ್ವೆಂಟರಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಮಾರಾಟ ತಂತ್ರಜ್ಞಾನದ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "E-Commerce Business Models, Warehouse Management Systems (WMS), Supply Chain Logistics, Digital Marketing (SEO/Ads), Customer Relationship, Retail Merchandising.",
    whatYouStudyKn: "ಇ-ಕಾಮರ್ಸ್ ವ್ಯವಹಾರ ಮಾದರಿಗಳು, ವೇರ್‌ಹೌಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಲಾಜಿಸ್ಟಿಕ್ಸ್, ಡಿಜಿಟಲ್ ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ರೀಟೇಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್.",
    coreSubjects: "E-Commerce Platforms, Warehouse Logistics, Inventory Control, Digital Marketing, Retail Store Operations",
    coreSubjectsKn: "ಇ-ಕಾಮರ್ಸ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ಸ್, ವೇರ್‌ಹೌಸ್ ಲಾಜಿಸ್ಟಿಕ್ಸ್, ಇನ್ವೆಂಟರಿ ಕಂಟ್ರೋಲ್",
    jobsAfter: [
      "Warehouse Operations Supervisor in Flipkart, Amazon, Delhivery, Shadowfax",
      "E-Commerce Catalog Lead, Inventory Controller, Retail Store Floor Manager in Reliance, D-Mart"
    ],
    jobsAfterKn: [
      "ಅಮೆಜಾನ್, ಫ್ಲಿಪ್‌ಕಾರ್ಟ್ ಮತ್ತು ಡೆಲಿವರಿಯಲ್ಲಿ ವೇರ್‌ಹೌಸ್ ಆಪರೇಷನ್ಸ್ ಮ್ಯಾನೇಜರ್",
      "ಇ-ಕಾಮರ್ಸ್ ಕ್ಯಾಟಲಾಗ್ ಮ್ಯಾನೇಜರ್, ಡಿ-ಮಾರ್ಟ್ ಮತ್ತು ರಿಲಯನ್ಸ್‌ನಲ್ಲಿ ಸ್ಟೋರ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹2.8 - 4.8 LPA / Fast supervisory promotion",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೮ ಲಕ್ಷ / ಶೀಘ್ರ ಬಡ್ತಿ ಅವಕಾಶ",
    higherStudies: "M.Voc in Supply Chain, MBA Logistics, or Operations Management.",
    higherStudiesKn: "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಮತ್ತು ಸಪ್ಲೈ ಚೈನ್‌ನಲ್ಲಿ ಎಂಬಿಎ ಅಥವಾ ಎಂ.ವೋಕ್.",
    interestTags: ["business", "computers"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "E-commerce logistics warehouse package sorting conveyor operations",
    smallFeeNote: createFeeNote("₹8,000 - ₹20,000/yr (Govt / Autonomous)", "₹೮,೦೦೦ - ₹೨೦,೦೦೦/ವರ್ಷ", "Subsidized vocational degree", "ಯುಜಿಸಿ ಅನುದಾನಿತ ವೃತ್ತಿಪರ ಪದವಿ", "Includes industrial apprenticeship with stipend.", "ಕೈಗಾರಿಕಾ ತರಬೇತಿ ಮತ್ತು ಸ್ಟೈಫಂಡ್ ಒಳಗೊಂಡಿದೆ.", "University Grants Commission (UGC) B.Voc Guidelines", "https://www.ugc.gov.in/"),
    entrancePortal: {
      name: "Karnataka UUCMS Portal & Skill India",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ ಮತ್ತು ಸ್ಕಿಲ್ ಇಂಡಿಯಾ",
      url: "https://uucms.karnataka.gov.in/",
      note: "Centralized degree admissions.",
      noteKn: "ಪದವಿ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Examination Pass", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th from any stream.", descKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "B.Voc Enrollment", titleKn: "ಬಿ.ವೋಕ್ ಪ್ರವೇಶ", desc: "Apply for B.Voc in E-Commerce & Retail via UUCMS.", descKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "Industry Integrated Study", titleKn: "ಕೈಗಾರಿಕಾ ತರಬೇತಿ", desc: "60% practical on-the-job warehouse training and 40% academic theory.", descKn: "೬೦% ಪ್ರಾಯೋಗಿಕ ವೇರ್‌ಹೌಸ್ ಕೆಲಸ ಮತ್ತು ೪೦% ಅಧ್ಯಯನ." },
      { step: 4, title: "Stipend Internship", titleKn: "ಸ್ಟೈಫಂಡ್ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Gain live experience in supply chain dispatch and inventory forecasting.", descKn: "ಪ್ರಮುಖ ಇ-ಕಾಮರ್ಸ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಕಾರ್ಯಾನುಭವ." },
      { step: 5, title: "Warehouse Logistics Manager", titleKn: "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಮ್ಯಾನೇಜರ್", desc: "Lead fulfillment centers or manage independent retail franchises.", descKn: "ವೇರ್‌ಹೌಸ್ ಮ್ಯಾನೇಜರ್ ಆಗಿ ಅಥವಾ ಸ್ವಂತ ರೀಟೇಲ್ ಮಳಿಗೆ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can launch independent online seller store on Amazon / Flipkart marketplace.",
      "Eligible for MBA Supply Chain Management."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಇ-ಕಾಮರ್ಸ್ ಆನ್‌ಲೈನ್ ಸೆಲ್ಲರ್ ಉದ್ಯಮ ಆರಂಭಿಸಬಹುದು.",
      "ಸಪ್ಲೈ ಚೈನ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಎಂಬಿಎ ಪದವಿಗೆ ಮುಂದುವರಿಕೆ."
    ]
  }
];

console.log("Generating 12th Commerce courses. Total:", commerceCourses.length);
fs.writeFileSync(path.join(__dirname, 'commerce12th_courses.json'), JSON.stringify(commerceCourses, null, 2));
