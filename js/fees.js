/**
 * Next Step Karnataka - Fees Comparison Engine
 * Verified Fee Comparison Matrix, Quota Breakdown, Budget Slider, & Scholarships Modal
 */

const FeesEngine = {
  activeLevel: 'all',
  activeQuota: 'all',
  selectedCourseId: 'all',
  maxBudget: 2500000,
  feeViewMode: 'yearly', // 'yearly' or 'total'

  init() {
    this.populateCourseSelect();
    this.renderFeesTable();
    this.bindEvents();
  },

  formatINR(amount) {
    if (amount === undefined || amount === null) return 'N/A';
    if (amount === 0) return 'Free / Nil';
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    }
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} Lakh`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  },

  populateCourseSelect() {
    const select = document.getElementById('feeCourseSelect');
    if (!select) return;

    const isKn = (currentLang === 'kn');
    const courses = AppData.courses || [];

    select.innerHTML = `<option value="all">${isKn ? '-- ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು (All Courses) --' : '-- All Courses --'}</option>`;

    // Group by level
    const optGroup10th = document.createElement('optgroup');
    optGroup10th.label = isKn ? "೧೦ನೇ ನಂತರ (After 10th / SSLC)" : "After 10th (SSLC)";

    const optGroup12th = document.createElement('optgroup');
    optGroup12th.label = isKn ? "ಪಿಯು / ೧೨ನೇ ನಂತರ (After PU / 12th)" : "After PU / 12th";

    courses.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = isKn ? (c.nameKn || c.name) : c.name;

      if (c.level === 'after_10th') {
        optGroup10th.appendChild(opt);
      } else {
        optGroup12th.appendChild(opt);
      }
    });

    select.appendChild(optGroup10th);
    select.appendChild(optGroup12th);
  },

  bindEvents() {
    const courseSelect = document.getElementById('feeCourseSelect');
    const budgetSlider = document.getElementById('feeBudgetSlider');
    const budgetDisplay = document.getElementById('feeBudgetDisplay');
    const viewModeYearly = document.getElementById('feeModeYearly');
    const viewModeTotal = document.getElementById('feeModeTotal');

    if (courseSelect) {
      courseSelect.addEventListener('change', (e) => {
        this.selectedCourseId = e.target.value;
        this.renderFeesTable();
      });
    }

    if (budgetSlider) {
      budgetSlider.addEventListener('input', (e) => {
        this.maxBudget = parseInt(e.target.value, 10);
        if (budgetDisplay) {
          if (this.maxBudget >= 2500000) {
            budgetDisplay.textContent = (currentLang === 'kn') ? 'ಯಾವುದೇ ಬಜೆಟ್ (Any)' : 'Any Budget';
          } else {
            budgetDisplay.textContent = `Up to ${this.formatINR(this.maxBudget)}`;
          }
        }
        this.renderFeesTable();
      });
    }

    if (viewModeYearly && viewModeTotal) {
      viewModeYearly.addEventListener('click', () => {
        this.feeViewMode = 'yearly';
        viewModeYearly.classList.add('active');
        viewModeTotal.classList.remove('active');
        this.renderFeesTable();
      });

      viewModeTotal.addEventListener('click', () => {
        this.feeViewMode = 'total';
        viewModeTotal.classList.add('active');
        viewModeYearly.classList.remove('active');
        this.renderFeesTable();
      });
    }

    // Quota filter pills
    document.querySelectorAll('.quota-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.quota-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeQuota = btn.getAttribute('data-quota');
        this.renderFeesTable();
      });
    });

    // Scholarship modal trigger
    const openSchBtn = document.getElementById('openScholarshipsBtn');
    if (openSchBtn) {
      openSchBtn.addEventListener('click', () => {
        this.openScholarshipsModal();
      });
    }

    window.addEventListener('languageChanged', () => {
      this.populateCourseSelect();
      this.renderFeesTable();
    });
  },

  renderFeesTable() {
    const tbody = document.getElementById('feesTableBody');
    if (!tbody) return;

    const isKn = (currentLang === 'kn');
    const courses = AppData.courses || [];

    // Filter courses
    const filtered = courses.filter(c => {
      // Course match
      if (this.selectedCourseId !== 'all' && c.id !== this.selectedCourseId) {
        return false;
      }

      // Budget match (check if Govt or Private yearly fee is <= maxBudget)
      const feeToCheck = (this.feeViewMode === 'yearly') 
        ? c.feeStructure.govtYearly 
        : c.feeStructure.govtTotal;

      if (this.maxBudget < 2500000 && feeToCheck > this.maxBudget) {
        return false;
      }

      return true;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 2.5rem; color: var(--text-subtle);">
            ${isKn ? 'ಯಾವುದೇ ಫಲಿತಾಂಶ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಬಜೆಟ್ ಅಥವಾ ಫಿಲ್ಟರ್ ಬದಲಾಯಿಸಿ.' : 'No courses match the selected filters. Please adjust the budget slider or filters.'}
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = '';

    filtered.forEach(c => {
      const row = document.createElement('tr');
      const struct = c.feeStructure;
      const isYearly = (this.feeViewMode === 'yearly');

      const govtFee = isYearly ? struct.govtYearly : struct.govtTotal;
      const aidedFee = isYearly ? struct.aidedYearly : struct.aidedTotal;
      const privateFee = isYearly ? struct.privateYearly : struct.privateTotal;
      const mgmtFee = isYearly ? struct.mgmtYearly : struct.mgmtTotal;

      const courseName = isKn ? (c.nameKn || c.name) : c.name;
      const levelBadge = (c.level === 'after_10th') 
        ? `<span class="course-level-tag tag-10th">${isKn ? '೧೦ನೇ ನಂತರ' : 'After 10th'}</span>` 
        : `<span class="course-level-tag tag-12th">${isKn ? 'ಪಿಯು ನಂತರ' : 'After PU'}</span>`;

      row.innerHTML = `
        <td>
          <div style="font-weight: 800; font-size: 0.95rem; margin-bottom: 0.2rem;">${courseName}</div>
          <div style="display: flex; gap: 0.4rem; align-items: center;">
            ${levelBadge}
            <span style="font-size: 0.75rem; color: var(--text-subtle);">${c.duration}</span>
          </div>
        </td>
        <td class="fee-col-highlight fee-govt">
          ${this.formatINR(govtFee)}
          <div style="font-size: 0.72rem; color: var(--text-subtle);">${isYearly ? '/ yr' : 'total'}</div>
        </td>
        <td class="fee-col-highlight fee-aided">
          ${this.formatINR(aidedFee)}
          <div style="font-size: 0.72rem; color: var(--text-subtle);">${isYearly ? '/ yr' : 'total'}</div>
        </td>
        <td class="fee-col-highlight fee-private">
          ${this.formatINR(privateFee)}
          <div style="font-size: 0.72rem; color: var(--text-subtle);">${isYearly ? '/ yr' : 'total'}</div>
        </td>
        <td class="fee-col-highlight fee-mgmt">
          ${this.formatINR(mgmtFee)}
          <div style="font-size: 0.72rem; color: var(--text-subtle);">${isYearly ? '/ yr' : 'total'}</div>
        </td>
        <td>
          <a href="${struct.sourceUrl}" target="_blank" rel="noopener noreferrer" class="source-cite-badge" title="${struct.sourceCitation}">
            🏛️ ${struct.sourceCitation ? struct.sourceCitation.substring(0, 24) + '...' : 'Official'}
          </a>
          <div style="font-size: 0.7rem; color: var(--text-subtle); margin-top: 3px;">
            ${struct.lastUpdated || '2024-25'}
          </div>
        </td>
        <td style="text-align: right;">
          <button class="btn-control" style="font-size: 0.78rem; padding: 0.35rem 0.65rem;" onclick="App.showCourseModal('${c.id}')">
            ${isKn ? 'ಪೂರ್ಣ ವಿವರ' : 'Details'} ↗
          </button>
        </td>
      `;

      tbody.appendChild(row);
    });
  },

  openScholarshipsModal() {
    const isKn = (currentLang === 'kn');
    const scholarships = AppData.scholarships || [];

    const modalBody = document.getElementById('scholarshipModalContent');
    const modal = document.getElementById('scholarshipModal');

    if (!modalBody || !modal) return;

    modalBody.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <p style="color: var(--text-muted); font-size: 0.95rem;">
          ${isKn 
            ? 'ಕರ್ನಾಟಕದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ರಾಜ್ಯ ಸರ್ಕಾರ ಮತ್ತು ಕೆಸಿಇಟಿ ನೀಡುವ ಪ್ರಮುಖ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗಳು:'
            : 'Key Karnataka Government welfare schemes and fee concession quotas that drastically reduce or eliminate higher education fees:'}
        </p>
      </div>
      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        ${scholarships.map(s => {
          const name = isKn ? (s.nameKn || s.name) : s.name;
          const target = isKn ? (s.targetKn || s.target) : s.target;
          const benefit = isKn ? (s.benefitKn || s.benefit) : s.benefit;
          const eligibility = isKn ? (s.eligibilityKn || s.eligibility) : s.eligibility;

          return `
            <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-light); border-radius: var(--radius-lg); padding: 1.25rem; box-shadow: var(--shadow-sm);">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.75rem; margin-bottom: 0.5rem;">
                <h4 style="font-size: 1.15rem; font-weight: 800; color: var(--primary-700);">${name}</h4>
                <span class="section-badge" style="margin: 0; font-size: 0.7rem;">${s.badge}</span>
              </div>
              <div style="font-size: 0.88rem; margin-bottom: 0.4rem;">
                <strong style="color: var(--accent-amber-dark);">${isKn ? 'ಅರ್ಹ ವರ್ಗ:' : 'Target Group:'}</strong> ${target}
              </div>
              <div style="font-size: 0.92rem; font-weight: 700; color: var(--accent-emerald); margin-bottom: 0.6rem; background: rgba(16, 185, 129, 0.08); padding: 0.5rem 0.75rem; border-radius: var(--radius-md);">
                🎁 ${benefit}
              </div>
              <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;">
                <strong>${isKn ? 'ಅರ್ಹತೆಯ ಮಾನದಂಡ:' : 'Eligibility:'}</strong> ${eligibility}
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 0.6rem;">
                <span style="font-size: 0.75rem; color: var(--text-subtle);">${s.officialDept}</span>
                <a href="${s.portal}" target="_blank" rel="noopener noreferrer" class="btn-control" style="font-size: 0.78rem;">
                  ${isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಭೇಟಿ ನೀಡಿ' : 'Official Portal'} ↗
                </a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    modal.classList.add('active');
  }
};
