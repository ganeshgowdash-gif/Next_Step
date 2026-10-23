/**
 * Next Step Karnataka - Parents Section & FAQ Accordion Engine
 */

const FAQsEngine = {
  activeCategory: 'all',
  searchQuery: '',

  init() {
    this.renderFAQs();
    this.bindEvents();
  },

  bindEvents() {
    const faqSearch = document.getElementById('faqSearchInput');
    if (faqSearch) {
      faqSearch.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderFAQs();
      });
    }

    window.addEventListener('languageChanged', () => {
      this.renderFAQs();
    });
  },

  renderFAQs() {
    const container = document.getElementById('faqAccordionContainer');
    if (!container) return;

    const isKn = (currentLang === 'kn');
    const faqs = AppData.faqs || [];

    const filtered = faqs.filter(f => {
      if (this.searchQuery) {
        const full = `${f.question} ${f.questionKn || ''} ${f.answer} ${f.answerKn || ''}`.toLowerCase();
        if (!full.includes(this.searchQuery)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 2.5rem; color: var(--text-subtle);">
          ${isKn ? 'ಯಾವುದೇ ಪ್ರಶ್ನೋತ್ತರಗಳು ಕಂಡುಬಂದಿಲ್ಲ.' : 'No FAQs match your search.'}
        </div>
      `;
      return;
    }

    container.innerHTML = '';

    filtered.forEach((f, idx) => {
      const card = document.createElement('div');
      card.className = `faq-card ${idx === 0 ? 'open' : ''}`; // open first by default

      const q = isKn ? (f.questionKn || f.question) : f.question;
      const a = isKn ? (f.answerKn || f.answer) : f.answer;
      const cat = isKn ? (f.categoryKn || f.category) : f.category;

      card.innerHTML = `
        <button type="button" class="faq-question-btn">
          <div>
            <span style="display: inline-block; font-size: 0.72rem; font-weight: 800; text-transform: uppercase; color: var(--primary-600); margin-bottom: 0.2rem;">
              🏷️ ${cat}
            </span>
            <div>${q}</div>
          </div>
          <span class="faq-chevron">▼</span>
        </button>
        <div class="faq-answer-body">
          ${a}
        </div>
      `;

      card.querySelector('.faq-question-btn').addEventListener('click', () => {
        card.classList.toggle('open');
      });

      container.appendChild(card);
    });
  }
};
