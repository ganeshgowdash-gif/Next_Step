/**
 * Next Step Karnataka - Dates & Timelines Engine
 */

const DatesEngine = {
  init() {
    this.renderDates();
    window.addEventListener('languageChanged', () => {
      this.renderDates();
    });
  },

  renderDates() {
    const container = document.getElementById('timelineListContainer');
    if (!container) return;

    const isKn = (currentLang === 'kn');
    const timeline = AppData.timeline || [];

    container.innerHTML = '';

    timeline.forEach(item => {
      const el = document.createElement('div');
      el.className = 'timeline-item';

      const examTitle = isKn ? (item.examKn || item.exam) : item.exam;
      const targetAudience = isKn ? (item.targetAudienceKn || item.targetAudience) : item.targetAudience;

      el.innerHTML = `
        <div>
          <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.35rem; flex-wrap: wrap;">
            <h3 class="timeline-item-title">${examTitle}</h3>
            <span class="timeline-badge badge-${item.statusBadge || 'medium-priority'}">${item.status}</span>
          </div>
          <div class="timeline-dates-text">📅 ${item.typicalDates}</div>
          <div class="timeline-audience-text">🎯 <strong>${isKn ? 'ಉದ್ದೇಶಿತ ವಿದ್ಯಾರ್ಥಿಗಳು:' : 'For:'}</strong> ${targetAudience}</div>
          <div style="font-size: 0.78rem; color: var(--text-subtle); margin-top: 0.4rem;">
            🏛️ ${item.conductedBy} • 📞 ${item.officialContact}
          </div>
        </div>
        <div>
          <a href="${item.portalUrl}" target="_blank" rel="noopener noreferrer" class="btn-control" style="font-size: 0.85rem; padding: 0.5rem 0.85rem;">
            ${isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್' : 'Official Portal'} ↗
          </a>
        </div>
      `;

      container.appendChild(el);
    });
  }
};
