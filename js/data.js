/**
 * Next Step Karnataka - Data Loader
 * Loads courses, colleges, scholarships, timeline, quiz questions, and FAQs
 */

const AppData = {
  courses: [],
  colleges: [],
  scholarships: [],
  timeline: [],
  quiz: [],
  faqs: [],
  platforms: [],

  async init() {
    try {
      const [coursesRes, collegesRes, scholarshipsRes, timelineRes, quizRes, faqsRes, platformsRes] = await Promise.all([
        fetch('./data/courses.json').catch(() => null),
        fetch('./data/colleges.json').catch(() => null),
        fetch('./data/scholarships.json').catch(() => null),
        fetch('./data/timeline.json').catch(() => null),
        fetch('./data/quiz.json').catch(() => null),
        fetch('./data/faqs.json').catch(() => null),
        fetch('./data/platforms.json').catch(() => null)
      ]);

      if (coursesRes && coursesRes.ok) this.courses = await coursesRes.json();
      if (collegesRes && collegesRes.ok) this.colleges = await collegesRes.json();
      if (scholarshipsRes && scholarshipsRes.ok) this.scholarships = await scholarshipsRes.json();
      if (timelineRes && timelineRes.ok) this.timeline = await timelineRes.json();
      if (quizRes && quizRes.ok) this.quiz = await quizRes.json();
      if (faqsRes && faqsRes.ok) this.faqs = await faqsRes.json();
      if (platformsRes && platformsRes.ok) this.platforms = await platformsRes.json();

    } catch (e) {
      console.warn("Fetch from JSON files had an issue (possibly running on file:// protocol).", e);
    }

    // Safety check: if running via file:// without web server and courses is empty, load fallback
    if (!this.courses || this.courses.length === 0) {
      if (window.FALLBACK_DATA) {
        this.courses = window.FALLBACK_DATA.courses || [];
        this.colleges = window.FALLBACK_DATA.colleges || [];
        this.scholarships = window.FALLBACK_DATA.scholarships || [];
        this.timeline = window.FALLBACK_DATA.timeline || [];
        this.quiz = window.FALLBACK_DATA.quiz || [];
        this.faqs = window.FALLBACK_DATA.faqs || [];
        this.platforms = window.FALLBACK_DATA.platforms || [];
      }
    }

    return this;
  }
};
