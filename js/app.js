/**
 * Next Step Karnataka (ಮುಂದಿನ ಹೆಜ್ಜೆ) - Application Controller & Hash Router
 * Single-Page Architecture with Dedicated Route Screens, 3-Step Guided Flow,
 * Filtered Results, Full Course Detail Pages, and LocalStorage State Persistence.
 */

const App = {
  // User State persisted in localStorage
  userState: {
    level: localStorage.getItem('nextstep_user_level') || 'after_10th', // 'after_10th' or 'after_12th'
    stream: localStorage.getItem('nextstep_user_stream') || 'any',      // 'science', 'commerce', 'arts', 'any'
    interests: JSON.parse(localStorage.getItem('nextstep_user_interests') || '[]'), // array of strings
    maxBudget: 2500000,
    quotaFilter: 'all',
    districtFilter: 'all',
    searchQuery: '',
    skippedInterests: localStorage.getItem('nextstep_user_skipped') === 'true'
  },

  async init() {
    // 1. Initialize Theme
    this.initTheme();

    // 2. Load Data (API with offline fallback)
    await AppData.init();

    // 3. Initialize Language
    setLanguage(currentLang);

    // 4. Initialize Sub-engines
    QuizEngine.init();
    CollegesEngine.init();
    DatesEngine.init();
    FAQsEngine.init();

    // 5. Setup Hash Routing & Global Listeners
    this.setupRouter();
    this.bindGlobalEvents();

    // 6. Navigate to initial route
    this.handleRoute();
  },

  initTheme() {
    const savedTheme = localStorage.getItem('nextstep_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.innerHTML = (theme === 'dark') ? '☀️ <span class="theme-label">Light</span>' : '🌙 <span class="theme-label">Dark</span>';
    }
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = (current === 'dark') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('nextstep_theme', next);

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.innerHTML = (next === 'dark') ? '☀️ <span class="theme-label">Light</span>' : '🌙 <span class="theme-label">Dark</span>';
    }
  },

  setupRouter() {
    window.addEventListener('hashchange', () => {
      this.handleRoute();
    });

    window.addEventListener('languageChanged', () => {
      this.handleRoute();
    });
  },

  bindGlobalEvents() {
    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Language toggle
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const nextLang = (currentLang === 'en') ? 'kn' : 'en';
        setLanguage(nextLang);
      });
    }

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileDrawer.style.display = (mobileDrawer.style.display === 'flex') ? 'none' : 'flex';
      });
    }

    // Close mobile drawer on route click
    document.querySelectorAll('#mobileDrawer a').forEach(a => {
      a.addEventListener('click', () => {
        if (mobileDrawer) mobileDrawer.style.display = 'none';
      });
    });
  },

  saveUserState() {
    localStorage.setItem('nextstep_user_level', this.userState.level);
    localStorage.setItem('nextstep_user_stream', this.userState.stream);
    localStorage.setItem('nextstep_user_interests', JSON.stringify(this.userState.interests));
    localStorage.setItem('nextstep_user_skipped', this.userState.skippedInterests ? 'true' : 'false');
  },

  handleRoute() {
    const rawHash = window.location.hash || '#/step1';
    const route = rawHash.replace(/^#\/?/, '');
    const appContainer = document.getElementById('appView');
    if (!appContainer) return;

    // Update active nav links
    document.querySelectorAll('.nav-link, .mobile-bottom-item').forEach(el => {
      el.classList.remove('active');
      const href = el.getAttribute('href');
      if (href && (href === `#/${route}` || (route.startsWith('step') && href === '#/step1') || (route === 'results' && href === '#/step1'))) {
        el.classList.add('active');
      }
    });

    // Window scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Route matching
    if (route === '' || route === 'step1') {
      this.renderStep1(appContainer);
    } else if (route === 'step2') {
      this.renderStep2(appContainer);
    } else if (route === 'results') {
      this.renderResults(appContainer);
    } else if (route.startsWith('course/')) {
      const courseId = route.split('/')[1];
      this.renderCourseDetail(appContainer, courseId);
    } else if (route === 'fees') {
      this.renderStandaloneFees(appContainer);
    } else if (route === 'colleges') {
      this.renderStandaloneColleges(appContainer);
    } else if (route === 'scholarships') {
      this.renderStandaloneScholarships(appContainer);
    } else if (route === 'dates') {
      this.renderStandaloneDates(appContainer);
    } else if (route === 'quiz') {
      this.renderStandaloneQuiz(appContainer);
    } else if (route === 'faq') {
      this.renderStandaloneFAQ(appContainer);
    } else {
      // Fallback
      window.location.hash = '#/step1';
    }
  },

  // =========================================================================
  // STEP 1: "Where are you now?"
  // =========================================================================
  renderStep1(container) {
    const isKn = (currentLang === 'kn');

    container.innerHTML = `
      <div class="step-flow-wrap">
        <!-- Progress Bar Header -->
        <div class="step-stepper-header">
          <div class="step-stepper-meta">
            <span>${getTranslation('step1Of3')}</span>
            <span class="step-stepper-pill">33%</span>
          </div>
          <div class="step-bar-bg">
            <div class="step-bar-fill" style="width: 33.3%;"></div>
          </div>
        </div>

        <!-- Focused Step 1 Card -->
        <div class="step-view-card">
          <h2 class="step-screen-title">${getTranslation('step1Heading')}</h2>
          <p class="step-screen-desc">${getTranslation('step1Subtitle')}</p>

          <div class="level-cards-grid">
            <!-- 10th Card -->
            <div class="level-select-card ${this.userState.level === 'after_10th' ? 'active' : ''}" id="cardLevel10th">
              <div class="level-card-icon">📘</div>
              <h3 class="level-card-title">${getTranslation('opt10thTitle')}</h3>
              <p class="level-card-desc">${getTranslation('opt10thDesc')}</p>
              <div class="level-check-indicator">✓ Selected</div>
            </div>

            <!-- 12th Card -->
            <div class="level-select-card ${this.userState.level === 'after_12th' ? 'active' : ''}" id="cardLevel12th">
              <div class="level-card-icon">🎓</div>
              <h3 class="level-card-title">${getTranslation('opt12thTitle')}</h3>
              <p class="level-card-desc">${getTranslation('opt12thDesc')}</p>
              <div class="level-check-indicator">✓ Selected</div>
            </div>
          </div>

          <!-- Optional PU Stream Choice (Only visible if 12th is selected) -->
          <div class="stream-sub-panel" id="streamSubPanel" style="display: ${this.userState.level === 'after_12th' ? 'block' : 'none'};">
            <label class="stream-prompt-label">${getTranslation('puStreamPrompt')}</label>
            <div class="stream-pills-row">
              <button type="button" class="stream-pill-btn ${this.userState.stream === 'science' ? 'active' : ''}" data-stream="science">${getTranslation('streamScience')}</button>
              <button type="button" class="stream-pill-btn ${this.userState.stream === 'commerce' ? 'active' : ''}" data-stream="commerce">${getTranslation('streamCommerce')}</button>
              <button type="button" class="stream-pill-btn ${this.userState.stream === 'arts' ? 'active' : ''}" data-stream="arts">${getTranslation('streamArts')}</button>
              <button type="button" class="stream-pill-btn ${this.userState.stream === 'any' ? 'active' : ''}" data-stream="any">${getTranslation('streamAny')}</button>
            </div>
          </div>

          <!-- Action Footer -->
          <div class="step-actions-footer">
            <div style="font-size: 0.85rem; color: var(--text-subtle);">
              ${isKn ? 'ನಿಮ್ಮ ಆಯ್ಕೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಯುತ್ತದೆ' : 'Your choice is automatically saved.'}
            </div>
            <button type="button" class="btn-step-next" id="btnStep1Continue">
              ${getTranslation('btnContinueToInterests')} →
            </button>
          </div>
        </div>
      </div>
    `;

    // Bind Card Clicks
    const card10 = document.getElementById('cardLevel10th');
    const card12 = document.getElementById('cardLevel12th');
    const streamPanel = document.getElementById('streamSubPanel');

    if (card10) {
      card10.addEventListener('click', () => {
        this.userState.level = 'after_10th';
        card10.classList.add('active');
        if (card12) card12.classList.remove('active');
        if (streamPanel) streamPanel.style.display = 'none';
        this.saveUserState();
      });
    }

    if (card12) {
      card12.addEventListener('click', () => {
        this.userState.level = 'after_12th';
        card12.classList.add('active');
        if (card10) card10.classList.remove('active');
        if (streamPanel) streamPanel.style.display = 'block';
        this.saveUserState();
      });
    }

    // Stream Pill buttons
    document.querySelectorAll('.stream-pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.stream-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.userState.stream = btn.getAttribute('data-stream');
        this.saveUserState();
      });
    });

    // Continue to Step 2
    const btnContinue = document.getElementById('btnStep1Continue');
    if (btnContinue) {
      btnContinue.addEventListener('click', () => {
        this.saveUserState();
        window.location.hash = '#/step2';
      });
    }
  },

  // =========================================================================
  // STEP 2: "What are your interests?"
  // =========================================================================
  renderStep2(container) {
    const isKn = (currentLang === 'kn');

    const chipsData = [
      { id: 'computers', labelKey: 'chipComputers' },
      { id: 'maths', labelKey: 'chipMaths' },
      { id: 'biology', labelKey: 'chipBiology' },
      { id: 'drawing-design', labelKey: 'chipDesign' },
      { id: 'business', labelKey: 'chipBusiness' },
      { id: 'helping-people', labelKey: 'chipHelping' },
      { id: 'law', labelKey: 'chipLaw' },
      { id: 'sports-defence', labelKey: 'chipDefence' },
      { id: 'farming', labelKey: 'chipFarming' },
      { id: 'teaching', labelKey: 'chipTeaching' },
      { id: 'cooking', labelKey: 'chipCooking' },
      { id: 'machines', labelKey: 'chipMachines' }
    ];

    container.innerHTML = `
      <div class="step-flow-wrap">
        <!-- Progress Bar Header -->
        <div class="step-stepper-header">
          <div class="step-stepper-meta">
            <span>${getTranslation('step2Of3')}</span>
            <span class="step-stepper-pill">66%</span>
          </div>
          <div class="step-bar-bg">
            <div class="step-bar-fill" style="width: 66.6%;"></div>
          </div>
        </div>

        <!-- Focused Step 2 Card -->
        <div class="step-view-card">
          <h2 class="step-screen-title">${getTranslation('step2Heading')}</h2>
          <p class="step-screen-desc">${getTranslation('step2Subtitle')}</p>

          <!-- Chips Grid -->
          <div class="interest-chips-grid" id="interestChipsContainer">
            ${chipsData.map(c => {
              const isSelected = this.userState.interests.includes(c.id);
              return `
                <button type="button" class="interest-chip-btn ${isSelected ? 'selected' : ''}" data-chip-id="${c.id}">
                  <span>${isSelected ? '✓' : '+'}</span>
                  <span>${getTranslation(c.labelKey)}</span>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Quiz Link for unsure students -->
          <div style="background: var(--bg-surface-subtle); padding: 1rem 1.25rem; border-radius: var(--radius-lg); margin-bottom: 2rem; border-left: 4px solid var(--accent-amber);">
            <a href="#/quiz" style="font-weight: 700; color: var(--accent-amber-dark); text-decoration: none; display: flex; align-items: center; gap: 0.5rem;">
              <span>🎯</span>
              <span>${getTranslation('linkTakeQuiz')}</span>
            </a>
          </div>

          <!-- Action Footer -->
          <div class="step-actions-footer">
            <div style="display: flex; gap: 0.75rem; align-items: center;">
              <a href="#/step1" class="btn-secondary-outline" style="padding: 0.65rem 1.2rem;">
                ${getTranslation('btnBack')}
              </a>
              <button type="button" class="btn-step-skip" id="btnSkipInterests">
                ${getTranslation('btnSkipStep')}
              </button>
            </div>

            <button type="button" class="btn-step-next" id="btnStep2Submit">
              ${getTranslation('btnViewResults')} →
            </button>
          </div>
        </div>
      </div>
    `;

    // Chip Toggle Click
    document.querySelectorAll('.interest-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const chipId = btn.getAttribute('data-chip-id');
        const idx = this.userState.interests.indexOf(chipId);
        if (idx > -1) {
          this.userState.interests.splice(idx, 1);
          btn.classList.remove('selected');
          btn.querySelector('span').textContent = '+';
        } else {
          this.userState.interests.push(chipId);
          btn.classList.add('selected');
          btn.querySelector('span').textContent = '✓';
        }
        this.userState.skippedInterests = false;
        this.saveUserState();
      });
    });

    // Skip Button
    const skipBtn = document.getElementById('btnSkipInterests');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        this.userState.interests = [];
        this.userState.skippedInterests = true;
        this.saveUserState();
        window.location.hash = '#/results';
      });
    }

    // View Results Button
    const submitBtn = document.getElementById('btnStep2Submit');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        this.userState.skippedInterests = false;
        this.saveUserState();
        window.location.hash = '#/results';
      });
    }
  },

  // =========================================================================
  // STEP 3: "Matching Results & Filters"
  // =========================================================================
  renderResults(container) {
    const isKn = (currentLang === 'kn');
    const allCourses = AppData.courses || [];

    // Filter courses matching level and interests
    const userLevel = this.userState.level; // 'after_10th' or 'after_12th'
    const userInterests = this.userState.interests || [];
    const hasInterests = (!this.userState.skippedInterests && userInterests.length > 0);

    const levelFiltered = allCourses.filter(c => c.level === userLevel);

    const matchedCourses = levelFiltered.filter(c => {
      // 1. If interests were chosen, check if course matches any selected interest tag
      if (hasInterests) {
        const courseTags = c.interestTags || [];
        const hasTagMatch = userInterests.some(t => courseTags.includes(t));
        if (!hasTagMatch) return false;
      }

      // 2. Budget filter
      if (this.userState.maxBudget < 2500000) {
        const minFee = c.feeStructure ? c.feeStructure.govtYearly : 0;
        if (minFee > this.userState.maxBudget) return false;
      }

      // 3. Search query filter
      if (this.userState.searchQuery) {
        const q = this.userState.searchQuery.toLowerCase();
        const searchable = `${c.name} ${c.nameKn || ''} ${c.careerScope.join(' ')} ${c.overview}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });

    const levelLabel = (userLevel === 'after_10th') 
      ? (isKn ? '೧೦ನೇ ತರಗತಿ ನಂತರ' : 'After 10th (SSLC)') 
      : (isKn ? 'ಪಿಯುಸಿ / ೧೨ನೇ ನಂತರ' : 'After PU / 12th');

    container.innerHTML = `
      <div class="step-flow-wrap" style="max-width: 1100px;">
        <!-- Stepper Progress Header -->
        <div class="step-stepper-header">
          <div class="step-stepper-meta">
            <span>${getTranslation('step3Of3')}</span>
            <span class="step-stepper-pill">100%</span>
          </div>
          <div class="step-bar-bg">
            <div class="step-bar-fill" style="width: 100%;"></div>
          </div>
        </div>

        <!-- Summary & Change Answers Bar -->
        <div class="results-summary-strip">
          <div>
            <h2 style="font-size: 1.45rem; font-weight: 800; margin-bottom: 0.35rem;">
              ${getTranslation('resultsHeading')} (${matchedCourses.length})
            </h2>
            <div class="results-badge-group">
              <span class="step-stepper-pill">🎓 ${levelLabel}</span>
              ${hasInterests 
                ? userInterests.map(i => `<span class="pill-course">✨ ${i}</span>`).join('') 
                : `<span class="pill-course">${isKn ? 'ಎಲ್ಲಾ ಆಸಕ್ತಿಗಳು' : 'All Topics'}</span>`}
            </div>
          </div>

          <a href="#/step1" class="btn-secondary-outline" style="font-size: 0.88rem; padding: 0.6rem 1.1rem;">
            ${getTranslation('btnChangeAnswers')}
          </a>
        </div>

        <!-- Interactive Filter Panel -->
        <div class="results-filter-panel">
          <!-- Budget Slider -->
          <div class="filter-group">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <label class="filter-label" for="resultsBudgetSlider">
                <span>💰</span> <span>${getTranslation('filterMaxBudget')}</span>
              </label>
              <span class="slider-val-display" id="resultsBudgetVal">
                ${this.userState.maxBudget >= 2500000 ? (isKn ? 'ಯಾವುದೇ ಬಜೆಟ್' : 'Any Budget') : FeesEngine.formatINR(this.userState.maxBudget)}
              </span>
            </div>
            <input 
              type="range" 
              id="resultsBudgetSlider" 
              class="filter-slider" 
              min="5000" 
              max="2500000" 
              step="25000" 
              value="${this.userState.maxBudget}"
            >
          </div>

          <!-- Quick Search in Results -->
          <div class="filter-group">
            <label class="filter-label" for="resultsSearchInput">
              <span>🔍</span> <span>Quick Filter:</span>
            </label>
            <input 
              type="text" 
              id="resultsSearchInput" 
              class="filter-select" 
              placeholder="Search keyword (e.g. AI, doctor, railway)..."
              value="${this.userState.searchQuery}"
            >
          </div>
        </div>

        <!-- Results Grid -->
        ${matchedCourses.length === 0 ? `
          <div style="text-align: center; padding: 4rem 1.5rem; background: var(--bg-surface-elevated); border-radius: var(--radius-xl); border: 1px solid var(--border-light); margin-bottom: 2rem;">
            <div style="font-size: 2.5rem; margin-bottom: 1rem;">🔍</div>
            <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 1.5rem;">
              ${getTranslation('noResultsFound')}
            </p>
            <button type="button" class="btn-primary-quiz" onclick="App.resetFilters()">
              Reset Filters
            </button>
          </div>
        ` : `
          <div class="courses-grid" style="margin-bottom: 3rem;">
            ${matchedCourses.map(c => this.generateResultCardHTML(c, isKn)).join('')}
          </div>
        `}
      </div>
    `;

    // Bind Budget Slider
    const budgetSlider = document.getElementById('resultsBudgetSlider');
    const budgetVal = document.getElementById('resultsBudgetVal');
    if (budgetSlider) {
      budgetSlider.addEventListener('input', (e) => {
        this.userState.maxBudget = parseInt(e.target.value, 10);
        if (budgetVal) {
          budgetVal.textContent = (this.userState.maxBudget >= 2500000) 
            ? (isKn ? 'ಯಾವುದೇ ಬಜೆಟ್' : 'Any Budget') 
            : FeesEngine.formatINR(this.userState.maxBudget);
        }
        this.renderResults(container);
      });
    }

    // Bind Search Input
    const searchInput = document.getElementById('resultsSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.userState.searchQuery = e.target.value.trim();
        this.renderResults(container);
      });
    }
  },

  resetFilters() {
    this.userState.maxBudget = 2500000;
    this.userState.searchQuery = '';
    const container = document.getElementById('appView');
    if (container) this.renderResults(container);
  },

  generateResultCardHTML(c, isKn) {
    const name = isKn ? (c.nameKn || c.name) : c.name;
    const duration = isKn ? (c.durationKn || c.duration) : c.duration;
    const overview = isKn ? (c.overviewKn || c.overview) : c.overview;
    const salary = isKn ? (c.startingSalaryKn || c.startingSalary) : c.startingSalary;
    const struct = c.feeStructure || {};

    const govtFeeDisplay = FeesEngine.formatINR(struct.govtYearly);
    const pvtFeeDisplay = FeesEngine.formatINR(struct.privateYearly);

    return `
      <div class="course-card">
        <div class="course-card-header">
          <span class="course-level-tag ${c.level === 'after_10th' ? 'tag-10th' : 'tag-12th'}">
            ${c.level === 'after_10th' ? (isKn ? '೧೦ನೇ ನಂತರ' : 'After 10th') : (isKn ? 'ಪಿಯು ನಂತರ' : 'After PU')}
          </span>
          <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-subtle);">${c.category}</span>
        </div>

        <h3 class="course-title" style="margin-top: 0.5rem;">${name}</h3>
        <div class="course-duration-badge">⏱️ ${duration}</div>

        <p class="course-overview-p">${overview}</p>

        ${salary ? `
          <div style="font-size: 0.82rem; font-weight: 700; color: var(--accent-emerald); background: rgba(16, 185, 129, 0.08); padding: 0.4rem 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.75rem;">
            💼 ${isKn ? 'ಆರಂಭಿಕ ವೇತನ:' : 'Starting Salary:'} ${salary}
          </div>
        ` : ''}

        <div class="course-glimpse-fees">
          <div class="glimpse-col">
            <span class="glimpse-label">${isKn ? 'ಸರ್ಕಾರಿ ಶುಲ್ಕ:' : 'Govt College:'}</span>
            <span class="glimpse-amount glimpse-free">${govtFeeDisplay} <small style="font-size: 0.7rem;">/yr</small></span>
          </div>
          <div class="glimpse-col" style="text-align: right;">
            <span class="glimpse-label">${isKn ? 'ಖಾಸಗಿ ಕೋಟಾ:' : 'Private Quota:'}</span>
            <span class="glimpse-amount">${pvtFeeDisplay} <small style="font-size: 0.7rem;">/yr</small></span>
          </div>
        </div>

        <div class="course-card-actions">
          <a href="#/course/${c.id}" class="btn-card-details" style="text-align: center; text-decoration: none;">
            ${getTranslation('btnViewCourseDetail')}
          </a>
        </div>
      </div>
    `;
  },

  // =========================================================================
  // DEDICATED FULL COURSE DETAIL PAGE (#/course/:id)
  // =========================================================================
  renderCourseDetail(container, courseId) {
    const isKn = (currentLang === 'kn');
    const course = (AppData.courses || []).find(c => c.id === courseId);

    if (!course) {
      container.innerHTML = `
        <div class="course-detail-view" style="text-align: center; padding: 4rem 1rem;">
          <h2>Course Not Found</h2>
          <p style="margin: 1rem 0 2rem; color: var(--text-muted);">The requested course could not be located.</p>
          <a href="#/results" class="btn-primary-quiz">← Back to Results</a>
        </div>
      `;
      return;
    }

    const name = isKn ? (course.nameKn || course.name) : course.name;
    const duration = isKn ? (course.durationKn || course.duration) : course.duration;
    const eligibility = isKn ? (course.eligibilityKn || course.eligibility) : course.eligibility;
    const entrance = isKn ? (course.entranceExamsKn || course.entranceExams) : course.entranceExams;
    const overview = isKn ? (course.overviewKn || course.overview) : course.overview;
    const whatYouStudy = isKn ? (course.whatYouStudyKn || course.whatYouStudy) : course.whatYouStudy;
    const coreSubjects = isKn ? (course.coreSubjectsKn || course.coreSubjects) : course.coreSubjects;
    const jobs = isKn ? (course.jobsAfterKn || course.jobsAfter) : course.jobsAfter;
    const salary = isKn ? (course.startingSalaryKn || course.startingSalary) : course.startingSalary;
    const higherStudies = isKn ? (course.higherStudiesKn || course.higherStudies) : course.higherStudies;
    const checklist = isKn ? (course.isRightForYouKn || course.isRightForYou) : course.isRightForYou;
    const struct = course.feeStructure || {};

    container.innerHTML = `
      <div class="course-detail-view">
        <!-- Back Navigation -->
        <div class="course-detail-top-nav">
          <a href="#/results" class="btn-back-link">
            ${getTranslation('btnBackToResults')}
          </a>
        </div>

        <!-- Real Authentic Photo Hero -->
        ${course.image ? `
          <div class="course-hero-banner-wrap">
            <img 
              src="${course.image}" 
              alt="${course.imageAlt || name}" 
              class="course-hero-photo"
              loading="lazy"
            >
            ${course.imageCredit ? `<span class="photo-credit-tag">${course.imageCredit}</span>` : ''}
          </div>
        ` : ''}

        <!-- Course Header Info Card -->
        <div class="course-detail-card-main">
          <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.75rem; flex-wrap: wrap;">
            <span class="course-level-tag ${course.level === 'after_10th' ? 'tag-10th' : 'tag-12th'}">
              ${course.level === 'after_10th' ? (isKn ? '೧೦ನೇ ನಂತರ' : 'After 10th') : (isKn ? 'ಪಿಯು ನಂತರ' : 'After PU')}
            </span>
            <span class="step-stepper-pill">⏱️ ${duration}</span>
            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-subtle);">${course.category}</span>
          </div>

          <h1 style="font-size: clamp(1.8rem, 3.5vw, 2.5rem); font-weight: 800; line-height: 1.25; margin-bottom: 1rem;">
            ${name}
          </h1>

          <p style="font-size: 1.08rem; color: var(--text-muted); line-height: 1.65; margin-bottom: 1.75rem;">
            ${overview}
          </p>

          <!-- Eligibility & Entrance Exam Callout -->
          <div style="background: var(--bg-surface-subtle); border-radius: var(--radius-lg); border-left: 4px solid var(--primary-600); padding: 1.25rem 1.5rem; margin-bottom: 1.75rem;">
            <div style="font-weight: 800; font-size: 0.95rem; margin-bottom: 0.25rem;">
              🎓 ${isKn ? 'ಪ್ರವೇಶ ಅರ್ಹತೆ:' : 'Eligibility:'}
            </div>
            <div style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.5;">${eligibility}</div>

            ${entrance ? `
              <div style="font-weight: 800; font-size: 0.95rem; margin-top: 0.75rem; margin-bottom: 0.25rem;">
                📝 ${isKn ? 'ಪ್ರವೇಶ ಪರೀಕ್ಷೆಗಳು:' : 'Entrance Exams / Admission Mode:'}
              </div>
              <div style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.5;">${entrance}</div>
            ` : ''}
          </div>

          <!-- Salary & Career Highlight -->
          ${salary ? `
            <div class="salary-highlight-card">
              <div>
                <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
                  ${getTranslation('labelStartingSalary')}
                </div>
                <div class="salary-number-badge">${salary}</div>
              </div>
              ${higherStudies ? `
                <div style="max-width: 480px; font-size: 0.88rem; color: var(--text-muted);">
                  <strong>${getTranslation('labelHigherStudies')}</strong> ${higherStudies}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Is This Right for You? Checklist -->
          ${checklist && checklist.length ? `
            <div class="checklist-container-box">
              <h3 class="checklist-title">
                <span>🎯</span> <span>${getTranslation('tabChecklist')}</span>
              </h3>
              <ul class="checklist-items-list">
                ${checklist.map(item => `
                  <li>
                    <span class="checklist-check-icon">✓</span>
                    <span>${item}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          <!-- What You Study & Core Subjects -->
          <div style="margin: 2rem 0;">
            <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">
              📚 ${getTranslation('tabWhatYouStudy')}
            </h3>
            <p style="font-size: 1rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem;">
              ${whatYouStudy}
            </p>
            ${coreSubjects ? `
              <div style="background: var(--bg-surface-subtle); padding: 0.85rem 1.25rem; border-radius: var(--radius-md); font-size: 0.9rem;">
                <strong>${isKn ? 'ಪ್ರಮುಖ ವಿಷಯಗಳು:' : 'Core Subjects:'}</strong> ${coreSubjects}
              </div>
            ` : ''}
          </div>

          <!-- Career Scope & Roles -->
          ${jobs && jobs.length ? `
            <div style="margin: 2rem 0;">
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">
                💼 ${isKn ? 'ಲಭ್ಯವಿರುವ ಉದ್ಯೋಗಗಳು & ವೃತ್ತಿ ಅವಕಾಶಗಳು:' : 'Jobs & Career Opportunities:'}
              </h3>
              <ul style="padding-left: 1.25rem; line-height: 1.7; color: var(--text-muted);">
                ${jobs.map(j => `<li>${j}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <!-- Official Fees Comparison Matrix for this Course -->
          <div style="margin: 2.5rem 0;">
            <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">
              💰 ${isKn ? 'ಕರ್ನಾಟಕದ ಅಧಿಕೃತ ಶುಲ್ಕ ರಚನೆ (ಪ್ರತಿ ವರ್ಷ & ಒಟ್ಟು):' : 'Official Karnataka Fees Comparison (Annual & Total):'}
            </h3>
            <p style="font-size: 0.85rem; color: var(--text-subtle); margin-bottom: 1rem;">
              ${getTranslation('feeDisclaimerNotice')}
            </p>

            <div class="fees-table-responsive">
              <table class="fees-table">
                <thead>
                  <tr>
                    <th>${isKn ? 'ಕಾಲೇಜು / ಕೋಟಾ ವಿಧ' : 'College / Quota Type'}</th>
                    <th>${isKn ? 'ವಾರ್ಷಿಕ ಶುಲ್ಕ (Per Year)' : 'Fee Per Year'}</th>
                    <th>${isKn ? 'ಸಂಪೂರ್ಣ ಕೋರ್ಸ್ ಶುಲ್ಕ (Total)' : 'Total Course Fee'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>🏛️ ${isKn ? 'ಸರ್ಕಾರಿ ಕಾಲೇಜು (Govt College)' : 'Government College'}</strong></td>
                    <td class="fee-govt fee-col-highlight">${FeesEngine.formatINR(struct.govtYearly)}</td>
                    <td class="fee-govt fee-col-highlight">${FeesEngine.formatINR(struct.govtTotal)}</td>
                  </tr>
                  <tr>
                    <td><strong>🏫 ${isKn ? 'ಸರ್ಕಾರಿ ಅನುದಾನಿತ ಕಾಲೇಜು (Aided Seat)' : 'Govt-Aided Seat'}</strong></td>
                    <td class="fee-aided fee-col-highlight">${FeesEngine.formatINR(struct.aidedYearly)}</td>
                    <td class="fee-aided fee-col-highlight">${FeesEngine.formatINR(struct.aidedTotal)}</td>
                  </tr>
                  <tr>
                    <td><strong>🏢 ${isKn ? 'ಖಾಸಗಿ ಕಾಲೇಜು (KEA Govt Quota)' : 'Private College (KEA Quota)'}</strong></td>
                    <td class="fee-private fee-col-highlight">${FeesEngine.formatINR(struct.privateYearly)}</td>
                    <td class="fee-private fee-col-highlight">${FeesEngine.formatINR(struct.privateTotal)}</td>
                  </tr>
                  <tr>
                    <td><strong>💼 ${isKn ? 'ಮ್ಯಾನೇಜ್ಮೆಂಟ್ ಕೋಟಾ (Management / NRI)' : 'Management Quota'}</strong></td>
                    <td class="fee-mgmt fee-col-highlight">${FeesEngine.formatINR(struct.mgmtYearly)}</td>
                    <td class="fee-mgmt fee-col-highlight">${FeesEngine.formatINR(struct.mgmtTotal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style="font-size: 0.8rem; color: var(--text-subtle); margin-top: 0.75rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
              <span>🏛️ <strong>Source:</strong> ${struct.sourceCitation} (${struct.lastUpdated})</span>
              <a href="${struct.sourceUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--primary-600); text-decoration: underline;">
                Verify on Official Portal ↗
              </a>
            </div>
          </div>

          <!-- Top Colleges -->
          ${course.topColleges && course.topColleges.length ? `
            <div style="margin: 2rem 0;">
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">
                🏫 ${getTranslation('labelTopColleges')}
              </h3>
              <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${course.topColleges.map(c => `
                  <span style="background: var(--bg-surface-subtle); border: 1px solid var(--border-light); padding: 0.4rem 0.8rem; border-radius: var(--radius-md); font-size: 0.88rem; font-weight: 600;">
                    📍 ${c}
                  </span>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Back Button Footer -->
          <div style="margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-light); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <a href="#/results" class="btn-secondary-outline">
              ${getTranslation('btnBackToResults')}
            </a>
            <a href="#/fees" class="btn-primary-quiz">
              ${isKn ? 'ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳ ಶುಲ್ಕ ಹೋಲಿಸಿ' : 'Compare All Course Fees'} →
            </a>
          </div>
        </div>
      </div>
    `;
  },

  // =========================================================================
  // STANDALONE VIEWS (Fees, Colleges, Scholarships, Dates, Quiz, FAQ)
  // =========================================================================
  renderStandaloneFees(container) {
    container.innerHTML = `
      <section class="page-section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <span class="section-badge">${getTranslation('feesTitle')}</span>
            <h1 class="section-title">${getTranslation('feesTitle')}</h1>
            <p class="section-subtitle">${getTranslation('feesSubtitle')}</p>
          </div>

          <div class="fees-disclaimer-banner">
            <span>⚠️</span>
            <div>${getTranslation('feeDisclaimerNotice')}</div>
          </div>

          <div class="fees-control-panel">
            <div class="fees-filter-grid">
              <div class="filter-group">
                <label class="filter-label" for="feeCourseSelect">
                  <span>📚</span> <span>Filter Course:</span>
                </label>
                <select id="feeCourseSelect" class="filter-select">
                  <option value="all">-- All Courses --</option>
                </select>
              </div>

              <div class="filter-group">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <label class="filter-label" for="feeBudgetSlider">
                    <span>💰</span> <span>Max Annual Budget:</span>
                  </label>
                  <span class="slider-val-display" id="feeBudgetDisplay">Any Budget</span>
                </div>
                <input type="range" id="feeBudgetSlider" class="filter-slider" min="5000" max="2500000" step="25000" value="2500000">
              </div>

              <div class="filter-group">
                <label class="filter-label"><span>📅</span> <span>Frequency:</span></label>
                <div style="display: flex; gap: 0.5rem;">
                  <button type="button" class="btn-control active" id="feeModeYearly" style="flex: 1;">Per Year</button>
                  <button type="button" class="btn-control" id="feeModeTotal" style="flex: 1;">Total Fee</button>
                </div>
              </div>

              <div class="filter-group">
                <a href="#/scholarships" class="btn-primary-quiz" style="font-size: 0.88rem; padding: 0.75rem 1rem; justify-content: center;">
                  <span>🎁</span> <span>View Scholarships</span>
                </a>
              </div>
            </div>
          </div>

          <div class="fees-table-responsive">
            <table class="fees-table">
              <thead>
                <tr>
                  <th style="min-width: 220px;">Course & Stream</th>
                  <th style="min-width: 130px;">Govt College</th>
                  <th style="min-width: 130px;">Govt-Aided</th>
                  <th style="min-width: 140px;">Private Quota</th>
                  <th style="min-width: 150px;">Management Quota</th>
                  <th style="min-width: 140px;">Source</th>
                  <th style="text-align: right; min-width: 90px;">Action</th>
                </tr>
              </thead>
              <tbody id="feesTableBody">
                <!-- FeesEngine.renderFeesTable() -->
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;

    FeesEngine.init();
  },

  renderStandaloneColleges(container) {
    container.innerHTML = `
      <section class="page-section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <span class="section-badge">${getTranslation('collegesTitle')}</span>
            <h1 class="section-title">${getTranslation('collegesTitle')}</h1>
            <p class="section-subtitle">${getTranslation('collegesSubtitle')}</p>
          </div>

          <div class="college-filter-strip">
            <select id="collegeDistrictSelect" class="filter-select" style="max-width: 260px;">
              <option value="all">-- All Districts --</option>
            </select>
            <select id="collegeTypeSelect" class="filter-select" style="max-width: 260px;">
              <option value="all">-- All College Types --</option>
              <option value="Government">Government Colleges</option>
              <option value="Aided">Govt-Aided Colleges</option>
              <option value="Private">Private / Autonomous</option>
            </select>
            <input type="text" id="collegeSearchInput" class="filter-select" placeholder="Search college name, courses, or highlights..." style="flex: 1; min-width: 240px;">
          </div>

          <div class="colleges-grid" id="collegesGrid">
            <!-- CollegesEngine.renderColleges() -->
          </div>
        </div>
      </section>
    `;

    CollegesEngine.init();
  },

  renderStandaloneScholarships(container) {
    const isKn = (currentLang === 'kn');
    const scholarships = AppData.scholarships || [];

    container.innerHTML = `
      <section class="page-section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <span class="section-badge">${getTranslation('scholarshipsTitle')}</span>
            <h1 class="section-title">${getTranslation('scholarshipsTitle')}</h1>
            <p class="section-subtitle">${getTranslation('scholarshipsSubtitle')}</p>
          </div>

          <div style="display: flex; flex-direction: column; gap: 1.5rem; max-width: 900px; margin: 0 auto;">
            ${scholarships.map(s => {
              const name = isKn ? (s.nameKn || s.name) : s.name;
              const target = isKn ? (s.targetKn || s.target) : s.target;
              const benefit = isKn ? (s.benefitKn || s.benefit) : s.benefit;
              const eligibility = isKn ? (s.eligibilityKn || s.eligibility) : s.eligibility;

              return `
                <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-light); border-radius: var(--radius-xl); padding: 1.75rem; box-shadow: var(--shadow-sm);">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 0.75rem;">
                    <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--primary-700);">${name}</h3>
                    <span class="section-badge" style="margin: 0; font-size: 0.72rem;">${s.badge}</span>
                  </div>
                  <div style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                    <strong style="color: var(--accent-amber-dark);">${isKn ? 'ಅರ್ಹ ವರ್ಗ:' : 'Target Group:'}</strong> ${target}
                  </div>
                  <div style="font-size: 1rem; font-weight: 700; color: var(--accent-emerald); margin-bottom: 0.75rem; background: rgba(16, 185, 129, 0.08); padding: 0.65rem 1rem; border-radius: var(--radius-md);">
                    🎁 ${benefit}
                  </div>
                  <div style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.5;">
                    <strong>${isKn ? 'ಅರ್ಹತೆಯ ಮಾನದಂಡ:' : 'Eligibility:'}</strong> ${eligibility}
                  </div>
                  <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 0.75rem;">
                    <span style="font-size: 0.8rem; color: var(--text-subtle);">${s.officialDept}</span>
                    <a href="${s.portal}" target="_blank" rel="noopener noreferrer" class="btn-control">
                      ${isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಭೇಟಿ ನೀಡಿ' : 'Visit Official Portal'} ↗
                    </a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderStandaloneDates(container) {
    container.innerHTML = `
      <section class="page-section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <span class="section-badge">${getTranslation('datesTitle')}</span>
            <h1 class="section-title">${getTranslation('datesTitle')}</h1>
            <p class="section-subtitle">${getTranslation('datesSubtitle')}</p>
          </div>

          <div class="timeline-container">
            <div class="timeline-list" id="timelineListContainer">
              <!-- DatesEngine.renderDates() -->
            </div>
          </div>
        </div>
      </section>
    `;

    DatesEngine.init();
  },

  renderStandaloneQuiz(container) {
    container.innerHTML = `
      <section class="page-section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <span class="section-badge">${getTranslation('navQuiz')}</span>
            <h1 class="section-title">Career Interest Assessment Quiz</h1>
            <p class="section-subtitle">Answer 10 intuitive questions to discover your best-fit stream in Karnataka</p>
          </div>

          <div class="quiz-wrapper">
            <div id="quizActiveBox">
              <div class="quiz-header-status">
                <span id="quizProgressText">Question 1 of 10</span>
                <span style="color: var(--accent-amber-dark); font-weight: 800;">NextStep Assessment</span>
              </div>
              <div class="quiz-progress-bar-wrap">
                <div class="quiz-progress-fill" id="quizProgressFill"></div>
              </div>
              <h3 class="quiz-question-text" id="quizQuestionText">Loading Question...</h3>
              <div class="quiz-options-list" id="quizOptionsList"></div>
              <div class="quiz-nav-row">
                <button type="button" class="btn-secondary-outline" id="quizPrevBtn" style="visibility: hidden;">← Previous</button>
                <button type="button" class="btn-primary-quiz" id="quizNextBtn" disabled>Next Question →</button>
              </div>
            </div>

            <div id="quizResultBox" class="quiz-result-box">
              <div class="quiz-result-hero">
                <div class="quiz-congrats-badge"><span>🎉</span> <span>Assessment Completed!</span></div>
                <h3 class="section-title">Your Personalized Karnataka Career Matches</h3>
                <p class="section-subtitle">Based on your unique strengths, here are your top 3 recommended pathways:</p>
              </div>
              <div class="quiz-top3-grid" id="quizTop3Container"></div>
              <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                <button type="button" class="btn-secondary-outline" id="quizRetakeBtn">🔄 Retake Quiz</button>
                <a href="#/results" class="btn-primary-quiz">Explore Recommended Courses →</a>
                <button type="button" class="btn-secondary-outline" onclick="window.print()">🖨️ Print / Save Report</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    QuizEngine.init();
  },

  renderStandaloneFAQ(container) {
    container.innerHTML = `
      <section class="page-section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <span class="section-badge">${getTranslation('faqTitle')}</span>
            <h1 class="section-title">${getTranslation('faqTitle')}</h1>
            <p class="section-subtitle">${getTranslation('faqSubtitle')}</p>
          </div>

          <div style="max-width: 600px; margin: 0 auto 2rem;">
            <input type="text" id="faqSearchInput" class="search-input-field" placeholder="Search questions (e.g. low marks, fees, SNQ, switch streams)..." style="padding-left: 1.5rem;">
          </div>

          <div class="faq-accordion" id="faqAccordionContainer">
            <!-- FAQsEngine.renderFAQs() -->
          </div>
        </div>
      </section>
    `;

    FAQsEngine.init();
  }
};

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
