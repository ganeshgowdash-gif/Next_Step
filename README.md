# ಮುಂದಿನ ಹೆಜ್ಜೆ — Next Step Karnataka
## Personalized Education & Career Pathway Platform

> **"I have completed this. WHAT CAN I DO NEXT?"**  
> A trusted, dignified educational pathway and career guidance platform for students and parents across Karnataka's 31 districts.

---

## 🎯 Core Architecture: "What Can I Do Next?"

The central flaw of legacy educational guidance websites is treating education as if **everyone can choose the same courses** (e.g. showing Engineering, MBBS, B.Com, and MBA to everyone regardless of whether they studied Arts, Commerce, or 10th standard).

Next Step Karnataka completely replaces that model with a **deterministic academic eligibility engine**:

```
Current Qualification
        ↓
Stream / Trade / Branch
        ↓
Exact Subjects Studied
        ↓
Eligibility Check (NMC, AICTE, KEA, DTE Karnataka, UGC, KSLU, NTA criteria)
        ↓
Eligible Next Options
        ↓
Student Interests (Ranking & Highlighting Only — NEVER overrides eligibility)
        ↓
Possible Careers & Job Sectors
        ↓
Higher Studies & Specializations
        ↓
Future Long-term Pathways
```

### Core Integrity Guarantees:
1. **ELIGIBILITY FIRST. INTERESTS SECOND. POPULARITY LAST.** Never recommend a course just because it is popular.
2. **Strict Postgraduate Separation**: Courses like MBA, M.Tech, M.Com, and MD/MS are strictly classified as **future steps** after a Bachelor's degree, never immediate options for 10th or PUC students.
3. **Subject-Specific Science**: B.E./B.Tech and Architecture require Mathematics. MBBS, Dental, Nursing, Agriculture, and Biotechnology require Biology. PCMB opens both sets.
4. **Commerce & Arts Integrity**: Commerce students are recommended commerce, finance, accounting (CA/CMA/CS), management (BBA), and multidisciplinary degrees. Arts students receive humanities, journalism, law, design, and public service pathways. Engineering and medical degrees are strictly omitted unless genuine bridge routes exist.
5. **Diploma & ITI Branch Specificity**: Diploma holders receive lateral-entry routes (DCET) for their *specific engineering branch*. ITI certificate holders receive apprenticeship, employment, and trade-specific lateral entry into the 2nd year of related polytechnic diplomas — never direct entry to an engineering degree.
6. **"Why Can't I Do This?"**: If a student searches for an ineligible course (e.g. Commerce student searching B.E. Mechanical), the platform does not hide it; it explicitly explains the missing subjects and provides actionable alternative routes (e.g. NIOS open schooling or 3-year polytechnic diploma).

---

## 🧭 Intake Flow: 3 Short Screens

### Screen A — Current Qualification (One Choice)
- **10th / SSLC completed**
- **PUC 1st year** (11th)
- **PUC 2nd year** (12th)
- **PUC completed**
- **Polytechnic Diploma**
- **ITI (Industrial Training)**
- **Bachelor's degree**
- **Master's degree**

### Screen B — Academic Stream, Subjects, Branch or Trade
- **PUC**: Stream selection (`Science`, `Commerce`, `Arts / Humanities`, `Vocational`), followed by exact subject checkboxes and quick presets:
  - *Science*: Physics, Chemistry, Mathematics, Biology, Computer Science, Electronics, Statistics, Other (Presets: PCMB, PCMC, PCME, PCB)
  - *Commerce*: Accountancy, Business Studies, Economics, Mathematics, Computer Science, Statistics, Other (Presets: CEBA, SEBA, MEBA)
  - *Arts*: History, Economics, Political Science, Sociology, Psychology, Geography, Languages, Other (Presets: HEPS, HESP)
- **Diploma**: Exact branch selection (CSE, ISE, Mechanical, Civil, EEE, ECE, Automobile, Pharmacy, Commercial Practice, etc.)
- **ITI**: Exact trade selection (Electrician, Fitter, Welder, Electronics Mechanic, COPA, Draughtsman, Motor Vehicle Mechanic, Turner) and duration (1-Year or 2-Year)
- **Bachelor's**: Undergraduate degree discipline (Engineering, Commerce/BBA, Science Biology, Science Maths, Arts/Humanities)

### Screen C — Student Interests (Ranking Only)
Multi-select interest chips (`Technology`, `Maths`, `Biology & Healthcare`, `Design & Creative`, `Business & Finance`, `Helping People & Social`, `Law & Justice`, `Uniformed Defence & Police`, `Agriculture & Environment`, `Teaching`, `Hospitality & Cooking`, `Machines & Tools`) with a prominent **Skip** button.  
*Rule*: Interests float matching eligible courses to the top and highlight them with a dignified badge. If an interest cannot be met due to subject rules (e.g. Commerce student choosing Biology), the platform displays a dedicated **Eligibility & Alternative Pathways Advisory Banner** explaining why and linking to eligible related pathways.

---

## 📊 Qualification & Subject to Course Mapping Table

The following matrix defines how the recommendation engine maps academic backgrounds to eligible next options:

| Current Academic Qualification & Background | Eligible Immediate Next Pathways | Strictly Excluded / Ineligible Courses | Future Progression Steps (Postgraduate / Advanced) |
| :--- | :--- | :--- | :--- |
| **Class 10 / SSLC Completed** | • PUC Science (PCMB, PCMC, PCME, PCMS)<br>• PUC Commerce (CEBA, SEBA, MEBA)<br>• PUC Arts (HEPS, HESP, HEGE)<br>• Polytechnic Diploma (all 20 Karnataka branches: CSE, ISE, Mech, Civil, EEE, ECE, Auto, etc.)<br>• ITI Trades (Electrician, Fitter, Welder, COPA, MMV, etc.)<br>• GTTC Tool & Die Making<br>• Paramedical Diplomas (DMLT, X-Ray, Dialysis)<br>• PMKVY Vocational Certifications<br>• Sainik / Navodaya Higher Secondary | Direct B.E./B.Tech, MBBS, BDS, B.Pharm, B.Com, BA, and all Postgraduate degrees (MBA, M.Tech, M.Com) | PUC/Diploma → Bachelor's Degree → Master's Degree → Specialized Career |
| **PUC Science + Mathematics (PCM / PCMC / PCME)** | • B.E. / B.Tech (CSE, ISE, AI/ML, Data Science, ECE, EEE, Mechanical, Civil, etc.)<br>• B.Arch Architecture (with NATA / JEE Paper 2)<br>• B.Sc Pure Science (Physics, Chemistry, Maths at IISc / Universities)<br>• B.Sc Computer Science / Data Science / Statistics<br>• BCA (Computer Applications)<br>• B.Pharm (allowed under PCI rules with PCM)<br>• NDA (Air Force & Navy Wings)<br>• Open degrees (Law BA/BBA LLB, Design B.Des, Hotel Management BHM) | MBBS, BDS, BAMS, BHMS, B.Sc Nursing, B.Sc Agriculture, BVSc Veterinary, B.Sc Biotechnology / Microbiology (require Biology in PU) | B.E. → M.Tech / MS / Technical R&D<br>B.Sc → M.Sc → Ph.D. / Scientist |
| **PUC Science + Biology (PCB / No Maths)** | • MBBS Medicine (via NEET-UG)<br>• BDS Dental Surgery<br>• BAMS (Ayurveda), BHMS (Homeopathy), BNYS, BUMS<br>• B.Sc Nursing (KEA CET)<br>• B.Pharm / Pharm.D (PCI allows PCB)<br>• BPT (Physiotherapy)<br>• B.Sc Agriculture / Horticulture / Forestry / Sericulture (KEA Practical Test)<br>• BVSc & AH (Veterinary Science)<br>• B.Sc Allied Health Sciences (Lab Tech, Radiology, Optometry)<br>• B.Sc Biotechnology, Microbiology, Biochemistry, Zoology, Botany | B.E. / B.Tech (all engineering branches require Maths under AICTE/KEA), B.Arch (Maths mandatory), NDA Air Force / Naval Wings | MBBS → MD / MS / DM / M.Ch<br>B.Sc Bio → M.Sc Biotech → Clinical Research |
| **PUC Science + PCMB (Both Maths & Biology)** | Union of both PCM and PCB sets:<br>• All Engineering & Technology branches<br>• All Medical, Dental, AYUSH & Healthcare degrees<br>• B.Sc Agriculture, Veterinary, Pure Science, B.Pharm | None from the undergraduate science spectrum | Dual eligibility for both Medical (NEET) and Engineering (KCET) postgraduate trajectories |
| **PUC Commerce (CEBA / SEBA / MEBA / EBAC)** | • B.Com (Regular, Accounting, Finance, Taxation, ACCA, BFSI)<br>• BBA (Business Administration, Business Analytics)<br>• BBM (Business Management)<br>• CA Pathway (ICAI Foundation)<br>• CMA Pathway (ICMAI Foundation)<br>• CS Pathway (ICSI CSEET)<br>• BCA (institutions without mandatory Maths / Commerce Maths)<br>• Integrated Law (5-Year B.Com LL.B, BBA LL.B, B.A. LL.B)<br>• B.Des (Design / Fashion / Interior)<br>• BHM (Hotel Management & Catering)<br>• Uniformed Services (NDA Army Wing, Karnataka Police Constable) | B.E. / B.Tech, MBBS, BDS, BAMS, B.Sc Nursing, B.Pharm, B.Sc Agriculture, B.Sc Biotechnology / Microbiology, IISc BS | B.Com / BBA → MBA / M.Com → Chartered Accountant / CFO / Financial Controller |
| **PUC Arts / Humanities (HEPS / HESP / HEGE)** | • B.A. (History, Economics, Political Science, Sociology, Psychology, English)<br>• B.A. Journalism & Mass Communication<br>• Integrated Law (5-Year B.A. LL.B via CLAT / KSLU)<br>• B.Des (Design / Communication Design via NID/UCEED)<br>• BFA (Bachelor of Fine Arts)<br>• BSW (Bachelor of Social Work)<br>• Integrated B.Ed (4-Year ITEP Teaching)<br>• Hotel Management & Event Management<br>• Civil Services & Government Exam Preparation (UPSC / KPSC)<br>• Karnataka Police Constable, Indian Army Agniveer | Engineering (BE/BTech), Medical (MBBS/BDS), Nursing, Pharmacy, Agriculture, Pure Science degrees | B.A. → M.A. / LL.M / MSW → Civil Services (IAS/KAS) / Public Policy Director |
| **Polytechnic Diploma — Computer Science / ISE** | • Direct Lateral Entry into 2nd Year B.E. Computer Science / Info Science via DCET<br>• Junior Software Developer / Web Developer<br>• Government Junior Engineer (IT / Municipal Corporation)<br>• Cloud & Cybersecurity certifications | Lateral entry into unrelated engineering (e.g. Mechanical/Civil), MBBS, Medical degrees | Diploma CSE → Lateral B.E. CSE → M.Tech / Senior Software Architect |
| **Polytechnic Diploma — Mechanical / Automobile** | • Direct Lateral Entry into 2nd Year B.E. Mechanical / Automobile via DCET<br>• Junior Engineer (PWD, KPTCL, BMTC, KSRTC)<br>• CAD/CAM Draughtsman, CNC Operator, Precision Manufacturing | Lateral entry into CSE/ISE, Medical degrees | Diploma Mech → Lateral B.E. Mech → Senior Design Engineer / Plant Manager |
| **Polytechnic Diploma — Civil / Architecture** | • Direct Lateral Entry into 2nd Year B.E. Civil Engineering via DCET<br>• Junior Engineer (PWD, Irrigation, BBMP, BDA)<br>• Site Supervisor, Quantity Surveyor, Structural Draughtsman | Lateral entry into CSE/Mechanical, Medical degrees | Diploma Civil → Lateral B.E. Civil → Licensed Structural Engineer / Contractor |
| **ITI Trades — Electrician (2-Year)** | • Direct Lateral Entry into 2nd Year Polytechnic Diploma in EEE (DTE Karnataka)<br>• National Apprenticeship Training (NAPS in BESCOM, KPTCL, BHEL, Railways)<br>• Licensed Electrical Wireman / Contractor<br>• BESCOM / KPTCL Junior Lineman / Station Attendant | Direct entry to B.E. degree (must complete 2nd year Diploma first), MBBS | ITI Electrician → Lateral Diploma EEE → DCET → B.E. EEE → Executive Engineer |
| **ITI Trades — Fitter / Turner / Machinist** | • Direct Lateral Entry into 2nd Year Polytechnic Diploma in Mechanical (DTE Karnataka)<br>• NAPS Apprenticeship in HAL, BEML, ISRO, Toyota<br>• Machinist / CNC Operator / Maintenance Technician | Direct entry to B.E. degree | ITI Fitter → Lateral Diploma Mech → DCET → B.E. Mech → Plant Head |
| **Bachelor's Degree Completed** | • MBA (Master of Business Administration via PGCET / CAT / KMAT)<br>• M.Com (for Commerce graduates)<br>• M.Tech (for B.E./B.Tech graduates via GATE / PGCET)<br>• M.Sc / M.A. / LL.M / MSW<br>• UPSC Civil Services (IAS, IPS, IFS) & KPSC KAS Gazetted Probationers<br>• Banking PO (IBPS, SBI), SSC CGL Exams | Undergraduate certificates/diplomas intended for school leavers | Master's Degree → Ph.D. / Corporate C-Suite / Civil Service Leadership |

---

## 🛠️ Pathway Database Schema

The database resides in `data/courses.json` and is bundled for 100% offline support into `js/fallback-data.js`. Each entry adheres to the following structured schema:

```json
{
  "id": "be-btech-cse",
  "name": "B.E. Computer Science & Engineering",
  "nameKn": "ಬಿ.ಇ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ & ಇಂಜಿನಿಯರಿಂಗ್",
  "educationLevel": "undergraduate",
  "eligibleAfter": ["puc_completed", "puc_2nd"],
  "allowedStreams": ["science"],
  "requiredSubjects": ["physics", "mathematics", "chemistry"],
  "requiresMaths": true,
  "requiresBiology": false,
  "minimumQualification": "Pass in 2nd PUC with 45% aggregate in Physics, Mathematics and Chemistry/CS",
  "duration": "4 Years (8 Semesters)",
  "durationKn": "೪ ವರ್ಷಗಳು (೮ ಸೆಮಿಸ್ಟರ್‌ಗಳು)",
  "category": "study",
  "pathGroup": "study",
  "pathGroupKn": "ಅಧ್ಯಯನ ಮಾರ್ಗಗಳು",
  "entranceExam": "KCET (KEA) / COMEDK UGET / JEE Main",
  "entranceExamKn": "ಕೆಸಿಇಟಿ (KEA) / ಕಾಮೆಡ್-ಕೆ / ಜೆಇಇ ಮೇನ್",
  "eligibilityExplanation": "Requires 10+2 with Physics, Mathematics and Chemistry/CS. Mandated by AICTE and KEA.",
  "eligibilityExplanationKn": "AICTE ಮತ್ತು KEA ನಿಯಮಗಳಂತೆ ಪಿಯುಸಿಯಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ, ಗಣಿತ ಕಡ್ಡಾಯ.",
  "demandTag": "high-demand",
  "demandReason": "Software development, cloud systems, and AI engineering continue to be primary technology employers in Karnataka.",
  "demandReasonKn": "ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ಐಟಿ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ವಲಯಗಳಲ್ಲಿ ಉನ್ನತ ಉದ್ಯೋಗಾವಕಾಶಗಳಿವೆ.",
  "smallFeeNote": {
    "govtText": "₹28,000 to ₹42,000/year (KEA Govt Quota)",
    "govtTextKn": "₹೨೮,೦೦೦ - ₹೪೨,೦೦೦/ವರ್ಷ (ಸರ್ಕಾರಿ ಕೋಟಾ)",
    "privateText": "₹1,50,000 to ₹2,80,000/year (Management Quota)",
    "privateTextKn": "₹೧,೫೦,೦೦೦ - ₹೨,೮೦,೦೦೦/ವರ್ಷ (ಖಾಸಗಿ ಕೋಟಾ)"
  },
  "verifyFlag": true,
  "lastVerified": "October 2025",
  "source": "KEA KCET Information Bulletin & AICTE Approval Process Handbook",
  "officialPortal": {
    "name": "Karnataka Examinations Authority (KEA)",
    "url": "https://cetonline.karnataka.gov.in/kea/"
  },
  "careerOptions": ["Software Engineer", "Systems Architect", "Cloud Engineer", "Cybersecurity Analyst"],
  "higherStudyOptions": "M.Tech in CSE / AI / Cloud (GATE/PGCET), MS abroad, or MBA (CAT/PGCET)",
  "futurePathways": "Software Engineer → Tech Lead → Engineering Manager → Chief Technology Officer (CTO)"
}
```

---

## ➕ How to Add a New Course or Rule

### 1. Adding a New Course Record
1. Open `data/courses.json`.
2. Append a new JSON object following the schema above.
3. Ensure the following mandatory properties are set:
   - `id`: unique kebab-case identifier (e.g. `bsc-data-science`).
   - `name` and `nameKn`: English and natural Kannada title.
   - `educationLevel`: `'certificate'` | `'diploma'` | `'undergraduate'` | `'postgraduate'` | `'job'`.
   - `allowedStreams`: array of allowed streams (e.g. `["science"]` or `["commerce", "arts"]`).
   - `requiresMaths` / `requiresBiology`: boolean flags for subject prerequisites.
   - `verifyFlag`: boolean (`true` if subject to annual university / entrance exam variation).
   - `lastVerified` and `source`: official governing council or gazette reference.
4. Run the data bundler:
   ```bash
   npm run bundle-data
   ```

### 2. Adding an Academic Rule in the Engine
1. Open `js/engine.js`.
2. Locate the `PathwayEngine.evaluateEligibility(course, student)` function.
3. Rules are partitioned cleanly:
   - **Rule 0**: Postgraduate Separation (`if (course.educationLevel === 'postgraduate')`)
   - **Rule 1**: After 10th / SSLC (`if (is10th)`)
   - **Rule 2**: After ITI Trade Specifics (`if (isITI)`)
   - **Rule 3**: After Diploma Branch Specifics (`if (isDiploma)`)
   - **Rule 4**: After Bachelor's Degree (`if (isBachelor)`)
   - **Rule 5**: After PUC (`if (isPUC)`) — sub-divided into Commerce (5A), Arts (5B), and Science (5C).
4. Add your constraint and return an eligibility result:
   ```javascript
   if (condition) {
     return {
       eligible: true,
       isFutureStep: false,
       reason: 'English explanation of why student qualifies under official rules.',
       reasonKn: 'ಕನ್ನಡದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿ ಅರ್ಹರಾಗಲು ಕಾರಣವಾದ ನಿಯಮದ ವಿವರಣೆ.'
     };
   }
   ```
5. Add a corresponding test in `test-pathway-engine.js` and run:
   ```bash
   npm test
   ```

---

## 🧪 Automated Test Suite Results

The project includes two automated test suites executed via `npm test`:

```bash
> next-step-karnataka@1.0.0 test
> node test-pathway-engine.js && node test-eligibility.js
```

### Suite 1: Pathway Engine Comprehensive Test Suite (`test-pathway-engine.js`)
- **Test 1: PUC Commerce (Any subjects)**: 16 assertions
  - Verified: No B.E./B.Tech CSE, no Mechanical, no MBBS, no BDS, no BAMS, no B.Sc Nursing, no B.Pharm, no B.Sc Agriculture, no B.Sc Biotechnology.
  - Verified: B.Com, BBA, CA, CMA, CS, Law (BA LLB) are eligible.
  - Verified: MBA is strictly separated from immediate options and placed into Future Steps.
- **Test 2: PUC Arts / Humanities**: 8 assertions
  - Verified: No engineering, no medical, no pharmacy, no pure science.
  - Verified: BA Liberal Arts, Law (BA LLB), Journalism are eligible. MBA is not immediate.
- **Test 3: PUC Science PCM (Maths=true, Bio=false)**: 8 assertions
  - Verified: Engineering (BE CSE, BE ECE), Architecture, B.Pharm (PCI PCM rule) shown.
  - Verified: MBBS, BDS, Nursing, B.Sc Biotechnology NOT shown without Biology.
- **Test 4: PUC Science PCB (Maths=false, Bio=true)**: 10 assertions
  - Verified: MBBS, BDS Dental, BAMS Ayurveda, Nursing, Agriculture, Biotechnology, B.Pharm shown.
  - Verified: BE CSE, BE Mechanical, Architecture NOT shown without Mathematics.
- **Test 5: PUC Science PCMB (Both Maths & Biology)**: 4 assertions
  - Verified: Both Engineering and Medical/Nursing/Pharmacy spectrums shown.
- **Test 6: Commerce Student with Biotechnology Interest**: 3 assertions
  - Verified: B.Sc Biotechnology is NOT in eligible list.
  - Verified: Explanatory mismatch advice banner is generated with eligible alternatives (Healthcare BBA, etc.).
- **Test 7: Diploma CSE Branch**: 4 assertions
  - Verified: Lateral B.E. CSE/ISE via DCET shown; unrelated Mechanical/Civil BE and MBBS NOT shown.
- **Test 8: ITI Electrician Trade**: 4 assertions
  - Verified: Direct lateral entry to 2nd year Diploma in EEE shown; NAPS Apprenticeship shown; direct B.E. NOT shown.
- **Test 9: Class 10 / SSLC**: 19 assertions
  - Verified: All PU streams, all 20 Polytechnic branches, all 13 ITI trades, GTTC, Paramedical appear. No direct B.E. or MBA.
- **Test 10: Strict Postgrad Guard for 10th and PUC**: 4 assertions
  - Verified: 10th or PUC student NEVER receives postgraduate courses as immediate options.
  - Verified: Bachelor's degree holder DOES receive MBA, M.Com, M.Tech as immediate postgraduate options.
- **Test 11: Ineligible Course Search & Advice Evaluation**: 3 assertions
  - Verified: Commerce student searching B.E. Mechanical returns `status-ineligible`, explains missing PCM subjects, and provides actionable NIOS/Polytechnic bridge guidance.

**Result: 84 / 84 Passed (0 Failed)**

### Suite 2: Eligibility Rules Engine Suite (`test-eligibility.js`)
- Tested all 6 background profiles across 86 individual criteria.
**Result: 86 / 86 Passed (0 Failed)**

**Total Test Coverage: 170 Passed, 0 Failed (100% Pass Rate)**

---

## 📋 Pre-Publishing Manual Verification Checklist

Before publishing new admission cycles or promotional materials, the following statutory rules should be reviewed against current gazettes:

| Authority / Governing Body | Rule / Qualification Boundary | Notes to Verify Manually |
| :--- | :--- | :--- |
| **Pharmacy Council of India (PCI)** | B.Pharm Eligibility | Verify whether the university or state KCET requires 45% or 50% in PCM or PCB, and check if Open Schooling (NIOS) candidates continue to be accepted by state colleges. |
| **National Medical Commission (NMC)** | NEET-UG / MBBS Eligibility | Confirm current NMC regulations on candidates who studied Biology/Biotechnology as an additional subject after 12th. |
| **All India Council for Technical Education (AICTE)** | B.E. / B.Tech Minimum Entry Criteria | Review AICTE Approval Process Handbook Table 1.1 for optional subject relaxations (Physics + Mathematics + one of 14 subjects). |
| **Department of Technical Education (DTE) Karnataka** | Lateral Entry to Diploma from 2-Year ITI | Check the annual DTE circular on approved Trade-to-Diploma branch mapping and whether bridge mathematics course examinations are required. |
| **Karnataka Examinations Authority (KEA)** | DCET Lateral Entry to 2nd Year B.E. | Verify quota percentages (normally 10% supernumerary seats) and branch eligibility matrix for diploma holders entering autonomous engineering colleges. |
| **Bar Council of India (BCI)** | 5-Year Integrated Law (BA LLB / BBA LLB) | Confirm maximum age limits (currently withdrawn) and minimum marks criteria (45% for General, 40% for SC/ST). |
| **Indian Nursing Council (INC)** | B.Sc Nursing Admission | Confirm mandatory requirement of KEA KCET Nursing rank test and minimum 45% in PCB + English. |
| **University Grants Commission (UGC) / NEP 2020** | 4-Year Multidisciplinary Undergraduate Degrees | Verify whether state universities permit multiple entry and exit points (Certificate at 1 yr, Diploma at 2 yrs, Degree at 3 yrs, Honours with Research at 4 yrs). |

---

## 💻 Running Locally

```bash
# 1. Run the local development server (Node.js standard library, zero dependencies)
node server.js
# Or
npm start

# 2. Open in your browser:
http://localhost:3000

# 3. Run all automated tests:
npm test

# 4. Re-bundle data files after editing courses.json or platforms.json:
npm run bundle-data
```
