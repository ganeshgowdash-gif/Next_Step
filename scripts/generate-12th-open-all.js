/**
 * generate-12th-open-all.js
 * Generates courses open to all 12th streams (Science, Commerce, Arts)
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
    source: source || "Government of Karnataka / Official Examination Body",
    sourceUrl: sourceUrl || "https://karnataka.gov.in"
  };
}

const openAllCourses = [
  {
    id: "bhm-hotel-management",
    name: "BHM (Bachelor of Hotel Management & Hospitality)",
    nameKn: "ಬಿಹೆಚ್‌ಎಂ (ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಪದವಿ - BHM)",
    level: "after_12th",
    category: "entrepreneurship",
    pathGroup: "entrepreneurship",
    pathGroupKn: "ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಇತರ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / Pre-University examination in Science, Commerce, or Arts with English.",
    eligibilityKn: "ಪಿಯುಸಿ ವಿಜ್ಞಾನ, ವಾಣಿಜ್ಯ ಅಥವಾ ಕಲಾ ವಿಭಾಗದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "NCHMCT JEE / University Entrance / Direct Merit",
    entranceExamKn: "ಎನ್‌ಸಿಹೆಚ್‌ಎಂಸಿಟಿ ಜೆಇಇ ಅಥವಾ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "NCHMCT JEE / University Entrance / Direct Merit",
    entranceExamsKn: "ಎನ್‌ಸಿಹೆಚ್‌ಎಂಸಿಟಿ ಜೆಇಇ ಅಥವಾ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "High-paying global careers on luxury international cruise liners, flight catering, and 5-star resort properties across India and the world.",
    demandReasonKn: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಕ್ರೂಸ್ ಶಿಪ್‌ಗಳು, ೫-ಸ್ಟಾರ್ ಹೋಟೆಲ್‌ಗಳು ಮತ್ತು ಏರ್‌ಲೈನ್ ಕ್ಯಾಟರಿಂಗ್‌ನಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಜಾಗತಿಕ ಉದ್ಯೋಗಾವಕಾಶ.",
    overview: "Food production, culinary arts, front office management, food & beverage operations, and hospitality leadership accredited by NCHMCT.",
    overviewKn: "ಪಾಕಶಾಸ್ತ್ರ (ಅಡುಗೆ ಕಲೆ), ಹೋಟೆಲ್ ಫ್ರಂಟ್ ಆಫೀಸ್, ಫುಡ್ ಅಂಡ್ ಬೆವರೇಜ್ ಸರ್ವಿಸ್ ಮತ್ತು ಅತಿಥಿ ಸತ್ಕಾರ ನಿರ್ವಹಣೆಯ ೪ ವರ್ಷಗಳ ವೃತ್ತಿಪರ ಪದವಿ.",
    whatYouStudy: "Advanced Culinary Arts, Bakery & Confectionery, Wine & Beverage Studies, Front Office Operations, Accommodation Management, Hospitality Accounting, Hotel Law.",
    whatYouStudyKn: "ಪಾಕಶಾಸ್ತ್ರ, ಬೇಕರಿ ತಂತ್ರಜ್ಞಾನ, ಅತಿಥಿ ಸತ್ಕಾರ, ಹೌಸ್‌ಕೀಪಿಂಗ್, ಹೋಟೆಲ್ ಲೆಕ್ಕಪತ್ರ ಮತ್ತು ಆಡಳಿತ.",
    coreSubjects: "Food Production, F&B Service, Front Office, Housekeeping, Hospitality Marketing",
    coreSubjectsKn: "ಆಹಾರ ತಯಾರಿಕೆ, ಸರ್ವಿಸ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಫ್ರಂಟ್ ಆಫೀಸ್, ಹೋಟೆಲ್ ಮಾರ್ಕೆಟಿಂಗ್",
    jobsAfter: [
      "Executive Chef, Restaurant General Manager, Food & Beverage Director in Taj, Oberoi, Marriott",
      "Hospitality Officer on Luxury Cruise Liners (Royal Caribbean, Carnival), Airline In-Flight Services Manager",
      "Resort General Manager in Coorg, Kabini, Chikmagalur, Goa"
    ],
    jobsAfterKn: [
      "ತಾಜ್, ಮ್ಯಾರಿಯಟ್ ಮುಂತಾದ ೫-ಸ್ಟಾರ್ ಹೋಟೆಲ್‌ಗಳಲ್ಲಿ ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಚೆಫ್, ರೆಸ್ಟೋರೆಂಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್",
      "ಅಂತರರಾಷ್ಟ್ರೀಯ ಕ್ರೂಸ್ ಶಿಪ್‌ಗಳಲ್ಲಿ ಹಾಸ್ಪಿಟಾಲಿಟಿ ಆಫೀಸರ್ (ತೆರಿಗೆ ರಹಿತ ಡಾಲರ್ ಸಂಪಾದನೆ)",
      "ರೆಸಾರ್ಟ್ ಜನರಲ್ ಮ್ಯಾನೇಜರ್, ಏರ್‌ಲೈನ್ ಕ್ಯಾಟರಿಂಗ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹3.5 - 6.5 LPA in India / $1,200 - $2,500/mo on Cruise Liners",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೫ - ೬.೫ ಲಕ್ಷ / ಕ್ರೂಸ್ ಶಿಪ್‌ಗಳಲ್ಲಿ ತಿಂಗಳಿಗೆ ₹೧,೦೦,೦೦೦ - ೨,೦೦,೦೦೦",
    higherStudies: "Master in Hospitality Administration (MHA), MBA in Tourism & Hospitality, or Sommelier Certification.",
    higherStudiesKn: "ಹಾಸ್ಪಿಟಾಲಿಟಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಎಂಬಿಎ ಅಥವಾ ಪ್ರವಾಸೋದ್ಯಮ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["cooking", "helping-people", "business"],
    image: "assets/images/hotel-culinary.jpg",
    imageCredit: "Photo by Fabrizio Manno on Unsplash",
    imageAlt: "Culinary chef plating luxury fine dining hotel banquet meal",
    smallFeeNote: createFeeNote("₹45,000 - ₹85,000/yr (Govt Institute of Hotel Management Bengaluru)", "₹೪೫,೦೦೦ - ₹೮೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ ಸಂಸ್ಥೆ)", "₹1,20,000 - ₹2,50,000/yr (Private)", "₹೧,೨೦,೦೦೦ - ₹೨,೫೦,೦೦೦/ವರ್ಷ", "Offered at Institute of Hotel Management (IHM Bengaluru) and university colleges.", "ಐಹೆಚ್‌ಎಂ (IHM) ಬೆಂಗಳೂರು ಮತ್ತು ಪ್ರಮುಖ ಕಾಲೇಜುಗಳಲ್ಲಿ ಲಭ್ಯ.", "National Council for Hotel Management (NCHMCT)", "https://nchm.gov.in/"),
    entrancePortal: {
      name: "NCHMCT Portal & IHM Bengaluru",
      nameKn: "ಎನ್‌ಸಿಹೆಚ್‌ಎಂಸಿಟಿ ಮತ್ತು ಐಹೆಚ್‌ಎಂ ಬೆಂಗಳೂರು",
      url: "https://nchm.gov.in/",
      note: "National entrance test for central and state institutes of hotel management.",
      noteKn: "ರಾಷ್ಟ್ರೀಯ ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಸಂಸ್ಥೆಗಳ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Science, Commerce or Arts students are equally eligible.", descKn: "ವಿಜ್ಞಾನ, ವಾಣಿಜ್ಯ ಅಥವಾ ಕಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು ಸಮಾನ ಅರ್ಹರು." },
      { step: 2, title: "NCHMCT JEE / College Admission", titleKn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆ", desc: "Appear for national NCHMCT JEE or university merit test.", descKn: "ಎನ್‌ಸಿಹೆಚ್‌ಎಂಸಿಟಿ ಜೆಇಇ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "4 Years Culinary & Operations Study", titleKn: "೪ ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ಶಿಕ್ಷಣ", desc: "Master professional cooking, wine pairing, banquet management, and front desk software.", descKn: "ಪಾಕಶಾಸ್ತ್ರ, ಬ್ಯಾಂಕ್ವೆಟ್ ನಿರ್ವಹಣೆ ಮತ್ತು ಹೋಟೆಲ್ ಸಾಫ್ಟ್‌ವೇರ್ ತರಬೇತಿ." },
      { step: 4, title: "6 Months 5-Star Hotel Internship", titleKn: "೬ ತಿಂಗಳು ೫-ಸ್ಟಾರ್ ಹೋಟೆಲ್ ತರಬೇತಿ", desc: "Intensive industrial training across all 4 core departments in luxury hotels.", descKn: "ಪ್ರಮುಖ ೫-ಸ್ಟಾರ್ ಹೋಟೆಲ್‌ಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ಕಾರ್ಯಾನುಭವ." },
      { step: 5, title: "Global Hospitality Placement", titleKn: "ಜಾಗತಿಕ ಉದ್ಯೋಗ", desc: "Recruited as Management Trainee by luxury hotel chains or international cruise lines.", descKn: "ಐಷಾರಾಮಿ ಹೋಟೆಲ್ ಅಥವಾ ಅಂತರರಾಷ್ಟ್ರೀಯ ಕ್ರೂಸ್ ಶಿಪ್‌ಗಳಲ್ಲಿ ಉದ್ಯೋಗ." }
    ],
    alternativeRoutes: [
      "Can start independent bakery, restaurant, cloud kitchen or catering company.",
      "Eligible for airline cabin crew and in-flight services careers."
    ],
    alternativeRoutesKn: [
      "ಸ್ವಂತ ಬೇಕರಿ, ರೆಸ್ಟೋರೆಂಟ್ ಅಥವಾ ಕ್ಯಾಟರಿಂಗ್ ಉದ್ಯಮ ಆರಂಭಿಸಬಹುದು.",
      "ಏರ್‌ಲೈನ್ ಕ್ಯಾಬಿನ್ ಕ್ರೂ ಮತ್ತು ಏರ್‌ಪೋರ್ಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಉದ್ಯೋಗಾವಕಾಶ."
    ]
  },
  {
    id: "b-des-design",
    name: "B.Des (Bachelor of Design - Fashion, Product, Interior, UI/UX)",
    nameKn: "ಬಿ.ಡಿಸೈನ್ (ಬ್ಯಾಚುಲರ್ ಆಫ್ ಡಿಸೈನ್ - B.Des)",
    level: "after_12th",
    category: "entrepreneurship",
    pathGroup: "entrepreneurship",
    pathGroupKn: "ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಇತರ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "4 Years (8 Semesters)",
    durationKn: "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / Pre-University Examination in Science, Commerce, or Arts from any recognized board.",
    eligibilityKn: "ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "UCEED (IIT Bombay) / NID DAT / NIFT / College Design Aptitude Test",
    entranceExamKn: "ಯುಸಿಇಇಡಿ (UCEED) / ಎನ್‌ಐಡಿ / ನಿಫ್ಟ್ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    entranceExams: "UCEED (IIT Bombay) / NID DAT / NIFT / College Design Aptitude Test",
    entranceExamsKn: "ಯುಸಿಇಇಡಿ (UCEED) / ಎನ್‌ಐಡಿ / ನಿಫ್ಟ್ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ",
    demandTag: "high-demand",
    demandReason: "Bengaluru's tech startups and consumer brands hire UI/UX Product Designers and Visual Communicators with starting packages rivaling top engineers.",
    demandReasonKn: "ಬೆಂಗಳೂರಿನ ಟೆಕ್ ಸ್ಟಾರ್ಟಪ್‌ಗಳು ಮತ್ತು ಇ-ಕಾಮರ್ಸ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಯುಐ/ಯುಎಕ್ಸ್ (UI/UX) ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನರ್‌ಗಳಿಗೆ ಇಂಜಿನಿಯರ್‌ಗಳಿಗಿಂತಲೂ ಹೆಚ್ಚಿನ ವೇತನ.",
    overview: "User experience (UI/UX) digital design, industrial product design, fashion design, visual communication, and design thinking.",
    overviewKn: "ಡಿಜಿಟಲ್ ಆ್ಯಪ್ ವಿನ್ಯಾಸ (UI/UX), ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನ್, ಫ್ಯಾಷನ್ ವಿನ್ಯಾಸ ಮತ್ತು ವಿಶ್ಯುವಲ್ ಕಮ್ಯುನಿಕೇಷನ್ ಒಳಗೊಂಡ ಅತ್ಯಾಧುನಿಕ ೪ ವರ್ಷಗಳ ಸೃಜನಾತ್ಮಕ ಪದವಿ.",
    whatYouStudy: "Design Thinking, Visual Composition, User Research, Wireframing & Prototyping (Figma), Industrial Ergonomics, Materials & Manufacturing, Branding & Typography.",
    whatYouStudyKn: "ಡಿಸೈನ್ ಥಿಂಕಿಂಗ್, ಫಿಗ್ಮಾ (Figma) ಆ್ಯಪ್ ವಿನ್ಯಾಸ, ಬಳಕೆದಾರರ ಸಂಶೋಧನೆ, ಪ್ರಾಡಕ್ಟ್ ಪ್ರೊಟೋಟೈಪಿಂಗ್ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್.",
    coreSubjects: "Design Thinking, UI/UX Interaction Design, Product Modeling, Visual Communication, Ergonomics",
    coreSubjectsKn: "ಡಿಸೈನ್ ಥಿಂಕಿಂಗ್, ಯುಐ/ಯುಎಕ್ಸ್ ಡಿಸೈನ್, ಪ್ರಾಡಕ್ಟ್ ಮಾಡೆಲಿಂಗ್",
    jobsAfter: [
      "UI/UX Product Designer in Swiggy, Flipkart, CRED, PhonePe, Microsoft, Google",
      "Industrial Product Designer in Titan, Havells, Ather Energy, Automotive Studios",
      "Fashion & Lifestyle Designer in Myntra, Fabindia, Independent Brand Owner"
    ],
    jobsAfterKn: [
      "ಫೋನ್-ಪೆ, ಸ್ವಿಗ್ಗಿ, ಫ್ಲಿಪ್‌ಕಾರ್ಟ್ ಮತ್ತು ಕ್ರೆಡ್‌ನಲ್ಲಿ ಯುಐ/ಯುಎಕ್ಸ್ ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನರ್",
      "ಟೈಟಾನ್ ಮತ್ತು ಏಥರ್ ಎನರ್ಜಿಯಲ್ಲಿ ಇಂಡಸ್ಟ್ರಿಯಲ್ ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನರ್",
      "ಮಿಂತ್ರಾ ಮತ್ತು ಪ್ರಮುಖ ಫ್ಯಾಷನ್ ಹೌಸ್‌ಗಳಲ್ಲಿ ಫ್ಯಾಷನ್ ಡಿಸೈನರ್"
    ],
    startingSalary: "₹6.0 - 15.0 LPA / ₹20.0 - 45.0 LPA (Lead Product Designers in Tech)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೦ - ೧೫.೦ ಲಕ್ಷ / ಹಿರಿಯ ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನರ್‌ಗಳಿಗೆ ₹೨೦.೦ - ೪೫.೦ ಲಕ್ಷ",
    higherStudies: "M.Des (Master of Design) at National Institute of Design (NID), IIT Bombay, or international design universities.",
    higherStudiesKn: "ಎನ್‌ಐಡಿ (NID) ಅಥವಾ ಐಐಟಿಗಳಲ್ಲಿ ಎಂ.ಡಿಸೈನ್ (M.Des) ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["drawing-design", "computers", "business"],
    image: "assets/images/design-creative.jpg",
    imageCredit: "Photo by Med Badr Chemmaoui on Unsplash",
    imageAlt: "UI UX product designer working on digital mobile application wireframe prototyping",
    smallFeeNote: createFeeNote("₹65,000 - ₹1,20,000/yr (Govt Universities)", "₹೬೫,೦೦೦ - ₹೧,೨೦,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹1,80,000 - ₹3,50,000/yr (Private Design Academies)", "₹೧,೮೦,೦೦೦ - ₹೩,೫೦,೦೦೦/ವರ್ಷ", "Offered at NIFT Bengaluru, National Institute of Design, and leading autonomous universities.", "ನಿಫ್ಟ್ (NIFT) ಬೆಂಗಳೂರು, ಎನ್‌ಐಡಿ ಮತ್ತು ಖಾಸಗಿ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಲಭ್ಯ.", "National Institute of Design (NID) / UCEED", "https://uceed.iitb.ac.in/"),
    entrancePortal: {
      name: "IIT Bombay UCEED & NID Portal",
      nameKn: "ಐಐಟಿ ಬಾಂಬೆ ಯುಸಿಇಇಡಿ ಮತ್ತು ಎನ್‌ಐಡಿ",
      url: "https://uceed.iitb.ac.in/",
      note: "National entrance examination for bachelor of design programs.",
      noteKn: "ರಾಷ್ಟ್ರೀಯ ಡಿಸೈನ್ ಪ್ರವೇಶ ಪರೀಕ್ಷಾ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Open to Science, Commerce and Arts with creative mindset.", descKn: "ವಿಜ್ಞಾನ, ವಾಣಿಜ್ಯ ಅಥವಾ ಕಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಮಾನ ಮುಕ್ತವಾಗಿದೆ." },
      { step: 2, title: "Appear for UCEED / NID DAT", titleKn: "ಪ್ರವೇಶ ಪರೀಕ್ಷೆ", desc: "National aptitude test evaluating visual creativity and problem solving.", descKn: "ಸೃಜನಶೀಲತೆ ಪರೀಕ್ಷಿಸುವ ಯುಸಿಇಇಡಿ ಅಥವಾ ಎನ್‌ಐಡಿ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "Studio Design Degree", titleKn: "೪ ವರ್ಷಗಳ ಡಿಸೈನ್ ಶಿಕ್ಷಣ", desc: "User research, Figma interface prototyping, product clay modeling, and usability testing.", descKn: "ಫಿಗ್ಮಾ ಸಾಫ್ಟ್‌ವೇರ್, 3D ಪ್ರಾಡಕ್ಟ್ ವಿನ್ಯಾಸ ಮತ್ತು ಬಳಕೆದಾರರ ಅನುಭವ ಸಂಶೋಧನೆ." },
      { step: 4, title: "Design Portfolio & Internship", titleKn: "ಪೋರ್ಟ್‌ಫೋಲಿಯೋ & ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Build rich digital portfolio and complete internship in leading design studios.", descKn: "ಪ್ರಮುಖ ಆ್ಯಪ್ ಕಂಪನಿಗಳಲ್ಲಿ ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನ್ ಇಂಟರ್ನ್‌ಶಿಪ್." },
      { step: 5, title: "Product / UX Designer", titleKn: "ಪ್ರಾಡಕ್ಟ್ / ಯುಎಕ್ಸ್ ಡಿಸೈನರ್", desc: "Lead software app experience design or industrial hardware innovation.", descKn: "ಪ್ರಮುಖ ಟೆಕ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಯುಐ/ಯುಎಕ್ಸ್ ಪ್ರಾಡಕ್ಟ್ ಡಿಸೈನರ್ ಆಗಿ ನೇಮಕ." }
    ],
    alternativeRoutes: [
      "Can transition to Graphic Design, Animation, Brand Identity, or Automobile Styling.",
      "Can launch independent digital design studio or D2C product brand."
    ],
    alternativeRoutesKn: [
      "ಗ್ರಾಫಿಕ್ ಡಿಸೈನ್, ಅನಿಮೇಷನ್ ಅಥವಾ ವಾಹನ ವಿನ್ಯಾಸ (Automotive Styling) ರಂಗಕ್ಕೆ ಪ್ರವೇಶ.",
      "ಸ್ವಂತ ಡಿಜಿಟಲ್ ಡಿಸೈನ್ ಏಜೆನ್ಸಿ ಆರಂಭಿಸಬಹುದು."
    ]
  },
  {
    id: "law-integrated-bba-llb",
    name: "5-Year Integrated BBA LL.B (Corporate Law & Business Litigation)",
    nameKn: "೫ ವರ್ಷಗಳ ಬಿಬಿಎ ಎಲ್ಎಲ್‌ಬಿ (ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು ಪದವಿ)",
    level: "after_12th",
    category: "study",
    pathGroup: "study",
    pathGroupKn: "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "5 Years (10 Semesters)",
    durationKn: "೫ ವರ್ಷಗಳು (೧೦ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
    eligibility: "Pass in 10+2 / PU in any stream (Commerce / Science / Arts) with minimum 45% marks (40% for SC/ST). CLAT / LSAT or direct merit under KSLU.",
    eligibilityKn: "ಪಿಯುಸಿಯಲ್ಲಿ ಕನಿಷ್ಠ ೪೫% ಅಂಕಗಳು (೪೦% ಮೀಸಲಾತಿಗೆ) ಹಾಗೂ ಕ್ಲಾಟ್ ಅಥವಾ ಕೆಎಸ್‌ಎಲ್‌ಯು ಮೆರಿಟ್ ಪ್ರವೇಶ.",
    entranceExam: "CLAT (Common Law Admission Test) / KSLU Direct Merit",
    entranceExamKn: "ಕ್ಲಾಟ್ (CLAT) ಅಥವಾ ಕೆಎಸ್‌ಎಲ್‌ಯು ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "CLAT (Common Law Admission Test) / KSLU Direct Merit",
    entranceExamsKn: "ಕ್ಲಾಟ್ (CLAT) ಅಥವಾ ಕೆಎಸ್‌ಎಲ್‌ಯು ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Top choice for corporate mergers, tech startup contracts, banking litigation, and intellectual property patent protection.",
    demandReasonKn: "ಕಾರ್ಪೊರೇಟ್ ಕಂಪನಿಗಳು, ಟೆಕ್ ಸ್ಟಾರ್ಟಪ್ ಒಪ್ಪಂದಗಳು, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಹಕ್ಕುಗಳ (IPR) ರಂಗದಲ್ಲಿ ಭಾರಿ ಬೇಡಿಕೆ.",
    overview: "Combines business administration principles with complete legal training in corporate law, taxation, mergers, arbitration, and commercial contracts.",
    overviewKn: "ವ್ಯವಹಾರ ನಿರ್ವಹಣೆ (ಬಿಬಿಎ) ಮತ್ತು ವೃತ್ತಿಪರ ಕಾನೂನು (ಎಲ್ಎಲ್‌ಬಿ) ಎರಡನ್ನೂ ಸಂಯೋಜಿಸುವ ೫ ವರ್ಷಗಳ ಪ್ರತಿಷ್ಠಿತ ಕಾರ್ಪೊರೇಟ್ ಪದವಿ.",
    whatYouStudy: "Management Principles, Financial Accounting, Constitutional Law, Corporate Mergers & Acquisitions, Banking Law, Intellectual Property Rights (IPR), Arbitration & Conciliation.",
    whatYouStudyKn: "ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು, ಕಂಪನಿ ವಿಲೀನಗಳು, ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಹಕ್ಕುಗಳು (IPR), ಬ್ಯಾಂಕಿಂಗ್ ಕಾನೂನು ಮತ್ತು ಮಧ್ಯಸ್ಥಿಕೆ (Arbitration).",
    coreSubjects: "Corporate Law, IPR, Mergers & Acquisitions, Contract Law, Arbitration, Taxation",
    coreSubjectsKn: "ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು, ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಹಕ್ಕುಗಳು, ಒಪ್ಪಂದ ಕಾನೂನು, ಮಧ್ಯಸ್ಥಿಕೆ",
    jobsAfter: [
      "Corporate Legal Associate in Top Law Firms (Shardul Amarchand, AZB & Partners, Trilegal)",
      "In-House Legal Counsel in Tech MNCs (Amazon, Infosys, Flipkart, Google)",
      "Commercial Litigator in High Court, NCLT, and International Arbitration Centers"
    ],
    jobsAfterKn: [
      "ಪ್ರಮುಖ ಕಾರ್ಪೊರೇಟ್ ಲಾ ಫರ್ಮ್‌ಗಳಲ್ಲಿ ಲೀಗಲ್ ಅಸೋಸಿಯೇಟ್",
      "ಟೆಕ್ ಕಂಪನಿಗಳಲ್ಲಿ ಇನ್-ಹೌಸ್ ಲೀಗಲ್ ಕೌನ್ಸಿಲ್ (ಕಾನೂನು ಸಲಹೆಗಾರ)",
      "ಹೈಕೋರ್ಟ್ ಮತ್ತು ಎನ್‌ಸಿಎಲ್‌ಟಿ (NCLT) ಟ್ರಿಬ್ಯೂನಲ್‌ನಲ್ಲಿ ಕಾರ್ಪೊರೇಟ್ ವಕೀಲರು"
    ],
    startingSalary: "₹6.0 - 15.0 LPA / ₹18.0 - 35.0 LPA (Tier-1 Law Firms)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೬.೦ - ೧೫.೦ ಲಕ್ಷ / ಪ್ರಮುಖ ಲಾ ಫರ್ಮ್‌ಗಳಲ್ಲಿ ₹೧೮.೦ - ೩೫.೦ ಲಕ್ಷ",
    higherStudies: "LL.M in Corporate & Commercial Law, or MBA in Corporate Strategy.",
    higherStudiesKn: "ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನಿನಲ್ಲಿ ಎಲ್ಎಲ್ಎಂ (LL.M) ಅಥವಾ ಎಂಬಿಎ.",
    interestTags: ["law", "business"],
    image: "assets/images/law-justice.jpg",
    imageCredit: "Photo by Giammarco Boscaro on Unsplash",
    imageAlt: "Corporate legal contracts merger arbitration document signing and gavel",
    smallFeeNote: createFeeNote("₹20,000 - ₹45,000/yr (Govt / KSLU Affiliated)", "₹೨೦,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹95,000 - ₹2,50,000/yr (Private Law Schools)", "₹೯೫,೦೦೦ - ₹೨,೫೦,೦೦೦/ವರ್ಷ", "Bar Council of India (BCI) recognized.", "ಬಾರ್ ಕೌನ್ಸಿಲ್ ಆಫ್ ಇಂಡಿಯಾ ಮಾನ್ಯತೆ ಪಡೆದ ಪದವಿ.", "Bar Council of India (BCI) / KSLU", "https://kslu.karnataka.gov.in/"),
    entrancePortal: {
      name: "Consortium of NLUs (CLAT) & KSLU",
      nameKn: "ಸಿಎಲ್‌ಎಟಿ ಮತ್ತು ಕೆಎಸ್‌ಎಲ್‌ಯು ಪೋರ್ಟಲ್",
      url: "https://consortiumofnlus.ac.in/",
      note: "Centralized legal admission portal.",
      noteKn: "ಕಾನೂನು ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Commerce, Science or Arts pass with 45%+.", descKn: "೪೫% ಅಂಕಗಳೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "CLAT / Law Admission", titleKn: "ಕ್ಲಾಟ್ / ಪ್ರವೇಶ", desc: "Appear for CLAT or apply to KSLU affiliated law colleges.", descKn: "ಕ್ಲಾಟ್ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ ಅಥವಾ ಕೆಎಸ್‌ಎಲ್‌ಯು ಕಾಲೇಜುಗಳಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "5 Years Integrated Study", titleKn: "೫ ವರ್ಷಗಳ ಶಿಕ್ಷಣ", desc: "Simultaneous study of business administration and corporate law statutes.", descKn: "ವ್ಯವಹಾರ ನಿರ್ವಹಣೆ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಕಾನೂನು ಅಧ್ಯಯನ." },
      { step: 4, title: "Corporate Law Internships", titleKn: "ಕಾರ್ಪೊರೇಟ್ ಇಂಟರ್ನ್‌ಶಿಪ್", desc: "Intern with corporate law firms, high court advocates, and in-house legal cells.", descKn: "ಕಾರ್ಪೊರೇಟ್ ಲಾ ಫರ್ಮ್‌ಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 5, title: "Corporate Legal Counsel / Advocate", titleKn: "ಕಾರ್ಪೊರೇಟ್ ವಕೀಲ / ಲೀಗಲ್ ಹೆಡ್", desc: "Practice commercial litigation or advise multinational tech companies on regulatory compliance.", descKn: "ಕಾರ್ಪೊರೇಟ್ ಲೀಗಲ್ ಕೌನ್ಸಿಲ್ ಆಗಿ ಅಥವಾ ಹೈಕೋರ್ಟ್ ವಕೀಲರಾಗಿ ವೃತ್ತಿ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can combine with Company Secretary (CS) for supreme corporate dominance.",
      "Eligible for Civil Judge judicial exams and legal officer roles in banks (IBPS SO Law)."
    ],
    alternativeRoutesKn: [
      "ಸಿಎಸ್ (Company Secretary) ಜೊತೆಗೂಡಿಸಿ ಕಾರ್ಪೊರೇಟ್ ರಂಗದಲ್ಲಿ ಉನ್ನತ ನಾಯಕತ್ವ.",
      "ಬ್ಯಾಂಕುಗಳಲ್ಲಿ ಲಾ ಆಫೀಸರ್ (IBPS SO) ಅಥವಾ ಸಿವಿಲ್ ಜಡ್ಜ್ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "defence-nda-army",
    name: "National Defence Academy (NDA - Army Wing for All Streams)",
    nameKn: "ರಾಷ್ಟ್ರೀಯ ರಕ್ಷಣಾ ಅಕಾಡೆಮಿ (NDA - ಸೇನಾ ವಿಭಾಗ - ಎಲ್ಲಾ ವಿಭಾಗಗಳಿಗೂ ಮುಕ್ತ)",
    level: "after_12th",
    category: "govt_defence",
    pathGroup: "govt_defence",
    pathGroupKn: "ಸರ್ಕಾರಿ ಮತ್ತು ರಕ್ಷಣಾ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "3 Years at NDA Khadakwasla + 1 Year at Indian Military Academy (IMA Dehradun)",
    durationKn: "೩ ವರ್ಷ ಎನ್‌ಡಿಎ + ೧ ವರ್ಷ ಐಎಂಎ ಡೆಹ್ರಾಡೂನ್ ತರಬೇತಿ",
    eligibility: "10+2 / PU pass in ANY stream (Arts, Commerce, or Science). Unmarried male/female candidates aged 16.5 to 19.5 years. Physical fitness standards.",
    eligibilityKn: "ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗದಲ್ಲಿ (ಕಲೆ, ವಾಣಿಜ್ಯ ಅಥವಾ ವಿಜ್ಞಾನ) ಉತ್ತೀರ್ಣತೆ. ವಯಸ್ಸು ೧೬.೫ ರಿಂದ ೧೯.೫ ವರ್ಷಗಳು.",
    entranceExam: "UPSC NDA Examination (conducted twice a year) + 5-Day SSB Interview + Medical Board",
    entranceExamKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಪರೀಕ್ಷೆ + ೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ",
    entranceExams: "UPSC NDA Examination (conducted twice a year) + 5-Day SSB Interview + Medical Board",
    entranceExamsKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಪರೀಕ್ಷೆ + ೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ",
    demandTag: "popular",
    demandReason: "The Army Wing of NDA does not require 12th Mathematics/Physics, allowing Arts and Commerce students to become commissioned Army Officers.",
    demandReasonKn: "ಎನ್‌ಡಿಎ ಆರ್ಮಿ ವಿಭಾಗಕ್ಕೆ ಗಣಿತ-ಭೌತಶಾಸ್ತ್ರ ಕಡ್ಡಾಯವಿಲ್ಲ; ಕಲೆ ಮತ್ತು ವಾಣಿಜ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳೂ ಸೇನೆಯಲ್ಲಿ ಅಧಿಕಾರಿಯಾಗಬಹುದು.",
    overview: "Training future Army Commanders, Infantry, Armoured Corps, Artillery, and Intelligence Officers at NDA Khadakwasla and IMA Dehradun.",
    overviewKn: "ಪುಣೆಯ ಎನ್‌ಡಿಎ ಮತ್ತು ಡೆಹ್ರಾಡೂನ್‌ನ ಐಎಂಎಯಲ್ಲಿ ಭಾರತೀಯ ಸೇನೆಯ ಲೆಫ್ಟಿನೆಂಟ್ ಹುದ್ದೆಗಳಿಗೆ ೪ ವರ್ಷಗಳ ಪ್ರತಿಷ್ಠಿತ ತರಬೇತಿ.",
    whatYouStudy: "B.A. / B.Sc Degree from JNU, Military Tactics, Weapon Handling, Map Reading, Military Law, Commando Obstacle Courses, Leadership & Strategy.",
    whatYouStudyKn: "ಜೆಎನ್‌ಯು (JNU) ಪದವಿ, ಸೇನಾ ತಂತ್ರಗಾರಿಕೆ, ನಕ್ಷೆ ಓದುವಿಕೆ, ಶಸ್ತ್ರಾಸ್ತ್ರ ತರಬೇತಿ, ಕಮಾಂಡೋ ಕೋರ್ಸ್ ಮತ್ತು ನಾಯಕತ್ವ.",
    coreSubjects: "General Ability, English, History & Geography, Military Strategy, Physical Stamina",
    coreSubjectsKn: "ಸಾಮಾನ್ಯ ಸಾಮರ್ಥ್ಯ, ಇಂಗ್ಲಿಷ್, ಇತಿಹಾಸ & ಭೂಗೋಳ, ಮಿಲಿಟರಿ ಸ್ಟ್ರಾಟೆಜಿ",
    jobsAfter: [
      "Lieutenant in Indian Army (Infantry, Parachute Regiment / Special Forces, Armoured Corps, Artillery)",
      "Captain, Major and commanding officer leading Indian Army battalions"
    ],
    jobsAfterKn: [
      "ಭಾರತೀಯ ಸೇನೆಯಲ್ಲಿ ಲೆಫ್ಟಿನೆಂಟ್ (ಪ್ಯಾರಾ ಕಮಾಂಡೋಸ್, ಇನ್‌ಫೆಂಟ್ರಿ, ಆರ್ಮರ್ಡ್ ಕಾರ್ಪ್ಸ್)",
      "ಭಾರತೀಯ ಸೇನಾ ಬೆಟಾಲಿಯನ್‌ಗಳನ್ನು ಮುನ್ನಡೆಸುವ ಅಧಿಕಾರಿ"
    ],
    startingSalary: "₹56,100/mo (During IMA training) / ₹1.0 - 1.8 LPA per month as Lieutenant + Military Service Pay + Free Housing & Medical",
    startingSalaryKn: "ತರಬೇತಿಯಲ್ಲಿ ₹೫೬,೧೦೦/ತಿಂಗಳಿಗೆ / ಕಮಿಷನ್ ಆದ ನಂತರ ತಿಂಗಳಿಗೆ ₹೧.೦ - ೧.೮ ಲಕ್ಷ + ಸೌಲಭ್ಯಗಳು",
    higherStudies: "Degree from JNU followed by Defence Services Staff College (DSSC) Wellington.",
    higherStudiesKn: "ಜೆಎನ್‌ಯು ಪದವಿ ಹಾಗೂ ರಕ್ಷಣಾ ಸಿಬ್ಬಂದಿ ಕಾಲೇಜು (DSSC) ಉನ್ನತ ತರಬೇತಿ.",
    interestTags: ["sports-defence", "helping-people"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Indian Army officer uniform passing out parade salute at military academy",
    smallFeeNote: createFeeNote("100% Free Government Sponsored Education", "ಸಂಪೂರ್ಣ ಉಚಿತ ಸರ್ಕಾರಿ ತರಬೇತಿ", "Ministry of Defence", "ರಕ್ಷಣಾ ಸಚಿವಾಲಯ ಪ್ರಾಯೋಜಿತ", "Cadets receive free accommodation, food, kit allowance, books, and monthly training stipend.", "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಊಟ, ವಸತಿ, ಯೂನಿಫಾರ್ಮ್ ಸಂಪೂರ್ಣ ಉಚಿತ.", "Union Public Service Commission (UPSC) / Indian Army", "https://joinindianarmy.nic.in/"),
    entrancePortal: {
      name: "UPSC NDA & Join Indian Army Portal",
      nameKn: "ಯುಪಿಎಸ್‌ಸಿ ಎನ್‌ಡಿಎ ಮತ್ತು ಸೇನಾ ಪೋರ್ಟಲ್",
      url: "https://joinindianarmy.nic.in/",
      note: "Official portal for Indian Army officer recruitment.",
      noteKn: "ಭಾರತೀಯ ಸೇನಾ ಅಧಿಕಾರಿ ನೇಮಕಾತಿಯ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Arts, Commerce or Science students aged 16.5 to 19.5 years.", descKn: "ಕಲೆ, ವಾಣಿಜ್ಯ ಅಥವಾ ವಿಜ್ಞಾನದಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "UPSC NDA Written Exam", titleKn: "ಯುಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷೆ", desc: "Appear for national UPSC written test in Maths and General Ability.", descKn: "ಯುಪಿಎಸ್‌ಸಿ ಲಿಖಿತ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 3, title: "5-Day SSB Interview Board", titleKn: "೫ ದಿನಗಳ ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ", desc: "Clear psychological evaluation, group tasks, and personal interview.", descKn: "ಎಸ್‌ಎಸ್‌ಬಿ ಸಂದರ್ಶನ ಮತ್ತು ದೈಹಿಕ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 4, title: "3 Years NDA + 1 Year IMA", titleKn: "೪ ವರ್ಷಗಳ ಮಿಲಿಟರಿ ತರಬೇತಿ", desc: "Rigorous academic degree combined with tactical warfare and commando training.", descKn: "ಪದವಿ ಶಿಕ್ಷಣ ಮತ್ತು ಯುದ್ಧ ತರಬೇತಿ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 5, title: "Commissioned Army Lieutenant", titleKn: "ಸೇನಾ ಲೆಫ್ಟಿನೆಂಟ್ ಅಧಿಕಾರಿಯಾಗಿ", desc: "Pipped as Lieutenant in Indian Army defending borders and leading soldiers.", descKn: "ಭಾರತೀಯ ಸೇನೆಯಲ್ಲಿ ಅಧಿಕಾರಿಯಾಗಿ ದೇಶ ಸೇವೆ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can attempt Combined Defence Services (CDS) examination after completing any graduation degree.",
      "Eligible for Central Armed Police Forces (BSF, CRPF, CISF, ITBP Assistant Commandant via UPSC)."
    ],
    alternativeRoutesKn: [
      "ಪದವಿಯ ನಂತರ ಸಿಡಿಎಸ್ (CDS) ಪರೀಕ್ಷೆ ಮೂಲಕ ಸೇನಾ ಅಧಿಕಾರಿಯಾಗಬಹುದು.",
      "ಕೇಂದ್ರ ಸಶಸ್ತ್ರ ಮೀಸಲು ಪಡೆಗಳಲ್ಲಿ (CAPF) ಅಸಿಸ್ಟೆಂಟ್ ಕಮಾಂಡೆಂಟ್ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಹತೆ."
    ]
  },
  {
    id: "karnataka-police-constable",
    name: "Karnataka State Police (Civil / Armed Police Constable Entry)",
    nameKn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ (ಸಿವಿಲ್ / ಸಶಸ್ತ್ರ ಪೊಲೀಸ್ ಕಾನ್‌ಸ್ಟೆಬಲ್)",
    level: "after_12th",
    category: "govt_defence",
    pathGroup: "govt_defence",
    pathGroupKn: "ಸರ್ಕಾರಿ ಮತ್ತು ರಕ್ಷಣಾ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "9 Months Police Training Academy (KPA Mysuru / Training Schools)",
    durationKn: "೯ ತಿಂಗಳು ಪೊಲೀಸ್ ತರಬೇತಿ ಶಾಲೆಗಳಲ್ಲಿ ತರಬೇತಿ",
    eligibility: "Pass in 10+2 / Pre-University Examination in any stream (Arts, Commerce, Science). Age 19 to 25 years (relaxed to 27 for OBC, 28 for SC/ST). Height & endurance standards.",
    eligibilityKn: "ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ. ವಯಸ್ಸು ೧೯ ರಿಂದ ೨೫ ವರ್ಷಗಳು (ಮೀಸಲಾತಿ ವರ್ಗಗಳಿಗೆ ವಯೋಮಿತಿ ಸಡಿಲಿಕೆ) ಮತ್ತು ದೈಹಿಕ ಅರ್ಹತೆ.",
    entranceExam: "KSP State Written Examination + Physical Endurance Test (PET) + Physical Standard Test (PST)",
    entranceExamKn: "ಕೆಎಸ್‌ಪಿ ಲಿಖಿತ ಪರೀಕ್ಷೆ + ದೈಹಿಕ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ (ಓಟ, ಉದ್ದ ಜಿಗಿತ)",
    entranceExams: "KSP State Written Examination + Physical Endurance Test (PET) + Physical Standard Test (PST)",
    entranceExamsKn: "ಕೆಎಸ್‌ಪಿ ಲಿಖಿತ ಪರೀಕ್ಷೆ + ದೈಹಿಕ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ (ಓಟ, ಉದ್ದ ಜಿಗಿತ)",
    demandTag: "popular",
    demandReason: "Thousands of vacancies notified annually across Karnataka with immediate government employment, pension, and housing benefits directly after PU.",
    demandReasonKn: "ಪಿಯುಸಿ ಮುಗಿದ ತಕ್ಷಣ ಸರ್ಕಾರಿ ಉದ್ಯೋಗ, ವೇತನ ಭದ್ರತೆ ಮತ್ತು ಕ್ವಾರ್ಟರ್ಸ್ ವಸತಿ ಸೌಲಭ್ಯ ನೀಡುವ ಪ್ರಮುಖ ಜನಪ್ರಿಯ ಮಾರ್ಗ.",
    overview: "Direct recruitment into Karnataka State Police (Civil, CAR, DAR, KSRP) covering crime prevention, VIP security, law & order, and traffic enforcement.",
    overviewKn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ ಇಲಾಖೆಯಲ್ಲಿ ಕಾನೂನು ಮತ್ತು ಸುವ್ಯವಸ್ಥೆ, ಅಪರಾಧ ತಡೆ, ಸಂಚಾರ ನಿಯಂತ್ರಣ ಮತ್ತು ತನಿಖಾ ದಳಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Indian Penal Code / Bharatiya Nyaya Sanhita, Criminal Procedure, Weapon Handling (Rifle/Pistol), Unarmed Combat, Crowd Control, Cyber Crime Basics, Karnataka Police Act.",
    whatYouStudyKn: "ಕಾನೂನುಗಳು, ಅಪರಾಧ ತನಿಖೆ, ಶಸ್ತ್ರಾಸ್ತ್ರ ಬಳಕೆ, ಲಾಠಿ ಡ್ರಿಲ್, ಕ್ರಾಸ್ ಕಂಟ್ರಿ ಓಟ ಮತ್ತು ಸೈಬರ್ ಕ್ರೈಂ ತನಿಖೆ.",
    coreSubjects: "General Knowledge, Mental Ability, Karnataka History & Geography, Indian Constitution, Current Affairs",
    coreSubjectsKn: "ಸಾಮಾನ್ಯ ಜ್ಞಾನ, ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ, ಕರ್ನಾಟಕ ಇತಿಹಾಸ, ಸಂವಿಧಾನ",
    jobsAfter: [
      "Civil Police Constable (CPC) in City / District Police Stations across Karnataka",
      "Armed Police Constable (APC in CAR/DAR), KSRP Battalion Commando, Traffic Police Officer",
      "Promotion pathway to Head Constable, Assistant Sub-Inspector (ASI), and Sub-Inspector (PSI)"
    ],
    jobsAfterKn: [
      "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪೊಲೀಸ್ ಠಾಣೆಗಳಲ್ಲಿ ಸಿವಿಲ್ ಪೊಲೀಸ್ ಕಾನ್‌ಸ್ಟೆಬಲ್ (CPC)",
      "ಸಿಎಆರ್, ಡಿಎಆರ್ ಮತ್ತು ಕೆಎಸ್‌ಆರ್‌ಪಿ ಕಮಾಂಡೋ, ಟ್ರಾಫಿಕ್ ಪೊಲೀಸ್",
      "ಹೆಡ್ ಕಾನ್‌ಸ್ಟೆಬಲ್, ಎಎಸ್ಐ ಮತ್ತು ಪಿಎಸ್‌ಐ ಹುದ್ದೆಗಳಿಗೆ ಇಲಾಖಾ ಬಡ್ತಿ"
    ],
    startingSalary: "₹23,500 - ₹47,650/mo + Uniform Allowance + Medical Benefits (State Pay Scale)",
    startingSalaryKn: "ತಿಂಗಳಿಗೆ ₹೨೩,೫೦೦ - ೪೭,೬೫೦ + ಯೂನಿಫಾರ್ಮ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ಭತ್ಯೆಗಳು",
    higherStudies: "Eligible for in-service departmental examinations for direct promotion to Police Sub-Inspector (PSI).",
    higherStudiesKn: "ಇಲಾಖಾ ಪರೀಕ್ಷೆಗಳ ಮೂಲಕ ನೇರವಾಗಿ ಪೊಲೀಸ್ ಸಬ್-ಇನ್ಸ್‌ಪೆಕ್ಟರ್ (PSI) ಬಡ್ತಿ ಪಡೆಯುವ ಅವಕಾಶ.",
    interestTags: ["sports-defence", "helping-people", "law"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Karnataka police uniform officers on patrol law and order public security",
    smallFeeNote: createFeeNote("₹250 - ₹400 Application Fee", "₹೨೫೦ - ₹೪೦೦ ಅರ್ಜಿ ಶುಲ್ಕ", "No tuition fees", "ಯಾವುದೇ ಬೋಧನಾ ಶುಲ್ಕವಿಲ್ಲ", "Candidates receive full salary stipend during 9 months of academy training.", "೯ ತಿಂಗಳ ಅಕಾಡೆಮಿ ತರಬೇತಿಯ ಅವಧಿಯಲ್ಲೂ ಪೂರ್ಣ ವೇತನ ದೊರೆಯುತ್ತದೆ.", "Karnataka State Police (KSP)", "https://ksp.karnataka.gov.in/"),
    entrancePortal: {
      name: "Karnataka State Police Recruitment Portal",
      nameKn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ ನೇಮಕಾತಿ ಪೋರ್ಟಲ್",
      url: "https://ksp.karnataka.gov.in/",
      note: "Official portal for all police constable and sub-inspector recruitments in Karnataka.",
      noteKn: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಪೊಲೀಸ್ ನೇಮಕಾತಿಗಳ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th standard from state or central board.", descKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Online Application on KSP Portal", titleKn: "ಕೆಎಸ್‌ಪಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ", desc: "Apply when Civil Police or KSRP notifications are published.", descKn: "ಪೊಲೀಸ್ ನೇಮಕಾತಿ ಅಧಿಸೂಚನೆ ಹೊರಬಿದ್ದಾಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "State Written Examination", titleKn: "ಲಿಖಿತ ಪರೀಕ್ಷೆ", desc: "Clear 100-mark objective test in General Knowledge, Mental Ability, and Constitution.", descKn: "೧೦೦ ಅಂಕಗಳ ವಸ್ತುನಿಷ್ಠ ಲಿಖಿತ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 4, title: "Physical Endurance Test (PET/PST)", titleKn: "ದೈಹಿಕ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ", desc: "Clear 1600m run (men) / 400m run (women), long jump, and height measurement.", descKn: "ಓಟ, ಉದ್ದ ಜಿಗಿತ ಮತ್ತು ಎತ್ತರ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಅರ್ಹತೆ ಪಡೆಯಿರಿ." },
      { step: 5, title: "9 Months Academy Training", titleKn: "೯ ತಿಂಗಳು ಅಕಾಡೆಮಿ ತರಬೇತಿ", desc: "Undergo professional policing and weapons training; posted to police stations with permanent job.", descKn: "ಪೊಲೀಸ್ ಅಕಾಡೆಮಿಯಲ್ಲಿ ತರಬೇತಿ ಮುಗಿಸಿ ಠಾಣೆಗಳಲ್ಲಿ ಕಾಯಂ ಕರ್ತವ್ಯಕ್ಕೆ ಹಾಜರಾಗಿ." }
    ],
    alternativeRoutes: [
      "Can prepare alongside for Karnataka Forest Guard, Excise Guard, or Prison Warder recruitments.",
      "Complete graduation through distance education while working to attempt direct PSI exam."
    ],
    alternativeRoutesKn: [
      "ಅರಣ್ಯ ರಕ್ಷಕ, ಅಬಕಾರಿ ರಕ್ಷಕ ಅಥವಾ ಜೈಲು ವಾರ್ಡರ್ ಪರೀಕ್ಷೆಗಳಿಗೂ ಇದೇ ತಯಾರಿ.",
      "ಉದ್ಯೋಗದಲ್ಲಿದ್ದೇ ದೂರಶಿಕ್ಷಣ ಪದವಿ ಮುಗಿಸಿ ನೇರ ಪಿಎಸ್‌ಐ (PSI) ಪರೀಕ್ಷೆ ಬರೆಯಬಹುದು."
    ]
  },
  {
    id: "ssc-chsl-gov-jobs",
    name: "Staff Selection Commission Combined Higher Secondary (SSC CHSL - Central Govt)",
    nameKn: "ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಹುದ್ದೆಗಳು (ಎಸ್‌ಎಸ್‌ಸಿ ಸಿಹೆಚ್‌ಎಸ್‌ಎಲ್ - SSC CHSL)",
    level: "after_12th",
    category: "govt_defence",
    pathGroup: "govt_defence",
    pathGroupKn: "ಸರ್ಕಾರಿ ಮತ್ತು ರಕ್ಷಣಾ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "Direct Recruitment after 12th",
    durationKn: "೧೨ನೇ ನಂತರ ನೇರ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ನೇಮಕಾತಿ",
    eligibility: "Pass in 10+2 / Pre-University Examination from any recognized board. Age 18 to 27 years (age relaxations apply for OBC/SC/ST).",
    eligibilityKn: "ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ. ವಯಸ್ಸು ೧೮ ರಿಂದ ೨೭ ವರ್ಷಗಳು.",
    entranceExam: "SSC CHSL National Examination (Tier-1 Computer Based Test + Tier-2 Descriptive & Typing Test)",
    entranceExamKn: "ಎಸ್‌ಎಸ್‌ಸಿ ಸಿಹೆಚ್‌ಎಸ್‌ಎಲ್ ಕಂಪ್ಯೂಟರ್ ಆಧಾರಿತ ರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆ",
    entranceExams: "SSC CHSL National Examination (Tier-1 Computer Based Test + Tier-2 Descriptive & Typing Test)",
    entranceExamsKn: "ಎಸ್‌ಎಸ್‌ಸಿ ಸಿಹೆಚ್‌ಎಸ್‌ಎಲ್ ಕಂಪ್ಯೂಟರ್ ಆಧಾರಿತ ರಾಷ್ಟ್ರೀಯ ಪರೀಕ್ಷೆ",
    demandTag: "popular",
    demandReason: "Direct central government permanent clerical, postal, and data entry appointments across Bengaluru and Karnataka central ministries directly after 12th.",
    demandReasonKn: "ಪಿಯುಸಿ ಮುಗಿದ ತಕ್ಷಣ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸಚಿವಾಲಯಗಳು, ಅಂಚೆ ಇಲಾಖೆ ಮತ್ತು ಸಿಎಜಿ ಕಚೇರಿಗಳಲ್ಲಿ ಕಾಯಂ ಉದ್ಯೋಗ.",
    overview: "National recruitment conducted by Staff Selection Commission for Lower Division Clerks (LDC), Postal Assistants (PA), Sorting Assistants, and Data Entry Operators (DEO).",
    overviewKn: "ಕೇಂದ್ರ ಸರ್ಕಾರದ ರಕ್ಷಣೆ, ಹಣಕಾಸು, ಅಂಚೆ ಮತ್ತು ರೈಲ್ವೆ ಸಚಿವಾಲಯಗಳ ಕಚೇರಿಗಳಲ್ಲಿ ಕ್ಲರ್ಕ್ ಮತ್ತು ಡೇಟಾ ಎಂಟ್ರಿ ಆಪರೇಟರ್ ಹುದ್ದೆಗಳ ನೇರ ನೇಮಕಾತಿ.",
    whatYouStudy: "English Language, General Intelligence & Reasoning, Quantitative Aptitude (Basic Arithmetic), General Awareness & Current Affairs, Computer Basics & Typing Speed.",
    whatYouStudyKn: "ಇಂಗ್ಲಿಷ್, ರೀಸನಿಂಗ್, ಗಣಿತದ ಲೆಕ್ಕಾಚಾರಗಳು, ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಟೈಪಿಂಗ್ ಕೌಶಲ್ಯ.",
    coreSubjects: "Quantitative Aptitude, General Intelligence, English Language, General Awareness, Computer Knowledge",
    coreSubjectsKn: "ಗಣಿತ, ರೀಸನಿಂಗ್, ಇಂಗ್ಲಿಷ್, ಸಾಮಾನ್ಯ ಜ್ಞಾನ, ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ",
    jobsAfter: [
      "Lower Division Clerk (LDC) / Junior Secretariat Assistant (JSA) in Central Ministries (Defence, External Affairs, Finance)",
      "Data Entry Operator (DEO) in Comptroller & Auditor General (CAG), Central Excise & Income Tax",
      "Postal Assistant / Sorting Assistant in India Post Karnataka Circle"
    ],
    jobsAfterKn: [
      "ಕೇಂದ್ರ ಸಚಿವಾಲಯಗಳಲ್ಲಿ ಲೋವರ್ ಡಿವಿಷನ್ ಕ್ಲರ್ಕ್ (LDC) / ಸೆಕ್ರೆಟರಿಯೇಟ್ ಅಸಿಸ್ಟೆಂಟ್",
      "ಸಿಎಜಿ (CAG), ಆದಾಯ ತೆರಿಗೆ ಮತ್ತು ಅಬಕಾರಿ ಕಚೇರಿಗಳಲ್ಲಿ ಡೇಟಾ ಎಂಟ್ರಿ ಆಪರೇಟರ್ (DEO)",
      "ಕರ್ನಾಟಕ ಅಂಚೆ ಇಲಾಖೆಯಲ್ಲಿ ಪೋಸ್ಟಲ್ ಅಸಿಸ್ಟೆಂಟ್"
    ],
    startingSalary: "₹25,500 - ₹45,000/mo (Central Pay Commission Level-2 to Level-4) + DA + HRA",
    startingSalaryKn: "ತಿಂಗಳಿಗೆ ₹೨೫,೫೦೦ - ೪೫,೦೦೦ + ಡಿಎ ಮತ್ತು ಭತ್ಯೆಗಳು (ಕೇಂದ್ರ ಸರ್ಕಾರಿ ವೇತನ)",
    higherStudies: "Eligible for internal promotional exams to Section Officer, Inspector of Central Excise, or Income Tax Inspector.",
    higherStudiesKn: "ಇಲಾಖಾ ಪರೀಕ್ಷೆಗಳ ಮೂಲಕ ಸೆಕ್ಷನ್ ಆಫೀಸರ್ ಮತ್ತು ಇನ್‌ಸ್ಪೆಕ್ಟರ್ ಹುದ್ದೆಗಳಿಗೆ ಬಡ್ತಿ.",
    interestTags: ["business", "maths", "computers"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Central government office administrative executive computer data clerk",
    smallFeeNote: createFeeNote("₹100 (Application Fee) / 100% Free for Women & SC/ST", "₹೧೦೦ ಅರ್ಜಿ ಶುಲ್ಕ / ಮಹಿಳೆಯರು ಮತ್ತು ಮೀಸಲಾತಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ", "Staff Selection Commission", "ಕೇಂದ್ರ ಸರ್ಕಾರಿ ನೇಮಕಾತಿ", "Examination centers available in Bengaluru, Mysuru, Hubballi, Belagavi, Mangaluru, Kalaburagi, and Shivamogga.", "ಬೆಂಗಳೂರು, ಮೈಸೂರು, ಹುಬ್ಬಳ್ಳಿ, ಮಂಗಳೂರು, ಕಲಬುರಗಿಯಲ್ಲಿ ಪರೀಕ್ಷಾ ಕೇಂದ್ರಗಳು ಲಭ್ಯ.", "Staff Selection Commission (SSC)", "https://ssc.gov.in/"),
    entrancePortal: {
      name: "Staff Selection Commission (SSC Portal)",
      nameKn: "ಸಿಬ್ಬಂದಿ ನೇಮಕಾತಿ ಆಯೋಗ (ಎಸ್‌ಎಸ್‌ಸಿ ಪೋರ್ಟಲ್)",
      url: "https://ssc.gov.in/",
      note: "Official recruitment portal for all central government examinations.",
      noteKn: "ಕೇಂದ್ರ ಸರ್ಕಾರದ ನೇಮಕಾತಿಗಳ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th standard with minimum 18 years age.", descKn: "೧೮ ವರ್ಷ ತುಂಬಿರಬೇಕು ಮತ್ತು ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು." },
      { step: 2, title: "Register on SSC One-Time Portal", titleKn: "ಎಸ್‌ಎಸ್‌ಸಿ ನೋಂದಣಿ", desc: "Create profile on ssc.gov.in and apply for CHSL when notification releases.", descKn: "ಎಸ್‌ಎಸ್‌ಸಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಿಹೆಚ್‌ಎಸ್‌ಎಲ್ ಪರೀಕ್ಷೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "Tier-1 Computer Examination", titleKn: "ಟೈಯರ್-೧ ಆನ್‌ಲೈನ್ ಪರೀಕ್ಷೆ", desc: "Attempt 100 questions testing English, Reasoning, Maths, and GK.", descKn: "ಇಂಗ್ಲಿಷ್, ಗಣಿತ ಮತ್ತು ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಪರೀಕ್ಷೆ ಬರೆಯಿರಿ." },
      { step: 4, title: "Tier-2 Exam & Typing Test", titleKn: "ಟೈಯರ್-೨ & ಟೈಪಿಂಗ್ ಪರೀಕ್ಷೆ", desc: "Subjective computer knowledge test and 35 WPM English typing test.", descKn: "ಕಂಪ್ಯೂಟರ್ ಪರೀಕ್ಷೆ ಮತ್ತು ಟೈಪಿಂಗ್ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 5, title: "Central Government Appointment", titleKn: "ಕೇಂದ್ರ ಸರ್ಕಾರಿ ನೇಮಕಾತಿ", desc: "Receive appointment order in Central Secretariat, Defence, or Postal Departments.", descKn: "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕಚೇರಿಗಳಲ್ಲಿ ಕಾಯಂ ಅಧಿಕಾರಿಯಾಗಿ ಸೇವೆಗೆ ಸೇರಿ." }
    ],
    alternativeRoutes: [
      "Can prepare alongside for SSC Multi-Tasking Staff (MTS) and Railway RRB NTPC clerk exams.",
      "Complete graduation while in service to appear for SSC CGL (Income Tax / Customs Inspector)."
    ],
    alternativeRoutesKn: [
      "ರೈಲ್ವೆ ಕ್ಲರ್ಕ್ ಮತ್ತು ಎಸ್‌ಎಸ್‌ಸಿ ಎಂಟಿಎಸ್ ಪರೀಕ್ಷೆಗಳಿಗೂ ಇದೇ ತಯಾರಿ.",
      "ಉದ್ಯೋಗದಲ್ಲಿದ್ದುಕೊಂಡೇ ಪದವಿ ಮುಗಿಸಿ ಎಸ್‌ಎಸ್‌ಸಿ ಸಿಜಿಎಲ್ (ಇನ್‌ಕಮ್ ಟ್ಯಾಕ್ಸ್ ಇನ್‌ಸ್ಪೆಕ್ಟರ್) ಪರೀಕ್ಷೆ ಬರೆಯಬಹುದು."
    ]
  },
  {
    id: "event-management-pr",
    name: "Event Management, Advertising & Public Relations",
    nameKn: "ಇವೆಂಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ & ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ (Event & PR)",
    level: "after_12th",
    category: "entrepreneurship",
    pathGroup: "entrepreneurship",
    pathGroupKn: "ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಇತರ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 to 3 Years (Diploma / BBA in Event Management)",
    durationKn: "೧ ರಿಂದ ೩ ವರ್ಷಗಳು",
    eligibility: "Pass in 10+2 / Pre-University Examination in any stream.",
    eligibilityKn: "ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission / College Interview",
    entranceExamKn: "ಕಾಲೇಜು ಮೆರಿಟ್ ಪ್ರವೇಶ / ಸಂದರ್ಶನ",
    entranceExams: "Direct Merit Admission / College Interview",
    entranceExamsKn: "ಕಾಲೇಜು ಮೆರಿಟ್ ಪ್ರವೇಶ / ಸಂದರ್ಶನ",
    demandTag: "emerging",
    demandReason: "Bengaluru is India's tech conference capital (Bengaluru Tech Summit, music concerts, wedding planning, and corporate product launches).",
    demandReasonKn: "ಬೆಂಗಳೂರು ಟೆಕ್ ಸಮಿಟ್, ಬೃಹತ್ ಮದುವೆ ಸಮಾರಂಭಗಳು, ಲೈವ್ ಕನ್ಸರ್ಟ್‌ಗಳು ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಇವೆಂಟ್‌ಗಳಿಗೆ ನಿರಂತರ ಇವೆಂಟ್ ಮ್ಯಾನೇಜರ್‌ಗಳು ಅಗತ್ಯ.",
    overview: "Live event production, wedding planning, concert staging, brand experiential marketing, sponsorship acquisition, celebrity management, and PR crises.",
    overviewKn: "ಲೈವ್ ಇವೆಂಟ್ಸ್, ಮದುವೆ ಯೋಜನೆ (Wedding Planning), ಸಂಗೀತ ಕನ್ಸರ್ಟ್‌ಗಳು, ಬ್ರ್ಯಾಂಡ್ ಪ್ರಚಾರ ಮತ್ತು ಸೆಲೆಬ್ರಿಟಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ.",
    whatYouStudy: "Event Planning & Logistics, Stage Production & Lighting, Celebrity & Artist Management, Sponsorship Marketing, Event Budgeting, Wedding Planning, Public Relations.",
    whatYouStudyKn: "ಇವೆಂಟ್ ಪ್ಲಾನಿಂಗ್, ಲೈಟಿಂಗ್ ಮತ್ತು ಸೌಂಡ್ ಸ್ಟೇಜ್ ಪ್ರೊಡಕ್ಷನ್, ಸ್ಪಾನ್ಸರ್‌ಶಿಪ್ ಮಾರ್ಕೆಟಿಂಗ್ ಮತ್ತು ವೆಡ್ಡಿಂಗ್ ಪ್ಲಾನಿಂಗ್.",
    coreSubjects: "Event Production, Logistics & Venue Planning, Sponsorship Marketing, Wedding Planning, PR Communications",
    coreSubjectsKn: "ಇವೆಂಟ್ ಪ್ರೊಡಕ್ಷನ್, ಲಾಜಿಸ್ಟಿಕ್ಸ್, ವೆಡ್ಡಿಂಗ್ ಪ್ಲಾನಿಂಗ್, ಪಬ್ಲಿಕ್ ರಿಲೇಶನ್ಸ್",
    jobsAfter: [
      "Event Manager / Production Lead in Wizcraft, Percept, DNA Networks, Fountainhead",
      "Wedding Planner, Luxury Destination Wedding Director, Corporate Event Specialist",
      "Celebrity Manager, Media Publicist, Concert Stage Director"
    ],
    jobsAfterKn: [
      "ಡಿಎನ್‌ಎ ನೆಟ್‌ವರ್ಕ್ಸ್, ಪರ್ಸೆಪ್ಟ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಇವೆಂಟ್ ಮ್ಯಾನೇಜರ್",
      "ಡೆಸ್ಟಿನೇಶನ್ ವೆಡ್ಡಿಂಗ್ ಪ್ಲಾನರ್, ಕಾರ್ಪೊರೇಟ್ ಕಾನ್ಫರೆನ್ಸ್ ಡೈರೆಕ್ಟರ್",
      "ಸೆಲೆಬ್ರಿಟಿ ಮ್ಯಾನೇಜರ್, ಕನ್ಸರ್ಟ್ ಪ್ರೊಡಕ್ಷನ್ ಹೆಡ್"
    ],
    startingSalary: "₹3.2 - 6.5 LPA / High profit margins in wedding planning",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೩.೨ - ೬.೫ ಲಕ್ಷ / ಮದುವೆ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳಲ್ಲಿ ಭಾರಿ ಆದಾಯ",
    higherStudies: "MBA in Event Management & Experiential Marketing or Master in Advertising.",
    higherStudiesKn: "ಇವೆಂಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಎಂಬಿಎ ಅಥವಾ ಜಾಹೀರಾತು ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.",
    interestTags: ["business", "drawing-design", "helping-people"],
    image: "assets/images/hotel-culinary.jpg",
    imageCredit: "Photo by Fabrizio Manno on Unsplash",
    imageAlt: "Luxury wedding event management banquet stage lighting and decor production",
    smallFeeNote: createFeeNote("₹35,000 - ₹85,000/yr", "₹೩೫,೦೦೦ - ₹೮೫,೦೦೦/ವರ್ಷ", "Private Autonomous Academies", "ಖಾಸಗಿ ಸ್ವಾಯತ್ತ ಸಂಸ್ಥೆಗಳು", "Hands-on live production experience.", "ನೈಜ ಇವೆಂಟ್‌ಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ ಒಳಗೊಂಡಿದೆ."),
    entrancePortal: {
      name: "Event and Entertainment Management Association (EEMA)",
      nameKn: "ಇಇಎಂಎ (EEMA) ಸಂಸ್ಥೆ",
      url: "https://eemaindia.com/",
      note: "National apex body for event management industry.",
      noteKn: "ಇವೆಂಟ್ ಉದ್ಯಮದ ರಾಷ್ಟ್ರೀಯ ಸಂಸ್ಥೆ."
    },
    roadmap: [
      { step: 1, title: "PU Pass in Any Stream", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with energetic communication skills.", descKn: "ಉತ್ತಮ ಸಂವಹನ ಕೌಶಲ್ಯದೊಂದಿಗೆ ಪಿಯುಸಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Enroll in Event Program", titleKn: "ಇವೆಂಟ್ ಕೋರ್ಸ್ ಪ್ರವೇಶ", desc: "Join diploma or BBA program in event management.", descKn: "ಇವೆಂಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾಗೆ ಸೇರಿ." },
      { step: 3, title: "Live Event Crew Experience", titleKn: "ಲೈವ್ ಇವೆಂಟ್‌ಗಳಲ್ಲಿ ಅನುಭವ", desc: "Work behind the scenes at music festivals, tech expos, and high-profile weddings.", descKn: "ಟೆಕ್ ಸಮಿಟ್‌ಗಳು ಮತ್ತು ಲೈವ್ ಶೋಗಳಲ್ಲಿ ವೇದಿಕೆ ನಿರ್ವಹಣಾ ಅನುಭವ." },
      { step: 4, title: "Client Pitching & Production", titleKn: "ಬಜೆಟಿಂಗ್ & ಪ್ರೊಡಕ್ಷನ್", desc: "Master vendor negotiations, 3D stage layouts, and sponsorship proposals.", descKn: "ವೆಂಡರ್ಸ್ ಮಾತುಕತೆ ಮತ್ತು ಬಜೆಟ್ ನಿರ್ವಹಣೆ ಕಲಿಯಿರಿ." },
      { step: 5, title: "Event Entrepreneur / Director", titleKn: "ಇವೆಂಟ್ ಡೈರೆಕ್ಟರ್ / ಉದ್ಯಮಿ", desc: "Lead major international event productions or launch own destination event agency.", descKn: "ಸ್ವಂತ ವೆಡ್ಡಿಂಗ್ ಪ್ಲಾನಿಂಗ್ ಅಥವಾ ಇವೆಂಟ್ ಏಜೆನ್ಸಿ ಸ್ಥಾಪಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can transition to Corporate Public Relations, Sports Management, or Brand Advertising."
    ],
    alternativeRoutesKn: [
      "ಕಾರ್ಪೊರೇಟ್ ಸಾರ್ವಜನಿಕ ಸಂಪರ್ಕ ಅಥವಾ ಕ್ರೀಡಾ ನಿರ್ವಹಣೆಗೆ (Sports Management) ಮುಂದುವರಿಕೆ."
    ]
  },
  {
    id: "commercial-pilot-operations",
    name: "Aviation Operations & Commercial Pilot Training (DGCA CPL / Cabin Crew)",
    nameKn: "ವಾಯುಯಾನ ಕಾರ್ಯಾಚರಣೆ & ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ (DGCA CPL / ಕ್ಯಾಬಿನ್ ಕ್ರೂ)",
    level: "after_12th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science", "commerce", "arts"],
    requiredSubjects: ["Any 12th Pass (Cabin Crew/Airport) / Physics & Maths (for Pilot)"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "1 Year (Cabin Crew / Airport Ops) to 2 Years (DGCA CPL Flying)",
    durationKn: "೧ ವರ್ಷ (ಕ್ಯಾಬಿನ್ ಕ್ರೂ) / ೨ ವರ್ಷ (ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ ಹಾರಾಟ)",
    eligibility: "For Cabin Crew & Airport Operations: 10+2 in ANY stream (Arts, Commerce, Science). For Commercial Pilot License (CPL): 10+2 with Physics and Mathematics (or NIOS bridge exam) and DGCA Class 1 Medical.",
    eligibilityKn: "ಕ್ಯಾಬಿನ್ ಕ್ರೂಗೆ ಪಿಯುಸಿ ಯಾವುದೇ ವಿಭಾಗ ಸಾಕು. ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ (CPL) ತರಬೇತಿಗೆ ಗಣಿತ ಮತ್ತು ಭೌತಶಾಸ್ತ್ರ ಕಡ್ಡಾಯ.",
    entranceExam: "Direct Enrollment in DGCA Flying Schools (Jakkur Flying Club / IGRUA) or Airline Assessment",
    entranceExamKn: "ಡಿಜಿಸಿಎ ಫ್ಲೈಯಿಂಗ್ ಸ್ಕೂಲ್ ಪ್ರವೇಶ / ಏರ್‌ಲೈನ್ ಇಂಟರ್ವ್ಯೂ",
    entranceExams: "Direct Enrollment in DGCA Flying Schools (Jakkur Flying Club / IGRUA) or Airline Assessment",
    entranceExamsKn: "ಡಿಜಿಸಿಎ ಫ್ಲೈಯಿಂಗ್ ಸ್ಕೂಲ್ ಪ್ರವೇಶ / ಏರ್‌ಲೈನ್ ಇಂಟರ್ವ್ಯೂ",
    demandTag: "high-demand",
    demandReason: "Air India and IndiGo have ordered over 1,000 new aircraft, creating the biggest pilot and cabin crew hiring boom in Indian aviation history.",
    demandReasonKn: "ಏರ್ ಇಂಡಿಯಾ ಮತ್ತು ಇಂಡಿಗೋ ೧,೦೦೦ಕ್ಕೂ ಹೆಚ್ಚು ಹೊಸ ವಿಮಾನಗಳಿಗೆ ಆರ್ಡರ್ ನೀಡಿದ್ದು, ಪೈಲಟ್‌ಗಳು ಮತ್ತು ಕ್ಯಾಬಿನ್ ಕ್ರೂಗೆ ಐತಿಹಾಸಿಕ ನೇಮಕಾತಿ ನಡೆಯುತ್ತಿದೆ.",
    overview: "Commercial Pilot License (CPL) flight training, airline cabin crew operations, airport passenger handling, air traffic management, and airline ground dispatch.",
    overviewKn: "ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ ತರಬೇತಿ, ವಿಮಾನ ಕ್ಯಾಬಿನ್ ಕ್ರೂ (ಏರ್ ಹೋಸ್ಟೆಸ್/ಫ್ಲೈಟ್ ಸ್ಟೀವರ್ಡ್), ಏರ್‌ಪೋರ್ಟ್ ಗ್ರೌಂಡ್ ಹ್ಯಾಂಡ್ಲಿಂಗ್ ಮತ್ತು ವಾಯುಯಾನ ನಿರ್ವಹಣೆ.",
    whatYouStudy: "Air Regulations, Air Navigation, Aviation Meteorology, Aircraft Technical Specific, Flying 200 Hours (Solo/Instrument), In-Flight Safety & First Aid, Hospitality & Grooming.",
    whatYouStudyKn: "ವಿಮಾನ ಹಾರಾಟ ನಿಯಮಗಳು, ಏರ್ ನ್ಯಾವಿಗೇಷನ್, ಹವಾಮಾನಶಾಸ್ತ್ರ, ೨೦೦ ಗಂಟೆಗಳ ನೈಜ ವಿಮಾನ ಹಾರಾಟ ತರಬೇತಿ ಮತ್ತು ತುರ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು.",
    coreSubjects: "Air Regulations, Air Navigation, Meteorology, In-Flight Safety, Customer Service",
    coreSubjectsKn: "ವಾಯುಯಾನ ನಿಯಮಗಳು, ನ್ಯಾವಿಗೇಷನ್, ಏರ್‌ಕ್ರಾಫ್ಟ್ ಸಿಸ್ಟಮ್ಸ್, ಕ್ಯಾಬಿನ್ ಸುರಕ್ಷತೆ",
    jobsAfter: [
      "Commercial Airline Pilot (First Officer) in IndiGo, Air India, Akasa Air, SpiceJet",
      "Cabin Crew / Flight Attendant in International Airlines (Emirates, Qatar Airways, Singapore Airlines)",
      "Airport Ground Operations Executive in Kempegowda International Airport (BIAL), Air India SATS"
    ],
    jobsAfterKn: [
      "ಇಂಡಿಗೋ, ಏರ್ ಇಂಡಿಯಾ ವಿಮಾನಗಳಲ್ಲಿ ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ (ಫಸ್ಟ್ ಆಫೀಸರ್)",
      "ಎಮಿರೇಟ್ಸ್, ಕತಾರ್ ಏರ್‌ವೇಸ್, ಏರ್ ಇಂಡಿಯಾದಲ್ಲಿ ಕ್ಯಾಬಿನ್ ಕ್ರೂ / ಫ್ಲೈಟ್ ಅಟೆಂಡೆಂಟ್",
      "ಬೆಂಗಳೂರು ಕೆಂಪೇಗೌಡ ಅಂತಾರಾಷ್ಟ್ರೀಯ ವಿಮಾನ ನಿಲ್ದಾಣದಲ್ಲಿ ಗ್ರೌಂಡ್ ಆಪರೇಷನ್ಸ್ ಮ್ಯಾನೇಜರ್"
    ],
    startingSalary: "₹4.5 - 9.0 LPA (Cabin Crew) / ₹18.0 - 36.0 LPA (Commercial Pilot First Officer)",
    startingSalaryKn: "ಕ್ಯಾಬಿನ್ ಕ್ರೂ: ವಾರ್ಷಿಕ ₹೪.೫ - ೯.೦ ಲಕ್ಷ / ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್: ವಾರ್ಷಿಕ ₹೧೮.೦ - ೩೬.೦ ಲಕ್ಷ",
    higherStudies: "Type Rating on Airbus A320 / Boeing 737, Captain Command Upgrade, or Airline Dispatch License.",
    higherStudiesKn: "ಏರ್‌ಬಸ್ A320 ಅಥವಾ ಬೋಯಿಂಗ್ 737 ಟೈಪ್ ರೇಟಿಂಗ್ ತರಬೇತಿ.",
    interestTags: ["machines", "helping-people", "sports-defence"],
    image: "assets/images/hero-students.jpg",
    imageCredit: "Photo by Alexis Brown on Unsplash",
    imageAlt: "Commercial airliner cockpit pilot flying controls and aviation instruments",
    smallFeeNote: createFeeNote("₹45,000 - ₹95,000 (Cabin Crew / Airport Ops)", "₹೪೫,೦೦೦ - ₹೯೫,೦೦೦ (ಕ್ಯಾಬಿನ್ ಕ್ರೂ)", "₹35 - ₹50 Lakhs (Commercial Pilot Flying Training)", "₹೩೫ - ೫೦ ಲಕ್ಷ (ಕಮರ್ಷಿಯಲ್ ಪೈಲಟ್ ಹಾರಾಟ)", "Government flying club available at Jakkur Aerodrome, Bengaluru.", "ಜಕ್ಕೂರು ವಿಮಾನ ನಿಲ್ದಾಣ, ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸರ್ಕಾರಿ ಫ್ಲೈಯಿಂಗ್ ತರಬೇತಿ ಶಾಲೆ ಲಭ್ಯ.", "Directorate General of Civil Aviation (DGCA)", "https://www.dgca.gov.in/"),
    entrancePortal: {
      name: "Directorate General of Civil Aviation (DGCA) & IGRUA",
      nameKn: "ನಾಗರಿಕ ವಿಮಾನಯಾನ ಮಹಾನಿರ್ದೇಶನಾಲಯ (DGCA)",
      url: "https://www.dgca.gov.in/",
      note: "Official national regulatory portal for pilot licensing and aviation examinations.",
      noteKn: "ಪೈಲಟ್ ಲೈಸೆನ್ಸ್ ಮತ್ತು ವಾಯುಯಾನ ಪರೀಕ್ಷೆಗಳ ಅಧಿಕೃತ ಕೇಂದ್ರ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Pass (Appropriate Stream)", titleKn: "ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ", desc: "Cabin crew open to all streams; Pilot requires Physics & Maths (or open school bridge).", descKn: "ಕ್ಯಾಬಿನ್ ಕ್ರೂಗೆ ಎಲ್ಲಾ ವಿಭಾಗಗಳು ಮುಕ್ತ; ಪೈಲಟ್‌ಗೆ ಗಣಿತ-ಭೌತಶಾಸ್ತ್ರ ಕಡ್ಡಾಯ." },
      { step: 2, title: "Medical Assessment", titleKn: "ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ", desc: "Clear DGCA Class 2 & Class 1 medicals for pilot or airline fitness standards.", descKn: "ಡಿಜಿಸಿಎ ಅಧಿಕೃತ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಪಾಸು ಮಾಡಿ." },
      { step: 3, title: "Ground School & Written Exams", titleKn: "ಗ್ರೌಂಡ್ ಸ್ಕೂಲ್ ಪರೀಕ್ಷೆಗಳು", desc: "Clear DGCA written papers in Air Navigation, Meteorology, Regulations and Technical.", descKn: "ಡಿಜಿಸಿಎ ಲಿಖಿತ ಪರೀಕ್ಷೆಗಳನ್ನು ಪಾಸು ಮಾಡಿ." },
      { step: 4, title: "200 Hours Flying Training", titleKn: "೨೦೦ ಗಂಟೆಗಳ ಹಾರಾಟ ತರಬೇತಿ", desc: "Complete dual, solo, cross-country, and night flying hours at DGCA flying school.", descKn: "ಫ್ಲೈಯಿಂಗ್ ಸ್ಕೂಲ್‌ನಲ್ಲಿ ೨೦೦ ಗಂಟೆಗಳ ವಿಮಾನ ಹಾರಾಟ ಪೂರ್ಣಗೊಳಿಸಿ." },
      { step: 5, title: "Airline Induction / First Officer", titleKn: "ಏರ್‌ಲೈನ್ ಪೈಲಟ್ / ಕ್ಯಾಬಿನ್ ಕ್ರೂ", desc: "Join commercial passenger airlines as First Officer Pilot or Cabin Crew Flight Attendant.", descKn: "ವಾಣಿಜ್ಯ ವಿಮಾನಯಾನ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಫಸ್ಟ್ ಆಫೀಸರ್ ಪೈಲಟ್ ಅಥವಾ ಕ್ಯಾಬಿನ್ ಕ್ರೂ ಆಗಿ ಸೇವೆ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Arts & Commerce students wanting pilot license can take NIOS On-Demand exam for Physics & Maths.",
      "Can transition to Airport Operations, Air Traffic Controller (ATC), or Flight Dispatcher."
    ],
    alternativeRoutesKn: [
      "ಕಲೆ/ವಾಣಿಜ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳು ಎನ್‌ಐಒಎಸ್ (NIOS) ಮೂಲಕ ಗಣಿತ-ಭೌತಶಾಸ್ತ್ರ ಪರೀಕ್ಷೆ ಬರೆದು ಪೈಲಟ್ ಆಗಬಹುದು.",
      "ಏರ್‌ಪೋರ್ಟ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಅಥವಾ ಏರ್ ಟ್ರಾಫಿಕ್ ಕಂಟ್ರೋಲರ್ (ATC) ಹುದ್ದೆಗಳಿಗೆ ಮುಂದುವರಿಕೆ."
    ]
  },
  {
    id: "polytechnic-lateral-12th",
    name: "Lateral Entry to 2nd Year Polytechnic Diploma (After 12th Science/Vocational)",
    nameKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ (೧೨ನೇ ವಿಜ್ಞಾನ ನಂತರ)",
    level: "after_12th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science"],
    requiredSubjects: ["Science", "Mathematics"],
    requiresMaths: true,
    requiresBiology: false,
    duration: "2 Years (Directly enters 3rd Semester, completing diploma in 2 years)",
    durationKn: "೨ ವರ್ಷಗಳು (೩ನೇ ಸೆಮಿಸ್ಟರ್‌ಗೆ ನೇರ ಪ್ರವೇಶ)",
    eligibility: "Pass in 10+2 / PU Science with Physics and Mathematics OR 10+2 Vocational technical stream.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ಗಣಿತ ಅಥವಾ ವೃತ್ತಿಪರ (Vocational) ಪಿಯುಸಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via DTE Karnataka Lateral Entry Quota",
    entranceExamKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via DTE Karnataka Lateral Entry Quota",
    entranceExamsKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "none",
    demandReason: "Enables PU Science students to earn a technical polytechnic engineering diploma in just 2 years instead of 3, qualifying for DCET lateral entry to B.E.",
    demandReasonKn: "ಪಿಯುಸಿ ವಿಜ್ಞಾನ ಮುಗಿಸಿದ ವಿದ್ಯಾರ್ಥಿಗಳು ಕೇವಲ ೨ ವರ್ಷಗಳಲ್ಲಿ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿ ಬಿಇ ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ಪ್ರವೇಶ ಪಡೆಯುವ ಅವಕಾಶ.",
    overview: "Direct 3rd semester entry into any Polytechnic branch (Civil, Mechanical, Computer Science, EEE, Automobile) under DTE Karnataka.",
    overviewKn: "ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆಯಡಿ ಯಾವುದೇ ಪಾಲಿಟೆಕ್ನಿಕ್ ಇಂಜಿನಿಯರಿಂಗ್ ಶಾಖೆಯ ೨ನೇ ವರ್ಷಕ್ಕೆ (೩ನೇ ಸೆಮಿಸ್ಟರ್) ನೇರ ಪ್ರವೇಶ.",
    whatYouStudy: "Core engineering discipline subjects of 3rd, 4th, 5th and 6th semesters with hands-on lab practicals.",
    whatYouStudyKn: "ಆಯ್ದ ಇಂಜಿನಿಯರಿಂಗ್ ಶಾಖೆಯ ೩ನೇಯಿಂದ ೬ನೇ ಸೆಮಿಸ್ಟರ್‌ನ ತಾಂತ್ರಿಕ ವಿಷಯಗಳು ಮತ್ತು ಲ್ಯಾಬ್ ತರಬೇತಿ.",
    coreSubjects: "Branch Specific Core Engineering, CAD / Design, Industrial Project Work",
    coreSubjectsKn: "ಇಂಜಿನಿಯರಿಂಗ್ ಪ್ರಮುಖ ವಿಷಯಗಳು, ಸಿಎಡಿ ವಿನ್ಯಾಸ, ಪ್ರಾಜೆಕ್ಟ್ ಕೆಲಸ",
    jobsAfter: [
      "Junior Engineer in Government Departments (PWD, KPTCL, Irrigation)",
      "Technical Supervisor in private manufacturing and infrastructure firms"
    ],
    jobsAfterKn: [
      "ಪಿಡಬ್ಲ್ಯೂಡಿ, ಬೆಸ್ಕಾಂ ಮತ್ತು ನೀರಾವರಿಯಲ್ಲಿ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್ (JE)",
      "ಕೈಗಾರಿಕಾ ತಾಂತ್ರಿಕ ಮೇಲ್ವಿಚಾರಕ"
    ],
    startingSalary: "₹2.8 - 4.5 LPA / ₹5.0 - 9.0 LPA (after BE lateral)",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೮ - ೪.೫ ಲಕ್ಷ / ಬಿಇ ನಂತರ ₹೫.೦ - ೯.೦ ಲಕ್ಷ",
    higherStudies: "Direct lateral entry to 2nd year B.E. / B.Tech through DCET Karnataka (KEA).",
    higherStudiesKn: "ಡಿಸಿಇಟಿ ಪರೀಕ್ಷೆ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಇ. ಇಂಜಿನಿಯರಿಂಗ್‌ಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["machines", "maths"],
    image: "assets/images/polytechnic-workshop.jpg",
    imageCredit: "Photo by Science in HD on Unsplash",
    imageAlt: "Polytechnic engineering laboratory training workshop lathe machinery",
    smallFeeNote: createFeeNote("₹4,500 - ₹6,500/yr (Govt Polytechnics)", "₹೪,೫೦೦ - ₹೬,೫೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹25,000 - ₹45,000/yr (Private)", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Standard DTE polytechnic guidelines.", "ಡಿಟಿಇ ಕಾಲೇಜು ನಿಯಮಿತ ಶುಲ್ಕ.", "Department of Technical Education (DTE Karnataka)", "https://dte.karnataka.gov.in/"),
    entrancePortal: {
      name: "DTE Karnataka Portal",
      nameKn: "ಡಿಟಿಇ ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್",
      url: "https://dte.karnataka.gov.in/",
      note: "Centralized lateral entry admissions.",
      noteKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Science with Maths Pass", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with Mathematics and Physics.", descKn: "ಗಣಿತ-ಭೌತಶಾಸ್ತ್ರದೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "Apply for Lateral Entry DTE", titleKn: "ಡಿಟಿಇ ಲ್ಯಾಟರಲ್ ಅರ್ಜಿ", desc: "Apply on DTE portal directly for 3rd semester diploma seats.", descKn: "ಡಿಟಿಇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ೩ನೇ ಸೆಮಿಸ್ಟರ್‌ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "2 Years Polytechnic Training", titleKn: "೨ ವರ್ಷಗಳ ಡಿಪ್ಲೊಮಾ", desc: "Complete 3rd, 4th, 5th, and 6th semesters in chosen engineering discipline.", descKn: "ಆಯ್ದ ಇಂಜಿನಿಯರಿಂಗ್ ಶಾಖೆಯ ೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ ಮುಗಿಸಿ." },
      { step: 4, title: "Write DCET Karnataka", titleKn: "ಡಿಸಿಇಟಿ ಪರೀಕ್ಷೆ", desc: "Appear for DCET to enter 2nd year of premier engineering colleges.", descKn: "ಡಿಸಿಇಟಿ ಬರೆದು ಬಿಇ ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 5, title: "Graduate as B.E. Engineer", titleKn: "ಬಿಇ ಇಂಜಿನಿಯರ್ ಪದವಿ", desc: "Earn full B.E. degree with solid practical polytechnic foundation.", descKn: "ಪ್ರಾಯೋಗಿಕ ಕೌಶಲ್ಯಗಳೊಂದಿಗೆ ಪೂರ್ಣ ಇಂಜಿನಿಯರ್ ಆಗಿ ಹೊರಹೊಮ್ಮಿ." }
    ],
    alternativeRoutes: [
      "Can join Indian Railways as Junior Engineer (RRB JE) directly with diploma.",
      "Eligible for technical entry in armed forces."
    ],
    alternativeRoutesKn: [
      "ರೈಲ್ವೆ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್ (RRB JE) ಪರೀಕ್ಷೆಗೆ ನೇರ ಅರ್ಹತೆ.",
      "ರಕ್ಷಣಾ ಪಡೆಗಳಲ್ಲಿ ತಾಂತ್ರಿಕ ಹುದ್ದೆಗಳಿಗೆ ಪ್ರವೇಶ."
    ]
  },
  {
    id: "d-pharm-after-12th",
    name: "Diploma in Pharmacy (2-Year D.Pharm after 12th Science)",
    nameKn: "ಡಿಪ್ಲೊಮಾ ಇನ್ ಫಾರ್ಮಸಿ (೧೨ನೇ ನಂತರ ೨ ವರ್ಷಗಳ ಡಿ.ಫಾರ್ಮ್)",
    level: "after_12th",
    category: "skill",
    pathGroup: "diploma_technical",
    pathGroupKn: "ಡಿಪ್ಲೊಮಾ ಮತ್ತು ತಾಂತ್ರಿಕ",
    allowedStreams: ["science"],
    requiredSubjects: ["Physics", "Chemistry", "Biology_or_Maths"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years + 500 Hours Hospital Practical Training",
    durationKn: "೨ ವರ್ಷಗಳು + ೫೦೦ ಗಂಟೆಗಳ ಆಸ್ಪತ್ರೆ ತರಬೇತಿ",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry and Biology OR Mathematics.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಪಿಸಿಬಿ ಅಥವಾ ಪಿಸಿಎಂ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via Board of Examining Authority (BEA Karnataka)",
    entranceExamKn: "ಡಿಟಿಇ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (BEA) ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via Board of Examining Authority (BEA Karnataka)",
    entranceExamsKn: "ಡಿಟಿಇ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (BEA) ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "The fastest 2-year route for PU Science students to earn a Registered Pharmacist license and open an independent retail medical store.",
    demandReasonKn: "ಪಿಯು ವಿಜ್ಞಾನ ಮುಗಿದ ಕೇವಲ ೨ ವರ್ಷಗಳಲ್ಲಿ ಮೆಡಿಕಲ್ ಶಾಪ್ ಲೈಸೆನ್ಸ್ ಪಡೆಯಲು ಮತ್ತು ಸ್ವಂತ ಉದ್ಯಮ ಆರಂಭಿಸಲು ಸೂಕ್ತ ಕೋರ್ಸ್.",
    overview: "Pharmacology, pharmaceutical chemistry, clinical drug interactions, dispensing techniques, hospital pharmacy, and drug store regulations.",
    overviewKn: "ಔಷಧ ತಯಾರಿಕೆ, ವಿತರಣೆ, ರೋಗನಿದಾನ, ಮೆಡಿಕಲ್ ಶಾಪ್ ನಿರ್ವಹಣೆ ಮತ್ತು ಔಷಧ ಕಾಯ್ದೆಗಳ ೨ ವರ್ಷಗಳ ಅಧಿಕೃತ ಡಿಪ್ಲೊಮಾ.",
    whatYouStudy: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, Human Anatomy, Pharmacology, Community Pharmacy, Hospital Pharmacy, Drug Store Management.",
    whatYouStudyKn: "ಔಷಧ ತಯಾರಿಕೆ, ಫಾರ್ಮಾ ಕೆಮಿಸ್ಟ್ರಿ, ಮಾನವ ಅಂಗರಚನಾಶಾಸ್ತ್ರ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಫಾರ್ಮಸಿ.",
    coreSubjects: "Pharmaceutics, Pharmacology, Drug Store Management, Pharmaceutical Jurisprudence",
    coreSubjectsKn: "ಫಾರ್ಮಾಸ್ಯೂಟಿಕ್ಸ್, ಫಾರ್ಮಾಕಾಲಜಿ, ಡ್ರಗ್ ಸ್ಟೋರ್ ನಿರ್ವಹಣೆ",
    jobsAfter: [
      "Registered Pharmacist in Government Hospitals, Apollo Pharmacy, MedPlus",
      "Licensed Owner of Retail / Wholesale Medical Store, Medical Representative"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಖಾಸಗಿ ಫಾರ್ಮಸಿಗಳಲ್ಲಿ ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್",
      "ಸ್ವಂತ ಮೆಡಿಕಲ್ ಶಾಪ್ ಮಾಲೀಕರು, ಫಾರ್ಮಾ ಕಂಪನಿ ಮೆಡಿಕಲ್ ರೆಪ್ರೆಸೆಂಟೇಟಿವ್"
    ],
    startingSalary: "₹2.6 - 4.5 LPA / Own Medical Store Business Income",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೬ - ೪.೫ ಲಕ್ಷ / ಸ್ವಂತ ಮೆಡಿಕಲ್ ಶಾಪ್ ಆದಾಯ",
    higherStudies: "Direct lateral entry to 2nd year B.Pharm (Bachelor of Pharmacy) via KCET KEA.",
    higherStudiesKn: "ಕೆಸಿಇಟಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಫಾರ್ಮ್ (B.Pharm) ಪದವಿಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["biology", "helping-people", "business"],
    image: "assets/images/pharmacy-science.jpg",
    imageCredit: "Photo by Hans Reniers on Unsplash",
    imageAlt: "Pharmacist dispensing prescription medicine in pharmacy store",
    smallFeeNote: createFeeNote("₹5,000 - ₹9,000/yr (Govt College)", "₹೫,೦೦೦ - ₹೯,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹45,000 - ₹85,000/yr (Private)", "₹೪೫,೦೦೦ - ₹೮೫,೦೦೦/ವರ್ಷ", "Recognized by Pharmacy Council of India (PCI).", "ಪಿಸಿಐ ಮಾನ್ಯತೆ ಪಡೆದ ಕಾಲೇಜುಗಳು.", "Board of Examining Authority (D.Pharm) Karnataka", "https://beadpharmacy.org/"),
    entrancePortal: {
      name: "Board of Examining Authority (BEA) D.Pharm Karnataka",
      nameKn: "ಡಿ.ಫಾರ್ಮ್ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ ಕರ್ನಾಟಕ",
      url: "https://beadpharmacy.org/",
      note: "Official portal for D.Pharm admissions.",
      noteKn: "ಡಿ.ಫಾರ್ಮ್ ಪ್ರವೇಶ ಮತ್ತು ಪರೀಕ್ಷಾ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Science Pass", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with PCB or PCM.", descKn: "ಪಿಸಿಬಿ ಅಥವಾ ಪಿಸಿಎಂ ವಿಷಯಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "BEA Admission", titleKn: "ಡಿ.ಫಾರ್ಮ್ ಪ್ರವೇಶ", desc: "Apply online for merit seat in government or private pharmacy institute.", descKn: "ಡಿ.ಫಾರ್ಮ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಾಲೇಜು ಪ್ರವೇಶ ಪಡೆಯಿರಿ." },
      { step: 3, title: "2 Years Pharmacology Study", titleKn: "೨ ವರ್ಷಗಳ ಅಧ್ಯಯನ", desc: "Master drug formulation, pharmacy jurisprudence, and dosage calculations.", descKn: "ಔಷಧ ವಿಜ್ಞಾನ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ತರಬೇತಿ." },
      { step: 4, title: "500 Hours Hospital Training", titleKn: "೫೦೦ ಗಂಟೆಗಳ ಆಸ್ಪತ್ರೆ ತರಬೇತಿ", desc: "Practical dispensing training in recognized government hospital pharmacy.", descKn: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ರೋಗಿಗಳಿಗೆ ಔಷಧ ವಿತರಣಾ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 5, title: "KSPC Registered Pharmacist", titleKn: "ನೋಂದಾಯಿತ ಫಾರ್ಮಸಿಸ್ಟ್ / ಉದ್ಯಮ", desc: "Obtain state pharmacy license to open medical store or work in hospitals.", descKn: "ಲೈಸೆನ್ಸ್ ಪಡೆದು ಸ್ವಂತ ಮೆಡಿಕಲ್ ಶಾಪ್ ತೆರೆಯಿರಿ ಅಥವಾ ಆಸ್ಪತ್ರೆ ಸೇರಿ." }
    ],
    alternativeRoutes: [
      "Can proceed to 2nd year B.Pharm via lateral entry.",
      "Eligible for government hospital junior pharmacist posts."
    ],
    alternativeRoutesKn: [
      "ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿ ಮೂಲಕ ೨ನೇ ವರ್ಷದ ಬಿ.ಫಾರ್ಮ್ ಪದವಿಗೆ ಮುಂದುವರಿಕೆ.",
      "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳ ಫಾರ್ಮಸಿಸ್ಟ್ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಜಿ."
    ]
  },
  {
    id: "paramedical-diploma-12th",
    name: "Paramedical Diploma (2-Year Fast-track after 12th Science)",
    nameKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಡಿಪ್ಲೊಮಾ (೧೨ನೇ ವಿಜ್ಞಾನ ನಂತರ ೨ ವರ್ಷ)",
    level: "after_12th",
    category: "skill",
    pathGroup: "skill",
    pathGroupKn: "ಕೌಶಲ್ಯ ಮತ್ತು ಉದ್ಯೋಗ",
    allowedStreams: ["science"],
    requiredSubjects: ["Science"],
    requiresMaths: false,
    requiresBiology: false,
    duration: "2 Years (Fast-track for PU Science pass candidates)",
    durationKn: "೨ ವರ್ಷಗಳು (ಪಿಯು ವಿಜ್ಞಾನ ಮುಗಿಸಿದವರಿಗೆ ೨ ವರ್ಷ)",
    eligibility: "Pass in 10+2 / PU Science with Physics, Chemistry and Biology / Mathematics.",
    eligibilityKn: "ಪಿಯು ವಿಜ್ಞಾನದಲ್ಲಿ ಉತ್ತೀರ್ಣತೆ.",
    entranceExam: "Direct Merit Admission via Paramedical Board Karnataka (PMBK)",
    entranceExamKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಕರ್ನಾಟಕ (PMBK) ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    entranceExams: "Direct Merit Admission via Paramedical Board Karnataka (PMBK)",
    entranceExamsKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಕರ್ನಾಟಕ (PMBK) ಮೂಲಕ ನೇರ ಮೆರಿಟ್ ಪ್ರವೇಶ",
    demandTag: "popular",
    demandReason: "Takes only 2 years for PU Science students to become certified Medical Laboratory Technicians or X-Ray technicians with immediate hospital jobs.",
    demandReasonKn: "ಪಿಯುಸಿ ವಿಜ್ಞಾನ ಮುಗಿಸಿದವರಿಗೆ ಕೇವಲ ೨ ವರ್ಷಗಳಲ್ಲಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಲ್ಯಾಬ್ ಟೆಕ್ನಿಷಿಯನ್ ಅಥವಾ ಎಕ್ಸ್‌ರೇ ತಂತ್ರಜ್ಞರಾಗುವ ಶೀಘ್ರ ಮಾರ್ಗ.",
    overview: "Fast-track 2-year paramedical courses: Medical Lab Technology (DMLT), Medical X-Ray Technology (DMXT), Operation Theatre Technology (DOT), and Dialysis Technology.",
    overviewKn: "ಮೆಡಿಕಲ್ ಲ್ಯಾಬ್ ಟೆಕ್ನಾಲಜಿ (DMLT), ಎಕ್ಸ್‌ರೇ ತಂತ್ರಜ್ಞಾನ (DMXT), ಡಯಾಲಿಸಿಸ್ ಮತ್ತು ಆಪರೇಷನ್ ಥಿಯೇಟರ್ ತಂತ್ರಜ್ಞಾನದ ೨ ವರ್ಷಗಳ ಪ್ರಾಯೋಗಿಕ ಕೋರ್ಸ್.",
    whatYouStudy: "Clinical Pathology, Hematology, Biochemistry, Radiology & Radiation Safety, Dialysis Machine Operations, Operation Theatre Sterilization.",
    whatYouStudyKn: "ಪೆಥಾಲಜಿ, ರಕ್ತ ಪರೀಕ್ಷೆ, ರೇಡಿಯಾಲಜಿ, ಡಯಾಲಿಸಿಸ್ ಯಂತ್ರ ನಿರ್ವಹಣೆ ಮತ್ತು ಆಸ್ಪತ್ರೆ ತುರ್ತು ಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು.",
    coreSubjects: "Diagnostic Pathology, Medical Radiology, Dialysis Technology, Hospital Sterilization",
    coreSubjectsKn: "ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ಪೆಥಾಲಜಿ, ರೇಡಿಯಾಲಜಿ, ಡಯಾಲಿಸಿಸ್ ತಂತ್ರಜ್ಞಾನ",
    jobsAfter: [
      "Medical Laboratory Technician in Government District Hospitals, Diagnostic Labs",
      "X-Ray / CT Scan Technician, Dialysis Machine Operator, OT Technician in Multispecialty Hospitals"
    ],
    jobsAfterKn: [
      "ಸರ್ಕಾರಿ ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಖಾಸಗಿ ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಲ್ಯಾಬ್ ಟೆಕ್ನಿಷಿಯನ್",
      "ಎಕ್ಸ್‌ರೇ/ಸಿಟಿ ಸ್ಕ್ಯಾನ್ ತಂತ್ರಜ್ಞ, ಡಯಾಲಿಸಿಸ್ ಆಪರೇಟರ್, ಒಟಿ ಟೆಕ್ನಿಷಿಯನ್"
    ],
    startingSalary: "₹2.4 - 4.5 LPA / Health Department Scale",
    startingSalaryKn: "ವಾರ್ಷಿಕ ₹೨.೪ - ೪.೫ ಲಕ್ಷ / ಆರೋಗ್ಯ ಇಲಾಖೆ ವೇತನ ಶ್ರೇಣಿ",
    higherStudies: "Direct lateral entry to 2nd year B.Sc MLT or B.Sc Imaging Technology.",
    higherStudiesKn: "೨ನೇ ವರ್ಷದ ಬಿಎಸ್ಸಿ ಮೆಡಿಕಲ್ ಲ್ಯಾಬ್ ಅಥವಾ ಇಮೇಜಿಂಗ್ ಪದವಿಗೆ ನೇರ ಪ್ರವೇಶ.",
    interestTags: ["biology", "helping-people"],
    image: "assets/images/nursing-healthcare.jpg",
    imageCredit: "Photo by Hush Naidoo Jade on Unsplash",
    imageAlt: "Hospital diagnostic medical technician operating modern laboratory equipment",
    smallFeeNote: createFeeNote("₹4,000 - ₹8,000/yr (Govt Medical Colleges)", "₹೪,೦೦೦ - ₹೮,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ)", "₹25,000 - ₹45,000/yr (Private)", "₹೨೫,೦೦೦ - ₹೪೫,೦೦೦/ವರ್ಷ", "Paramedical Board Karnataka guidelines.", "ಕರ್ನಾಟಕ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಮಂಡಳಿ ನಿಯಮಾವಳಿಗಳು.", "Paramedical Board Karnataka (PMBK)", "http://www.pmbkarnataka.org/"),
    entrancePortal: {
      name: "Paramedical Board Karnataka (PMBK)",
      nameKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್ ಕರ್ನಾಟಕ",
      url: "http://www.pmbkarnataka.org/",
      note: "Centralized admission portal for paramedical courses in Karnataka.",
      noteKn: "ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಪ್ರವೇಶ ಪೋರ್ಟಲ್."
    },
    roadmap: [
      { step: 1, title: "PU Science Pass", titleKn: "ಪಿಯು ವಿಜ್ಞಾನ ಉತ್ತೀರ್ಣತೆ", desc: "Pass 12th with Science subjects.", descKn: "ಪಿಯುಸಿ ವಿಜ್ಞಾನದಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿ." },
      { step: 2, title: "PMBK Application", titleKn: "ಪಿಎಂಬಿಕೆ ಅರ್ಜಿ", desc: "Apply on Paramedical Board portal for fast-track 2-year seat.", descKn: "೨ ವರ್ಷಗಳ ಸೀಟಿಗೆ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      { step: 3, title: "2 Years Hospital Postings", titleKn: "೨ ವರ್ಷಗಳ ಆಸ್ಪತ್ರೆ ತರಬೇತಿ", desc: "Hands-on diagnostic blood analyzers, X-ray machines, and dialysis units.", descKn: "ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ರೋಗನಿದಾನ ಯಂತ್ರಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ." },
      { step: 4, title: "Board Certification", titleKn: "ಮಂಡಳಿಯ ಪ್ರಮಾಣಪತ್ರ", desc: "Register as certified Paramedical Technician with Karnataka Board.", descKn: "ಕರ್ನಾಟಕ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಮಂಡಳಿಯಲ್ಲಿ ನೋಂದಾಯಿತರಾಗಿ." },
      { step: 5, title: "Hospital Diagnostic Career", titleKn: "ಆಸ್ಪತ್ರೆ ತಂತ್ರಜ್ಞ ವೃತ್ತಿ", desc: "Join government hospitals, private diagnostic centers or dialysis units.", descKn: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಖಾಸಗಿ ಡಯಾಗ್ನಾಸ್ಟಿಕ್ ಕೇಂದ್ರದಲ್ಲಿ ತಂತ್ರಜ್ಞರಾಗಿ ಕರ್ತವ್ಯ ಆರಂಭಿಸಿ." }
    ],
    alternativeRoutes: [
      "Can proceed to B.Sc Allied Health Sciences via lateral entry.",
      "Eligible for Government Health Department lab technician recruitment."
    ],
    alternativeRoutesKn: [
      "ಲ್ಯಾಟರಲ್ ಎಂಟ್ರಿ ಮೂಲಕ ಬಿಎಸ್ಸಿ ಅಲೈಡ್ ಹೆಲ್ತ್ ಸೈನ್ಸಸ್‌ಗೆ ಮುಂದುವರಿಕೆ.",
      "ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಇಲಾಖೆಯ ಲ್ಯಾಬ್ ಟೆಕ್ನಿಷಿಯನ್ ಹುದ್ದೆಗಳಿಗೆ ನೇರ ಅರ್ಜಿ."
    ]
  }
];

console.log("Generating 12th Open-to-All courses. Total:", openAllCourses.length);
fs.writeFileSync(path.join(__dirname, 'open12th_courses.json'), JSON.stringify(openAllCourses, null, 2));
