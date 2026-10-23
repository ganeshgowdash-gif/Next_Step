/**
 * Next Step Karnataka - Internationalization (i18n) Engine
 * Full English <-> Kannada (ಕನ್ನಡ) UI Translations
 */

const translations = {
  en: {
    siteTitle: "Next Step Karnataka",
    siteTagline: "Higher Education Guidance for 10th & PU Students",
    navHome: "Find My Path",
    navFees: "Fees Comparison",
    navColleges: "Colleges",
    navScholarships: "Scholarships",
    navDates: "Important Dates",
    navQuiz: "Interest Quiz",
    navParents: "Parents & FAQ",
    navLogin: "Login / Sign Up",
    navMySpace: "My Space",
    navLogout: "Logout",
    themeToggle: "Theme",
    langToggle: "ಕನ್ನಡ",

    // Step Progress
    step1Of3: "Step 1 of 3: Where are you now?",
    step2Of3: "Step 2 of 3: What are your interests?",
    step3Of3: "Step 3 of 3: Matching Courses & Careers",

    // Step 1
    step1Heading: "Where are you studying right now?",
    step1Subtitle: "Select your current education level to see the right pathways available for you in Karnataka.",
    opt10thTitle: "I finished 10th (SSLC)",
    opt10thDesc: "Looking for Pre-University (PUC), Polytechnic 3-Yr Diploma, ITI trades, or skill courses.",
    opt12thTitle: "I am studying in / finished PU (12th)",
    opt12thDesc: "Looking for Engineering, Medical, Degrees (B.Com, BCA, BBA, BSc), Law, Agriculture, or Defence.",
    puStreamPrompt: "Which stream are you studying in?",
    streamScience: "Science",
    streamCommerce: "Commerce",
    streamArts: "Arts / Humanities",
    streamAny: "Any / Not decided yet",
    btnContinueToInterests: "Continue to Interests",

    // Step 2
    step2Heading: "What topics or activities interest you most?",
    step2Subtitle: "Tap one or more interests below. We will highlight courses in Karnataka that match what you enjoy.",
    chipComputers: "💻 Computers & Coding",
    chipMaths: "📐 Maths & Logic",
    chipBiology: "🔬 Biology & Medicine",
    chipDesign: "🎨 Drawing & Design",
    chipBusiness: "📈 Business & Money",
    chipHelping: "🤝 Helping People & Health",
    chipLaw: "⚖️ Law & Debate",
    chipDefence: "🛡️ Sports & Defence",
    chipFarming: "🌱 Farming & Nature",
    chipTeaching: "📚 Teaching & Research",
    chipCooking: "🍳 Cooking & Hospitality",
    chipMachines: "🛠️ Machines & Tools",
    btnSkipStep: "Skip this step (Show all options)",
    linkTakeQuiz: "Not sure about your interests? Take our 10-Question Career Quiz →",
    btnViewResults: "Show My Options",
    btnBack: "← Back",

    // Step 3 (Results)
    resultsHeading: "Recommended Options for You",
    resultsSubtitle: "Courses and career tracks matching your profile. Click any course for full fee details and colleges.",
    btnChangeAnswers: "✏️ Change My Answers",
    filterMaxBudget: "Max Fee Per Year:",
    filterCollegeType: "College Quota Type:",
    allTypes: "All Types",
    typeGovt: "Government College",
    typeAided: "Govt-Aided",
    typePrivate: "Private Quota",
    typeMgmt: "Management Quota",
    filterDistrict: "District:",
    allDistricts: "All Karnataka Districts",
    noResultsFound: "No courses match your active filter. Try adjusting your budget or clearing filters.",
    btnViewCourseDetail: "View Course Details & Fees →",

    // Course Detail Page
    btnBackToResults: "← Back to Results",
    tabOverview: "Overview",
    tabWhatYouStudy: "What You Study",
    tabJobsSalary: "Jobs & Salary",
    tabChecklist: "Is This Right for You?",
    tabFeesColleges: "Fees & Top Colleges",
    labelStartingSalary: "Average Starting Salary in Karnataka:",
    labelHigherStudies: "Higher Study & Specialization Options:",
    labelGovtFee: "Government College:",
    labelAidedFee: "Govt-Aided College:",
    labelPrivateFee: "KEA Private Quota:",
    labelMgmtFee: "Management / NRI Quota:",
    labelTopColleges: "Top Colleges in Karnataka:",
    feeDisclaimerNotice: "Approximate fees for reference - verify on official KEA, DTE, or college portals before admission.",

    // Nearby Colleges
    nearbyCollegesTitle: "Colleges Near Me",
    nearbyCollegesSubtitle: "Find verified institutions offering this course sorted by distance from your selected area.",
    tabAreaDropdown: "District & Taluk",
    tabAreaPincode: "PIN Code",
    tabAreaGps: "Use My Location",
    selectDistrictPrompt: "Select District",
    selectTalukPrompt: "Select Taluk / City",
    enterPinPrompt: "Enter 6-Digit PIN (e.g. 560001)",
    btnLocateMe: "📍 Detect GPS Location",
    btnApplyArea: "Find Nearby Colleges",
    labelDistanceAway: "km away",
    btnGetDirections: "Get Directions ↗",
    btnSaveCollege: "⭐ Save to My Space",
    btnSavedCollege: "★ Saved",
    noNearbyCollegesNotice: "No college found in this immediate taluk for this course. Showing the nearest colleges across Karnataka sorted by distance.",
    locationPermissionDenied: "Location permission was denied. Please select your district or enter a 6-digit PIN code.",

    // Authentication
    authTitle: "Student Login & Sign Up",
    authSubtitle: "Sign in with your Mobile Number (OTP) or Email to save your course choices, quiz results, and shortlisted colleges.",
    tabPhone: "📱 Mobile Number (OTP)",
    tabEmail: "✉️ Email & Password",
    phoneLabel: "Indian Mobile Number (+91)",
    phonePlaceholder: "Enter 10-digit number (e.g. 9876543210)",
    btnSendOtp: "Send OTP",
    otpLabel: "Enter 6-Digit OTP",
    btnVerifyOtp: "Verify & Sign In",
    btnResendOtp: "Resend OTP",
    resendInSeconds: "Resend OTP in {sec}s",
    emailLabel: "Email Address",
    passwordLabel: "Password (Min 8 characters)",
    fullNameLabel: "Full Name",
    btnSignIn: "Sign In",
    btnSignUp: "Create Free Account",
    btnForgotPassword: "Forgot Password?",
    passwordResetSent: "Password reset link sent to your email address!",
    alreadyHaveAccount: "Already have an account? Sign In",
    needAccount: "New student? Create an Account",
    errWrongOtp: "Incorrect OTP entered. Please check and try again.",
    errExpiredOtp: "OTP code has expired. Please request a new code.",
    errTooManyAttempts: "Too many attempts. Please try again after some time.",
    errInvalidPhone: "Please enter a valid 10-digit Indian mobile number.",
    errInvalidEmail: "Please enter a valid email address.",
    errShortPassword: "Password must be at least 8 characters long.",
    errInvalidCreds: "Invalid email or password. Please verify your credentials.",
    devModeNotice: "⚙️ Dev Mode: Enter test mobile 9876543210 (OTP: 123456) or any email with 8+ chars password to test immediately!",

    // My Space (User Dashboard)
    mySpaceTitle: "My Space - Student Dashboard",
    mySpaceSubtitle: "Your personalized guidance hub. Your chosen pathways and shortlisted colleges remain safely stored here.",
    profileSectionTitle: "Student Profile",
    labelClassLevel: "Current Level:",
    labelStream: "Stream:",
    labelDistrictArea: "District & Area:",
    labelPreferredLang: "Language:",
    btnEditProfile: "Edit Details",
    savedInterestsTitle: "Your Interests & Career Focus",
    noSavedInterests: "No interests saved yet. Take the 3-step decision flow to discover matching careers.",
    savedCoursesTitle: "Saved Course Recommendations (Step 3)",
    savedCoursesDesc: "These course recommendations are fixed to your account until you choose to update your answers.",
    btnUpdateAnswers: "✏️ Update My Answers (Redo Flow)",
    savedCollegesTitle: "My Shortlisted Colleges",
    noSavedColleges: "You have not bookmarked any colleges yet. Click '⭐ Save to My Space' on any college card to bookmark it here.",
    btnRemoveCollege: "Remove",

    // Other Pages
    feesTitle: "Karnataka Higher Education Fees Comparison",
    feesSubtitle: "Verified fee structures comparing Government, Aided, Private, and Management quotas.",
    collegesTitle: "Karnataka College Directory",
    collegesSubtitle: "Find top Government, Aided, and Autonomous colleges across Karnataka districts.",
    scholarshipsTitle: "Karnataka State Scholarships & Fee Quotas",
    scholarshipsSubtitle: "Government schemes that drastically reduce or eliminate higher education fees for Karnataka students.",
    datesTitle: "Important Admission & Entrance Exam Dates",
    datesSubtitle: "Stay ahead with official Karnataka schedules for KCET, NEET, COMEDK, DCET, and SSP scholarships.",
    faqTitle: "Parents Section & Frequently Asked Questions",
    faqSubtitle: "Reassuring, clear guidance on streams, low marks, fees, and career safety.",

    footerDesc: "A free, non-profit educational guidance initiative for SSLC and Pre-University students in Karnataka.",
    footerDisclaimer: "Disclaimer: Next Step Karnataka is an informational guidance portal. All fees, combinations, and dates are referenced from official state gazettes (KEA, DTE Karnataka, DPUE). Always confirm on the official portal before payment."
  },

  kn: {
    siteTitle: "ಮುಂದಿನ ಹೆಜ್ಜೆ - Next Step",
    siteTagline: "ಕರ್ನಾಟಕದ ೧೦ನೇ ಮತ್ತು ಪಿಯು ವಿದ್ಯಾರ್ಥಿಗಳ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿ",
    navHome: "ನನ್ನ ದಾರಿ ಹುಡುಕಿ",
    navFees: "ಶುಲ್ಕ ಹೋಲಿಕೆ",
    navColleges: "ಕಾಲೇಜುಗಳು",
    navScholarships: "ಸ್ಕಾಲರ್‌ಶಿಪ್‌ಗಳು",
    navDates: "ಪ್ರಮುಖ ದಿನಾಂಕಗಳು",
    navQuiz: "ಆಸಕ್ತಿ ರಸಪ್ರಶ್ನೆ",
    navParents: "ಪೋಷಕರ ವಿಭಾಗ & FAQ",
    navLogin: "ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್",
    navMySpace: "ನನ್ನ ಖಾತೆ (My Space)",
    navLogout: "ಲಾಗ್‌ಔಟ್",
    themeToggle: "ಥೀಮ್",
    langToggle: "English",

    // Step Progress
    step1Of3: "ಹಂತ ೧ (೩ ರ ಪೈಕಿ): ನೀವು ಈಗ ಎಲ್ಲಿದ್ದೀರಿ?",
    step2Of3: "ಹಂತ ೨ (೩ ರ ಪೈಕಿ): ನಿಮ್ಮ ಆಸಕ್ತಿಗಳೇನು?",
    step3Of3: "ಹಂತ ೩ (೩ ರ ಪೈಕಿ): ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಿದ ಕೋರ್ಸ್‌ಗಳು",

    // Step 1
    step1Heading: "ನೀವು ಪ್ರಸ್ತುತ ಯಾವ ಹಂತದಲ್ಲಿದ್ದೀರಿ?",
    step1Subtitle: "ಕರ್ನಾಟಕದಲ್ಲಿ ನಿಮ್ಮ ಮುಂದಿನ ಸರಿಯಾದ ಶೈಕ್ಷಣಿಕ ದಾರಿಯನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ.",
    opt10thTitle: "ನಾನು ೧೦ನೇ ತರಗತಿ (SSLC) ಮುಗಿಸಿದ್ದೇನೆ",
    opt10thDesc: "ಪಿಯುಸಿ (Science/Commerce/Arts), ೩ ವರ್ಷದ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ, ಐಟಿಐ ಅಥವಾ GTTC ಕೋರ್ಸ್‌ಗಳು.",
    opt12thTitle: "ನಾನು ಪಿಯುಸಿ (೧೨ನೇ) ಓದುತ್ತಿದ್ದೇನೆ / ಮುಗಿಸಿದ್ದೇನೆ",
    opt12thDesc: "ಇಂಜಿನಿಯರಿಂಗ್ (KCET), ಮೆಡಿಕಲ್ (NEET), ಪದವಿಗಳು (B.Com, BCA, BBA, BSc), ಕಾನೂನು ಅಥವಾ ರಕ್ಷಣಾ ಪಡೆ.",
    puStreamPrompt: "ನೀವು ಪಿಯುಸಿಯಲ್ಲಿ ಯಾವ ವಿಭಾಗದಲ್ಲಿದ್ದೀರಿ?",
    streamScience: "ವಿಜ್ಞಾನ (Science)",
    streamCommerce: "ವಾಣಿಜ್ಯ (Commerce)",
    streamArts: "ಕಲಾ ವಿಭಾಗ (Arts)",
    streamAny: "ಇನ್ನೂ ನಿರ್ಧರಿಸಿಲ್ಲ / ಯಾವುದೇ ವಿಭಾಗ",
    btnContinueToInterests: "ಮುಂದಿನ ಹಂತಕ್ಕೆ ಹೋಗಿ",

    // Step 2
    step2Heading: "ನಿಮಗೆ ಯಾವ ವಿಷಯಗಳಲ್ಲಿ ಹೆಚ್ಚು ಆಸಕ್ತಿಯಿದೆ?",
    step2Subtitle: "ಕೆಳಗಿನ ವಿಷಯಗಳನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಆಯ್ಕೆಮಾಡಿ. ನಿಮ್ಮ ಇಷ್ಟಕ್ಕೆ ತಕ್ಕ ಕೋರ್ಸ್‌ಗಳನ್ನು ನಾವು ಹುಡುಕುತ್ತೇವೆ.",
    chipComputers: "💻 ಕಂಪ್ಯೂಟರ್ & ಕೋಡಿಂಗ್",
    chipMaths: "📐 ಗಣಿತ & ಲಾಜಿಕ್",
    chipBiology: "🔬 ಜೀವಶಾಸ್ತ್ರ & ವೈದ್ಯಕೀಯ",
    chipDesign: "🎨 ಚಿತ್ರಕಲೆ & ವಿನ್ಯಾಸ",
    chipBusiness: "📈 ವ್ಯಾಪಾರ & ಹಣಕಾಸು",
    chipHelping: "🤝 ಸಮಾಜ ಸೇವೆ & ರೋಗಿಗಳ ಆರೈಕೆ",
    chipLaw: "⚖️ ಕಾನೂನು & ವಾದ-ವಿವಾದ",
    chipDefence: "🛡️ ರಕ್ಷಣಾ ಪಡೆ & ಕ್ರೀಡೆ",
    chipFarming: "🌱 ಕೃಷಿ & ಪರಿಸರ",
    chipTeaching: "📚 ಬೋಧನೆ & ಸಂಶೋಧನೆ",
    chipCooking: "🍳 ಅಡುಗೆ & ಹೋಟೆಲ್ ನಿರ್ವಹಣೆ",
    chipMachines: "🛠️ ಯಂತ್ರಗಳು & ತಾಂತ್ರಿಕ ಕೈಕೆಲಸ",
    btnSkipStep: "ಈ ಹಂತವನ್ನು ಬಿಟ್ಟುಬಿಡಿ (ಎಲ್ಲಾ ಕೋರ್ಸ್ ನೋಡಿ)",
    linkTakeQuiz: "ಆಸಕ್ತಿ ಬಗ್ಗೆ ಗೊಂದಲವಿದೆಯೇ? ೧೦ ಪ್ರಶ್ನೆಗಳ ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಳ್ಳಿ →",
    btnViewResults: "ನನ್ನ ಆಯ್ಕೆಗಳನ್ನು ತೋರಿಸಿ",
    btnBack: "← ಹಿಂದಿನ ಹಂತ",

    // Step 3 (Results)
    resultsHeading: "ನಿಮ್ಮ ಸಹಜ ಆಸಕ್ತಿಗೆ ಹೊಂದುವ ಕೋರ್ಸ್‌ಗಳು",
    resultsSubtitle: "ನಿಮ್ಮ ಆಯ್ಕೆಯ ಆಧಾರದ ಮೇಲೆ ಸೂಕ್ತ ಕೋರ್ಸ್‌ಗಳು. ಪೂರ್ಣ ವಿವರ ಮತ್ತು ಶುಲ್ಕ ನೋಡಲು ಕಾರ್ಡ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    btnChangeAnswers: "✏️ ನನ್ನ ಆಯ್ಕೆ ಬದಲಿಸಿ",
    filterMaxBudget: "ಗರಿಷ್ಠ ವಾರ್ಷಿಕ ಶುಲ್ಕ:",
    filterCollegeType: "ಕಾಲೇಜು / ಕೋಟಾ ವಿಧ:",
    allTypes: "ಎಲ್ಲಾ ಕೋಟಾಗಳು",
    typeGovt: "ಸರ್ಕಾರಿ ಕಾಲೇಜು",
    typeAided: "ಅನುದಾನಿತ ಕಾಲೇಜು",
    typePrivate: "KEA ಖಾಸಗಿ ಕೋಟಾ",
    typeMgmt: "ಮ್ಯಾನೇಜ್ಮೆಂಟ್ ಕೋಟಾ",
    filterDistrict: "ಜಿಲ್ಲೆ:",
    allDistricts: "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು",
    noResultsFound: "ಆಯ್ಕೆಮಾಡಿದ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ಕೋರ್ಸ್ ಸಿಕ್ಕಿಲ್ಲ. ದಯವಿಟ್ಟು ಬಜೆಟ್ ಅಥವಾ ಫಿಲ್ಟರ್ ಬದಲಾಯಿಸಿ.",
    btnViewCourseDetail: "ಪೂರ್ಣ ಮಾಹಿತಿ ಮತ್ತು ಶುಲ್ಕ ನೋಡಿ →",

    // Course Detail Page
    btnBackToResults: "← ಫಲಿತಾಂಶಗಳ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ",
    tabOverview: "ಸಂಕ್ಷಿಪ್ತ ವಿವರ",
    tabWhatYouStudy: "ಏನು ಕಲಿಸಲಾಗುತ್ತದೆ?",
    tabJobsSalary: "ಉದ್ಯೋಗ & ಸಂಬಳ",
    tabChecklist: "ಇದು ನಿಮಗೆ ಸರಿಹೊಂದುವುದೇ?",
    tabFeesColleges: "ಶುಲ್ಕ & ಕಾಲೇಜುಗಳು",
    labelStartingSalary: "ಕರ್ನಾಟಕದಲ್ಲಿ ಸರಾಸರಿ ಆರಂಭಿಕ ವೇತನ:",
    labelHigherStudies: "ಮುಂದಿನ ಉನ್ನತ ಶಿಕ್ಷಣದ ಅವಕಾಶಗಳು:",
    labelGovtFee: "ಸರ್ಕಾರಿ ಕಾಲೇಜು:",
    labelAidedFee: "ಅನುದಾನಿತ ಕಾಲೇಜು:",
    labelPrivateFee: "KEA ಖಾಸಗಿ ಕೋಟಾ:",
    labelMgmtFee: "ಮ್ಯಾನೇಜ್ಮೆಂಟ್ / NRI ಕೋಟಾ:",
    labelTopColleges: "ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳು:",
    feeDisclaimerNotice: "ಅಂದಾಜು ಶುಲ್ಕಗಳು - ಪ್ರವೇಶ ಪಡೆಯುವ ಮುನ್ನ ಅಧಿಕೃತ KEA, ಡಿಟಿಇ ಅಥವಾ ಕಾಲೇಜು ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",

    // Nearby Colleges
    nearbyCollegesTitle: "ನನ್ನ ಹತ್ತಿರದ ಕಾಲೇಜುಗಳು",
    nearbyCollegesSubtitle: "ನಿಮ್ಮ ಆಯ್ಕೆಯ ಪ್ರದೇಶದಿಂದ ಅಂತರದ ಆಧಾರದಲ್ಲಿ ಪರಿಶೀಲಿಸಿದ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳನ್ನು ಹುಡುಕಿ.",
    tabAreaDropdown: "ಜಿಲ್ಲೆ ಮತ್ತು ತಾಲೂಕು",
    tabAreaPincode: "ಪಿನ್ ಕೋಡ್",
    tabAreaGps: "ನನ್ನ ಜಿಪಿಎಸ್ ಸ್ಥಳ",
    selectDistrictPrompt: "ಜಿಲ್ಲೆ ಆರಿಸಿ",
    selectTalukPrompt: "ತಾಲೂಕು / ನಗರ ಆರಿಸಿ",
    enterPinPrompt: "೬-ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್ (ಉದಾ: 560001)",
    btnLocateMe: "📍 ಜಿಪಿಎಸ್ ಸ್ಥಳ ಗುರುತಿಸಿ",
    btnApplyArea: "ಕಾಲೇಜುಗಳನ್ನು ಹುಡುಕಿ",
    labelDistanceAway: "ಕಿ.ಮೀ ದೂರ",
    btnGetDirections: "ದಾರಿ ನೋಡಿ ↗",
    btnSaveCollege: "⭐ ನನ್ನ ಖಾತೆಗೆ ಉಳಿಸಿ",
    btnSavedCollege: "★ ಉಳಿಸಲಾಗಿದೆ",
    noNearbyCollegesNotice: "ಈ ತಾಲೂಕಿನಲ್ಲಿ ಈ ಕೋರ್ಸ್‌ನ ಕಾಲೇಜು ಸಿಕ್ಕಿಲ್ಲ. ದೂರದ ಆಧಾರದಲ್ಲಿ ಕರ್ನಾಟಕದ ಹತ್ತಿರದ ಕಾಲೇಜುಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
    locationPermissionDenied: "ಸ್ಥಳದ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಪಿನ್ ಕೋಡ್ ನಮೂದಿಸಿ.",

    // Authentication
    authTitle: "ವಿದ್ಯಾರ್ಥಿ ಲಾಗಿನ್ & ನೋಂದಣಿ",
    authSubtitle: "ನಿಮ್ಮ ಕೋರ್ಸ್‌ಗಳು, ರಸಪ್ರಶ್ನೆ ಫಲಿತಾಂಶ ಮತ್ತು ಉಳಿಸಿದ ಕಾಲೇಜುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಲು ಮೊಬೈಲ್ OTP ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಲಾಗಿನ್ ಆಗಿ.",
    tabPhone: "📱 ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (OTP)",
    tabEmail: "✉️ ಇಮೇಲ್ & ಪಾಸ್‌ವರ್ಡ್",
    phoneLabel: "ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (+91)",
    phonePlaceholder: "೧೦-ಅಂಕಿಯ ಸಂಖ್ಯೆ (ಉದಾ: 9876543210)",
    btnSendOtp: "OTP ಕಳುಹಿಸಿ",
    otpLabel: "೬-ಅಂಕಿಯ OTP ನಮೂದಿಸಿ",
    btnVerifyOtp: "ದೃಢೀಕರಿಸಿ & ಲಾಗಿನ್ ಆಗಿ",
    btnResendOtp: "ಮತ್ತೆ OTP ಕಳುಹಿಸಿ",
    resendInSeconds: "{sec} ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಮತ್ತೆ ಕಳುಹಿಸಿ",
    emailLabel: "ಇಮೇಲ್ ವಿಳಾಸ",
    passwordLabel: "ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ ೮ ಅಕ್ಷರ)",
    fullNameLabel: "ಪೂರ್ಣ ಹೆಸರು",
    btnSignIn: "ಲಾಗಿನ್ ಆಗಿ",
    btnSignUp: "ಉಚಿತ ಖಾತೆ ತೆರೆಯಿರಿ",
    btnForgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
    passwordResetSent: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!",
    alreadyHaveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಹೊಂದಿದ್ದೀರಾ? ಲಾಗಿನ್ ಆಗಿ",
    needAccount: "ಹೊಸ ವಿದ್ಯಾರ್ಥಿಯೇ? ಖಾತೆ ತೆರೆಯಿರಿ",
    errWrongOtp: "ತಪ್ಪಾದ OTP ನಮೂದಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.",
    errExpiredOtp: "OTP ಕೋಡ್ ಅವಧಿ ಮುಗಿದಿದೆ. ಹೊಸ ಕೋಡ್ ಪಡೆಯಿರಿ.",
    errTooManyAttempts: "ಹಲವಾರು ಬಾರಿ ಪ್ರಯತ್ನಿಸಲಾಗಿದೆ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.",
    errInvalidPhone: "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ೧೦-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
    errInvalidEmail: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",
    errShortPassword: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ ೮ ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.",
    errInvalidCreds: "ತಪ್ಪಾದ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್. ಪರಿಶೀಲಿಸಿ.",
    devModeNotice: "⚙️ ಪರೀಕ್ಷಾ ಮೋಡ್: ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಲು ಮೊಬೈಲ್ 9876543210 (OTP: 123456) ಅಥವಾ ಯಾವುದೇ ಇಮೇಲ್ ಬಳಸಿ!",

    // My Space (User Dashboard)
    mySpaceTitle: "ನನ್ನ ಖಾತೆ (My Space)",
    mySpaceSubtitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶಿ ಪುಟ. ನಿಮ್ಮ ಶಿಫಾರಸು ಕೋರ್ಸ್‌ಗಳು ಮತ್ತು ಕಾಲೇಜುಗಳು ಇಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.",
    profileSectionTitle: "ವಿದ್ಯಾರ್ಥಿ ವಿವರ",
    labelClassLevel: "ಪ್ರಸ್ತುತ ಹಂತ:",
    labelStream: "ವಿಭಾಗ:",
    labelDistrictArea: "ಜಿಲ್ಲೆ & ತಾಲೂಕು:",
    labelPreferredLang: "ಭಾಷೆ:",
    btnEditProfile: "ವಿವರ ಬದಲಿಸಿ",
    savedInterestsTitle: "ನಿಮ್ಮ ಆಸಕ್ತಿಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆ ಫಲಿತಾಂಶ",
    noSavedInterests: "ನೀವು ಇನ್ನೂ ಆಸಕ್ತಿಗಳನ್ನು ಉಳಿಸಿಲ್ಲ. ೩-ಹಂತದ ಮಾರ್ಗ ಬಳಸಿ ಸೂಕ್ತ ಕೋರ್ಸ್ ಹುಡುಕಿ.",
    savedCoursesTitle: "ಉಳಿಸಲಾದ ಶಿಫಾರಸು ಕೋರ್ಸ್‌ಗಳು (ಹಂತ ೩)",
    savedCoursesDesc: "ನೀವು ಆಯ್ಕೆಗಳನ್ನು ಬದಲಾಯಿಸುವವರೆಗೆ ಈ ಕೋರ್ಸ್‌ಗಳು ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಸ್ಥಿರವಾಗಿ ಉಳಿಯುತ್ತವೆ.",
    btnUpdateAnswers: "✏️ ನನ್ನ ಆಯ್ಕೆ ಬದಲಿಸಿ (ಮತ್ತೆ ಮಾಡಿ)",
    savedCollegesTitle: "ಉಳಿಸಲಾದ ಕಾಲೇಜುಗಳು (Shortlisted)",
    noSavedColleges: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಕಾಲೇಜುಗಳನ್ನು ಉಳಿಸಿಲ್ಲ. ಕಾಲೇಜು ಕಾರ್ಡ್ ಮೇಲಿನ ⭐ ಉಳಿಸಿ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    btnRemoveCollege: "ತೆಗೆದುಹಾಕಿ",

    // Other Pages
    feesTitle: "ಕರ್ನಾಟಕ ಕಾಲೇಜುಗಳ ಅಧಿಕೃತ ಶುಲ್ಕ ಹೋಲಿಕೆ",
    feesSubtitle: "ಸರ್ಕಾರಿ, ಅನುದಾನಿತ, ಖಾಸಗಿ ಮತ್ತು ಮ್ಯಾನೇಜ್ಮೆಂಟ್ ಕೋಟಾ ಶುಲ್ಕಗಳ ನಿಖರ ಕೋಷ್ಟಕ.",
    collegesTitle: "ಕರ್ನಾಟಕ ಕಾಲೇಜುಗಳ ಡೈರೆಕ್ಟರಿ",
    collegesSubtitle: "ಬೆಂಗಳೂರು, ಮೈಸೂರು, ಮಂಗಳೂರು, ಹುಬ್ಬಳ್ಳಿ ಸೇರಿದಂತೆ ರಾಜ್ಯದ ಪ್ರಮುಖ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳು.",
    scholarshipsTitle: "ಕರ್ನಾಟಕ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಮತ್ತು ಸೀಟು ಕೋಟಾಗಳು",
    scholarshipsSubtitle: "ವಿದ್ಯಾರ್ಥಿಗಳ ಶಿಕ್ಷಣ ವೆಚ್ಚವನ್ನು ಬಹುತೇಕ ಶೂನ್ಯಗೊಳಿಸುವ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು.",
    datesTitle: "ಪ್ರಮುಖ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ & ದಾಖಲಾತಿ ದಿನಾಂಕಗಳು",
    datesSubtitle: "ಕೆಸಿಇಟಿ, ನೀಟ್, ಕಾಮೆಡ್-ಕೆ, ಡಿಪ್ಲೊಮಾ ಮತ್ತು ಸ್ಕಾಲರ್‌ಶಿಪ್ ದಿನಾಂಕಗಳ ವಿವರ.",
    faqTitle: "ಪೋಷಕರ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು (FAQ)",
    faqSubtitle: "ಪೋಷಕರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳು ಎದುರಿಸುವ ಗೊಂದಲಗಳಿಗೆ ಸ್ಪಷ್ಟ, ಉಪಯುಕ್ತ ಉತ್ತರಗಳು.",

    footerDesc: "ಕರ್ನಾಟಕದ ಎಸ್ಸೆಸ್ಸೆಲ್ಸಿ ಮತ್ತು ಪಿಯುಸಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ರೂಪಿಸಲಾದ ಉಚಿತ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿ ವೇದಿಕೆ.",
    footerDisclaimer: "ಗಮನಿಸಿ: Next Step Karnataka ಪೋರ್ಟಲ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾಹಿತಿ ನೀಡುವ ಉದ್ದೇಶ ಹೊಂದಿದ್ದು, ಶುಲ್ಕ ಮತ್ತು ದಿನಾಂಕಗಳು ಸರ್ಕಾರಿ ಗೆಜೆಟ್ ಹಾಗೂ KEA/DTE ಮೂಲಗಳಿಂದ ಪಡೆದಿವೆ. ಪ್ರವೇಶ ಪಡೆಯುವ ಮುನ್ನ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."
  }
};

let currentLang = localStorage.getItem('nextstep_lang') || 'kn'; // Default to Kannada or saved preference

function getTranslation(key, params = {}) {
  let text = '';
  if (translations[currentLang] && translations[currentLang][key]) {
    text = translations[currentLang][key];
  } else {
    text = translations.en[key] || key;
  }
  for (const [k, v] of Object.entries(params)) {
    text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
  }
  return text;
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'kn') return;
  currentLang = lang;
  localStorage.setItem('nextstep_lang', lang);
  document.documentElement.setAttribute('lang', lang);
  document.body.setAttribute('data-lang', lang);

  // If user is logged in, sync to profile
  if (window.AuthService && window.AuthService.isLoggedIn()) {
    window.AuthService.updateUserProfile({ language: lang });
  }

  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = getTranslation(key);
    if (val) {
      el.textContent = val;
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = getTranslation(key);
    if (val) {
      el.setAttribute('placeholder', val);
    }
  });

  // Update Segmented Switch buttons
  document.querySelectorAll('.lang-seg-btn').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    if (btnLang === currentLang) {
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-checked', 'false');
    }
  });

  // Notify router and views of language change
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

window.I18n = {
  getTranslation,
  setLanguage,
  getCurrentLang: () => currentLang,
  translations
};
