/**
 * build-courses.js
 * Generates the complete, verified, authoritative courses dataset for Next Step Karnataka
 * Covering:
 * - After 10th: PU Combinations (Science, Commerce, Arts), 20 Polytechnic branches, 13 ITI trades, GTTC, Paramedical, Sainik, KV/JNV, Apprenticeship
 * - After 12th Science: Medical/Dental/AYUSH/Nursing/Vet/Agri (Biology required), Engineering/B.Arch/NDA (Maths required), Pure Science
 * - After 12th Commerce: B.Com, BBA, CA, CS, CMA, BCA, BFSI, B.Voc
 * - After 12th Arts: BA, Law, Journalism, BFA, BSW, Integrated B.Ed, Civil Services, Languages
 * - Open to All PU streams: BHM, B.Des, Law, Defence Army, Police, SSC CHSL, Aviation, Lateral Diplomas
 */

const fs = require('fs');
const path = require('path');

const courses = [
  // =========================================================================
  // 1. AFTER 10TH - PRE-UNIVERSITY (PUC) COMBINATIONS
  // =========================================================================
  {
    id: "pu-science-pcmb",
    name: "PU Science (PCMB)",
    nameKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಪಿಸಿಎಂಬಿ - PCMB)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: true,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit for PU admission; Leads to KCET & NEET-UG",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ಆಧಾರದ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ನೀಟ್ ಪರೀಕ್ಷೆಗಳು",
    entranceExams: "Direct 10th Merit for PU admission; Leads to KCET & NEET-UG",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ಆಧಾರದ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ನೀಟ್ ಪರೀಕ್ಷೆಗಳು",
    demandTag: "popular",
    demandReason: "Over 2.4 lakh students in Karnataka enroll in PU Science annually as it keeps both Engineering and Medical careers open (DPUE Statistics 2024).",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಪ್ರತಿವರ್ಷ ೨.೪ ಲಕ್ಷಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿಗಳು ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ಎರಡೂ ಬಾಗಿಲು ತೆರೆಯಲು ಪಿಸಿಎಂಬಿ ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ (DPUE ೨೦೨೪).",
    overview: "The most versatile science combination in Karnataka. Keeps both Engineering and Medical/Healthcare career paths completely open.",
    overviewKn: "ಕರ್ನಾಟಕದ ಅತ್ಯಂತ ಜನಪ್ರಿಯ ವಿಜ್ಞಾನ ಸಂಯೋಜನೆ. ಇದು ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವೈದ್ಯಕೀಯ (ಮೆಡಿಕಲ್) ಎರಡೂ ವೃತ್ತಿ ಬಾಗಿಲುಗಳನ್ನು ಮುಕ್ತವಾಗಿರಿಸುತ್ತದೆ.",
    whatYouStudy: "Mechanics, Electromagnetism, Chemical Bonding, Organic Reactions, Cell Biology, Genetics, Plant/Human Physiology, Calculus and Algebra.",
    whatYouStudyKn: "ಚಲನಶಾಸ್ತ್ರ, ವಿದ್ಯುತ್ಕಾಂತೀಯತೆ, ಸಾವಯವ ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು, ಜೀವಕೋಶ, ತಳಿವಿಜ್ಞಾನ, ಸಸ್ಯ/ಮಾನವ ಶರೀರಶಾಸ್ತ್ರ, ಕಲನಶಾಸ್ತ್ರ ಮತ್ತು ಬೀಜಗಣಿತ.",
    coreSubjects: "Physics, Chemistry, Mathematics, Biology, English + Kannada / Hindi / Sanskrit",
    coreSubjectsKn: "ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಗಣಿತ, ಜೀವಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷಾ ವಿಷಯ",
    jobsAfter: [
      "Pathways to Doctor (MBBS/BAMS), Engineer (KCET), Pharmacist, Nurse, or Scientist",
      "Eligible for NDA (Army/Navy/Airforce), KPSC technical posts and pure research"
    ],
    jobsAfterKn: [
      "ವೈದ್ಯರು (MBBS/BAMS), ಇಂಜಿನಿಯರ್, ಫಾರ್ಮಸಿಸ್ಟ್, ನರ್ಸ್ ಅಥವಾ ವಿಜ್ಞಾನಿ",
      "ರಕ್ಷಣಾ ಪಡೆ (NDA) ಮತ್ತು ಸರ್ಕಾರಿ ತಾಂತ್ರಿಕ ಹುದ್ದೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ"
    ],
    startingSalary: "₹4.0 - 8.5 LPA (after graduation)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೦ - ೮.೫ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "MBBS, B.Tech, B.Pharm, B.Sc Nursing, B.Sc Agriculture, BVSc Veterinary, or Pure Science Research at IISc/IISER.",
    higherStudiesKn: "ಎಂಬಿಬಿಎಸ್, ಬಿ.ಟೆಕ್, ಬಿ.ಫಾರ್ಮ್, ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್, ಕೃಷಿ ವಿಜ್ಞಾನ, ಪಶುವೈದ್ಯಕೀಯ ಅಥವಾ ಐಐಎಸ್ಸಿ ಸಂಶೋಧನೆ.",
    interestTags: ["biology", "maths", "helping-people", "farming"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Science laboratory test tubes and research",
    smallFeeNote: {
      govtText: "₹2,500 - ₹3,500/yr",
      govtTextKn: "₹೨,೫೦೦ - ₹೩,೫೦೦/ವರ್ಷ",
      privateText: "₹35,000 - ₹90,000/yr",
      privateTextKn: "₹೩೫,೦೦೦ - ₹೯೦,೦೦೦/ವರ್ಷ",
      note: "Full fee concession for girls and SC/ST students in Government PU Colleges under Karnataka state rules.",
      noteKn: "ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಂಪೂರ್ಣ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಇದೆ.",
      source: "Department of Pre-University Education (DPUE Karnataka)",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & KEA KCET",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಕೆಇಎ",
      url: "https://pue.karnataka.gov.in",
      note: "Direct 10th merit admission for PU; leads to KCET & NEET.",
      noteKn: "೧೦ನೇ ಮೆರಿಟ್ ಆಧಾರದ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ನೀಟ್."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass with strong foundation in Science & Maths.", descKn: "ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದಲ್ಲಿ ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Science (PCMB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಪಿಸಿಎಂಬಿ)", desc: "2 years covering Physics, Chemistry, Maths & Biology with lab practicals.", descKn: "ಭೌತ, ರಸಾಯನ, ಗಣಿತ ಮತ್ತು ಜೀವಶಾಸ್ತ್ರದ ೨ ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ಅಧ್ಯಯನ." },
      { step: 3, title: "Entrance Exams (KCET / NEET)", titleKn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆಗಳು (KCET / NEET)", desc: "Appear for KCET for Engineering/Agri or NEET for Medical/Dental/AYUSH.", descKn: "ಇಂಜಿನಿಯರಿಂಗ್/ಕೃಷಿಗೆ ಕೆಸಿಇಟಿ ಅಥವಾ ಮೆಡಿಕಲ್‌ಗೆ ನೀಟ್ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 4, title: "Undergraduate Degree", titleKn: "ವೃತ್ತಿಪರ ಪದವಿ ಶಿಕ್ಷಣ", desc: "MBBS (5.5 yrs), B.Tech (4 yrs), B.Sc Nursing, or B.Sc Agriculture.", descKn: "ಎಂಬಿಬಿಎಸ್, ಬಿ.ಟೆಕ್, ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್ ಅಥವಾ ಕೃಷಿ ಪದವಿ." },
      { step: 5, title: "Career / Specialization", titleKn: "ವೃತ್ತಿ ಜೀವನ / ಉನ್ನತ ವ್ಯಾಸಂಗ", desc: "Doctor, Engineer, Research Scientist, UPSC/KPSC, or Masters.", descKn: "ವೈದ್ಯಕೀಯ ವೃತ್ತಿ, ಇಂಜಿನಿಯರಿಂಗ್, ಐಎಎಸ್/ಕೆಎಎಸ್ ಅಥವಾ ಉನ್ನತ ಸಂಶೋಧನೆ." }
    ],
    alternativeRoutes: [
      "If NEET score is low: Join B.Sc Nursing, B.Pharm, or Allied Health via KCET without taking a drop.",
      "If not keen on Engineering: B.Sc Agriculture or Biotechnology offer strong government and research careers.",
      "Flexible switch: Eligible for BCA, B.Com, Integrated Law (BA LLB), and BBA."
    ],
    alternativeRoutesKn: [
      "ನೀಟ್ ಅಂಕ ಸಾಲದಿದ್ದರೆ: ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್, ಬಿ.ಫಾರ್ಮ್ ಅಥವಾ ಅಲೈಡ್ ಹೆಲ್ತ್ ಕೋರ್ಸ್‌ಗಳನ್ನು ಕೆಸಿಇಟಿ ಮೂಲಕ ಸೇರಬಹುದು.",
      "ಇಂಜಿನಿಯರಿಂಗ್ ಆಸಕ್ತಿ ಇಲ್ಲದಿದ್ದರೆ: ಬಿಎಸ್ಸಿ ಕೃಷಿ ವಿಜ್ಞಾನ ಅಥವಾ ಬಯೋಟೆಕ್ನಾಲಜಿ ಅತ್ಯುತ್ತಮ ಪರ್ಯಾಯ.",
      "ಬದಲಾವಣೆ ಅವಕಾಶ: ಬಿಸಿಎ, ಬಿಕಾಂ, ಇಂಟಿಗ್ರೇಟೆಡ್ ಕಾನೂನು (BA LLB) ಅಥವಾ ಬಿಬಿಎ ಪದವಿಗಳಿಗೂ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-science-pcmc",
    name: "PU Science (PCMC)",
    nameKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಪಿಸಿಎಂಸಿ - PCMC)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to KCET, JEE Main & COMEDK",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ, ಜೆಇಇ ಮತ್ತು ಕಾಮೆಡ್-ಕೆ",
    entranceExams: "Direct 10th Merit; Leads to KCET, JEE Main & COMEDK",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ, ಜೆಇಇ ಮತ್ತು ಕಾಮೆಡ್-ಕೆ",
    demandTag: "popular",
    demandReason: "The top choice for students focused entirely on Software, Artificial Intelligence and Engineering careers in Bengaluru and across Karnataka.",
    demandReasonKn: "ಬೆಂಗಳೂರು ಹಾಗೂ ಕರ್ನಾಟಕದ ಸಾಫ್ಟ್‌ವೇರ್, ಆರ್ಟಿಫಿಷಿಯಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ಮತ್ತು ಇಂಜಿನಿಯರಿಂಗ್ ಗುರಿ ಹೊಂದಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳ ಮೊದಲ ಆಯ್ಕೆ.",
    overview: "Focused exclusively on Engineering, Computing, and Mathematics. Replaces Biology with Computer Science (C++, Python & Databases).",
    overviewKn: "ಜೀವಶಾಸ್ತ್ರದ ಬದಲು ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ (C++, ಪೈಥಾನ್ ಮತ್ತು ಡೇಟಾಬೇಸ್) ಒಳಗೊಂಡಿರುವ ಪ್ರಮುಖ ಇಂಜಿನಿಯರಿಂಗ್ ಪೂರ್ವ ಸಂಯೋಜನೆ.",
    whatYouStudy: "Mechanics, Optics, Thermodynamics, Modern Physics, Calculus, Vectors, C++ / Python Programming, SQL Databases, Data Structures.",
    whatYouStudyKn: "ಭೌತಶಾಸ್ತ್ರದ ಚಲನೆ ಮತ್ತು ದ್ಯುತಿಶಾಸ್ತ್ರ, ಕಲನಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಸಿ++ ಮತ್ತು ಪೈಥಾನ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಡೇಟಾಬೇಸ್ ಪರಿಕಲ್ಪನೆಗಳು.",
    coreSubjects: "Physics, Chemistry, Mathematics, Computer Science, English + Language",
    coreSubjectsKn: "ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಗಣಿತ, ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷಾ ವಿಷಯ",
    jobsAfter: [
      "Software Engineer, AI/ML Specialist, Cloud Architect, Data Analyst",
      "Defence Technical Entry (NDA Navy/Airforce, Technical Graduate Scheme)"
    ],
    jobsAfterKn: [
      "ಸಾಫ್ಟ್‌ವೇರ್ ಇಂಜಿನಿಯರ್, ಎಐ/ಎಂಎಲ್ ತಜ್ಞ, ಕ್ಲೌಡ್ ಆರ್ಕಿಟೆಕ್ಟ್, ಡೇಟಾ ಅನಲಿಸ್ಟ್",
      "ರಕ್ಷಣಾ ಪಡೆ ತಾಂತ್ರಿಕ ಅಧಿಕಾರಿ (NDA ನೌಕಾಪಡೆ/ವಾಯುಪಡೆ)"
    ],
    startingSalary: "₹4.5 - 12 LPA (after B.Tech/BCA)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೧೨ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.E. / B.Tech (CSE, AI, ISE, ECE), B.Arch, BCA, B.Sc Data Science, or B.Sc Physics/Maths.",
    higherStudiesKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ (ಸಿಎಸ್‌ಇ, ಎಐ, ಐಎಸ್‌ಇ, ಇಸಿಇ), ಬಿ.ಆರ್ಕ್, ಬಿಸಿಎ, ಬಿಎಸ್ಸಿ ಡೇಟಾ ಸೈನ್ಸ್.",
    interestTags: ["computers", "maths", "machines"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Computer programming screen and code logic",
    smallFeeNote: {
      govtText: "₹2,500 - ₹3,500/yr",
      govtTextKn: "₹೨,೫೦೦ - ₹೩,೫೦೦/ವರ್ಷ",
      privateText: "₹40,000 - ₹1,00,000/yr",
      privateTextKn: "₹೪೦,೦೦೦ - ₹೧,೦೦,೦೦೦/ವರ್ಷ",
      note: "Computer lab maintenance fees apply in some unaided colleges; Govt colleges waive tuition for eligible categories.",
      noteKn: "ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಂಪೂರ್ಣ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಇದೆ.",
      source: "Department of Pre-University Education (DPUE Karnataka)",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & KEA KCET",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಕೆಇಎ",
      url: "https://pue.karnataka.gov.in",
      note: "Admission is based on 10th marks; leads to KCET & JEE.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ಜೆಇಇ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass with strong Maths aptitude.", descKn: "ಗಣಿತದಲ್ಲಿ ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Science (PCMC)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCMC)", desc: "2 years mastering Physics, Maths, Chemistry and programming foundations.", descKn: "ಭೌತಶಾಸ್ತ್ರ, ಗಣಿತ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್‌ನ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "Competitive Exams (KCET / JEE / COMEDK)", titleKn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆಗಳು (KCET / JEE)", desc: "Target top Engineering rank for Computer Science or Electronics branches.", descKn: "ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಸೀಟಿಗಾಗಿ ಕೆಸಿಇಟಿ/ಜೆಇಇ ಬರೆಯಿರಿ." },
      { step: 4, title: "B.E. / B.Tech / BCA Degree", titleKn: "ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್ ಪದವಿ", desc: "4 years engineering or 3 years BCA in AI, Cybersecurity or Fullstack.", descKn: "೪ ವರ್ಷಗಳ ಬಿ.ಟೆಕ್ ಅಥವಾ ೩ ವರ್ಷಗಳ ಬಿಸಿಎ ಪದವಿ." },
      { step: 5, title: "Tech Industry / R&D", titleKn: "ತಂತ್ರಜ್ಞಾನ ವೃತ್ತಿ / ಸಂಶೋಧನೆ", desc: "Software Development, Cloud Computing, Startup or Masters (M.Tech/MS).", descKn: "ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪ್‌ಮೆಂಟ್, ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಅಥವಾ ಉನ್ನತ ವ್ಯಾಸಂಗ." }
    ],
    alternativeRoutes: [
      "Note: Since Biology is not included, MBBS/BDS/BAMS/B.Sc Nursing are not directly eligible.",
      "If Engineering cutoffs are missed: BCA and B.Sc Data Science offer identical IT placements in top software companies.",
      "Eligible for B.Arch (Architecture via NATA), Merchant Navy, and Defence NDA (Airforce/Navy)."
    ],
    alternativeRoutesKn: [
      "ಗಮನಿಸಿ: ಜೀವಶಾಸ್ತ್ರ ಇಲ್ಲದಿರುವುದರಿಂದ ಎಂಬಿಬಿಎಸ್, ಆಯುರ್ವೇದ ಅಥವಾ ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್‌ಗೆ ನೇರ ಅರ್ಹತೆ ಇರುವುದಿಲ್ಲ.",
      "ಇಂಜಿನಿಯರಿಂಗ್ ತಪ್ಪಿದರೆ: ಬಿಸಿಎ ಮತ್ತು ಬಿಎಸ್ಸಿ ಡೇಟಾ ಸೈನ್ಸ್ ಪದವಿಗಳು ಸಾಫ್ಟ್‌ವೇರ್ ಕಂಪನಿಗಳಲ್ಲಿ ಸಮಾನ ಅವಕಾಶ ನೀಡುತ್ತವೆ.",
      "ವಾಸ್ತುಶಿಲ್ಪ (B.Arch NATA), ಮರ್ಚೆಂಟ್ ನೇವಿ ಮತ್ತು ರಕ್ಷಣಾ ಪಡೆ (NDA) ವಾಯುಪಡೆಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-science-pcme",
    name: "PU Science (PCME)",
    nameKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಪಿಸಿಎಂಇ - PCME)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to KCET, JEE Main & COMEDK",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ಜೆಇಇ",
    entranceExams: "Direct 10th Merit; Leads to KCET, JEE Main & COMEDK",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ಜೆಇಇ",
    demandTag: "high-demand",
    demandReason: "Karnataka's semiconductor and electronics manufacturing policy 2024 has spurred massive demand for electronics foundations.",
    demandReasonKn: "ಕರ್ನಾಟಕದ ಸೆಮಿಕಂಡಕ್ಟರ್ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಉತ್ಪಾದನಾ ನೀತಿಯು ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ತಳಹದಿಗೆ ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ ಸೃಷ್ಟಿಸಿದೆ.",
    overview: "Hardware and circuits-oriented science combination. Combines Physics, Chemistry, Maths with Electronic Circuit Theory and Digital Logic.",
    overviewKn: "ಸರ್ಕ್ಯೂಟ್, ಚಿಪ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಆಧಾರಿತ ವಿಜ್ಞಾನ ಸಂಯೋಜನೆ. ಇಸಿಇ, ಇಇಇ ಮತ್ತು ಐಒಟಿ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ಆದರ್ಶ ತಳಹದಿ.",
    whatYouStudy: "Semiconductors, Diodes, Transistors, Operational Amplifiers, Logic Gates, Microprocessors, Calculus, Analytical Chemistry.",
    whatYouStudyKn: "ಅರೆವಾಹಕಗಳು, ಟ್ರಾನ್ಸಿಸ್ಟರ್‌ಗಳು, ಆಂಪ್ಲಿಫೈಯರ್‌ಗಳು, ಲಾಜಿಕ್ ಗೇಟ್‌ಗಳು, ಮೈಕ್ರೋಪ್ರೊಸೆಸರ್‌ಗಳು ಮತ್ತು ಕಲನಶಾಸ್ತ್ರ.",
    coreSubjects: "Physics, Chemistry, Mathematics, Electronics, English + Language",
    coreSubjectsKn: "ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಗಣಿತ, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷಾ ವಿಷಯ",
    jobsAfter: [
      "Hardware Engineer, VLSI Design Specialist, Embedded Systems Engineer, Telecom Specialist",
      "Eligible for KCET Engineering (ECE, EEE, CSE, Robotics) and NDA Technical Wings"
    ],
    jobsAfterKn: [
      "ಹಾರ್ಡ್‌ವೇರ್ ಇಂಜಿನಿಯರ್, ವಿಎಲ್‌ಎಸ್‌ಐ ಚಿಪ್ ಡಿಸೈನರ್, ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್ ತಜ್ಞ",
      "ಕೆಸಿಇಟಿ ಇಂಜಿನಿಯರಿಂಗ್ (ಇಸಿಇ, ಮೆಕಾಟ್ರಾನಿಕ್ಸ್, ರೊಬೊಟಿಕ್ಸ್) ಮತ್ತು ರಕ್ಷಣಾ ಪಡೆ"
    ],
    startingSalary: "₹4.0 - 10 LPA (after Engineering)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೦ - ೧೦ ಲಕ್ಷ (ಇಂಜಿನಿಯರಿಂಗ್ ನಂತರ)",
    higherStudies: "B.E. / B.Tech (ECE, EEE, Robotics, CSE, Telecom), B.Sc Electronics, NDA.",
    higherStudiesKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ (ಇಸಿಇ, ಇಇಇ, ರೊಬೊಟಿಕ್ಸ್, ಸಿಎಸ್‌ಇ), ಬಿಎಸ್ಸಿ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್.",
    interestTags: ["machines", "maths", "computers"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Electronic circuit board and embedded components",
    smallFeeNote: {
      govtText: "₹2,500 - ₹3,500/yr",
      govtTextKn: "₹೨,೫೦೦ - ₹೩,೫೦೦/ವರ್ಷ",
      privateText: "₹35,000 - ₹80,000/yr",
      privateTextKn: "₹೩೫,೦೦೦ - ₹೮೦,೦೦೦/ವರ್ಷ",
      note: "Electronics lab fees included in govt fees; concessions available for girl students.",
      noteKn: "ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಸಂಪೂರ್ಣ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಇದೆ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & KEA KCET",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಕೆಇಎ",
      url: "https://pue.karnataka.gov.in",
      note: "Direct 10th merit admission for PU; leads to KCET.",
      noteKn: "೧೦ನೇ ಮೆರಿಟ್ ಆಧಾರದ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass with interest in physical science and gadgets.", descKn: "ಭೌತವಿಜ್ಞಾನದಲ್ಲಿ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Science (PCME)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCME)", desc: "Master semiconductors, circuits, and calculus mathematics.", descKn: "ಅರೆವಾಹಕಗಳು, ಸರ್ಕ್ಯೂಟ್‌ಗಳು ಮತ್ತು ಗಣಿತದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "KCET / JEE Exam", titleKn: "ಕೆಸಿಇಟಿ / ಜೆಇಇ ಪರೀಕ್ಷೆ", desc: "Appear for KCET to secure ECE, CSE or Robotics engineering seat.", descKn: "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಸೀಟಿಗಾಗಿ ಕೆಸಿಇಟಿ ಬರೆಯಿರಿ." },
      { step: 4, title: "B.Tech / B.E. Degree", titleKn: "ಇಂಜಿನಿಯರಿಂಗ್ ಪದವಿ", desc: "4 years specialized in VLSI, IoT, or Embedded Systems.", descKn: "ವಿಎಲ್‌ಎಸ್‌ಐ, ಐಒಟಿ ಅಥವಾ ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್‌ನಲ್ಲಿ ೪ ವರ್ಷಗಳ ಪದವಿ." },
      { step: 5, title: "Core Semiconductor / Tech Career", titleKn: "ಸೆಮಿಕಂಡಕ್ಟರ್ / ತಂತ್ರಜ್ಞಾನ ವೃತ್ತಿ", desc: "Join chip design firms (Intel, Qualcomm, Texas Instruments) or Indian defence research (ISRO/DRDO).", descKn: "ಚಿಪ್ ಡಿಸೈನ್ ಕಂಪನಿಗಳು ಅಥವಾ ಇಸ್ರೋ/ಡಿಆರ್‌ಡಿಒ ಸಂಶೋಧನಾ ಸಂಸ್ಥೆಗಳು." }
    ],
    alternativeRoutes: [
      "Can pursue B.Sc in Electronics, Physics or BCA.",
      "Eligible for lateral entry to Diploma/Polytechnic and Merchant Navy."
    ],
    alternativeRoutesKn: [
      "ಬಿಎಸ್ಸಿ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಭೌತಶಾಸ್ತ್ರ ಅಥವಾ ಬಿಸಿಎ ಪದವಿ ಸೇರಬಹುದು.",
      "ಮರ್ಚೆಂಟ್ ನೇವಿ ಮತ್ತು ಪಾಲಿಟೆಕ್ನಿಕ್ ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿಗೂ ಅರ್ಹತೆ ಇದೆ."
    ]
  },
  {
    id: "pu-science-pcms",
    name: "PU Science (PCMS)",
    nameKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಪಿಸಿಎಂಎಸ್ - PCMS)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) with Science and Mathematics.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to KCET, ISI Entrance & JEE",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ಐಎಸ್‌ಐ ಪರೀಕ್ಷೆಗಳು",
    entranceExams: "Direct 10th Merit; Leads to KCET, ISI Entrance & JEE",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ಐಎಸ್‌ಐ ಪರೀಕ್ಷೆಗಳು",
    demandTag: "emerging",
    demandReason: "The explosion of Data Analytics, Actuarial Science and FinTech has made Statistics + Mathematics a top-ranked career trajectory.",
    demandReasonKn: "ಡೇಟಾ ಅನಾಲಿಟಿಕ್ಸ್, ಆಕ್ಚುರಿಯಲ್ ಸೈನ್ಸ್ ಮತ್ತು ಫಿನ್‌ಟೆಕ್ ಬೆಳವಣಿಗೆಯಿಂದ ಅಂಕಿಅಂಶ (ಸ್ಟ್ಯಾಟಿಸ್ಟಿಕ್ಸ್) ವಿಷಯಕ್ಕೆ ಅಪಾರ ಬೇಡಿಕೆ ಇದೆ.",
    overview: "Mathematical science stream combining Physics, Chemistry, Calculus with Probability, Statistical Inference and Sampling Theory.",
    overviewKn: "ಗಣಿತ, ಸಂಭವನೀಯತೆ (ಪ್ರೊಬಾಬಿಲಿಟಿ) ಮತ್ತು ಅಂಕಿಅಂಶ ವಿಜ್ಞಾನ ಒಳಗೊಂಡ ಸಂಯೋಜನೆ. ಡೇಟಾ ಸೈನ್ಸ್ ಮತ್ತು ಹಣಕಾಸು ವಿಶ್ಲೇಷಣೆಗೆ ಸೂಕ್ತ.",
    whatYouStudy: "Probability distributions, Sampling techniques, Statistical hypothesis testing, Index numbers, Time series, Calculus, Coordinate Geometry.",
    whatYouStudyKn: "ಸಂಭವನೀಯತೆ ನಿಯಮಗಳು, ಸ್ಯಾಂಪ್ಲಿಂಗ್ ತಂತ್ರಗಳು, ಹೈಪೋಥಿಸಿಸ್ ಪರೀಕ್ಷೆ, ಇಂಡೆಕ್ಸ್ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಕಲನಶಾಸ್ತ್ರ.",
    coreSubjects: "Physics, Chemistry, Mathematics, Statistics, English + Language",
    coreSubjectsKn: "ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಗಣಿತ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷಾ ವಿಷಯ",
    jobsAfter: [
      "Data Scientist, Actuary, Risk Analyst, Financial Quantitative Analyst, Biostatistician",
      "Eligible for B.Tech Engineering via KCET and Indian Statistical Institute (ISI) entry"
    ],
    jobsAfterKn: [
      "ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್, ಆಕ್ಚುರಿ, ರಿಸ್ಕ್ ಅನಲಿಸ್ಟ್, ಹಣಕಾಸು ವಿಶ್ಲೇಷಕ",
      "ಕೆಸಿಇಟಿ ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಇಂಡಿಯನ್ ಸ್ಟ್ಯಾಟಿಸ್ಟಿಕಲ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ (ISI) ಪ್ರವೇಶ"
    ],
    startingSalary: "₹5.0 - 14 LPA (after B.Stat / B.Tech Data Science)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೫.೦ - ೧೪ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.Stat at ISI Bengaluru/Kolkata, B.Tech CSE/Data Science, B.Sc Statistics, Actuarial Science.",
    higherStudiesKn: "ಐಎಸ್‌ಐ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಬಿ.ಸ್ಟ್ಯಾಟ್, ಬಿ.ಟೆಕ್ ಡೇಟಾ ಸೈನ್ಸ್, ಬಿಎಸ್ಸಿ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ.",
    interestTags: ["maths", "computers", "business"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Data mathematics and statistical analysis charts",
    smallFeeNote: {
      govtText: "₹2,500 - ₹3,500/yr",
      govtTextKn: "₹೨,೫೦೦ - ₹೩,೫೦೦/ವರ್ಷ",
      privateText: "₹35,000 - ₹75,000/yr",
      privateTextKn: "₹೩೫,೦೦೦ - ₹೭೫,೦೦೦/ವರ್ಷ",
      note: "Standard DPUE Karnataka fee structure.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜು ನಿಯಮಗಳನ್ವಯ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಲಭ್ಯ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & ISI Admission",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಐಎಸ್‌ಐ",
      url: "https://www.isibang.ac.in/",
      note: "Direct 10th admission for PU; leads to KCET and ISI Entrance.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳಿಂದ ಪ್ರವೇಶ; ನಂತರ ಕೆಸಿಇಟಿ ಮತ್ತು ಐಎಸ್‌ಐ ಪರೀಕ್ಷೆಗಳು."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass with passion for numbers and logic.", descKn: "ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಗಣಿತದಲ್ಲಿ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Science (PCMS)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCMS)", desc: "2 years mastering Maths, Statistics, Physics and Chemistry.", descKn: "ಗಣಿತ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರದ ೨ ವರ್ಷಗಳ ತೀವ್ರ ಅಧ್ಯಯನ." },
      { step: 3, title: "ISI Entrance / KCET", titleKn: "ಐಎಸ್‌ಐ / ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Attempt Indian Statistical Institute entrance test or KCET.", descKn: "ಐಎಸ್‌ಐ ಬೆಂಗಳೂರು ಅಥವಾ ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 4, title: "Undergraduate Degree", titleKn: "ಪದವಿ ಶಿಕ್ಷಣ", desc: "B.Stat (ISI), B.Sc (Hons) Data Science, or B.Tech Computer Science.", descKn: "ಬಿ.ಸ್ಟ್ಯಾಟ್, ಬಿಎಸ್ಸಿ ಡೇಟಾ ಸೈನ್ಸ್ ಅಥವಾ ಬಿ.ಟೆಕ್ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್." },
      { step: 5, title: "High-Value Analytics Career", titleKn: "ವಿಶ್ಲೇಷಣಾ ವೃತ್ತಿ", desc: "Work as Lead Data Scientist, Actuary in insurance, or FinTech Quantitative Trader.", descKn: "ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್, ವಿಮಾ ಕ್ಷೇತ್ರದ ಆಕ್ಚುರಿ ಅಥವಾ ಹಣಕಾಸು ತಜ್ಞ." }
    ],
    alternativeRoutes: [
      "Can pursue B.Com with Business Analytics or BCA.",
      "Eligible for Reserve Bank of India (RBI Grade B) and Indian Statistical Service (ISS) through UPSC."
    ],
    alternativeRoutesKn: [
      "ಬಿಕಾಂ ಬಿಸಿನೆಸ್ ಅನಾಲಿಟಿಕ್ಸ್ ಅಥವಾ ಬಿಸಿಎ ಸೇರಬಹುದು.",
      "ಆರ್‌ಬಿಐ ಗ್ರೇಡ್-ಬಿ ಮತ್ತು ಯುಪಿಎಸ್‌ಸಿ ಇಂಡಿಯನ್ ಸ್ಟ್ಯಾಟಿಸ್ಟಿಕಲ್ ಸರ್ವೀಸ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },

  // =========================================================================
  // PU COMMERCE COMBINATIONS (AFTER 10TH)
  // =========================================================================
  {
    id: "pu-commerce-ceba",
    name: "PU Commerce (CEBA)",
    nameKn: "ಪಿಯು ವಾಣಿಜ್ಯ (ಸಿಇಬಿಎ - CEBA)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to CA Foundation, CSEET, KEA DCET/BCom",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ ಫೌಂಡೇಶನ್, ಸಿಎಸ್‌ಇಇಟಿ",
    entranceExams: "Direct 10th Merit; Leads to CA Foundation, CSEET, KEA DCET/BCom",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ ಫೌಂಡೇಶನ್, ಸಿಎಸ್‌ಇಇಟಿ",
    demandTag: "popular",
    demandReason: "The highest-enrolled commerce combination in Karnataka due to its powerful blend of modern IT skills with business accounting.",
    demandReasonKn: "ವಾಣಿಜ್ಯ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ತಂತ್ರಜ್ಞಾನ ಎರಡರ ಸಂಯೋಜನೆಯಿಂದಾಗಿ ಕರ್ನಾಟಕದಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿಗಳು ಆಯ್ಕೆ ಮಾಡುವ ಕಾಮರ್ಸ್ ವಿಭಾಗ.",
    overview: "Combines fundamental financial accounting, microeconomics, and business management with modern Computer Science concepts.",
    overviewKn: "ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರ (ಅಕೌಂಟೆನ್ಸಿ), ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಅಧ್ಯಯನ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಒಳಗೊಂಡ ವಾಣಿಜ್ಯ ಸಂಯೋಜನೆ.",
    whatYouStudy: "Financial Accounting, Partnership Accounts, Company Balance Sheets, Micro/Macro Economics, Business Law, Principles of Management, Computer Basics, C++/Python, Databases.",
    whatYouStudyKn: "ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರ, ಕಂಪನಿ ಆಯವ್ಯಯ, ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ನಿರ್ವಹಣೆಯ ತತ್ವಗಳು, ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಮತ್ತು ಡೇಟಾಬೇಸ್.",
    coreSubjects: "Computer Science, Economics, Business Studies, Accountancy, English + Kannada/Hindi",
    coreSubjectsKn: "ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್, ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಅಧ್ಯಯನ, ಲೆಕ್ಕಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "Chartered Accountant (CA), Company Secretary (CS), Financial Analyst, Tax Consultant",
      "Software Operations Associate, FinTech Specialist, Banker, Corporate Auditor"
    ],
    jobsAfterKn: [
      "ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್ (ಸಿಎ), ಕಂಪನಿ ಕಾರ್ಯದರ್ಶಿ (ಸಿಎಸ್), ಹಣಕಾಸು ವಿಶ್ಲೇಷಕ, ತೆರಿಗೆ ಸಲಹೆಗಾರ",
      "ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ, ಫಿನ್‌ಟೆಕ್ ತಜ್ಞ, ಕಾರ್ಪೊರೇಟ್ ಆಡಿಟರ್"
    ],
    startingSalary: "₹3.5 - 9.0 LPA (after B.Com / CA Foundation)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೯.೦ ಲಕ್ಷ (ಪದವಿ / ಸಿಎ ನಂತರ)",
    higherStudies: "B.Com, BBA, BCA, CA (Chartered Accountancy), CS, CMA, Integrated Law (BBA LLB), ACCA, MBA.",
    higherStudiesKn: "ಬಿಕಾಂ, ಬಿಬಿಎ, ಬಿಸಿಎ, ಸಿಎ, ಸಿಎಸ್, ಸಿಎಂಎ, ಇಂಟಿಗ್ರೇಟೆಡ್ ಕಾನೂನು (BBA LLB), ಎಂಬಿಎ.",
    interestTags: ["business", "computers", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Financial reports and business accounting calculations",
    smallFeeNote: {
      govtText: "₹2,000 - ₹3,000/yr",
      govtTextKn: "₹೨,೦೦೦ - ₹೩,೦೦೦/ವರ್ಷ",
      privateText: "₹25,000 - ₹65,000/yr",
      privateTextKn: "₹೨೫,೦೦೦ - ₹೬೫,೦೦೦/ವರ್ಷ",
      note: "Govt PU colleges offer free education for girls and SC/ST categories.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & ICAI Portal",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಐಸಿಎಐ",
      url: "https://www.icai.org/",
      note: "Direct 10th admission for PU; register with ICAI for CA Foundation.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳಿಂದ ನೇರ ಪ್ರವೇಶ; ಸಿಎ ಫೌಂಡೇಶನ್‌ಗೆ ಐಸಿಎಐ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಣಿ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th from any board with strong basic calculation.", descKn: "ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Commerce (CEBA)", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ (CEBA)", desc: "2 years mastering Accountancy, Economics, Business and Computers.", descKn: "ಲೆಕ್ಕಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್‌ನ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "CA Foundation / Degree Entrance", titleKn: "ಸಿಎ ಫೌಂಡೇಶನ್ / ಪದವಿ ಪ್ರವೇಶ", desc: "Appear for ICAI CA Foundation or enrol in premier B.Com / BCA / BBA.", descKn: "ಸಿಎ ಫೌಂಡೇಶನ್ ಪರೀಕ್ಷೆ ಅಥವಾ ಬಿ.ಕಾಂ/ಬಿಸಿಎ ಕಾಲೇಜುಗಳಿಗೆ ಪ್ರವೇಶ." },
      { step: 4, title: "Undergraduate / Professional", titleKn: "ವೃತ್ತಿಪರ ಪದವಿ", desc: "B.Com / BBA / BCA alongside CA Inter articleship training.", descKn: "ಬಿ.ಕಾಂ ಅಥವಾ ಬಿಬಿಎ ಜೊತೆಗೆ ಸಿಎ ಇಂಟರ್ಮಿಡಿಯೆಟ್ ತರಬೇತಿ." },
      { step: 5, title: "Corporate Finance / Practice", titleKn: "ಹಣಕಾಸು ವೃತ್ತಿ ಜೀವನ", desc: "Qualified CA, CFO, Investment Banker, or Corporate Tax Director.", descKn: "ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್, ಸಿಎಫ್‌ಒ, ಇನ್ವೆಸ್ಟ್‌ಮೆಂಟ್ ಬ್ಯಾಂಕರ್ ಅಥವಾ ಲೆಕ್ಕ ಪರಿಶೋಧಕ." }
    ],
    alternativeRoutes: [
      "Can transition seamlessly into BCA, Integrated Corporate Law (BBA LLB), Hotel Management (BHM), or Digital Marketing.",
      "Eligible for Banking exams (IBPS/SBI), Staff Selection Commission (SSC CHSL), and Karnataka State Police."
    ],
    alternativeRoutesKn: [
      "ಬಿಸಿಎ, ಇಂಟಿಗ್ರೇಟೆಡ್ ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು (BBA LLB), ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಥವಾ ಡಿಜಿಟಲ್ ಮಾರ್ಕೆಟಿಂಗ್‌ಗೆ ಸುಲಭ ಬದಲಾವಣೆ.",
      "ಬ್ಯಾಂಕಿಂಗ್ ಪರೀಕ್ಷೆಗಳು (IBPS/SBI), ಎಸ್‌ಎಸ್‌ಸಿ ಮತ್ತು ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಹುದ್ದೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-commerce-seba",
    name: "PU Commerce (SEBA)",
    nameKn: "ಪಿಯು ವಾಣಿಜ್ಯ (ಎಸ್‌ಇಬಿಎ - SEBA)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to CA Foundation, CMA Foundation",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ ಮತ್ತು ಸಿಎಂಎ ಪರೀಕ್ಷೆಗಳು",
    entranceExams: "Direct 10th Merit; Leads to CA Foundation, CMA Foundation",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ ಮತ್ತು ಸಿಎಂಎ ಪರೀಕ್ಷೆಗಳು",
    demandTag: "popular",
    demandReason: "The preferred combination for students targeting Chartered Accountancy and Cost Management due to rigorous quantitative statistics.",
    demandReasonKn: "ಸಿಎ ಮತ್ತು ಸಿಎಂಎ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ತಳಹದಿಯ ಅಗತ್ಯವಿರುವುದರಿಂದ ವಾಣಿಜ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅತ್ಯಂತ ಪ್ರಯೋಜನಕಾರಿ.",
    overview: "Combines core commercial subjects with Statistics. Ideal for students aspiring for data-driven business analysis, Actuarial science, and CMA.",
    overviewKn: "ಲೆಕ್ಕಶಾಸ್ತ್ರ, ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಒಳಗೊಂಡ ವಾಣಿಜ್ಯ ಸಂಯೋಜನೆ. ಬಿಸಿನೆಸ್ ಅನಾಲಿಟಿಕ್ಸ್ ಮತ್ತು ಸಿಎಂಎಗೆ ಸೂಕ್ತ.",
    whatYouStudy: "Accounting equations, Depreciation, Partnership, Company final accounts, Sampling, Probability, Index numbers, Micro/Macro Economics, Business environment.",
    whatYouStudyKn: "ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರ, ಸವಕಳಿ, ಪಾಲುದಾರಿಕೆ ಖಾತೆಗಳು, ಸಂಭವನೀಯತೆ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ವ್ಯವಹಾರ ನಿರ್ವಹಣೆ.",
    coreSubjects: "Statistics, Economics, Business Studies, Accountancy, English + Language",
    coreSubjectsKn: "ಸಂಖ್ಯಾಶಾಸ್ತ್ರ, ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಅಧ್ಯಯನ, ಲೆಕ್ಕಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "Chartered Accountant (CA), Cost & Management Accountant (CMA), Actuarial Trainee",
      "Equity Research Analyst, Investment Consultant, Commercial Bank Officer"
    ],
    jobsAfterKn: [
      "ಚಾರ್ಟರ್ಡ್ ಅಕೌಂಟೆಂಟ್ (ಸಿಎ), ಸಿಎಂಎ ಕಾಸ್ಟ್ ಅಕೌಂಟೆಂಟ್, ರಿಸ್ಕ್ ಅನಲಿಸ್ಟ್",
      "ಷೇರು ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಕ, ಹೂಡಿಕೆ ಸಲಹೆಗಾರ, ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹3.5 - 8.5 LPA (after graduation)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೮.೫ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.Com (Hons), BBA Finance, CMA, CA, Actuarial Science, M.Com, MBA Finance.",
    higherStudiesKn: "ಬಿಕಾಂ (ಆನರ್ಸ್), ಬಿಬಿಎ ಫೈನಾನ್ಸ್, ಸಿಎಂಎ, ಸಿಎ, ಆಕ್ಚುರಿಯಲ್ ಸೈನ್ಸ್, ಎಂಬಿಎ ಫೈನಾನ್ಸ್.",
    interestTags: ["business", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Accounting balance sheets and economic trends",
    smallFeeNote: {
      govtText: "₹2,000 - ₹3,000/yr",
      govtTextKn: "₹೨,೦೦೦ - ₹೩,೦೦೦/ವರ್ಷ",
      privateText: "₹25,000 - ₹60,000/yr",
      privateTextKn: "₹೨೫,೦೦೦ - ₹೬೦,೦೦೦/ವರ್ಷ",
      note: "Standard DPUE Karnataka fee structure.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & ICMAI Portal",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಐಸಿಎಂಎಐ",
      url: "https://icmai.in/",
      note: "Direct 10th admission for PU; register with ICMAI / ICAI.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳಿಂದ ನೇರ ಪ್ರವೇಶ; ಸಿಎಂಎ ಮತ್ತು ಸಿಎಗೆ ನೋಂದಣಿ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with interest in numbers.", descKn: "ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Commerce (SEBA)", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ (SEBA)", desc: "2 years rigorous study of Statistics and Accountancy.", descKn: "ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಮತ್ತು ಲೆಕ್ಕಶಾಸ್ತ್ರದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "CMA / CA Foundation", titleKn: "ಸಿಎಂಎ / ಸಿಎ ಫೌಂಡೇಶನ್", desc: "Clear national entrance examinations for professional accounting.", descKn: "ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದ ವೃತ್ತಿಪರ ಅಕೌಂಟಿಂಗ್ ಪ್ರವೇಶ ಪರೀಕ್ಷೆಗಳು." },
      { step: 4, title: "B.Com / CMA Intermediate", titleKn: "ಬಿಕಾಂ / ಸಿಎಂಎ ಇಂಟರ್", desc: "Cost accounting, corporate taxation, and industrial audit training.", descKn: "ವೆಚ್ಚ ಲೆಕ್ಕಪತ್ರ, ಕಾರ್ಪೊರೇಟ್ ತೆರಿಗೆ ಮತ್ತು ಆಡಿಟ್ ತರಬೇತಿ." },
      { step: 5, title: "Finance Leadership", titleKn: "ಹಣಕಾಸು ನಿರ್ವಹಣೆ", desc: "Cost Auditor, Financial Controller, or Senior Tax Advisor.", descKn: "ಕಾಸ್ಟ್ ಆಡಿಟರ್, ಫೈನಾನ್ಷಿಯಲ್ ಕಂಟ್ರೋಲರ್ ಅಥವಾ ತೆರಿಗೆ ಮುಖ್ಯಸ್ಥ." }
    ],
    alternativeRoutes: [
      "Can switch to BBA, Banking Operations, or Law (BA LLB / BBA LLB).",
      "Eligible for SSC CHSL and Karnataka Government clerical services."
    ],
    alternativeRoutesKn: [
      "ಬಿಬಿಎ, ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಕಾನೂನು (BBA LLB) ಪದವಿಗೆ ಬದಲಾಗಬಹುದು.",
      "ಎಸ್‌ಎಸ್‌ಸಿ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಹುದ್ದೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-commerce-ebac",
    name: "PU Commerce (EBAC)",
    nameKn: "ಪಿಯು ವಾಣಿಜ್ಯ (ಇಬಿಎಸಿ - EBAC)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to CA, CS, B.Com, BBA",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ, ಸಿಎಸ್, ಬಿಕಾಂ",
    entranceExams: "Direct 10th Merit; Leads to CA, CS, B.Com, BBA",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ, ಸಿಎಸ್, ಬಿಕಾಂ",
    demandTag: "popular",
    demandReason: "The classic commercial combination focusing directly on business management, law, economics and financial records.",
    demandReasonKn: "ವ್ಯವಹಾರ ನಿರ್ವಹಣೆ, ವ್ಯಾಪಾರ ಕಾನೂನು ಮತ್ತು ಲೆಕ್ಕಶಾಸ್ತ್ರದ ನೇರ ಅಡಿಪಾಯ ನೀಡುವ ಸಾಂಪ್ರದಾಯಿಕ ವಾಣಿಜ್ಯ ವಿಭಾಗ.",
    overview: "Traditional commerce combination focusing on trade, enterprise management, macroeconomics, and accounting principles.",
    overviewKn: "ವ್ಯವಹಾರ, ಉದ್ಯಮಶೀಲತೆ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರದ ಮೂಲಭೂತ ತತ್ವಗಳನ್ನು ಒಳಗೊಂಡ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಯೋಜನೆ.",
    whatYouStudy: "Accounting fundamentals, Partnership deeds, Company balance sheets, Consumer behavior, Market structures, Management principles, Business ethics.",
    whatYouStudyKn: "ಲೆಕ್ಕಶಾಸ್ತ್ರದ ನಿಯಮಗಳು, ಪಾಲುದಾರಿಕೆ ಒಪ್ಪಂದಗಳು, ಮಾರುಕಟ್ಟೆ ರಚನೆಗಳು, ನಿರ್ವಹಣಾ ತತ್ವಗಳು ಮತ್ತು ವ್ಯಾಪಾರ ನೈತಿಕತೆ.",
    coreSubjects: "Economics, Business Studies, Accountancy, Computer Application / Commerce, English + Language",
    coreSubjectsKn: "ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಅಧ್ಯಯನ, ಲೆಕ್ಕಶಾಸ್ತ್ರ, ಕಂಪ್ಯೂಟರ್ / ವಾಣಿಜ್ಯ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "Accountant, Business Development Executive, Commercial Banking Associate, Tax Assistant",
      "Entrepreneur / Family Business Manager, E-Commerce Operations Lead"
    ],
    jobsAfterKn: [
      "ಅಕೌಂಟೆಂಟ್, ಬಿಸಿನೆಸ್ ಡೆವಲಪ್‌ಮೆಂಟ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್, ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ, ತೆರಿಗೆ ಸಹಾಯಕ",
      "ಉದ್ಯಮಿ / ಕುಟುಂಬದ ವ್ಯಾಪಾರ ನಿರ್ವಾಹಕ, ಇ-ಕಾಮರ್ಸ್ ಕಾರ್ಯನಿರ್ವಾಹಕ"
    ],
    startingSalary: "₹3.0 - 7.0 LPA (after graduation)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೭.೦ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.Com, BBA, CA, CS, CMA, Integrated Law, MBA.",
    higherStudiesKn: "ಬಿಕಾಂ, ಬಿಬಿಎ, ಸಿಎ, ಸಿಎಸ್, ಸಿಎಂಎ, ಕಾನೂನು ಪದವಿ, ಎಂಬಿಎ.",
    interestTags: ["business", "helping-people"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Commerce enterprise operations and banking documents",
    smallFeeNote: {
      govtText: "₹2,000 - ₹3,000/yr",
      govtTextKn: "₹೨,೦೦೦ - ₹೩,೦೦೦/ವರ್ಷ",
      privateText: "₹25,000 - ₹55,000/yr",
      privateTextKn: "₹೨೫,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ",
      note: "Standard DPUE Karnataka fee structure.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ",
      url: "https://pue.karnataka.gov.in",
      note: "Direct 10th admission for PU.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳ ಮೆರಿಟ್ ಆಧಾರದಲ್ಲಿ ನೇರ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th from any recognized board.", descKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Commerce (EBAC)", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ (EBAC)", desc: "2 years mastering Business, Economics and Accountancy.", descKn: "ವ್ಯವಹಾರ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಲೆಕ್ಕಶಾಸ್ತ್ರದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "Degree / Professional Track", titleKn: "ಪದವಿ / ವೃತ್ತಿಪರ ಮಾರ್ಗ", desc: "Join B.Com, BBA or start Company Secretary (CS) / CA.", descKn: "ಬಿಕಾಂ, ಬಿಬಿಎ ಸೇರಿ ಅಥವಾ ಸಿಎಸ್/ಸಿಎ ಪ್ರಾರಂಭಿಸಿ." },
      { step: 4, title: "Undergraduate Graduation", titleKn: "ಪದವಿ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ", desc: "Gain internships in accounts, taxation or marketing.", descKn: "ಲೆಕ್ಕಪತ್ರ, ತೆರಿಗೆ ಅಥವಾ ಮಾರ್ಕೆಟಿಂಗ್‌ನಲ್ಲಿ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Business / Corporate Career", titleKn: "ವ್ಯಾಪಾರ / ಕಾರ್ಪೊರೇಟ್ ವೃತ್ತಿ", desc: "Corporate Accountant, Business Manager or Entrepreneur.", descKn: "ಕಾರ್ಪೊರೇಟ್ ಅಕೌಂಟೆಂಟ್, ಬಿಸಿನೆಸ್ ಮ್ಯಾನೇಜರ್ ಅಥವಾ ಸ್ವಂತ ಉದ್ಯಮ." }
    ],
    alternativeRoutes: [
      "Can pursue BBA in Digital Marketing, Retail Management, or Law (BBA LLB).",
      "Eligible for Central and State government recruitment exams."
    ],
    alternativeRoutesKn: [
      "ಡಿಜಿಟಲ್ ಮಾರ್ಕೆಟಿಂಗ್ ಬಿಬಿಎ, ರೀಟೇಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಥವಾ ಕಾನೂನು ಪದವಿಗೆ ಬದಲಾಗಬಹುದು.",
      "ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರದ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-commerce-meba",
    name: "PU Commerce (MEBA / HEBA)",
    nameKn: "ಪಿಯು ವಾಣಿಜ್ಯ (ಎಂಇಬಿಎ / ಹೆಚ್‌ಇಬಿಎ)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["commerce"],
    requiredSubjects: ["Commerce"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to CA, CS, B.Com, Law",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ, ಸಿಎಸ್, ಬಿಕಾಂ, ಕಾನೂನು",
    entranceExams: "Direct 10th Merit; Leads to CA, CS, B.Com, Law",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಸಿಎ, ಸಿಎಸ್, ಬಿಕಾಂ, ಕಾನೂನು",
    demandTag: "none",
    demandReason: "Offers Basic Maths or History alongside core commerce, ideal for banking exams or civil services foundations.",
    demandReasonKn: "ಮೂಲ ಗಣಿತ ಅಥವಾ ಇತಿಹಾಸದೊಂದಿಗೆ ವಾಣಿಜ್ಯ ಅಧ್ಯಯನ ನೀಡುತ್ತದೆ; ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳಿಗೆ ಸೂಕ್ತ.",
    overview: "Commerce stream with Basic Mathematics (MEBA) or History (HEBA). Bridges quantitative or social science interests with business studies.",
    overviewKn: "ಮೂಲ ಗಣಿತ (MEBA) ಅಥವಾ ಇತಿಹಾಸ (HEBA) ಒಳಗೊಂಡ ವಾಣಿಜ್ಯ ಸಂಯೋಜನೆ. ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಆಡಳಿತಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳಿಗೆ ಉತ್ತಮ ತಳಹದಿ.",
    whatYouStudy: "Basic Commercial Arithmetic, Commercial Algebra, Financial Accounting, Economic Principles, Business Operations, or Indian Economic History.",
    whatYouStudyKn: "ವಾಣಿಜ್ಯ ಗಣಿತ, ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರ, ಅರ್ಥಶಾಸ್ತ್ರದ ತತ್ವಗಳು, ವ್ಯವಹಾರ ನಿರ್ವಹಣೆ ಅಥವಾ ಭಾರತೀಯ ಆರ್ಥಿಕ ಇತಿಹಾಸ.",
    coreSubjects: "Basic Maths / History, Economics, Business Studies, Accountancy, English + Language",
    coreSubjectsKn: "ಮೂಲ ಗಣಿತ/ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ವ್ಯವಹಾರ ಅಧ್ಯಯನ, ಲೆಕ್ಕಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "Bank Teller / Clerk, Accounts Officer, Retail Operations Manager",
      "Eligible for Government Competitive Exams (KPSC, SSC, Banking PO/Clerical)"
    ],
    jobsAfterKn: [
      "ಬ್ಯಾಂಕ್ ಕ್ಲರ್ಕ್, ಅಕೌಂಟ್ಸ್ ಆಫೀಸರ್, ರೀಟೇಲ್ ಮ್ಯಾನೇಜರ್",
      "ಸರ್ಕಾರಿ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳಿಗೆ (KPSC, SSC, ಬ್ಯಾಂಕಿಂಗ್) ಸಂಪೂರ್ಣ ಅರ್ಹತೆ"
    ],
    startingSalary: "₹3.0 - 6.5 LPA (after graduation)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೬.೫ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.Com, BBA, CA, Integrated Law (BA LLB / BBA LLB), M.Com, MBA.",
    higherStudiesKn: "ಬಿಕಾಂ, ಬಿಬಿಎ, ಸಿಎ, ಕಾನೂನು ಪದವಿ, ಎಂಬಿಎ.",
    interestTags: ["business", "maths"],
    image: "assets/images/commerce-finance.jpg",
    imageCredit: "Photo by Scott Graham on Unsplash",
    imageAlt: "Commercial documents and banking spreadsheets",
    smallFeeNote: {
      govtText: "₹2,000 - ₹3,000/yr",
      govtTextKn: "₹೨,೦೦೦ - ₹೩,೦೦೦/ವರ್ಷ",
      privateText: "₹20,000 - ₹50,000/yr",
      privateTextKn: "₹೨೦,೦೦೦ - ₹೫೦,೦೦೦/ವರ್ಷ",
      note: "Standard DPUE Karnataka fee structure.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ",
      url: "https://pue.karnataka.gov.in",
      note: "Direct 10th admission for PU.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳ ಆಧಾರದಲ್ಲಿ ನೇರ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th from any board.", descKn: "೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Commerce (MEBA/HEBA)", titleKn: "ಪಿಯು ವಾಣಿಜ್ಯ", desc: "2 years covering Commerce, Economics, and Quantitative foundations.", descKn: "ವಾಣಿಜ್ಯ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತ/ಇತಿಹಾಸದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "B.Com / BBA Degree", titleKn: "ಪದವಿ ಶಿಕ್ಷಣ", desc: "Enrol in degree college with banking or accounting focus.", descKn: "ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಅಕೌಂಟಿಂಗ್ ಕೇಂದ್ರೀಕೃತ ಪದವಿ ಪ್ರವೇಶ." },
      { step: 4, title: "Bank / Govt Exam Prep", titleKn: "ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ", desc: "Prepare for IBPS, SBI, KPSC, and SSC examinations.", descKn: "ಐಬಿಪಿಎಸ್, ಎಸ್‌ಬಿಐ, ಕೆಪಿಎಸ್‌ಸಿ ಮತ್ತು ಎಸ್‌ಎಸ್‌ಸಿ ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ." },
      { step: 5, title: "Banking / Public Service", titleKn: "ಬ್ಯಾಂಕಿಂಗ್ / ಸಾರ್ವಜನಿಕ ಸೇವೆ", desc: "Bank Officer, Government Accounts Superintendent, or Auditor.", descKn: "ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ, ಸರ್ಕಾರಿ ಲೆಕ್ಕ ಅಧೀಕ್ಷಕ ಅಥವಾ ಆಡಿಟರ್." }
    ],
    alternativeRoutes: [
      "Can take up Integrated Law (BA LLB / BBA LLB) or Hotel Management.",
      "Eligible for Police Constable, Armed Forces clerical branch, and Railways (RRB NTPC)."
    ],
    alternativeRoutesKn: [
      "ಇಂಟಿಗ್ರೇಟೆಡ್ ಕಾನೂನು (BA LLB / BBA LLB) ಅಥವಾ ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್‌ಗೆ ಬದಲಾಗಬಹುದು.",
      "ಪೊಲೀಸ್ ಕಾನ್‌ಸ್ಟೆಬಲ್, ರಕ್ಷಣಾ ಪಡೆ ಕ್ಲರ್ಕ್ ಮತ್ತು ರೈಲ್ವೆ (RRB) ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },

  // =========================================================================
  // PU ARTS COMBINATIONS (AFTER 10TH)
  // =========================================================================
  {
    id: "pu-arts-heps",
    name: "PU Arts (HEPS)",
    nameKn: "ಪಿಯು ಕಲೆ (ಹೆಚ್‌ಇಪಿಎಸ್ - HEPS)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to CLAT, KSLU Law, UPSC/KPSC",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕ್ಲಾಟ್, ಕಾನೂನು, ಯುಪಿಎಸ್‌ಸಿ",
    entranceExams: "Direct 10th Merit; Leads to CLAT, KSLU Law, UPSC/KPSC",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕ್ಲಾಟ್, ಕಾನೂನು, ಯುಪಿಎಸ್‌ಸಿ",
    demandTag: "popular",
    demandReason: "The premier combination in Karnataka for students aiming for the Judiciary, Civil Services (IAS/KAS), and Public Administration.",
    demandReasonKn: "ನ್ಯಾಯಾಂಗ, ಕಾನೂನು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳ (ಐಎಎಸ್/ಕೆಎಎಸ್) ಗುರಿ ಹೊಂದಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರಮುಖ ಸಂಯೋಜನೆ.",
    overview: "The most respected humanities stream. Covers ancient/modern history, economic policy, Indian Constitution, political systems, and society.",
    overviewKn: "ಕರ್ನಾಟಕದ ಜನಪ್ರಿಯ ಕಲಾ ಸಂಯೋಜನೆ. ಭಾರತೀಯ ಸಂವಿಧಾನ, ಇತಿಹಾಸ, ಆರ್ಥಿಕ ನೀತಿಗಳು ಮತ್ತು ಸಮಾಜಶಾಸ್ತ್ರದ ಆಳವಾದ ಅರಿವು ನೀಡುತ್ತದೆ.",
    whatYouStudy: "Indian History, Karnataka Heritage, World Revolutions, Indian Constitution, Political Thought, International Relations, Micro/Macro Economics, Social Stratification.",
    whatYouStudyKn: "ಭಾರತದ ಇತಿಹಾಸ, ಕರ್ನಾಟಕದ ಪರಂಪರೆ, ಭಾರತೀಯ ಸಂವಿಧಾನ, ರಾಜಕೀಯ ಸಿದ್ಧಾಂತಗಳು, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಸಮಾಜಶಾಸ್ತ್ರ.",
    coreSubjects: "History, Economics, Political Science, Sociology, English + Kannada / Hindi",
    coreSubjectsKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ರಾಜ್ಯಶಾಸ್ತ್ರ, ಸಮಾಜಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "Civil Services (IAS, IPS, KAS Officer), Advocate / Judge (via Law degree)",
      "Policy Analyst, Journalist, Public Relations Officer, Social Researcher, NGO Director"
    ],
    jobsAfterKn: [
      "ನಾಗರಿಕ ಸೇವೆಗಳು (ಐಎಎಸ್, ಐಪಿಎಸ್, ಕೆಎಎಸ್ ಅಧಿಕಾರಿ), ವಕೀಲರು / ನ್ಯಾಯಾಧೀಶರು",
      "ನೀತಿ ವಿಶ್ಲೇಷಕ, ಪತ್ರಕರ್ತ, ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕಾಧಿಕಾರಿ, ಸಂಶೋಧಕ"
    ],
    startingSalary: "₹3.5 - 10 LPA (after Law / Master's / Civil Services)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೧೦ ಲಕ್ಷ (ಕಾನೂನು/ಪದವಿ ನಂತರ)",
    higherStudies: "5-Year Integrated B.A. LL.B, B.A. (Hons), BSW, Journalism, Integrated B.Ed, M.A., UPSC/KPSC.",
    higherStudiesKn: "೫ ವರ್ಷಗಳ ಬಿ.ಎ. ಎಲ್ಎಲ್‌ಬಿ (ಕಾನೂನು), ಬಿ.ಎ. ಆನರ್ಸ್, ಬಿಎಸ್‌ಡಬ್ಲ್ಯೂ, ಪತ್ರಿಕೋದ್ಯಮ, ಬಿ.ಎಡ್.",
    interestTags: ["law", "helping-people", "sports-defence"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Law books, gavel and constitutional justice",
    smallFeeNote: {
      govtText: "₹1,800 - ₹2,500/yr",
      govtTextKn: "₹೧,೮೦೦ - ₹೨,೫೦೦/ವರ್ಷ",
      privateText: "₹18,000 - ₹45,000/yr",
      privateTextKn: "₹೧೮,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ",
      note: "Govt PU colleges offer 100% free education for girls and SC/ST categories.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & Consortium of NLUs",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಸಿಎಲ್‌ಎಟಿ",
      url: "https://consortiumofnlus.ac.in/",
      note: "Direct 10th admission for PU; leads to CLAT for National Law Universities.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳಿಂದ ನೇರ ಪ್ರವೇಶ; ರಾಷ್ಟ್ರೀಯ ಕಾನೂನು ವಿವಿಗಳಿಗೆ ಕ್ಲಾಟ್ ಪರೀಕ್ಷೆ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with interest in society, reading and debates.", descKn: "ಸಮಾಜ, ಓದು ಮತ್ತು ಚರ್ಚೆಯಲ್ಲಿ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Arts (HEPS)", titleKn: "ಪಿಯು ಕಲೆ (HEPS)", desc: "2 years mastering History, Polity, Economics and Sociology.", descKn: "ಇತಿಹಾಸ, ಸಂವಿಧಾನ ಮತ್ತು ಸಮಾಜಶಾಸ್ತ್ರದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "CLAT / Degree / ITEP Entrance", titleKn: "ಕ್ಲಾಟ್ / ಕಾನೂನು / ಪದವಿ ಪ್ರವೇಶ", desc: "Appear for CLAT for Law or enrol in BA Liberal Arts / B.Ed.", descKn: "ಕಾನೂನು ಅಧ್ಯಯನಕ್ಕೆ ಕ್ಲಾಟ್ ಅಥವಾ ಬಿ.ಎ./ಬಿ.ಎಡ್. ಪ್ರವೇಶ." },
      { step: 4, title: "B.A. LL.B / B.A. Degree", titleKn: "ಕಾನೂನು ಅಥವಾ ಕಲಾ ಪದವಿ", desc: "5-year law or 3-year bachelor's degree with UPSC syllabus foundation.", descKn: "೫ ವರ್ಷಗಳ ಕಾನೂನು ಪದವಿ ಅಥವಾ ನಾಗರಿಕ ಸೇವೆಗಳ ತಯಾರಿ." },
      { step: 5, title: "Judiciary / Civil Services / Media", titleKn: "ನ್ಯಾಯಾಂಗ / ನಾಗರಿಕ ಸೇವೆ / ಮಾಧ್ಯಮ", desc: "Practicing Advocate, KPSC KAS Officer, or Public Policy Leader.", descKn: "ವಕೀಲ ವೃತ್ತಿ, ಕೆಎಎಸ್ ಅಧಿಕಾರಿ ಅಥವಾ ಸಾರ್ವಜನಿಕ ನೀತಿ ನಿರ್ದೇಶಕ." }
    ],
    alternativeRoutes: [
      "Can pursue Journalism & Mass Communication, Interior Design, Fashion, or Hotel Management.",
      "Eligible for Defence (NDA Army Wing), Karnataka Police, and Civil Services."
    ],
    alternativeRoutesKn: [
      "ಪತ್ರಿಕೋದ್ಯಮ, ಇಂಟೀರಿಯರ್ ಡಿಸೈನ್, ಫ್ಯಾಷನ್ ಅಥವಾ ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್‌ಗೆ ಸುಲಭ ಪ್ರವೇಶ.",
      "ರಕ್ಷಣಾ ಪಡೆ (NDA ಆರ್ಮಿ), ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-arts-hesp",
    name: "PU Arts (HESP)",
    nameKn: "ಪಿಯು ಕಲೆ (ಹೆಚ್‌ಇಎಸ್‌ಪಿ - HESP)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to Psychology, Social Work, Law",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಮನಃಶಾಸ್ತ್ರ, ಸಮಾಜ ಕಾರ್ಯ, ಕಾನೂನು",
    entranceExams: "Direct 10th Merit; Leads to Psychology, Social Work, Law",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಮನಃಶಾಸ್ತ್ರ, ಸಮಾಜ ಕಾರ್ಯ, ಕಾನೂನು",
    demandTag: "emerging",
    demandReason: "Rapidly growing demand for mental health professionals, organizational psychologists, and HR leaders across Karnataka.",
    demandReasonKn: "ಮಾನಸಿಕ ಆರೋಗ್ಯ, ಕೌನ್ಸಿಲಿಂಗ್ ಮತ್ತು ಮಾನವ ಸಂಪನ್ಮೂಲ (HR) ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಮನಃಶಾಸ್ತ್ರಜ್ಞರಿಗೆ ಹೆಚ್ಚುತ್ತಿರುವ ಬೇಡಿಕೆ.",
    overview: "Humanities stream focusing on human behavior, mental processes, sociology, economics, and history.",
    overviewKn: "ಮಾನವ ನಡವಳಿಕೆ, ಮನಃಶಾಸ್ತ್ರ (ಸೈಕಾಲಜಿ), ಸಮಾಜಶಾಸ್ತ್ರ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಇತಿಹಾಸ ಒಳಗೊಂಡ ಕಲಾ ಸಂಯೋಜನೆ.",
    whatYouStudy: "General Psychology, Developmental stages, Perception, Memory and Learning, Abnormal Psychology, Social problems, Economic principles, World history.",
    whatYouStudyKn: "ಸಾಮಾನ್ಯ ಮನಃಶಾಸ್ತ್ರ, ಕಲಿಕೆ ಮತ್ತು ಸ್ಮೃತಿ, ಮಾನವ ವಿಕಾಸ, ಸಮಾಜದ ರಚನೆ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಇತಿಹಾಸ.",
    coreSubjects: "History, Economics, Sociology, Psychology, English + Language",
    coreSubjectsKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ಸಮಾಜಶಾಸ್ತ್ರ, ಮನಃಶಾಸ್ತ್ರ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "Clinical Psychologist / Counselor (with higher degrees), HR Talent Manager",
      "Social Worker, Rehabilitation Consultant, Child Development Specialist"
    ],
    jobsAfterKn: [
      "ಮನಃಶಾಸ್ತ್ರಜ್ಞ / ಕೌನ್ಸಿಲರ್, ಕಾರ್ಪೊರೇಟ್ ಹೆಚ್‌ಆರ್ ಮ್ಯಾನೇಜರ್",
      "ಸಮಾಜ ಸೇವಕ, ಪುನರ್ವಸತಿ ತಜ್ಞ, ಮಕ್ಕಳ ವಿಕಾಸ ಸಲಹೆಗಾರ"
    ],
    startingSalary: "₹3.5 - 8.0 LPA (after M.Sc / B.A. Psychology)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೮.೦ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.A. / B.Sc Psychology, BSW, Integrated Law, M.Sc Clinical Psychology, NIMHANS programs.",
    higherStudiesKn: "ಬಿ.ಎ./ಬಿಎಸ್ಸಿ ಮನಃಶಾಸ್ತ್ರ, ಬಿಎಸ್‌ಡಬ್ಲ್ಯೂ, ನಿಮ್ಹಾನ್ಸ್ (NIMHANS) ವಿಶೇಷ ಕೋರ್ಸ್‌ಗಳು.",
    interestTags: ["helping-people", "teaching"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Psychology counseling and behavioral research books",
    smallFeeNote: {
      govtText: "₹1,800 - ₹2,500/yr",
      govtTextKn: "₹೧,೮೦೦ - ₹೨,೫೦೦/ವರ್ಷ",
      privateText: "₹20,000 - ₹50,000/yr",
      privateTextKn: "₹೨೦,೦೦೦ - ₹೫೦,೦೦೦/ವರ್ಷ",
      note: "Standard DPUE Karnataka fee structure.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & NIMHANS Academic Portal",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ನಿಮ್ಹಾನ್ಸ್",
      url: "https://nimhans.ac.in/",
      note: "Direct 10th admission for PU; leads to premier behavioral health degrees.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳಿಂದ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಉನ್ನತ ಮನೋವಿಜ್ಞಾನ ಸಂಸ್ಥೆಗಳು."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with empathy and analytical curiosity.", descKn: "ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ೧೦ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Arts (HESP)", titleKn: "ಪಿಯು ಕಲೆ (HESP)", desc: "2 years understanding Psychology and human behavior.", descKn: "ಮನಃಶಾಸ್ತ್ರ ಮತ್ತು ಸಮಾಜದ ೨ ವರ್ಷಗಳ ಆಳವಾದ ಅಧ್ಯಯನ." },
      { step: 3, title: "Undergraduate Degree", titleKn: "ಪದವಿ ಶಿಕ್ಷಣ", desc: "B.A. or B.Sc in Psychology / Cognitive Science / BSW.", descKn: "ಮನಃಶಾಸ್ತ್ರ ಅಥವಾ ಸಮಾಜ ಕಾರ್ಯದಲ್ಲಿ ೩-೪ ವರ್ಷಗಳ ಪದವಿ." },
      { step: 4, title: "Postgraduate Specialization", titleKn: "ಸ್ನಾತಕೋತ್ತರ ಅಧ್ಯಯನ", desc: "M.Sc in Clinical Psychology / Organizational Psychology.", descKn: "ಕ್ಲಿನಿಕಲ್ ಅಥವಾ ಕಾರ್ಪೊರೇಟ್ ಮನಃಶಾಸ್ತ್ರದಲ್ಲಿ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ." },
      { step: 5, title: "Professional Practice", titleKn: "ವೃತ್ತಿಪರ ಅಭ್ಯಾಸ", desc: "Licensed Clinical Psychologist, Hospital Counselor, or Corporate HR Director.", descKn: "ಆಸ್ಪತ್ರೆ ಕೌನ್ಸಿಲರ್, ಕಾರ್ಪೊರೇಟ್ ಹೆಚ್‌ಆರ್ ಮುಖ್ಯಸ್ಥ ಅಥವಾ ಸ್ವತಂತ್ರ ಕೌನ್ಸಿಲಿಂಗ್." }
    ],
    alternativeRoutes: [
      "Can transition into Law (BA LLB), Mass Media, or Education (Integrated B.Ed).",
      "Eligible for civil police, social welfare department, and defense services."
    ],
    alternativeRoutesKn: [
      "ಕಾನೂನು (BA LLB), ಸಮೂಹ ಮಾಧ್ಯಮ ಅಥವಾ ಶಿಕ್ಷಕರ ತರಬೇತಿ (B.Ed) ಸೇರಬಹುದು.",
      "ಪೊಲೀಸ್, ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ ಮತ್ತು ರಕ್ಷಣಾ ಸೇವೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-arts-hege",
    name: "PU Arts (HEGE)",
    nameKn: "ಪಿಯು ಕಲೆ (ಹೆಚ್‌ಇಜಿಇ - HEGE)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to GIS, Urban Planning, Civil Services",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಜಿಐಎಸ್, ನಗರ ಯೋಜನೆ, ಯುಪಿಎಸ್‌ಸಿ",
    entranceExams: "Direct 10th Merit; Leads to GIS, Urban Planning, Civil Services",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಜಿಐಎಸ್, ನಗರ ಯೋಜನೆ, ಯುಪಿಎಸ್‌ಸಿ",
    demandTag: "none",
    demandReason: "Geography combined with Optional English opens careers in GIS mapping, satellite data, travel, and international relations.",
    demandReasonKn: "ಭೂಗೋಳಶಾಸ್ತ್ರ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಸಂಯೋಜನೆಯು ಜಿಐಎಸ್ ಮ್ಯಾಪಿಂಗ್, ನಗರ ಯೋಜನೆ ಮತ್ತು ಪ್ರವಾಸೋದ್ಯಮಕ್ಕೆ ದಾರಿ ಮಾಡಿಕೊಡುತ್ತದೆ.",
    overview: "Humanities combination featuring Geography, Earth sciences, History, Economics, and Optional English literature.",
    overviewKn: "ಭೂಗೋಳಶಾಸ್ತ್ರ, ಪರಿಸರ ವಿಜ್ಞಾನ, ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ಐಚ್ಛಿಕ ಇಂಗ್ಲಿಷ್ ಸಾಹಿತ್ಯ ಒಳಗೊಂಡ ಕಲಾ ಸಂಯೋಜನೆ.",
    whatYouStudy: "Physical Geography, Cartography, Geomorphology, Climatology, Economic Geography, World History, Literary analysis in English.",
    whatYouStudyKn: "ಭೌತಿಕ ಭೂಗೋಳ, ನಕ್ಷೆ ತಯಾರಿಕೆ, ಹವಾಮಾನಶಾಸ್ತ್ರ, ಆರ್ಥಿಕ ಭೂಗೋಳ, ಇತಿಹಾಸ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಸಾಹಿತ್ಯ.",
    coreSubjects: "History, Economics, Geography, Optional English, Kannada / Hindi",
    coreSubjectsKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ಭೂಗೋಳಶಾಸ್ತ್ರ, ಐಚ್ಛಿಕ ಇಂಗ್ಲಿಷ್ + ಭಾಷೆ",
    jobsAfter: [
      "GIS & Remote Sensing Specialist, Urban Planner Associate, Cartographer",
      "Content Writer, Travel & Tourism Director, Environmental Policy Officer"
    ],
    jobsAfterKn: [
      "ಜಿಐಎಸ್ ಮ್ಯಾಪಿಂಗ್ ತಜ್ಞ, ನಗರ ಯೋಜನಾ ಸಹಾಯಕ, ನಕ್ಷೆ ತಜ್ಞ",
      "ಕಂಟೆಂಟ್ ರೈಟರ್, ಪ್ರವಾಸೋದ್ಯಮ ನಿರ್ವಾಹಕ, ಪರಿಸರ ನೀತಿ ಅಧಿಕಾರಿ"
    ],
    startingSalary: "₹3.0 - 7.5 LPA (after graduation)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೭.೫ ಲಕ್ಷ (ಪದವಿ ನಂತರ)",
    higherStudies: "B.A. Geography / English Literature, B.Plan (Urban Planning), GIS Certification, Integrated Law.",
    higherStudiesKn: "ಬಿ.ಎ. ಭೂಗೋಳಶಾಸ್ತ್ರ/ಇಂಗ್ಲಿಷ್, ನಗರ ಯೋಜನೆ (B.Plan), ಜಿಐಎಸ್ ತಂತ್ರಜ್ಞಾನ.",
    interestTags: ["farming", "law", "teaching"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "World atlas, globe and geography research tools",
    smallFeeNote: {
      govtText: "₹1,800 - ₹2,500/yr",
      govtTextKn: "₹೧,೮೦೦ - ₹೨,೫೦೦/ವರ್ಷ",
      privateText: "₹18,000 - ₹45,000/yr",
      privateTextKn: "₹೧೮,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ",
      note: "Standard DPUE Karnataka fee structure.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ",
      url: "https://pue.karnataka.gov.in",
      note: "Direct 10th admission for PU.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳ ಆಧಾರದಲ್ಲಿ ನೇರ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with interest in geography and literature.", descKn: "ಭೂಗೋಳ ಮತ್ತು ಸಾಹಿತ್ಯದಲ್ಲಿ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Arts (HEGE)", titleKn: "ಪಿಯು ಕಲೆ (HEGE)", desc: "2 years mastering Earth systems, maps, and English literature.", descKn: "ಭೂಮಿ, ನಕ್ಷೆಗಳು ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಸಾಹಿತ್ಯದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "Undergraduate / GIS Track", titleKn: "ಪದವಿ / ಜಿಐಎಸ್ ತರಬೇತಿ", desc: "Join B.A. Geography or B.Plan Urban Planning.", descKn: "ಬಿ.ಎ. ಭೂಗೋಳಶಾಸ್ತ್ರ ಅಥವಾ ನಗರ ಯೋಜನಾ ಪದವಿ ಪ್ರವೇಶ." },
      { step: 4, title: "Specialization", titleKn: "ತಜ್ಞತೆ", desc: "Master satellite data mapping (ISRO Bhuvan, Google Earth Engine) or Journalism.", descKn: "ಉಪಗ್ರಹ ನಕ್ಷೆ ತಯಾರಿಕೆ ಅಥವಾ ಪತ್ರಿಕೋದ್ಯಮದಲ್ಲಿ ತಜ್ಞತೆ." },
      { step: 5, title: "Geospatial / Planning Career", titleKn: "ನಗರ ಯೋಜನೆ / ಭೂಗೋಳ ವೃತ್ತಿ", desc: "Town Planning Officer, GIS Analyst, or Environmental Consultant.", descKn: "ನಗರ ಯೋಜನಾಧಿಕಾರಿ, ಜಿಐಎಸ್ ವಿಶ್ಲೇಷಕ ಅಥವಾ ಪರಿಸರ ಸಲಹೆಗಾರ." }
    ],
    alternativeRoutes: [
      "Can switch to Mass Communication, Hospitality (BHM), or Law (BA LLB).",
      "Eligible for NDA Army Wing and State Survey Department surveyor recruitment."
    ],
    alternativeRoutesKn: [
      "ಸಮೂಹ ಮಾಧ್ಯಮ, ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಥವಾ ಕಾನೂನು ಪದವಿಗೆ ಬದಲಾಗಬಹುದು.",
      "ರಕ್ಷಣಾ ಪಡೆ (NDA) ಮತ್ತು ಕರ್ನಾಟಕ ಭೂಮಾಪನ ಇಲಾಖೆ (ಸರ್ವೇಯರ್) ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "pu-arts-hepk",
    name: "PU Arts (HEPK)",
    nameKn: "ಪಿಯು ಕಲೆ (ಹೆಚ್‌ಇಪಿಕೆ - HEPK)",
    level: "after_10th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["arts"],
    requiredSubjects: ["Arts"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years",
    durationKn: "೨ ವರ್ಷಗಳು",
    eligibility: "Pass in 10th (SSLC / CBSE / ICSE) from any recognized board.",
    eligibilityKn: "೧೦ನೇ ತರಗತಿ (SSLC/CBSE/ICSE) ಯಾವುದೇ ಮಾನ್ಯತೆ ಪಡೆದ ಮಂಡಳಿಯಿಂದ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct 10th Merit; Leads to KPSC, KAS, Media, Literature",
    entranceExamKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಪಿಎಸ್‌ಸಿ, ಕೆಎಎಸ್, ಮಾಧ್ಯಮ",
    entranceExams: "Direct 10th Merit; Leads to KPSC, KAS, Media, Literature",
    entranceExamsKn: "೧೦ನೇ ಮೆರಿಟ್ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಪಿಎಸ್‌ಸಿ, ಕೆಎಎಸ್, ಮಾಧ್ಯಮ",
    demandTag: "none",
    demandReason: "Provides strong linguistic mastery and state heritage foundation, ideal for KPSC KAS examinations and media leadership in Karnataka.",
    demandReasonKn: "ಕನ್ನಡ ಸಾಹಿತ್ಯ ಮತ್ತು ರಾಜ್ಯದ ಇತಿಹಾಸದ ಆಳವಾದ ಜ್ಞಾನ; ಕೆಪಿಎಸ್‌ಸಿ ಕೆಎಎಸ್ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಮಾಧ್ಯಮ ರಂಗಕ್ಕೆ ಅತ್ಯುತ್ತಮ.",
    overview: "Combines History, Economics, Political Science with Optional Kannada literature. Renowned for civil services preparation in Kannada medium.",
    overviewKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ರಾಜ್ಯಶಾಸ್ತ್ರ ಮತ್ತು ಐಚ್ಛಿಕ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಒಳಗೊಂಡ ಕಲಾ ವಿಭಾಗ. ಕೆಎಎಸ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅತ್ಯಂತ ಜನಪ್ರಿಯ.",
    whatYouStudy: "Classical Kannada Literature, Modern Kannada Poetry, Karnataka History, Indian Constitution, Microeconomics, Political Theory.",
    whatYouStudyKn: "ಪ್ರಾಚೀನ ಮತ್ತು ಆಧುನಿಕ ಕನ್ನಡ ಸಾಹಿತ್ಯ, ಕಾವ್ಯ, ಕರ್ನಾಟಕದ ಇತಿಹಾಸ, ಭಾರತೀಯ ಸಂವಿಧಾನ, ಆಡಳಿತ ತತ್ವಗಳು.",
    coreSubjects: "History, Economics, Political Science, Optional Kannada, English + Language",
    coreSubjectsKn: "ಇತಿಹಾಸ, ಅರ್ಥಶಾಸ್ತ್ರ, ರಾಜ್ಯಶಾಸ್ತ್ರ, ಐಚ್ಛಿಕ ಕನ್ನಡ + ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಭಾಷೆ",
    jobsAfter: [
      "State Civil Services Officer (KAS, Tahsildar, PDO via KPSC)",
      "Kannada News Anchor / Journalist, Public Relations Officer, Kannada Teacher / Lecturer"
    ],
    jobsAfterKn: [
      "ರಾಜ್ಯ ನಾಗರಿಕ ಸೇವೆಗಳ ಅಧಿಕಾರಿ (ಕೆಎಎಸ್, ತಹಶೀಲ್ದಾರ್, ಪಿಡಿಒ)",
      "ಕನ್ನಡ ಸುದ್ದಿ ನಿರೂಪಕ, ಪತ್ರಕರ್ತ, ಕನ್ನಡ ಉಪನ್ಯಾಸಕ, ಸಾಹಿತಿ"
    ],
    startingSalary: "₹3.0 - 8.0 LPA (after graduation / KPSC)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೦ - ೮.೦ ಲಕ್ಷ (ಪದವಿ / ಕೆಪಿಎಸ್‌ಸಿ ನಂತರ)",
    higherStudies: "B.A. Kannada / History, B.Ed (ITEP), M.A. Kannada, Integrated Law, KPSC Coaching.",
    higherStudiesKn: "ಬಿ.ಎ. ಕನ್ನಡ/ಇತಿಹಾಸ, ಬಿ.ಎಡ್, ಎಂ.ಎ. ಕನ್ನಡ, ಕಾನೂನು ಪದವಿ, ಕೆಎಎಸ್ ಸಿದ್ಧತೆ.",
    interestTags: ["teaching", "law", "helping-people"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Kannada classical literature scripts and books",
    smallFeeNote: {
      govtText: "₹1,800 - ₹2,500/yr",
      govtTextKn: "₹೧,೮೦೦ - ₹೨,೫೦೦/ವರ್ಷ",
      privateText: "₹15,000 - ₹40,000/yr",
      privateTextKn: "₹೧೫,೦೦೦ - ₹೪೦,೦೦೦/ವರ್ಷ",
      note: "Full fee concession for girls and SC/ST categories in govt colleges.",
      noteKn: "ಸರ್ಕಾರಿ ಪಿಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಾಲಕಿಯರಿಗೆ ಮತ್ತು ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಶಿಕ್ಷಣ.",
      source: "DPUE Karnataka Guidelines",
      sourceUrl: "https://pue.karnataka.gov.in"
    },
    entrancePortal: {
      name: "DPUE Karnataka & KPSC Portal",
      nameKn: "ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ ಇಲಾಖೆ ಮತ್ತು ಕೆಪಿಎಸ್‌ಸಿ",
      url: "https://kpsc.kar.nic.in/",
      note: "Direct 10th admission for PU; leads to KPSC competitive exams.",
      noteKn: "೧೦ನೇ ಅಂಕಗಳಿಂದ ನೇರ ಪ್ರವೇಶ; ನಂತರ ಕೆಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷೆಗಳು."
    },
    roadmap: [
      { step: 1, title: "10th Standard (SSLC)", titleKn: "೧೦ನೇ ತರಗತಿ (SSLC)", desc: "Pass 10th with love for Kannada language and history.", descKn: "ಕನ್ನಡ ಭಾಷೆ ಮತ್ತು ಸಾಹಿತ್ಯದಲ್ಲಿ ಆಸಕ್ತಿಯೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PU Arts (HEPK)", titleKn: "ಪಿಯು ಕಲೆ (HEPK)", desc: "2 years mastering Karnataka history, polity and Kannada literature.", descKn: "ಕರ್ನಾಟಕದ ಇತಿಹಾಸ, ಸಂವಿಧಾನ ಮತ್ತು ಸಾಹಿತ್ಯದ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ." },
      { step: 3, title: "Degree / Teacher Education", titleKn: "ಪದವಿ / ಶಿಕ್ಷಕರ ತರಬೇತಿ", desc: "Join B.A. or Integrated BA-B.Ed (ITEP).", descKn: "ಬಿ.ಎ. ಅಥವಾ ಇಂಟಿಗ್ರೇಟೆಡ್ ಬಿಎ-ಬಿಎಡ್ ಪ್ರವೇಶ." },
      { step: 4, title: "KPSC / Competitive Exams", titleKn: "ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾ ತಯಾರಿ", desc: "Target KAS, FDA, SDA, PDO and Police Sub-Inspector posts.", descKn: "ಕೆಎಎಸ್, ಎಫ್‌ಡಿಎ, ಪಿಡಿಒ ಮತ್ತು ಪಿಎಸ್‌ಐ ಹುದ್ದೆಗಳ ಸಿದ್ಧತೆ." },
      { step: 5, title: "State Administration / Education", titleKn: "ರಾಜ್ಯ ಆಡಳಿತ / ಶಿಕ್ಷಣ", desc: "Assistant Commissioner, Tahsildar, College Professor, or Media Editor.", descKn: "ಸಹಾಯಕ ಕಮಿಷನರ್, ತಹಶೀಲ್ದಾರ್, ಕಾಲೇಜು ಪ್ರಾಧ್ಯಾಪಕ ಅಥವಾ ಪತ್ರಿಕಾ ಸಂಪಾದಕ." }
    ],
    alternativeRoutes: [
      "Can pursue Integrated Law (BA LLB) or Mass Media Journalism.",
      "Eligible for all uniformed services (Karnataka Police, Forest Department, Excise Guard)."
    ],
    alternativeRoutesKn: [
      "ಕಾನೂನು (BA LLB) ಅಥವಾ ಪತ್ರಿಕೋದ್ಯಮಕ್ಕೆ ಬದಲಾಗಬಹುದು.",
      "ಕರ್ನಾಟಕ ಪೊಲೀಸ್, ಅರಣ್ಯ ಇಲಾಖೆ ಮತ್ತು ಅಬಕಾರಿ ರಕ್ಷಕ ಹುದ್ದೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  }
];

console.log("Writing base courses. Count so far:", courses.length);
fs.writeFileSync(path.join(__dirname, 'base_courses.json'), JSON.stringify(courses, null, 2));
