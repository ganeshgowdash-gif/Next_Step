/**
 * Next Step Karnataka - Interest Quiz Engine
 * Interactive 10-Question Career Assessment with Stream Matching
 */

const QuizEngine = {
  currentQuestionIndex: 0,
  userAnswers: {}, // { questionIndex: optionIndex }
  scores: {
    engineering_tech: 0,
    medical_biology: 0,
    commerce_finance: 0,
    humanities_law_civil: 0,
    hands_on_vocational: 0,
    creative_design: 0
  },

  categoryProfiles: {
    engineering_tech: {
      titleEn: "Engineering, Software & Technology",
      titleKn: "ಇಂಜಿನಿಯರಿಂಗ್, ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ",
      badge: "High Tech & Innovation",
      icon: "💻",
      pathAfter10thEn: "PU Science (PCMC / PCME) OR Polytechnic Diploma in CS / E&C (DTE Karnataka)",
      pathAfter10thKn: "ಪಿಯು ಸೈನ್ಸ್ (PCMC / PCME) ಅಥವಾ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ಇನ್ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ (DTE)",
      pathAfter12thEn: "B.E. / B.Tech Computer Science, AI/ML, ECE (via KCET) OR BCA / B.Sc Data Science",
      pathAfter12thKn: "ಬಿ.ಇ / ಬಿ.ಟೆಕ್ ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್, AI/ML (KCET ಮೂಲಕ) ಅಥವಾ BCA",
      reasonEn: "You possess strong logical problem-solving abilities and a genuine passion for understanding how digital and technical systems work. Bengaluru's booming tech ecosystem offers thousands of high-growth roles in software, robotics, and cyber systems.",
      reasonKn: "ನಿಮಗೆ ತಾರ್ಕಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ಬಿಡಿಸುವುದು ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ತಂತ್ರಜ್ಞಾನ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ಅರಿಯುವ ಆಸಕ್ತಿ ಅಪಾರವಾಗಿದೆ. ಬೆಂಗಳೂರಿನ ಐಟಿ ಕ್ಷೇತ್ರದಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಉದ್ಯೋಗಾವಕಾಶಗಳಿವೆ.",
      matchingCourseIds: ["be-btech-cse", "pu-science-pcmc", "bca-computer-applications", "diploma-engineering-polytechnic"]
    },
    medical_biology: {
      titleEn: "Medicine, Healthcare & Life Sciences",
      titleKn: "ವೈದ್ಯಕೀಯ, ಆರೋಗ್ಯ ಮತ್ತು ಜೀವ ವಿಜ್ಞಾನ",
      badge: "Compassion & Healing",
      icon: "🩺",
      pathAfter10thEn: "PU Science (PCMB - Physics, Chemistry, Maths, Biology) OR Paramedical Diploma",
      pathAfter10thKn: "ಪಿಯು ಸೈನ್ಸ್ (PCMB) ಅಥವಾ ಪ್ಯಾರಾಮೆಡಿಕಲ್ ಡಿಪ್ಲೊಮಾ (DMLT/ಡಯಾಲಿಸಿಸ್)",
      pathAfter12thEn: "MBBS, BDS, BAMS (via NEET-UG), B.Sc Nursing, B.Pharm, OR B.Sc Agriculture (KCET)",
      pathAfter12thKn: "ಎಂಬಿಬಿಎಸ್, ಆಯುರ್ವೇದ (BAMS - NEET ಮೂಲಕ), ಬಿಎಸ್ಸಿ ನರ್ಸಿಂಗ್, ಬಿ.ಫಾರ್ಮ್ ಅಥವಾ ಬಿಎಸ್ಸಿ ಕೃಷಿ (KCET)",
      reasonEn: "You have a natural fascination with living systems, biology, and helping people in need. Careers in medicine and healthcare provide unmatched societal respect, global mobility, and lifetime fulfillment.",
      reasonKn: "ಮಾನವ ದೇಹ, ಜೀವಿಗಳು ಮತ್ತು ರೋಗಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡಿ ಸೇವೆ ಮಾಡುವ ಸಹಜ ಕರುಣೆ ಮತ್ತು ಆಸಕ್ತಿ ನಿಮ್ಮಲ್ಲಿದೆ. ವೈದ್ಯಕೀಯ ವೃತ್ತಿಯು ಸಮಾಜದಲ್ಲಿ ಅತ್ಯುನ್ನತ ಗೌರವ ತರುತ್ತದೆ.",
      matchingCourseIds: ["mbbs-medicine", "pu-science-pcmb", "bsc-nursing", "b-pharm-pharmacy", "bsc-agriculture-farm-science"]
    },
    commerce_finance: {
      titleEn: "Commerce, Banking & Corporate Business",
      titleKn: "ವಾಣಿಜ್ಯ, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಹಣಕಾಸು",
      badge: "Finance & Wealth",
      icon: "📊",
      pathAfter10thEn: "PU Commerce (CEBA - Comp Sci, Econ, Biz, Accountancy OR SEBA)",
      pathAfter10thKn: "ಪಿಯು ಕಾಮರ್ಸ್ (CEBA / SEBA / EBAC)",
      pathAfter12thEn: "B.Com with CA Foundation (ICAI), BBA, FinTech, Investment Banking, OR Corporate Law",
      pathAfter12thKn: "ಬಿಕಾಂ ಜೊತೆಗೆ ಸಿಎ (CA) ಪರೀಕ್ಷೆ, ಬಿಬಿಎ (BBA), ಬ್ಯಾಂಕಿಂಗ್ PO ಅಥವಾ ಕಾರ್ಪೊರೇಟ್ ವಕಾಲತ್ತು",
      reasonEn: "You enjoy calculating financial outcomes, organizing business operations, and understanding how companies create profit and economic value. Great avenue for high-earning CA, corporate leadership, and banking careers.",
      reasonKn: "ಹಣಕಾಸಿನ ಲೆಕ್ಕಾಚಾರ, ವ್ಯಾಪಾರ ತಂತ್ರಗಳು ಮತ್ತು ಕಂಪನಿಗಳ ನಿರ್ವಹಣೆಯಲ್ಲಿ ನಿಮಗೆ ಸಹಜ ಆಸಕ್ತಿಯಿದೆ. ಸಿಎ (CA), ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆಗೆ ಇದು ಅತ್ಯುತ್ತಮ ಹಾದಿ.",
      matchingCourseIds: ["pu-commerce-ceba", "bcom-finance-ca", "bba-business-administration"]
    },
    humanities_law_civil: {
      titleEn: "Law, Civil Services (IAS/KAS) & Public Impact",
      titleKn: "ಕಾನೂನು, ನಾಗರಿಕ ಸೇವೆ (IAS/KAS) ಮತ್ತು ಸಮಾಜ ಸುಧಾರಣೆ",
      badge: "Justice & Leadership",
      icon: "⚖️",
      pathAfter10thEn: "PU Arts (HEPS - History, Economics, Pol Science, Sociology) OR Science/Commerce",
      pathAfter10thKn: "ಪಿಯು ಕಲಾ ವಿಭಾಗ (HEPS / HEGP) ಅಥವಾ ಕಾಮರ್ಸ್",
      pathAfter12thEn: "5-Year Integrated Law (B.A. LL.B. at NLSIU / KSLU), B.A. with Civil Service Prep, Journalism",
      pathAfter12thKn: "೫ ವರ್ಷಗಳ ಕಾನೂನು ಪದವಿ (BA LLB - NLSIU / KSLU), ಬಿಎ ಪದವಿ ಜೊತೆಗೆ IAS/KAS ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆ",
      reasonEn: "You are passionate about speaking up for truth, understanding society and history, and leading civic change. Karnataka has prestigious avenues like NLSIU Bengaluru and strong state coaching for KAS / PSI examinations.",
      reasonKn: "ನ್ಯಾಯ, ಸಮಾಜ ಸುಧಾರಣೆ, ಚರ್ಚೆ ಮತ್ತು ನಾಯಕತ್ವದಲ್ಲಿ ನಿಮಗೆ ಅತೀವ ಆಸಕ್ತಿಯಿದೆ. ವಕೀಲ ವೃತ್ತಿ, ನ್ಯಾಯಾಧೀಶರ ಹುದ್ದೆ ಅಥವಾ ಕೆಎಎಸ್/ಐಎಎಸ್ ಅಧಿಕಾರಿಯಾಗಲು ಇದು ರಹದಾರಿ.",
      matchingCourseIds: ["law-integrated-llb", "pu-arts-heps", "defence-nda-uniformed-services"]
    },
    hands_on_vocational: {
      titleEn: "Polytechnic, High-Tech Trades & Rapid Employment",
      titleKn: "ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ, ಕೌಶಲ್ಯ ಮತ್ತು ಶೀಘ್ರ ಉದ್ಯೋಗ",
      badge: "Practical Skills & Self-Reliance",
      icon: "🛠️",
      pathAfter10thEn: "3-Year Polytechnic Diploma (Mechanical, Civil, Auto) OR ITI Trades (Electrician, Fitter) OR GTTC",
      pathAfter10thKn: "೩ ವರ್ಷದ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ, ಸರ್ಕಾರಿ ಐಟಿಐ (ಎಲೆಕ್ಟ್ರಿಷಿಯನ್/ಫಿಟ್ಟರ್) ಅಥವಾ GTTC ಟೂಲ್ ಮೇಕಿಂಗ್",
      pathAfter12thEn: "Lateral Entry to 2nd year B.E. via DCET, Indian Railways (Technician/ALP), Defence / BESCOM",
      pathAfter12thKn: "DCET ಮೂಲಕ ನೇರವಾಗಿ ಇಂಜಿನಿಯರಿಂಗ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ, ರೈಲ್ವೆ ಅಥವಾ ಬೆಸ್ಕಾಂ ತಾಂತ್ರಿಕ ಹುದ್ದೆಗಳು",
      reasonEn: "You love practical, tangible work with machines, tools, and real-world mechanisms rather than just memorizing books. Fast-track entry into industries with minimal fees and rapid financial independence.",
      reasonKn: "ಪುಸ್ತಕದ ಕೇವಲ ಥಿಯರಿಗಿಂತ ಯಂತ್ರಗಳು, ಪರಿಕರಗಳು ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಕೆಲಸಗಳಲ್ಲಿ ನಿಮ್ಮ ಕೈಚಳಕ ಅದ್ಭುತವಾಗಿದೆ. ಕಡಿಮೆ ವೆಚ್ಚದಲ್ಲಿ ಬೇಗನೇ ಉದ್ಯೋಗ ಪಡೆದು ಸ್ವಾವಲಂಬಿಯಾಗಲು ಸೂಕ್ತ.",
      matchingCourseIds: ["diploma-engineering-polytechnic", "iti-trades", "gttc-skill-diploma"]
    },
    creative_design: {
      titleEn: "Design, Animation, UI/UX & Creative Media",
      titleKn: "ವಿನ್ಯಾಸ (Design), UI/UX, ಅನಿಮೇಷನ್ ಮತ್ತು ಕಲೆ",
      badge: "Creativity & Visual Arts",
      icon: "🎨",
      pathAfter10thEn: "PU (any stream with fine arts/computer science) OR Commercial Practice Diploma",
      pathAfter10thKn: "ಪಿಯುಸಿ (ಯಾವುದೇ ವಿಭಾಗ) ಅಥವಾ ಕಮರ್ಷಿಯಲ್ ಪ್ರಾಕ್ಟೀಸ್ ಡಿಪ್ಲೊಮಾ",
      pathAfter12thEn: "B.Des (User Interface/UX, Product Design via UCEED/NID), Animation, Hotel Management (BHM Chef)",
      pathAfter12thKn: "ಬಿ.ಡೆಸ್ (ಮೊಬೈಲ್ ಆ್ಯಪ್ UI/UX ಡಿಸೈನ್, ನಿಫ್ಟ್), 3D ಅನಿಮೇಷನ್, ಹೋಟೆಲ್ ಮ್ಯಾನೇಜ್ಮೆಂಟ್ (BHM)",
      reasonEn: "You have an artistic eye for aesthetics, visual layout, and user empathy. Modern digital companies and gaming studios in Bengaluru pay top compensation for skilled UI/UX and visual designers.",
      reasonKn: "ಚಿತ್ರಕಲೆ, ಸೌಂದರ್ಯಪ್ರಜ್ಞೆ ಮತ್ತು ಸೃಜನಶೀಲತೆ ನಿಮ್ಮ ಬಲ. ಬೆಂಗಳೂರಿನ ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಗೇಮಿಂಗ್ ಕಂಪನಿಗಳಲ್ಲಿ UI/UX ಡಿಸೈನರ್‌ಗಳಿಗೆ ಭಾರಿ ಗೌರವ ಮತ್ತು ಸಂಬಳವಿದೆ.",
      matchingCourseIds: ["b-des-design-fashion", "bhm-hotel-management"]
    }
  },

  init() {
    this.renderCurrentQuestion();
    this.bindEvents();
  },

  bindEvents() {
    const prevBtn = document.getElementById('quizPrevBtn');
    const nextBtn = document.getElementById('quizNextBtn');
    const retakeBtn = document.getElementById('quizRetakeBtn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentQuestionIndex > 0) {
          this.currentQuestionIndex--;
          this.renderCurrentQuestion();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const questions = AppData.quiz || [];
        if (this.currentQuestionIndex < questions.length - 1) {
          this.currentQuestionIndex++;
          this.renderCurrentQuestion();
        } else {
          this.calculateAndShowResults();
        }
      });
    }

    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => {
        this.resetQuiz();
      });
    }

    window.addEventListener('languageChanged', () => {
      if (document.getElementById('quizResultBox').style.display === 'block') {
        this.displayResultCards();
      } else {
        this.renderCurrentQuestion();
      }
    });
  },

  renderCurrentQuestion() {
    const questions = AppData.quiz || [];
    if (!questions.length) return;

    const q = questions[this.currentQuestionIndex];
    const isKn = (currentLang === 'kn');

    // Progress Bar
    const progressFill = document.getElementById('quizProgressFill');
    const progressText = document.getElementById('quizProgressText');
    const pct = Math.round(((this.currentQuestionIndex + 1) / questions.length) * 100);
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressText) {
      progressText.textContent = `${getTranslation('quizQuestionOf')} ${this.currentQuestionIndex + 1} ${getTranslation('quizOf')} ${questions.length}`;
    }

    // Question Text
    const qTextEl = document.getElementById('quizQuestionText');
    if (qTextEl) {
      qTextEl.textContent = isKn ? (q.questionKn || q.question) : q.question;
    }

    // Options Container
    const optsContainer = document.getElementById('quizOptionsList');
    if (optsContainer) {
      optsContainer.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        if (this.userAnswers[this.currentQuestionIndex] === idx) {
          btn.classList.add('selected');
        }

        const optText = isKn ? (opt.textKn || opt.text) : opt.text;
        btn.innerHTML = `
          <span class="quiz-opt-letter">${letters[idx]}</span>
          <span class="quiz-opt-text">${optText}</span>
        `;

        btn.addEventListener('click', () => {
          this.userAnswers[this.currentQuestionIndex] = idx;
          // Visual selection
          optsContainer.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');

          // Enable next button
          const nextBtn = document.getElementById('quizNextBtn');
          if (nextBtn) nextBtn.disabled = false;

          // Auto advance after small delay for mobile ease
          setTimeout(() => {
            if (this.currentQuestionIndex < questions.length - 1) {
              this.currentQuestionIndex++;
              this.renderCurrentQuestion();
            } else {
              this.calculateAndShowResults();
            }
          }, 280);
        });

        optsContainer.appendChild(btn);
      });
    }

    // Nav Button states
    const prevBtn = document.getElementById('quizPrevBtn');
    const nextBtn = document.getElementById('quizNextBtn');
    if (prevBtn) {
      prevBtn.style.visibility = (this.currentQuestionIndex === 0) ? 'hidden' : 'visible';
    }
    if (nextBtn) {
      const isLast = (this.currentQuestionIndex === questions.length - 1);
      nextBtn.textContent = isLast ? getTranslation('btnSubmitQuiz') : getTranslation('btnNextQuestion');
      nextBtn.disabled = (this.userAnswers[this.currentQuestionIndex] === undefined);
    }
  },

  calculateAndShowResults() {
    // Reset scores
    Object.keys(this.scores).forEach(k => this.scores[k] = 0);

    const questions = AppData.quiz || [];
    questions.forEach((q, qIdx) => {
      const chosenOptIdx = this.userAnswers[qIdx];
      if (chosenOptIdx !== undefined && q.options[chosenOptIdx]) {
        const scores = q.options[chosenOptIdx].scores || {};
        for (const [cat, pts] of Object.entries(scores)) {
          if (this.scores[cat] !== undefined) {
            this.scores[cat] += pts;
          }
        }
      }
    });

    // Rank categories
    const sortedCategories = Object.keys(this.scores).sort((a, b) => this.scores[b] - this.scores[a]);
    this.topCategories = sortedCategories.slice(0, 3);

    // Hide active questions, show results box
    const activeBox = document.getElementById('quizActiveBox');
    const resultBox = document.getElementById('quizResultBox');
    if (activeBox) activeBox.style.display = 'none';
    if (resultBox) {
      resultBox.style.display = 'block';
      this.displayResultCards();
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  displayResultCards() {
    const isKn = (currentLang === 'kn');
    const container = document.getElementById('quizTop3Container');
    if (!container) return;

    container.innerHTML = '';
    const rankLabelsEn = ["Top Recommended Match (#1)", "Second Best Match (#2)", "Third Strong Match (#3)"];
    const rankLabelsKn = ["ಅತ್ಯುತ್ತಮ ಪ್ರಥಮ ಆಯ್ಕೆ (#೧)", "ದ್ವಿತೀಯ ಅತ್ಯುತ್ತಮ ಆಯ್ಕೆ (#೨)", "ತೃತೀಯ ಪ್ರಬಲ ಆಯ್ಕೆ (#೩)"];
    const rankClasses = ["rank-1", "rank-2", "rank-3"];

    this.topCategories.forEach((catKey, index) => {
      const prof = this.categoryProfiles[catKey];
      if (!prof) return;

      const card = document.createElement('div');
      card.className = 'recommendation-card';

      const rankTitle = isKn ? rankLabelsKn[index] : rankLabelsEn[index];
      const title = isKn ? prof.titleKn : prof.titleEn;
      const reason = isKn ? prof.reasonKn : prof.reasonEn;
      const path10th = isKn ? prof.pathAfter10thKn : prof.pathAfter10thEn;
      const path12th = isKn ? prof.pathAfter12thKn : prof.pathAfter12thEn;

      card.innerHTML = `
        <div class="rec-rank-pill ${rankClasses[index]}">${rankTitle}</div>
        <div class="rec-title">${prof.icon} ${title}</div>
        <div class="rec-reason">${reason}</div>
        <div style="background: var(--bg-surface-elevated); padding: 0.85rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-light); font-size: 0.88rem; display: flex; flex-direction: column; gap: 0.4rem;">
          <div><strong style="color: var(--primary-600);">${isKn ? '೧೦ನೇ ತರಗತಿ ನಂತರ:' : 'After 10th (SSLC):'}</strong> ${path10th}</div>
          <div><strong style="color: var(--accent-emerald);">${isKn ? 'ಪಿಯುಸಿ / ೧೨ನೇ ನಂತರ:' : 'After PU (12th):'}</strong> ${path12th}</div>
        </div>
        <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem; flex-wrap: wrap;">
          <button class="btn-card-details" onclick="QuizEngine.viewMatchedCourses('${catKey}')">
            ${isKn ? 'ಸಂಬಂಧಿತ ಕೋರ್ಸ್‌ಗಳು & ಶುಲ್ಕ ನೋಡಿ' : 'Explore Courses & Fee Table'} →
          </button>
        </div>
      `;

      container.appendChild(card);
    });
  },

  viewMatchedCourses(catKey) {
    const prof = this.categoryProfiles[catKey];
    if (!prof) return;

    // Scroll to fees comparison section and set search filter
    const feesSection = document.getElementById('fees-section');
    if (feesSection) {
      feesSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Set first course in fees dropdown if available
    if (prof.matchingCourseIds && prof.matchingCourseIds.length) {
      const courseSelect = document.getElementById('feeCourseSelect');
      if (courseSelect) {
        courseSelect.value = prof.matchingCourseIds[0];
        courseSelect.dispatchEvent(new Event('change'));
      }
    }
  },

  resetQuiz() {
    this.currentQuestionIndex = 0;
    this.userAnswers = {};
    const activeBox = document.getElementById('quizActiveBox');
    const resultBox = document.getElementById('quizResultBox');
    if (activeBox) activeBox.style.display = 'block';
    if (resultBox) resultBox.style.display = 'none';
    this.renderCurrentQuestion();
    const quizSection = document.getElementById('quiz-section');
    if (quizSection) quizSection.scrollIntoView({ behavior: 'smooth' });
  }
};
