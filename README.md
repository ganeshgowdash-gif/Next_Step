# ಮುಂದಿನ ಹೆಜ್ಜೆ — Next Step Karnataka

> **A Step-by-Step Higher Education & Career Guidance Portal for 10th (SSLC) and Pre-University (11th/12th) Students in Karnataka, India.**

---

## 🌟 Overview & What's New

**Next Step Karnataka** (Kannada: **ಮುಂದಿನ ಹೆಜ್ಜೆ — Mundina Hejje**) has been completely restructured from a single continuous page into an intuitive, **3-Step Decision Flow** with separate URL hash routes, full browser history support, rich course detail pages, verified Karnataka fee data, and authentic real photography.

---

## 🧭 The 3-Step Guided Student Flow

### 1. Step 1: "Where are you now?" (`#/step1`)
- **Focused, distraction-free screen** with a visible progress bar (`Step 1 of 3: 33%`).
- Two large selection cards:
  - **I finished 10th (SSLC)**: Explores PU combinations, 3-Year Polytechnic Diplomas, ITI trades, and GTTC skill courses.
  - **I am studying in / finished PU (12th)**: If selected, an optional stream pill selector appears (**Science**, **Commerce**, **Arts**, or **Any**).
- Student choice is automatically saved to `localStorage`.

### 2. Step 2: "What are your interests?" (`#/step2`)
- Multi-select interactive interest chips:
  - 💻 Computers & Coding
  - 📐 Maths & Logic
  - 🔬 Biology & Medicine
  - 🎨 Drawing & Design
  - 📈 Business & Money
  - 🤝 Helping People & Health
  - ⚖️ Law & Debate
  - 🛡️ Sports & Defence
  - 🌱 Farming & Nature
  - 📚 Teaching & Research
  - 🍳 Cooking & Hospitality
  - 🛠️ Machines & Tools
- Includes a **"Skip this step"** option (showing all available options for their grade).
- Direct link to the **10-question interest assessment quiz** for students who want deeper profiling.

### 3. Step 3: Filtered Results (`#/results`)
- Shows **only the courses matching the student's level and selected interests**.
- Live filters:
  - **Maximum Annual Budget Slider** (from ₹5,000 to ₹25+ Lakhs).
  - **Quick Keyword Filter**.
- Clean cards displaying: course title, duration, eligibility, entrance exam, starting salary badge, fee glimpse (Govt vs Private), and a **"View Course Details & Fees →"** button.
- **"✏️ Change My Answers"** button lets students return to Step 1 or 2 at any point.

---

## 📄 Dedicated Course Detail Pages (`#/course/:id`)

Clicking any course opens a **dedicated full-page view** (not a popup modal):
- **Relevant Real Photography**: Authentic Unsplash photo with photo credit badge and alt text.
- **What You Study & Core Subjects**: Real curriculum topics and practical skills.
- **Jobs & Starting Salary**: Realistic entry-level starting salary range in Karnataka (e.g., ₹6.0 - 18.0 LPA for CSE, ₹7.5 - 12.0 LPA for MBBS).
- **"Is This Right for You?" Checklist**: 4 practical self-assessment bullet points with checkmark icons.
- **Official Fee Comparison Table**: Side-by-side matrix showing Government College, Govt-Aided, Private Quota, and Management Quota fees (per year and total).
- **Source Citation & Portal Link**: Official gazettes cited (KEA, DTE Karnataka, DPUE, NMC) with last updated date.
- **Top Karnataka Institutions**: Premier colleges in Bengaluru, Mysuru, Mangaluru, Hubballi, Belagavi, etc.
- **"← Back to Results"** button returns directly to the student's filtered results list.

---

## 📌 Standalone Pages (Accessible from Top Navigation)

- **`#/fees`**: Complete official Fees Comparison Matrix with budget slider and fee frequency switcher (Per Year vs Total Fee).
- **`#/colleges`**: Karnataka College Directory filterable by district (Bengaluru, Mysuru, Mangaluru, Hubballi, Belagavi, Kalaburagi 371J, Shivamogga, etc.) and institution type (Govt, Aided, Private).
- **`#/scholarships`**: State Scholarship Portal (SSP), Supernumerary Quota (SNQ 100% tuition waiver), Vidyasiri, Raita Vidyanidhi, and KMDC Arivu Loan details.
- **`#/dates`**: Entrance exam schedules for KCET, NEET-UG, COMEDK, DCET, and DTE Polytechnic admissions.
- **`#/quiz`**: 10-Question bilingual interest quiz with weighted career profiling.
- **`#/faq`**: Parents section with reassuring answers on stream changes, low SSLC marks, Polytechnic vs PU, hidden private college costs, and Kannada-medium confidence.

---

## 🖼️ Image Assets & Attributions

All AI-generated images have been removed and replaced with clean vector SVG iconography and authentic, real photography:

| File Path | Description | Attribution / Source |
| :--- | :--- | :--- |
| `assets/logo.svg` | Clean vector app icon (Graduation cap + stepping path) | Custom Vector SVG |
| `assets/images/hero-students.jpg` | Real Indian/college students studying together | Photo by Alexis Brown on Unsplash |
| `assets/images/engineering-tech.jpg` | Software engineering & coding laboratory | Photo by Clément H on Unsplash |
| `assets/images/medical-doctor.jpg` | Doctor in hospital examining clinical charts | Photo by National Cancer Institute on Unsplash |
| `assets/images/nursing-healthcare.jpg` | Healthcare nurse in modern hospital ward | Photo by Hush Naidoo Jade on Unsplash |
| `assets/images/pharmacy-science.jpg` | Laboratory glassware & pharmaceutical testing | Photo by Hans Reniers on Unsplash |
| `assets/images/agriculture-field.jpg` | Agricultural crop field research | Photo by Jesse Gardner on Unsplash |
| `assets/images/commerce-finance.jpg` | Financial analysis documents & calculator | Photo by Scott Graham on Unsplash |
| `assets/images/polytechnic-workshop.jpg` | Precision polytechnic machining workshop | Photo by Science in HD on Unsplash |
| `assets/images/law-justice.jpg` | Law library books and scales of justice | Photo by Giammarco Boscaro on Unsplash |
| `assets/images/design-creative.jpg` | Designer sketching mobile app wireframes | Photo by Med Badr Chemmaoui on Unsplash |
| `assets/images/hotel-culinary.jpg` | Professional culinary chef in commercial kitchen | Photo by Fabrizio Manno on Unsplash |

---

## 🚀 How to Run Locally

### Option 1: Standalone Offline Mode (Zero Setup)
Simply double-click [index.html](file:///c:/Users/user/Downloads/what%20next/index.html). The site runs **100% offline** via [fallback-data.js](file:///c:/Users/user/Downloads/what%20next/js/fallback-data.js) without needing any server.

### Option 2: Using Built-in Node.js Server
```powershell
node server.js
```
Then visit: `http://localhost:3000`

---

## 📝 How to Update Course & Fee Data

1. Edit [courses.json](file:///c:/Users/user/Downloads/what%20next/data/courses.json).
2. Run:
   ```powershell
   npm run bundle-data
   ```
   This automatically synchronizes the offline bundle [fallback-data.js](file:///c:/Users/user/Downloads/what%20next/js/fallback-data.js).

---

## 🌐 Free 1-Click Deployment (Netlify & GitHub Pages)

- **Netlify**: Drag the `what next` folder directly onto [netlify.com](https://www.netlify.com). It goes live in under 60 seconds with free SSL.
- **GitHub Pages**: Push to GitHub, go to **Settings > Pages**, choose `main` branch root, and save.
