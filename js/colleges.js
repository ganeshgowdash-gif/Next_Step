/**
 * Next Step Karnataka - College Finder Engine
 * District & Type Filtering, Course Search, & Official Links
 */

const CollegesEngine = {
  selectedDistrict: 'all',
  selectedType: 'all',
  searchQuery: '',

  init() {
    this.populateDistrictSelect();
    this.renderColleges();
    this.bindEvents();
  },

  populateDistrictSelect() {
    const select = document.getElementById('collegeDistrictSelect');
    if (!select) return;

    const isKn = (currentLang === 'kn');
    const colleges = AppData.colleges || [];
    const districts = [...new Set(colleges.map(c => c.district))].sort();

    select.innerHTML = `<option value="all">${isKn ? '-- ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು (All Districts) --' : '-- All Districts --'}</option>`;

    districts.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      select.appendChild(opt);
    });
  },

  bindEvents() {
    const districtSelect = document.getElementById('collegeDistrictSelect');
    const typeSelect = document.getElementById('collegeTypeSelect');
    const searchInput = document.getElementById('collegeSearchInput');

    if (districtSelect) {
      districtSelect.addEventListener('change', (e) => {
        this.selectedDistrict = e.target.value;
        this.renderColleges();
      });
    }

    if (typeSelect) {
      typeSelect.addEventListener('change', (e) => {
        this.selectedType = e.target.value;
        this.renderColleges();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderColleges();
      });
    }

    window.addEventListener('languageChanged', () => {
      this.populateDistrictSelect();
      this.renderColleges();
    });
  },

  renderColleges() {
    const container = document.getElementById('collegesGrid');
    if (!container) return;

    const isKn = (currentLang === 'kn');
    const colleges = AppData.colleges || [];

    const filtered = colleges.filter(c => {
      // District filter
      if (this.selectedDistrict !== 'all' && c.district !== this.selectedDistrict) {
        return false;
      }

      // Type filter
      if (this.selectedType !== 'all') {
        if (!c.type.toLowerCase().includes(this.selectedType.toLowerCase())) {
          return false;
        }
      }

      // Search query filter
      if (this.searchQuery) {
        const fullText = `${c.name} ${c.nameKn || ''} ${c.district} ${c.coursesOffered.join(' ')} ${c.highlights || ''}`.toLowerCase();
        if (!fullText.includes(this.searchQuery)) {
          return false;
        }
      }

      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-subtle);">
          ${isKn ? 'ಯಾವುದೇ ಕಾಲೇಜು ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೇರೆ ಜಿಲ್ಲೆ ಅಥವಾ ಹುಡುಕಾಟ ಪದ ಬಳಸಿ.' : 'No colleges match your filter. Try selecting another district or clearing your search.'}
        </div>
      `;
      return;
    }

    container.innerHTML = '';

    filtered.forEach(c => {
      const card = document.createElement('div');
      card.className = 'college-card';

      const name = isKn ? (c.nameKn || c.name) : c.name;
      const type = isKn ? (c.typeKn || c.type) : c.type;
      const district = isKn ? (c.districtKn || c.district) : c.district;
      const feeRange = isKn ? (c.approxFeeRangeKn || c.approxFeeRange) : c.approxFeeRange;
      const highlights = isKn ? (c.highlightsKn || c.highlights) : c.highlights;

      card.innerHTML = `
        <span class="college-type-tag">${type}</span>
        <h3 class="college-name">${name}</h3>
        <div class="college-district">📍 ${district} ${c.established ? `• Estd. ${c.established}` : ''}</div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem; line-height: 1.4;">${highlights}</p>
        
        <div style="margin-bottom: 0.75rem;">
          <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-subtle); text-transform: uppercase; margin-bottom: 0.35rem;">
            ${isKn ? 'ಪ್ರಮುಖ ಕೋರ್ಸ್‌ಗಳು:' : 'Key Courses Offered:'}
          </div>
          <div class="college-courses-pills">
            ${c.coursesOffered.map(course => `<span class="pill-course">${course}</span>`).join('')}
          </div>
        </div>

        <div class="college-fee-highlight">
          💰 ${feeRange}
        </div>

        <a href="${c.website}" target="_blank" rel="noopener noreferrer" class="college-website-link">
          🌐 ${isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಭೇಟಿ ನೀಡಿ' : 'Visit Official Portal'} →
        </a>
      `;

      container.appendChild(card);
    });
  }
};
