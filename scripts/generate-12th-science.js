/**
 * generate-12th-science.js
 * Generates all 12th Science courses (Medical/Allied and Engineering/Tech)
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
    source: source || "Karnataka Examinations Authority (KEA) / Fee Regulatory Committee",
    sourceUrl: sourceUrl || "https://cetonline.karnataka.gov.in/kea/"
  };
}

const scienceCourses = [
  // -------------------------------------------------------------------------
  // MEDICAL & ALLIED HEALTH (REQUIRES BIOLOGY)
  // -------------------------------------------------------------------------
  {
    id: "mbbs-medicine",
    name: "MBBS (Bachelor of Medicine & Bachelor of Surgery)",
    nameKn: "ಎಂಬಿಬಿಎಸ್ (ವೈದ್ಯಕೀಯ ಪದವಿ - MBBS)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "5.5 Years (4.5 Yrs Academic + 1 Yr Compulsory Rotatory Internship)",
    durationKn: "೫.೫ ವರ್ಷಗಳು (೪.೫ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English. Minimum 50% aggregate (40% for SC/ST/OBC). Mandatory NEET-UG qualification.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತ, ರಸಾಯನ, ಜೀವಶಾಸ್ತ್ರ (PCB) ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳು (೪೦% ಮೀಸಲಾತಿಗೆ) ಹಾಗೂ ನೀಟ್ (NEET-UG) ಅರ್ಹತೆ ಕಡ್ಡಾಯ.",
    entranceExam: "NEET-UG (National Eligibility cum Entrance Test conducted by NTA)",
    entranceExamKn: "ರಾಷ್ಟ್ರೀಯ ಅರ್ಹತಾ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ - ನೀಟ್ (NEET-UG)",
    entranceExams: "NEET-UG (National Eligibility cum Entrance Test conducted by NTA)",
    entranceExamsKn: "ರಾಷ್ಟ್ರೀಯ ಅರ್ಹತಾ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ - ನೀಟ್ (NEET-UG)",
    demandTag: "popular",
    demandReason: "Over 1.5 lakh students from Karnataka appeared for NEET-UG 2024 competing for approximately 11,500 MBBS seats across 70 medical colleges (NMC 2024).",
    demandReasonKn: "ಕರ್ನಾಟಕದ ೭೦ ಮೆಡಿಕಲ್ ಕಾಲೇಜುಗಳಲ್ಲಿನ ಸುಮಾರು ೧೧,೫೦೦ ಎಂಬಿಬಿಎಸ್ ಸೀಟುಗಳಿಗಾಗಿ ೧.೫ ಲಕ್ಷಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿಗಳು ನೀಟ್ ಪರೀಕ್ಷೆ ಬರೆಯುತ್ತಾರೆ (NMC ೨೦೨೪).",
    overview: "The gold standard undergraduate medical degree in India. Comprehensive clinical training in human anatomy, physiology, pathology, pharmacology, surgery, and medicine.",
    overviewKn: "ಭಾರತದ ಅತ್ಯುನ್ನತ ವೈದ್ಯಕೀಯ ಪದವಿ. ಮಾನವ ಅಂಗರಚನಾಶಾಸ್ತ್ರ, ಶರೀರಶಾಸ್ತ್ರ, ಔಷಧಶಾಸ್ತ್ರ, ರೋಗನಿದಾನ, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸಮಗ್ರ ಕ್ಲಿನಿಕಲ್ ಆಸ್ಪತ್ರೆ ತರಬೇತಿ.",
    whatYouStudy: "Anatomy, Physiology, Biochemistry, Pathology, Microbiology, Pharmacology, Forensic Medicine, Community Medicine, Ophthalmology, ENT, Pediatrics, Medicine, Surgery, Obstetrics & Gynecology.",
    whatYouStudyKn: "ಅಂಗರಚನಾಶಾಸ್ತ್ರ, ರೋಗಶಾಸ್ತ್ರ, ಔಷಧಶಾಸ್ತ್ರ, ಫೋರೆನ್ಸಿಕ್ ಮೆಡಿಸಿನ್, ನೇತ್ರಶಾಸ್ತ್ರ, ಇಎನ್‌ಟಿ, ಮಕ್ಕಳ ವೈದ್ಯಕೀಯ, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಸೂತಿ ತಜ್ಞತೆ.",
    coreSubjects: "Anatomy, Physiology, Pathology, Pharmacology, General Medicine, General Surgery",
    coreSubjectsKn: "ಅನಾಟಮಿ, ಫಿಸಿಯಾಲಜಿ, ಪೆಥಾಲಜಿ, ಫಾರ್ಮಾಕಾಲಜಿ, ಮೆಡಿಸಿನ್, ಸರ್ಜರಿ",
    jobsAfter: [
      "Medical Officer in Karnataka Health & Family Welfare Department / PHCs / District Hospitals",
      "Duty Doctor / Resident Medical Officer (RMO) in Apollo, Manipal, Narayana Health, Fortis",
      "Armed Forces Medical Services (AFMS Captain), Clinical Researcher"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳಲ್ಲಿ ವೈದ್ಯಾಧಿಕಾರಿ (Medical Officer)",
      "ಮಣಿಪಾಲ್, ಅಪೋಲೋ, ನಾರಾಯಣ ಹೆಲ್ತ್ ಮುಂತಾದ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ವೈದ್ಯರು",
      "ಭಾರತೀಯ ಸೇನಾ ವೈದ್ಯಕೀಯ ದಳದಲ್ಲಿ ಕ್ಯಾಪ್ಟನ್, ಕ್ಲಿನಿಕಲ್ ಸಂಶೋಧಕ"
    ],
    startingSalary: "₹6.5 - 12.0 LPA (as MBBS Doctor) / ₹18.0 - 45.0 LPA (after MD/MS specialization)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೫ - ೧೨.೦ ಲಕ್ಷ (ವೈದ್ಯರಾಗಿ) / ₹೧೮.೦ - ೪೫.೦ ಲಕ್ಷ (ಸ್ನಾತಕೋತ್ತರ ನಂತರ)",
    higherStudies: "NEET-PG / INI-CET for Doctor of Medicine (MD) or Master of Surgery (MS), followed by Super-specialty (DM/MCh).",
    higherStudiesKn: "ನೀಟ್-ಪಿಜಿ (NEET-PG) ಪರೀಕ್ಷೆ ಮೂಲಕ ಎಂಡಿ (MD) ಅಥವಾ ಎಂಎಸ್ (MS) ಸ್ನಾತಕೋತ್ತರ ವಿಶೇಷತೆ.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/medical-doctor.jpg",
    imageCredit: "Photo by National Cancer Institute on Unsplash",
    imageAlt: "Medical doctor checking patient healthcare diagnosis with stethoscope",
    smallFeeNote: createFeeNote("₹59,850/yr (Govt College) | ₹1,41,000/yr (Govt Quota in Pvt)", "₹೫೯,೮೫೦/ವರ್ಷ (ಸರ್ಕಾರಿ) | ₹೧,೪೧,೦೦೦/ವರ್ಷ (ಖಾಸಗಿಯಲ್ಲಿ ಸರ್ಕಾರಿ ಸೀಟು)", "₹10,92,000/yr (Private Quota)", "₹೧೦,೯೨,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ ಸೀಟು)", "1-year mandatory rural service bond applies for government quota seats in Karnataka under state law.", "ಸರ್ಕಾರಿ ಕೋಟಾದಡಿ ಸೀಟು ಪಡೆದ ವೈದ್ಯರಿಗೆ ೧ ವರ್ಷದ ಗ್ರಾಮೀಣ ಸೇವಾ ಬಾಂಡ್ ಅನ್ವಯಿಸುತ್ತದೆ.", "Karnataka Examinations Authority (KEA) / NMC", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA Karnataka & NTA NEET Portal",
      nameKn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA) & ಎನ್‌ಟಿಎ ನೀಟ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted exclusively through KEA NEET-UG counselling.",
      noteKn: "ಪ್ರವೇಶವು ಸಂಪೂರ್ಣವಾಗಿ ಕೆಇಎ ನೀಟ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನಡೆಯುತ್ತದೆ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB / PCMB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ ಮತ್ತು ಜೀವಶಾಸ್ತ್ರದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Qualify NEET-UG", titleKn: "ನೀಟ್-ಯುಜಿ ಅರ್ಹತೆ", desc: "Score high all-India rank in national NEET entrance examination.", descKn: "ರಾಷ್ಟ್ರೀಯ ನೀಟ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉತ್ತಮ ಆಲ್ ಇಂಡಿಯಾ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Medical Counselling", titleKn: "ಕೆಇಎ ವೈದ್ಯಕೀಯ ಕೌನ್ಸೆಲಿಂಗ್", desc: "Register on KEA portal for government or private medical college seat allotment.", descKn: "ಕೆಇಎ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಾಲೇಜು ಆಯ್ಕೆ ಮತ್ತು ಸೀಟು ಹಂಚಿಕೆ." },
      { step: 4, title: "4.5 Years MBBS + 1 Year Internship", titleKn: "೪.೫ ವರ್ಷ ಎಂಬಿಬಿಎಸ್ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Pre-clinical, para-clinical, clinical subjects and rotatory hospital duties.", descKn: "ಆಸ್ಪತ್ರೆ ವಾರ್ಡ್‌ಗಳಲ್ಲಿ ರೋಗಿಗಳ ತಪಾಸಣೆ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಕರ್ತವ್ಯ." },
      { step: 5, title: "KMC Registration / Post-Graduation", titleKn: "ಕರ್ನಾಟಕ ಮೆಡಿಕಲ್ ಕೌನ್ಸಿಲ್ ನೋಂದಣಿ", desc: "Register with KMC as licensed medical practitioner; prepare for NEET-PG.", descKn: "ಕೆಎಂಸಿ ಲೈಸೆನ್ಸ್ ಪಡೆದು ವೈದ್ಯಕೀಯ ವೃತ್ತಿ ಆರಂಭಿಸಿ ಅಥವಾ ಎಂಡಿ/ಎಂಎಸ್ ಮಾಡಿ." }
    ],
    alternativeRoutes: [
      "If NEET score is not sufficient for MBBS: BDS, BAMS (Ayurveda), B.Sc Nursing, or B.Pharm via KCET.",
      "Eligible for B.Sc Allied Health Sciences, Biotechnology, and Pure Life Science research."
    ],
    alternativeRoutesKn: [
      "ಎಂಬಿಬಿಎಸ್‌ಗೆ ಅಂಕ ಸಾಲದಿದ್ದರೆ: ಬಿಡಿಎಸ್ (ದಂತವೈದ್ಯ), ಬಿಎಎಂಎಸ್ (ಆಯುರ್ವೇದ), ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್ ಅಥವಾ ಬಿ.ಫಾರ್ಮ್.",
      "ಅಲೈಡ್ ಹೆಲ್ತ್ ಸೈನ್ಸಸ್, ಬಯೋಟೆಕ್ನಾಲಜಿ ಮತ್ತು ಐಐಎಸ್ಸಿ ಸಂಶೋಧನಾ ವಿಭಾಗಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "bds-dental",
    name: "BDS (Bachelor of Dental Surgery)",
    nameKn: "ಬಿಡಿಎಸ್ (ದಂತ ವೈದ್ಯಕೀಯ ಪದವಿ - BDS)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "5 Years (4 Years Academic + 1 Year Paid Internship)",
    durationKn: "೫ ವರ್ಷಗಳು (೪ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English (50% aggregate, 40% for SC/ST). NEET-UG qualification mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳು ಮತ್ತು ನೀಟ್ (NEET-UG) ಅರ್ಹತೆ ಕಡ್ಡಾಯ.",
    entranceExam: "NEET-UG via KEA Counselling",
    entranceExamKn: "ಕೆಇಎ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೀಟ್-ಯುಜಿ",
    entranceExams: "NEET-UG via KEA Counselling",
    entranceExamsKn: "ಕೆಇಎ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೀಟ್-ಯುಜಿ",
    demandTag: "popular",
    demandReason: "Karnataka is India's dental education powerhouse with 45+ premier dental colleges (DCI 2024).",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ೪೫ಕ್ಕೂ ಹೆಚ್ಚು ಪ್ರತಿಷ್ಠಿತ ಡೆಂಟಲ್ ಕಾಲೇಜುಗಳಿದ್ದು, ದೇಶದ ಪ್ರಮುಖ ದಂತ ವೈದ್ಯಕೀಯ ಕೇಂದ್ರವಾಗಿದೆ.",
    overview: "Professional degree in dental surgery, oral medicine, orthodontics, prosthodontics, periodontics, and maxillo-facial surgery.",
    overviewKn: "ಹಲ್ಲಿನ ಚಿಕಿತ್ಸೆ, ದವಡೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ರೂಟ್ ಕೆನಾಲ್, ಆರ್ಥೋಡಾಂಟಿಕ್ಸ್ ಮತ್ತು ಒಳಬಾಯಿಯ ರೋಗನಿದಾನದ ಸಮಗ್ರ ದಂತವೈದ್ಯಕೀಯ ಪದವಿ.",
    whatYouStudy: "Dental Anatomy, Oral Pathology, Conservative Dentistry & Endodontics, Oral & Maxillofacial Surgery, Orthodontics, Prosthodontics, Periodontology.",
    whatYouStudyKn: "ದಂತ ಅಂಗರಚನಾಶಾಸ್ತ್ರ, ಓರಲ್ ಸರ್ಜರಿ, ರೂಟ್ ಕೆನಾಲ್ ಚಿಕಿತ್ಸೆ, ಕೃತಕ ಹಲ್ಲುಗಳ ಜೋಡಣೆ (Prosthodontics).",
    coreSubjects: "Oral Surgery, Conservative Dentistry, Orthodontics, Prosthodontics, Periodontics",
    coreSubjectsKn: "ಓರಲ್ ಸರ್ಜರಿ, ಕನ್ಸರ್ವೇಟಿವ್ ಡೆಂಟಿಸ್ಟ್ರಿ, ಆರ್ಥೋಡಾಂಟಿಕ್ಸ್",
    jobsAfter: [
      "Dental Surgeon in Government Hospitals / Community Health Centers",
      "Consultant Dentist in Dental Hospital Chains (Clove Dental, Apollo White)",
      "Owner of Independent Dental Clinic, Maxillofacial Surgeon (after MDS)"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ದಂತ ವೈದ್ಯಾಧಿಕಾರಿ (Dental Surgeon)",
      "ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ದಂತ ತಜ್ಞ, ಸ್ವಂತ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್ ಮಾಲೀಕರು"
    ],
    startingSalary: "₹4.0 - 8.0 LPA / ₹10.0 - 25.0 LPA (with independent clinic)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೦ - ೮.೦ ಲಕ್ಷ / ಸ್ವಂತ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ₹೧೦.೦ - ೨೫.೦ ಲಕ್ಷ",
    higherStudies: "NEET-MDS for 3-Year Master of Dental Surgery (MDS) across 9 clinical specializations.",
    higherStudiesKn: "ನೀಟ್-ಎಂಡಿಎಸ್ (NEET-MDS) ಪರೀಕ್ಷೆ ಮೂಲಕ ೩ ವರ್ಷಗಳ ಎಂಡಿಎಸ್ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/medical-doctor.jpg",
    imageCredit: "Photo by National Cancer Institute on Unsplash",
    imageAlt: "Dentist dental chair patient teeth inspection and surgery tools",
    smallFeeNote: createFeeNote("₹48,000/yr (Govt College) | ₹85,000/yr (Govt Quota in Pvt)", "₹೪೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ) | ₹೮೫,೦೦೦/ವರ್ಷ (ಖಾಸಗಿಯಲ್ಲಿ ಸರ್ಕಾರಿ ಸೀಟು)", "₹4,50,000 - ₹7,00,000/yr (Pvt Quota)", "₹೪,೫೦,೦೦೦ - ₹೭,೦೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ ಸೀಟು)", "Karnataka State Dental Council guidelines.", "ಕರ್ನಾಟಕ ಡೆಂಟಲ್ ಕೌನ್ಸಿಲ್ ನಿಯಮಾವಳಿಗಳು.", "Dental Council of India (DCI) / KEA", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA Karnataka Portal & DCI",
      nameKn: "ಕೆಇಎ ಕರ್ನಾಟಕ ಮತ್ತು ಡಿಸಿಐ",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Allotment via KEA NEET-UG dental counselling.",
      noteKn: "ಕೆಇಎ ನೀಟ್ ದಂತ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "NEET-UG Exam", titleKn: "ನೀಟ್ ಪರೀಕ್ಷೆ", desc: "Qualify national NEET examination.", descKn: "ನೀಟ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಅರ್ಹತೆ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Dental Allotment", titleKn: "ಕೆಇಎ ಸೀಟು ಹಂಚಿಕೆ", desc: "Select government or private dental college in Karnataka.", descKn: "ಕರ್ನಾಟಕದ ಡೆಂಟಲ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ಸೀಟು ಆಯ್ಕೆ." },
      { step: 4, title: "4 Years BDS + 1 Year Internship", titleKn: "೪ ವರ್ಷ ಬಿಡಿಎಸ್ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Pre-clinical phantom lab training and real patient dental extractions/restorations.", descKn: "ಪ್ರಾಯೋಗಿಕ ಲ್ಯಾಬ್ ಮತ್ತು ನೈಜ ರೋಗಿಗಳ ಚಿಕಿತ್ಸಾ ತರಬೇತಿ." },
      { step: 5, title: "Licensed Dental Practice / MDS", titleKn: "ದಂತ ವೈದ್ಯಕೀಯ ಅಭ್ಯಾಸ / ಎಂಡಿಎಸ್", desc: "Register with Karnataka State Dental Council (KSDC) and start practice.", descKn: "ಕೆಎಸ್‌ಡಿಸಿ ನೋಂದಣಿ ಪಡೆದು ಸ್ವಂತ ಕ್ಲಿನಿಕ್ ಆರಂಭಿಸಿ ಅಥವಾ ಎಂಡಿಎಸ್ ಮಾಡಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Public Health (MPH), Hospital Administration (MHA), or Forensic Odontology.",
      "Eligible for Army Dental Corps direct commission."
    ],
    alternativeRoutesKn: [
      "ಪಬ್ಲಿಕ್ ಹೆಲ್ತ್ (MPH) ಅಥವಾ ಹಾಸ್ಪಿಟಲ್ ಅಡ್ಮಿನಿಸ್ಟ್ರೇಷನ್ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಭಾರತೀಯ ಸೇನಾ ದಂತ ವೈದ್ಯಕೀಯ ದಳಕ್ಕೆ (Army Dental Corps) ನೇರ ಪ್ರವೇಶ."
    ]
  },
  {
    id: "bams-ayurveda",
    name: "BAMS (Bachelor of Ayurvedic Medicine & Surgery)",
    nameKn: "ಬಿಎಎಂಎಸ್ (ಆಯುರ್ವೇದ ವೈದ್ಯಕೀಯ ಪದವಿ - BAMS)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "5.5 Years (4.5 Years Academic + 1 Year Internship)",
    durationKn: "೫.೫ ವರ್ಷಗಳು (೪.೫ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English. Mandatory NEET-UG qualification.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತ, ರಸಾಯನ, ಜೀವಶಾಸ್ತ್ರ ಹಾಗೂ ನೀಟ್ (NEET-UG) ಅರ್ಹತೆ ಕಡ್ಡಾಯ.",
    entranceExam: "NEET-UG via KEA AYUSH Counselling",
    entranceExamKn: "ಕೆಇಎ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೀಟ್-ಯುಜಿ",
    entranceExams: "NEET-UG via KEA AYUSH Counselling",
    entranceExamsKn: "ಕೆಇಎ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೀಟ್-ಯುಜಿ",
    demandTag: "high-demand",
    demandReason: "Global recognition of holistic wellness, Ministry of AYUSH initiatives, and lifestyle wellness resorts in Karnataka have elevated BAMS careers.",
    demandReasonKn: "ಆಯುಷ್ ಸಚಿವಾಲಯದ ಉತ್ತೇಜನ ಮತ್ತು ಆಯುರ್ವೇದ ಚಿಕಿತ್ಸಾ ಪದ್ಧತಿಗೆ ಜಾಗತಿಕ ಮನ್ನಣೆ ದೊರೆತಿರುವುದರಿಂದ ಬಿಎಎಂಎಸ್ ವೈದ್ಯರಿಗೆ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "Holistic Indian medical system combining classical Ayurvedic texts (Charaka, Sushruta) with modern diagnostic anatomy, physiology, and pharmacology.",
    overviewKn: "ಶಾಸ್ತ್ರೀಯ ಆಯುರ್ವೇದ ಗ್ರಂಥಗಳು, ಗಿಡಮೂಲಿಕೆ ಚಿಕಿತ್ಸೆ, ಪಂಚಕರ್ಮ ಮತ್ತು ಆಧುನಿಕ ವೈದ್ಯಕೀಯ ರೋಗನಿದಾನ ಪದ್ಧತಿಗಳ ಸಮಗ್ರ ೫.೫ ವರ್ಷಗಳ ವೈದ್ಯಕೀಯ ಪದವಿ.",
    whatYouStudy: "Sanskrit, Padartha Vijnana, Rachana Sharira (Anatomy), Kriya Sharira (Physiology), Dravyaguna (Herbal Pharmacology), Rasashastra, Panchakarma, Shalya Tantra (Surgery), Kaya Chikitsa (Internal Medicine).",
    whatYouStudyKn: "ರಚನಾ ಶಾರೀರ (ಅನಾಟಮಿ), ಕ್ರಿಯಾ ಶಾರೀರ, ದ್ರವ್ಯಗುಣ (ಗಿಡಮೂಲಿಕೆಗಳು), ಪಂಚಕರ್ಮ, ಶಲ್ಯ ತಂತ್ರ (ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ) ಮತ್ತು ಕಾಯಚಿಕಿತ್ಸೆ.",
    coreSubjects: "Dravyaguna, Panchakarma, Kaya Chikitsa, Shalya Tantra, Ayurvedic Pharmacology",
    coreSubjectsKn: "ದ್ರವ್ಯಗುಣ ವಿಜ್ಞಾನ, ಪಂಚಕರ್ಮ, ಕಾಯಚಿಕಿತ್ಸೆ, ಶಲ್ಯ ತಂತ್ರ",
    jobsAfter: [
      "Ayurvedic Medical Officer in Government AYUSH Dispensaries and District Hospitals",
      "Chief Physician in Kottakkal Arya Vaidya Sala, Himalaya Wellness, Patanjali, SDM Ayurveda",
      "Panchakarma Center Owner, Lifestyle Wellness Consultant"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಆಯುಷ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಆಯುರ್ವೇದ ವೈದ್ಯಾಧಿಕಾರಿ (AMO)",
      "ಹಿಮಾಲಯ ವೆಲ್‌ನೆಸ್, ಕೊಟ್ಟಕ್ಕಲ್ ಆರ್ಯ ವೈದ್ಯ ಶಾಲಾ ಮುಂತಾದ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮುಖ್ಯ ವೈದ್ಯರು",
      "ಸ್ವಂತ ಪಂಚಕರ್ಮ ಆಸ್ಪತ್ರೆ ಮಾಲೀಕರು, ಆಯುರ್ವೇದ ಸಲಹೆಗಾರ"
    ],
    startingSalary: "₹4.5 - 8.5 LPA / ₹10.0 - 25.0 LPA (with private clinic/resort)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೮.೫ ಲಕ್ಷ / ಸ್ವಂತ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ₹೧೦.೦ - ೨೫.೦ ಲಕ್ಷ",
    higherStudies: "AIAPGET entrance for 3-Year MD / MS (Ayurveda) in Panchakarma, Shalya Tantra, or Dravyaguna.",
    higherStudiesKn: "ಎಐಎಪಿಜಿಇಟಿ (AIAPGET) ಪರೀಕ್ಷೆ ಮೂಲಕ ೩ ವರ್ಷಗಳ ಎಂಡಿ/ಎಂಎಸ್ (ಆಯುರ್ವೇದ) ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["biology", "helping-people", "farming"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Herbal ayurvedic medicine formulation mortars and natural botanical oils",
    smallFeeNote: createFeeNote("₹35,000 - ₹55,000/yr (Govt College)", "₹೩೫,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,80,000 - ₹3,50,000/yr (Private Quota)", "₹೧,೮೦,೦೦೦ - ₹೩,೫೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ)", "Subsidized government seats available via KEA AYUSH quota.", "ಕೆಇಎ ಆಯುಷ್ ಕೋಟಾದಡಿ ರಿಯಾಯಿತಿ ಶುಲ್ಕದ ಸೀಟುಗಳು ಲಭ್ಯ.", "National Commission for Indian System of Medicine (NCISM) / KEA", "https://ncismindia.org/"),
    entrancePortal: {
      name: "KEA AYUSH Counselling & NCISM",
      nameKn: "ಕೆಇಎ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮತ್ತು ಎನ್‌ಸಿಐಎಸ್‌ಎಂ",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Centralized admission through KEA AYUSH portal.",
      noteKn: "ಕೆಇಎ ಆಯುಷ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "NEET-UG Qualification", titleKn: "ನೀಟ್ ಅರ್ಹತೆ", desc: "Appear for NEET and obtain qualifying cutoff score.", descKn: "ನೀಟ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಅರ್ಹತಾ ಕಟ್‌ಆಫ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA AYUSH Seat Allotment", titleKn: "ಕೆಇಎ ಆಯುಷ್ ಸೀಟು ಹಂಚಿಕೆ", desc: "Participate in KEA AYUSH counselling rounds for BAMS.", descKn: "ಕೆಇಎ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್‌ನಲ್ಲಿ ಭಾಗವಹಿಸಿ ಸೀಟು ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "4.5 Years BAMS + 1 Year Internship", titleKn: "೪.೫ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Rigorous Ayurvedic diagnostic training and hospital rotations.", descKn: "ಆಯುರ್ವೇದ ರೋಗನಿದಾನ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Ayurvedic Medical Practice / MD", titleKn: "ವೈದ್ಯಕೀಯ ಅಭ್ಯಾಸ / ಎಂಡಿ", desc: "Register with Karnataka Ayurvedic and Unani Practitioners Board.", descKn: "ಕರ್ನಾಟಕ ಆಯುರ್ವೇದ ಮಂಡಳಿಯಲ್ಲಿ ನೋಂದಣಿ ಪಡೆದು ವೃತ್ತಿ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can specialize in Panchakarma Therapy, Ayurvedic Cosmetology, or Dietetics.",
      "Eligible for Central Government UPSC Combined Medical Services (Ayurveda)."
    ],
    alternativeRoutesKn: [
      "ಪಂಚಕರ್ಮ ಥೆರಪಿ, ಆಯುರ್ವೇದ ಸೌಂದರ್ಯವರ್ಧಕ ಅಥವಾ ಆಹಾರ ತಜ್ಞತೆಯ ವಿಶೇಷತೆ.",
      "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯುಪಿಎಸ್‌ಸಿ ಆಯುಷ್ ವೈದ್ಯಾಧಿಕಾರಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "bhms-homeopathy",
    name: "BHMS (Bachelor of Homeopathic Medicine & Surgery)",
    nameKn: "ಬಿಹೆಚ್‌ಎಂಎಸ್ (ಹೋಮಿಯೋಪತಿ ವೈದ್ಯಕೀಯ ಪದವಿ - BHMS)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "5.5 Years (4.5 Years Academic + 1 Year Internship)",
    durationKn: "೫.೫ ವರ್ಷಗಳು (೪.೫ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English. Mandatory NEET-UG qualification.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ನೀಟ್ (NEET-UG) ಅರ್ಹತೆ ಕಡ್ಡಾಯ.",
    entranceExam: "NEET-UG via KEA AYUSH Counselling",
    entranceExamKn: "ಕೆಇಎ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೀಟ್-ಯುಜಿ",
    entranceExams: "NEET-UG via KEA AYUSH Counselling",
    entranceExamsKn: "ಕೆಇಎ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೀಟ್-ಯುಜಿ",
    demandTag: "none",
    demandReason: "Widely used alternative medicine stream for chronic disorders, skin conditions and pediatrics.",
    demandReasonKn: "ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆಗಳು, ಚರ್ಮರೋಗ ಮತ್ತು ಮಕ್ಕಳ ಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಜನಪ್ರಿಯ ಪರ್ಯಾಯ ವೈದ್ಯಕೀಯ ಪದ್ಧತಿ.",
    overview: "Classical homeopathic principles ('Like cures like'), repertory, organon of medicine, materia medica, anatomy, and pathology.",
    overviewKn: "ಸಾದೃಶ್ಯ ಚಿಕಿತ್ಸಾ ತತ್ವ, ಹೋಮಿಯೋಪತಿ ಮೆಟೀರಿಯಾ ಮೆಡಿಕಾ, ರೆಪರ್ಟರಿ ಮತ್ತು ಅಂಗರಚನಾಶಾಸ್ತ್ರ ಒಳಗೊಂಡ ೫.೫ ವರ್ಷಗಳ ವೈದ್ಯಕೀಯ ಪದವಿ.",
    whatYouStudy: "Anatomy, Physiology, Organon of Medicine, Homeopathic Pharmacy, Homeopathic Materia Medica, Repertory, Surgery & Obstetrics, Community Medicine.",
    whatYouStudyKn: "ಅನಾಟಮಿ, ಫಿಸಿಯಾಲಜಿ, ಹೋಮಿಯೋಪತಿ ಫಾರ್ಮಸಿ, ಮೆಟೀರಿಯಾ ಮೆಡಿಕಾ ಮತ್ತು ರೆಪರ್ಟರಿ.",
    coreSubjects: "Materia Medica, Organon of Medicine, Repertory, Pathology, Clinical Medicine",
    coreSubjectsKn: "ಮೆಟೀರಿಯಾ ಮೆಡಿಕಾ, ಆರ್ಗನಾನ್ ಆಫ್ ಮೆಡಿಸಿನ್, ರೆಪರ್ಟರಿ",
    jobsAfter: [
      "Homeopathic Medical Officer in Government AYUSH Dispensaries",
      "Consultant Homeopath in Private Clinics, Research Officer in CCRH"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಆಯುಷ್ ಚಿಕಿತ್ಸಾಲಯಗಳಲ್ಲಿ ಹೋಮಿಯೋಪತಿ ವೈದ್ಯಾಧಿಕಾರಿ",
      "ಖಾಸಗಿ ಕ್ಲಿನಿಕ್‌ಗಳಲ್ಲಿ ವೈದ್ಯರು, ಸಿಸಿಆರ್‌ಹೆಚ್ (CCRH) ಸಂಶೋಧಕ"
    ],
    startingSalary: "₹3.8 - 7.0 LPA / Private Practice",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೮ - ೭.೦ ಲಕ್ಷ / ಸ್ವಂತ ಕ್ಲಿನಿಕ್ ಆದಾಯ",
    higherStudies: "MD (Homeopathy) across 7 clinical disciplines via AIAPGET.",
    higherStudiesKn: "ಎಂಡಿ (ಹೋಮಿಯೋಪತಿ) ಸ್ನಾತಕೋತ್ತರ ವಿಶೇಷತೆ.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Homeopathic medicine dilutions and natural herbal tincture bottles",
    smallFeeNote: createFeeNote("₹30,000 - ₹50,000/yr (Govt)", "₹೩೦,೦೦೦ - ₹೫೦,೦೦೦/ವರ್ಷ", "₹1,50,000 - ₹2,80,000/yr (Private)", "₹೧,೫೦,೦೦೦ - ₹೨,೮೦,೦೦೦/ವರ್ಷ", "KEA AYUSH quota guidelines.", "ಕೆಇಎ ಆಯುಷ್ ನಿಯಮಾವಳಿಗಳು.", "National Commission for Homeopathy (NCH)", "https://nch.org.in/"),
    entrancePortal: {
      name: "KEA AYUSH Portal & NCH",
      nameKn: "ಕೆಇಎ ಆಯುಷ್ ಮತ್ತು ಎನ್‌ಸಿಹೆಚ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission via KEA NEET AYUSH counselling.",
      noteKn: "ಕೆಇಎ ನೀಟ್ ಆಯುಷ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "NEET Qualification", titleKn: "ನೀಟ್ ಅರ್ಹತೆ", desc: "Qualify in NEET-UG entrance.", descKn: "ನೀಟ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಅರ್ಹತೆ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA AYUSH Allotment", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Register on KEA portal for BHMS seat.", descKn: "ಕೆಇಎ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಬಿಹೆಚ್‌ಎಂಎಸ್ ಸೀಟು ಆಯ್ಕೆ." },
      { step: 4, title: "5.5 Years BHMS Training", titleKn: "೫.೫ ವರ್ಷಗಳ ಶಿಕ್ಷಣ", desc: "Academic study and 1 year compulsory rotatory internship.", descKn: "ಅಧ್ಯಯನ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಇಂಟರ್ನ್‌ಶಿಪ್ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 5, title: "Practice Registration", titleKn: "ವೈದ್ಯಕೀಯ ಅಭ್ಯಾಸ", desc: "Register with Karnataka Homeopathic Board and establish clinic.", descKn: "ಕರ್ನಾಟಕ ಹೋಮಿಯೋಪತಿ ಮಂಡಳಿಯಲ್ಲಿ ನೋಂದಣಿ ಪಡೆದು ಪ್ರಾಕ್ಟೀಸ್ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Hospital Administration or Clinical Research (Pharmacovigilance)."
    ],
    alternativeRoutesKn: [
      "ಹಾಸ್ಪಿಟಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಥವಾ ಕ್ಲಿನಿಕಲ್ ಸಂಶೋಧನೆಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "bsc-nursing",
    name: "B.Sc Nursing (4-Year Professional Degree)",
    nameKn: "ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್ (೪ ವರ್ಷಗಳ ವೃತ್ತಿಪರ ಪದವಿ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "4 Years (8 Semesters with Clinical Hospital Rotations)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು, ಆಸ್ಪತ್ರೆ ತರಬೇತಿ ಸಹಿತ)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English with minimum 45% aggregate (40% for SC/ST). Mandatory KCET examination.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ ೪೫% ಅಂಕಗಳು (೪೦% ಮೀಸಲಾತಿಗೆ) ಹಾಗೂ ಕೆಸಿಇಟಿ (KCET) ಪರೀಕ್ಷೆ ಕಡ್ಡಾಯ.",
    entranceExam: "KCET (Karnataka Common Entrance Test conducted by KEA)",
    entranceExamKn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA) ನಡೆಸುವ ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ",
    entranceExams: "KCET (Karnataka Common Entrance Test conducted by KEA)",
    entranceExamsKn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA) ನಡೆಸುವ ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "Karnataka is the nursing capital of India with over 400 colleges and exceptional global migration pathways to UK, Canada, Australia and Gulf.",
    demandReasonKn: "೪೦೦ಕ್ಕೂ ಹೆಚ್ಚು ಕಾಲೇಜುಗಳಿರುವ ಕರ್ನಾಟಕವು ನರ್ಸಿಂಗ್ ಶಿಕ್ಷಣದ ಪ್ರಮುಖ ಕೇಂದ್ರ; ಬ್ರಿಟನ್, ಕೆನಡಾ, ಆಸ್ಟ್ರೇಲಿಯಾ ಮತ್ತು ಗಲ್ಫ್ ದೇಶಗಳಲ್ಲಿ ಭಾರಿ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Professional healthcare degree accredited by Indian Nursing Council (INC) and KEA covering critical care, surgical nursing, pediatrics, and community health.",
    overviewKn: "ಭಾರತೀಯ ನರ್ಸಿಂಗ್ ಕೌನ್ಸಿಲ್ (INC) ಮಾನ್ಯತೆ ಪಡೆದ ಪದವಿ; ತೀವ್ರ ನಿಗಾ ಘಟಕ (ICU), ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನರ್ಸಿಂಗ್, ಮಕ್ಕಳ ಆರೈಕೆ ಮತ್ತು ಸಮುದಾಯ ಆರೋಗ್ಯದ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Anatomy, Physiology, Nutrition, Nursing Foundations, Medical-Surgical Nursing, Pharmacology, Community Health Nursing, Mental Health Nursing, Midwifery & Obstetrical Nursing.",
    whatYouStudyKn: "ಶರೀರಶಾಸ್ತ್ರ, ನರ್ಸಿಂಗ್ ಅಡಿಪಾಯಗಳು, ಮೆಡಿಕಲ್-ಸರ್ಜಿಕಲ್ ನರ್ಸಿಂಗ್, ಸಮುದಾಯ ಆರೋಗ್ಯ, ಮಾನಸಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಪ್ರಸೂತಿ ನರ್ಸಿಂಗ್.",
    coreSubjects: "Nursing Foundations, Medical-Surgical Nursing, Community Health, Midwifery & Obstetrics, Nursing Research",
    coreSubjectsKn: "ನರ್ಸಿಂಗ್ ತತ್ವಗಳು, ಸರ್ಜಿಕಲ್ ನರ್ಸಿಂಗ್, ಸಮುದಾಯ ಆರೋಗ್ಯ, ಪ್ರಸೂತಿ ಆರೈಕೆ",
    jobsAfter: [
      "Staff Nurse / Nursing Officer in AIIMS, Victoria, Bowring, Apollo, Fortis, Manipal Hospitals",
      "Registered Nurse in UK (NHS via OET/IELTS), USA (NCLEX-RN), Canada, Germany, Gulf Hospitals",
      "Community Health Officer (CHO in Karnataka Health Department), Nursing Tutor"
    ],
    jobsAfterKn: [
      "ಏಮ್ಸ್, ವಿಕ್ಟೋರಿಯಾ, ಮಣಿಪಾಲ್, ಅಪೋಲೋ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನರ್ಸಿಂಗ್ ಆಫೀಸರ್",
      "ಬ್ರಿಟನ್ (NHS), ಅಮೆರಿಕ (NCLEX), ಜರ್ಮನಿ ಮತ್ತು ಗಲ್ಫ್ ದೇಶಗಳಲ್ಲಿ ನೋಂದಾಯಿತ ನರ್ಸ್ (RN)",
      "ಕರ್ನಾಟಕ ಆರೋಗ್ಯ ಇಲಾಖೆಯಲ್ಲಿ ಕಮ್ಯುನಿಟಿ ಹೆಲ್ತ್ ಆಫೀಸರ್ (CHO), ನರ್ಸಿಂಗ್ ಟ್ಯೂಟರ್"
    ],
    startingSalary: "₹3.5 - 6.5 LPA in India / ₹24.0 - 45.0 LPA Overseas ($45,000 - $75,000/yr in UK/US)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ (ಭಾರತ) / ವಿದೇಶಗಳಲ್ಲಿ ₹೨೪.೦ - ೪೫.೦ ಲಕ್ಷ",
    higherStudies: "M.Sc Nursing in specialized branches (Cardio, Critical Care, Oncology, Pediatrics), Ph.D in Nursing.",
    higherStudiesKn: "ಎಂಎಸ್ಸಿ ನರ್ಸಿಂಗ್ (M.Sc Nursing), ಪಿಹೆಚ್‌ಡಿ ನರ್ಸಿಂಗ್.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/nursing-healthcare.jpg",
    imageCredit: "Photo by Hush Naidoo Jade on Unsplash",
    imageAlt: "Professional registered nurse checking healthcare patient vital signs in hospital",
    smallFeeNote: createFeeNote("₹10,000 - ₹18,000/yr (Govt College)", "₹೧೦,೦೦೦ - ₹೧೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹70,000 - ₹1,40,000/yr (Govt Quota in Pvt)", "₹೭೦,೦೦೦ - ₹೧,೪೦,೦೦೦/ವರ್ಷ", "Direct merit counselling through KEA KCET portal.", "ಕೆಇಎ ಕೆಸಿಇಟಿ ಮೆರಿಟ್ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ನೇರ ಪ್ರವೇಶ.", "Karnataka State Nursing Council (KSNC) / KEA", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "Karnataka Examinations Authority (KEA KCET)",
      nameKn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA KCET)",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "KCET rank is compulsory for B.Sc Nursing admission across all Karnataka institutions.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಕಾಲೇಜುಗಳಲ್ಲಿ ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್ ಪ್ರವೇಶಕ್ಕೆ ಕೆಸಿಇಟಿ ರ್ಯಾಂಕ್ ಕಡ್ಡಾಯ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Appear for KCET (KEA)", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Write KCET examination for Physics, Chemistry and Biology.", descKn: "ಕೆಇಎ ನಡೆಸುವ ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "KEA Option Entry & Allotment", titleKn: "ಕೆಇಎ ಸೀಟು ಹಂಚಿಕೆ", desc: "Choose top nursing institutions during KEA online counselling.", descKn: "ಕೆಇಎ ಆನ್‌ಲೈನ್ ಕೌನ್ಸೆಲಿಂಗ್‌ನಲ್ಲಿ ನರ್ಸಿಂಗ್ ಕಾಲೇಜು ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "4 Years Rigorous Degree", titleKn: "೪ ವರ್ಷಗಳ ವೃತ್ತಿಪರ ಪದವಿ", desc: "Complete clinical hospital postings and nursing research dissertation.", descKn: "ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಕರ್ತವ್ಯ ಮತ್ತು ರೋಗಿ ಆರೈಕೆ ತರಬೇತಿ." },
      { step: 5, title: "KSNC Registration & Global Exams", titleKn: "ಕೌನ್ಸಿಲ್ ನೋಂದಣಿ / ಜಾಗತಿಕ ಪರೀಕ್ಷೆ", desc: "Register as RN & RM with Karnataka State Nursing Council; attempt OET/IELTS/NCLEX for overseas career.", descKn: "ಕೆಎಸ್‌ಎನ್‌ಸಿ ನೋಂದಣಿ ಪಡೆದು ಕೆಲಸ ಆರಂಭಿಸಿ ಅಥವಾ ಓಇಟಿ/ಎನ್‌ಸಿಎಲ್‌ಎಕ್ಸ್ ಬರೆದು ವಿದೇಶಕ್ಕೆ ತೆರಳಿ." }
    ],
    alternativeRoutes: [
      "Can pursue Hospital Administration (MHA), Infection Control Officer, or Clinical Nurse Specialist.",
      "Eligible for Military Nursing Service (MNS) as Commissioned Officer."
    ],
    alternativeRoutesKn: [
      "ಹಾಸ್ಪಿಟಲ್ ಅಡ್ಮಿನಿಸ್ಟ್ರೇಷನ್ (MHA) ಅಥವಾ ಇನ್ಫೆಕ್ಷನ್ ಕಂಟ್ರೋಲ್ ತಜ್ಞರಾಗಬಹುದು.",
      "ಮಿಲಿಟರಿ ನರ್ಸಿಂಗ್ ಸರ್ವೀಸ್ (MNS) ಮೂಲಕ ಸೇನೆಯಲ್ಲಿ ಅಧಿಕಾರಿಯಾಗುವ ಅವಕಾಶ."
    ]
  },
  {
    id: "bsc-agriculture",
    name: "B.Sc (Hons) Agriculture / Farm Science",
    nameKn: "ಬಿಎಸ್ಸಿ (ಆನರ್ಸ್) ಕೃಷಿ ವಿಜ್ಞಾನ (B.Sc Agriculture)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "4 Years (8 Semesters including RAWE Rural Agricultural Work Experience)",
    durationKn: "೪ ವರ್ಷಗಳು (ಗ್ರಾಮೀಣ ಕೃಷಿ ಅನುಭವ ತರಬೇತಿ - RAWE ಸಹಿತ)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & Mathematics / Computer Science. Mandatory KCET Farm Science rank.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಸಿಇಟಿ ಕೃಷಿ ವಿಜ್ಞಾನ (Farm Science) ರ್ಯಾಂಕ್ ಕಡ್ಡಾಯ.",
    entranceExam: "KCET (Farm Science) & Practical Test for Agriculturist Quota (KEA / UAS)",
    entranceExamKn: "ಕೆಸಿಇಟಿ ಕೃಷಿ ವಿಜ್ಞಾನ ಪರೀಕ್ಷೆ ಮತ್ತು ಕೃಷಿಕ ಕೋಟಾ ಪ್ರಾಯೋಗಿಕ ಪರೀಕ್ಷೆ",
    entranceExams: "KCET (Farm Science) & Practical Test for Agriculturist Quota (KEA / UAS)",
    entranceExamsKn: "ಕೆಸಿಇಟಿ ಕೃಷಿ ವಿಜ್ಞಾನ ಪರೀಕ್ಷೆ ಮತ್ತು ಕೃಷಿಕ ಕೋಟಾ ಪ್ರಾಯೋಗಿಕ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "Agriculture Officers in Government, Banking (Agriculture Field Officer AFO), and precision agribusinesses offer unmatched job security.",
    demandReasonKn: "ಸರ್ಕಾರಿ ಕೃಷಿ ಅಧಿಕಾರಿ (AO), ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ಅಗ್ರಿಕಲ್ಚರ್ ಫೀಲ್ಡ್ ಆಫೀಸರ್ (AFO) ಮತ್ತು ಕೃಷಿ ಉದ್ಯಮಗಳಲ್ಲಿ ಉನ್ನತ ಉದ್ಯೋಗ ಭದ್ರತೆ.",
    overview: "Comprehensive agricultural science program across UAS Bangalore, UAS Dharwad, UAS Raichur and KSNUAHS Shivamogga under ICAR accreditation.",
    overviewKn: "ಬೆಂಗಳೂರು, ಧಾರವಾಡ, ರಾಯಚೂರು ಮತ್ತು ಶಿವಮೊಗ್ಗ ಕೃಷಿ ವಿವಿಗಳಲ್ಲಿ ಐಸಿಎಆರ್ ಮಾನ್ಯತೆ ಪಡೆದ ಬೆಳೆ ವಿಜ್ಞಾನ, ಮಣ್ಣು ವಿಜ್ಞಾನ, ಕೀಟಶಾಸ್ತ್ರ ಮತ್ತು ಹಸಿರು ತಂತ್ರಜ್ಞಾನದ ೪ ವರ್ಷಗಳ ಪದವಿ.",
    whatYouStudy: "Agronomy, Soil Science & Agricultural Chemistry, Genetics & Plant Breeding, Entomology, Plant Pathology, Agricultural Economics, Horticulture, RAWE village stay.",
    whatYouStudyKn: "ಕೃಷಿ ವಿಜ್ಞಾನ, ಮಣ್ಣು ಪರೀಕ್ಷೆ, ಸಸ್ಯ ತಳಿವಿಜ್ಞಾನ, ಕೀಟಶಾಸ್ತ್ರ, ಕೃಷಿ ಅರ್ಥಶಾಸ್ತ್ರ, ತೋಟಗಾರಿಕೆ ಮತ್ತು ಹಳ್ಳಿಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಕೃಷಿ ತರಬೇತಿ (RAWE).",
    coreSubjects: "Agronomy, Genetics & Plant Breeding, Soil Science, Agricultural Economics, Plant Pathology",
    coreSubjectsKn: "ಅಗ್ರೋನಮಿ, ಸಸ್ಯ ತಳಿವಿಜ್ಞಾನ, ಮಣ್ಣಿನ ವಿಜ್ಞಾನ, ಕೃಷಿ ಅರ್ಥಶಾಸ್ತ್ರ",
    jobsAfter: [
      "Agriculture Officer (AO) / Assistant Agriculture Officer (AAO) in Karnataka Agriculture Department",
      "Agriculture Field Officer (AFO Scale-I) in Public Sector Banks via IBPS SO",
      "Scientist in ICAR, Seed Production Specialist in Syngenta, Bayer, Mahyco, Rasi Seeds"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆಯಲ್ಲಿ ಕೃಷಿ ಅಧಿಕಾರಿ (AO) / ಸಹಾಯಕ ಕೃಷಿ ಅಧಿಕಾರಿ (AAO)",
      "ಸರ್ಕಾರಿ ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ಅಗ್ರಿಕಲ್ಚರ್ ಫೀಲ್ಡ್ ಆಫೀಸರ್ (IBPS SO AFO ಹುದ್ದೆ)",
      "ಐಸಿಎಆರ್ ಕೃಷಿ ವಿಜ್ಞಾನಿ, ಪ್ರಮುಖ ಬೀಜ ಮತ್ತು ಗೊಬ್ಬರ ಕಂಪನಿಗಳಲ್ಲಿ ಕೃಷಿ ತಜ್ಞ"
    ],
    startingSalary: "₹4.5 - 9.0 LPA / Bank Scale-I Officer Pay",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೯.೦ ಲಕ್ಷ / ಬ್ಯಾಂಕ್ ಆಫೀಸರ್ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "ICAR AIEEA-PG for M.Sc (Agriculture) in Agronomy, Plant Breeding, or Ph.D.",
    higherStudiesKn: "ಐಸಿಎಆರ್ ಪರೀಕ್ಷೆ ಮೂಲಕ ಎಂಎಸ್ಸಿ ಕೃಷಿ (M.Sc Agriculture) ಮತ್ತು ಪಿಹೆಚ್‌ಡಿ.",
    interestTags: ["farming", "biology", "helping-people"],
    image: "assets/images/agriculture-field.jpg",
    imageCredit: "Photo by Jesse Gardner on Unsplash",
    imageAlt: "Agricultural scientist inspecting healthy green crop harvest field",
    smallFeeNote: createFeeNote("₹28,000 - ₹38,000/yr (Govt State Farm Universities)", "₹೨೮,೦೦೦ - ₹೩೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ ಕೃಷಿ ವಿವಿಗಳು)", "No commercial private colleges", "ಸರ್ಕಾರಿ ಮಾನ್ಯತೆ ಪಡೆದ ವಿವಿಗಳು", "40% reservation quota dedicated specifically for children of genuine agriculturists / farmers in Karnataka.", "ಕರ್ನಾಟಕದ ನೈಜ ಕೃಷಿಕರ ಮಕ್ಕಳಿಗೆ ೪೦% ಕೃಷಿಕ ಮೀಸಲಾತಿ ಕೋಟಾ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ.", "Indian Council of Agricultural Research (ICAR) / KEA", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA KCET Farm Science & UAS Bangalore",
      nameKn: "ಕೆಇಎ ಕೃಷಿ ವಿಜ್ಞಾನ ಮತ್ತು ಕೃಷಿ ವಿವಿ ಬೆಂಗಳೂರು",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted strictly on KCET Farm Science merit and practical test.",
      noteKn: "ಕೆಸಿಇಟಿ ಕೃಷಿ ವಿಜ್ಞಾನ ರ್ಯಾಂಕ್ ಮತ್ತು ಕೃಷಿಕ ಪ್ರಾಯೋಗಿಕ ಪರೀಕ್ಷೆಯ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB / PCMB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Farm Science & Practical Exam", titleKn: "ಕೆಸಿಇಟಿ & ಕೃಷಿಕ ಪರೀಕ್ಷೆ", desc: "Write KCET; attend Agriculturist practical test at UAS campus if eligible for quota.", descKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ ಮತ್ತು ಕೃಷಿ ವಿವಿ ಕೇಂದ್ರದಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "KEA Farm Science Counselling", titleKn: "ಕೆಇಎ ಕೌನ್ಸೆಲಿಂಗ್", desc: "Choose B.Sc (Hons) Agriculture in GKVK Bengaluru, Dharwad, Raichur or Shivamogga.", descKn: "ಬೆಂಗಳೂರು (GKVK), ಧಾರವಾಡ, ರಾಯಚೂರು ಅಥವಾ ಶಿವಮೊಗ್ಗ ಕೃಷಿ ಕಾಲೇಜು ಆಯ್ಕೆ." },
      { step: 4, title: "4-Year Applied Agricultural Study", titleKn: "೪ ವರ್ಷಗಳ ಕೃಷಿ ಪದವಿ", desc: "Includes field crop production, lab research, and 6-month village stay (RAWE).", descKn: "ಹೊಲದಲ್ಲಿ ಬೆಳೆ ಬೆಳೆಯುವಿಕೆ, ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ಹಳ್ಳಿಗಳಲ್ಲಿ ತರಬೇತಿ." },
      { step: 5, title: "Agriculture Officer / Banking AFO", titleKn: "ಕೃಷಿ ಅಧಿಕಾರಿ / ಬ್ಯಾಂಕ್ ಎಎಫ್‌ಒ", desc: "Clear IBPS SO AFO or KPSC Agriculture Officer exams for immediate gazetted-equivalent career.", descKn: "ಐಬಿಪಿಎಸ್ ಎಎಫ್‌ಒ ಅಥವಾ ಕೆಪಿಎಸ್‌ಸಿ ಕೃಷಿ ಅಧಿಕಾರಿ ಪರೀಕ್ಷೆ ಬರೆದು ಉನ್ನತ ಹುದ್ದೆ ಪಡೆಯಿರಿ." }
    ],
    alternativeRoutes: [
      "Can choose allied farm branches: Horticulture, Forestry, Sericulture, Food Technology, or Dairy Technology via KCET.",
      "Eligible for Civil Services (UPSC CSE / KPSC KAS) with Agriculture optional subject."
    ],
    alternativeRoutesKn: [
      "ತೋಟಗಾರಿಕೆ (B.Sc Horticulture), ಅರಣ್ಯಶಾಸ್ತ್ರ (Forestry) ಅಥವಾ ಡೈರಿ ತಂತ್ರಜ್ಞಾನಕ್ಕೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಕೃಷಿ ಐಚ್ಛಿಕ ವಿಷಯದೊಂದಿಗೆ ಐಎಎಸ್/ಕೆಎಎಸ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅತ್ಯಂತ ಅನುಕೂಲಕರ."
    ]
  },
  {
    id: "bvsc-veterinary",
    name: "B.V.Sc & A.H. (Bachelor of Veterinary Science & Animal Husbandry)",
    nameKn: "ಬಿ.ವಿ.ಎಸ್ಸಿ & ಎ.ಹೆಚ್ (ಪಶುವೈದ್ಯಕೀಯ ಪದವಿ - Veterinary)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "5.5 Years (4.5 Years Academic + 1 Year Internship)",
    durationKn: "೫.೫ ವರ್ಷಗಳು (೪.೫ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಇಂಟರ್ನ್‌ಶಿಪ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English (min 50% aggregate, 40% for SC/ST). Mandatory KCET Veterinary rank.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳು ಮತ್ತು ಕೆಸಿಇಟಿ ಪಶುವೈದ್ಯಕೀಯ ರ್ಯಾಂಕ್ ಕಡ್ಡಾಯ.",
    entranceExam: "KCET (Veterinary Merit calculated from PCB marks) via KEA / KVAFSU",
    entranceExamKn: "ಕೆಇಎ ಮೂಲಕ ಕೆಸಿಇಟಿ ಪಶುವೈದ್ಯಕೀಯ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "KCET (Veterinary Merit calculated from PCB marks) via KEA / KVAFSU",
    entranceExamsKn: "ಕೆಇಎ ಮೂಲಕ ಕೆಸಿಇಟಿ ಪಶುವೈದ್ಯಕೀಯ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "Exceptional demand with 100% government and dairy recruitment across Karnataka Milk Federation (NANDINI / KMF) and Animal Husbandry Dept.",
    demandReasonKn: "ಕರ್ನಾಟಕ ಹಾಲು ಒಕ್ಕೂಟ (ನಂದಿನಿ/KMF) ಮತ್ತು ಪಶುಸಂಗೋಪನಾ ಇಲಾಖೆಯಲ್ಲಿ ನೂರಕ್ಕೆ ನೂರು ಉದ್ಯೋಗ ಭದ್ರತೆ ಹೊಂದಿರುವ ಉನ್ನತ ಕೋರ್ಸ್.",
    overview: "Veterinary medicine, animal surgery, livestock breeding, poultry science, wildlife conservation, and dairy herd health management under KVAFSU Bidar.",
    overviewKn: "ಪ್ರಾಣಿಗಳ ಚಿಕಿತ್ಸೆ, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಹೈನುಗಾರಿಕೆ, ನಂದಿನಿ ಡೇರಿ ನಿರ್ವಹಣೆ, ಕೋಳಿ ಸಾಕಾಣಿಕೆ ಮತ್ತು ವನ್ಯಜೀವಿ ಆರೈಕೆಯ ಸಮಗ್ರ ೫.೫ ವರ್ಷಗಳ ಪಶುವೈದ್ಯಕೀಯ ಪದವಿ.",
    whatYouStudy: "Veterinary Anatomy, Physiology, Animal Genetics, Livestock Production, Veterinary Microbiology, Pathology, Pharmacology, Veterinary Surgery & Radiology, Gynaecology & Obstetrics.",
    whatYouStudyKn: "ಪಶು ಅಂಗರಚನಾಶಾಸ್ತ್ರ, ರೋಗನಿದಾನ, ಪಶು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಗರ್ಭಧಾರಣೆ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಡೇರಿ ಜಾನುವಾರು ಆರೈಕೆ.",
    coreSubjects: "Veterinary Medicine, Animal Surgery, Animal Genetics & Breeding, Livestock Management, Veterinary Pathology",
    coreSubjectsKn: "ಪಶು ವೈದ್ಯಕೀಯ, ಪಶು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ತಳಿ ಅಭಿವೃದ್ಧಿ, ಲೈವ್‌ಸ್ಟಾಕ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್",
    jobsAfter: [
      "Veterinary Officer (VO) in Karnataka Animal Husbandry & Veterinary Services Department",
      "Veterinary Consultant in Karnataka Milk Federation (KMF - Nandini Dairy)",
      "Zoo / Wildlife Veterinarian in Bannerghatta, Mysuru Zoo, National Parks, Pet Hospital Specialist"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕ ಪಶುಸಂಗೋಪನಾ ಇಲಾಖೆಯಲ್ಲಿ ಪಶುವೈದ್ಯಾಧಿಕಾರಿ (Veterinary Officer)",
      "ಕರ್ನಾಟಕ ಹಾಲು ಒಕ್ಕೂಟ (ನಂದಿನಿ - KMF) ಸಂಸ್ಥೆಯಲ್ಲಿ ತಾಂತ್ರಿಕ ಪಶುವೈದ್ಯರು",
      "ಮೈಸೂರು ಮೃಗಾಲಯ, ಬನ್ನೇರುಘಟ್ಟ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನದಲ್ಲಿ ವನ್ಯಜೀವಿ ವೈದ್ಯರು, ಪೆಟ್ ಕ್ಲಿನಿಕ್ ತಜ್ಞ"
    ],
    startingSalary: "₹6.0 - 11.0 LPA / State Gazetted Pay Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೦ - ೧೧.೦ ಲಕ್ಷ / ರಾಜ್ಯ ಗೆಜೆಟೆಡ್ ಅಧಿಕಾರಿ ವೇತನ",
    higherStudies: "M.V.Sc (Master of Veterinary Science) in Surgery, Medicine, Gynaecology, or Ph.D.",
    higherStudiesKn: "ಎಂ.ವಿ.ಎಸ್ಸಿ (M.V.Sc) ಸ್ನಾತಕೋತ್ತರ ಪದವಿ ಮತ್ತು ಸಂಶೋಧನೆ.",
    interestTags: ["biology", "helping-people", "farming"],
    image: "assets/images/agriculture-field.jpg",
    imageCredit: "Photo by Jesse Gardner on Unsplash",
    imageAlt: "Veterinarian veterinary doctor caring for livestock animal health",
    smallFeeNote: createFeeNote("₹35,000 - ₹55,000/yr (Govt Veterinary Colleges)", "₹೩೫,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "Direct state merit quota", "ಸರ್ಕಾರಿ ಮೆರಿಟ್ ಸೀಟುಗಳು", "Offered at Veterinary Colleges in Bengaluru (Hebbal), Bidar, Shivamogga, Hassan, Gadag.", "ಹೆಬ್ಬಾಳ (ಬೆಂಗಳೂರು), ಬೀದರ್, ಶಿವಮೊಗ್ಗ, ಹಾಸನ, ಗದಗ ಪಶುವೈದ್ಯಕೀಯ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ.", "Veterinary Council of India (VCI) / KVAFSU", "https://kvafsu.edu.in/"),
    entrancePortal: {
      name: "KVAFSU Bidar & KEA KCET",
      nameKn: "ಕೆವಿಎಎಫ್‌ಎಸ್‌ಯು ಬೀದರ್ ಮತ್ತು ಕೆಇಎ",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted strictly on KCET PCB Veterinary rank.",
      noteKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಬಿ ಪಶುವೈದ್ಯಕೀಯ ರ್ಯಾಂಕ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB / PCMB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Target top ranking in KCET PCB stream.", descKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಬಿ ವಿಭಾಗದಲ್ಲಿ ಉನ್ನತ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Veterinary Allotment", titleKn: "ಕೆಇಎ ಸೀಟು ಹಂಚಿಕೆ", desc: "Select Bangalore (Hebbal), Bidar, Shivamogga, or Hassan Veterinary college.", descKn: "ಹೆಬ್ಬಾಳ, ಬೀದರ್ ಅಥವಾ ಶಿವಮೊಗ್ಗ ಕಾಲೇಜುಗಳಲ್ಲಿ ಸೀಟು ಆಯ್ಕೆ." },
      { step: 4, title: "5.5 Years Clinical Training", titleKn: "೫.೫ ವರ್ಷಗಳ ತರಬೇತಿ", desc: "Hospital duties, village livestock vaccination camps, and 1 year rotatory internship.", descKn: "ಪಶು ಆಸ್ಪತ್ರೆ ಕರ್ತವ್ಯಗಳು ಮತ್ತು ೧ ವರ್ಷದ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Gazetted Veterinary Officer", titleKn: "ಗೆಜೆಟೆಡ್ ಪಶುವೈದ್ಯಾಧಿಕಾರಿ", desc: "Join State Animal Husbandry Department as Veterinary Officer or KMF Nandini.", descKn: "ಪಶುಸಂಗೋಪನಾ ಇಲಾಖೆ ಅಥವಾ ನಂದಿನಿ ಹಾಲು ಒಕ್ಕೂಟದಲ್ಲಿ ವೈದ್ಯಾಧಿಕಾರಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can establish specialized private pet surgery hospital or commercial livestock breeding consultancy.",
      "Eligible for ICAR Agricultural Research Service (ARS) Scientist examination."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಪೆಟ್ ಕ್ಲಿನಿಕ್ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಆರಂಭಿಸಬಹುದು.",
      "ಐಸಿಎಆರ್ ಕೃಷಿ ಸಂಶೋಧನಾ ವಿಜ್ಞಾನಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "b-pharm",
    name: "B.Pharm (Bachelor of Pharmacy - 4 Years)",
    nameKn: "ಬಿ.ಫಾರ್ಮ್ (ಫಾರ್ಮಸಿ ಪದವಿ - B.Pharm)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology_or_Maths"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry and EITHER Biology OR Mathematics. KCET B.Pharm rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತ, ರಸಾಯನ ಹಾಗೂ ಜೀವಶಾಸ್ತ್ರ ಅಥವಾ ಗಣಿತ (PCB ಅಥವಾ PCM) ಮತ್ತು ಕೆಸಿಇಟಿ ಅರ್ಹತೆ.",
    entranceExam: "KCET (Karnataka Common Entrance Test via KEA)",
    entranceExamKn: "ಕೆಇಎ ನಡೆಸುವ ಕೆಸಿಇಟಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    entranceExams: "KCET (Karnataka Common Entrance Test via KEA)",
    entranceExamsKn: "ಕೆಇಎ ನಡೆಸುವ ಕೆಸಿಇಟಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "India is the 'Pharmacy of the World'. Bengaluru and Hyderabad pharma-biotech belts recruit formulation, QA and regulatory officers continuously.",
    demandReasonKn: "ಭಾರತದ ಪ್ರಮುಖ ಫಾರ್ಮಾ ಮತ್ತು ಬಯೋಟೆಕ್ ಕಂಪನಿಗಳಲ್ಲಿ ಔಷಧ ಸಂಶೋಧನೆ, ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲ್ ಮತ್ತು ಡ್ರಗ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ ಹುದ್ದೆಗಳಿಗೆ ಸದಾ ಬೇಡಿಕೆ.",
    overview: "Pharmacy Council of India (PCI) standardized curriculum in drug synthesis, medicinal chemistry, formulation of tablets/capsules/vaccines, and clinical drug trials.",
    overviewKn: "ಔಷಧ ತಯಾರಿಕೆ, ಲಸಿಕೆಗಳು, ಮಾತ್ರೆಗಳ ಉತ್ಪಾದನೆ, ಮೆಡಿಸಿನಲ್ ಕೆಮಿಸ್ಟ್ರಿ, ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲ್ ಮತ್ತು ಡ್ರಗ್ ಟೆಸ್ಟಿಂಗ್ ಕುರಿತ ೪ ವರ್ಷಗಳ ಅಧಿಕೃತ ಪದವಿ.",
    whatYouStudy: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacology, Pharmacognosy, Pharmaceutical Analysis, Biopharmaceutics, Regulatory Affairs, Industrial Pharmacy.",
    whatYouStudyKn: "ಔಷಧ ವಿಜ್ಞಾನ, ಮೆಡಿಸಿನಲ್ ಕೆಮಿಸ್ಟ್ರಿ, ಫಾರ್ಮಾಕಾಲಜಿ, ಔಷಧ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಕೈಗಾರಿಕಾ ಫಾರ್ಮಸಿ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    coreSubjects: "Pharmaceutics, Medicinal Chemistry, Pharmacology, Pharmaceutical Analysis, Regulatory Affairs",
    coreSubjectsKn: "ಫಾರ್ಮಾಸ್ಯೂಟಿಕ್ಸ್, ಮೆಡಿಸಿನಲ್ ಕೆಮಿಸ್ಟ್ರಿ, ಫಾರ್ಮಾಕಾಲಜಿ, ಡ್ರಗ್ ಅನಾಲಿಸಿಸ್",
    jobsAfter: [
      "Drug Inspector in Karnataka Drugs Control Department (via KPSC)",
      "Formulation & Research Scientist, Quality Assurance (QA/QC) Officer in Biocon, Sun Pharma, Cipla",
      "Registered Pharmacist, Clinical Data Manager, Medical Regulatory Affairs Officer"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕ ಔಷಧ ನಿಯಂತ್ರಣ ಇಲಾಖೆಯಲ್ಲಿ ಡ್ರಗ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ (Drug Inspector)",
      "ಬಯೋಕಾನ್, ಸಿಪ್ಲಾ, ಸನ್ ಫಾರ್ಮಾಗಳಲ್ಲಿ ಫಾರ್ಮುಲೇಶನ್ ವಿಜ್ಞಾನಿ, ಕ್ಯೂಎ/ಕ್ಯೂಸಿ ಆಫೀಸರ್",
      "ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್, ಕ್ಲಿನಿಕಲ್ ಡೇಟಾ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹3.5 - 6.5 LPA / ₹8.0 - 16.0 LPA (after M.Pharm/R&D)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ಎಂ.ಫಾರ್ಮ್ ನಂತರ ₹೮.೦ - ೧೬.೦ ಲಕ್ಷ",
    higherStudies: "GPAT examination for M.Pharm (Pharmaceutics, Pharmacology, Regulatory Affairs) or MBA in Pharma Management.",
    higherStudiesKn: "ಜಿಪ್ಯಾಟ್ (GPAT) ಪರೀಕ್ಷೆ ಮೂಲಕ ಎಂ.ಫಾರ್ಮ್ (M.Pharm) ಅಥವಾ ಫಾರ್ಮಾ ಎಂಬಿಎ.",
    interestTags: ["biology", "helping-people", "machines"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Pharmaceutical capsules manufacturing and research drug discovery testing",
    smallFeeNote: createFeeNote("₹18,000 - ₹35,000/yr (Govt College)", "₹೧೮,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹65,000 - ₹1,20,000/yr (Govt Quota in Pvt)", "₹೬೫,೦೦೦ - ₹೧,೨೦,೦೦೦/ವರ್ಷ", "PCI recognized institutions under KEA counselling.", "ಕೆಇಎ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ಪ್ರವೇಶ.", "Pharmacy Council of India (PCI) / KEA", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "Karnataka Examinations Authority (KCET B.Pharm)",
      nameKn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (ಕೆಸಿಇಟಿ)",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is based on KCET PCB or PCM rank.",
      noteKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಬಿ ಅಥವಾ ಪಿಸಿಎಂ ರ್ಯಾಂಕ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB or PCM)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB ಅಥವಾ PCM)", desc: "Pass 12th with Physics, Chemistry and Biology OR Maths.", descKn: "ಪಿಸಿಬಿ ಅಥವಾ ಪಿಸಿಎಂ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Appear for KCET to secure state pharmacy rank.", descKn: "ಕೆಸಿಇಟಿ ಬರೆದು ಫಾರ್ಮಸಿ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA B.Pharm Allotment", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Select premier government or private pharmacy college.", descKn: "ಕೆಇಎ ಕೌನ್ಸೆಲಿಂಗ್‌ನಲ್ಲಿ ಫಾರ್ಮಸಿ ಕಾಲೇಜು ಆಯ್ಕೆ." },
      { step: 4, title: "4 Years B.Pharm Degree", titleKn: "೪ ವರ್ಷಗಳ ಪದವಿ", desc: "Study drug formulation, laboratory testing, and industrial training.", descKn: "ಔಷಧ ತಯಾರಿಕೆ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ತರಬೇತಿ." },
      { step: 5, title: "Registered Pharmacist / Scientist", titleKn: "ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್ / ವಿಜ್ಞಾನಿ", desc: "Register with Karnataka State Pharmacy Council; join pharma industry or write Drug Inspector exam.", descKn: "ಕೆಎಸ್‌ಪಿಸಿ ಲೈಸೆನ್ಸ್ ಪಡೆದು ಫಾರ್ಮಾ ಕಂಪನಿ ಸೇರಿ ಅಥವಾ ಡ್ರಗ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." }
    ],
    alternativeRoutes: [
      "Can progress to Pharm.D (Post-Baccalaureate 3 years) for clinical hospital pharmacy practice.",
      "Can establish wholesale pharmaceutical distribution enterprise or clinical research organisation."
    ],
    alternativeRoutesKn: [
      "೩ ವರ್ಷಗಳ ಫಾರ್ಮ್.ಡಿ (Post-Baccalaureate) ಕೋರ್ಸ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಸ್ವಂತ ಫಾರ್ಮಾ ಡಿಸ್ಟ್ರಿಬ್ಯೂಷನ್ ಅಥವಾ ಕ್ಲಿನಿಕಲ್ ಸಂಶೋಧನಾ ಕೇಂದ್ರ ಸ್ಥಾಪನೆ."
    ]
  },
  {
    id: "pharm-d",
    name: "Pharm.D (Doctor of Pharmacy - 6-Year Professional Degree)",
    nameKn: "ಫಾರ್ಮ್.ಡಿ (ಡಾಕ್ಟರ್ ಆಫ್ ಫಾರ್ಮಸಿ - ೬ ವರ್ಷ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology_or_Maths"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "6 Years (5 Years Academic + 1 Year Hospital Residency Internship)",
    durationKn: "೬ ವರ್ಷಗಳು (೫ ವರ್ಷ ಅಧ್ಯಯನ + ೧ ವರ್ಷ ಆಸ್ಪತ್ರೆ ರೆಸಿಡೆನ್ಸಿ)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry and Biology OR Mathematics. KCET Pharm.D rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಅಥವಾ ಪಿಸಿಎಂ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಸಿಇಟಿ ಫಾರ್ಮ್.ಡಿ ರ್ಯಾಂಕ್.",
    entranceExam: "KCET (Pharm.D Quota via KEA Counselling)",
    entranceExamKn: "ಕೆಇಎ ಮೂಲಕ ಕೆಸಿಇಟಿ ಫಾರ್ಮ್.ಡಿ ಕೌನ್ಸೆಲಿಂಗ್",
    entranceExams: "KCET (Pharm.D Quota via KEA Counselling)",
    entranceExamsKn: "ಕೆಇಎ ಮೂಲಕ ಕೆಸಿಇಟಿ ಫಾರ್ಮ್.ಡಿ ಕೌನ್ಸೆಲಿಂಗ್",
    demandTag: "emerging",
    demandReason: "Global trend towards Clinical Pharmacy, Hospital Ward Rounds, Adverse Drug Reaction monitoring and US/UK clinical research.",
    demandReasonKn: "ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಕ್ಲಿನಿಕಲ್ ಫಾರ್ಮಸಿಸ್ಟ್‌ಗಳು ಮತ್ತು ವಿದೇಶಿ ಕ್ಲಿನಿಕಲ್ ರಿಸರ್ಚ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಡಾಕ್ಟರ್ ಆಫ್ ಫಾರ್ಮಸಿ ಪದವೀಧರರಿಗೆ ಹೆಚ್ಚಿನ ಮನ್ನಣೆ.",
    overview: "Doctoral level clinical pharmacy degree recognized by PCI focusing on patient drug therapy management, ward rounds with physicians, and clinical trials.",
    overviewKn: "ವೈದ್ಯರೊಂದಿಗೆ ರೋಗಿಗಳಿಗೆ ಸೂಕ್ತ ಔಷಧ ನಿರ್ಧಾರ, ಡ್ರಗ್ ಇಂಟರ್ಯಾಕ್ಷನ್ ತಡೆ ಮತ್ತು ಕ್ಲಿನಿಕಲ್ ಟ್ರಯಲ್ಸ್ ಕುರಿತ ೬ ವರ್ಷಗಳ ಉನ್ನತ ಡಾಕ್ಟರಲ್ ಪದವಿ.",
    whatYouStudy: "Clinical Pharmacokinetics, Pharmacotherapeutics, Hospital Pharmacy, Clinical Toxicology, Pharmacoepidemiology, Biostatistics, Clinical Research, 1-year Clinical Residency.",
    whatYouStudyKn: "ಕ್ಲಿನಿಕಲ್ ಫಾರ್ಮಾಕೋಕೈನೆಟಿಕ್ಸ್, ಔಷಧ ಚಿಕಿತ್ಸೆಗಳು, ಟಾಕ್ಸಿಕಾಲಜಿ, ಕ್ಲಿನಿಕಲ್ ಸಂಶೋಧನೆ ಮತ್ತು ೧ ವರ್ಷ ಆಸ್ಪತ್ರೆ ರೆಸಿಡೆನ್ಸಿ.",
    coreSubjects: "Pharmacotherapeutics, Hospital & Clinical Pharmacy, Clinical Toxicology, Clinical Pharmacokinetics",
    coreSubjectsKn: "ಫಾರ್ಮಾಕೋಥೆರಪೆಟಿಕ್ಸ್, ಕ್ಲಿನಿಕಲ್ ಫಾರ್ಮಸಿ, ಕ್ಲಿನಿಕಲ್ ರಿಸರ್ಚ್",
    jobsAfter: [
      "Clinical Pharmacist in Multi-Specialty Hospitals (Manipal, Narayana Health, Aster)",
      "Clinical Research Associate, Drug Safety Specialist (Pharmacovigilance) in Quintiles, Novo Nordisk",
      "Medical Advisor in Pharmaceutical Multi-Nationals"
    ],
    jobsAfterKn: [
      "ಮಲ್ಟಿ-ಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಕ್ಲಿನಿಕಲ್ ಫಾರ್ಮಸಿಸ್ಟ್",
      "ಕ್ಲಿನಿಕಲ್ ರಿಸರ್ಚ್ ಅಸೋಸಿಯೇಟ್, ಫಾರ್ಮಾಕೋವಿಜಿಲೆನ್ಸ್ ಡ್ರಗ್ ಸೇಫ್ಟಿ ಸ್ಪೆಷಲಿಸ್ಟ್",
      "ಅಂತರರಾಷ್ಟ್ರೀಯ ಫಾರ್ಮಾ ಕಂಪನಿಗಳಲ್ಲಿ ವೈದ್ಯಕೀಯ ಸಲಹೆಗಾರ"
    ],
    startingSalary: "₹4.5 - 8.5 LPA / ₹15.0 - 30.0 LPA Overseas (after board exams)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೮.೫ ಲಕ್ಷ / ವಿದೇಶಗಳಲ್ಲಿ ₹೧೫.೦ - ೩೦.೦ ಲಕ್ಷ",
    higherStudies: "Post-Doctoral Fellowships, Ph.D, or US NAPLEX examination for licensed clinical pharmacy practice in USA/Canada.",
    higherStudiesKn: "ಪಿಹೆಚ್‌ಡಿ ಅಥವಾ ಅಮೆರಿಕದಲ್ಲಿ ಲೈಸೆನ್ಸ್ ಪಡೆಯಲು ನ್ಯಾಪ್ಲೆಕ್ಸ್ (NAPLEX) ಪರೀಕ್ಷೆ.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Clinical pharmacist checking patient prescription drug chart and medical dosage",
    smallFeeNote: createFeeNote("₹35,000 - ₹55,000/yr (Govt)", "₹೩೫,೦೦೦ - ₹೫೫,೦೦೦/ವರ್ಷ", "₹1,50,000 - ₹2,80,000/yr (Private)", "₹೧,೫೦,೦೦೦ - ₹೨,೮೦,೦೦೦/ವರ್ಷ", "PCI approved 6-year doctoral curriculum.", "ಪಿಸಿಐ ಮಾನ್ಯತೆ ಪಡೆದ ೬ ವರ್ಷಗಳ ಕೋರ್ಸ್.", "Pharmacy Council of India (PCI)", "https://www.pci.nic.in/"),
    entrancePortal: {
      name: "KEA Karnataka KCET Portal",
      nameKn: "ಕೆಇಎ ಕರ್ನಾಟಕ ಕೆಸಿಇಟಿ ಪೋರ್ಟಲ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Allotment via KEA KCET counselling.",
      noteKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB or PCM)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ", desc: "Pass 12th with Science foundation.", descKn: "ವಿಜ್ಞಾನ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Qualify in KCET for Pharm.D seats.", descKn: "ಕೆಸಿಇಟಿ ಬರೆದು ಸೀಟು ಪಡೆಯಿರಿ." },
      { step: 3, title: "5 Years Hospital Academic Study", titleKn: "೫ ವರ್ಷಗಳ ಆಸ್ಪತ್ರೆ ಅಧ್ಯಯನ", desc: "Intensive training in clinical ward rounds and pharmacology.", descKn: "ಆಸ್ಪತ್ರೆ ವಾರ್ಡ್‌ಗಳಲ್ಲಿ ರೋಗಿಗಳ ಔಷಧ ಚಿಕಿತ್ಸಾ ತರಬೇತಿ." },
      { step: 4, title: "Year 6: Full-Time Residency", titleKn: "೬ನೇ ವರ್ಷ: ರೆಸಿಡೆನ್ಸಿ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Full-time hospital residency in clinical care departments.", descKn: "ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಪೂರ್ಣಾವಧಿ ಕ್ಲಿನಿಕಲ್ ರೆಸಿಡೆನ್ಸಿ ತರಬೇತಿ." },
      { step: 5, title: "Doctor of Pharmacy Practice", titleKn: "ಡಾಕ್ಟರ್ ಆಫ್ ಫಾರ್ಮಸಿ ವೃತ್ತಿ", desc: "Practice as Clinical Pharmacist or lead international Clinical Research trials.", descKn: "ಕ್ಲಿನಿಕಲ್ ಫಾರ್ಮಸಿಸ್ಟ್ ಆಗಿ ಆಸ್ಪತ್ರೆ ಸೇರಿ ಅಥವಾ ವಿದೇಶಿ ಕ್ಲಿನಿಕಲ್ ರಿಸರ್ಚ್ ಮುನ್ನಡೆಸಿ." }
    ],
    alternativeRoutes: [
      "Can transition to US Clinical Practice via FPGEE & NAPLEX board examinations.",
      "Eligible for Medical Writing, Health Economics, and Pharmacovigilance careers."
    ],
    alternativeRoutesKn: [
      "ಅಮೆರಿಕದಲ್ಲಿ ಕ್ಲಿನಿಕಲ್ ಫಾರ್ಮಸಿಸ್ಟ್ ಆಗಲು ನ್ಯಾಪ್ಲೆಕ್ಸ್ (NAPLEX) ಪರೀಕ್ಷೆ ಬರೆಯಬಹುದು.",
      "ಮೆಡಿಕಲ್ ರೈಟಿಂಗ್ ಮತ್ತು ಫಾರ್ಮಾಕೋವಿಜಿಲೆನ್ಸ್ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಉನ್ನತ ಅವಕಾಶ."
    ]
  },
  {
    id: "bsc-allied-health",
    name: "B.Sc Allied Health Sciences (MLT, Imaging, Anesthesia, OT)",
    nameKn: "ಬಿಎಸ್ಸಿ ಅಲೈಡ್ ಹೆಲ್ತ್ ಸೈನ್ಸಸ್ (ಲ್ಯಾಬ್, ಇಮೇಜಿಂಗ್, ಅರಿವಳಿಕೆ, ಒಟಿ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "3.5 to 4 Years (including 6 Months to 1 Year Hospital Internship)",
    durationKn: "೩.೫ ರಿಂದ ೪ ವರ್ಷಗಳು (ಇಂಟರ್ನ್‌ಶಿಪ್ ಸಹಿತ)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English. KCET ranking mandatory via KEA.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಇಎ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್.",
    entranceExam: "KCET (KEA Allied Health Sciences Counselling)",
    entranceExamKn: "ಕೆಇಎ ಅಲೈಡ್ ಹೆಲ್ತ್ ಸೈನ್ಸಸ್ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್",
    entranceExams: "KCET (KEA Allied Health Sciences Counselling)",
    entranceExamsKn: "ಕೆಇಎ ಅಲೈಡ್ ಹೆಲ್ತ್ ಸೈನ್ಸಸ್ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್",
    demandTag: "popular",
    demandReason: "High-tech superspecialty hospitals require specialized technologists for CT/MRI scans, cardiac catheterization, and anesthesia ventilators.",
    demandReasonKn: "ಸಿಟಿ ಸ್ಕ್ಯಾನ್, ಎಂಆರ್‌ಐ, ಹೃದಯ ಕ್ಯಾಥ್ ಲ್ಯಾಬ್ ಮತ್ತು ಆಪರೇಷನ್ ಥಿಯೇಟರ್‌ಗಳಲ್ಲಿ ನುರಿತ ತಂತ್ರಜ್ಞರಿಗೆ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "Specialized clinical technology degrees: Medical Laboratory Technology (B.Sc MLT), Medical Imaging (B.Sc MIT), Anesthesia & Operation Theatre (B.Sc AOTT), and Cardiac Care Technology.",
    overviewKn: "ಮೆಡಿಕಲ್ ಲ್ಯಾಬ್ ಟೆಕ್ನಾಲಜಿ (MLT), ಸಿಟಿ/ಎಂಆರ್‌ಐ ಇಮೇಜಿಂಗ್, ಅರಿವಳಿಕೆ & ಒಟಿ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಕಾರ್ಡಿಯಾಕ್ ಕೇರ್ ಒಳಗೊಂಡ ವೃತ್ತಿಪರ ಪದವಿಗಳು.",
    whatYouStudy: "Clinical Biochemistry, Advanced Hematology, MRI/CT Principles, Anesthesia Workstations, Cardiopulmonary Bypass, Critical Care Monitoring, Hospital Safety.",
    whatYouStudyKn: "ರಕ್ತ ಪರೀಕ್ಷಾ ವಿಧಾನಗಳು, ಎಂಆರ್‌ಐ/ಸಿಟಿ ಸ್ಕ್ಯಾನಿಂಗ್, ಅರಿವಳಿಕೆ ಯಂತ್ರಗಳು, ಐಸಿಯು ಮಾನಿಟರಿಂಗ್ ಮತ್ತು ಆಸ್ಪತ್ರೆ ತುರ್ತು ಚಿಕಿತ್ಸಾ ತಂತ್ರಜ್ಞಾನ.",
    coreSubjects: "Diagnostic Pathology, Medical Imaging Systems, Anesthesia Technology, Critical Care Monitoring",
    coreSubjectsKn: "ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ಪೆಥಾಲಜಿ, ಮೆಡಿಕಲ್ ಇಮೇಜಿಂಗ್, ಅರಿವಳಿಕೆ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "CT / MRI Technologist in Diagnostic Centers and Superspecialty Hospitals",
      "Anesthesia & OT Technologist in Jayadeva, Victoria, Fortis, Apollo, Narayana Health",
      "Chief Medical Lab Technologist, Cardiac Perfusionist, Dialysis Technologist"
    ],
    jobsAfterKn: [
      "ಸಿಟಿ / ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನಿಂಗ್ ಟೆಕ್ನಾಲಜಿಸ್ಟ್, ರೇಡಿಯಾಲಜಿ ತಂತ್ರಜ್ಞ",
      "ಜಯದೇವ, ವಿಕ್ಟೋರಿಯಾ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಅರಿವಳಿಕೆ & ಆಪರೇಷನ್ ಥಿಯೇಟರ್ ತಂತ್ರಜ್ಞ",
      "ಡಯಾಲಿಸಿಸ್ ತಂತ್ರಜ್ಞ, ಕಾರ್ಡಿಯಾಕ್ ಪರ್ಫ್ಯೂಷನಿಸ್ಟ್"
    ],
    startingSalary: "₹3.2 - 6.0 LPA / ₹8.0 - 18.0 LPA in Gulf / Europe",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೨ - ೬.೦ ಲಕ್ಷ / ವಿದೇಶಗಳಲ್ಲಿ ₹೮.೦ - ೧೮.೦ ಲಕ್ಷ",
    higherStudies: "M.Sc in Medical Laboratory Technology, M.Sc Imaging, or Hospital Management.",
    higherStudiesKn: "ಎಂಎಸ್ಸಿ ಮೆಡಿಕಲ್ ಲ್ಯಾಬ್ ಟೆಕ್ನಾಲಜಿ ಅಥವಾ ಇಮೇಜಿಂಗ್ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["biology", "helping-people", "machines"],
    image: "assets/images/nursing-healthcare.jpg",
    imageCredit: "Photo by Hush Naidoo Jade on Unsplash",
    imageAlt: "Medical imaging scan MRI screen and clinical diagnostic technologist",
    smallFeeNote: createFeeNote("₹15,000 - ₹30,000/yr (Govt Medical Colleges)", "₹೧೫,೦೦೦ - ₹೩೦,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹65,000 - ₹1,30,000/yr (Govt Quota in Pvt)", "₹೬೫,೦೦೦ - ₹೧,೩೦,೦೦೦/ವರ್ಷ", "Allotment strictly through KEA centralized portal.", "ಕೆಇಎ ಕೇಂದ್ರೀಕೃತ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪ್ರವೇಶ.", "Rajiv Gandhi University of Health Sciences (RGUHS) / KEA", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA Karnataka & RGUHS Portal",
      nameKn: "ಕೆಇಎ ಕರ್ನಾಟಕ ಮತ್ತು ಆರ್‌ಜಿಯುಹೆಚ್‌ಎಸ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted via KEA KCET Allied Health quota.",
      noteKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಅಲೈಡ್ ಹೆಲ್ತ್ ಕೋಟಾ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Appear for KCET to earn Allied Health Sciences rank.", descKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ ಬರೆದು ಅಲೈಡ್ ಹೆಲ್ತ್ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Seat Selection", titleKn: "ಕೆಇಎ ಸೀಟು ಹಂಚಿಕೆ", desc: "Select specific branch (Imaging, Anesthesia, MLT, Perfusion) in medical college.", descKn: "ಮೆಡಿಕಲ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ಶಾಖೆ (ಇಮೇಜಿಂಗ್, ಅರಿವಳಿಕೆ, ಲ್ಯಾಬ್) ಆಯ್ಕೆ." },
      { step: 4, title: "Academic & Clinical Postings", titleKn: "ಆಸ್ಪತ್ರೆ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ", desc: "Hands-on operation of advanced medical imaging, lab analyzers and OT machines.", descKn: "ಆಧುನಿಕ ವೈದ್ಯಕೀಯ ಯಂತ್ರಗಳು ಮತ್ತು ರೋಗನಿದಾನ ತರಬೇತಿ." },
      { step: 5, title: "Superspecialty Hospital Career", titleKn: "ಆಸ್ಪತ್ರೆ ತಂತ್ರಜ್ಞ ವೃತ್ತಿ", desc: "Lead diagnostic imaging or critical care technology teams.", descKn: "ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ರೇಡಿಯಾಲಜಿ ಅಥವಾ ಆಪರೇಷನ್ ಥಿಯೇಟರ್ ತಂತ್ರಜ್ಞರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to application specialist roles in medical device multinationals (GE Healthcare, Siemens Healthineers, Philips).",
      "High overseas demand in Dubai, Saudi Arabia, UK and Ireland."
    ],
    alternativeRoutesKn: [
      "ಜಿಇ ಹೆಲ್ತ್‌ಕೇರ್, ಸೀಮೆನ್ಸ್ ಮುಂತಾದ ಕಂಪನಿಗಳಲ್ಲಿ ಮೆಡಿಕಲ್ ಡಿವೈಸ್ ಸ್ಪೆಷಲಿಸ್ಟ್ ಆಗಬಹುದು.",
      "ಗಲ್ಫ್ ಮತ್ತು ಯುರೋಪ್ ದೇಶಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಾವಕಾಶ."
    ]
  },
  {
    id: "bpt-physiotherapy",
    name: "BPT (Bachelor of Physiotherapy - 4.5 Years)",
    nameKn: "ಬಿಪಿಟಿ (ಫಿಸಿಯೋಥೆರಪಿ ಪದವಿ - BPT)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology"],
    requiresMaths: false,
    requiresBiology: true,
    duration: "4.5 Years (4 Years Academic + 6 Months Hospital Internship)",
    durationKn: "೪.೫ ವರ್ಷಗಳು (೪ ವರ್ಷ ಅಧ್ಯಯನ + ೬ ತಿಂಗಳು ಇಂಟರ್ನ್‌ಶಿಪ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry, Biology & English (min 50% aggregate). KEA KCET counselling.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳು ಮತ್ತು ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್.",
    entranceExam: "KCET (KEA Physiotherapy Counselling)",
    entranceExamKn: "ಕೆಇಎ ಫಿಸಿಯೋಥೆರಪಿ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್",
    entranceExams: "KCET (KEA Physiotherapy Counselling)",
    entranceExamsKn: "ಕೆಇಎ ಫಿಸಿಯೋಥೆರಪಿ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್",
    demandTag: "popular",
    demandReason: "Sports rehabilitation (BCCI, IPL, athletics), stroke recovery, orthopedic surgery rehabilitation, and ergonomic clinics have created immense demand.",
    demandReasonKn: "ಕ್ರೀಡಾಪಟುಗಳ ಪುನರ್ವಸತಿ, ಬೆನ್ನುನೋವು/ಕೀಲುನೋವು ಚಿಕಿತ್ಸೆ, ಪಾರ್ಶ್ವವಾಯು ರಿಕವರಿ ಮತ್ತು ಸ್ವತಂತ್ರ ಫಿಸಿಯೋಥೆರಪಿ ಕ್ಲಿನಿಕ್‌ಗಳಿಗೆ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "Professional physical therapy degree in biomechanics, musculoskeletal therapy, neuro-rehabilitation, sports injury management, and electrotherapy.",
    overviewKn: "ಸ್ನಾಯು, ಮೂಳೆ ಮತ್ತು ನರಗಳ ಪುನರ್ವಸತಿ, ಕ್ರೀಡಾ ಗಾಯಗಳ ಚಿಕಿತ್ಸೆ, ಎಲೆಕ್ಟ್ರೋಥೆರಪಿ ಮತ್ತು ವ್ಯಾಯಾಮ ಚಿಕಿತ್ಸೆಯ ೪.೫ ವರ್ಷಗಳ ವೃತ್ತಿಪರ ಪದವಿ.",
    whatYouStudy: "Anatomy, Physiology, Biomechanics & Kinesiology, Exercise Therapy, Electrotherapy, Orthopedic Physiotherapy, Neuro-Physiotherapy, Cardiorespiratory Rehab, Sports Physiotherapy.",
    whatYouStudyKn: "ಬಯೋಮೆಕ್ಯಾನಿಕ್ಸ್, ವ್ಯಾಯಾಮ ಚಿಕಿತ್ಸೆ, ಎಲೆಕ್ಟ್ರೋಥೆರಪಿ, ಆರ್ಥೋಪೆಡಿಕ್ ಫಿಸಿಯೋಥೆರಪಿ, ನ್ಯೂರೋ ಪುನರ್ವಸತಿ ಮತ್ತು ಕ್ರೀಡಾ ಫಿಸಿಯೋಥೆರಪಿ.",
    coreSubjects: "Biomechanics, Electrotherapy, Exercise Therapy, Orthopedic PT, Neuro PT",
    coreSubjectsKn: "ಬಯೋಮೆಕ್ಯಾನಿಕ್ಸ್, ಎಲೆಕ್ಟ್ರೋಥೆರಪಿ, ಕೀಲು-ಮೂಳೆ ಪುನರ್ವಸತಿ",
    jobsAfter: [
      "Physiotherapist in Sports Teams (IPL Franchises, SAI, Karnataka Cricket Association)",
      "Consultant Physiotherapist in Orthopedic & Neuro Hospitals (Sparsh, Manipal, Sakra)",
      "Owner of Independent Physiotherapy & Rehabilitation Clinic, Ergonomic Consultant"
    ],
    jobsAfterKn: [
      "ಕ್ರೀಡಾ ತಂಡಗಳಲ್ಲಿ ಫಿಸಿಯೋಥೆರಪಿಸ್ಟ್ (ಐಪಿಎಲ್, ಕ್ರಿಕೆಟ್ ಅಸೋಸಿಯೇಷನ್, ಸ್ಪೋರ್ಟ್ಸ್ ಅಥಾರಿಟಿ)",
      "ಆರ್ಥೋಪೆಡಿಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಫಿಸಿಯೋಥೆರಪಿ ತಜ್ಞ, ಸ್ವಂತ ಪುನರ್ವಸತಿ ಕ್ಲಿನಿಕ್ ಮಾಲೀಕರು"
    ],
    startingSalary: "₹3.5 - 7.0 LPA / ₹8.0 - 20.0 LPA (with independent clinic)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೭.೦ ಲಕ್ಷ / ಸ್ವಂತ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ₹೮.೦ - ೨೦.೦ ಲಕ್ಷ",
    higherStudies: "MPT (Master of Physiotherapy) in Musculoskeletal, Sports, Neurology, or Pediatrics.",
    higherStudiesKn: "ಎಂಪಿಟಿ (MPT) ಸ್ನಾತಕೋತ್ತರ ಪದವಿ (ಕ್ರೀಡೆ, ನ್ಯೂರೋ, ಆರ್ಥೋಪೆಡಿಕ್ಸ್).",
    interestTags: ["biology", "helping-people", "sports-defence"],
    image: "assets/images/nursing-healthcare.jpg",
    imageCredit: "Photo by Hush Naidoo Jade on Unsplash",
    imageAlt: "Physiotherapy physical rehabilitation exercise and muscle recovery therapy",
    smallFeeNote: createFeeNote("₹20,000 - ₹35,000/yr (Govt)", "₹೨೦,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "₹75,000 - ₹1,50,000/yr (Private)", "₹೭೫,೦೦೦ - ₹೧,೫೦,೦೦೦/ವರ್ಷ", "KEA merit seat allotment guidelines.", "ಕೆಇಎ ಮೆರಿಟ್ ಕೌನ್ಸೆಲಿಂಗ್ ನಿಯಮಗಳು.", "Rajiv Gandhi University of Health Sciences (RGUHS) / KEA", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA Karnataka KCET Portal",
      nameKn: "ಕೆಇಎ ಕರ್ನಾಟಕ ಕೆಸಿಇಟಿ ಪೋರ್ಟಲ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted via KEA KCET counselling.",
      noteKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಕೌನ್ಸೆಲಿಂಗ್ ಮೂಲಕ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCB)", desc: "Pass 12th with Physics, Chemistry and Biology.", descKn: "ಪಿಸಿಬಿ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Appear for KCET to secure Physiotherapy allotment.", descKn: "ಕೆಸಿಇಟಿ ಬರೆದು ಸೀಟು ಪಡೆಯಿರಿ." },
      { step: 3, title: "4 Years Academic Study", titleKn: "೪ ವರ್ಷಗಳ ಅಧ್ಯಯನ", desc: "Master biomechanics, manual therapy, and clinical electrotherapy.", descKn: "ಬಯೋಮೆಕ್ಯಾನಿಕ್ಸ್ ಮತ್ತು ವ್ಯಾಯಾಮ ಚಿಕಿತ್ಸಾ ತರಬೇತಿ." },
      { step: 4, title: "6 Months Hospital Internship", titleKn: "೬ ತಿಂಗಳು ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Rotatory clinical postings in orthopedic, ICU, neuro and sports wards.", descKn: "ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನೈಜ ರೋಗಿಗಳ ಪುನರ್ವಸತಿ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Physiotherapist / Sports Clinic", titleKn: "ಫಿಸಿಯೋಥೆರಪಿಸ್ಟ್ / ಕ್ರೀಡಾ ಕ್ಲಿನಿಕ್", desc: "Start clinical practice or join sports teams, corporate wellness firms.", descKn: "ಸ್ವಂತ ಕ್ಲಿನಿಕ್ ಆರಂಭಿಸಿ ಅಥವಾ ಕ್ರೀಡಾ ತಂಡಗಳ ಫಿಸಿಯೋಥೆರಪಿಸ್ಟ್ ಆಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Sports Biomechanics or Ergonomics consulting for IT software companies.",
      "High licensure opportunities in UK (HCPC), Canada and Australia."
    ],
    alternativeRoutesKn: [
      "ಐಟಿ ಕಂಪನಿಗಳಲ್ಲಿ ಅರ್ಗೋನಾಮಿಕ್ಸ್ ಸಲಹೆಗಾರ ಅಥವಾ ಕ್ರೀಡಾ ತಜ್ಞರಾಗಬಹುದು.",
      "ಬ್ರಿಟನ್ ಮತ್ತು ಕೆನಡಾದಲ್ಲಿ ಫಿಸಿಯೋಥೆರಪಿ ಪ್ರಾಕ್ಟೀಸ್ ಲೈಸೆನ್ಸ್ ಪಡೆಯುವ ಅವಕಾಶ."
    ]
  },

  // -------------------------------------------------------------------------
  // ENGINEERING, TECH, DEFENCE (REQUIRES MATHEMATICS)
  // -------------------------------------------------------------------------
  {
    id: "be-btech-cse",
    name: "B.E. / B.Tech Computer Science & AI (KCET / COMEDK)",
    nameKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ & ಎಐ (KCET / COMEDK)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Science with Physics and Mathematics as compulsory subjects, along with Chemistry / Biotechnology / Computer Science (min 45% aggregate, 40% for SC/ST/OBC). KCET / COMEDK / JEE Main rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತ ಕಡ್ಡಾಯ ವಿಷಯಗಳಾಗಿದ್ದು, ರಸಾಯನಶಾಸ್ತ್ರ/ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ ೪೫% ಅಂಕಗಳು ಹಾಗೂ ಕೆಸಿಇಟಿ/ಕಾಮೆಡ್-ಕೆ/ಜೆಇಇ ರ್ಯಾಂಕ್.",
    entranceExam: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamKn: "ಕೆಸಿಇಟಿ (ಕೆಇಎ) / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    entranceExams: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamsKn: "ಕೆಸಿಇಟಿ (ಕೆಇಎ) / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    demandTag: "popular",
    demandReason: "Over 68% of all KCET option entries select Computer Science and AI branches in Karnataka (KEA Seat Allotment Data 2024).",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಕೆಸಿಇಟಿ ಸೀಟು ಆಯ್ಕೆಯಲ್ಲಿ ೬೮%ಕ್ಕೂ ಹೆಚ್ಚು ವಿದ್ಯಾರ್ಥಿಗಳು ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಮತ್ತು ಎಐ ವಿಭಾಗಗಳನ್ನೇ ಆಯ್ದುಕೊಳ್ಳುತ್ತಾರೆ (KEA ೨೦೨೪).",
    overview: "Algorithms, artificial intelligence, machine learning, cloud systems, full-stack software development, cybersecurity, and distributed computing across VTU and autonomous engineering colleges.",
    overviewKn: "ಅಲ್ಗಾರಿದಮ್‌ಗಳು, ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (AI/ML), ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್, ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪ್‌ಮೆಂಟ್, ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ ಮತ್ತು ಡೇಟಾಬೇಸ್ ಸಿಸ್ಟಮ್ಸ್ ಕುರಿತ ೪ ವರ್ಷಗಳ ಇಂಜಿನಿಯರಿಂಗ್ ಪದವಿ.",
    whatYouStudy: "Data Structures & Algorithms, Operating Systems, Database Management Systems, Machine Learning & Deep Learning, Cloud Computing (AWS/GCP), Fullstack Web Architecture, Cybersecurity.",
    whatYouStudyKn: "ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ಆಪರೇಟಿಂಗ್ ಸಿಸ್ಟಮ್ಸ್, ಮಷಿನ್ ಲರ್ನಿಂಗ್ (AI), ಕ್ಲೌಡ್ ಕಂಪ್ಯೂಟಿಂಗ್, ವೆಬ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಮತ್ತು ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ.",
    coreSubjects: "Data Structures, Algorithms, DBMS, Operating Systems, AI & Machine Learning, Computer Networks",
    coreSubjectsKn: "ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್, ಅಲ್ಗಾರಿದಮ್ಸ್, ಡಿಬಿಎಂಎಸ್, ಎಐ & ಎಂಎಲ್, ಕಂಪ್ಯೂಟರ್ ನೆಟ್‌ವರ್ಕ್ಸ್",
    jobsAfter: [
      "Software Development Engineer (SDE) in Google, Microsoft, Amazon, Infosys, TCS, Wipro",
      "AI / Machine Learning Engineer, Cloud Architect, Data Scientist, Cybersecurity Specialist",
      "Technical Officer in ISRO, DRDO, Defence Research, and State e-Governance"
    ],
    jobsAfterKn: [
      "ಗೂಗಲ್, ಮೈಕ್ರೋಸಾಫ್ಟ್, ಅಮೆಜಾನ್, ಇನ್ಫೋಸಿಸ್ ಮುಂತಾದ ಕಂಪನಿಗಳಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಇಂಜಿನಿಯರ್ (SDE)",
      "ಎಐ/ಎಂಎಲ್ ಇಂಜಿನಿಯರ್, ಕ್ಲೌಡ್ ಆರ್ಕಿಟೆಕ್ಟ್, ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್, ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ ತಜ್ಞ",
      "ಇಸ್ರೋ, ಡಿಆರ್‌ಡಿಒ ಮತ್ತು ಭಾರತೀಯ ಸೇನೆಯಲ್ಲಿ ತಾಂತ್ರಿಕ ಅಧಿಕಾರಿ"
    ],
    startingSalary: "₹6.0 - 18.0 LPA / ₹25.0 - 55.0 LPA (at top tier tech companies)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೦ - ೧೮.೦ ಲಕ್ಷ / ಪ್ರಮುಖ ಟೆಕ್ ಕಂಪನಿಗಳಲ್ಲಿ ₹೨೫.೦ - ೫೫.೦ ಲಕ್ಷ",
    higherStudies: "GATE examination for M.Tech at IISc Bengaluru / IITs, or GRE / TOEFL for MS in USA / Germany.",
    higherStudiesKn: "ಗೇಟ್ (GATE) ಪರೀಕ್ಷೆ ಮೂಲಕ ಐಐಎಸ್ಸಿ/ಐಐಟಿಗಳಲ್ಲಿ ಎಂ.ಟೆಕ್, ಅಥವಾ ವಿದೇಶಗಳಲ್ಲಿ ಎಂಎಸ್ (MS).",
    interestTags: ["computers", "maths"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Computer science software developer engineer coding machine learning algorithms",
    smallFeeNote: createFeeNote("₹42,100 - ₹96,574/yr (Govt / Govt-Aided Quota in KCET)", "₹೪೨,೧೦೦ - ₹೯೬,೫೭೪/ವರ್ಷ (ಸರ್ಕಾರಿ ಕೋಟಾ)", "₹1,80,000 - ₹2,75,000/yr (COMEDK Quota)", "₹೧,೮೦,೦೦೦ - ₹೨,೭೫,೦೦೦/ವರ್ಷ (ಕಾಮೆಡ್-ಕೆ)", "AICTE fee guidelines and Karnataka Fee Regulatory Committee notification.", "ಎಐಸಿಟಿಇ ಮತ್ತು ಕರ್ನಾಟಕ ಶುಲ್ಕ ನಿಯಂತ್ರಣ ಸಮಿತಿಯ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆ.", "Karnataka Examinations Authority (KEA)", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "Karnataka Examinations Authority (KCET Portal)",
      nameKn: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (ಕೆಸಿಇಟಿ)",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted strictly on KCET PCM rank and COMEDK merit.",
      noteKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಎಂ ರ್ಯಾಂಕ್ ಮತ್ತು ಕಾಮೆಡ್-ಕೆ ಮೆರಿಟ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCM / PCMB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (PCM)", desc: "Pass 12th with Physics, Chemistry and Mathematics.", descKn: "ಭೌತ, ರಸಾಯನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET / JEE / COMEDK Exams", titleKn: "ಕೆಸಿಇಟಿ / ಜೆಇಇ ಪರೀಕ್ಷೆಗಳು", desc: "Target top rank in Mathematics and Physics competitive papers.", descKn: "ಕೆಸಿಇಟಿ ಅಥವಾ ಜೆಇಇ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಉತ್ತಮ ರ್ಯಾಂಕ್ ಗಳಿಸಿ." },
      { step: 3, title: "KEA Seat Selection", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Select Computer Science / AI branch in top Karnataka engineering colleges.", descKn: "ಕರ್ನಾಟಕದ ಪ್ರತಿಷ್ಠಿತ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ಸಿಎಸ್‌ಇ/ಎಐ ಸೀಟು ಆಯ್ಕೆ." },
      { step: 4, title: "4-Year B.E. / B.Tech Program", titleKn: "೪ ವರ್ಷಗಳ ಇಂಜಿನಿಯರಿಂಗ್ ಪದವಿ", desc: "Master algorithms, hackathons, open-source projects, and industry internships.", descKn: "ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು ಮತ್ತು ಕೈಗಾರಿಕಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 5, title: "Software Engineer / Tech Founder", titleKn: "ಸಾಫ್ಟ್‌ವೇರ್ ಇಂಜಿನಿಯರ್ / ಉದ್ಯಮಿ", desc: "Join leading software product companies or build tech startups in Bengaluru.", descKn: "ಜಾಗತಿಕ ತಂತ್ರಜ್ಞಾನ ಕಂಪನಿ ಸೇರಿ ಅಥವಾ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸ್ವಂತ ಸ್ಟಾರ್ಟಪ್ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "If engineering cutoffs are missed: BCA and B.Sc Data Science offer identical IT placements.",
      "Eligible for Defence Technical Entry (Indian Army / Navy TES schemes)."
    ],
    alternativeRoutesKn: [
      "ಇಂಜಿನಿಯರಿಂಗ್ ಸೀಟು ತಪ್ಪಿದರೆ: ಬಿಸಿಎ ಅಥವಾ ಬಿಎಸ್ಸಿ ಡೇಟಾ ಸೈನ್ಸ್ ಪದವಿಗಳು ಸಾಫ್ಟ್‌ವೇರ್ ಕಂಪನಿಗಳಲ್ಲಿ ಸಮಾನ ಅವಕಾಶ ನೀಡುತ್ತವೆ.",
      "ಭಾರತೀಯ ಸೇನೆಯ ತಾಂತ್ರಿಕ ಎಂಟ್ರಿ (TES) ಯೋಜನೆಗಳಿಗೆ ನೇರ ಅರ್ಜಿ."
    ]
  },
  {
    id: "be-btech-ece",
    name: "B.E. / B.Tech Electronics & Communication Engineering (ECE)",
    nameKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಕಮ್ಯುನಿಕೇಷನ್ (ECE)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Science with Physics and Mathematics (min 45% aggregate). KCET / COMEDK rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಸಿಇಟಿ/ಕಾಮೆಡ್-ಕೆ ರ್ಯಾಂಕ್.",
    entranceExam: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamKn: "ಕೆಸಿಇಟಿ / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    entranceExams: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamsKn: "ಕೆಸಿಇಟಿ / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    demandTag: "popular",
    demandReason: "Semiconductor chip design investments in Karnataka, 5G/6G wireless networks, and aerospace defence R&D hire ECE graduates heavily.",
    demandReasonKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಸೆಮಿಕಂಡಕ್ಟರ್ ಚಿಪ್ ಹೂಡಿಕೆಗಳು, 5G ನೆಟ್‌ವರ್ಕ್ಸ್ ಮತ್ತು ಇಸ್ರೋ/ಡಿಆರ್‌ಡಿಒ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಇಸಿಇ ಇಂಜಿನಿಯರ್‌ಗಳಿಗೆ ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ.",
    overview: "VLSI chip design, embedded microcontrollers, wireless communication systems, satellite telemetry, IoT devices, and digital signal processing.",
    overviewKn: "ವಿಎಲ್‌ಎಸ್‌ಐ ಚಿಪ್ ಡಿಸೈನ್, ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್, 5G ವೈರ್‌ಲೆಸ್ ಸಂವಹನ, ಉಪಗ್ರಹ ಟೆಲಿಮೆಟ್ರಿ ಮತ್ತು ಸಿಗ್ನಲ್ ಪ್ರೊಸೆಸಿಂಗ್ ಕುರಿತ ಸಮಗ್ರ ಇಂಜಿನಿಯರಿಂಗ್ ಪದವಿ.",
    whatYouStudy: "Digital Electronics, Signals & Systems, Analog Circuits, Microcontrollers (ARM), VLSI Design, Communication Networks, Microwave & Antennas, Embedded C.",
    whatYouStudyKn: "ಡಿಜಿಟಲ್ ಸರ್ಕ್ಯೂಟ್‌ಗಳು, ಸಿಗ್ನಲ್ಸ್ & ಸಿಸ್ಟಮ್ಸ್, ವಿಎಲ್‌ಎಸ್‌ಐ ವಿನ್ಯಾಸ, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, ವೈರ್‌ಲೆಸ್ ಕಮ್ಯುನಿಕೇಷನ್.",
    coreSubjects: "VLSI Design, Embedded Systems, Digital Signal Processing, Wireless Communication, Microcontrollers",
    coreSubjectsKn: "ವಿಎಲ್‌ಎಸ್‌ಐ ಡಿಸೈನ್, ಎಂಬೆಡೆಡ್ ಸಿಸ್ಟಮ್ಸ್, ಡಿಎಸ್‌ಪಿ, ಸಂವಹನ ನೆಟ್‌ವರ್ಕ್ಸ್",
    jobsAfter: [
      "VLSI Design Engineer in Intel, Qualcomm, Texas Instruments, AMD, MediaTek",
      "Embedded Systems Engineer in Bosch, Continental, ISRO, DRDO, BEL",
      "Eligible for all Software Development Engineer (SDE) roles in IT sector"
    ],
    jobsAfterKn: [
      "ಇಂಟೆಲ್, ಕ್ವಾಲ್ಕಾಮ್, ಟೆಕ್ಸಾಸ್ ಇನ್‌ಸ್ಟ್ರುಮೆಂಟ್ಸ್‌ನಲ್ಲಿ ವಿಎಲ್‌ಎಸ್‌ಐ ಚಿಪ್ ಡಿಸೈನರ್",
      "ಬಾಷ್, ಕಾಂಟಿನೆಂಟಲ್, ಇಸ್ರೋ ಮತ್ತು ಬಿಇಎಲ್‌ನಲ್ಲಿ ಎಂಬೆಡೆಡ್ ಇಂಜಿನಿಯರ್",
      "ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಐಟಿ ಕಂಪನಿಗಳ ಎಲ್ಲಾ ಉದ್ಯೋಗಗಳಿಗೂ ಸಮಾನ ಅರ್ಹತೆ"
    ],
    startingSalary: "₹6.0 - 16.0 LPA / ₹18.0 - 45.0 LPA (Core Semiconductor)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೦ - ೧೬.೦ ಲಕ್ಷ / ಸೆಮಿಕಂಡಕ್ಟರ್ ಕಂಪನಿಗಳಲ್ಲಿ ₹೧೮.೦ - ೪೫.೦ ಲಕ್ಷ",
    higherStudies: "GATE exam for M.Tech in Microelectronics & VLSI at IISc / IITs, or MS in USA.",
    higherStudiesKn: "ಐಐಎಸ್ಸಿ/ಐಐಟಿಗಳಲ್ಲಿ ವಿಎಲ್‌ಎಸ್‌ಐ ಎಂ.ಟೆಕ್ ಅಥವಾ ವಿದೇಶಿ ವಿವಿಗಳಲ್ಲಿ ಎಂಎಸ್.",
    interestTags: ["computers", "machines", "maths"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Semiconductor silicon wafer VLSI chip design and electronic circuits",
    smallFeeNote: createFeeNote("₹42,100 - ₹96,574/yr (Govt/Aided KCET Quota)", "₹೪೨,೧೦೦ - ₹೯೬,೫೭೪/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,80,000 - ₹2,75,000/yr (COMEDK)", "₹೧,೮೦,೦೦೦ - ₹೨,೭೫,೦೦೦/ವರ್ಷ", "Standard KEA engineering fee guidelines.", "ಕೆಇಎ ಇಂಜಿನಿಯರಿಂಗ್ ಶುಲ್ಕ ನಿಯಮಗಳು.", "Karnataka Examinations Authority (KEA)", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA KCET Portal",
      nameKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಪೋರ್ಟಲ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted via KCET PCM rank.",
      noteKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಎಂ ರ್ಯಾಂಕ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCM / PCMB / PCME)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ", desc: "Pass 12th with strong Physics and Mathematics.", descKn: "ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET / JEE Main Exam", titleKn: "ಕೆಸಿಇಟಿ / ಜೆಇಇ ಪರೀಕ್ಷೆ", desc: "Secure competitive rank in state or national entrance test.", descKn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸ್ಪರ್ಧಾತ್ಮಕ ರ್ಯಾಂಕ್ ಗಳಿಸಿ." },
      { step: 3, title: "KEA Seat Selection", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Choose ECE in autonomous or university engineering colleges.", descKn: "ಪ್ರಮುಖ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜಿನಲ್ಲಿ ಇಸಿಇ ಸೀಟು ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "4 Years Hardware & Firmware Mastery", titleKn: "೪ ವರ್ಷಗಳ ಇಂಜಿನಿಯರಿಂಗ್", desc: "Hands-on VLSI design labs, FPGA synthesis, and microcontroller firmware.", descKn: "ವಿಎಲ್‌ಎಸ್‌ಐ ಚಿಪ್ ಡಿಸೈನ್, ಎಫ್‌ಪಿಜಿಎ ಮತ್ತು ಪ್ರೋಗ್ರಾಮಿಂಗ್ ತರಬೇತಿ." },
      { step: 5, title: "Semiconductor / Telecom / Tech", titleKn: "ಸೆಮಿಕಂಡಕ್ಟರ್ / ಟೆಲಿಕಾಂ ವೃತ್ತಿ", desc: "Chip Designer, Embedded Systems Specialist, or Core Defence Scientist.", descKn: "ಚಿಪ್ ಡಿಸೈನರ್, ಎಂಬೆಡೆಡ್ ಇಂಜಿನಿಯರ್ ಅಥವಾ ಇಸ್ರೋ/ಡಿಆರ್‌ಡಿಒ ವಿಜ್ಞಾನಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Dual eligibility for both Software IT and Core Hardware Semiconductor jobs.",
      "Eligible for Indian Air Force and Navy Technical Entry."
    ],
    alternativeRoutesKn: [
      "ಸಾಫ್ಟ್‌ವೇರ್ ಐಟಿ ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ಚಿಪ್ ಡಿಸೈನ್ ಎರಡೂ ರಂಗಗಳಲ್ಲಿ ಉದ್ಯೋಗಾವಕಾಶ.",
      "ವಾಯುಪಡೆ ಮತ್ತು ನೌಕಾಪಡೆ ತಾಂತ್ರಿಕ ಆಫೀಸರ್ ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "be-btech-mechanical",
    name: "B.E. / B.Tech Mechanical Engineering",
    nameKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Science with Physics and Mathematics (min 45% aggregate). KCET / COMEDK rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಸಿಇಟಿ/ಕಾಮೆಡ್-ಕೆ ರ್ಯಾಂಕ್.",
    entranceExam: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamKn: "ಕೆಸಿಇಟಿ / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    entranceExams: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamsKn: "ಕೆಸಿಇಟಿ / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    demandTag: "none",
    demandReason: "Fundamental engineering discipline with broad opportunities across automotive, aerospace, robotics, renewable energy and public sector units.",
    demandReasonKn: "ಆಟೋಮೊಬೈಲ್, ಏರೋಸ್ಪೇಸ್, ರೊಬೊಟಿಕ್ಸ್ ಮತ್ತು ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ವ್ಯಾಪಕ ಅವಕಾಶ ಹೊಂದಿರುವ ಮೂಲ ಇಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ.",
    overview: "Mechanics, thermodynamics, fluid dynamics, finite element analysis (FEA), CAD/CAM, additive 3D manufacturing, robotics, and energy systems.",
    overviewKn: "ಯಂತ್ರಗಳ ವಿನ್ಯಾಸ, ಥರ್ಮೋಡೈನಾಮಿಕ್ಸ್, ದ್ರವ ಯಂತ್ರಶಾಸ್ತ್ರ, ಸಿಎಡಿ/ಸಿಎಇ ಮಾಡೆಲಿಂಗ್, ಆಟೋಮೊಬೈಲ್ ಮತ್ತು ಕೈಗಾರಿಕಾ ರೊಬೊಟಿಕ್ಸ್ ಇಂಜಿನಿಯರಿಂಗ್.",
    whatYouStudy: "Thermodynamics, Fluid Mechanics, Strength of Materials, Kinematics & Dynamics of Machines, Design of Machine Elements, Heat Transfer, Mechatronics, CAD/CAM/FEA.",
    whatYouStudyKn: "ಥರ್ಮೋಡೈನಾಮಿಕ್ಸ್, ಯಂತ್ರಗಳ ವಿನ್ಯಾಸ, ದ್ರವ ಯಂತ್ರಶಾಸ್ತ್ರ, ಹೀಟ್ ಟ್ರಾನ್ಸ್‌ಫರ್, ಸಿಎಡಿ/ಕ್ಯಾಮ್ ಮತ್ತು ಮೆಕಾಟ್ರಾನಿಕ್ಸ್.",
    coreSubjects: "Thermodynamics, Machine Design, Fluid Mechanics, Manufacturing Technology, CAD/CAM",
    coreSubjectsKn: "ಥರ್ಮೋಡೈನಾಮಿಕ್ಸ್, ಮಶಿನ್ ಡಿಸೈನ್, ದ್ರವಶಾಸ್ತ್ರ, ಉತ್ಪಾದನಾ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "Mechanical Design Engineer, R&D Engineer in Toyota, Tata Motors, Boeing, Airbus, HAL, ISRO",
      "Assistant Executive Engineer (AEE / AE) in Karnataka Public Works Department, Irrigation, KPCL",
      "Loco Pilot / Mechanical Engineer in Indian Railways, Marine Engineer"
    ],
    jobsAfterKn: [
      "ಟೊಯೋಟಾ, ಬೋಯಿಂಗ್, ಏರ್‌ಬಸ್, ಹೆಚ್‌ಎಎಲ್ ಮತ್ತು ಇಸ್ರೋದಲ್ಲಿ ಮೆಕ್ಯಾನಿಕಲ್ ಡಿಸೈನ್ ಇಂಜಿನಿಯರ್",
      "ಪಿಡಬ್ಲ್ಯೂಡಿ, ಕೆಪಿಸಿಎಲ್ ಮತ್ತು ನೀರಾವರಿ ಇಲಾಖೆಯಲ್ಲಿ ಅಸಿಸ್ಟೆಂಟ್ ಇಂಜಿನಿಯರ್ (AE)",
      "ಭಾರತೀಯ ರೈಲ್ವೆ ಮತ್ತು ಮರ್ಚೆಂಟ್ ನೇವಿಯಲ್ಲಿ ಮೆರೈನ್ ಇಂಜಿನಿಯರ್"
    ],
    startingSalary: "₹4.5 - 9.0 LPA / ₹9.0 - 22.0 LPA (Aerospace / MNCs)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೯.೦ ಲಕ್ಷ / ಏರೋಸ್ಪೇಸ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ₹೯.೦ - ೨೨.೦ ಲಕ್ಷ",
    higherStudies: "GATE examination for M.Tech at IISc Bengaluru / IITs, or MS in Germany / USA.",
    higherStudiesKn: "ಐಐಎಸ್ಸಿ/ಐಐಟಿಗಳಲ್ಲಿ ಎಂ.ಟೆಕ್ ಅಥವಾ ಜರ್ಮನಿ/ಅಮೆರಿಕದಲ್ಲಿ ಎಂಎಸ್.",
    interestTags: ["machines", "maths", "drawing-design"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Mechanical turbine rotor manufacturing and precision CAD machine design",
    smallFeeNote: createFeeNote("₹42,100 - ₹96,574/yr (Govt/Aided KCET Quota)", "₹೪೨,೧೦೦ - ₹೯೬,೫೭೪/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,50,000 - ₹2,50,000/yr (COMEDK)", "₹೧,೫೦,೦೦೦ - ₹೨,೫೦,೦೦೦/ವರ್ಷ", "Standard KEA engineering fee guidelines.", "ಕೆಇಎ ಇಂಜಿನಿಯರಿಂಗ್ ಶುಲ್ಕ ನಿಯಮಗಳು.", "Karnataka Examinations Authority (KEA)", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA KCET Portal",
      nameKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಪೋರ್ಟಲ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted via KCET PCM rank.",
      noteKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಎಂ ರ್ಯಾಂಕ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCM / PCMB / PCME)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ", desc: "Pass 12th with Physics, Chemistry and Mathematics.", descKn: "ಭೌತ, ರಸಾಯನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET / JEE Exam", titleKn: "ಕೆಸಿಇಟಿ / ಜೆಇಇ ಪರೀಕ್ಷೆ", desc: "Secure rank in engineering entrance examination.", descKn: "ಇಂಜಿನಿಯರಿಂಗ್ ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯಲ್ಲಿ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Mechanical Allotment", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Select Mechanical Engineering in university or autonomous colleges.", descKn: "ಮೆಕ್ಯಾನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಸೀಟು ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "4-Year Applied Study", titleKn: "೪ ವರ್ಷಗಳ ಇಂಜಿನಿಯರಿಂಗ್", desc: "CAD/CAM modeling, 3D printing labs, internal combustion engine dyno testing.", descKn: "ಸಿಎಡಿ ಡಿಸೈನ್, 3D ಪ್ರಿಂಟಿಂಗ್ ಮತ್ತು ಯಂತ್ರ ಪರೀಕ್ಷಾ ತರಬೇತಿ." },
      { step: 5, title: "Design Engineer / PSU Career", titleKn: "ವಿನ್ಯಾಸ ಇಂಜಿನಿಯರ್ / ಪಿಎಸ್‌ಯು ವೃತ್ತಿ", desc: "Automotive, Aerospace, Green Energy, or Public Sector Executive (BHEL, HAL, ISRO).", descKn: "ಆಟೋಮೊಬೈಲ್, ಏರೋಸ್ಪೇಸ್ ಅಥವಾ ಸಾರ್ವಜನಿಕ ವಲಯದ ಉನ್ನತ ಇಂಜಿನಿಯರ್." }
    ],
    alternativeRoutes: [
      "Can transition to Robotics, Electric Vehicles (EV), or Aerospace Engineering.",
      "Eligible for Combined Defence Services (CDS) and Indian Navy Technical Executive."
    ],
    alternativeRoutesKn: [
      "ರೊಬೊಟಿಕ್ಸ್, ಎಲೆಕ್ಟ್ರಿಕ್ ವೆಹಿಕಲ್ಸ್ (EV) ಅಥವಾ ಏರೋಸ್ಪೇಸ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಭಾರತೀಯ ನೌಕಾಪಡೆ ತಾಂತ್ರಿಕ ಅಧಿಕಾರಿ ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "be-btech-civil",
    name: "B.E. / B.Tech Civil Engineering",
    nameKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Science with Physics and Mathematics (min 45% aggregate). KCET / COMEDK rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಸಿಇಟಿ/ಕಾಮೆಡ್-ಕೆ ರ್ಯಾಂಕ್.",
    entranceExam: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamKn: "ಕೆಸಿಇಟಿ / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    entranceExams: "KCET (KEA) / COMEDK UGET / JEE Main",
    entranceExamsKn: "ಕೆಸಿಇಟಿ / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೈನ್",
    demandTag: "none",
    demandReason: "Major government infrastructure recruitment (KPSC Assistant Engineer exams in PWD, Irrigation, BBMP, RDPR) requires Civil Engineering degree.",
    demandReasonKn: "ಸರ್ಕಾರಿ ಪಿಡಬ್ಲ್ಯೂಡಿ, ನೀರಾವರಿ, ಬಿಬಿಎಂಪಿ ಮತ್ತು ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಇಲಾಖೆಗಳಲ್ಲಿ ಅಸಿಸ್ಟೆಂಟ್ ಇಂಜಿನಿಯರ್ (AE) ಹುದ್ದೆಗಳಿಗೆ ಸಿವಿಲ್ ಪದವಿ ಕಡ್ಡಾಯ.",
    overview: "Structural analysis, reinforced concrete, geotechnical foundation engineering, transportation, water resources, and large-scale project management.",
    overviewKn: "ಕಟ್ಟಡ ರಚನಾ ವಿನ್ಯಾಸ, ಕಾಂಕ್ರೀಟ್ ತಂತ್ರಜ್ಞಾನ, ಜಿಯೋಟೆಕ್ನಿಕಲ್ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ, ಸಾರಿಗೆ ಹೆದ್ದಾರಿಗಳು, ನೀರಾವರಿ ಮತ್ತು ಅಣೆಕಟ್ಟು ಇಂಜಿನಿಯರಿಂಗ್.",
    whatYouStudy: "Strength of Materials, Surveying with Total Station/Drones, Concrete Technology, Structural Analysis, Geotechnical Engineering, Transportation Engineering, Environmental Engineering.",
    whatYouStudyKn: "ಕಟ್ಟಡ ಸಾಮಗ್ರಿಗಳು, ಡ್ರೋನ್ ಸರ್ವೆ, ಜಿಯೋಟೆಕ್ನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್, ಹೈಡ್ರಾಲಿಕ್ಸ್, ಹೆದ್ದಾರಿ ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಸ್ಟ್ರಕ್ಚರಲ್ ಡಿಸೈನ್.",
    coreSubjects: "Structural Analysis, Geotechnical Engineering, Concrete Technology, Transportation, Environmental Engineering",
    coreSubjectsKn: "ಸ್ಟ್ರಕ್ಚರಲ್ ಅನಾಲಿಸಿಸ್, ಜಿಯೋಟೆಕ್ನಿಕಲ್ ಇಂಜಿನಿಯರಿಂಗ್, ಕಾಂಕ್ರೀಟ್ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "Assistant Engineer (AE) in Karnataka PWD, Water Resources, BBMP, Minor Irrigation, RDPR",
      "Structural Engineer, Project Manager in L&T Construction, Afcons, Sobha, Tata Projects",
      "Bridge & Tunnel Engineer in Indian Railways (IES), National Highways Authority (NHAI)"
    ],
    jobsAfterKn: [
      "ಪಿಡಬ್ಲ್ಯೂಡಿ, ನೀರಾವರಿ ಮತ್ತು ಬಿಬಿಎಂಪಿಯಲ್ಲಿ ಅಸಿಸ್ಟೆಂಟ್ ಇಂಜಿನಿಯರ್ (AE via KPSC)",
      "ಎಲ್‌ಅಂಡ್‌ಟಿ, ಟಾಟಾ ಪ್ರಾಜೆಕ್ಟ್ಸ್ ಮತ್ತು ಶೋಭಾದಲ್ಲಿ ಸ್ಟ್ರಕ್ಚರಲ್ ಇಂಜಿನಿಯರ್ / ಪ್ರಾಜೆಕ್ಟ್ ಮ್ಯಾನೇಜರ್",
      "ಭಾರತೀಯ ರೈಲ್ವೆ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರದಲ್ಲಿ (NHAI) ಸೇತುವೆ ಇಂಜಿನಿಯರ್"
    ],
    startingSalary: "₹4.2 - 8.5 LPA / State Gazetted Pay Scale (KPSC AE)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೨ - ೮.೫ ಲಕ್ಷ / ಕೆಪಿಎಸ್‌ಸಿ ಗೆಜೆಟೆಡ್ ಅಧಿಕಾರಿ ವೇತನ",
    higherStudies: "GATE exam for M.Tech in Structural Engineering, Geotechnical, or Transportation at IISc / IITs.",
    higherStudiesKn: "ಐಐಎಸ್ಸಿ/ಐಐಟಿಗಳಲ್ಲಿ ಸ್ಟ್ರಕ್ಚರಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಎಂ.ಟೆಕ್ ಅಥವಾ ಯುಪಿಎಸ್‌ಸಿ ಇಂಜಿನಿಯರಿಂಗ್ ಸರ್ವೀಸಸ್ (IES).",
    interestTags: ["drawing-design", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Civil infrastructure highway bridge construction and concrete structural engineering",
    smallFeeNote: createFeeNote("₹42,100 - ₹96,574/yr (Govt/Aided KCET Quota)", "₹೪೨,೧೦೦ - ₹೯೬,೫೭೪/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,50,000 - ₹2,40,000/yr (COMEDK)", "₹೧,೫೦,೦೦೦ - ₹೨,೪೦,೦೦೦/ವರ್ಷ", "Standard KEA engineering fee guidelines.", "ಕೆಇಎ ಇಂಜಿನಿಯರಿಂಗ್ ಶುಲ್ಕ ನಿಯಮಗಳು.", "Karnataka Examinations Authority (KEA)", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA KCET Portal & KPSC",
      nameKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಮತ್ತು ಕೆಪಿಎಸ್‌ಸಿ",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted via KCET PCM rank.",
      noteKn: "ಕೆಸಿಇಟಿ ಪಿಸಿಎಂ ರ್ಯಾಂಕ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCM / PCMB)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ", desc: "Pass 12th with Physics, Chemistry and Mathematics.", descKn: "ಭೌತ, ರಸಾಯನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Secure engineering rank in KCET.", descKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Seat Selection", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Select Civil Engineering in premier state institutions.", descKn: "ಸಿವಿಲ್ ಇಂಜಿನಿಯರಿಂಗ್ ಸೀಟು ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "4 Years Structural & Site Study", titleKn: "೪ ವರ್ಷಗಳ ಇಂಜಿನಿಯರಿಂಗ್", desc: "Surveying camps, concrete labs, STAAD.Pro software, and live site internships.", descKn: "ಸರ್ವೆ ಕ್ಯಾಂಪ್, ಕಾಂಕ್ರೀಟ್ ಲ್ಯಾಬ್ ಮತ್ತು ಸೈಟ್ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "KPSC Assistant Engineer / Contractor", titleKn: "ಸರ್ಕಾರಿ ಸಹಾಯಕ ಇಂಜಿನಿಯರ್ / ಗುತ್ತಿಗೆದಾರ", desc: "Clear KPSC Assistant Engineer exam or launch independent licensed civil contracting firm.", descKn: "ಕೆಪಿಎಸ್‌ಸಿ ಎಇ ಪರೀಕ್ಷೆ ಬರೆದು ಗೆಜೆಟೆಡ್ ಅಧಿಕಾರಿಯಾಗಿ ಅಥವಾ ಸ್ವಂತ ಕನ್‌ಸ್ಟ್ರಕ್ಷನ್ ಸಂಸ್ಥೆ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can launch Class-I Licensed Civil Contracting & Construction consultancy.",
      "Eligible for UPSC Indian Engineering Services (IES) and Military Engineer Services (MES)."
    ],
    alternativeRoutesKn: [
      "ಕ್ಲಾಸ್-೧ ಸರ್ಕಾರಿ ಲೈಸೆನ್ಸ್‌ಡ್ ಸಿವಿಲ್ ಗುತ್ತಿಗೆದಾರರಾಗಬಹುದು.",
      "ಯುಪಿಎಸ್‌ಸಿ ಇಂಡಿಯನ್ ಇಂಜಿನಿಯರಿಂಗ್ ಸರ್ವೀಸಸ್ (IES) ಪರೀಕ್ಷೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "be-btech-biotech",
    name: "B.E. / B.Tech Biotechnology Engineering",
    nameKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ ಬಯೋಟೆಕ್ನಾಲಜಿ ಇಂಜಿನಿಯರಿಂಗ್",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU Science with Physics and Mathematics along with Chemistry / Biology. KCET / COMEDK rank mandatory.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಕೆಸಿಇಟಿ ರ್ಯಾಂಕ್.",
    entranceExam: "KCET (KEA) / COMEDK UGET",
    entranceExamKn: "ಕೆಸಿಇಟಿ (ಕೆಇಎ) / ಕಾಮೆಡ್-ಕೆ",
    entranceExams: "KCET (KEA) / COMEDK UGET",
    entranceExamsKn: "ಕೆಸಿಇಟಿ (ಕೆಇಎ) / ಕಾಮೆಡ್-ಕೆ",
    demandTag: "emerging",
    demandReason: "Bengaluru is India's biotechnology capital housing over 60% of the country's biotech firms (Biocon, Syngene, Strand Life Sciences).",
    demandReasonKn: "ಭಾರತದ ಬಯೋಟೆಕ್ ರಾಜಧಾನಿ ಬೆಂಗಳೂರು; ದೇಶದ ೬೦%ಕ್ಕೂ ಹೆಚ್ಚು ಬಯೋಟೆಕ್ ಕಂಪನಿಗಳು ಇಲ್ಲಿದ್ದು ಬಯೋಟೆಕ್ ಇಂಜಿನಿಯರ್‌ಗಳಿಗೆ ಉತ್ತಮ ಅವಕಾಶ.",
    overview: "Genetic engineering, bioprocess fermentation, recombinant DNA technology, bioinformatics, immunology, and industrial microbiology.",
    overviewKn: "ತಳಿವಿಜ್ಞಾನ ಇಂಜಿನಿಯರಿಂಗ್, ಜೈವಿಕ ಪ್ರಕ್ರಿಯೆಗಳು, ಲಸಿಕೆ ಸಂಶೋಧನೆ, ಬಯೋಇನ್ಫರ್ಮ್ಯಾಟಿಕ್ಸ್ ಮತ್ತು ಕೈಗಾರಿಕಾ ಸೂಕ್ಷ್ಮಜೀವಿ ವಿಜ್ಞಾನದ ೪ ವರ್ಷಗಳ ಪದವಿ.",
    whatYouStudy: "Cell Biology, Microbiology, Biochemistry, Molecular Biology, Genetic Engineering, Bioprocess Engineering, Bioinformatics, Downstream Processing.",
    whatYouStudyKn: "ಜೀವಕೋಶ ವಿಜ್ಞಾನ, ಆಣ್ವಿಕ ಜೀವವಿಜ್ಞಾನ, ಜೆನೆಟಿಕ್ ಇಂಜಿನಿಯರಿಂಗ್, ಬಯೋಪ್ರೊಸೆಸ್ ಮತ್ತು ಬಯೋಇನ್ಫರ್ಮ್ಯಾಟಿಕ್ಸ್.",
    coreSubjects: "Genetic Engineering, Bioprocess Engineering, Molecular Biology, Bioinformatics, Immunology",
    coreSubjectsKn: "ಜೆನೆಟಿಕ್ ಇಂಜಿನಿಯರಿಂಗ್, ಬಯೋಪ್ರೊಸೆಸ್, ಮಾಲಿಕ್ಯೂಲರ್ ಬಯಾಲಜಿ, ಬಯೋಇನ್ಫರ್ಮ್ಯಾಟಿಕ್ಸ್",
    jobsAfter: [
      "Bioprocess Engineer, Upstream/Downstream Scientist in Biocon, Syngene, Serum Institute, Dr. Reddy's",
      "Bioinformatics Analyst, Quality Control Associate in Vaccine & Bio-pharma Manufacturing",
      "Research Scientist in ICAR, DBT, CSIR Laboratories"
    ],
    jobsAfterKn: [
      "ಬಯೋಕಾನ್, ಸಿಂಜಿನ್ ಮತ್ತು ಸೀರಮ್ ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್‌ನಲ್ಲಿ ಬಯೋಪ್ರೊಸೆಸ್ ವಿಜ್ಞಾನಿ",
      "ಬಯೋಇನ್ಫರ್ಮ್ಯಾಟಿಕ್ಸ್ ವಿಶ್ಲೇಷಕ, ಲಸಿಕೆ ತಯಾರಿಕಾ ಕ್ವಾಲಿಟಿ ಕಂಟ್ರೋಲ್ ತಜ್ಞ",
      "ಸಿಎಸ್ಐಆರ್ (CSIR) ಮತ್ತು ಡಿಬಿಟಿ ಪ್ರಯೋಗಾಲಯಗಳಲ್ಲಿ ಸಂಶೋಧಕ"
    ],
    startingSalary: "₹4.5 - 8.5 LPA / ₹8.0 - 20.0 LPA (after M.Tech/Ph.D)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೮.೫ ಲಕ್ಷ / ಸ್ನಾತಕೋತ್ತರ ನಂತರ ₹೮.೦ - ೨೦.೦ ಲಕ್ಷ",
    higherStudies: "GATE Biotech for M.Tech at IITs / IISc Bengaluru, or MS/Ph.D in USA, Germany, Singapore.",
    higherStudiesKn: "ಐಐಟಿಗಳಲ್ಲಿ ಬಯೋಟೆಕ್ ಎಂ.ಟೆಕ್ ಅಥವಾ ವಿದೇಶಗಳಲ್ಲಿ ಪಿಹೆಚ್‌ಡಿ.",
    interestTags: ["biology", "maths", "computers"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Biotechnology genetic DNA pipetting and molecular culture plates",
    smallFeeNote: createFeeNote("₹42,100 - ₹96,574/yr (Govt/Aided KCET Quota)", "₹೪೨,೧೦೦ - ₹೯೬,೫೭೪/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,50,000 - ₹2,50,000/yr (COMEDK)", "₹೧,೫೦,೦೦೦ - ₹೨,೫೦,೦೦೦/ವರ್ಷ", "KEA seat allotment guidelines.", "ಕೆಇಎ ಸೀಟು ಹಂಚಿಕೆ ನಿಯಮಗಳು.", "Karnataka Examinations Authority (KEA)", "https://cetonline.karnataka.gov.in/kea/"),
    entrancePortal: {
      name: "KEA KCET Portal",
      nameKn: "ಕೆಇಎ ಕೆಸಿಇಟಿ ಪೋರ್ಟಲ್",
      url: "https://cetonline.karnataka.gov.in/kea/",
      note: "Admission is conducted via KCET ranking.",
      noteKn: "ಕೆಸಿಇಟಿ ರ್ಯಾಂಕ್ ಆಧಾರದಲ್ಲಿ ಪ್ರವೇಶ."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCMB / PCMC)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ", desc: "Pass 12th with Physics, Chemistry and Mathematics.", descKn: "ಭೌತ, ರಸಾಯನ ಮತ್ತು ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "KCET Examination", titleKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Secure rank in KCET engineering.", descKn: "ಕೆಸಿಇಟಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "KEA Seat Selection", titleKn: "ಕೆಇಎ ಸೀಟು ಆಯ್ಕೆ", desc: "Choose Biotechnology Engineering in top Karnataka colleges.", descKn: "ಬಯೋಟೆಕ್ನಾಲಜಿ ಇಂಜಿನಿಯರಿಂಗ್ ಸೀಟು ಆಯ್ಕೆ ಮಾಡಿ." },
      { step: 4, title: "4 Years Laboratory & Fermentation", titleKn: "೪ ವರ್ಷಗಳ ಅಧ್ಯಯನ", desc: "Bioreactor operations, gene cloning, and bioinformatics computer labs.", descKn: "ಬಯೋರಿಯಾಕ್ಟರ್ ಆಪರೇಷನ್ ಮತ್ತು ಜೀನ್ ಕ್ಲೋನಿಂಗ್ ತರಬೇತಿ." },
      { step: 5, title: "Biotech Scientist / R&D Leader", titleKn: "ಬಯೋಟೆಕ್ ವಿಜ್ಞಾನಿ / ಉದ್ಯೋಗ", desc: "Join Biocon, pharmaceutical vaccine makers or pursue advanced genomics research.", descKn: "ಬಯೋಕಾನ್ ಅಥವಾ ಜಾಗತಿಕ ಬಯೋಟೆಕ್ ಕಂಪನಿಗಳಲ್ಲಿ ವಿಜ್ಞಾನಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Computational Biology, Clinical Data Analytics, or Genetic Counseling.",
      "Eligible for CSIR-UGC NET Junior Research Fellowship (JRF)."
    ],
    alternativeRoutesKn: [
      "ಕಂಪ್ಯೂಟೇಶನಲ್ ಬಯಾಲಜಿ ಅಥವಾ ಕ್ಲಿನಿಕಲ್ ಡೇಟಾ ಅನಾಲಿಟಿಕ್ಸ್‌ಗೆ ಮುಂದುವರಿಯಬಹುದು.",
      "ಸಿಎಸ್‌ಐಆರ್ ನೆಟ್ (CSIR NET) ಜೂನಿಯರ್ ರಿಸರ್ಚ್ ಫೆಲೋಶಿಪ್‌ಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "b-arch-architecture",
    name: "B.Arch (Bachelor of Architecture - 5 Years)",
    nameKn: "ಬಿ.ಆರ್ಕ್ (ವಾಸ್ತುಶಿಲ್ಪ ಪದವಿ - B.Arch)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "5 Years (10 Semesters including 1 Year Professional Architectural Training)",
    durationKn: "೫ ವರ್ಷಗಳು (೧ ವರ್ಷ ವೃತ್ತಿಪರ ಆರ್ಕಿಟೆಕ್ಚರಲ್ ಇಂಟರ್ನ್‌ಶಿಪ್ ಸಹಿತ)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry and Mathematics (min 50% aggregate) OR 10+3 Diploma with Maths. Mandatory NATA (National Aptitude Test in Architecture) or JEE Main Paper-2 score.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಗಣಿತದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ನಾಟಾ (NATA) ಅಥವಾ ಜೆಇಇ ಪೇಪರ್-೨ ಅರ್ಹತೆ ಕಡ್ಡಾಯ.",
    entranceExam: "NATA (National Aptitude Test in Architecture by Council of Architecture) / JEE Main Paper 2 via KEA",
    entranceExamKn: "ನಾಟಾ (NATA) ಅಥವಾ ಜೆಇಇ ಪೇಪರ್-೨ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    entranceExams: "NATA (National Aptitude Test in Architecture by Council of Architecture) / JEE Main Paper 2 via KEA",
    entranceExamsKn: "ನಾಟಾ (NATA) ಅಥವಾ ಜೆಇಇ ಪೇಪರ್-೨ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "Mandatory qualification to obtain a licensed Architect registration with Council of Architecture (CoA) to design residential, commercial and civic buildings.",
    demandReasonKn: "ಕೌನ್ಸಿಲ್ ಆಫ್ ಆರ್ಕಿಟೆಕ್ಚರ್‌ನಲ್ಲಿ ನೋಂದಾಯಿತ ಆರ್ಕಿಟೆಕ್ಟ್ ಪರವಾನಗಿ ಪಡೆಯಲು ಮತ್ತು ಸ್ವಂತ ಆರ್ಕಿಟೆಕ್ಚರ್ ಸಂಸ್ಥೆ ನಡೆಸಲು ಕಡ್ಡಾಯ ೫ ವರ್ಷಗಳ ಪದವಿ.",
    overview: "Architectural design studio, spatial planning, structural engineering, sustainable green buildings, urban design, landscape architecture, and building construction technology.",
    overviewKn: "ಕಟ್ಟಡ ವಿನ್ಯಾಸ ಸ್ಟುಡಿಯೋ, ಸ್ಪೇಷಿಯಲ್ ಪ್ಲಾನಿಂಗ್, ಗ್ರೀನ್ ಬಿಲ್ಡಿಂಗ್ಸ್, ನಗರ ವಿನ್ಯಾಸ, ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್ ಮತ್ತು ನಿರ್ಮಾಣ ತಂತ್ರಜ್ಞಾನದ ೫ ವರ್ಷಗಳ ಸೃಜನಾತ್ಮಕ ಪದವಿ.",
    whatYouStudy: "Architectural Design Studios, History of Architecture, Building Materials & Construction, Structural Systems, Climatology, Contemporary Architecture, Urban Planning, Landscape Design.",
    whatYouStudyKn: "ವಾಸ್ತುಶಿಲ್ಪ ವಿನ್ಯಾಸ, ಕಟ್ಟಡ ಸಾಮಗ್ರಿಗಳು, ಸ್ಟ್ರಕ್ಚರಲ್ ಸಿಸ್ಟಮ್ಸ್, ಹವಾಮಾನಶಾಸ್ತ್ರ, ನಗರ ಯೋಜನೆ ಮತ್ತು 3D ಮಾಡೆಲಿಂಗ್.",
    coreSubjects: "Architectural Design, Building Construction, History of Architecture, Landscape Design, Professional Practice",
    coreSubjectsKn: "ಆರ್ಕಿಟೆಕ್ಚರಲ್ ಡಿಸೈನ್, ಕಟ್ಟಡ ನಿರ್ಮಾಣ, ನಗರ ಯೋಜನೆ, ಪ್ರೊಫೆಷನಲ್ ಪ್ರಾಕ್ಟೀಸ್",
    jobsAfter: [
      "Licensed Architect in Architecture & Urban Design Studios, Real Estate Developers (Sobha, Prestige)",
      "Urban Planner, BIM Architect, Sustainable Green Building Consultant, Interior Architect",
      "Architectural Officer in BBMP, BDA, Town Planning Authorities, CPWD"
    ],
    jobsAfterKn: [
      "ಕೌನ್ಸಿಲ್ ಆಫ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಲೈಸೆನ್ಸ್‌ಡ್ ಆರ್ಕಿಟೆಕ್ಟ್, ಸ್ವಂತ ಸ್ಟುಡಿಯೋ ಮಾಲೀಕರು",
      "ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಚೀಫ್ ಆರ್ಕಿಟೆಕ್ಟ್, ಗ್ರೀನ್ ಬಿಲ್ಡಿಂಗ್ ಸಲಹೆಗಾರ",
      "ಬಿಡಿಎ, ಬಿಬಿಎಂಪಿ ಮತ್ತು ನಗರ ಯೋಜನಾ ಪ್ರಾಧಿಕಾರಗಳಲ್ಲಿ ವಾಸ್ತುಶಿಲ್ಪಿ"
    ],
    startingSalary: "₹4.5 - 9.0 LPA / ₹12.0 - 35.0 LPA (Independent Architectural Practice)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೯.೦ ಲಕ್ಷ / ಸ್ವಂತ ಪ್ರಾಕ್ಟೀಸ್‌ನಲ್ಲಿ ₹೧೨.೦ - ೩೫.೦ ಲಕ್ಷ",
    higherStudies: "M.Arch (Master of Architecture) in Urban Design, Landscape Architecture, Environmental Architecture, or Housing.",
    higherStudiesKn: "ಎಂ.ಆರ್ಕ್ (M.Arch) ನಗರ ವಿನ್ಯಾಸ, ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["drawing-design", "maths"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "Architect working on modern urban building blueprint drafting table",
    smallFeeNote: createFeeNote("₹45,000 - ₹96,574/yr (Govt/Aided KCET Quota)", "₹೪೫,೦೦೦ - ₹೯೬,೫೭೪/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,80,000 - ₹2,75,000/yr (Private Quota)", "₹೧,೮೦,೦೦೦ - ₹೨,೭೫,೦೦೦/ವರ್ಷ", "Council of Architecture & KEA guidelines.", "ಕೌನ್ಸಿಲ್ ಆಫ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ನಿಯಮಾವಳಿಗಳು.", "Council of Architecture (CoA) / KEA", "https://www.coa.gov.in/"),
    entrancePortal: {
      name: "National Aptitude Test in Architecture (NATA) & KEA",
      nameKn: "ನಾಟಾ (NATA) ಮತ್ತು ಕೆಇಎ ಪೋರ್ಟಲ್",
      url: "https://www.nata.in/",
      note: "Candidate must qualify NATA conducted by Council of Architecture and apply through KEA.",
      noteKn: "ನಾಟಾ ಪರೀಕ್ಷೆ ಉತ್ತೀರ್ಣರಾಗಿ ಕೆಇಎ ಪೋರ್ಟಲ್ ಮೂಲಕ ಸೀಟು ಪಡೆಯಬೇಕು."
    },
    roadmap: [
      { step: 1, title: "PU Science with Maths", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಗಣಿತ ಕಡ್ಡಾಯ)", desc: "Pass 12th with Physics, Chemistry and Mathematics.", descKn: "ಗಣಿತ ವಿಷಯದೊಂದಿಗೆ ೧೨ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Qualify NATA Entrance", titleKn: "ನಾಟಾ ಪರೀಕ್ಷೆ ಅರ್ಹತೆ", desc: "Appear for NATA testing drawing, visual perception and mathematics.", descKn: "ಡ್ರಾಯಿಂಗ್ ಮತ್ತು ಗಣಿತ ಪರೀಕ್ಷಿಸುವ ನಾಟಾ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "KEA Architecture Counselling", titleKn: "ಕೆಇಎ ಆರ್ಕಿಟೆಕ್ಚರ್ ಕೌನ್ಸೆಲಿಂಗ್", desc: "Combined merit calculated from 50% Board Maths/PCM + 50% NATA score.", descKn: "ಬೋರ್ಡ್ ಅಂಕ ಮತ್ತು ನಾಟಾ ಅಂಕಗಳ ಮೆರಿಟ್ ಆಧಾರದಲ್ಲಿ ಸೀಟು ಆಯ್ಕೆ." },
      { step: 4, title: "5 Years Design Studio & Internship", titleKn: "೫ ವರ್ಷಗಳ ವಾಸ್ತುಶಿಲ್ಪ ಶಿಕ್ಷಣ", desc: "Studio design juries, model making, and 1 year live professional internship.", descKn: "ಡಿಸೈನ್ ಸ್ಟುಡಿಯೋ, 3D ಮಾಡೆಲ್ ಮೇಕಿಂಗ್ ಮತ್ತು ೧ ವರ್ಷ ಕಚೇರಿ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Council of Architecture (CoA) License", titleKn: "ಸಿಒಎ ಲೈಸೆನ್ಸ್‌ಡ್ ಆರ್ಕಿಟೆಕ್ಟ್", desc: "Register as Architect to legally stamp and approve municipal building plans.", descKn: "ಕೌನ್ಸಿಲ್ ಆಫ್ ಆರ್ಕಿಟೆಕ್ಚರ್ ನೋಂದಣಿ ಪಡೆದು ಸ್ವಂತ ಆರ್ಕಿಟೆಕ್ಚರ್ ಫರ್ಮ್ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Interior Architecture, Urban Planning (B.Plan), or Landscape Design.",
      "Eligible for Town Planning Officer recruitment in state municipal corporations."
    ],
    alternativeRoutesKn: [
      "ಇಂಟೀರಿಯರ್ ಆರ್ಕಿಟೆಕ್ಚರ್, ನಗರ ಯೋಜನೆ (B.Plan) ಅಥವಾ ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್ ಕ್ಷೇತ್ರಕ್ಕೆ ಮುಂದುವರಿಕೆ.",
      "ನಗರ ಪಾಲಿಕೆಗಳ ನಗರಾಭಿವೃದ್ಧಿ ಅಧಿಕಾರಿ ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "nda-airforce-navy",
    name: "National Defence Academy (NDA - Air Force & Navy Wings)",
    nameKn: "ರಾಷ್ಟ್ರೀಯ ರಕ್ಷಣಾ ಅಕಾಡೆಮಿ (NDA - ವಾಯುಪಡೆ & ನೌಕಾಪಡೆ)",
    level: "after_12th",
    category: "govt_defence",
    pathGroup: "govt_defence",
    pathGroupKn: "ಸರ್ಕಾರಿ ಮತ್ತು ರಕ್ಷಣಾ",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 Years at NDA Khadakwasla + 1 Year at Air Force Academy / INA Ezhimala",
    durationKn: "೩ ವರ್ಷ ಎನ್‌ಡಿಎ + ೧ ವರ್ಷ ವಾಯುಪಡೆ/ನೌಕಾಪಡೆ ಅಕಾಡೆಮಿ ತರಬೇತಿ",
    eligibility: "10+2 / PU Science pass with Physics and Mathematics (only Science stream). Unmarried male/female candidates aged 16.5 to 19.5 years. Strict physical and medical standards.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತ ಕಡ್ಡಾಯ (ವಿಜ್ಞಾನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ). ವಯಸ್ಸು ೧೬.೫ ರಿಂದ ೧೯.೫ ವರ್ಷಗಳು.",
    entranceExam: "UPSC National Defence Academy & Naval Academy Examination + 5-Day SSB Interview + Medical Board",
    entranceExamKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಲಿಖಿತ ಪರೀಕ್ಷೆ + ೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ",
    entranceExams: "UPSC National Defence Academy & Naval Academy Examination + 5-Day SSB Interview + Medical Board",
    entranceExamsKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಲಿಖಿತ ಪರೀಕ್ಷೆ + ೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ",
    demandTag: "popular",
    demandReason: "The most prestigious commissioned officer entry in India with free B.Tech education, flying training, and elite leadership rank at age 21.",
    demandReasonKn: "೨೧ನೇ ವಯಸ್ಸಿಗೆ ಭಾರತೀಯ ವಾಯುಪಡೆ/ನೌಕಾಪಡೆಯಲ್ಲಿ ಕಮಿಷನ್ಡ್ ಆಫೀಸರ್ ಆಗುವ ಪ್ರತಿಷ್ಠಿತ ರಾಷ್ಟ್ರೀಯ ಮಾರ್ಗ.",
    overview: "Training of future fighter pilots, naval commanders, and engineering officers at NDA Khadakwasla and Indian Naval Academy (INA Ezhimala).",
    overviewKn: "ಪುಣೆಯ ಎನ್‌ಡಿಎ ಮತ್ತು ನೇವಲ್ ಅಕಾಡೆಮಿಯಲ್ಲಿ ಫೈಟರ್ ಪೈಲಟ್‌ಗಳು ಮತ್ತು ನೌಕಾ ಕಮಾಂಡರ್‌ಗಳ ೪ ವರ್ಷಗಳ ಕಠಿಣ ಮಿಲಿಟರಿ ತರಬೇತಿ.",
    whatYouStudy: "B.Tech Engineering Degree, Aerodynamics, Navigation, Weapon Systems, Military History, Leadership, Pilot Aptitude Battery, Obstacle Training, Paragliding.",
    whatYouStudyKn: "ಬಿ.ಟೆಕ್ ಇಂಜಿನಿಯರಿಂಗ್ ಪದವಿ, ಏರೋಡೈನಾಮಿಕ್ಸ್, ಯುದ್ಧ ವಿಮಾನ ಹಾರಾಟ ತರಬೇತಿ, ನೌಕಾ ಸಂಚಾರ ಮತ್ತು ನಾಯಕತ್ವ ತರಬೇತಿ.",
    coreSubjects: "Mathematics, Physics, General Ability, Military Science, Aviation & Maritime Navigation",
    coreSubjectsKn: "ಗಣಿತ, ಭೌತಶಾಸ್ತ್ರ, ವಾಯುಯಾನ, ನೌಕಾ ನ್ಯಾವಿಗೇಷನ್",
    jobsAfter: [
      "Flying Officer in Indian Air Force (Fighter Pilot, Transport Pilot, Helicopter Pilot)",
      "Sub-Lieutenant in Indian Navy (Warship Executive Officer, Naval Aviator, Submarine Officer)"
    ],
    jobsAfterKn: [
      "ಭಾರತೀಯ ವಾಯುಪಡೆಯಲ್ಲಿ ಫ್ಲೈಯಿಂಗ್ ಆಫೀಸರ್ (ಯುದ್ಧ ವಿಮಾನ ಪೈಲಟ್ / ಹೆಲಿಕಾಪ್ಟರ್ ಪೈಲಟ್)",
      "ಭಾರತೀಯ ನೌಕಾಪಡೆಯಲ್ಲಿ ಸಬ್-ಲೆಫ್ಟಿನೆಂಟ್ (ಯುದ್ಧ ನೌಕೆ ಕಮಾಂಡರ್, ಜಲಾಂತರ್ಗಾಮಿ ಅಧಿಕಾರಿ)"
    ],
    startingSalary: "₹56,100/mo (During training) / ₹1.2 - 2.5 LPA per month as Officer + Flying Allowance + Perks",
    startingSalaryKn: "ತರಬೇತಿಯಲ್ಲಿ ₹೫೬,೧೦೦/ತಿಂಗಳಿಗೆ / ಕಮಿಷನ್ ಆದ ನಂತರ ತಿಂಗಳಿಗೆ ₹೧.೨ - ೨.೫ ಲಕ್ಷ + ಭತ್ಯೆಗಳು",
    higherStudies: "B.Tech / B.Sc degree awarded by Jawaharlal Nehru University (JNU) followed by Defence Services Staff College (DSSC).",
    higherStudiesKn: "ಜೆಎನ್‌ಯು (JNU) ಬಿ.ಟೆಕ್ ಪದವಿ ಹಾಗೂ ರಕ್ಷಣಾ ಸೇವಾ ಸಿಬ್ಬಂದಿ ಕಾಲೇಜು (DSSC) ಅಧ್ಯಯನ.",
    interestTags: ["sports-defence", "machines", "maths"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Military air force pilot fighter aircraft runway flight training",
    smallFeeNote: createFeeNote("100% Free Government Education", "ಸಂಪೂರ್ಣ ಉಚಿತ ಸರ್ಕಾರಿ ತರಬೇತಿ", "Government Sponsored", "ಕೇಂದ್ರ ಸರ್ಕಾರ ಪ್ರಾಯೋಜಿತ", "Cadets receive full free uniform, boarding, lodging, flying gear, and monthly stipend throughout training.", "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಊಟ, ವಸತಿ, ಯೂನಿಫಾರ್ಮ್, ಯುದ್ಧ ವಿಮಾನ ಹಾರಾಟ ತರಬೇತಿ ಸಂಪೂರ್ಣ ಉಚಿತ.", "Union Public Service Commission (UPSC) / Ministry of Defence", "https://upsc.gov.in/"),
    entrancePortal: {
      name: "Union Public Service Commission (UPSC NDA)",
      nameKn: "ಕೇಂದ್ರ ಲೋಕಸೇವಾ ಆಯೋಗ (ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ)",
      url: "https://upsc.gov.in/",
      note: "UPSC conducts NDA examination twice a year in April and September.",
      noteKn: "ಯುಪಿಎಸ್‌ಸಿ ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ (ಏಪ್ರಿಲ್ ಮತ್ತು ಸೆಪ್ಟೆಂಬರ್) ಪರೀಕ್ಷೆ ನಡೆಸುತ್ತದೆ."
    },
    roadmap: [
      { step: 1, title: "PU Science with Maths & Physics", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಗಣಿತ ಮತ್ತು ಭೌತಶಾಸ್ತ್ರ)", desc: "Physics and Mathematics are compulsory for Airforce & Navy wings.", descKn: "ವಾಯುಪಡೆ ಮತ್ತು ನೌಕಾಪಡೆಗೆ ಗಣಿತ-ಭೌತಶಾಸ್ತ್ರ ಕಡ್ಡಾಯ." },
      { step: 2, title: "UPSC NDA Written Exam", titleKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಪರೀಕ್ಷೆ", desc: "Clear Paper 1 (Mathematics - 300 marks) and Paper 2 (GAT - 600 marks).", descKn: "ಗಣಿತ ಮತ್ತು ಸಾಮಾನ್ಯ ಸಾಮರ್ಥ್ಯ ಪತ್ರಿಕೆಗಳನ್ನು ಪಾಸು ಮಾಡಿ." },
      { step: 3, title: "5-Day Services Selection Board (SSB)", titleKn: "೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ", desc: "Psychological tests, outdoor obstacle tasks, CPSS (Computerized Pilot Selection System).", descKn: "ಮಾನಸಿಕ ಪರೀಕ್ಷೆಗಳು, ಕಮಾಂಡೋ ಟಾಸ್ಕ್‌ಗಳು ಮತ್ತು ಪೈಲಟ್ ಆಪ್ಟಿಟ್ಯೂಡ್ ಟೆಸ್ಟ್." },
      { step: 4, title: "3 Years at NDA Khadakwasla", titleKn: "೩ ವರ್ಷ ಎನ್‌ಡಿಎ ತರಬೇತಿ", desc: "Academic B.Tech curriculum combined with cross-country, boxing, firing, and horse riding.", descKn: "ಬಿ.ಟೆಕ್ ಪದವಿ, ಕುದುರೆ ಸವಾರಿ, ಶೂಟಿಂಗ್ ಮತ್ತು ಕಠಿಣ ಮಿಲಿಟರಿ ಶಿಸ್ತು." },
      { step: 5, title: "Commissioned Fighter Pilot / Naval Officer", titleKn: "ಕಮಿಷನ್ಡ್ ಫೈಟರ್ ಪೈಲಟ್ / ನೌಕಾ ಅಧಿಕಾರಿ", desc: "Commissioned as Flying Officer / Sub-Lieutenant guarding Indian skies and seas.", descKn: "ಭಾರತೀಯ ವಾಯುಪಡೆ ಅಥವಾ ನೌಕಾಪಡೆಯಲ್ಲಿ ಅಧಿಕಾರಿಯಾಗಿ ದೇಶ ಸೇವೆ." }
    ],
    alternativeRoutes: [
      "Can also attempt Indian Army 10+2 Technical Entry Scheme (TES) without UPSC exam via JEE rank.",
      "Eligible for Commercial Pilot Training (DGCA CPL) or Merchant Navy."
    ],
    alternativeRoutesKn: [
      "ಜೆಇಇ ಅಂಕದ ಆಧಾರದಲ್ಲಿ ನೇರವಾಗಿ ಭಾರತೀಯ ಸೇನೆಯ ತಾಂತ್ರಿಕ ಎಂಟ್ರಿ (TES) ಪಡೆಯಬಹುದು.",
      "ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ ಲೈಸೆನ್ಸ್ (DGCA CPL) ಅಥವಾ ಮರ್ಚೆಂಟ್ ನೇವಿಗೆ ಮುಂದುವರಿಯಬಹುದು."
    ]
  },
  {
    id: "bsc-pure-science-iisc",
    name: "B.Sc (Research) / BS-MS Pure Science (IISc Bengaluru & IISER)",
    nameKn: "ಬಿಎಸ್ಸಿ ರಿಸರ್ಚ್ / ಶುದ್ಧ ವಿಜ್ಞಾನ (ಐಐಎಸ್ಸಿ ಬೆಂಗಳೂರು & ಐಐಎಸ್ಇಆರ್)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "4 Years (B.Sc Research) / 5 Years (BS-MS Dual Degree)",
    durationKn: "೪ ವರ್ಷಗಳು (ಬಿಎಸ್ಸಿ ರಿಸರ್ಚ್) / ೫ ವರ್ಷಗಳು (ಬಿಎಸ್-ಎಂಎಸ್)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry and Mathematics. KVPY / JEE Advanced / JEE Main / IAT (IISER Aptitude Test) or NEET rank.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತ ಉತ್ತೀರ್ಣತೆ ಹಾಗೂ ಐಐಎಸ್ಇಆರ್ ಆಪ್ಟಿಟ್ಯೂಡ್ ಟೆಸ್ಟ್ (IAT) ಅಥವಾ ಜೆಇಇ ಅರ್ಹತೆ.",
    entranceExam: "IAT (IISER Aptitude Test) / JEE Advanced / NEET-UG via IISc Portal",
    entranceExamKn: "ಐಎಟಿ (IAT) / ಜೆಇಇ ಅಡ್ವಾನ್ಸ್ಡ್ / ಐಐಎಸ್ಸಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪ್ರವೇಶ",
    entranceExams: "IAT (IISER Aptitude Test) / JEE Advanced / NEET-UG via IISc Portal",
    entranceExamsKn: "ಐಎಟಿ (IAT) / ಜೆಇಇ ಅಡ್ವಾನ್ಸ್ಡ್ / ಐಐಎಸ್ಸಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪ್ರವೇಶ",
    demandTag: "high-demand",
    demandReason: "IISc Bengaluru is India's #1 ranked research university (NIRF 2024), offering direct entry into top global scientific research laboratories.",
    demandReasonKn: "ಐಐಎಸ್ಸಿ ಬೆಂಗಳೂರು ದೇಶದ ನಂಬರ್ ೧ ಸಂಶೋಧನಾ ಸಂಸ್ಥೆಯಾಗಿದ್ದು, ನೊಬೆಲ್ ಮಟ್ಟದ ಜಾಗತಿಕ ಸಂಶೋಧನೆಗೆ ಹೆಬ್ಬಾಗಿಲಾಗಿದೆ.",
    overview: "Elite scientific research program in Physics, Chemistry, Mathematics, Biology, Earth & Environmental Science, and Materials Research at IISc Bengaluru.",
    overviewKn: "ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಗಣಿತ ಮತ್ತು ಕ್ವಾಂಟಮ್ ತಂತ್ರಜ್ಞಾನದಲ್ಲಿ ಭಾರತದ ಅತ್ಯುನ್ನತ ಸಂಸ್ಥೆಯಾದ ಐಐಎಸ್ಸಿ ಬೆಂಗಳೂರಿನಲ್ಲಿ ನೇರ ಸಂಶೋಧನಾ ಪದವಿ.",
    whatYouStudy: "Quantum Mechanics, Advanced Calculus, Chemical Dynamics, Astrophysics, Molecular Genetics, Materials Synthesis, Computational Physics.",
    whatYouStudyKn: "ಕ್ವಾಂಟಮ್ ಮೆಕ್ಯಾನಿಕ್ಸ್, ಉನ್ನತ ಕಲನಶಾಸ್ತ್ರ, ಆಸ್ಟ್ರೋಫಿಸಿಕ್ಸ್, ಅಣು ಜೀವವಿಜ್ಞಾನ ಮತ್ತು ಕಂಪ್ಯೂಟೇಶನಲ್ ಫಿಸಿಕ್ಸ್.",
    coreSubjects: "Physics, Mathematics, Chemistry, Earth Science, Computational Science",
    coreSubjectsKn: "ಭೌತಶಾಸ್ತ್ರ, ಗಣಿತ, ರಸಾಯನಶಾಸ್ತ್ರ, ಕಂಪ್ಯೂಟೇಶನಲ್ ಸೈನ್ಸ್",
    jobsAfter: [
      "Research Scientist in ISRO, DRDO, BARC, TIFR, National Laboratories",
      "Quantum Computing Scientist in IBM, Google Quantum AI, Intel Labs",
      "Professor / Postdoctoral Fellow in Harvard, MIT, Cambridge, Max Planck"
    ],
    jobsAfterKn: [
      "ಇಸ್ರೋ, ಡಿಆರ್‌ಡಿಒ, ಬಾಬಾ ಅಣು ಸಂಶೋಧನಾ ಕೇಂದ್ರ (BARC) ಮತ್ತು ಟಿಐಎಫ್‌ಆರ್‌ನಲ್ಲಿ ವಿಜ್ಞಾನಿ",
      "ಗೂಗಲ್ ಕ್ವಾಂಟಮ್ ಎಐ ಮತ್ತು ಐಬಿಎಂ ಲ್ಯಾಬ್ಸ್‌ಗಳಲ್ಲಿ ಕ್ವಾಂಟಮ್ ಕಂಪ್ಯೂಟಿಂಗ್ ವಿಜ್ಞಾನಿ",
      "ಹಾರ್ವರ್ಡ್, ಎಂಐಟಿ ಮತ್ತು ಕೇಂಬ್ರಿಡ್ಜ್ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಸಂಶೋಧಕ"
    ],
    startingSalary: "₹7.0 - 18.0 LPA in R&D / ₹45.0 - 90.0 LPA Overseas Research Fellowships",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೭.೦ - ೧೮.೦ ಲಕ್ಷ / ವಿದೇಶಿ ಸಂಶೋಧನಾ ಫೆಲೋಶಿಪ್‌ಗಳಲ್ಲಿ ₹೪೫.೦ - ೯೦.೦ ಲಕ್ಷ",
    higherStudies: "Direct Ph.D. at premier world universities (MIT, Stanford, Oxford, Caltech) or integrated Ph.D at IISc.",
    higherStudiesKn: "ಐಐಎಸ್ಸಿ ಅಥವಾ ಜಾಗತಿಕ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ನೇರ ಪಿಹೆಚ್‌ಡಿ ಪದವಿ.",
    interestTags: ["maths", "computers", "teaching"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "IISc laboratory laser physics quantum experiment research",
    smallFeeNote: createFeeNote("₹20,000 - ₹35,000/yr (Govt Subsidized)", "₹೨೦,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "Premier Central Institute", "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸಂಸ್ಥೆ", "Fellowships and monthly stipends available for top-ranked research scholars.", "ಅಗ್ರ ರ್ಯಾಂಕ್ ಪಡೆದ ಸಂಶೋಧನಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾಸಿಕ ಫೆಲೋಶಿಪ್ ದೊರೆಯುತ್ತದೆ.", "Indian Institute of Science (IISc Bengaluru)", "https://iisc.ac.in/"),
    entrancePortal: {
      name: "IISc Bengaluru UG Admissions Portal",
      nameKn: "ಐಐಎಸ್ಸಿ ಬೆಂಗಳೂರು ಪ್ರವೇಶ ಪೋರ್ಟಲ್",
      url: "https://b-ug.iisc.ac.in/",
      note: "Official IISc undergraduate research admission portal.",
      noteKn: "ಐಐಎಸ್ಸಿ ಅಂಡರ್‌ಗ್ರ್ಯಾಜುಯೇಟ್ ಸಂಶೋಧನಾ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Science (PCMB / PCMC)", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ", desc: "Excel in Mathematics, Physics and Chemistry.", descKn: "ಗಣಿತ ಮತ್ತು ಭೌತಶಾಸ್ತ್ರದಲ್ಲಿ ಉನ್ನತ ಅಂಕ ಗಳಿಸಿ." },
      { step: 2, title: "IAT / JEE Advanced / NEET", titleKn: "ಐಎಟಿ / ಜೆಇಇ ಪರೀಕ್ಷೆಗಳು", desc: "Appear for IISER Aptitude Test (IAT) or secure top rank in JEE Advanced.", descKn: "ಐಎಟಿ ಅಥವಾ ಜೆಇಇ ಅಡ್ವಾನ್ಸ್ಡ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉನ್ನತ ರ್ಯಾಂಕ್ ಪಡೆಯಿರಿ." },
      { step: 3, title: "IISc Online Application", titleKn: "ಐಐಎಸ್ಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ", desc: "Register on IISc UG portal with test scores.", descKn: "ಐಐಎಸ್ಸಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 4, title: "4 Years B.Sc (Research) at IISc", titleKn: "೪ ವರ್ಷಗಳ ಸಂಶೋಧನಾ ಪದವಿ", desc: "Conduct original research in world-class laboratories under renowned professors.", descKn: "ವಿಶ್ವದರ್ಜೆಯ ಪ್ರಯೋಗಾಲಯಗಳಲ್ಲಿ ನೈಜ ವೈಜ್ಞಾನಿಕ ಸಂಶೋಧನೆ." },
      { step: 5, title: "Global Scientist / Tech Leader", titleKn: "ಜಾಗತಿಕ ವಿಜ್ಞಾನಿ / ನಾಯಕ", desc: "Lead quantum, space or pharmaceutical breakthroughs as Research Scientist.", descKn: "ಕ್ವಾಂಟಮ್, ಬಾಹ್ಯಾಕಾಶ ಅಥವಾ ಔಷಧ ಸಂಶೋಧನೆಯಲ್ಲಿ ಮುಂಚೂಣಿ ವಿಜ್ಞಾನಿಯಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can join 7 Indian Institutes of Science Education & Research (IISER Pune, Tirupati, etc.) via IAT test.",
      "Eligible for Central University integrated science programs."
    ],
    alternativeRoutesKn: [
      "ಐಎಟಿ ಪರೀಕ್ಷೆ ಮೂಲಕ ದೇಶದ ೭ ಐಐಎಸ್ಇಆರ್ (IISER) ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಬಹುದು.",
      "ಕೇಂದ್ರ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ಇಂಟಿಗ್ರೇಟೆಡ್ ವಿಜ್ಞಾನ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಮುಂದುವರಿಕೆ."
    ]
  },
  {
    id: "bsc-data-science",
    name: "B.Sc (Hons) Data Science & Artificial Intelligence",
    nameKn: "ಬಿಎಸ್ಸಿ (ಆನರ್ಸ್) ಡೇಟಾ ಸೈನ್ಸ್ & ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science"],
    requiredSubjects: ["Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "3 to 4 Years (Honours degree under NEP Karnataka)",
    durationKn: "೩ ರಿಂದ ೪ ವರ್ಷಗಳು (ರಾಜ್ಯ ಶಿಕ್ಷಣ ನೀತಿಯಡಿ ಆನರ್ಸ್)",
    eligibility: "Pass in 10+2 / PU Science with Mathematics / Statistics as one of the subjects.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಗಣಿತ ಅಥವಾ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ (Statistics) ವಿಷಯದೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "University Merit Admission / CUET / State Entrance",
    entranceExamKn: "ವಿಶ್ವವಿದ್ಯಾಲಯ ಮೆರಿಟ್ ಪ್ರವೇಶ / ಸಿಯುಇಟಿ",
    entranceExams: "University Merit Admission / CUET / State Entrance",
    entranceExamsKn: "ವಿಶ್ವವಿದ್ಯಾಲಯ ಮೆರಿಟ್ ಪ್ರವೇಶ / ಸಿಯುಇಟಿ",
    demandTag: "high-demand",
    demandReason: "Data science and analytics roles in Bengaluru are expanding 25% year-on-year, offering tech salaries without traditional B.Tech requirements.",
    demandReasonKn: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಡೇಟಾ ಸೈನ್ಸ್ ಮತ್ತು ಅನಾಲಿಟಿಕ್ಸ್ ಉದ್ಯೋಗಗಳು ವರ್ಷದಿಂದ ವರ್ಷಕ್ಕೆ ೨೫% ಹೆಚ್ಚುತ್ತಿದ್ದು, ಬಿ.ಟೆಕ್ ಹೊರತಾಗಿಯೂ ಸಮಾನ ವೇತನ ನೀಡುತ್ತದೆ.",
    overview: "Specialized undergraduate program focusing on mathematical statistics, Python, Big Data frameworks, machine learning models, and business intelligence.",
    overviewKn: "ಗಣಿತ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ, ಪೈಥಾನ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ಬಿಗ್ ಡೇಟಾ, ಮಷಿನ್ ಲರ್ನಿಂಗ್ ಮತ್ತು ಬಿಗ್ ಡೇಟಾ ಅನಾಲಿಟಿಕ್ಸ್ ಕುರಿತ ಆಧುನಿಕ ಪದವಿ.",
    whatYouStudy: "Calculus & Linear Algebra, Probability & Statistics, Python for Data Science, SQL & NoSQL, Machine Learning, Data Visualization (Tableau/PowerBI), Cloud Big Data.",
    whatYouStudyKn: "ಕಲನಶಾಸ್ತ್ರ, ಲೀನಿಯರ್ ಆಲ್ಜಿಬ್ರಾ, ಸಂಭವನೀಯತೆ, ಪೈಥಾನ್ ಡೇಟಾ ಸೈನ್ಸ್, ಮಷಿನ್ ಲರ್ನಿಂಗ್ ಮತ್ತು ಪವರ್ ಬಿಐ ವಿಶ್ಯುಲೈಸೇಶನ್.",
    coreSubjects: "Probability & Statistics, Machine Learning, Python Analytics, Big Data Engineering, Data Visualization",
    coreSubjectsKn: "ಸಂಖ್ಯಾಶಾಸ್ತ್ರ, ಮಷಿನ್ ಲರ್ನಿಂಗ್, ಪೈಥಾನ್, ಬಿಗ್ ಡೇಟಾ, ಡೇಟಾ ವಿಶ್ಯುಲೈಸೇಶನ್",
    jobsAfter: [
      "Junior Data Scientist, Data Analyst, Machine Learning Associate in Flipkart, Swiggy, Accenture, Mu Sigma",
      "Business Intelligence Engineer, Quantitative Risk Analyst in Investment Banks"
    ],
    jobsAfterKn: [
      "ಫ್ಲಿಪ್‌ಕಾರ್ಟ್, ಸ್ವಿಗ್ಗಿ ಮತ್ತು ಅಕ್ಸೆಂಚರ್‌ನಲ್ಲಿ ಜೂನಿಯರ್ ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್, ಡೇಟಾ ಅನಲಿಸ್ಟ್",
      "ಬಿಸಿನೆಸ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ಇಂಜಿನಿಯರ್, ಬ್ಯಾಂಕಿಂಗ್ ರಿಸ್ಕ್ ಅನಲಿಸ್ಟ್"
    ],
    startingSalary: "₹4.5 - 10.0 LPA / Fast career scaling",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೪.೫ - ೧೦.೦ ಲಕ್ಷ / ಶೀಘ್ರ ವೇತನ ಏರಿಕೆ",
    higherStudies: "M.Sc Data Science, MCA, M.Stat at Indian Statistical Institute, or MS in Data Science abroad.",
    higherStudiesKn: "ಐಎಸ್‌ಐನಲ್ಲಿ ಎಂ.ಸ್ಟ್ಯಾಟ್, ಎಂಎಸ್ಸಿ ಡೇಟಾ ಸೈನ್ಸ್ ಅಥವಾ ಎಂಸಿಎ (MCA).",
    interestTags: ["computers", "maths", "business"],
    image: "assets/images/engineering-tech.jpg",
    imageCredit: "Photo by Clément H on Unsplash",
    imageAlt: "Data science computer visualization graphs and neural network models",
    smallFeeNote: createFeeNote("₹15,000 - ₹35,000/yr (Govt Universities)", "₹೧೫,೦೦೦ - ₹೩೫,೦೦೦/ವರ್ಷ", "₹65,000 - ₹1,40,000/yr (Private Autonomous)", "₹೬೫,೦೦೦ - ₹೧,೪೦,೦೦೦/ವರ್ಷ", "Offered across Bengaluru City University, Bangalore University, Mangalore University.", "ಬೆಂಗಳೂರು ಮತ್ತು ಮಂಗಳೂರು ವಿವಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ.", "Karnataka State Higher Education Council (KSHEC)", "https://kshec.karnataka.gov.in/"),
    entrancePortal: {
      name: "Karnataka State Higher Education Council (UUCMS Portal)",
      nameKn: "ಯುಯುಸಿಎಂಎಸ್ (UUCMS) ಪೋರ್ಟಲ್ ಕರ್ನಾಟಕ",
      url: "https://uucms.karnataka.gov.in/",
      note: "Unified university college admission portal in Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ವಿವಿ ಪದವಿ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಏಕೀಕೃತ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Science with Mathematics", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ (ಗಣಿತ ಕಡ್ಡಾಯ)", desc: "Pass 12th with solid foundation in Maths.", descKn: "ಗಣಿತದಲ್ಲಿ ಉತ್ತಮ ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Apply via UUCMS Portal", titleKn: "ಯುಯುಸಿಎಂಎಸ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ", desc: "Select B.Sc Data Science in constituent colleges.", descKn: "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಬಿಎಸ್ಸಿ ಡೇಟಾ ಸೈನ್ಸ್ ಕಾಲೇಜು ಆಯ್ಕೆ." },
      { step: 3, title: "3 to 4 Years NEP Curriculum", titleKn: "೩-೪ ವರ್ಷಗಳ ಅಧ್ಯಯನ", desc: "Master mathematics, Python programming, and practical predictive models.", descKn: "ಗಣಿತ, ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮತ್ತು ನೈಜ ಡೇಟಾ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು." },
      { step: 4, title: "Capstone Analytics Projects", titleKn: "ಪ್ರಾಜೆಕ್ಟ್ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Kaggle competitions, GitHub portfolio, and corporate analytics internship.", descKn: "ಡೇಟಾ ಸೈನ್ಸ್ ಸ್ಪರ್ಧೆಗಳು ಮತ್ತು ಕಂಪನಿಗಳಲ್ಲಿ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Data Scientist / Analytics Leader", titleKn: "ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್ ವೃತ್ತಿ", desc: "Join FinTech, E-Commerce, or Healthcare AI companies.", descKn: "ಫಿನ್‌ಟೆಕ್, ಇ-ಕಾಮರ್ಸ್ ಅಥವಾ ಎಐ ಕಂಪನಿಗಳಲ್ಲಿ ಡೇಟಾ ಸೈಂಟಿಸ್ಟ್ ಆಗಿ." }
    ],
    alternativeRoutes: [
      "Can transition into BCA, Actuarial Science, or Artificial Intelligence master's programs."
    ],
    alternativeRoutesKn: [
      "ಬಿಸಿಎ, ಆಕ್ಚುರಿಯಲ್ ಸೈನ್ಸ್ ಅಥವಾ ಎಂಸಿಎ ಪದವಿಗಳಿಗೆ ಸುಲಭ ಮುಂದುವರಿಕೆ."
    ]
  }
];

console.log("Generating 12th Science courses. Total:", scienceCourses.length);
fs.writeFileSync(path.join(__dirname, 'science12th_courses.json'), JSON.stringify(scienceCourses, null, 2));
