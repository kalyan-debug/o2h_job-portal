/**
 * Registry — Job Opportunities Portal
 * Vanilla JS (ES6+), no dependencies.
 *
 * Structure:
 *  1. Mock data + simulated API
 *  2. State
 *  3. DOM refs
 *  4. Render functions
 *  5. Filtering & pagination logic
 *  6. Event wiring
 *  7. Theme (dark mode) + persistence
 *  8. Mobile menu
 *  9. Init
 */

(() => {
  'use strict';

  /* ============================================
     1. MOCK DATA + SIMULATED API
     In production this would hit a real jobs API.
     We simulate network latency + occasional failure
     so loading/error states are demonstrable.
     ============================================ */
  const JOBS_DATA = [
    { id: 'RG-1001', title: 'Frontend Developer', company: 'Nimbus Labs', location: 'Bengaluru', type: 'Full-time', salary: '₹8L – ₹14L', posted: '2 days ago', tags: ['React', 'CSS', 'A11y'], desc: 'Build and maintain customer-facing dashboards used by 40k+ daily active users.' },
    { id: 'RG-1002', title: 'UI Engineer', company: 'Northwind Systems', location: 'Remote', type: 'Full-time', salary: '₹10L – ₹16L', posted: '5 hours ago', tags: ['JavaScript', 'Design Systems'], desc: 'Own the component library and design tokens shared across four product teams.' },
    { id: 'RG-1003', title: 'React Developer', company: 'Nimbus Labs', location: 'Hyderabad', type: 'Full-time', salary: '₹9L – ₹15L', posted: '1 day ago', tags: ['React', 'TypeScript'], desc: 'Ship new features for our analytics product alongside a small, senior team.' },
    { id: 'RG-1004', title: 'Junior Frontend Developer', company: 'Cobalt Studio', location: 'Pune', type: 'Full-time', salary: '₹5L – ₹8L', posted: '3 days ago', tags: ['HTML', 'CSS', 'JavaScript'], desc: 'Great first role: pair with senior engineers, ship real features in week one.' },
    { id: 'RG-1005', title: 'Web Developer', company: 'Harbor & Co', location: 'Remote', type: 'Contract', salary: '₹6L – ₹10L', posted: '6 days ago', tags: ['HTML', 'CSS', 'WordPress'], desc: 'Build marketing pages and landing experiences for a growing client roster.' },
    { id: 'RG-1006', title: 'Frontend Engineer (Accessibility)', company: 'Northwind Systems', location: 'Bengaluru', type: 'Full-time', salary: '₹12L – ₹18L', posted: '1 week ago', tags: ['A11y', 'ARIA', 'Testing'], desc: 'Lead accessibility audits and remediation across our consumer-facing apps.' },
    { id: 'RG-1007', title: 'JavaScript Developer', company: 'Cobalt Studio', location: 'Chennai', type: 'Full-time', salary: '₹7L – ₹12L', posted: '4 days ago', tags: ['JavaScript', 'Node.js'], desc: 'Work across the stack with a focus on fast, accessible front-end delivery.' },
    { id: 'RG-1008', title: 'UI/UX Developer', company: 'Harbor & Co', location: 'Mumbai', type: 'Full-time', salary: '₹8L – ₹13L', posted: '2 days ago', tags: ['Figma', 'CSS', 'Prototyping'], desc: 'Bridge design and code — turn Figma files into pixel-accurate, responsive pages.' },
    { id: 'RG-1009', title: 'Senior Frontend Developer', company: 'Vertex Analytics', location: 'Remote', type: 'Full-time', salary: '₹18L – ₹28L', posted: '12 hours ago', tags: ['React', 'Performance', 'Mentoring'], desc: 'Lead front-end architecture decisions and mentor two junior engineers.' },
    { id: 'RG-1010', title: 'Frontend Developer', company: 'Vertex Analytics', location: 'Hyderabad', type: 'Full-time', salary: '₹10L – ₹16L', posted: '3 days ago', tags: ['Vue', 'CSS Grid'], desc: 'Build data-dense dashboards that stay fast even with millions of rows.' },
    { id: 'RG-1011', title: 'Product Engineer, Frontend', company: 'Lighthouse AI', location: 'Bengaluru', type: 'Full-time', salary: '₹14L – ₹22L', posted: '1 day ago', tags: ['React', 'TypeScript', 'GraphQL'], desc: 'Shape product direction as much as code — small team, high ownership.' },
    { id: 'RG-1012', title: 'Frontend Developer Intern', company: 'Cobalt Studio', location: 'Pune', type: 'Internship', salary: '₹25k/mo', posted: '5 days ago', tags: ['HTML', 'CSS', 'Git'], desc: 'Six-month paid internship with a clear path to a full-time offer.' },
    { id: 'RG-1013', title: 'Web Application Developer', company: 'Harbor & Co', location: 'Remote', type: 'Full-time', salary: '₹9L – ₹14L', posted: '4 days ago', tags: ['JavaScript', 'REST APIs'], desc: 'Maintain and extend client web apps used by thousands of end customers.' },
    { id: 'RG-1014', title: 'Frontend Developer (Design Systems)', company: 'Lighthouse AI', location: 'Chennai', type: 'Full-time', salary: '₹13L – ₹19L', posted: '2 days ago', tags: ['Storybook', 'CSS', 'Tokens'], desc: 'Build and document the component system every product team relies on.' },
    { id: 'RG-1015', title: 'Frontend Developer', company: 'Northwind Systems', location: 'Mumbai', type: 'Full-time', salary: '₹9L – ₹15L', posted: '6 days ago', tags: ['Angular', 'RxJS'], desc: 'Modernize a legacy dashboard into a fast, component-driven interface.' },
    { id: 'RG-1016', title: 'Associate Frontend Developer', company: 'Vertex Analytics', location: 'Pune', type: 'Full-time', salary: '₹6L – ₹9L', posted: '1 week ago', tags: ['JavaScript', 'CSS'], desc: 'Entry-level role with structured mentorship and quarterly skill reviews.' },
    { id: 'RG-1017', title: 'Frontend Developer', company: 'Lighthouse AI', location: 'Remote', type: 'Contract', salary: '₹70k – ₹1.1L/mo', posted: '3 days ago', tags: ['React', 'Next.js'], desc: '6-month contract building a new marketing site with a CMS backend.' },
    { id: 'RG-1018', title: 'Creative Frontend Developer', company: 'Harbor & Co', location: 'Bengaluru', type: 'Full-time', salary: '₹11L – ₹17L', posted: '5 hours ago', tags: ['GSAP', 'WebGL', 'CSS'], desc: 'Build award-worthy interactive experiences for high-profile brand campaigns.' },
    { id: 'RG-1019', title: 'Frontend Developer', company: 'Nimbus Labs', location: 'Chennai', type: 'Full-time', salary: '₹8L – ₹13L', posted: '2 days ago', tags: ['React', 'Redux'], desc: 'Join the core platform team rebuilding our onboarding flow from scratch.' },
    { id: 'RG-1020', title: 'Platform UI Developer', company: 'Vertex Analytics', location: 'Mumbai', type: 'Full-time', salary: '₹15L – ₹21L', posted: '1 day ago', tags: ['React', 'Microfrontends'], desc: 'Work on the shell application that hosts a dozen internal product teams.' },
    { id: 'RG-1021', title: 'Frontend Developer', company: 'Cobalt Studio', location: 'Remote', type: 'Part-time', salary: '₹40k – ₹60k/mo', posted: '4 days ago', tags: ['HTML', 'CSS', 'Shopify'], desc: 'Flexible part-time role building e-commerce storefronts for small brands.' },
    { id: 'RG-1022', title: 'Frontend Software Engineer', company: 'Lighthouse AI', location: 'Hyderabad', type: 'Full-time', salary: '₹16L – ₹24L', posted: '6 hours ago', tags: ['React', 'Testing', 'CI/CD'], desc: 'Own quality from PR to production with strong testing and CI practices.' },
    { id: 'RG-1023', title: 'Junior Web Developer', company: 'Northwind Systems', location: 'Pune', type: 'Full-time', salary: '₹4.5L – ₹7L', posted: '1 week ago', tags: ['HTML', 'CSS', 'jQuery'], desc: 'Maintain marketing sites and learn modern frontend practices on the job.' },
    { id: 'RG-1024', title: 'Frontend Developer', company: 'Nimbus Labs', location: 'Bengaluru', type: 'Full-time', salary: '₹9L – ₹14L', posted: '3 days ago', tags: ['React', 'Accessibility'], desc: 'Help bring our app up to WCAG 2.1 AA across every screen.' },
  ];

  /** Simulates a network request with latency and a configurable failure chance. */
  function fetchJobs({ forceFail = false } = {}) {
    return new Promise((resolve, reject) => {
      const latency = 600 + Math.random() * 500;
      setTimeout(() => {
        if (forceFail) {
          reject(new Error('Network request failed'));
        } else {
          resolve(JOBS_DATA);
        }
      }, latency);
    });
  }

  /* ============================================
     2. STATE
     ============================================ */
  const state = {
    allJobs: [],
    filtered: [],
    search: '',
    location: '',
    company: '',
    page: 1,
    perPage: 6,
    hasError: false,
  };

  /* ============================================
     3. DOM REFS
     ============================================ */
  const els = {
    skeletonGrid: document.getElementById('skeletonGrid'),
    jobGrid: document.getElementById('jobGrid'),
    errorState: document.getElementById('errorState'),
    emptyState: document.getElementById('emptyState'),
    pagination: document.getElementById('pagination'),
    resultsCount: document.getElementById('resultsCount'),
    searchInput: document.getElementById('searchInput'),
    locationFilter: document.getElementById('locationFilter'),
    companyFilter: document.getElementById('companyFilter'),
    clearFilters: document.getElementById('clearFilters'),
    emptyClearBtn: document.getElementById('emptyClearBtn'),
    retryBtn: document.getElementById('retryBtn'),
    themeToggle: document.getElementById('themeToggle'),
    hamburgerBtn: document.getElementById('hamburgerBtn'),
    mobileMenu: document.getElementById('mobileMenu'),
  };

  /* ============================================
     4. RENDER FUNCTIONS
     ============================================ */

  function renderSkeletons(count = 6) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const card = document.createElement('div');
      card.className = 'skeleton-card';
      card.innerHTML = `
        <div class="skeleton-line skeleton-line--avatar"></div>
        <div class="skeleton-line skeleton-line--title"></div>
        <div class="skeleton-line skeleton-line--sub"></div>
        <div class="skeleton-line skeleton-line--text"></div>
        <div class="skeleton-line skeleton-line--text-short"></div>
      `;
      frag.appendChild(card);
    }
    els.skeletonGrid.innerHTML = '';
    els.skeletonGrid.appendChild(frag);
  }

  /** Builds a single job card element. Returns a DOM node (not a string) to avoid re-parsing HTML. */
  function buildJobCard(job) {
    const card = document.createElement('article');
    card.className = 'job-card';
    card.setAttribute('aria-label', `${job.title} at ${job.company}`);

    const initials = job.company
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    card.innerHTML = `
      <span class="job-card__id">${job.id}</span>
      <div class="job-card__header">
        <div class="job-card__logo" aria-hidden="true">${initials}</div>
        <div class="job-card__title-group">
          <h3 class="job-card__title">${job.title}</h3>
          <p class="job-card__company">${job.company}</p>
        </div>
      </div>
      <div class="job-card__meta">
        <span>${job.location}</span>
        <span>${job.type}</span>
      </div>
      <p class="job-card__salary">${job.salary}</p>
      <p class="job-card__desc">${job.desc}</p>
      <div class="job-card__footer">
        <span class="job-card__posted">${job.posted}</span>
<button type="button" class="btn btn--primary btn--sm js-apply-btn" data-job-title="${job.title}" data-job-company="${job.company}" aria-label="Apply for ${job.title} at ${job.company}">Apply</button>      </div>
    `;
    return card;
  }

  function renderJobs(jobs) {
    const frag = document.createDocumentFragment();
    jobs.forEach((job) => frag.appendChild(buildJobCard(job)));
    els.jobGrid.innerHTML = '';
    els.jobGrid.appendChild(frag);
  }

  function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / state.perPage);
    els.pagination.innerHTML = '';

    if (totalPages <= 1) {
      els.pagination.hidden = true;
      return;
    }
    els.pagination.hidden = false;

    const frag = document.createDocumentFragment();

    const prev = document.createElement('button');
    prev.textContent = '‹';
    prev.setAttribute('aria-label', 'Previous page');
    prev.disabled = state.page === 1;
    prev.addEventListener('click', () => goToPage(state.page - 1));
    frag.appendChild(prev);

    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.textContent = String(i);
      btn.setAttribute('aria-label', `Page ${i}`);
      if (i === state.page) btn.setAttribute('aria-current', 'true');
      btn.addEventListener('click', () => goToPage(i));
      frag.appendChild(btn);
    }

    const next = document.createElement('button');
    next.textContent = '›';
    next.setAttribute('aria-label', 'Next page');
    next.disabled = state.page === totalPages;
    next.addEventListener('click', () => goToPage(state.page + 1));
    frag.appendChild(next);

    els.pagination.appendChild(frag);
  }

  function goToPage(page) {
    state.page = page;
    renderCurrentPage();
    els.jobGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showState({ loading = false, error = false, empty = false, success = false }) {
    els.skeletonGrid.hidden = !loading;
    els.errorState.hidden = !error;
    els.emptyState.hidden = !empty;
    els.jobGrid.hidden = !success;
    if (!success) els.pagination.hidden = true;
  }

  /* ============================================
     5. FILTERING & PAGINATION LOGIC
     ============================================ */

  /** Strips characters that have no place in a job-title search and caps length. */
  function sanitizeSearchInput(raw) {
    return raw.replace(/[^\w\s+./-]/g, '').slice(0, 60);
  }

  function applyFilters() {
    const searchTerm = sanitizeSearchInput(state.search).trim().toLowerCase();

    state.filtered = state.allJobs.filter((job) => {
      const matchesSearch =
        !searchTerm ||
        job.title.toLowerCase().includes(searchTerm) ||
        job.tags.some((t) => t.toLowerCase().includes(searchTerm));
      const matchesLocation = !state.location || job.location === state.location;
      const matchesCompany = !state.company || job.company === state.company;
      return matchesSearch && matchesLocation && matchesCompany;
    });

    state.page = 1;
    renderCurrentPage();
  }

  function renderCurrentPage() {
    const total = state.filtered.length;
    els.resultsCount.textContent = total === 0
      ? ''
      : `Showing ${Math.min((state.page - 1) * state.perPage + 1, total)}–${Math.min(state.page * state.perPage, total)} of ${total} role${total === 1 ? '' : 's'}`;

    if (total === 0) {
      showState({ empty: true });
      return;
    }

    const start = (state.page - 1) * state.perPage;
    const pageItems = state.filtered.slice(start, start + state.perPage);

    showState({ success: true });
    renderJobs(pageItems);
    renderPagination(total);
  }

  function populateFilterOptions() {
    const locations = [...new Set(state.allJobs.map((j) => j.location))].sort();
    const companies = [...new Set(state.allJobs.map((j) => j.company))].sort();

    const fillSelect = (selectEl, values, label) => {
      const frag = document.createDocumentFragment();
      values.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        frag.appendChild(opt);
      });
      selectEl.appendChild(frag);
    };

    fillSelect(els.locationFilter, locations);
    fillSelect(els.companyFilter, companies);
  }

  /* Debounce helper — avoids re-filtering on every keystroke */
  function debounce(fn, delay = 250) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  /* ============================================
     6. EVENT WIRING
     ============================================ */

  function wireEvents() {
    els.searchInput.addEventListener(
      'input',
      debounce((e) => {
        state.search = e.target.value;
        applyFilters();
      }, 250)
    );

    els.locationFilter.addEventListener('change', (e) => {
      state.location = e.target.value;
      applyFilters();
    });

    els.companyFilter.addEventListener('change', (e) => {
      state.company = e.target.value;
      applyFilters();
    });

    const clearAll = () => {
      state.search = '';
      state.location = '';
      state.company = '';
      els.searchInput.value = '';
      els.locationFilter.value = '';
      els.companyFilter.value = '';
      applyFilters();
    };

    els.clearFilters.addEventListener('click', clearAll);
    els.emptyClearBtn.addEventListener('click', clearAll);

    els.retryBtn.addEventListener('click', () => {
      loadJobs();
      els.jobGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.js-apply-btn');
  if (!btn) return;
  showToast(`Application started for ${btn.dataset.jobTitle} at ${btn.dataset.jobCompany}.`);
});
    });
  }

  /* ============================================
     7. THEME (DARK MODE) + PERSISTENCE
     ============================================ */

  function initTheme() {
    const stored = localStorage.getItem('registry-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);

    els.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('registry-theme', next);
    });
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      els.themeToggle.setAttribute('aria-pressed', 'true');
      els.themeToggle.setAttribute('aria-label', 'Switch to light theme');
      els.themeToggle.querySelector('.theme-toggle__icon').textContent = '☀';
    } else {
      document.documentElement.removeAttribute('data-theme');
      els.themeToggle.setAttribute('aria-pressed', 'false');
      els.themeToggle.setAttribute('aria-label', 'Switch to dark theme');
      els.themeToggle.querySelector('.theme-toggle__icon').textContent = '☾';
    }
  }

  /* ============================================
     8. MOBILE MENU
     ============================================ */

  function initMobileMenu() {
    els.hamburgerBtn.addEventListener('click', () => {
      const isOpen = els.hamburgerBtn.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;
      els.hamburgerBtn.setAttribute('aria-expanded', String(next));
      els.mobileMenu.hidden = !next;
      els.mobileMenu.setAttribute('data-open', String(next));
      els.hamburgerBtn.setAttribute('aria-label', next ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Close mobile menu when a link is clicked
    els.mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        els.hamburgerBtn.setAttribute('aria-expanded', 'false');
        els.mobileMenu.hidden = true;
        els.mobileMenu.setAttribute('data-open', 'false');
      });
    });
  }

  /* ============================================
     9. INIT
     ============================================ */

  async function loadJobs() {
    showState({ loading: true });
    renderSkeletons(state.perPage);

    try {
      const jobs = await fetchJobs({ forceFail: false });
      state.allJobs = jobs;
      state.filtered = jobs;
      populateFilterOptions();
      renderCurrentPage();
    } catch (err) {
      showState({ error: true });
    }
  }
  let toastContainer = null;

function ensureToastContainer() {
  if (toastContainer) return toastContainer;
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  toastContainer.setAttribute('role', 'status');
  toastContainer.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastContainer);
  return toastContainer;
}

function showToast(message, duration = 3000) {
  const container = ensureToastContainer();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--visible'));
  const remove = () => {
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  };
  setTimeout(remove, duration);
}

  function init() {
    initTheme();
    initMobileMenu();
    wireEvents();
    loadJobs();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
