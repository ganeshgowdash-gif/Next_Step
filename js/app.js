/**
 * Next Step Karnataka (ಮುಂದಿನ ಹೆಜ್ಜೆ) - Application Controller & Hash Router
 * Classic Editorial Educational Architecture
 * Focused on the 4 Core Questions:
 * 1. What can I do next?
 * 2. What opportunities and career paths do I have?
 * 3. Where can I go from here? (Roadmaps & Alternatives)
 * 4. Which platforms, exams, portals and programs help me get there?
 */

const App = {
  // User State persisted in localStorage
  userState: {
    // Screen A: Current qualification
    // '10th' | 'puc_1st' | 'puc_2nd' | 'puc_completed' | 'diploma' | 'iti' | 'bachelor' | 'master'
    qualification: localStorage.getItem('nextstep_user_qualification') || localStorage.getItem('nextstep_user_level') || 'puc_completed',
    // Screen B: Stream for PUC
    stream: localStorage.getItem('nextstep_user_stream') || 'science',
    // Screen B: Subjects array for PUC
    subjects: (() => {
      try {
        const stored = localStorage.getItem('nextstep_user_subjects');
        if (stored) return JSON.parse(stored);
      } catch (e) {}
      return ['physics', 'chemistry', 'mathematics', 'biology'];
    })(),
    // Screen B: Branch (for Diploma) or Trade (for ITI)
    branchOrTrade: localStorage.getItem('nextstep_user_branch_trade') || '',
    // Screen B: Duration for ITI ('1' or '2' years)
    duration: localStorage.getItem('nextstep_user_duration') || '2',
    // Screen B: Degree name for Bachelor's
    degree: localStorage.getItem('nextstep_user_degree') || '',
    // Screen C: Interests multi-select chips
    interests: (() => {
      try {
        const stored = localStorage.getItem('nextstep_user_interests');
        if (stored) return JSON.parse(stored);
      } catch (e) {}
      return [];
    })(),
    skippedInterests: localStorage.getItem('nextstep_user_skipped') === 'true',
    // Step 1 sub-screen: 'A' | 'B'
    screenStep: 'A',
    searchQuery: '',
    pathFilterLevel: 'all',
    platformCategory: 'all',
    resultsActiveTab: 'all',
    ineligibleSearchQuery: ''
  },

  async init() {
    // 1. Initialize Theme (Light / Dark)
    this.initTheme();

    // 2. Load Data (API with offline fallback)
    await AppData.init();

    // Expose Pathway Engine globally
    window.PathwayEngine = window.PathwayEngine || (typeof PathwayEngine !== 'undefined' ? PathwayEngine : null);
    window.getEligibleCourses = (level, stream, subjects, list) => {
      if (window.PathwayEngine) {
        const res = window.PathwayEngine.getNextOptions(level, stream, subjects, '', [], list);
        return res.eligibleCourses;
      }
      return [];
    };

    // 3. Initialize Language
    setLanguage(currentLang);

    // 4. Initialize Sub-engines
    if (window.QuizEngine) QuizEngine.init();
    if (window.FAQsEngine) FAQsEngine.init();
    if (window.AuthService) AuthService.init();

    // 5. Setup Router & Global Listeners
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

    const userIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

    if (navAuthBtn) {
      if (isLogged) {
        navAuthBtn.href = '#/myspace';
        navAuthBtn.classList.add('logged-in');
        navAuthBtn.innerHTML = `${userIcon}<span class="auth-label">${name}</span>`;
        navAuthBtn.title = `${name} - My Space`;
      } else {
        navAuthBtn.href = '#/auth';
        navAuthBtn.classList.remove('logged-in');
        navAuthBtn.innerHTML = `${userIcon}<span class="auth-label" data-i18n="navLogin">${getTranslation('navLogin')}</span>`;
        navAuthBtn.title = 'Student Login or My Space';
      }
    }

    if (mobileAuthLink) {
      if (isLogged) {
        mobileAuthLink.href = '#/myspace';
        mobileAuthLink.textContent = `${name} (${getTranslation('navMySpace')})`;
      } else {
        mobileAuthLink.href = '#/auth';
        mobileAuthLink.textContent = getTranslation('navLogin');
      }
    }
  },

  initTheme() {
    const savedTheme = localStorage.getItem('nextstep_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    this.updateThemeButton(theme);
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = (current === 'dark') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('nextstep_theme', next);
    this.updateThemeButton(next);
  },

  updateThemeButton(theme) {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (!themeBtn) return;
    if (theme === 'dark') {
      themeBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
      themeBtn.title = 'Switch to Light Mode';
    } else {
      themeBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
      themeBtn.title = 'Switch to Dark Mode';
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
        mobileDrawer.style.display = (mobileDrawer.style.display === 'block') ? 'none' : 'block';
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
    localStorage.setItem('nextstep_user_qualification', this.userState.qualification);
    localStorage.setItem('nextstep_user_level', this.userState.qualification);
    localStorage.setItem('nextstep_user_stream', this.userState.stream);
    localStorage.setItem('nextstep_user_subjects', JSON.stringify(this.userState.subjects || []));
    localStorage.setItem('nextstep_user_branch_trade', this.userState.branchOrTrade || '');
    localStorage.setItem('nextstep_user_duration', this.userState.duration || '2');
    localStorage.setItem('nextstep_user_degree', this.userState.degree || '');
    localStorage.setItem('nextstep_user_interests', JSON.stringify(this.userState.interests || []));
    localStorage.setItem('nextstep_user_skipped', this.userState.skippedInterests ? 'true' : 'false');

    if (window.AuthService && window.AuthService.isLoggedIn()) {
      window.AuthService.updateUserProfile({
        qualification: this.userState.qualification,
        level: this.userState.qualification,
        stream: this.userState.stream,
        subjects: this.userState.subjects,
        branchOrTrade: this.userState.branchOrTrade,
        duration: this.userState.duration,
        degree: this.userState.degree,
        savedInterests: this.userState.interests
      });
    }
  },

  // Route Controller
  handleRoute() {
    const rawHash = window.location.hash || '#/';
    const route = rawHash.replace(/^#\/?/, '').split('?')[0];
    const appContainer = document.getElementById('appView');
    if (!appContainer) return;

    // Update active nav links
    document.querySelectorAll('.nav-link, .mobile-bottom-item').forEach(el => {
      el.classList.remove('active');
      const href = el.getAttribute('href');
      if (!href) return;
      const targetRoute = href.replace(/^#\/?/, '');
      
      if ((route === '' || route === 'home') && (targetRoute === '' || targetRoute === 'home')) {
        el.classList.add('active');
      } else if (route.startsWith('step') && (targetRoute === 'step1' || targetRoute === '')) {
        if (targetRoute === 'step1') el.classList.add('active');
      } else if (route === 'results' && targetRoute === 'step1') {
        el.classList.add('active');
      } else if (route === 'tree' && targetRoute === 'tree') {
        el.classList.add('active');
      } else if ((route === 'paths' || route.startsWith('course/') || route.startsWith('path/')) && targetRoute === 'paths') {
        el.classList.add('active');
      } else if ((route === 'platforms' || route === 'portals') && targetRoute === 'platforms') {
        el.classList.add('active');
      } else if (route === 'faq' && targetRoute === 'faq') {
        el.classList.add('active');
      } else if ((route === 'auth' || route === 'myspace') && targetRoute === 'auth') {
        el.classList.add('active');
      }
    });

    // Window scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Route Matching
    if (route === '' || route === 'home') {
      this.renderHome(appContainer);
    } else if (route === 'step1') {
      this.renderStep1(appContainer);
    } else if (route === 'step2') {
      this.renderStep2(appContainer);
    } else if (route === 'results') {
      this.renderResults(appContainer);
    } else if (route === 'tree' || route === 'pathway-tree') {
      this.renderVisualTree(appContainer);
    } else if (route === 'paths') {
      this.renderPaths(appContainer);
    } else if (route.startsWith('course/') || route.startsWith('path/')) {
      const courseId = route.split('/')[1];
      this.renderCourseDetail(appContainer, courseId);
    } else if (route === 'platforms' || route === 'portals') {
      this.renderPlatforms(appContainer);
    } else if (route === 'faq' || route === 'parents') {
      this.renderStandaloneFAQ(appContainer);
    } else if (route === 'auth') {
      if (window.AuthService && window.AuthService.isLoggedIn()) {
        window.location.hash = '#/myspace';
        return;
      }
      this.renderAuth(appContainer);
    } else if (route === 'myspace') {
      this.renderMySpace(appContainer);
    } else if (route === 'quiz') {
      this.renderStandaloneQuiz(appContainer);
    } else if (route === 'fees' || route === 'colleges') {
      // Graceful demotion redirect
      window.location.hash = '#/paths';
    } else if (route === 'scholarships' || route === 'dates') {
      window.location.hash = '#/platforms';
    } else {
      this.renderHome(appContainer);
    }
  },

  // =========================================================================
  // CORE ELIGIBILITY ENGINE (Official Criteria: NMC, AICTE, KEA, DTE, UGC)
  // =========================================================================
  getEligibleCourses(level, stream, subjects, customList) {
    const allCourses = customList || AppData.courses || [];

    const is10th = (level === 'after10' || level === 'after_10th' || level === '10th' || level === 'sslc');
    const is12th = (level === 'after12' || level === 'after_12th' || level === '12th' || level === 'pu');

    if (is10th) {
      return allCourses.filter(c => c.level === 'after_10th' || c.level === 'after10');
    }

    const normStream = (stream || 'science').toLowerCase().trim();

    let hasMaths = false;
    let hasBiology = false;
    let combination = '';

    if (Array.isArray(subjects)) {
      hasMaths = subjects.some(s => typeof s === 'string' && /math/i.test(s));
      hasBiology = subjects.some(s => typeof s === 'string' && /bio/i.test(s));
    } else if (subjects && typeof subjects === 'object') {
      combination = (subjects.combination || '').toUpperCase().trim();
      if (typeof subjects.hasMaths === 'boolean') {
        hasMaths = subjects.hasMaths;
      }
      if (typeof subjects.hasBiology === 'boolean') {
        hasBiology = subjects.hasBiology;
      }

      if (combination) {
        if (combination === 'PCMB') {
          if (typeof subjects.hasMaths !== 'boolean') hasMaths = true;
          if (typeof subjects.hasBiology !== 'boolean') hasBiology = true;
        } else if (['PCMC', 'PCME', 'PCMS'].includes(combination)) {
          if (typeof subjects.hasMaths !== 'boolean') hasMaths = true;
          if (typeof subjects.hasBiology !== 'boolean') hasBiology = false;
        } else if (combination === 'PCB') {
          if (typeof subjects.hasMaths !== 'boolean') hasMaths = false;
          if (typeof subjects.hasBiology !== 'boolean') hasBiology = true;
        }
      }
    }

    const after12Courses = allCourses.filter(c => c.level === 'after_12th' || c.level === 'after12');

    return after12Courses.filter(course => {
      const allowed = course.allowedStreams || ['science', 'commerce', 'arts'];

      if (normStream !== 'any') {
        if (!allowed.includes(normStream) && !allowed.includes('all')) {
          return false;
        }
      }

      if (course.requiresBiology && !hasBiology) {
        return false;
      }

      if (course.requiresMaths && !hasMaths) {
        return false;
      }

      if (normStream === 'commerce' || normStream === 'arts') {
        if ((course.requiresBiology || course.requiresMaths) && !allowed.includes(normStream)) {
          return false;
        }
      }

      return true;
    });
  },

  // Helper: Group courses into the 5 official tabs/groups
  groupCourses(list) {
    return {
      study: list.filter(c => (c.pathGroup === 'study' || c.category === 'study') && c.pathGroup !== 'diploma_technical'),
      diploma_technical: list.filter(c => c.pathGroup === 'diploma_technical' || (c.category === 'skill' && c.id.startsWith('diploma-'))),
      skill: list.filter(c => (c.pathGroup === 'skill' || c.category === 'skill') && !c.id.startsWith('diploma-')),
      govt_defence: list.filter(c => c.pathGroup === 'govt_defence' || c.category === 'govt_defence'),
      entrepreneurship: list.filter(c => c.pathGroup === 'entrepreneurship' || c.category === 'entrepreneurship')
    };
  },

  // Helper: Generate Clean Editorial Path Card
  generatePathCardHTML(c, isKn) {
    const name = isKn ? (c.nameKn || c.name) : c.name;
    const duration = isKn ? (c.durationKn || c.duration) : c.duration;
    const overview = isKn ? (c.overviewKn || c.overview) : c.overview;
    const levelLabel = (c.level === 'after_10th' || c.level === 'after10') 
      ? (isKn ? '೧೦ನೇ ನಂತರ' : 'After 10th') 
      : (isKn ? 'ಪಿಯು ನಂತರ' : 'After PU');

    // What you can become
    let careerOutcome = '';
    if (isKn && c.jobsAfterKn && c.jobsAfterKn[0]) {
      careerOutcome = c.jobsAfterKn[0];
    } else if (c.jobsAfter && c.jobsAfter[0]) {
      careerOutcome = c.jobsAfter[0];
    } else {
      careerOutcome = c.category;
    }

    // Small cost label
    let smallCost = '';
    if (c.smallFeeNote) {
      const g = isKn ? c.smallFeeNote.govtTextKn : c.smallFeeNote.govtText;
      const p = isKn ? c.smallFeeNote.privateTextKn : c.smallFeeNote.privateText;
      smallCost = `${isKn ? 'ಸರ್ಕಾರಿ:' : 'Govt:'} ${g} | ${isKn ? 'ಖಾಸಗಿ:' : 'Pvt:'} ${p}`;
    } else if (c.feeStructure) {
      smallCost = `${isKn ? 'ಸರ್ಕಾರಿ:' : 'Govt:'} ₹${c.feeStructure.govtYearly.toLocaleString('en-IN')}/yr`;
    }

    return `
      <div class="path-editorial-card ${c._isInterestMatch ? 'highlighted-interest' : ''}">
        ${c._isInterestMatch ? `
          <div class="interest-match-badge">${getTranslation('highlightedByInterests')}</div>
        ` : ''}

        <div class="path-card-meta">
          <span class="path-level-tag">${levelLabel}</span>
          <span class="path-duration-label">${duration}</span>
          ${c.demandTag && c.demandTag !== 'none' ? `
            <span class="demand-badge ${c.demandTag}">${c.demandTag.toUpperCase()}</span>
          ` : ''}
        </div>

        <h3 class="path-card-title">${name}</h3>
        <p class="path-card-overview">${overview}</p>

        <div class="path-card-career-block">
          <div class="path-career-label">${isKn ? 'ನೀವು ಆಗಬಹುದಾದ ವೃತ್ತಿ:' : 'What you can become:'}</div>
          <div class="path-career-text">${careerOutcome}</div>
        </div>

        ${c.demandReason ? `
          <div class="popular-reason-box">
            <strong>${getTranslation('demandReasonTitle')}</strong>
            ${isKn ? (c.demandReasonKn || c.demandReason) : c.demandReason}
          </div>
        ` : ''}

        ${smallCost ? `
          <div class="path-card-cost-strip">
            <strong>${isKn ? 'ಅಂದಾಜು ವೆಚ್ಚ:' : 'Approx. Cost:'}</strong> ${smallCost}
          </div>
        ` : ''}

        <a href="#/course/${c.id}" class="btn-path-details">
          ${isKn ? 'ದಾರಿ ಮತ್ತು ರೋಡ್‌ಮ್ಯಾಪ್ ನೋಡಿ →' : 'View Path & Roadmap →'}
        </a>
      </div>
    `;
  },

  // =========================================================================
  // VIEW 1: CLASSIC EDITORIAL HOME PAGE (#/)
  // Answering the 4 Fundamental Questions
  // =========================================================================
  renderHome(container) {
    const isKn = (currentLang === 'kn');

    container.innerHTML = `
      <!-- Hero Section -->
      <section class="home-hero-section">
        <div class="container home-hero-grid">
          <div>
            <span class="hero-editorial-badge">${isKn ? 'ಕರ್ನಾಟಕ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿ' : 'Higher Education & Career Pathways'}</span>
            <h1 class="home-headline">${getTranslation('homeHeroHeadline')}</h1>
            <p class="home-subhead">${getTranslation('homeHeroSubhead')}</p>

            <div class="hero-actions-group">
              <a href="#/step1" class="btn-editorial-primary" id="btnHomeStartGuide">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                <span>${getTranslation('btnStartGuide')}</span>
              </a>
              <a href="#/paths" class="btn-editorial-secondary">
                <span>${getTranslation('btnBrowsePaths')}</span>
              </a>
            </div>

            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
              <button type="button" class="level-filter-btn active" id="btnQuick10th" style="padding: 0.45rem 0.85rem; font-size: 0.82rem;">
                ${getTranslation('btnStart10th')} →
              </button>
              <button type="button" class="level-filter-btn" id="btnQuickPU" style="padding: 0.45rem 0.85rem; font-size: 0.82rem;">
                ${getTranslation('btnStartPU')} →
              </button>
            </div>

            <div class="mission-strip">
              ${getTranslation('homeMissionNote')}
            </div>
          </div>

          <div class="hero-photo-frame">
            <img 
              src="assets/images/hero-students.jpg" 
              alt="Students in Karnataka discussing education and future opportunities" 
              class="hero-photo-img"
              loading="eager"
            >
            <span class="photo-credit-tag">Photo by Alexis Brown on Unsplash</span>
          </div>
        </div>
      </section>

      <!-- The 4 Core Questions Section -->
      <section class="questions-section">
        <div class="container">
          <div class="section-editorial-header">
            <div class="editorial-kicker">${isKn ? 'ಗುರಿ ಮತ್ತು ಉದ್ದೇಶ' : 'The Core Purpose'}</div>
            <h2 class="editorial-section-title">${getTranslation('fourQuestionsHeading')}</h2>
            <p class="editorial-section-subhead">${getTranslation('fourQuestionsSubhead')}</p>
          </div>

          <div class="questions-grid">
            <!-- Question 1 -->
            <div class="question-editorial-card">
              <span class="question-numeral">I</span>
              <h3 class="question-card-title">${getTranslation('q1Title')}</h3>
              <p class="question-card-text">${getTranslation('q1Text')}</p>
            </div>

            <!-- Question 2 -->
            <div class="question-editorial-card">
              <span class="question-numeral">II</span>
              <h3 class="question-card-title">${getTranslation('q2Title')}</h3>
              <p class="question-card-text">${getTranslation('q2Text')}</p>
            </div>

            <!-- Question 3 -->
            <div class="question-editorial-card">
              <span class="question-numeral">III</span>
              <h3 class="question-card-title">${getTranslation('q3Title')}</h3>
              <p class="question-card-text">${getTranslation('q3Text')}</p>
            </div>

            <!-- Question 4 -->
            <div class="question-editorial-card">
              <span class="question-numeral">IV</span>
              <h3 class="question-card-title">${getTranslation('q4Title')}</h3>
              <p class="question-card-text">${getTranslation('q4Text')}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Four Ways to Move Forward Section -->
      <section class="pathways-overview-section">
        <div class="container">
          <div class="section-editorial-header">
            <div class="editorial-kicker">${isKn ? 'ಮಾರ್ಗಗಳ ವಿಂಗಡಣೆ' : 'Four Pathways'}</div>
            <h2 class="editorial-section-title">${getTranslation('pathwaysOverviewHeading')}</h2>
            <p class="editorial-section-subhead">${getTranslation('pathwaysOverviewSubhead')}</p>
          </div>

          <div class="overview-editorial-grid">
            <!-- 1. Study paths -->
            <div class="overview-editorial-card">
              <div>
                <h3 class="overview-card-title">${getTranslation('groupStudy')}</h3>
                <p class="overview-card-desc">${getTranslation('groupStudyDesc')}</p>
              </div>
              <a href="#/paths" class="overview-card-link">
                <span>${isKn ? 'ಅಧ್ಯಯನ ದಾರಿಗಳನ್ನು ನೋಡಿ' : 'Explore Study Paths'}</span> →
              </a>
            </div>

            <!-- 2. Skill and job paths -->
            <div class="overview-editorial-card">
              <div>
                <h3 class="overview-card-title">${getTranslation('groupSkill')}</h3>
                <p class="overview-card-desc">${getTranslation('groupSkillDesc')}</p>
              </div>
              <a href="#/paths" class="overview-card-link">
                <span>${isKn ? 'ಕೌಶಲ್ಯ ದಾರಿಗಳನ್ನು ನೋಡಿ' : 'Explore Skill Paths'}</span> →
              </a>
            </div>

            <!-- 3. Government and defence paths -->
            <div class="overview-editorial-card">
              <div>
                <h3 class="overview-card-title">${getTranslation('groupGovt')}</h3>
                <p class="overview-card-desc">${getTranslation('groupGovtDesc')}</p>
              </div>
              <a href="#/paths" class="overview-card-link">
                <span>${isKn ? 'ರಕ್ಷಣಾ & ಸರ್ಕಾರಿ ದಾರಿಗಳು' : 'Explore Defence Paths'}</span> →
              </a>
            </div>

            <!-- 4. Entrepreneurship and other paths -->
            <div class="overview-editorial-card">
              <div>
                <h3 class="overview-card-title">${getTranslation('groupEntre')}</h3>
                <p class="overview-card-desc">${getTranslation('groupEntreDesc')}</p>
              </div>
              <a href="#/paths" class="overview-card-link">
                <span>${isKn ? 'ಉದ್ಯಮಶೀಲತೆ ದಾರಿಗಳು' : 'Explore Ventures'}</span> →
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    // Bind Quick Start Buttons
    document.getElementById('btnQuick10th')?.addEventListener('click', () => {
      this.userState.level = 'after_10th';
      this.saveUserState();
      window.location.hash = '#/step2';
    });

    document.getElementById('btnQuickPU')?.addEventListener('click', () => {
      this.userState.level = 'after_12th';
      this.saveUserState();
      window.location.hash = '#/step1';
    });
  },

  // =========================================================================
  // VIEW 2: STEP 1 OF 3 (INTAKE: WHAT THE STUDENT TELLS US)
  // Screen A: Current Qualification (10th, PUC 1/2/completed, Diploma, ITI, Bachelor, Master)
  // Screen B: Stream & Subjects / Branch / Trade (Strictly according to Qualification)
  // =========================================================================
  renderStep1(container) {
    const isKn = (currentLang === 'kn');
    const screenStep = this.userState.screenStep || 'A';

    // -------------------------------------------------------------
    // SCREEN A: Current Qualification Selector
    // -------------------------------------------------------------
    if (screenStep === 'A') {
      const qualifications = [
        { id: '10th', titleKey: 'qual10th', descKey: 'qual10thDesc', badge: isKn ? 'ಹಂತ ೧' : 'Level 1' },
        { id: 'puc_1st', titleKey: 'qualPUC1', descKey: 'qualPUC1Desc', badge: isKn ? 'ಪಿಯು ೧' : 'PU 1' },
        { id: 'puc_2nd', titleKey: 'qualPUC2', descKey: 'qualPUC2Desc', badge: isKn ? 'ಪಿಯು ೨' : 'PU 2' },
        { id: 'puc_completed', titleKey: 'qualPUCCompleted', descKey: 'qualPUCCompletedDesc', badge: isKn ? 'ಪಿಯು ಮುಗಿದಿದೆ' : 'PU Pass' },
        { id: 'diploma', titleKey: 'qualDiploma', descKey: 'qualDiplomaDesc', badge: isKn ? 'ಪಾಲಿಟೆಕ್ನಿಕ್' : 'Polytechnic' },
        { id: 'iti', titleKey: 'qualITI', descKey: 'qualITIDesc', badge: isKn ? 'ಕೈಗಾರಿಕಾ ತರಬೇತಿ' : 'Vocational' },
        { id: 'bachelor', titleKey: 'qualBachelor', descKey: 'qualBachelorDesc', badge: isKn ? 'ಪದವೀಧರರು' : 'Graduate' },
        { id: 'master', titleKey: 'qualMaster', descKey: 'qualMasterDesc', badge: isKn ? 'ಸ್ನಾತಕೋತ್ತರ' : 'Postgraduate' }
      ];

      container.innerHTML = `
        <div class="step-flow-wrap" style="max-width: 960px;">
          <!-- Stepper Progress Header -->
          <div class="step-stepper-header">
            <div class="step-stepper-meta">
              <span>${getTranslation('step1Of3')} • ${isKn ? 'ಪರದೆ ಎ: ಪ್ರಸ್ತುತ ಅರ್ಹತೆ' : 'Screen A: Current Qualification'}</span>
              <span class="step-stepper-pill">33%</span>
            </div>
            <div class="step-bar-bg">
              <div class="step-bar-fill" style="width: 33.3%;"></div>
            </div>
          </div>

          <!-- Step Card -->
          <div class="step-view-card">
            <h1 class="step-screen-title">${getTranslation('step1Heading')}</h1>
            <p class="step-screen-desc">${getTranslation('step1Subtitle')}</p>

            <div class="qual-cards-grid">
              ${qualifications.map(q => {
                const isActive = (this.userState.qualification === q.id);
                return `
                  <div class="qual-select-card ${isActive ? 'active' : ''}" data-qual-id="${q.id}">
                    <span class="qual-card-badge">${q.badge}</span>
                    <h3 class="qual-card-title">${getTranslation(q.titleKey)}</h3>
                    <p class="qual-card-desc">${getTranslation(q.descKey)}</p>
                    <div class="qual-check-indicator">
                      <span>${isActive ? '✓' : '○'}</span>
                      <span>${isActive ? (isKn ? 'ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ' : 'Selected') : (isKn ? 'ಆಯ್ಕೆಮಾಡಿ' : 'Select')}</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Action Footer -->
            <div class="step-actions-footer">
              <div style="font-size: 0.85rem; color: var(--text-subtle);">
                ${isKn ? 'ಅರ್ಹತೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮುಂದಿನ ಹಂತಕ್ಕೆ ಸಾಗಿ.' : 'Select your qualification to proceed.'}
              </div>
              <button type="button" class="btn-step-next" id="btnContinueFromScreenA">
                <span>${getTranslation('btnContinueToSubjects')}</span> →
              </button>
            </div>
          </div>
        </div>
      `;

      // Bind qualification card clicks
      container.querySelectorAll('.qual-select-card').forEach(card => {
        card.addEventListener('click', () => {
          container.querySelectorAll('.qual-select-card').forEach(c => {
            c.classList.remove('active');
            const ind = c.querySelector('.qual-check-indicator');
            if (ind) ind.innerHTML = `<span>○</span> <span>${isKn ? 'ಆಯ್ಕೆಮಾಡಿ' : 'Select'}</span>`;
          });
          card.classList.add('active');
          const activeInd = card.querySelector('.qual-check-indicator');
          if (activeInd) activeInd.innerHTML = `<span>✓</span> <span>${isKn ? 'ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ' : 'Selected'}</span>`;

          this.userState.qualification = card.getAttribute('data-qual-id');
          this.saveUserState();
        });
      });

      // Continue Button
      document.getElementById('btnContinueFromScreenA')?.addEventListener('click', () => {
        const q = this.userState.qualification;
        if (q === '10th' || q === 'master') {
          // No stream/subjects needed; directly proceed to Interests
          this.saveUserState();
          window.location.hash = '#/step2';
        } else {
          // Proceed to Screen B for subjects / trade / branch
          this.userState.screenStep = 'B';
          this.saveUserState();
          this.renderStep1(container);
        }
      });
      return;
    }

    // -------------------------------------------------------------
    // SCREEN B: Stream, Exact Subjects, Branch, or Trade
    // -------------------------------------------------------------
    const qual = this.userState.qualification || 'puc_completed';
    const isPUC = (qual === 'puc_1st' || qual === 'puc_2nd' || qual === 'puc_completed');
    const isDiploma = (qual === 'diploma');
    const isITI = (qual === 'iti');
    const isBachelor = (qual === 'bachelor');

    // Available subjects by PU stream
    const subjectDefinitions = {
      science: [
        { id: 'physics', labelKey: 'subjPhysics', default: true },
        { id: 'chemistry', labelKey: 'subjChemistry', default: true },
        { id: 'mathematics', labelKey: 'subjMathematics', default: true },
        { id: 'biology', labelKey: 'subjBiology', default: true },
        { id: 'computer_science', labelKey: 'subjCS', default: false },
        { id: 'electronics', labelKey: 'subjElectronics', default: false },
        { id: 'statistics', labelKey: 'subjStatistics', default: false },
        { id: 'other', labelKey: 'subjOther', default: false }
      ],
      commerce: [
        { id: 'accountancy', labelKey: 'subjAccountancy', default: true },
        { id: 'business_studies', labelKey: 'subjBusinessStudies', default: true },
        { id: 'economics', labelKey: 'subjEconomics', default: true },
        { id: 'mathematics', labelKey: 'subjMathematics', default: false },
        { id: 'computer_science', labelKey: 'subjCS', default: false },
        { id: 'statistics', labelKey: 'subjStatistics', default: false },
        { id: 'other', labelKey: 'subjOther', default: false }
      ],
      arts: [
        { id: 'history', labelKey: 'subjHistory', default: true },
        { id: 'economics', labelKey: 'subjEconomics', default: true },
        { id: 'political_science', labelKey: 'subjPoliticalScience', default: true },
        { id: 'sociology', labelKey: 'subjSociology', default: true },
        { id: 'psychology', labelKey: 'subjPsychology', default: false },
        { id: 'geography', labelKey: 'subjGeography', default: false },
        { id: 'languages', labelKey: 'subjLanguages', default: false },
        { id: 'other', labelKey: 'subjOther', default: false }
      ],
      vocational: [
        { id: 'vocational_theory', labelKey: 'subjOther', default: true },
        { id: 'vocational_practicals', labelKey: 'subjOther', default: true }
      ]
    };

    // Quick Combinations for PU
    const puPresets = {
      science: [
        { label: 'PCMB', subjects: ['physics', 'chemistry', 'mathematics', 'biology'] },
        { label: 'PCMC', subjects: ['physics', 'chemistry', 'mathematics', 'computer_science'] },
        { label: 'PCME', subjects: ['physics', 'chemistry', 'mathematics', 'electronics'] },
        { label: 'PCB (No Maths)', subjects: ['physics', 'chemistry', 'biology'] }
      ],
      commerce: [
        { label: 'CEBA (CS)', subjects: ['computer_science', 'economics', 'business_studies', 'accountancy'] },
        { label: 'SEBA (Stats)', subjects: ['statistics', 'economics', 'business_studies', 'accountancy'] },
        { label: 'MEBA (Maths)', subjects: ['mathematics', 'economics', 'business_studies', 'accountancy'] }
      ],
      arts: [
        { label: 'HEPS', subjects: ['history', 'economics', 'political_science', 'sociology'] },
        { label: 'HESP (Psych)', subjects: ['history', 'economics', 'sociology', 'psychology'] }
      ]
    };

    // Diploma branches
    const diplomaBranches = [
      { id: 'cse', label: 'Computer Science & Engineering (CSE)' },
      { id: 'ise', label: 'Information Science & Engineering (ISE)' },
      { id: 'mechanical', label: 'Mechanical Engineering' },
      { id: 'civil', label: 'Civil Engineering' },
      { id: 'eee', label: 'Electrical & Electronics Engineering (EEE)' },
      { id: 'ece', label: 'Electronics & Communication Engineering (ECE)' },
      { id: 'automobile', label: 'Automobile Engineering' },
      { id: 'pharmacy', label: 'Diploma in Pharmacy (D.Pharm)' },
      { id: 'commercial_practice', label: 'Commercial Practice / Secretarial' },
      { id: 'other', label: 'Other Recognized Polytechnic Branch' }
    ];

    // ITI trades
    const itiTrades = [
      { id: 'electrician', label: 'Electrician (2-Year Trade)' },
      { id: 'fitter', label: 'Fitter (2-Year Trade)' },
      { id: 'welder', label: 'Welder (1 or 2-Year Trade)' },
      { id: 'electronics_mechanic', label: 'Electronics Mechanic (2-Year Trade)' },
      { id: 'copa', label: 'COPA - Computer Operator & Programming (1-Year)' },
      { id: 'draughtsman', label: 'Draughtsman Civil / Mech (2-Year Trade)' },
      { id: 'motor_vehicle_mechanic', label: 'Mechanic Motor Vehicle (MMV)' },
      { id: 'turner', label: 'Turner / Machinist (2-Year Trade)' },
      { id: 'other', label: 'Other ITI Trade' }
    ];

    // Bachelor degrees
    const bachelorDegrees = [
      { id: 'b_e_btech', labelKey: 'degEngineering' },
      { id: 'bcom_bba', labelKey: 'degCommerce' },
      { id: 'bsc_bio', labelKey: 'degScienceBio' },
      { id: 'bsc_maths', labelKey: 'degScienceMaths' },
      { id: 'ba_humanities', labelKey: 'degArts' },
      { id: 'other', labelKey: 'degOther' }
    ];

    const currentStream = this.userState.stream || 'science';
    const activeSubjects = subjectDefinitions[currentStream] || subjectDefinitions.science;
    const activePresets = puPresets[currentStream] || [];

    container.innerHTML = `
      <div class="step-flow-wrap" style="max-width: 960px;">
        <!-- Stepper Progress Header -->
        <div class="step-stepper-header">
          <div class="step-stepper-meta">
            <span>${getTranslation('step1Of3')} • ${isKn ? 'ಪರದೆ ಬಿ: ವಿಷಯ & ಶಾಖೆ ವಿವರ' : 'Screen B: Stream & Subject Details'}</span>
            <span class="step-stepper-pill">50%</span>
          </div>
          <div class="step-bar-bg">
            <div class="step-bar-fill" style="width: 50%;"></div>
          </div>
        </div>

        <!-- Step Card -->
        <div class="step-view-card">
          <h2 class="step-screen-title">${getTranslation('screenBHeading')}</h2>
          <p class="step-screen-desc">${getTranslation('screenBSubtitle')}</p>

          ${isPUC ? `
            <!-- PU STREAM SELECTION -->
            <label class="stream-prompt-label">${getTranslation('puStreamPrompt')}</label>
            <div class="stream-pills-row" style="margin-bottom: 1.5rem;">
              <button type="button" class="stream-pill-btn ${currentStream === 'science' ? 'active' : ''}" data-stream="science">${getTranslation('streamScience')}</button>
              <button type="button" class="stream-pill-btn ${currentStream === 'commerce' ? 'active' : ''}" data-stream="commerce">${getTranslation('streamCommerce')}</button>
              <button type="button" class="stream-pill-btn ${currentStream === 'arts' ? 'active' : ''}" data-stream="arts">${getTranslation('streamArts')}</button>
              <button type="button" class="stream-pill-btn ${currentStream === 'vocational' ? 'active' : ''}" data-stream="vocational">${getTranslation('streamVocational')}</button>
            </div>

            <!-- QUICK COMBINATIONS PRESETS -->
            ${activePresets.length > 0 ? `
              <div style="margin-bottom: 1.25rem;">
                <span style="font-size: 0.82rem; font-weight: 600; color: var(--text-subtle); display: block; margin-bottom: 0.5rem;">
                  ${isKn ? 'ತ್ವರಿತ ಕಾಂಬಿನೇಷನ್ ಆಯ್ಕೆ (Quick Presets):' : 'Quick Combination Presets:'}
                </span>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                  ${activePresets.map(p => `
                    <button type="button" class="level-filter-btn btn-preset-combo" data-preset='${JSON.stringify(p.subjects)}' style="font-size: 0.8rem; padding: 0.35rem 0.75rem;">
                      ${p.label}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- SUBJECT CHECKBOXES -->
            <label class="stream-prompt-label">${getTranslation('promptSelectSubjects')}</label>
            <div class="subject-checklist-grid" id="subjectsChecklistContainer">
              ${activeSubjects.map(s => {
                const isChecked = (this.userState.subjects || []).includes(s.id);
                return `
                  <label class="subject-checkbox-item ${isChecked ? 'checked' : ''}">
                    <input type="checkbox" value="${s.id}" ${isChecked ? 'checked' : ''} class="subject-input-check">
                    <span>${getTranslation(s.labelKey)}</span>
                  </label>
                `;
              }).join('')}
            </div>

            <div style="background-color: var(--bg-surface-subtle); border-left: 3px solid var(--accent-gold); padding: 0.75rem 1rem; border-radius: var(--radius-xs); font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.5rem;">
              <strong>${isKn ? 'ಅರ್ಹತಾ ನಿಯಮ:' : 'Eligibility Rule:'}</strong> 
              ${isKn 
                ? 'ಇಂಜಿನಿಯರಿಂಗ್/ಆರ್ಕಿಟೆಕ್ಚರ್‌ಗೆ ಗಣಿತ ಕಡ್ಡಾಯ; ಎಂಬಿಬಿಎಸ್/ನರ್ಸಿಂಗ್/ಕೃಷಿ/ಬಯೋಟೆಕ್‌ಗೆ ಜೀವಶಾಸ್ತ್ರ ಕಡ್ಡಾಯ.' 
                : 'Engineering/Architecture strictly requires Mathematics; MBBS/Dental/Nursing/Agriculture/Biotech requires Biology.'}
            </div>
          ` : ''}

          ${isDiploma ? `
            <!-- DIPLOMA BRANCH SELECTOR -->
            <label class="stream-prompt-label">${getTranslation('promptSelectBranch')}</label>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0.75rem; margin-bottom: 1.5rem;">
              ${diplomaBranches.map(b => {
                const isActive = (this.userState.branchOrTrade === b.id || (!this.userState.branchOrTrade && b.id === 'cse'));
                return `
                  <button type="button" class="qual-select-card ${isActive ? 'active' : ''} btn-branch-select" data-branch="${b.id}" style="padding: 1rem 1.15rem;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: var(--text-main);">${b.label}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <div style="background-color: var(--bg-surface-subtle); border-left: 3px solid var(--accent-gold); padding: 0.75rem 1rem; border-radius: var(--radius-xs); font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.5rem;">
              <strong>${isKn ? 'ಕರ್ನಾಟಕ DTE & DCET ನಿಯಮ:' : 'Karnataka DTE & DCET Rule:'}</strong> 
              ${isKn 
                ? 'ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ಶಾಖೆಯ ಆಧಾರದಲ್ಲಿ ಮಾತ್ರ ಸಂಬಂಧಿತ ಇಂಜಿನಿಯರಿಂಗ್ (BE) ೨ನೇ ವರ್ಷಕ್ಕೆ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ ಸಾಧ್ಯ.' 
                : 'Lateral entry into 2nd year B.E. via DCET is strictly branch-specific (e.g. Diploma CSE -> BE CSE/ISE).'}
            </div>
          ` : ''}

          ${isITI ? `
            <!-- ITI TRADE SELECTOR -->
            <label class="stream-prompt-label">${getTranslation('promptSelectTrade')}</label>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0.75rem; margin-bottom: 1.5rem;">
              ${itiTrades.map(t => {
                const isActive = (this.userState.branchOrTrade === t.id || (!this.userState.branchOrTrade && t.id === 'electrician'));
                return `
                  <button type="button" class="qual-select-card ${isActive ? 'active' : ''} btn-trade-select" data-trade="${t.id}" style="padding: 1rem 1.15rem;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: var(--text-main);">${t.label}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <!-- ITI DURATION -->
            <label class="stream-prompt-label">${getTranslation('promptSelectDuration')}</label>
            <div class="stream-pills-row" style="margin-bottom: 1.5rem;">
              <button type="button" class="stream-pill-btn ${this.userState.duration === '1' ? 'active' : ''}" data-duration="1">${getTranslation('duration1Yr')}</button>
              <button type="button" class="stream-pill-btn ${this.userState.duration !== '1' ? 'active' : ''}" data-duration="2">${getTranslation('duration2Yr')}</button>
            </div>

            <div style="background-color: var(--bg-surface-subtle); border-left: 3px solid var(--accent-gold); padding: 0.75rem 1rem; border-radius: var(--radius-xs); font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.5rem;">
              <strong>${isKn ? 'ಐಟಿಐ ಲ್ಯಾಟರಲ್ ನಿಯಮ:' : 'ITI Progression Rule:'}</strong> 
              ${isKn 
                ? '೨ ವರ್ಷದ ಐಟಿಐ ಮುಗಿಸಿದವರು ಸಂಬಂಧಿತ ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ ಪಡೆಯಬಹುದು (ಉದಾ: ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ -> ಡಿಪ್ಲೊಮಾ EEE).' 
                : '2-Year ITI holders are eligible for direct lateral entry into 2nd year of related Diploma programs. Direct engineering degree entry requires completing diploma first.'}
            </div>
          ` : ''}

          ${isBachelor ? `
            <!-- BACHELOR DEGREE SELECTOR -->
            <label class="stream-prompt-label">${getTranslation('promptSelectDegree')}</label>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0.75rem; margin-bottom: 1.5rem;">
              ${bachelorDegrees.map(d => {
                const isActive = (this.userState.degree === d.id || (!this.userState.degree && d.id === 'bcom_bba'));
                return `
                  <button type="button" class="qual-select-card ${isActive ? 'active' : ''} btn-degree-select" data-degree="${d.id}" style="padding: 1rem 1.15rem;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: var(--text-main);">${getTranslation(d.labelKey)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          ` : ''}

          <!-- Action Footer -->
          <div class="step-actions-footer">
            <button type="button" class="btn-step-skip" id="btnBackToScreenA">
              ← ${getTranslation('btnBack')}
            </button>
            <button type="button" class="btn-step-next" id="btnContinueToInterests">
              <span>${getTranslation('btnContinueToInterests')}</span> →
            </button>
          </div>
        </div>
      </div>
    `;

    // Event Bindings for Screen B:
    // 1. Back to Screen A
    document.getElementById('btnBackToScreenA')?.addEventListener('click', () => {
      this.userState.screenStep = 'A';
      this.saveUserState();
      this.renderStep1(container);
    });

    // 2. Stream Pill Toggle
    container.querySelectorAll('.stream-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const stream = btn.getAttribute('data-stream');
        const duration = btn.getAttribute('data-duration');
        if (stream) {
          this.userState.stream = stream;
          // Set default subjects for chosen stream
          const defs = subjectDefinitions[stream] || [];
          this.userState.subjects = defs.filter(d => d.default).map(d => d.id);
          this.saveUserState();
          this.renderStep1(container);
        } else if (duration) {
          this.userState.duration = duration;
          this.saveUserState();
          this.renderStep1(container);
        }
      });
    });

    // 3. Preset Combinations Click
    container.querySelectorAll('.btn-preset-combo').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          const subjects = JSON.parse(btn.getAttribute('data-preset'));
          this.userState.subjects = subjects;
          this.saveUserState();
          this.renderStep1(container);
        } catch (e) {}
      });
    });

    // 4. Subject Checkboxes Toggle
    container.querySelectorAll('.subject-input-check').forEach(chk => {
      chk.addEventListener('change', () => {
        const selected = [];
        container.querySelectorAll('.subject-input-check:checked').forEach(c => selected.push(c.value));
        this.userState.subjects = selected;
        this.saveUserState();
        // Update visual check card
        chk.closest('.subject-checkbox-item')?.classList.toggle('checked', chk.checked);
      });
    });

    // 5. Diploma Branch Buttons
    container.querySelectorAll('.btn-branch-select').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.btn-branch-select').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.userState.branchOrTrade = btn.getAttribute('data-branch');
        this.saveUserState();
      });
    });

    // 6. ITI Trade Buttons
    container.querySelectorAll('.btn-trade-select').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.btn-trade-select').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.userState.branchOrTrade = btn.getAttribute('data-trade');
        this.saveUserState();
      });
    });

    // 7. Bachelor Degree Buttons
    container.querySelectorAll('.btn-degree-select').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.btn-degree-select').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.userState.degree = btn.getAttribute('data-degree');
        this.saveUserState();
      });
    });

    // 8. Continue to Step 2 (Interests)
    document.getElementById('btnContinueToInterests')?.addEventListener('click', () => {
      this.saveUserState();
      window.location.hash = '#/step2';
    });
  },

  // =========================================================================
  // VIEW 3: STEP 2 OF 3 (SCREEN C - INTERESTS: RANKING ONLY)
  // Interests only rank and highlight. They NEVER hide or override eligibility.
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
      <div class="step-flow-wrap" style="max-width: 960px;">
        <!-- Progress Bar Header -->
        <div class="step-stepper-header">
          <div class="step-stepper-meta">
            <span>${getTranslation('step2Of3')} • ${isKn ? 'ಪರದೆ ಸಿ: ನಿಮ್ಮ ಆಸಕ್ತಿಗಳು' : 'Screen C: Your Interests'}</span>
            <span class="step-stepper-pill">80%</span>
          </div>
          <div class="step-bar-bg">
            <div class="step-bar-fill" style="width: 80%;"></div>
          </div>
        </div>

        <!-- Focused Step 2 Card -->
        <div class="step-view-card">
          <h2 class="step-screen-title">${getTranslation('step2Heading')}</h2>
          <p class="step-screen-desc">${getTranslation('step2Subtitle')}</p>

          <!-- Chips Grid -->
          <div class="interest-chips-grid" id="interestChipsContainer">
            ${chipsData.map(c => {
              const isSelected = (this.userState.interests || []).includes(c.id);
              return `
                <button type="button" class="interest-chip-btn ${isSelected ? 'selected' : ''}" data-chip-id="${c.id}">
                  <span>${getTranslation(c.labelKey)}</span>
                  <span class="chip-select-symbol">${isSelected ? '✓' : '+'}</span>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Unsure Reassurance Link -->
          <div class="quiz-reassurance-box">
            <span style="font-size: 0.9rem; color: var(--text-muted);">
              ${isKn ? 'ನಿಮ್ಮ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಆಸಕ್ತಿಯ ಬಗ್ಗೆ ಖಚಿತವಿಲ್ಲವೇ?' : 'Unsure which field suits your natural strengths?'}
            </span>
            <a href="#/quiz" class="quiz-link-text">
              <span>${getTranslation('linkTakeQuiz')}</span>
            </a>
          </div>

          <!-- Action Footer with Clear Skip Button -->
          <div class="step-actions-footer">
            <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
              <button type="button" class="btn-step-skip" id="btnBackToScreenB">
                ${getTranslation('btnBack')}
              </button>
              <button type="button" class="btn-step-skip" id="btnSkipInterests" style="text-decoration: underline;">
                ${getTranslation('btnSkipStep')}
              </button>
            </div>

            <button type="button" class="btn-step-next" id="btnStep2Submit">
              <span>${getTranslation('btnViewResults')}</span> →
            </button>
          </div>
        </div>
      </div>
    `;

    // Chip Toggle Click
    container.querySelectorAll('.interest-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const chipId = btn.getAttribute('data-chip-id');
        this.userState.interests = this.userState.interests || [];
        const idx = this.userState.interests.indexOf(chipId);
        const symbolEl = btn.querySelector('.chip-select-symbol');
        if (idx > -1) {
          this.userState.interests.splice(idx, 1);
          btn.classList.remove('selected');
          if (symbolEl) symbolEl.textContent = '+';
        } else {
          this.userState.interests.push(chipId);
          btn.classList.add('selected');
          if (symbolEl) symbolEl.textContent = '✓';
        }
        this.userState.skippedInterests = false;
        this.saveUserState();
      });
    });

    // Back to Screen B
    document.getElementById('btnBackToScreenB')?.addEventListener('click', () => {
      this.userState.screenStep = 'B';
      window.location.hash = '#/step1';
    });

    // Skip Button
    document.getElementById('btnSkipInterests')?.addEventListener('click', () => {
      this.userState.interests = [];
      this.userState.skippedInterests = true;
      this.saveUserState();
      window.location.hash = '#/results';
    });

    // View Results Button
    document.getElementById('btnStep2Submit')?.addEventListener('click', () => {
      this.userState.skippedInterests = false;
      this.saveUserState();
      window.location.hash = '#/results';
    });
  },

  // =========================================================================
  // VIEW 4: STEP 3 OF 3 ("WHAT CAN I DO NEXT?") - PERSONALIZED PATHWAY RESULTS
  // 5 Distinct Sections:
  // A. Your Next Options (Eligible Only, 5 Tabs)
  // B. In Demand for Your Background
  // C. Future Steps (Postgraduate & Long-Term Pathways)
  // D. Not Eligible and Why (Collapsed Accordion)
  // E. Interactive Search "Why Can't I Do This?"
  // F. Bridge Routes & Stream Recalculate
  // =========================================================================
  renderResults(container) {
    const isKn = (currentLang === 'kn');

    // Run core engine with strict academic logic
    const engineResults = PathwayEngine.getNextOptions(
      this.userState.qualification,
      this.userState.stream,
      this.userState.subjects,
      this.userState.branchOrTrade,
      this.userState.interests
    );

    const eligibleCourses = engineResults.eligibleCourses || [];
    const grouped = engineResults.grouped || {};
    const inDemand = engineResults.inDemand || [];
    const futureSteps = engineResults.futureSteps || [];
    const ineligibleCourses = engineResults.ineligibleCourses || [];
    const interestMismatches = engineResults.interestMismatches || [];

    // Filter by active tab
    const activeTab = this.userState.resultsActiveTab || 'all';
    let displayedCourses = eligibleCourses;
    if (activeTab === 'study') displayedCourses = grouped.study || [];
    else if (activeTab === 'diploma_technical') displayedCourses = grouped.diploma_technical || [];
    else if (activeTab === 'skill') displayedCourses = grouped.skill || [];
    else if (activeTab === 'govt_defence') displayedCourses = grouped.govt_defence || [];
    else if (activeTab === 'entrepreneurship') displayedCourses = grouped.entrepreneurship || [];

    // Filter by keyword if present
    if (this.userState.searchQuery) {
      const q = this.userState.searchQuery.toLowerCase();
      displayedCourses = displayedCourses.filter(c => {
        const text = `${c.name} ${c.nameKn || ''} ${(c.jobsAfter || []).join(' ')} ${c.overview || ''}`.toLowerCase();
        return text.includes(q);
      });
    }

    // Save recommended course IDs for logged-in users
    if (window.AuthService) {
      window.AuthService.saveRecommendedCourses(eligibleCourses.map(c => c.id));
    }

    // Qualification Display Label
    const qualLabelMap = {
      '10th': isKn ? '೧೦ನೇ ತರಗತಿ (SSLC)' : 'Class 10 / SSLC',
      'puc_1st': isKn ? 'ಪಿಯುಸಿ ೧ನೇ ವರ್ಷ' : 'PUC 1st Year',
      'puc_2nd': isKn ? 'ಪಿಯುಸಿ ೨ನೇ ವರ್ಷ' : 'PUC 2nd Year',
      'puc_completed': isKn ? 'ಪಿಯುಸಿ ಪೂರ್ಣಗೊಳಿಸಿದೆ' : 'PUC Completed',
      'diploma': isKn ? 'ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ' : 'Polytechnic Diploma',
      'iti': isKn ? 'ಐಟಿಐ (ITI)' : 'ITI Trade',
      'bachelor': isKn ? 'ಪದವೀಧರರು (Bachelor Degree)' : "Bachelor's Degree",
      'master': isKn ? 'ಸ್ನಾತಕೋತ್ತರ ಪದವಿ' : "Master's Degree"
    };
    const qualTitle = qualLabelMap[this.userState.qualification] || this.userState.qualification;

    container.innerHTML = `
      <div class="step-flow-wrap" style="max-width: 1120px;">
        <!-- Stepper Header -->
        <div class="step-stepper-header">
          <div class="step-stepper-meta">
            <span>${getTranslation('step3Of3')} • ${isKn ? 'ನಿಮ್ಮ ಶಿಫಾರಸು ಮಾರ್ಗಗಳು' : 'Your Pathways'}</span>
            <span class="step-stepper-pill">100%</span>
          </div>
          <div class="step-bar-bg">
            <div class="step-bar-fill" style="width: 100%;"></div>
          </div>
        </div>

        <!-- Headline & Question Card -->
        <div class="results-summary-strip" style="background-color: var(--bg-surface); padding: 1.75rem 2rem; border: 1px solid var(--border-card); border-radius: var(--radius-md); margin-bottom: 2rem;">
          <div style="flex: 1 1 60%;">
            <div style="font-size: 0.82rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent-gold); margin-bottom: 0.35rem;">
              ${isKn ? 'ವೈಯಕ್ತಿಕ ಶಿಕ್ಷಣ & ವೃತ್ತಿ ಮಾರ್ಗಸೂಚಿ' : 'Personalized Education & Career Pathway'}
            </div>
            <h1 style="font-family: var(--font-serif); font-size: clamp(1.6rem, 2.5vw, 2.1rem); font-weight: 600; margin-bottom: 0.5rem; color: var(--text-main);">
              "${isKn ? `ನಾನು ${qualTitle} ಮುಗಿಸಿದ್ದೇನೆ. ನಾನು ಮುಂದೆ ಏನು ಮಾಡಬಹುದು?` : `I have completed ${qualTitle}. WHAT CAN I DO NEXT?`}"
            </h1>
            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.55; margin-bottom: 0.85rem;">
              ${getTranslation('resultsQuestionSubtitle')}
            </p>
            <div class="results-meta-badges">
              <span class="step-stepper-pill">${qualTitle}</span>
              ${this.userState.stream ? `<span class="pill-course">${this.userState.stream.toUpperCase()}</span>` : ''}
              ${this.userState.branchOrTrade ? `<span class="pill-course">${this.userState.branchOrTrade.toUpperCase()}</span>` : ''}
              <span class="pill-course" style="color: var(--accent-green);">✓ ${engineResults.totalEligible} ${isKn ? 'ಅರ್ಹ ಮಾರ್ಗಗಳು' : 'Eligible Options'}</span>
            </div>
          </div>

          <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
            <a href="#/tree" class="btn-editorial-primary" style="font-size: 0.88rem; padding: 0.6rem 1.15rem; display: inline-flex; align-items: center; gap: 0.4rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="M12 8v4"/><path d="m8.5 15-3.5 2"/><path d="m15.5 15 3.5 2"/></svg>
              <span>${getTranslation('btnViewTree')}</span>
            </a>
            <button type="button" class="btn-editorial-secondary" id="btnTriggerRecalculate" style="font-size: 0.88rem; padding: 0.6rem 1.15rem;">
              ${getTranslation('btnChangeAnswers')}
            </button>
          </div>
        </div>

        <!-- INTEREST MISMATCH ADVICE BANNER (If Applicable) -->
        ${interestMismatches.length > 0 ? `
          <div class="interest-mismatch-banner">
            <div class="interest-mismatch-header">
              <span>⚠️</span>
              <span>${isKn ? interestMismatches[0].interestNameKn : interestMismatches[0].interestName}: ${isKn ? 'ಅರ್ಹತಾ ಮಾರ್ಗದರ್ಶನ' : 'Eligibility & Alternative Pathways'}</span>
            </div>
            <p class="interest-mismatch-text">
              ${isKn ? interestMismatches[0].messageKn : interestMismatches[0].message}
            </p>
            ${interestMismatches[0].relatedCourses?.length > 0 ? `
              <div style="font-size: 0.84rem; font-weight: 600; color: var(--accent-gold); margin-bottom: 0.45rem;">
                ${isKn ? 'ನಿಮ್ಮ ವಿಭಾಗಕ್ಕೆ ಲಭ್ಯವಿರುವ ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಆಯ್ಕೆಗಳು:' : 'Eligible related pathways open to your stream:'}
              </div>
              <div class="interest-mismatch-alternatives">
                ${interestMismatches[0].relatedCourses.map(c => `
                  <a href="#/course/${c.id}" class="level-filter-btn" style="font-size: 0.82rem; padding: 0.35rem 0.75rem;">
                    ${isKn ? (c.nameKn || c.name) : c.name} →
                  </a>
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <!-- SECTION A: YOUR NEXT OPTIONS (ELIGIBLE ONLY) -->
        <div style="margin-bottom: 3rem;">
          <div class="section-editorial-header" style="text-align: left; margin-bottom: 1.25rem;">
            <div class="editorial-kicker">${isKn ? 'ವಿಭಾಗ ಎ: ನೇರ ಪ್ರವೇಶ' : 'Section A: Immediate Next Options'}</div>
            <h2 class="editorial-section-title" style="font-size: 1.55rem; margin-bottom: 0.35rem;">
              ${getTranslation('sectionNextOptions')} (${eligibleCourses.length})
            </h2>
            <p class="editorial-section-subhead" style="font-size: 0.95rem; margin-left: 0;">
              ${getTranslation('sectionNextOptionsDesc')}
            </p>
          </div>

          <!-- Category Tabs & Search Bar -->
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.25rem;">
            <div class="results-category-tabs" style="margin-bottom: 0;">
              <button type="button" class="category-tab-btn ${activeTab === 'all' ? 'active' : ''}" data-tab="all">
                ${getTranslation('tabAll')} (${eligibleCourses.length})
              </button>
              <button type="button" class="category-tab-btn ${activeTab === 'study' ? 'active' : ''}" data-tab="study">
                ${getTranslation('tabStudy')} (${grouped.study?.length || 0})
              </button>
              <button type="button" class="category-tab-btn ${activeTab === 'diploma_technical' ? 'active' : ''}" data-tab="diploma_technical">
                ${getTranslation('tabDiploma')} (${grouped.diploma_technical?.length || 0})
              </button>
              <button type="button" class="category-tab-btn ${activeTab === 'skill' ? 'active' : ''}" data-tab="skill">
                ${getTranslation('tabSkill')} (${grouped.skill?.length || 0})
              </button>
              <button type="button" class="category-tab-btn ${activeTab === 'govt_defence' ? 'active' : ''}" data-tab="govt_defence">
                ${getTranslation('tabGovt')} (${grouped.govt_defence?.length || 0})
              </button>
              <button type="button" class="category-tab-btn ${activeTab === 'entrepreneurship' ? 'active' : ''}" data-tab="entrepreneurship">
                ${getTranslation('tabEntre')} (${grouped.entrepreneurship?.length || 0})
              </button>
            </div>

            <input 
              type="text" 
              id="resultsFilterInput" 
              class="editorial-search-input" 
              placeholder="${getTranslation('resultsFilterPlaceholder')}"
              value="${this.userState.searchQuery}"
              style="max-width: 280px; padding: 0.5rem 0.85rem; font-size: 0.85rem;"
            >
          </div>

          <!-- Grid of Eligible Cards -->
          ${displayedCourses.length === 0 ? `
            <div style="text-align: center; padding: 3rem 1.5rem; background: var(--bg-surface); border: 1px solid var(--border-light); border-radius: var(--radius-md);">
              <p style="font-size: 1rem; color: var(--text-muted); margin-bottom: 1rem;">
                ${getTranslation('noResultsFound')}
              </p>
              <button type="button" class="btn-editorial-primary" id="btnClearResultsFilter">
                ${isKn ? 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ' : 'Clear Filter'}
              </button>
            </div>
          ` : `
            <div class="paths-editorial-grid">
              ${displayedCourses.map(c => this.generateRichPathwayCardHTML(c, isKn)).join('')}
            </div>
          `}
        </div>

        <!-- SECTION B: IN DEMAND FOR YOUR BACKGROUND -->
        ${inDemand.length > 0 ? `
          <div style="margin-bottom: 3rem; background: var(--bg-surface); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 2rem;">
            <div class="section-editorial-header" style="text-align: left; margin-bottom: 1.5rem;">
              <div class="editorial-kicker">${isKn ? 'ವಿಭಾಗ ಬಿ: ಆದ್ಯತಾ ವಲಯ' : 'Section B: High Opportunity Sectors'}</div>
              <h2 class="editorial-section-title" style="font-size: 1.45rem; margin-bottom: 0.35rem;">
                ${getTranslation('popularSectionTitle')}
              </h2>
              <p class="editorial-section-subhead" style="font-size: 0.92rem; margin-left: 0;">
                ${getTranslation('popularSectionSubtitle')}
              </p>
            </div>

            <div class="paths-editorial-grid">
              ${inDemand.slice(0, 4).map(c => this.generateRichPathwayCardHTML(c, isKn)).join('')}
            </div>
          </div>
        ` : ''}

        <!-- SECTION C: FUTURE STEPS & LONG-TERM PATHWAYS (POSTGRADUATE & ADVANCED) -->
        ${futureSteps.length > 0 ? `
          <div style="margin-bottom: 3rem;">
            <div class="section-editorial-header" style="text-align: left; margin-bottom: 1.25rem;">
              <div class="editorial-kicker">${isKn ? 'ವಿಭಾಗ ಸಿ: ದೀರ್ಘಾವಧಿ' : 'Section C: Progressive Future Steps'}</div>
              <h2 class="editorial-section-title" style="font-size: 1.45rem; margin-bottom: 0.35rem;">
                ${getTranslation('sectionFutureSteps')} (${futureSteps.length})
              </h2>
              <p class="editorial-section-subhead" style="font-size: 0.92rem; margin-left: 0;">
                ${getTranslation('futureStepsNotice')}
              </p>
            </div>

            <div class="paths-editorial-grid">
              ${futureSteps.map(c => `
                <div class="future-step-card">
                  <span class="future-step-badge">
                    <span>⏳</span>
                    <span>${isKn ? 'ಮುಂದಿನ ಸ್ನಾತಕೋತ್ತರ ಹಂತ' : 'Postgraduate Future Step'}</span>
                  </span>
                  <div class="path-card-meta">
                    <span class="path-level-tag">${isKn ? 'ಪದವಿಯ ನಂತರ' : 'After Degree'}</span>
                    <span class="path-duration-label">${c.duration}</span>
                  </div>
                  <h3 class="path-card-title">${isKn ? (c.nameKn || c.name) : c.name}</h3>
                  <p class="path-card-overview" style="margin-bottom: 0.75rem;">${isKn ? (c.overviewKn || c.overview) : c.overview}</p>
                  
                  <div class="path-progression-line" style="border-left-color: var(--accent-gold);">
                    <strong>${isKn ? 'ಪ್ರಗತಿಯ ದಾರಿ:' : 'Progression:'}</strong>
                    ${isKn ? (c._futureExplanationKn || c._futureExplanation) : c._futureExplanation}
                  </div>

                  <a href="#/course/${c.id}" class="btn-path-details" style="margin-top: auto;">
                    ${getTranslation('btnViewCourseDetail')}
                  </a>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- SECTION D: NOT ELIGIBLE BASED ON YOUR CURRENT SUBJECTS (COLLAPSED ACCORDION) -->
        ${ineligibleCourses.length > 0 ? `
          <details class="ineligible-accordion-details">
            <summary class="ineligible-accordion-summary">
              <span>${getTranslation('sectionNotEligible')} (${ineligibleCourses.length})</span>
              <span style="font-size: 0.9rem; color: var(--accent-gold); font-weight: 500;">
                ${isKn ? 'ವಿವರಗಳನ್ನು ತೆರೆಯಿರಿ ▼' : 'Click to Expand ▼'}
              </span>
            </summary>
            <div class="ineligible-accordion-content">
              <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 0.5rem;">
                ${getTranslation('notEligibleSubtitle')}
              </p>
              ${ineligibleCourses.slice(0, 15).map(c => `
                <div class="ineligible-card-item">
                  <div class="ineligible-card-title">${isKn ? (c.nameKn || c.name) : c.name}</div>
                  <div class="ineligible-card-reason">
                    ${isKn ? (c._ineligibleReasonKn || c._ineligibleReason) : c._ineligibleReason}
                  </div>
                  ${c._missingRequirements?.length > 0 ? `
                    <div style="font-size: 0.8rem; font-weight: 600; color: #b91c1c; margin-bottom: 0.35rem;">
                      ${getTranslation('missingSubjectsLabel')} ${c._missingRequirements.join(', ').toUpperCase()}
                    </div>
                  ` : ''}
                  <div class="ineligible-card-alt">
                    <strong>${getTranslation('alternativeRouteLabel')}</strong> ${c._alternativeRoute}
                  </div>
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}

        <!-- SECTION E: INTERACTIVE "WHY CAN'T I DO THIS?" SEARCH -->
        <div class="ineligible-search-box">
          <div class="editorial-kicker">${isKn ? 'ವಿಭಾಗ ಇ: ಅರ್ಹತಾ ಹುಡುಕಾಟ' : 'Section E: Eligibility Search'}</div>
          <h3 style="font-family: var(--font-serif); font-size: 1.3rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.45rem;">
            ${isKn ? 'ಯಾವುದೇ ಕೋರ್ಸ್ ಹುಡುಕಿ — "ನಾನು ಇದನ್ನು ಏಕೆ ಮಾಡಲಾಗುವುದಿಲ್ಲ?"' : 'Search Any Course — "Why Can\'t I Do This?"'}
          </h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.15rem;">
            ${isKn 
              ? 'ಕರ್ನಾಟಕದ ಯಾವುದೇ ಕೋರ್ಸ್ ಅನ್ನು ಹುಡುಕಿ. ನೀವು ಅರ್ಹರಾಗಿಲ್ಲದಿದ್ದರೆ, ಯಾವ ವಿಷಯದ ಕೊರತೆಯಿದೆ ಮತ್ತು ಪರ್ಯಾಯ ಮಾರ್ಗವೇನು ಎಂದು ನಾವು ತಕ್ಷಣ ವಿವರಿಸುತ್ತೇವೆ.' 
              : 'Search any course in Karnataka. If you are not eligible, we explain precisely why and show official bridge routes.'}
          </p>

          <input 
            type="text" 
            id="ineligibleCourseSearchInput" 
            class="editorial-search-input" 
            placeholder="${getTranslation('searchCoursePlaceholder')}"
            style="width: 100%;"
          >

          <div id="ineligibleSearchResultWrap"></div>
        </div>

        <!-- SECTION F: WRONG STREAM OPTIONS & RECALCULATE -->
        <div class="wrong-stream-banner" style="background-color: var(--bg-surface); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 1.75rem 2rem; margin-bottom: 2.5rem;">
          <h3 class="wrong-stream-title">${getTranslation('wrongStreamTitle')}</h3>
          <p class="wrong-stream-text">${getTranslation('wrongStreamText')}</p>
          <ul class="wrong-stream-list" style="margin-bottom: 1.25rem;">
            <li>${getTranslation('wrongStreamPoint1')}</li>
            <li>${getTranslation('wrongStreamPoint2')}</li>
            <li>${getTranslation('wrongStreamPoint3')}</li>
          </ul>
          <button type="button" class="btn-change-stream-action" id="btnRecalculateBottom">
            ${getTranslation('btnChangeStream')}
          </button>
        </div>
      </div>
    `;

    // Event Bindings for Results View:
    // 1. Category Tab clicks
    container.querySelectorAll('.category-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.userState.resultsActiveTab = btn.getAttribute('data-tab');
        this.renderResults(container);
      });
    });

    // 2. Keyword Search Filter
    const filterInput = document.getElementById('resultsFilterInput');
    if (filterInput) {
      filterInput.addEventListener('input', (e) => {
        this.userState.searchQuery = e.target.value.trim();
        this.renderResults(container);
      });
    }

    // 3. Clear Keyword Filter
    document.getElementById('btnClearResultsFilter')?.addEventListener('click', () => {
      this.userState.searchQuery = '';
      this.renderResults(container);
    });

    // 4. Change Answers / Recalculate Buttons
    const handleRecalculate = () => {
      this.userState.screenStep = 'A';
      window.location.hash = '#/step1';
    };
    document.getElementById('btnTriggerRecalculate')?.addEventListener('click', handleRecalculate);
    document.getElementById('btnRecalculateBottom')?.addEventListener('click', handleRecalculate);

    // 5. Section E Real-time Course Search ("Why Can't I Do This?")
    const searchIneligibleInput = document.getElementById('ineligibleCourseSearchInput');
    const resultWrap = document.getElementById('ineligibleSearchResultWrap');

    if (searchIneligibleInput && resultWrap) {
      searchIneligibleInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (!query) {
          resultWrap.innerHTML = '';
          return;
        }

        const allCourses = AppData.courses || [];
        const matching = allCourses.filter(c => 
          c.name.toLowerCase().includes(query) || (c.nameKn && c.nameKn.toLowerCase().includes(query))
        );

        if (matching.length === 0) {
          resultWrap.innerHTML = `
            <div style="font-size: 0.88rem; color: var(--text-muted); padding: 0.75rem 0;">
              ${isKn ? 'ಯಾವುದೇ ಕೋರ್ಸ್ ಸಿಕ್ಕಿಲ್ಲ. ಬೇರೆ ಕೀವರ್ಡ್ ಪ್ರಯತ್ನಿಸಿ.' : 'No courses found with that name. Try another keyword.'}
            </div>
          `;
          return;
        }

        const student = {
          qualification: this.userState.qualification,
          stream: this.userState.stream,
          branchOrTrade: this.userState.branchOrTrade,
          subjectSet: new Set(this.userState.subjects || []),
          hasPhysics: (this.userState.subjects || []).includes('physics'),
          hasChemistry: (this.userState.subjects || []).includes('chemistry'),
          hasMaths: (this.userState.subjects || []).includes('mathematics'),
          hasBiology: (this.userState.subjects || []).includes('biology'),
          is10th: this.userState.qualification === '10th',
          isPUC: ['puc_1st', 'puc_2nd', 'puc_completed'].includes(this.userState.qualification),
          isDiploma: this.userState.qualification === 'diploma',
          isITI: this.userState.qualification === 'iti',
          isBachelor: ['bachelor', 'master'].includes(this.userState.qualification)
        };

        resultWrap.innerHTML = matching.slice(0, 5).map(course => {
          const evalRes = PathwayEngine.evaluateEligibility(course, student);
          const name = isKn ? (course.nameKn || course.name) : course.name;

          if (evalRes.eligible) {
            return `
              <div class="ineligible-search-result-card status-eligible">
                <div style="font-weight: 600; color: var(--accent-green); font-size: 0.95rem; margin-bottom: 0.25rem;">
                  ✓ ${isKn ? 'ನೀವು ಈ ಕೋರ್ಸ್‌ಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ:' : 'You are ELIGIBLE for this course:'} ${name}
                </div>
                <div style="font-size: 0.86rem; color: var(--text-main); margin-bottom: 0.5rem;">
                  ${isKn ? evalRes.reasonKn : evalRes.reason}
                </div>
                <a href="#/course/${course.id}" class="level-filter-btn" style="font-size: 0.8rem; padding: 0.3rem 0.65rem;">
                  ${getTranslation('btnViewCourseDetail')}
                </a>
              </div>
            `;
          } else {
            return `
              <div class="ineligible-search-result-card status-ineligible">
                <div style="font-weight: 600; color: #dc2626; font-size: 0.95rem; margin-bottom: 0.25rem;">
                  ❌ ${isKn ? 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ವಿಷಯಗಳ ಪ್ರಕಾರ ಅರ್ಹವಿಲ್ಲ:' : 'NOT AVAILABLE through your current background:'} ${name}
                </div>
                <div style="font-size: 0.86rem; color: #b91c1c; margin-bottom: 0.45rem;">
                  ${isKn ? evalRes.reasonKn : evalRes.reason}
                </div>
                ${evalRes.missingRequirements?.length > 0 ? `
                  <div style="font-size: 0.82rem; font-weight: 600; color: #b91c1c; margin-bottom: 0.4rem;">
                    ${getTranslation('missingSubjectsLabel')} ${evalRes.missingRequirements.join(', ').toUpperCase()}
                  </div>
                ` : ''}
                <div style="font-size: 0.84rem; color: var(--text-main);">
                  <strong>${getTranslation('alternativeRouteLabel')}</strong> ${evalRes.alternativeRoute || 'Explore open schooling (NIOS) or technical diploma routes.'}
                </div>
              </div>
            `;
          }
        }).join('');
      });
    }
  },

  // Helper: Generate Rich Pathway Card HTML for Section A/B
  generateRichPathwayCardHTML(c, isKn) {
    const name = isKn ? (c.nameKn || c.name) : c.name;
    const duration = isKn ? (c.durationKn || c.duration) : c.duration;
    const overview = isKn ? (c.overviewKn || c.overview) : c.overview;
    const eligibilityReason = isKn ? (c._eligibilityReasonKn || c._eligibilityReason) : c._eligibilityReason;

    // Small fee note
    let smallCost = '';
    if (c.smallFeeNote) {
      const g = isKn ? c.smallFeeNote.govtTextKn : c.smallFeeNote.govtText;
      const p = isKn ? c.smallFeeNote.privateTextKn : c.smallFeeNote.privateText;
      smallCost = `${isKn ? 'ಸರ್ಕಾರಿ:' : 'Govt:'} ${g} | ${isKn ? 'ಖಾಸಗಿ:' : 'Pvt:'} ${p}`;
    }

    // Path Line
    const pathLine = c._pathLine || `${name} → ${(c.jobsAfter && c.jobsAfter[0]) || 'Career'} → ${c.higherStudies || 'Higher Studies'}`;

    return `
      <div class="path-editorial-card ${c._isInterestMatch ? 'highlighted-interest' : ''}">
        ${c._isInterestMatch ? `
          <div class="interest-match-badge">${getTranslation('highlightedByInterests')}</div>
        ` : ''}

        <div class="path-card-meta">
          <span class="path-level-tag">${c.educationLevel?.toUpperCase() || 'DEGREE'}</span>
          <span class="path-duration-label">${duration}</span>
          ${c.demandTag && c.demandTag !== 'none' ? `
            <span class="demand-badge ${c.demandTag}">${c.demandTag.toUpperCase()}</span>
          ` : ''}
        </div>

        <h3 class="path-card-title">${name}</h3>
        
        ${eligibilityReason ? `
          <div class="eligibility-reason-line">
            <span>✓</span>
            <span>${eligibilityReason}</span>
          </div>
        ` : ''}

        <div class="path-progression-line">
          <strong>${isKn ? 'ಮಾರ್ಗ:' : 'Path:'}</strong> ${pathLine}
        </div>

        <p class="path-card-overview">${overview}</p>

        ${c.demandReason ? `
          <div class="popular-reason-box" style="margin-bottom: 0.75rem;">
            <strong>${getTranslation('demandReasonTitle')}</strong>
            ${isKn ? (c.demandReasonKn || c.demandReason) : c.demandReason}
          </div>
        ` : ''}

        ${smallCost ? `
          <div class="path-card-cost-strip">
            <strong>${isKn ? 'ಅಂದಾಜು ವೆಚ್ಚ:' : 'Approx. Cost:'}</strong> ${smallCost}
          </div>
        ` : ''}

        <a href="#/course/${c.id}" class="btn-path-details">
          ${getTranslation('btnViewCourseDetail')}
        </a>
      </div>
    `;
  },

  // =========================================================================
  // VIEW 7: VISUAL PATHWAY TREE PAGE (#/tree)
  // Interactive graph linking: 10th -> PUC/Diploma/ITI -> Degree -> Career -> Higher Studies -> Future
  // Mobile: Vertical expandable tree. Desktop: Hierarchical interactive nodes.
  // =========================================================================
  renderVisualTree(container) {
    const isKn = (currentLang === 'kn');
    const treeData = PathwayEngine.getVisualTreeData(this.userState);
    const activeQual = this.userState.qualification || '10th';
    const activeStream = this.userState.stream || 'science';

    container.innerHTML = `
      <div class="visual-tree-container">
        <!-- Tree Header -->
        <div class="tree-header-card">
          <div class="editorial-kicker">${isKn ? 'ಸಂವಾದಾತ್ಮಕ ದೃಶ್ಯ ನಕ್ಷೆ' : 'Interactive Pathway Tree'}</div>
          <h1 style="font-family: var(--font-serif); font-size: clamp(1.8rem, 3vw, 2.3rem); font-weight: 600; color: var(--text-main); margin-bottom: 0.5rem;">
            ${getTranslation('treePageTitle')}
          </h1>
          <p style="font-size: 1rem; color: var(--text-muted); max-width: 680px; margin: 0 auto 1.25rem; line-height: 1.55;">
            ${getTranslation('treePageSubtitle')}
          </p>
          <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
            <a href="#/results" class="btn-editorial-primary" style="font-size: 0.88rem; padding: 0.55rem 1.15rem;">
              ← ${getTranslation('btnBackToResults')}
            </a>
            <a href="#/paths" class="btn-editorial-secondary" style="font-size: 0.88rem; padding: 0.55rem 1.15rem;">
              ${getTranslation('btnBrowsePaths')}
            </a>
          </div>
        </div>

        <!-- Tree Canvas Layout -->
        <div class="tree-canvas-wrap">
          <!-- LEVEL 1: CLASS 10 (THE ROOT) -->
          <div class="tree-level-block" style="text-align: center; border-color: var(--accent-gold);">
            <div class="tree-level-title" style="justify-content: center;">
              <span>🎓</span>
              <span>${isKn ? 'ಹಂತ ೧: ೧೦ನೇ ತರಗತಿ / ಎಸ್ಸೆಸ್ಸೆಲ್ಸಿ (ಆರಂಭಿಕ ಕೇಂದ್ರ)' : 'Level 1: Class 10 / SSLC (Starting Foundation)'}</span>
            </div>
            <p style="font-size: 0.92rem; color: var(--text-muted); max-width: 600px; margin: 0 auto;">
              ${isKn 
                ? '೧೦ನೇ ತರಗತಿಯ ನಂತರ ಕರ್ನಾಟಕದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಿಯುಸಿ, ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ, ಐಟಿಐ ಮತ್ತು ಕೌಶಲ್ಯ ಕಾರ್ಯಕ್ರಮಗಳ ಅಧಿಕೃತ ಹೆದ್ದಾರಿಗಳು ತೆರೆದುಕೊಳ್ಳುತ್ತವೆ.' 
                : 'From Class 10, multiple recognized progression routes branch out: Pre-University, Polytechnic Diploma, ITI Trades, and Skill Certifications.'}
            </p>
          </div>

          <div class="tree-connector-down">↓</div>

          <!-- LEVEL 2: MAJOR BRANCHES (PUC SCIENCE, COMMERCE, ARTS, DIPLOMA, ITI) -->
          <div class="tree-level-block">
            <div class="tree-level-title">
              <span>🌿</span>
              <span>${isKn ? 'ಹಂತ ೨: ಪ್ರಮುಖ ವಿಭಾಗಗಳು (Major Branches After 10th)' : 'Level 2: Major Progression Branches After 10th'}</span>
            </div>

            <div class="tree-nodes-row">
              <!-- Branch 1: PUC Science -->
              <div class="tree-node-card ${activeQual.startsWith('puc') && activeStream === 'science' ? 'active-branch' : ''}" data-branch-filter="puc_science">
                <div class="tree-node-title">${isKn ? 'ಪಿಯುಸಿ ವಿಜ್ಞಾನ (PUC Science)' : 'PUC Science (PCM / PCB / PCMB)'}</div>
                <div class="tree-node-desc">
                  ${isKn ? 'ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ, ನರ್ಸಿಂಗ್, ಬಿಎಸ್ಸಿ ಸಂಶೋಧನೆ, ಕೃಷಿ & ಬಿ.ಫಾರ್ಮ್.' : 'Engineering, Medicine, Nursing, Pure Science research, Agriculture & Pharmacy.'}
                </div>
              </div>

              <!-- Branch 2: PUC Commerce -->
              <div class="tree-node-card ${activeQual.startsWith('puc') && activeStream === 'commerce' ? 'active-branch' : ''}" data-branch-filter="puc_commerce">
                <div class="tree-node-title">${isKn ? 'ಪಿಯುಸಿ ವಾಣಿಜ್ಯ (PUC Commerce)' : 'PUC Commerce (B.Com / BBA / CA)'}</div>
                <div class="tree-node-desc">
                  ${isKn ? 'ಬಿಕಾಂ, ಬಿಬಿಎ, ಸಿಎ, ಸಿಎಂಎ, ಸಿಎಸ್, ಹಣಕಾಸು, ಬ್ಯಾಂಕಿಂಗ್ & ಕಾನೂನು.' : 'B.Com, BBA, CA, CMA, CS, Corporate Finance, Banking & Law.'}
                </div>
              </div>

              <!-- Branch 3: PUC Arts -->
              <div class="tree-node-card ${activeQual.startsWith('puc') && activeStream === 'arts' ? 'active-branch' : ''}" data-branch-filter="puc_arts">
                <div class="tree-node-title">${isKn ? 'ಪಿಯುಸಿ ಕಲಾ ವಿಭಾಗ (PUC Arts)' : 'PUC Arts / Humanities (BA / Law / Civil)'}</div>
                <div class="tree-node-desc">
                  ${isKn ? 'ಬಿಎ, ಕಾನೂನು (BA LLB), ಪತ್ರಿಕೋದ್ಯಮ, ಸಮಾಜಶಾಸ್ತ್ರ & ನಾಗರಿಕ ಸೇವೆಗಳು.' : 'BA, Law (BA LLB), Journalism, Psychology, Civil Services & Design.'}
                </div>
              </div>

              <!-- Branch 4: Polytechnic Diploma -->
              <div class="tree-node-card ${activeQual === 'diploma' ? 'active-branch' : ''}" data-branch-filter="diploma">
                <div class="tree-node-title">${isKn ? 'ಪಾಲಿಟೆಕ್ನಿಕ್ ಡಿಪ್ಲೊಮಾ (Diploma)' : 'Polytechnic Diploma (3 Years)'}</div>
                <div class="tree-node-desc">
                  ${isKn ? 'ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ -> DCET ಮೂಲಕ ನೇರವಾಗಿ ಇಂಜಿನಿಯರಿಂಗ್ (BE) ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ.' : 'Applied engineering diploma -> Direct lateral entry into 2nd year B.E. via DCET.'}
                </div>
              </div>

              <!-- Branch 5: ITI Trades -->
              <div class="tree-node-card ${activeQual === 'iti' ? 'active-branch' : ''}" data-branch-filter="iti">
                <div class="tree-node-title">${isKn ? 'ಐಟಿಐ ಟ್ರೇಡ್‌ಗಳು (ITI Trades)' : 'ITI Trades (1 & 2 Years)'}</div>
                <div class="tree-node-desc">
                  ${isKn ? 'ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ (NAPS), ಉದ್ಯೋಗ, ಅಥವಾ ಸಂಬಂಧಿತ ಡಿಪ್ಲೊಮಾ ೨ನೇ ವರ್ಷಕ್ಕೆ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ.' : 'Apprenticeship (NAPS), technician jobs, or lateral entry into 2nd year Diploma.'}
                </div>
              </div>
            </div>
          </div>

          <div class="tree-connector-down">↓</div>

          <!-- LEVEL 3: DEGREES & PROFESSIONAL QUALIFICATIONS -->
          <div class="tree-level-block">
            <div class="tree-level-title">
              <span>🏛️</span>
              <span>${isKn ? 'ಹಂತ ೩: ಪದವಿಗಳು & ವೃತ್ತಿಪರ ಶಿಕ್ಷಣ (Undergraduate Degrees & Professional Courses)' : 'Level 3: Undergraduate Degrees & Professional Qualifications'}</span>
            </div>

            <div class="tree-nodes-row">
              <div class="tree-node-card">
                <div class="tree-node-title">B.E. / B.Tech / B.Arch</div>
                <div class="tree-node-desc">${isKn ? 'ತಂತ್ರಜ್ಞಾನ, ಎಐ/ಎಂಎಲ್, ಸಾಫ್ಟ್‌ವೇರ್, ಮೆಕ್ಯಾನಿಕಲ್ & ಸಿವಿಲ್' : 'KCET / COMEDK / DCET lateral entry for Diploma holders'}</div>
              </div>
              <div class="tree-node-card">
                <div class="tree-node-title">MBBS / BDS / BAMS / Nursing</div>
                <div class="tree-node-desc">${isKn ? 'ನೀಟ್ ಮೂಲಕ ಆರೋಗ್ಯ & ವೈದ್ಯಕೀಯ ಸೇವೆಗಳು' : 'NEET UG mandatory (PCB in PU Science)'}</div>
              </div>
              <div class="tree-node-card">
                <div class="tree-node-title">B.Com / BBA / BBM / CA / CS</div>
                <div class="tree-node-desc">${isKn ? 'ವ್ಯಾಪಾರ, ಲೆಕ್ಕಪತ್ರ, ಹಣಕಾಸು ನಿರ್ವಹಣೆ & ಕಾರ್ಪೊರೇಟ್' : 'Commerce & management pathways with professional charters'}</div>
              </div>
              <div class="tree-node-card">
                <div class="tree-node-title">BA / Law (LLB) / B.Des / BFA</div>
                <div class="tree-node-desc">${isKn ? 'ಕಾನೂನು, ಮಾನವಿಕ ವಿಷಯಗಳು, ವಿನ್ಯಾಸ & ಬೋಧನೆ' : 'Arts, humanities, judicial services & multidisciplinary degrees'}</div>
              </div>
            </div>
          </div>

          <div class="tree-connector-down">↓</div>

          <!-- LEVEL 4: POSTGRADUATE & ADVANCED CAREERS -->
          <div class="tree-level-block" style="background-color: var(--bg-surface-subtle);">
            <div class="tree-level-title">
              <span>🚀</span>
              <span>${isKn ? 'ಹಂತ ೪: ಸ್ನಾತಕೋತ್ತರ, ಸಂಶೋಧನೆ & ಭವಿಷ್ಯದ ವೃತ್ತಿಗಳು (Future Postgraduate & Specialist Careers)' : 'Level 4: Postgraduate, Research & Future Specialist Careers'}</span>
            </div>

            <div class="tree-nodes-row">
              <div class="tree-node-card" style="border-style: dashed;">
                <div class="tree-node-title">MBA / M.Com / PGDM</div>
                <div class="tree-node-desc">${isKn ? 'ಪದವಿಯ ನಂತರ: PGCET / CAT / KMAT ಮೂಲಕ ಉನ್ನತ ನಿರ್ವಹಣೆ' : 'After Bachelor degree: Advanced business leadership & finance'}</div>
              </div>
              <div class="tree-node-card" style="border-style: dashed;">
                <div class="tree-node-title">M.Tech / M.Sc / Ph.D.</div>
                <div class="tree-node-desc">${isKn ? 'ಗೇಟ್ / ವಿಶ್ವವಿದ್ಯಾಲಯ ಪ್ರವೇಶ ಮೂಲಕ ಸಂಶೋಧನೆ & ಆರ್‌&ಡಿ' : 'Specialized engineering, scientific research & academia'}</div>
              </div>
              <div class="tree-node-card" style="border-style: dashed;">
                <div class="tree-node-title">UPSC Civil Services / KPSC KAS</div>
                <div class="tree-node-desc">${isKn ? 'ಯಾವುದೇ ಪದವಿಯ ನಂತರ: ಐಎಎಸ್, ಐಪಿಎಸ್, ಕೆಎಎಸ್ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು' : 'Open after any recognized Bachelor degree: IAS, IPS, KAS'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind branch card clicks to immediately filter results or show pathway info
    container.querySelectorAll('.tree-node-card[data-branch-filter]').forEach(card => {
      card.addEventListener('click', () => {
        const branch = card.getAttribute('data-branch-filter');
        if (branch === 'puc_science') {
          this.userState.qualification = 'puc_completed';
          this.userState.stream = 'science';
          this.userState.subjects = ['physics', 'chemistry', 'mathematics', 'biology'];
        } else if (branch === 'puc_commerce') {
          this.userState.qualification = 'puc_completed';
          this.userState.stream = 'commerce';
          this.userState.subjects = ['accountancy', 'business_studies', 'economics'];
        } else if (branch === 'puc_arts') {
          this.userState.qualification = 'puc_completed';
          this.userState.stream = 'arts';
          this.userState.subjects = ['history', 'economics', 'political_science', 'sociology'];
        } else if (branch === 'diploma') {
          this.userState.qualification = 'diploma';
          this.userState.branchOrTrade = 'cse';
        } else if (branch === 'iti') {
          this.userState.qualification = 'iti';
          this.userState.branchOrTrade = 'electrician';
          this.userState.duration = '2';
        }
        this.saveUserState();
        window.location.hash = '#/results';
      });
    });
  },

  // =========================================================================
  // VIEW 5: PATHS DIRECTORY PAGE (#/paths)
  // All pathways in Karnataka grouped by Study, Skill, Govt/Defence, Entrepreneurship
  // =========================================================================
  renderPaths(container) {
    const isKn = (currentLang === 'kn');
    const allCourses = AppData.courses || [];
    const filter = this.userState.pathFilterLevel || 'all';

    let filtered = allCourses;
    if (filter === 'after_10th') {
      filtered = allCourses.filter(c => c.level === 'after_10th');
    } else if (filter === 'after_12th') {
      filtered = allCourses.filter(c => c.level === 'after_12th');
    }

    if (this.userState.searchQuery) {
      const q = this.userState.searchQuery.toLowerCase();
      filtered = filtered.filter(c => {
        const text = `${c.name} ${c.nameKn || ''} ${(c.jobsAfter || []).join(' ')} ${c.overview}`.toLowerCase();
        return text.includes(q);
      });
    }

    const grouped = this.groupCourses(filtered);

    container.innerHTML = `
      <div class="container paths-directory-wrap">
        <!-- Page Header -->
        <div class="section-editorial-header">
          <div class="editorial-kicker">${isKn ? 'ಮಾರ್ಗಸೂಚಿ' : 'Directory'}</div>
          <h1 class="editorial-section-title">${getTranslation('pathsTitle')}</h1>
          <p class="editorial-section-subhead">${getTranslation('pathsSubtitle')}</p>
        </div>

        <!-- Filter Bar -->
        <div class="paths-filter-bar">
          <div class="paths-level-pills">
            <button type="button" class="level-filter-btn ${filter === 'all' ? 'active' : ''}" data-filter="all">
              ${getTranslation('filterAll')} (${allCourses.length})
            </button>
            <button type="button" class="level-filter-btn ${filter === 'after_10th' ? 'active' : ''}" data-filter="after_10th">
              ${getTranslation('filter10th')}
            </button>
            <button type="button" class="level-filter-btn ${filter === 'after_12th' ? 'active' : ''}" data-filter="after_12th">
              ${getTranslation('filterPU')}
            </button>
          </div>

          <input 
            type="text" 
            id="pathsSearchInput" 
            class="editorial-search-input" 
            placeholder="${isKn ? 'ದಾರಿ ಅಥವಾ ಉದ್ಯೋಗ ಹುಡುಕಿ...' : 'Filter pathways by name or career...'}"
            value="${this.userState.searchQuery}"
          >
        </div>

        <!-- Group 1: Study Paths -->
        ${grouped.study.length > 0 ? `
          <div class="path-group-block">
            <div class="path-group-header">
              <h2 class="path-group-title">${getTranslation('groupStudy')}</h2>
              <span class="path-group-count">${grouped.study.length} ${isKn ? 'ದಾರಿಗಳು' : 'paths'}</span>
            </div>
            <div class="paths-editorial-grid">
              ${grouped.study.map(c => this.generatePathCardHTML(c, isKn)).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Group 2: Skill and Job Paths -->
        ${grouped.skill.length > 0 ? `
          <div class="path-group-block">
            <div class="path-group-header">
              <h2 class="path-group-title">${getTranslation('groupSkill')}</h2>
              <span class="path-group-count">${grouped.skill.length} ${isKn ? 'ದಾರಿಗಳು' : 'paths'}</span>
            </div>
            <div class="paths-editorial-grid">
              ${grouped.skill.map(c => this.generatePathCardHTML(c, isKn)).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Group 3: Government and Defence Paths -->
        ${grouped.govt_defence.length > 0 ? `
          <div class="path-group-block">
            <div class="path-group-header">
              <h2 class="path-group-title">${getTranslation('groupGovt')}</h2>
              <span class="path-group-count">${grouped.govt_defence.length} ${isKn ? 'ದಾರಿಗಳು' : 'paths'}</span>
            </div>
            <div class="paths-editorial-grid">
              ${grouped.govt_defence.map(c => this.generatePathCardHTML(c, isKn)).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Group 4: Entrepreneurship and Other Paths -->
        ${grouped.entrepreneurship.length > 0 ? `
          <div class="path-group-block">
            <div class="path-group-header">
              <h2 class="path-group-title">${getTranslation('groupEntre')}</h2>
              <span class="path-group-count">${grouped.entrepreneurship.length} ${isKn ? 'ದಾರಿಗಳು' : 'paths'}</span>
            </div>
            <div class="paths-editorial-grid">
              ${grouped.entrepreneurship.map(c => this.generatePathCardHTML(c, isKn)).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    // Bind Filter Pills
    container.querySelectorAll('.level-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.userState.pathFilterLevel = btn.getAttribute('data-filter');
        this.renderPaths(container);
      });
    });

    // Bind Search Input
    const searchInput = document.getElementById('pathsSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.userState.searchQuery = e.target.value.trim();
        this.renderPaths(container);
      });
    }
  },

  // =========================================================================
  // VIEW 6: FULL PATH DETAIL PAGE (#/course/:id or #/path/:id)
  // With Journey Roadmap, Official Portals, Alternatives, Small Fee Note & Where to Study
  // =========================================================================
  renderCourseDetail(container, courseId) {
    const isKn = (currentLang === 'kn');
    const course = (AppData.courses || []).find(c => c.id === courseId);

    if (!course) {
      container.innerHTML = `
        <div class="container" style="text-align: center; padding: 5rem 1rem;">
          <h2 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 1rem;">Path Not Found</h2>
          <p style="color: var(--text-muted); margin-bottom: 2rem;">The requested educational path could not be found.</p>
          <a href="#/paths" class="btn-editorial-primary">← View All Pathways</a>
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
    const roadmap = course.roadmap || [];
    const altRoutes = isKn ? (course.alternativeRoutesKn || course.alternativeRoutes || []) : (course.alternativeRoutes || []);
    const platforms = course.learningPlatforms || [];
    const govtDefence = isKn ? (course.govtDefenceRoutesKn || course.govtDefenceRoutes || []) : (course.govtDefenceRoutes || []);
    const feeNote = course.smallFeeNote;
    const whereToStudy = course.whereToStudySummary || { notablePlaces: course.topColleges || [], mapSearchQuery: `${course.name} in Karnataka` };

    container.innerHTML = `
      <div class="container path-detail-wrap">
        <!-- Top Navigation -->
        <div class="path-detail-nav">
          <a href="#/paths" class="btn-editorial-back">
            <span>${getTranslation('btnBackToPaths')}</span>
          </a>
        </div>

        <!-- Real Authentic Topic Photography Hero Banner -->
        ${course.image ? `
          <div class="path-hero-banner">
            <img 
              src="${course.image}" 
              alt="${course.imageAlt || name}" 
              class="path-hero-img"
              loading="lazy"
            >
            ${course.imageCredit ? `<span class="photo-credit-tag">${course.imageCredit}</span>` : ''}
          </div>
        ` : ''}

        <!-- Course Header Info Card -->
        <div class="path-header-card">
          <div style="display: flex; gap: 0.65rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap;">
            <span class="path-level-tag">
              ${course.level === 'after_10th' ? (isKn ? '೧೦ನೇ ನಂತರ' : 'After 10th') : (isKn ? 'ಪಿಯು ನಂತರ' : 'After PU')}
            </span>
            <span class="step-stepper-pill">${duration}</span>
            <span style="font-size: 0.82rem; font-weight: 600; color: var(--text-subtle);">${course.category}</span>
          </div>

          <h1 class="path-headline">${name}</h1>
          <p class="path-lead-text">${overview}</p>

          ${course.verifyFlag ? `
            <div style="background-color: rgba(184, 134, 11, 0.1); border: 1.5px solid var(--accent-gold); border-radius: var(--radius-sm); padding: 0.85rem 1.15rem; margin-top: 1rem; font-size: 0.88rem; color: var(--text-main); line-height: 1.5;">
              <div style="font-weight: 700; color: var(--accent-gold); display: flex; align-items: center; gap: 0.35rem; margin-bottom: 0.25rem;">
                <span>⚠️</span>
                <span>${isKn ? 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ (Verify on Official Site)' : 'Verify on the official site'}</span>
              </div>
              <div>
                ${isKn 
                  ? 'ಅರ್ಹತಾ ನಿಯಮಗಳು ಕಾಲೇಜು, ವಿಶ್ವವಿದ್ಯಾಲಯ ಮತ್ತು ಪ್ರವೇಶ ವರ್ಷಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಾಗಬಹುದು. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಅಧಿಕೃತ ಪ್ರಾಧಿಕಾರದಲ್ಲಿ (KEA / DTE / ಕೌನ್ಸಿಲ್) ಪರಿಶೀಲಿಸಿ.' 
                  : 'Eligibility criteria can vary by institution, university, entrance exam and admission year. Please verify on the official admission portal before applying.'}
              </div>
              <div style="font-size: 0.78rem; color: var(--text-subtle); margin-top: 0.35rem;">
                ${isKn ? 'ಮೂಲ:' : 'Source:'} ${course.source || 'KEA / DTE Karnataka'} • ${isKn ? 'ಕೊನೆಯ ಪರಿಶೀಲನೆ:' : 'Last verified:'} ${course.lastVerified || 'October 2025'}
              </div>
            </div>
          ` : ''}

          ${course.futurePathways ? `
            <div class="path-progression-line" style="margin-top: 1rem;">
              <strong>${isKn ? 'ದೀರ್ಘಾವಧಿಯ ಭವಿಷ್ಯದ ಮಾರ್ಗ:' : 'Future Progression Pathway:'}</strong> ${course.futurePathways}
            </div>
          ` : ''}
        </div>

        <!-- 1. What You Study & Curriculum -->
        <div class="editorial-block">
          <h2 class="editorial-block-title">${getTranslation('curriculumTitle')}</h2>
          <p style="font-size: 1.02rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 1.25rem;">
            ${whatYouStudy}
          </p>

          ${coreSubjects ? `
            <div style="background-color: var(--bg-main); border: 1px solid var(--border-light); padding: 1rem 1.25rem; border-radius: var(--radius-sm); font-size: 0.92rem; margin-bottom: 1rem;">
              <strong>${getTranslation('coreSubjectsLabel')}</strong> ${coreSubjects}
            </div>
          ` : ''}

          <div style="font-size: 0.9rem; color: var(--text-muted);">
            <strong>${getTranslation('eligibilityLabel')}</strong> ${eligibility}
          </div>
        </div>

        <!-- 2. Roadmap View: Vertical Timeline Showing the Complete Journey -->
        ${roadmap.length > 0 ? `
          <div class="editorial-block">
            <h2 class="editorial-block-title">${getTranslation('roadmapTitle')}</h2>
            <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.5rem;">
              ${getTranslation('roadmapSubtitle')}
            </p>

            <div class="roadmap-timeline-wrap">
              ${roadmap.map((item, idx) => `
                <div class="roadmap-timeline-item">
                  <div class="roadmap-timeline-node">${idx + 1}</div>
                  <h3 class="roadmap-item-title">${isKn ? item.titleKn : item.title}</h3>
                  <p class="roadmap-item-desc">${isKn ? item.descKn : item.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 3. Career Paths & Jobs After It -->
        <div class="editorial-block">
          <h2 class="editorial-block-title">${getTranslation('careersTitle')}</h2>
          
          ${jobs && jobs.length ? `
            <ul class="editorial-checklist" style="margin-bottom: 1.5rem;">
              ${jobs.map(j => `
                <li>
                  <span class="check-mark-icon">✓</span>
                  <span>${j}</span>
                </li>
              `).join('')}
            </ul>
          ` : ''}

          ${salary ? `
            <div style="background-color: var(--accent-green-subtle); border: 1px solid rgba(36, 87, 56, 0.2); padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); font-size: 0.92rem; margin-bottom: 1rem; color: var(--text-main);">
              <strong>${isKn ? 'ಕರ್ನಾಟಕದಲ್ಲಿ ಸರಾಸರಿ ಆರಂಭಿಕ ವೇತನ:' : 'Average Starting Salary in Karnataka:'}</strong> ${salary}
            </div>
          ` : ''}

          ${higherStudies ? `
            <div style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.6;">
              <strong>${getTranslation('higherStudiesLabel')}</strong> ${higherStudies}
            </div>
          ` : ''}
        </div>

        <!-- 4. Entrance Exams & Official Apply Portal -->
        <div class="editorial-block">
          <h2 class="editorial-block-title">${getTranslation('examsPortalTitle')}</h2>
          <p style="font-size: 0.96rem; color: var(--text-muted); line-height: 1.65; margin-bottom: 1.25rem;">
            ${entrance}
          </p>

          ${course.entrancePortal ? `
            <div style="background-color: var(--bg-main); border: 1px solid var(--border-light); border-radius: var(--radius-sm); padding: 1.25rem 1.5rem;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; flex-wrap: wrap; margin-bottom: 0.5rem;">
                <div>
                  <h4 style="font-family: var(--font-serif); font-size: 1.15rem; font-weight: 600; color: var(--text-main);">
                    ${isKn ? course.entrancePortal.nameKn : course.entrancePortal.name}
                  </h4>
                  <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.25rem;">
                    ${isKn ? course.entrancePortal.noteKn : course.entrancePortal.note}
                  </p>
                </div>
                <a href="${course.entrancePortal.url}" target="_blank" rel="noopener noreferrer" class="btn-editorial-primary" style="font-size: 0.85rem; padding: 0.5rem 1rem;">
                  <span>${isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ↗' : 'Apply on Official Portal ↗'}</span>
                </a>
              </div>
            </div>
          ` : ''}
        </div>

        <!-- 5. Alternative Routes ("If you miss this cutoff, you can also...") -->
        ${altRoutes.length > 0 ? `
          <div class="editorial-block">
            <h2 class="editorial-block-title">${getTranslation('altRoutesTitle')}</h2>
            <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.25rem;">
              ${getTranslation('altRoutesSubtitle')}
            </p>
            <ul class="editorial-checklist">
              ${altRoutes.map(r => `
                <li>
                  <span class="check-mark-icon">→</span>
                  <span>${r}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        <!-- 6. Useful Learning Platforms & Programs -->
        ${platforms.length > 0 ? `
          <div class="editorial-block">
            <h2 class="editorial-block-title">${getTranslation('platformsTitle')}</h2>
            <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.25rem;">
              ${getTranslation('platformsSubtitle')}
            </p>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
              ${platforms.map(p => `
                <div style="background-color: var(--bg-main); border: 1px solid var(--border-light); border-radius: var(--radius-sm); padding: 1rem 1.25rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">
                  <div>
                    <h4 style="font-family: var(--font-serif); font-size: 1.05rem; font-weight: 600; color: var(--text-main);">${p.name}</h4>
                    <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.25rem;">
                      ${isKn ? p.descKn : p.desc}
                    </p>
                  </div>
                  <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-editorial-secondary" style="font-size: 0.82rem; padding: 0.4rem 0.85rem; white-space: nowrap;">
                    <span>${isKn ? 'ಪೋರ್ಟಲ್ ನೋಡಿ ↗' : 'Visit Portal ↗'}</span>
                  </a>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 7. Government Job & Defence Routes -->
        ${govtDefence.length > 0 ? `
          <div class="editorial-block">
            <h2 class="editorial-block-title">${getTranslation('govtDefenceTitle')}</h2>
            <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.25rem;">
              ${getTranslation('govtDefenceSubtitle')}
            </p>
            <ul class="editorial-checklist">
              ${govtDefence.map(g => `
                <li>
                  <span class="check-mark-icon">🛡️</span>
                  <span>${g}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        <!-- 8. "Is This Right for You?" Checklist -->
        ${checklist && checklist.length ? `
          <div class="editorial-block">
            <h2 class="editorial-block-title">${getTranslation('checklistTitle')}</h2>
            <ul class="editorial-checklist">
              ${checklist.map(item => `
                <li>
                  <span class="check-mark-icon">✓</span>
                  <span>${item}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        ` : ''}

        <!-- 9. Small Demoted Fee Note -->
        <div class="editorial-block">
          <h2 class="editorial-block-title">${getTranslation('feeNoteTitle')}</h2>
          
          <div class="fee-small-block">
            <div class="fee-small-row">
              <div>
                <span class="fee-small-label">${getTranslation('feeGovtLabel')}</span>
                <span class="fee-small-value" style="margin-left: 0.5rem;">
                  ${feeNote ? (isKn ? feeNote.govtTextKn : feeNote.govtText) : `₹${course.feeStructure?.govtYearly?.toLocaleString('en-IN') || '2,500'}/yr`}
                </span>
              </div>
              <div>
                <span class="fee-small-label">${getTranslation('feePrivateLabel')}</span>
                <span class="fee-small-value" style="margin-left: 0.5rem;">
                  ${feeNote ? (isKn ? feeNote.privateTextKn : feeNote.privateText) : `₹${course.feeStructure?.privateYearly?.toLocaleString('en-IN') || '45,000'}/yr`}
                </span>
              </div>
            </div>

            <p class="fee-small-note">
              ${feeNote ? (isKn ? feeNote.noteKn : feeNote.note) : (isKn ? course.feeStructure?.notesKn : course.feeStructure?.notes)}
            </p>

            ${(feeNote?.source || course.feeStructure?.sourceCitation) ? `
              <div style="font-size: 0.78rem; color: var(--text-subtle); margin-top: 0.5rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
                <span><strong>${getTranslation('feeSourceLabel')}</strong> ${feeNote ? feeNote.source : course.feeStructure.sourceCitation}</span>
                <a href="${feeNote ? feeNote.sourceUrl : course.feeStructure.sourceUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-gold); text-decoration: underline;">
                  ${isKn ? 'ಅಧಿಕೃತ ಗೆಜೆಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ↗' : 'Verify on Official Portal ↗'}
                </a>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- 10. Where You Can Study This (Short Section at Bottom) -->
        ${whereToStudy.notablePlaces && whereToStudy.notablePlaces.length ? `
          <div class="editorial-block">
            <h2 class="editorial-block-title">${getTranslation('whereToStudyTitle')}</h2>
            <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.25rem;">
              ${getTranslation('whereToStudySubtitle')}
            </p>

            <div class="study-places-list">
              ${whereToStudy.notablePlaces.map(p => `
                <span class="study-place-pill">${p}</span>
              `).join('')}
            </div>

            <div style="margin-top: 1rem;">
              <a 
                href="https://www.google.com/maps/search/${encodeURIComponent(whereToStudy.mapSearchQuery || course.name + ' Karnataka')}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="btn-editorial-secondary"
                style="font-size: 0.85rem;"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>${getTranslation('mapSearchButton')}</span>
              </a>
            </div>
          </div>
        ` : ''}

        <!-- Bottom Navigation -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 2rem; border-top: 1px solid var(--border-light); margin-top: 3rem; flex-wrap: wrap; gap: 1rem;">
          <a href="#/paths" class="btn-editorial-secondary">
            ${getTranslation('btnBackToPaths')}
          </a>
          <a href="#/step1" class="btn-editorial-primary">
            <span>${getTranslation('btnStartGuide')}</span> →
          </a>
        </div>
      </div>
    `;
  },

  // =========================================================================
  // VIEW 7: PLATFORMS AND PORTALS (#/platforms)
  // High-utility official websites students need, grouped by purpose
  // =========================================================================
  renderPlatforms(container) {
    const isKn = (currentLang === 'kn');
    const categories = AppData.platforms || [];
    const activeCategory = this.userState.platformCategory || 'all';
    const searchQuery = (this.userState.searchQuery || '').toLowerCase();

    // Filter categories and platforms
    const displayedCategories = categories.map(cat => {
      let platforms = cat.platforms || [];
      if (searchQuery) {
        platforms = platforms.filter(p => {
          const text = `${p.name} ${p.nameKn || ''} ${p.purpose} ${p.purposeKn || ''} ${p.authority}`.toLowerCase();
          return text.includes(searchQuery);
        });
      }
      return { ...cat, platforms };
    }).filter(cat => {
      if (activeCategory !== 'all' && cat.category !== activeCategory) return false;
      return cat.platforms.length > 0;
    });

    container.innerHTML = `
      <div class="container platforms-page-wrap">
        <!-- Section Header -->
        <div class="section-editorial-header">
          <div class="editorial-kicker">${isKn ? 'ಅಧಿಕೃತ ತಾಣಗಳು' : 'Government & National Resources'}</div>
          <h1 class="editorial-section-title">${getTranslation('platformsPageTitle')}</h1>
          <p class="editorial-section-subhead">${getTranslation('platformsPageSubtitle')}</p>
        </div>

        <!-- Filter & Search Bar -->
        <div class="paths-filter-bar">
          <div class="paths-level-pills" style="flex-wrap: wrap;">
            <button type="button" class="level-filter-btn ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">
              ${getTranslation('filterAllCategories')}
            </button>
            <button type="button" class="level-filter-btn ${activeCategory === 'admissions_exams' ? 'active' : ''}" data-cat="admissions_exams">
              ${isKn ? 'ಪ್ರವೇಶ & ಪರೀಕ್ಷೆ' : 'Admissions & Exams'}
            </button>
            <button type="button" class="level-filter-btn ${activeCategory === 'scholarships_funding' ? 'active' : ''}" data-cat="scholarships_funding">
              ${isKn ? 'ಸ್ಕಾಲರ್‌ಶಿಪ್‌ಗಳು' : 'Scholarships & Aid'}
            </button>
            <button type="button" class="level-filter-btn ${activeCategory === 'skills_training' ? 'active' : ''}" data-cat="skills_training">
              ${isKn ? 'ಕೌಶಲ್ಯ ತರಬೇತಿ' : 'Skill Training'}
            </button>
            <button type="button" class="level-filter-btn ${activeCategory === 'online_learning' ? 'active' : ''}" data-cat="online_learning">
              ${isKn ? 'ಉಚಿತ ಶಿಕ್ಷಣ' : 'Online Learning'}
            </button>
            <button type="button" class="level-filter-btn ${activeCategory === 'jobs_careers' ? 'active' : ''}" data-cat="jobs_careers">
              ${isKn ? 'ಉದ್ಯೋಗ & ಸೇವೆಗಳು' : 'Jobs & Careers'}
            </button>
          </div>

          <input 
            type="text" 
            id="platformSearchInput" 
            class="editorial-search-input" 
            placeholder="${getTranslation('searchPortalsPlaceholder')}"
            value="${this.userState.searchQuery}"
          >
        </div>

        <!-- Render Portals Grouped by Purpose -->
        ${displayedCategories.length === 0 ? `
          <div style="text-align: center; padding: 4rem 1.5rem; background: var(--bg-surface); border: 1px solid var(--border-light); border-radius: var(--radius-md);">
            <p style="color: var(--text-muted); margin-bottom: 1rem;">
              ${isKn ? 'ಯಾವುದೇ ಪೋರ್ಟಲ್ ಸಿಕ್ಕಿಲ್ಲ.' : 'No government portals matched your search query.'}
            </p>
            <button type="button" class="btn-editorial-primary" id="btnResetPortalSearch">
              ${isKn ? 'ಎಲ್ಲಾ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ತೋರಿಸಿ' : 'Show All Portals'}
            </button>
          </div>
        ` : `
          ${displayedCategories.map(cat => `
            <div class="portal-category-block">
              <h2 class="portal-category-title">${isKn ? cat.categoryTitleKn : cat.categoryTitle}</h2>
              <p class="portal-category-desc">${isKn ? cat.descriptionKn : cat.description}</p>

              <div class="portals-editorial-grid">
                ${cat.platforms.map(p => `
                  <div class="portal-editorial-card">
                    <div>
                      <div class="portal-card-top">
                        <span class="portal-badge">${p.badge}</span>
                        <span style="font-size: 0.75rem; color: var(--text-subtle);">${p.authority}</span>
                      </div>
                      <h3 class="portal-name">${isKn ? p.nameKn : p.name}</h3>
                      <p class="portal-purpose">${isKn ? p.purposeKn : p.purpose}</p>
                    </div>

                    <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="portal-link-btn">
                      <span>${getTranslation('btnVisitPortal')}</span>
                    </a>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        `}
      </div>
    `;

    // Bind Category Pills
    container.querySelectorAll('.level-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.userState.platformCategory = btn.getAttribute('data-cat');
        this.renderPlatforms(container);
      });
    });

    // Bind Search Input
    const searchInput = document.getElementById('platformSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.userState.searchQuery = e.target.value.trim();
        this.renderPlatforms(container);
      });
    }

    document.getElementById('btnResetPortalSearch')?.addEventListener('click', () => {
      this.userState.searchQuery = '';
      this.userState.platformCategory = 'all';
      this.renderPlatforms(container);
    });
  },

  // =========================================================================
  // VIEW 8: PARENTS SECTION & FAQ (#/faq)
  // Thoughtful, calm, empathetic guidance
  // =========================================================================
  renderStandaloneFAQ(container) {
    const isKn = (currentLang === 'kn');
    const faqs = AppData.faqs || [];

    container.innerHTML = `
      <div class="container faq-page-wrap">
        <div class="section-editorial-header">
          <div class="editorial-kicker">${isKn ? 'ಪೋಷಕರ ಮಾರ್ಗದರ್ಶಿ' : 'Family Guidance'}</div>
          <h1 class="editorial-section-title">${getTranslation('faqTitle')}</h1>
          <p class="editorial-section-subhead">${getTranslation('faqSubtitle')}</p>
        </div>

        <div class="faq-editorial-list">
          ${faqs.map((f, idx) => {
            const question = isKn ? (f.questionKn || f.question) : f.question;
            const answer = isKn ? (f.answerKn || f.answer) : f.answer;
            const cat = isKn ? (f.categoryKn || f.category) : f.category;

            return `
              <div class="faq-editorial-item">
                <div class="faq-category-tag">${cat}</div>
                <h3 class="faq-question-title">${question}</h3>
                <p class="faq-answer-p">${answer}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  // =========================================================================
  // VIEW 9: AUTHENTICATION (#/auth)
  // Phone OTP + Email Auth with Local & Firebase Persistence
  // =========================================================================
  renderAuth(container) {
    const isKn = (currentLang === 'kn');
    if (!this.authState) {
      this.authState = {
        tab: 'phone', // 'phone' or 'email'
        emailMode: 'signin',
        phoneStep: 'enter_phone',
        phone: '',
        otpCode: '',
        countdown: 30,
        timerId: null,
        feedback: null,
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
            <h1 class="auth-title">${getTranslation('authTitle')}</h1>
            <p class="auth-subtitle">${getTranslation('authSubtitle')}</p>
          </div>

          ${isDev ? `
            <div class="auth-dev-banner">
              ${getTranslation('devModeNotice')}
            </div>
          ` : ''}

          ${state.feedback ? `
            <div class="auth-feedback-banner ${state.feedback.type}">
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
                    <span class="phone-prefix-badge">+91</span>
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
                    ${isKn ? '೧೦-ಅಂಕಿಯ ಭಾರತೀಯ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ (೬-೯ ರಿಂದ ಆರಂಭವಾಗುವ)' : 'Enter 10-digit Indian mobile number.'}
                  </small>
                </div>

                <button type="submit" class="btn-auth-submit" id="btnSubmitSendOtp">
                  ${getTranslation('btnSendOtp')} →
                </button>
              ` : `
                <div class="auth-form-group">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">
                    <label class="auth-label" style="margin: 0;">${getTranslation('otpLabel')}</label>
                    <span style="font-size: 0.82rem; color: var(--primary-800); font-weight: 700;">+91 ${state.phone}</span>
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
                    ${getTranslation('resendInSeconds', { sec: state.countdown })}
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
                  <input type="text" id="emailFullName" class="auth-input" placeholder="e.g. Ramesh Gowda" value="${state.fullName}">
                </div>
              ` : ''}

              <div class="auth-form-group">
                <label class="auth-label" for="emailInput">${getTranslation('emailLabel')}</label>
                <input type="email" id="emailInput" class="auth-input" placeholder="student@example.com" value="${state.email}" required>
              </div>

              <div class="auth-form-group">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                  <label class="auth-label" for="passwordInput" style="margin: 0;">${getTranslation('passwordLabel')}</label>
                  ${state.emailMode === 'signin' ? `
                    <button type="button" class="btn-text-link" id="btnForgotPass" style="font-size: 0.78rem;">
                      ${getTranslation('btnForgotPassword')}
                    </button>
                  ` : ''}
                </div>
                <input type="password" id="passwordInput" class="auth-input" placeholder="••••••••" value="${state.password}" required>
              </div>

              <button type="submit" class="btn-auth-submit" id="btnSubmitEmailAuth">
                ${state.emailMode === 'signin' ? getTranslation('btnSignIn') : getTranslation('btnSignUp')}
              </button>

              <div style="text-align: center; margin-top: 1.25rem; font-size: 0.85rem;">
                <button type="button" class="btn-text-link" id="btnToggleEmailMode">
                  ${state.emailMode === 'signin' ? getTranslation('needAccount') : getTranslation('alreadyHaveAccount')}
                </button>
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

    // Send Phone OTP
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

    // Verify OTP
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

    // Email Mode Toggle
    container.querySelector('#btnToggleEmailMode')?.addEventListener('click', () => {
      state.emailMode = (state.emailMode === 'signin') ? 'signup' : 'signin';
      state.feedback = null;
      this.renderAuth(container);
    });

    // Submit Email Auth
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
          submitEmailBtn.textContent = (state.emailMode === 'signin') ? getTranslation('btnSignIn') : getTranslation('btnSignUp');
          state.feedback = { type: 'error', msg: getTranslation('errInvalidCreds') };
          this.renderAuth(container);
        }
      });
    }
  },

  // =========================================================================
  // VIEW 10: USER DASHBOARD - "MY SPACE" (#/myspace)
  // Preserved Pathways, Preferences, and Profile Details
  // =========================================================================
  renderMySpace(container) {
    const isKn = (currentLang === 'kn');
    const isLogged = window.AuthService && window.AuthService.isLoggedIn();

    if (!isLogged) {
      container.innerHTML = `
        <div class="myspace-dashboard-wrap" style="text-align: center; padding: 5rem 1.5rem;">
          <h2 style="font-family: var(--font-serif); font-size: 1.8rem; font-weight: 600; margin-bottom: 0.5rem;">${getTranslation('mySpaceTitle')}</h2>
          <p style="font-size: 1rem; color: var(--text-muted); max-width: 500px; margin: 0 auto 2rem; line-height: 1.6;">
            ${isKn ? 'ನಿಮ್ಮ ಉಳಿಸಿದ ಶಿಫಾರಸು ದಾರಿಗಳು ಮತ್ತು ಪ್ರೊಫೈಲ್ ವಿವರಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಆಗಿ.' : 'Sign in to access your personal space with saved pathways and profile preferences.'}
          </p>
          <a href="#/auth" class="btn-editorial-primary" style="padding: 0.8rem 1.8rem;">
            ${getTranslation('navLogin')} →
          </a>
        </div>
      `;
      return;
    }

    const profile = window.AuthService.getUserProfile();
    const allCourses = AppData.courses || [];
    const savedCoursesList = (profile.savedCourses || []).map(cid => allCourses.find(c => c.id === cid)).filter(Boolean);

    container.innerHTML = `
      <div class="myspace-dashboard-wrap">
        <!-- Header Profile Banner -->
        <div class="myspace-header-card">
          <div class="myspace-user-info">
            <div class="myspace-avatar-circle">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div>
              <h1 class="myspace-user-name">${profile.name}</h1>
              <div class="myspace-user-tag">
                ${profile.phone || profile.email} &bull; ${profile.district || 'Karnataka'}
              </div>
            </div>
          </div>

          <div>
            <button type="button" class="btn-logout" id="btnLogoutMySpace">
              ${getTranslation('navLogout')}
            </button>
          </div>
        </div>

        <!-- Section 1: Profile Details -->
        <div class="dashboard-card-section">
          <div class="dashboard-section-title">
            <span>${getTranslation('profileSectionTitle')}</span>
            <button type="button" class="btn-editorial-secondary" id="btnToggleEditProfile" style="font-size: 0.82rem; padding: 0.35rem 0.8rem;">
              ${getTranslation('btnEditProfile')}
            </button>
          </div>

          <!-- Edit Profile Form (Hidden by default) -->
          <div id="editProfileFormWrap" style="display: none; background-color: var(--bg-main); border: 1px solid var(--border-light); padding: 1.25rem; border-radius: var(--radius-sm); margin-bottom: 1.5rem;">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
              <div>
                <label class="auth-label">${getTranslation('fullNameLabel')}</label>
                <input type="text" id="editProfileName" class="auth-input" value="${profile.name}">
              </div>
              <div>
                <label class="auth-label">District</label>
                <input type="text" id="editProfileDistrict" class="auth-input" value="${profile.district || 'Bengaluru'}">
              </div>
            </div>
            <button type="button" class="btn-editorial-primary" id="btnSaveProfileEdits" style="font-size: 0.85rem; padding: 0.45rem 1rem;">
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
              <div class="profile-meta-value">${profile.district || 'Karnataka'}</div>
            </div>
            <div class="profile-meta-item">
              <div class="profile-meta-label">${getTranslation('labelPreferredLang')}</div>
              <div class="profile-meta-value">${profile.language === 'kn' ? 'ಕನ್ನಡ (Kannada)' : 'English'}</div>
            </div>
          </div>
        </div>

        <!-- Section 2: Saved Recommended Pathways -->
        <div class="dashboard-card-section">
          <div class="dashboard-section-title">
            <div>
              <span>${getTranslation('savedCoursesTitle')}</span>
              <p style="font-size: 0.85rem; font-weight: 400; color: var(--text-muted); margin-top: 0.25rem;">
                ${getTranslation('savedCoursesDesc')}
              </p>
            </div>
            <a href="#/step1" class="btn-editorial-secondary" style="font-size: 0.82rem; padding: 0.35rem 0.8rem; white-space: nowrap;">
              ${getTranslation('btnUpdateAnswers')}
            </a>
          </div>

          ${savedCoursesList.length === 0 ? `
            <div style="text-align: center; padding: 2.5rem 1rem; background-color: var(--bg-main); border: 1px solid var(--border-light); border-radius: var(--radius-sm);">
              <p style="color: var(--text-muted); margin-bottom: 1rem;">${getTranslation('noSavedCourses')}</p>
              <a href="#/step1" class="btn-editorial-primary" style="font-size: 0.88rem; padding: 0.55rem 1.2rem;">
                ${isKn ? '೩-ಹಂತದ ಆಯ್ಕೆ ಪ್ರಾರಂಭಿಸಿ →' : 'Start 3-Step Guide →'}
              </a>
            </div>
          ` : `
            <div class="paths-editorial-grid">
              ${savedCoursesList.map(c => this.generatePathCardHTML(c, isKn)).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    // Logout
    document.getElementById('btnLogoutMySpace')?.addEventListener('click', () => {
      window.AuthService.logout();
      window.location.hash = '#/';
    });

    // Toggle edit form
    const toggleEditBtn = document.getElementById('btnToggleEditProfile');
    const editWrap = document.getElementById('editProfileFormWrap');
    if (toggleEditBtn && editWrap) {
      toggleEditBtn.addEventListener('click', () => {
        editWrap.style.display = (editWrap.style.display === 'block') ? 'none' : 'block';
      });
    }

    // Save profile edits
    document.getElementById('btnSaveProfileEdits')?.addEventListener('click', async () => {
      const newName = document.getElementById('editProfileName')?.value?.trim();
      const newDistrict = document.getElementById('editProfileDistrict')?.value?.trim();
      if (newName) {
        await window.AuthService.updateUserProfile({ name: newName, district: newDistrict });
        this.renderMySpace(container);
      }
    });
  },

  // =========================================================================
  // VIEW 11: CAREER INTEREST QUIZ (#/quiz)
  // 10-Question Career Discovery for Unsure Students
  // =========================================================================
  renderStandaloneQuiz(container) {
    const isKn = (currentLang === 'kn');
    const quizQuestions = AppData.quiz || [];

    if (!this.quizState) {
      this.quizState = {
        answers: {},
        isSubmitted: false
      };
    }

    if (this.quizState.isSubmitted) {
      // Calculate top scored stream
      const scores = { science: 0, commerce: 0, arts: 0, skill: 0 };
      Object.values(this.quizState.answers).forEach(val => {
        if (scores[val] !== undefined) scores[val]++;
      });

      let topStream = 'science';
      let maxScore = -1;
      for (const [k, v] of Object.entries(scores)) {
        if (v > maxScore) {
          maxScore = v;
          topStream = k;
        }
      }

      container.innerHTML = `
        <div class="container faq-page-wrap" style="text-align: center;">
          <div class="editorial-block" style="padding: 3rem 2rem;">
            <div class="editorial-kicker">${isKn ? 'ಫಲಿತಾಂಶ' : 'Quiz Results'}</div>
            <h1 style="font-family: var(--font-serif); font-size: 2rem; margin-bottom: 1rem;">
              ${isKn ? 'ನಿಮ್ಮ ಫಲಿತಾಂಶ ಸಿದ್ಧವಾಗಿದೆ!' : 'Your Top Matching Path'}
            </h1>
            <p style="font-size: 1.1rem; color: var(--text-muted); max-width: 600px; margin: 0 auto 2rem; line-height: 1.6;">
              ${isKn 
                ? 'ನಿಮ್ಮ ಉತ್ತರಗಳ ಆಧಾರದ ಮೇಲೆ ಕೆಳಗಿನ ಮಾರ್ಗವು ನಿಮ್ಮ ಸಹಜ ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಹೆಚ್ಚು ಹೊಂದುತ್ತದೆ.'
                : 'Based on your answers, this pathway category aligns most naturally with your problem-solving style.'}
            </p>

            <div style="background-color: var(--bg-main); border: 1px solid var(--border-light); padding: 1.5rem; border-radius: var(--radius-sm); max-width: 480px; margin: 0 auto 2rem;">
              <h3 style="font-family: var(--font-serif); font-size: 1.5rem; color: var(--accent-gold); text-transform: capitalize; margin-bottom: 0.5rem;">
                ${topStream === 'skill' ? (isKn ? 'ಕೌಶಲ್ಯ ಮತ್ತು ಪಾಲಿಟೆಕ್ನಿಕ್' : 'Technical & Vocational Skills') : topStream}
              </h3>
              <p style="font-size: 0.92rem; color: var(--text-muted);">
                ${isKn 
                  ? 'ನಿಮ್ಮ ಸಹಜ ಆಸಕ್ತಿಯು ಪ್ರಾಯೋಗಿಕ ಮತ್ತು ರಚನಾತ್ಮಕ ಸವಾಲುಗಳನ್ನು ಪರಿಹರಿಸುವುದರಲ್ಲಿದೆ.' 
                  : 'Your answers reflect an interest in logical problem solving and structured outcomes.'}
              </p>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
              <a href="#/paths" class="btn-editorial-primary">
                ${isKn ? 'ದಾರಿಗಳನ್ನು ನೋಡಿ →' : 'Explore Matching Paths →'}
              </a>
              <button type="button" class="btn-editorial-secondary" id="btnRetakeQuiz">
                ${isKn ? 'ಮತ್ತೆ ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಳ್ಳಿ' : 'Retake Quiz'}
              </button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('btnRetakeQuiz')?.addEventListener('click', () => {
        this.quizState = { answers: {}, isSubmitted: false };
        this.renderStandaloneQuiz(container);
      });
      return;
    }

    container.innerHTML = `
      <div class="container faq-page-wrap">
        <div class="section-editorial-header">
          <div class="editorial-kicker">${isKn ? 'ಆಸಕ್ತಿ ರಸಪ್ರಶ್ನೆ' : 'Career Discovery'}</div>
          <h1 class="editorial-section-title">${isKn ? 'ನಿಮ್ಮ ಸಹಜ ಆಸಕ್ತಿಯನ್ನು ಕಂಡುಕೊಳ್ಳಿ' : '10-Question Career Discovery Quiz'}</h1>
          <p class="editorial-section-subhead">
            ${isKn ? 'ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಪ್ರಾಮಾಣಿಕವಾಗಿ ಉತ್ತರಿಸಿ. ಇದು ನಿಮ್ಮ ಶೈಕ್ಷಣಿಕ ಒಲವನ್ನು ಅರಿಯಲು ನೆರವಾಗುತ್ತದೆ.' : 'Answer each question honestly to discover which academic stream fits your natural style.'}
          </p>
        </div>

        <form id="quizForm" onsubmit="return false;">
          <div class="faq-editorial-list" style="margin-bottom: 2rem;">
            ${quizQuestions.map((q, idx) => `
              <div class="faq-editorial-item">
                <h3 class="faq-question-title" style="margin-bottom: 1rem;">
                  ${idx + 1}. ${isKn ? (q.questionKn || q.question) : q.question}
                </h3>
                <div style="display: flex; flex-direction: column; gap: 0.65rem;">
                  ${(q.options || []).map((opt, oIdx) => `
                    <label style="display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.95rem; color: var(--text-muted); cursor: pointer;">
                      <input 
                        type="radio" 
                        name="quiz_q_${idx}" 
                        value="${opt.stream || 'science'}" 
                        ${this.quizState.answers[idx] === opt.stream ? 'checked' : ''}
                        style="margin-top: 5px;"
                      >
                      <span>${isKn ? (opt.textKn || opt.text) : opt.text}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <div style="text-align: center;">
            <button type="submit" class="btn-editorial-primary" id="btnSubmitQuiz" style="font-size: 1rem; padding: 0.8rem 2rem;">
              ${isKn ? 'ಫಲಿತಾಂಶ ತೋರಿಸಿ' : 'Submit & Show My Matches'} →
            </button>
          </div>
        </form>
      </div>
    `;

    // Handle Quiz Answer selection
    container.querySelectorAll('input[type="radio"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const name = e.target.name;
        const qIdx = parseInt(name.replace('quiz_q_', ''), 10);
        this.quizState.answers[qIdx] = e.target.value;
      });
    });

    document.getElementById('btnSubmitQuiz')?.addEventListener('click', () => {
      this.quizState.isSubmitted = true;
      this.renderStandaloneQuiz(container);
    });
  }
};

// Initialize Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
