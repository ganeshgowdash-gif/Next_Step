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

    // 6. Update Auth UI in Header
    this.updateAuthNavUI();

    // 7. Navigate to initial route
    this.handleRoute();
  },

  updateAuthNavUI() {
    const navAuthBtn = document.getElementById('navAuthBtn');
    const mobileAuthLink = document.getElementById('mobileAuthLink');
    const isLogged = window.AuthService && window.AuthService.isLoggedIn();
    const profile = window.AuthService ? window.AuthService.getUserProfile() : null;
    const name = profile?.name || 'My Space';

    if (navAuthBtn) {
      if (isLogged) {
        navAuthBtn.href = '#/myspace';
        navAuthBtn.classList.add('logged-in');
        navAuthBtn.innerHTML = `<span class="auth-icon">👤</span><span class="auth-label">${name}</span>`;
        navAuthBtn.title = `${name} - My Space`;
      } else {
        navAuthBtn.href = '#/auth';
        navAuthBtn.classList.remove('logged-in');
        navAuthBtn.innerHTML = `<span class="auth-icon">👤</span><span class="auth-label" data-i18n="navLogin">${getTranslation('navLogin')}</span>`;
        navAuthBtn.title = 'Student Login or Sign Up';
      }
    }

    if (mobileAuthLink) {
      if (isLogged) {
        mobileAuthLink.href = '#/myspace';
        mobileAuthLink.textContent = `👤 ${name} (${getTranslation('navMySpace')})`;
      } else {
        mobileAuthLink.href = '#/auth';
        mobileAuthLink.textContent = `👤 ${getTranslation('navLogin')}`;
      }
    }
  },

  initTheme() {
    const savedTheme = localStorage.getItem('nextstep_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.innerHTML = (theme === 'dark') ? '☀️' : '🌙';
    }
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = (current === 'dark') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('nextstep_theme', next);

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.innerHTML = (next === 'dark') ? '☀️' : '🌙';
    }
  },

  setupRouter() {
    window.addEventListener('hashchange', () => {
      this.handleRoute();
    });

    window.addEventListener('languageChanged', () => {
      this.updateAuthNavUI();
      this.handleRoute();
    });

    window.addEventListener('nextstep:auth-changed', () => {
      this.updateAuthNavUI();
    });
  },

  bindGlobalEvents() {
    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Segmented Language switch buttons
    document.querySelectorAll('.lang-seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        setLanguage(lang);
      });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileDrawer.style.display = (mobileDrawer.style.display === 'flex' || mobileDrawer.style.display === 'block') ? 'none' : 'block';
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
    } else if (route === 'auth') {
      if (window.AuthService && window.AuthService.isLoggedIn()) {
        window.location.hash = '#/myspace';
        return;
      }
      this.renderAuth(appContainer);
    } else if (route === 'myspace') {
      this.renderMySpace(appContainer);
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

    // Save recommendations permanently to user profile & session
    const matchedIds = matchedCourses.map(c => c.id);
    if (window.AuthService) {
      window.AuthService.saveRecommendedCourses(matchedIds);
    }
    sessionStorage.setItem('nextstep_session_answers', JSON.stringify({
      level: this.userState.level,
      stream: this.userState.stream,
      interests: this.userState.interests,
      savedCourses: matchedIds
    }));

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
          <div class="courses-grid" style="margin-bottom: 2.5rem;">
            ${matchedCourses.map(c => this.generateResultCardHTML(c, isKn)).join('')}
          </div>
        `}

        <!-- Colleges Near Me Section Mount Point -->
        <div id="resultsNearbyCollegesMount"></div>
      </div>
    `;

    // Mount Nearby Colleges component
    const nearbyMount = document.getElementById('resultsNearbyCollegesMount');
    if (nearbyMount) {
      this.renderNearbyCollegesComponent(nearbyMount, { courseId: null });
    }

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

          <!-- Nearby Colleges Section specifically for this course -->
          <div id="courseNearbyCollegesMount"></div>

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

    // Mount course specific nearby colleges
    const courseNearbyMount = document.getElementById('courseNearbyCollegesMount');
    if (courseNearbyMount) {
      this.renderNearbyCollegesComponent(courseNearbyMount, { courseId: course.id });
    }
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
  },

  // =========================================================================
  // NEARBY COLLEGES COMPONENT (Calculates distance via Haversine & 3 area modes)
  // =========================================================================
  renderNearbyCollegesComponent(mountEl, options = {}) {
    if (!mountEl) return;
    const isKn = (currentLang === 'kn');
    const courseId = options.courseId || null;
    const pref = window.GeoService ? window.GeoService.getLocationPreference() : { district: 'Bengaluru Urban', taluk: 'Bengaluru North', pincode: '560001', lat: 12.9716, lng: 77.5946 };

    // Maintain local component state
    if (!this.nearbyState) {
      this.nearbyState = {
        mode: 'dropdown',
        selectedDistrict: pref.district || 'Bengaluru Urban',
        selectedTaluk: pref.taluk || 'Bengaluru North',
        pincode: pref.pincode || '560001',
        coords: { lat: pref.lat || 12.9716, lng: pref.lng || 77.5946 },
        quotaFilter: 'all',
        maxFee: 2500000,
        gpsLoading: false,
        gpsError: ''
      };
    }

    const state = this.nearbyState;
    const allColleges = AppData.colleges || (window.FALLBACK_DATA ? window.FALLBACK_DATA.colleges : []);

    // Filter and compute distances
    const nearbyList = window.GeoService.getNearbyColleges(allColleges, state.coords, {
      courseId: courseId,
      quotaType: state.quotaFilter,
      maxFee: state.maxFee < 2500000 ? state.maxFee : null
    });

    const districts = window.GeoService.getDistricts();
    const taluks = window.GeoService.getTaluks(state.selectedDistrict);

    // Check if any college is within 50 km or in the chosen district
    const hasVeryCloseColleges = nearbyList.some(c => c.distanceKm <= 50 || c.district === state.selectedDistrict);

    mountEl.innerHTML = `
      <div class="nearby-colleges-container">
        <h3 class="nearby-colleges-title">
          <span>📍</span> <span>${getTranslation('nearbyCollegesTitle')}</span>
        </h3>
        <p class="nearby-colleges-subtitle">
          ${getTranslation('nearbyCollegesSubtitle')}
        </p>

        <!-- Area Selector Toolbar -->
        <div class="area-selector-toolbar">
          <div class="area-mode-tabs">
            <button type="button" class="area-mode-tab ${state.mode === 'dropdown' ? 'active' : ''}" id="tabAreaDropdown">
              🏛️ ${getTranslation('tabAreaDropdown')}
            </button>
            <button type="button" class="area-mode-tab ${state.mode === 'pincode' ? 'active' : ''}" id="tabAreaPincode">
              📮 ${getTranslation('tabAreaPincode')}
            </button>
            <button type="button" class="area-mode-tab ${state.mode === 'gps' ? 'active' : ''}" id="tabAreaGps">
              🧭 ${getTranslation('tabAreaGps')}
            </button>
          </div>

          <!-- Area Controls based on Mode -->
          <div class="area-controls-row">
            ${state.mode === 'dropdown' ? `
              <select class="area-select-input" id="selNearbyDistrict">
                ${districts.map(d => `<option value="${d}" ${d === state.selectedDistrict ? 'selected' : ''}>${d}</option>`).join('')}
              </select>
              <select class="area-select-input" id="selNearbyTaluk">
                ${taluks.map(t => `<option value="${t}" ${t === state.selectedTaluk ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              <button type="button" class="btn-apply-area" id="btnApplyDistrict">
                ${getTranslation('btnApplyArea')}
              </button>
            ` : ''}

            ${state.mode === 'pincode' ? `
              <input type="text" class="area-pincode-input" id="inputNearbyPin" maxlength="6" placeholder="e.g. 560001" value="${state.pincode || ''}">
              <button type="button" class="btn-apply-area" id="btnApplyPin">
                ${getTranslation('btnApplyArea')}
              </button>
            ` : ''}

            ${state.mode === 'gps' ? `
              <button type="button" class="btn-apply-area" id="btnDetectGps" ${state.gpsLoading ? 'disabled' : ''}>
                ${state.gpsLoading ? (isKn ? 'ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...' : 'Detecting...') : getTranslation('btnLocateMe')}
              </button>
              ${state.gpsError ? `<span style="font-size: 0.85rem; color: #ef4444;">${state.gpsError}</span>` : ''}
            ` : ''}
          </div>

          <!-- Filters: Quota & Fee -->
          <div style="display: flex; gap: 1rem; align-items: center; margin-top: 1rem; flex-wrap: wrap; padding-top: 0.75rem; border-top: 1px solid var(--border-light);">
            <div style="display: flex; align-items: center; gap: 0.4rem;">
              <label style="font-size: 0.82rem; font-weight: 700; color: var(--text-muted);">${getTranslation('filterCollegeType')}</label>
              <select class="area-select-input" id="selNearbyQuota" style="font-size: 0.84rem; padding: 0.35rem 0.65rem;">
                <option value="all" ${state.quotaFilter === 'all' ? 'selected' : ''}>${getTranslation('allTypes')}</option>
                <option value="Government" ${state.quotaFilter === 'Government' ? 'selected' : ''}>${getTranslation('typeGovt')}</option>
                <option value="Aided" ${state.quotaFilter === 'Aided' ? 'selected' : ''}>${getTranslation('typeAided')}</option>
                <option value="Private" ${state.quotaFilter === 'Private' ? 'selected' : ''}>${getTranslation('typePrivate')}</option>
              </select>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-subtle);">
              <span>📍 ${state.selectedDistrict} (${state.selectedTaluk || state.pincode})</span>
            </div>
          </div>
        </div>

        <!-- Fallback notice if no college found right in this taluk -->
        ${!hasVeryCloseColleges ? `
          <div style="background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: var(--radius-md); padding: 0.75rem 1rem; font-size: 0.88rem; color: #92400e; margin-bottom: 1.25rem;">
            ⚠️ ${getTranslation('noNearbyCollegesNotice')}
          </div>
        ` : ''}

        <!-- Colleges List -->
        <div class="nearby-colleges-list">
          ${nearbyList.length === 0 ? `
            <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
              ${getTranslation('noResultsFound')}
            </div>
          ` : nearbyList.slice(0, 10).map(col => {
            const isBookmarked = window.AuthService ? window.AuthService.isCollegeBookmarked(col.id) : false;
            const distLabel = col.distanceKm !== 999 ? `${col.distanceKm} ${getTranslation('labelDistanceAway')}` : '';
            return `
              <div class="nearby-college-item-card">
                <div style="flex: 1; min-width: 260px;">
                  <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem; flex-wrap: wrap;">
                    <span class="step-stepper-pill" style="font-size: 0.75rem;">${col.type}</span>
                    <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-subtle);">📍 ${col.taluk || col.district}, ${col.district}</span>
                    ${distLabel ? `<span class="college-distance-badge">🚗 ${distLabel}</span>` : ''}
                  </div>
                  <h4 style="font-size: 1.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">
                    ${col.name}
                  </h4>
                  <div style="font-size: 0.85rem; color: var(--text-muted);">
                    <strong>${isKn ? 'ಆರಂಭಿಕ ವಾರ್ಷಿಕ ಶುಲ್ಕ:' : 'Starting Yearly Fee:'}</strong> 
                    <span style="font-weight: 800; color: var(--accent-emerald);">${FeesEngine.formatINR(col.minYearlyFee)}</span>
                  </div>
                </div>

                <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
                  <a href="https://www.google.com/maps/dir/?api=1&destination=${col.lat},${col.lng}" target="_blank" rel="noopener noreferrer" class="btn-maps-directions" title="Open Google Maps directions">
                    🗺️ ${getTranslation('btnGetDirections')}
                  </a>
                  <button type="button" class="btn-bookmark-college ${isBookmarked ? 'bookmarked' : ''}" data-col-id="${col.id}">
                    ${isBookmarked ? getTranslation('btnSavedCollege') : getTranslation('btnSaveCollege')}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Bind Area Tab Switches
    mountEl.querySelector('#tabAreaDropdown')?.addEventListener('click', () => {
      state.mode = 'dropdown';
      this.renderNearbyCollegesComponent(mountEl, options);
    });
    mountEl.querySelector('#tabAreaPincode')?.addEventListener('click', () => {
      state.mode = 'pincode';
      this.renderNearbyCollegesComponent(mountEl, options);
    });
    mountEl.querySelector('#tabAreaGps')?.addEventListener('click', () => {
      state.mode = 'gps';
      this.renderNearbyCollegesComponent(mountEl, options);
    });

    // Bind District Dropdown change
    const selDist = mountEl.querySelector('#selNearbyDistrict');
    if (selDist) {
      selDist.addEventListener('change', (e) => {
        state.selectedDistrict = e.target.value;
        const newTaluks = window.GeoService.getTaluks(state.selectedDistrict);
        state.selectedTaluk = newTaluks[0] || '';
        const coords = window.GeoService.getCoordinatesForDistrict(state.selectedDistrict);
        if (coords) {
          state.coords = { lat: coords.lat, lng: coords.lng };
          state.pincode = coords.pincode;
        }
        this.renderNearbyCollegesComponent(mountEl, options);
      });
    }

    // Bind Taluk Dropdown change
    const selTaluk = mountEl.querySelector('#selNearbyTaluk');
    if (selTaluk) {
      selTaluk.addEventListener('change', (e) => {
        state.selectedTaluk = e.target.value;
      });
    }

    // Bind Apply District button
    mountEl.querySelector('#btnApplyDistrict')?.addEventListener('click', () => {
      window.GeoService.saveLocationPreference({
        district: state.selectedDistrict,
        taluk: state.selectedTaluk,
        pincode: state.pincode,
        lat: state.coords.lat,
        lng: state.coords.lng
      });
      this.renderNearbyCollegesComponent(mountEl, options);
    });

    // Bind Apply PIN button
    mountEl.querySelector('#btnApplyPin')?.addEventListener('click', () => {
      const pinVal = mountEl.querySelector('#inputNearbyPin')?.value?.trim();
      const coords = window.GeoService.getCoordinatesForPincode(pinVal);
      if (coords) {
        state.pincode = pinVal;
        state.selectedDistrict = coords.district;
        state.coords = { lat: coords.lat, lng: coords.lng };
        window.GeoService.saveLocationPreference({
          district: coords.district,
          taluk: coords.district,
          pincode: pinVal,
          lat: coords.lat,
          lng: coords.lng
        });
        this.renderNearbyCollegesComponent(mountEl, options);
      } else {
        alert(isKn ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ೬-ಅಂಕಿಯ ಕರ್ನಾಟಕ ಪಿನ್ ಕೋಡ್ ನಮೂದಿಸಿ (560000 - 591999)' : 'Please enter a valid 6-digit Karnataka PIN code (560000 - 591999)');
      }
    });

    // Bind Detect GPS Location
    mountEl.querySelector('#btnDetectGps')?.addEventListener('click', async () => {
      state.gpsLoading = true;
      state.gpsError = '';
      this.renderNearbyCollegesComponent(mountEl, options);

      try {
        const gpsLoc = await window.GeoService.getUserCurrentLocation();
        state.coords = { lat: gpsLoc.lat, lng: gpsLoc.lng };
        state.selectedDistrict = gpsLoc.district;
        state.selectedTaluk = gpsLoc.district;
        state.gpsLoading = false;
        window.GeoService.saveLocationPreference({
          district: gpsLoc.district,
          taluk: gpsLoc.district,
          lat: gpsLoc.lat,
          lng: gpsLoc.lng
        });
        this.renderNearbyCollegesComponent(mountEl, options);
      } catch (err) {
        state.gpsLoading = false;
        state.gpsError = err.message || getTranslation('locationPermissionDenied');
        this.renderNearbyCollegesComponent(mountEl, options);
      }
    });

    // Bind Quota Filter
    mountEl.querySelector('#selNearbyQuota')?.addEventListener('change', (e) => {
      state.quotaFilter = e.target.value;
      this.renderNearbyCollegesComponent(mountEl, options);
    });

    // Bind Bookmark button clicks
    mountEl.querySelectorAll('.btn-bookmark-college').forEach(btn => {
      btn.addEventListener('click', async () => {
        const colId = btn.getAttribute('data-col-id');
        const isNowSaved = await window.AuthService.toggleCollegeBookmark(colId);
        btn.classList.toggle('bookmarked', isNowSaved);
        btn.textContent = isNowSaved ? getTranslation('btnSavedCollege') : getTranslation('btnSaveCollege');
      });
    });
  },

  // =========================================================================
  // AUTHENTICATION VIEW (#/auth)
  // =========================================================================
  renderAuth(container) {
    const isKn = (currentLang === 'kn');
    if (!this.authState) {
      this.authState = {
        tab: 'phone', // 'phone' or 'email'
        emailMode: 'signin', // 'signin' or 'signup'
        phoneStep: 'enter_phone', // 'enter_phone' or 'enter_otp'
        phone: '',
        otpCode: '',
        countdown: 30,
        timerId: null,
        feedback: null, // { type: 'error'|'success', msg: '' }
        email: '',
        password: '',
        fullName: ''
      };
    }

    const state = this.authState;
    const isDev = window.AuthService ? window.AuthService.isDevMode() : false;

    container.innerHTML = `
      <div class="auth-page-wrap">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-brand-badge">🎓</div>
            <h1 class="auth-title">${getTranslation('authTitle')}</h1>
            <p class="auth-subtitle">${getTranslation('authSubtitle')}</p>
          </div>

          ${isDev ? `
            <div class="auth-dev-banner">
              <strong>${getTranslation('devModeNotice')}</strong>
            </div>
          ` : ''}

          <!-- Feedback message -->
          ${state.feedback ? `
            <div class="auth-feedback-banner ${state.feedback.type}">
              <span>${state.feedback.type === 'error' ? '⚠️' : '✅'}</span>
              <span>${state.feedback.msg}</span>
            </div>
          ` : ''}

          <!-- Auth Mode Tabs -->
          <div class="auth-tabs-row">
            <button type="button" class="auth-tab-btn ${state.tab === 'phone' ? 'active' : ''}" id="btnAuthTabPhone">
              ${getTranslation('tabPhone')}
            </button>
            <button type="button" class="auth-tab-btn ${state.tab === 'email' ? 'active' : ''}" id="btnAuthTabEmail">
              ${getTranslation('tabEmail')}
            </button>
          </div>

          <!-- TAB 1: PHONE AUTH -->
          ${state.tab === 'phone' ? `
            <form id="phoneAuthForm" onsubmit="return false;">
              ${state.phoneStep === 'enter_phone' ? `
                <div class="auth-form-group">
                  <label class="auth-label" for="phoneInput">${getTranslation('phoneLabel')}</label>
                  <div class="phone-input-wrap">
                    <span class="phone-prefix-badge">🇮🇳 +91</span>
                    <input 
                      type="tel" 
                      id="phoneInput" 
                      class="auth-input phone-input-field" 
                      maxlength="10" 
                      placeholder="${getTranslation('phonePlaceholder')}" 
                      value="${state.phone}"
                      required
                    >
                  </div>
                  <small style="font-size: 0.78rem; color: var(--text-subtle); margin-top: 4px; display: block;">
                    ${isKn ? '೧೦-ಅಂಕಿಯ ಭಾರತೀಯ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ (೬-೯ ರಿಂದ ಆರಂಭವಾಗುವ)' : 'Enter 10-digit Indian mobile number (starts with 6, 7, 8, or 9)'}
                  </small>
                </div>

                <button type="submit" class="btn-auth-submit" id="btnSubmitSendOtp">
                  ${getTranslation('btnSendOtp')} →
                </button>
              ` : `
                <div class="auth-form-group">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">
                    <label class="auth-label" style="margin: 0;">${getTranslation('otpLabel')}</label>
                    <span style="font-size: 0.82rem; color: var(--primary-600); font-weight: 700;">+91 ${state.phone}</span>
                  </div>
                  <input 
                    type="text" 
                    id="otpInput" 
                    class="auth-input" 
                    maxlength="6" 
                    placeholder="123456" 
                    value="${state.otpCode}" 
                    style="letter-spacing: 0.25em; font-size: 1.25rem; text-align: center;"
                    required
                  >
                </div>

                <button type="submit" class="btn-auth-submit" id="btnSubmitVerifyOtp">
                  ${getTranslation('btnVerifyOtp')}
                </button>

                <div class="resend-timer-box">
                  <button type="button" class="btn-text-link" id="btnEditPhone">
                    ← ${isKn ? 'ಸಂಖ್ಯೆ ಬದಲಿಸಿ' : 'Change Number'}
                  </button>

                  <span id="resendTimerText">
                    ${state.countdown > 0 
                      ? getTranslation('resendInSeconds', { sec: state.countdown }) 
                      : `<button type="button" class="btn-text-link" id="btnResendOtp">${getTranslation('btnResendOtp')}</button>`}
                  </span>
                </div>
              `}
            </form>
          ` : `
            <!-- TAB 2: EMAIL AUTH -->
            <form id="emailAuthForm" onsubmit="return false;">
              ${state.emailMode === 'signup' ? `
                <div class="auth-form-group">
                  <label class="auth-label" for="emailFullName">${getTranslation('fullNameLabel')}</label>
                  <input type="text" id="emailFullName" class="auth-input" placeholder="e.g. Rahul Patil" value="${state.fullName}">
                </div>
              ` : ''}

              <div class="auth-form-group">
                <label class="auth-label" for="emailInput">${getTranslation('emailLabel')}</label>
                <input type="email" id="emailInput" class="auth-input" placeholder="student@example.com" value="${state.email}" required>
              </div>

              <div class="auth-form-group">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">
                  <label class="auth-label" style="margin: 0;" for="passwordInput">${getTranslation('passwordLabel')}</label>
                  ${state.emailMode === 'signin' ? `
                    <button type="button" class="btn-text-link" id="btnForgotPass" style="font-size: 0.8rem;">
                      ${getTranslation('btnForgotPassword')}
                    </button>
                  ` : ''}
                </div>
                <input type="password" id="passwordInput" class="auth-input" placeholder="••••••••" minlength="8" value="${state.password}" required>
              </div>

              <button type="submit" class="btn-auth-submit" id="btnSubmitEmailAuth">
                ${state.emailMode === 'signup' ? getTranslation('btnSignUp') : getTranslation('btnSignIn')} →
              </button>

              <div style="text-align: center; margin-top: 1.25rem; font-size: 0.88rem;">
                ${state.emailMode === 'signin' ? `
                  <span>${isKn ? 'ಹೊಸ ವಿದ್ಯಾರ್ಥಿಯೇ?' : 'New student?'} </span>
                  <button type="button" class="btn-text-link" id="btnToggleEmailMode">
                    ${getTranslation('needAccount')}
                  </button>
                ` : `
                  <span>${isKn ? 'ಈಗಾಗಲೇ ಖಾತೆ ಹೊಂದಿದ್ದೀರಾ?' : 'Already have an account?'} </span>
                  <button type="button" class="btn-text-link" id="btnToggleEmailMode">
                    ${getTranslation('alreadyHaveAccount')}
                  </button>
                `}
              </div>
            </form>
          `}
        </div>
      </div>
    `;

    // Bind Tab Switching
    container.querySelector('#btnAuthTabPhone')?.addEventListener('click', () => {
      state.tab = 'phone';
      state.feedback = null;
      this.renderAuth(container);
    });

    container.querySelector('#btnAuthTabEmail')?.addEventListener('click', () => {
      state.tab = 'email';
      state.feedback = null;
      this.renderAuth(container);
    });

    // TAB 1 HANDLERS: Phone Auth
    const sendOtpBtn = container.querySelector('#btnSubmitSendOtp');
    if (sendOtpBtn) {
      sendOtpBtn.addEventListener('click', async () => {
        const phoneVal = container.querySelector('#phoneInput')?.value?.trim();
        state.phone = phoneVal;
        state.feedback = null;

        try {
          sendOtpBtn.disabled = true;
          sendOtpBtn.textContent = isKn ? 'OTP ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...' : 'Sending OTP...';
          await window.AuthService.sendPhoneOtp(phoneVal, 'recaptcha-container');
          state.phoneStep = 'enter_otp';
          state.countdown = 30;

          // Start 30s countdown timer
          if (state.timerId) clearInterval(state.timerId);
          state.timerId = setInterval(() => {
            state.countdown--;
            const timerEl = document.getElementById('resendTimerText');
            if (timerEl) {
              if (state.countdown > 0) {
                timerEl.textContent = getTranslation('resendInSeconds', { sec: state.countdown });
              } else {
                clearInterval(state.timerId);
                timerEl.innerHTML = `<button type="button" class="btn-text-link" id="btnResendOtp">${getTranslation('btnResendOtp')}</button>`;
                document.getElementById('btnResendOtp')?.addEventListener('click', () => sendOtpBtn.click());
              }
            }
          }, 1000);

          this.renderAuth(container);
        } catch (err) {
          sendOtpBtn.disabled = false;
          sendOtpBtn.textContent = `${getTranslation('btnSendOtp')} →`;
          let msg = err.message;
          if (err.message === 'INVALID_PHONE_FORMAT') msg = getTranslation('errInvalidPhone');
          else if (err.message === 'TOO_MANY_ATTEMPTS') msg = getTranslation('errTooManyAttempts');
          state.feedback = { type: 'error', msg };
          this.renderAuth(container);
        }
      });
    }

    const verifyOtpBtn = container.querySelector('#btnSubmitVerifyOtp');
    if (verifyOtpBtn) {
      verifyOtpBtn.addEventListener('click', async () => {
        const otpVal = container.querySelector('#otpInput')?.value?.trim();
        state.otpCode = otpVal;
        state.feedback = null;

        try {
          verifyOtpBtn.disabled = true;
          verifyOtpBtn.textContent = isKn ? 'ದೃಢೀಕರಿಸಲಾಗುತ್ತಿದೆ...' : 'Verifying...';
          await window.AuthService.verifyPhoneOtp(otpVal);
          if (state.timerId) clearInterval(state.timerId);
          window.location.hash = '#/myspace';
        } catch (err) {
          verifyOtpBtn.disabled = false;
          verifyOtpBtn.textContent = getTranslation('btnVerifyOtp');
          let msg = err.message;
          if (err.message === 'WRONG_OTP') msg = getTranslation('errWrongOtp');
          else if (err.message === 'OTP_EXPIRED') msg = getTranslation('errExpiredOtp');
          else if (err.message === 'TOO_MANY_ATTEMPTS') msg = getTranslation('errTooManyAttempts');
          state.feedback = { type: 'error', msg };
          this.renderAuth(container);
        }
      });
    }

    container.querySelector('#btnEditPhone')?.addEventListener('click', () => {
      state.phoneStep = 'enter_phone';
      state.feedback = null;
      if (state.timerId) clearInterval(state.timerId);
      this.renderAuth(container);
    });

    // TAB 2 HANDLERS: Email Auth
    container.querySelector('#btnToggleEmailMode')?.addEventListener('click', () => {
      state.emailMode = (state.emailMode === 'signin') ? 'signup' : 'signin';
      state.feedback = null;
      this.renderAuth(container);
    });

    container.querySelector('#btnForgotPass')?.addEventListener('click', async () => {
      const email = container.querySelector('#emailInput')?.value?.trim();
      if (!email) {
        state.feedback = { type: 'error', msg: getTranslation('errInvalidEmail') };
        this.renderAuth(container);
        return;
      }
      try {
        await window.AuthService.sendPasswordReset(email);
        state.feedback = { type: 'success', msg: getTranslation('passwordResetSent') };
        this.renderAuth(container);
      } catch (e) {
        state.feedback = { type: 'error', msg: getTranslation('errInvalidEmail') };
        this.renderAuth(container);
      }
    });

    const submitEmailBtn = container.querySelector('#btnSubmitEmailAuth');
    if (submitEmailBtn) {
      submitEmailBtn.addEventListener('click', async () => {
        const email = container.querySelector('#emailInput')?.value?.trim();
        const pass = container.querySelector('#passwordInput')?.value;
        const name = container.querySelector('#emailFullName')?.value?.trim();
        state.email = email;
        state.password = pass;
        state.feedback = null;

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          state.feedback = { type: 'error', msg: getTranslation('errInvalidEmail') };
          this.renderAuth(container);
          return;
        }

        if (!pass || pass.length < 8) {
          state.feedback = { type: 'error', msg: getTranslation('errShortPassword') };
          this.renderAuth(container);
          return;
        }

        try {
          submitEmailBtn.disabled = true;
          submitEmailBtn.textContent = isKn ? 'ಪ್ರಕ್ರಿಯೆ ನಡೆಯುತ್ತಿದೆ...' : 'Processing...';

          if (state.emailMode === 'signup') {
            await window.AuthService.signUpWithEmail(email, pass, name);
          } else {
            await window.AuthService.signInWithEmail(email, pass);
          }
          window.location.hash = '#/myspace';
        } catch (err) {
          submitEmailBtn.disabled = false;
          submitEmailBtn.textContent = state.emailMode === 'signup' ? `${getTranslation('btnSignUp')} →` : `${getTranslation('btnSignIn')} →`;
          let msg = err.message;
          if (err.message === 'INVALID_CREDENTIALS') msg = getTranslation('errInvalidCreds');
          else if (err.message === 'PASSWORD_TOO_SHORT') msg = getTranslation('errShortPassword');
          else if (err.message === 'EMAIL_EXISTS') msg = isKn ? 'ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿತವಾಗಿದೆ. ಲಾಗಿನ್ ಆಗಿ.' : 'An account with this email already exists.';
          state.feedback = { type: 'error', msg };
          this.renderAuth(container);
        }
      });
    }
  },

  // =========================================================================
  // USER ACCOUNT AREA: "My Space" Dashboard (#/myspace)
  // =========================================================================
  renderMySpace(container) {
    const isKn = (currentLang === 'kn');
    const isLogged = window.AuthService && window.AuthService.isLoggedIn();

    if (!isLogged) {
      container.innerHTML = `
        <div class="myspace-dashboard-wrap" style="text-align: center; padding: 4rem 1.5rem;">
          <div style="font-size: 3.5rem; margin-bottom: 1rem;">👤</div>
          <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 0.5rem;">${getTranslation('mySpaceTitle')}</h2>
          <p style="font-size: 1rem; color: var(--text-muted); max-width: 500px; margin: 0 auto 2rem; line-height: 1.5;">
            ${isKn ? 'ನಿಮ್ಮ ಶಿಫಾರಸು ಕೋರ್ಸ್‌ಗಳು, ಉಳಿಸಿದ ಕಾಲೇಜುಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಆಗಿ.' : 'Sign in to access your personal space with saved recommendations, shortlisted colleges, and profile preferences.'}
          </p>
          <a href="#/auth" class="btn-primary-quiz" style="padding: 0.8rem 1.8rem; font-size: 1rem;">
            ${getTranslation('navLogin')} →
          </a>
        </div>
      `;
      return;
    }

    const profile = window.AuthService.getUserProfile();
    const allCourses = AppData.courses || [];
    const allColleges = AppData.colleges || [];

    // Resolve saved courses objects
    const savedCoursesList = (profile.savedCourses || []).map(cid => allCourses.find(c => c.id === cid)).filter(Boolean);

    // Resolve shortlisted colleges objects
    const savedCollegesList = (profile.savedColleges || []).map(cid => allColleges.find(col => col.id === cid)).filter(Boolean);

    container.innerHTML = `
      <div class="myspace-dashboard-wrap">
        <!-- Header Profile Banner -->
        <div class="myspace-header-card">
          <div class="myspace-user-info">
            <div class="myspace-avatar-circle">👤</div>
            <div>
              <h1 class="myspace-user-name">${profile.name}</h1>
              <div class="myspace-user-tag">
                📱 ${profile.phone || profile.email} &bull; 📍 ${profile.district}
              </div>
            </div>
          </div>

          <div class="myspace-actions-row">
            <button type="button" class="btn-logout" id="btnLogoutMySpace">
              🚪 ${getTranslation('navLogout')}
            </button>
          </div>
        </div>

        <!-- Section 1: Profile Details -->
        <div class="dashboard-card-section">
          <div class="dashboard-section-title">
            <span>👤 ${getTranslation('profileSectionTitle')}</span>
            <button type="button" class="btn-secondary-outline" id="btnToggleEditProfile" style="font-size: 0.82rem; padding: 0.4rem 0.85rem;">
              ✏️ ${getTranslation('btnEditProfile')}
            </button>
          </div>

          <!-- Edit Profile Form (Hidden by default) -->
          <div id="editProfileFormWrap" style="display: none; background: var(--bg-surface-subtle); padding: 1.25rem; border-radius: var(--radius-lg); margin-bottom: 1.5rem;">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
              <div>
                <label class="auth-label">${getTranslation('fullNameLabel')}</label>
                <input type="text" id="editProfileName" class="auth-input" value="${profile.name}">
              </div>
              <div>
                <label class="auth-label">${getTranslation('selectDistrictPrompt')}</label>
                <select id="editProfileDistrict" class="auth-input">
                  ${window.GeoService.getDistricts().map(d => `<option value="${d}" ${d === profile.district ? 'selected' : ''}>${d}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="auth-label">PIN Code</label>
                <input type="text" id="editProfilePin" class="auth-input" maxlength="6" value="${profile.pincode || ''}">
              </div>
            </div>
            <button type="button" class="btn-apply-area" id="btnSaveProfileEdits">
              ${isKn ? 'ಉಳಿಸಿ' : 'Save Changes'}
            </button>
          </div>

          <div class="profile-meta-grid">
            <div class="profile-meta-item">
              <div class="profile-meta-label">${getTranslation('labelClassLevel')}</div>
              <div class="profile-meta-value">${profile.level === 'after_10th' ? (isKn ? '೧೦ನೇ ತರಗತಿ (SSLC)' : '10th (SSLC)') : (isKn ? 'ಪಿಯುಸಿ (12th)' : 'PU (12th)')}</div>
            </div>
            <div class="profile-meta-item">
              <div class="profile-meta-label">${getTranslation('labelStream')}</div>
              <div class="profile-meta-value" style="text-transform: capitalize;">${profile.stream || 'General'}</div>
            </div>
            <div class="profile-meta-item">
              <div class="profile-meta-label">${getTranslation('labelDistrictArea')}</div>
              <div class="profile-meta-value">${profile.district} (${profile.pincode || ''})</div>
            </div>
            <div class="profile-meta-item">
              <div class="profile-meta-label">${getTranslation('labelPreferredLang')}</div>
              <div class="profile-meta-value">${profile.language === 'kn' ? 'ಕನ್ನಡ (Kannada)' : 'English'}</div>
            </div>
          </div>
        </div>

        <!-- Section 2: Saved Interests & Career Focus -->
        <div class="dashboard-card-section">
          <div class="dashboard-section-title">
            <span>✨ ${getTranslation('savedInterestsTitle')}</span>
            <a href="#/quiz" class="btn-secondary-outline" style="font-size: 0.82rem; padding: 0.4rem 0.85rem;">
              🎯 ${isKn ? 'ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಳ್ಳಿ' : 'Take Career Quiz'}
            </a>
          </div>

          ${(!profile.savedInterests || profile.savedInterests.length === 0) ? `
            <p style="color: var(--text-muted); font-size: 0.95rem;">${getTranslation('noSavedInterests')}</p>
          ` : `
            <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
              ${profile.savedInterests.map(item => `
                <span class="pill-course" style="font-size: 0.92rem; padding: 0.45rem 0.95rem;">
                  ${item}
                </span>
              `).join('')}
            </div>
          `}
        </div>

        <!-- Section 3: Saved Course Recommendations (Fixed from Step 3) -->
        <div class="dashboard-card-section">
          <div class="dashboard-section-title">
            <div>
              <span>🎯 ${getTranslation('savedCoursesTitle')}</span>
              <p style="font-size: 0.85rem; font-weight: 500; color: var(--text-muted); margin-top: 0.25rem;">
                ${getTranslation('savedCoursesDesc')}
              </p>
            </div>
            <a href="#/step1" class="btn-secondary-outline" style="font-size: 0.82rem; padding: 0.4rem 0.85rem; white-space: nowrap;">
              ${getTranslation('btnUpdateAnswers')}
            </a>
          </div>

          ${savedCoursesList.length === 0 ? `
            <div style="text-align: center; padding: 2rem; background: var(--bg-surface-subtle); border-radius: var(--radius-lg);">
              <p style="color: var(--text-muted); margin-bottom: 1rem;">
                ${isKn ? 'ನೀವು ಇನ್ನೂ ಕೋರ್ಸ್ ಶಿಫಾರಸುಗಳನ್ನು ಉಳಿಸಿಲ್ಲ. ೩-ಹಂತದ ಮಾರ್ಗದಲ್ಲಿ ಭಾಗವಹಿಸಿ.' : 'No course suggestions saved yet. Complete the 3-step pathway to generate and lock your recommendations.'}
              </p>
              <a href="#/step1" class="btn-primary-quiz">${isKn ? '೩-ಹಂತದ ಆಯ್ಕೆ ಪ್ರಾರಂಭಿಸಿ' : 'Start 3-Step Flow'} →</a>
            </div>
          ` : `
            <div class="courses-grid">
              ${savedCoursesList.map(c => this.generateResultCardHTML(c, isKn)).join('')}
            </div>
          `}
        </div>

        <!-- Section 4: Shortlisted Colleges -->
        <div class="dashboard-card-section">
          <div class="dashboard-section-title">
            <span>🏫 ${getTranslation('savedCollegesTitle')} (${savedCollegesList.length})</span>
            <a href="#/colleges" class="btn-secondary-outline" style="font-size: 0.82rem; padding: 0.4rem 0.85rem;">
              🔍 ${isKn ? 'ಇನ್ನಷ್ಟು ಕಾಲೇಜು ಹುಡುಕಿ' : 'Browse All Colleges'}
            </a>
          </div>

          ${savedCollegesList.length === 0 ? `
            <div style="text-align: center; padding: 2.5rem 1.5rem; background: var(--bg-surface-subtle); border-radius: var(--radius-lg);">
              <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1rem;">
                ${getTranslation('noSavedColleges')}
              </p>
              <a href="#/colleges" class="btn-primary-quiz">${isKn ? 'ಕಾಲೇಜುಗಳ ಡೈರೆಕ್ಟರಿ ನೋಡಿ' : 'Explore Colleges'} →</a>
            </div>
          ` : `
            <div class="shortlisted-grid">
              ${savedCollegesList.map(col => `
                <div class="shortlist-card">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.5rem;">
                      <span class="step-stepper-pill" style="font-size: 0.72rem;">${col.type}</span>
                      <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-subtle);">📍 ${col.district}</span>
                    </div>
                    <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 0.5rem;">${col.name}</h4>
                    <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;">
                      <strong>${isKn ? 'ವಾರ್ಷಿಕ ಶುಲ್ಕ:' : 'Yearly Fee:'}</strong> <span style="color: var(--accent-emerald); font-weight: 800;">${FeesEngine.formatINR(col.minYearlyFee)}</span>
                    </div>
                  </div>

                  <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 0.75rem;">
                    <a href="https://www.google.com/maps/dir/?api=1&destination=${col.lat},${col.lng}" target="_blank" rel="noopener noreferrer" class="btn-text-link" style="font-size: 0.84rem;">
                      🗺️ ${getTranslation('btnGetDirections')}
                    </a>
                    <button type="button" class="btn-remove-shortlist" data-remove-id="${col.id}">
                      🗑️ ${getTranslation('btnRemoveCollege')}
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    // Bind Logout
    container.querySelector('#btnLogoutMySpace')?.addEventListener('click', async () => {
      await window.AuthService.logout();
      window.location.hash = '#/step1';
    });

    // Bind Edit Profile Toggle
    const editWrap = container.querySelector('#editProfileFormWrap');
    container.querySelector('#btnToggleEditProfile')?.addEventListener('click', () => {
      if (editWrap) editWrap.style.display = (editWrap.style.display === 'none') ? 'block' : 'none';
    });

    // Bind Save Profile Edits
    container.querySelector('#btnSaveProfileEdits')?.addEventListener('click', async () => {
      const newName = container.querySelector('#editProfileName')?.value?.trim();
      const newDist = container.querySelector('#editProfileDistrict')?.value;
      const newPin = container.querySelector('#editProfilePin')?.value?.trim();

      await window.AuthService.updateUserProfile({
        name: newName || profile.name,
        district: newDist || profile.district,
        pincode: newPin || profile.pincode
      });
      this.renderMySpace(container);
    });

    // Bind Remove Shortlist Buttons
    container.querySelectorAll('.btn-remove-shortlist').forEach(btn => {
      btn.addEventListener('click', async () => {
        const removeId = btn.getAttribute('data-remove-id');
        await window.AuthService.toggleCollegeBookmark(removeId);
        this.renderMySpace(container);
      });
    });
  }
};

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

