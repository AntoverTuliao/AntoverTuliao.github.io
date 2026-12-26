/* ==========================================================================
   ARCH Lab — Modular Path A Static Web Application
   Reads structured JSON files from /data/ for effortless 2-minute updates.
   ========================================================================== */

const state = {
  site: null,
  research: null,
  people: null,
  publications: null,
  teaching: null,
  labManual: null,
  route: 'home',
  spotlightIndex: 0,
  spotlightPaused: false,
  spotlightTimer: null,
  activeFrameworkPillar: 0,
  pubFilters: {
    query: '',
    category: 'All',
    pillar: 'All',
    year: 'All',
    studentOnly: false
  }
};

const VALID_ROUTES = ['home', 'about', 'research', 'people', 'publications', 'teaching', 'join', 'manual', 'connect'];

const ROUTE_TITLES = {
  home: 'ARCH Lab | Antover P. Tuliao, Ph.D., L.P. — Texas Tech University',
  about: 'About Dr. Antover P. Tuliao | ARCH Lab',
  research: 'Research, Grants & Measures | ARCH Lab',
  people: 'People & Partnerships | ARCH Lab',
  publications: 'Publications | ARCH Lab',
  teaching: 'Teaching, Workshops & Consulting | ARCH Lab',
  join: 'Join the Lab (Fall 2028) | ARCH Lab',
  manual: 'Lab Manual & Culture | ARCH Lab',
  connect: 'Connect | ARCH Lab'
};

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initials(name) {
  const words = name
    .replace(/\([^)]*\)/g, '')
    .split(',')[0]
    .trim()
    .split(/\s+/)
    .filter(w => w && !/^[A-Za-z]\.$/.test(w));
  if (words.length === 0) return '';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

async function loadData() {
  const [site, research, people, publications, teaching, labManual] = await Promise.all([
    fetch('data/site.json').then(r => r.json()),
    fetch('data/research.json').then(r => r.json()),
    fetch('data/people.json').then(r => r.json()),
    fetch('data/publications.json').then(r => r.json()),
    fetch('data/teaching.json').then(r => r.json()),
    fetch('data/lab-manual.json').then(r => r.json())
  ]);
  state.site = site;
  state.research = research;
  state.people = people;
  state.publications = publications;
  state.teaching = teaching;
  state.labManual = labManual;
}

function getRouteFromHash() {
  const raw = (window.location.hash || '#home').replace(/^#/, '').split('?')[0].toLowerCase();
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

function updateNavActive(route) {
  document.querySelectorAll('.nav-link, .dropdown-link').forEach(el => {
    el.classList.toggle('active', el.dataset.route === route);
  });
  const labTrigger = document.getElementById('nav-lab-trigger');
  if (labTrigger) {
    labTrigger.classList.toggle('active', ['join', 'manual', 'connect'].includes(route));
  }
}

/* ==========================================================================
   Reusable Conceptual Research Framework Component
   ========================================================================== */
function renderFrameworkModule(sectionPrefix = 'home') {
  const pillars = state.research.pillars;
  const active = pillars[state.activeFrameworkPillar] || pillars[0];

  const topNodes = [
    { idx: 0, x: 10, phase: '01 · BEFORE USE', label1: 'Etiology & Risk', label2: 'for Substance Use' },
    { idx: 1, x: 189, phase: '02 · AFTER USE', label1: 'Behavioral Risks &', label2: 'Harm Reduction' },
    { idx: 2, x: 368, phase: '03 · CARE & RECOVERY', label1: 'Help-Seeking, Stigma', label2: '& Care Systems' }
  ];
  const isP4Active = state.activeFrameworkPillar === 3;

  return `
    <div class="framework-box">
      <div class="framework-layout">
        <div>
          <p class="mono-label teal">Interactive Research Framework</p>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin:0 0 1.25rem;">
            Follow the ARCH Lab continuum—from upstream risk factors before substance use, to downstream harms and harm reduction, to treatment and recovery—framed by culture and equity. Select any pillar to inspect its guiding questions.
          </p>
          <svg class="framework-svg" viewBox="0 0 540 358" role="img" aria-label="ARCH Lab Conceptual Framework showing the continuum from Etiology and Risk Factors to Behavioral Risks and Harm Reduction to Care and Recovery, framed by Culture and Health Disparities and anchored by Quantitative and Psychometric Science">
            <defs>
              <marker id="${sectionPrefix}-fw-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#3B6E8C"/>
              </marker>
            </defs>

            <!-- Continuum Header -->
            <text x="270" y="16" text-anchor="middle" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="600" letter-spacing="1.1">CONTINUUM OF SUBSTANCE USE &amp; BEHAVIORAL HEALTH</text>

            <!-- Subtle Arch Backdrop -->
            <path d="M 54 148 C 120 42, 420 42, 486 148"
                  fill="none" stroke="#DCE4EC" stroke-width="18" stroke-linecap="round" opacity="0.55"/>

            <!-- Temporal Arrows between Pillars 01 -> 02 -> 03 -->
            <line x1="173" y1="73" x2="186" y2="73" stroke="#3B6E8C" stroke-width="1.8" marker-end="url(#${sectionPrefix}-fw-arrow)"/>
            <line x1="352" y1="73" x2="365" y2="73" stroke="#3B6E8C" stroke-width="1.8" marker-end="url(#${sectionPrefix}-fw-arrow)"/>

            <!-- Vertical Contextual Connectors (Pillar 04 framing Pillars 01-03) -->
            <line x1="91" y1="116" x2="91" y2="146" stroke="#3B6E8C" stroke-width="1.4" stroke-dasharray="4 3"/>
            <line x1="270" y1="116" x2="270" y2="146" stroke="#3B6E8C" stroke-width="1.4" stroke-dasharray="4 3"/>
            <line x1="449" y1="116" x2="449" y2="146" stroke="#3B6E8C" stroke-width="1.4" stroke-dasharray="4 3"/>

            <!-- Pillars 01, 02, 03 Interactive Continuum Nodes -->
            ${topNodes.map(n => {
              const isAct = n.idx === state.activeFrameworkPillar;
              return `
                <g class="fw-node" data-fw-index="${n.idx}" id="${sectionPrefix}-fw-node-${n.idx}" tabindex="0" role="button" aria-pressed="${isAct}">
                  <rect x="${n.x}" y="30" width="162" height="86" rx="10"
                        fill="${isAct ? '#2A8C78' : '#FFFFFF'}"
                        stroke="${isAct ? '#162A45' : '#3B6E8C'}"
                        stroke-width="${isAct ? '2' : '1.4'}"/>
                  <text x="${n.x + 81}" y="51" text-anchor="middle"
                        fill="${isAct ? '#D4F0E9' : '#2A8C78'}"
                        font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" letter-spacing="0.6">${n.phase}</text>
                  <text x="${n.x + 81}" y="75" text-anchor="middle"
                        fill="${isAct ? '#FFFFFF' : '#162A45'}"
                        font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">${n.label1}</text>
                  <text x="${n.x + 81}" y="93" text-anchor="middle"
                        fill="${isAct ? '#E6F4F1' : '#3E5268'}"
                        font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="500">${n.label2}</text>
                </g>
              `;
            }).join('')}

            <!-- Pillar 04 Full-Width Contextual & Equity Frame -->
            <g class="fw-node" data-fw-index="3" id="${sectionPrefix}-fw-node-3" tabindex="0" role="button" aria-pressed="${isP4Active}">
              <rect x="18" y="148" width="504" height="68" rx="11"
                    fill="${isP4Active ? '#2A8C78' : '#FFFFFF'}"
                    stroke="${isP4Active ? '#162A45' : '#3B6E8C'}"
                    stroke-width="${isP4Active ? '2' : '1.5'}"/>
              <text x="270" y="168" text-anchor="middle"
                    fill="${isP4Active ? '#D4F0E9' : '#2A8C78'}"
                    font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" letter-spacing="0.9">04 · CULTURAL &amp; EQUITY CONTEXT</text>
              <text x="270" y="187" text-anchor="middle"
                    fill="${isP4Active ? '#FFFFFF' : '#162A45'}"
                    font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">Culture, Minority Stress &amp; Health Disparities</text>
              <text x="270" y="204" text-anchor="middle"
                    fill="${isP4Active ? '#E6F4F1' : '#4A6075'}"
                    font-family="Plus Jakarta Sans, sans-serif" font-size="9.6" font-weight="500">U.S. &amp; Philippines · Filipinx/a/o Health · LGBTQ+ Minority Stress · Underserved Care</text>
            </g>

            <!-- Connectors into Methodological Core -->
            <line x1="160" y1="216" x2="160" y2="238" stroke="#162A45" stroke-width="1.3" opacity="0.45"/>
            <line x1="270" y1="216" x2="270" y2="238" stroke="#162A45" stroke-width="1.3" opacity="0.45"/>
            <line x1="380" y1="216" x2="380" y2="238" stroke="#162A45" stroke-width="1.3" opacity="0.45"/>

            <!-- Cross-Cutting Methodological Core -->
            <rect x="44" y="238" width="452" height="66" rx="11" fill="#162A45"/>
            <text x="270" y="258" text-anchor="middle" fill="#8FC4B9" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="600" letter-spacing="1.1">CROSS-CUTTING METHODOLOGICAL CORE</text>
            <text x="270" y="277" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">Quantitative Methods &amp; Psychometric Science</text>
            <text x="270" y="294" text-anchor="middle" fill="#CBD8E6" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="500">Scale Development · Measurement Invariance · Multilevel &amp; Latent Modeling</text>

            <!-- Bottom Outcome Bar -->
            <rect x="75" y="318" width="390" height="32" rx="8" fill="#E6F4F1" stroke="#2A8C78" stroke-width="1.2"/>
            <text x="270" y="338" text-anchor="middle" fill="#162A45" font-family="Plus Jakarta Sans, sans-serif" font-size="10.8" font-weight="700">Equitable Care · Harm Reduction · Population Health</text>
          </svg>
        </div>

        <div class="fw-detail-panel" id="${sectionPrefix}-fw-detail">
          <p class="mono-label teal">Pillar ${esc(active.number)} of 04${active.phase ? ` · ${esc(active.phase)}` : ''}</p>
          <h3>${esc(active.title)}</h3>
          <p style="color:var(--ink-secondary);font-size:0.94rem;margin:0 0 0.75rem;">${esc(active.summary)}</p>
          <p class="mono-label" style="margin:0.85rem 0 0.35rem;">Guiding Questions</p>
          <ul class="fw-questions">
            ${active.questions.map(q => `<li>${esc(q)}</li>`).join('')}
          </ul>
          <div style="margin-top:1.15rem;">
            <a href="#publications" class="text-link" data-filter-pillar="${esc(active.title)}">
              View related publications <span class="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Reusable Measures & Syntax Repository Component (Used in Research & Teaching)
   ========================================================================== */
function renderMeasuresAndSyntax(sectionNumber = '03') {
  const ms = state.research.measuresAndSyntax;
  return `
    <div class="section-header-stack">
      <p class="mono-label teal">${sectionNumber} / OPEN SCIENCE, MEASURES &amp; SYNTAX</p>
      <h2>Validated Measures &amp; Analytical Syntax</h2>
      <p class="lead" style="margin-top:0.75rem;">${esc(ms.intro)}</p>
    </div>
    <div class="resource-grid">
      ${ms.items.map(item => `
        <article class="resource-card">
          <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
            <span class="tag tag-teal">${esc(item.type)}</span>
            <span class="tag">${esc(item.languages)}</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p style="font-size:0.92rem;color:var(--ink-secondary);margin:0;">${esc(item.summary)}</p>
          <p style="font-size:0.82rem;color:var(--ink-muted);font-style:italic;margin:0.25rem 0 0;">${esc(item.citation)}</p>
          <div class="resource-actions">
            ${item.doi ? `<a href="${esc(item.doi)}" target="_blank" rel="noopener noreferrer" class="text-link">Validation Paper <span class="arrow">→</span></a>` : `<span style="font-size:0.82rem;color:var(--ink-muted);">Lab Open Resource</span>`}
            ${item.fileUrl
              ? `<a href="${esc(item.fileUrl)}" download class="btn btn-secondary btn-sm">Download File</a>`
              : `<a href="#connect" class="btn btn-secondary btn-sm" data-inquiry-type="consulting">Request File</a>`
            }
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

/* ==========================================================================
   VIEW 1: HOME
   ========================================================================== */
function renderHome() {
  const { lab, pi, admissions, spotlights, highlights } = state.site;
  const spot = spotlights[state.spotlightIndex] || spotlights[0];
  const pubMetrics = state.publications.metrics;

  return `
    <div class="view-enter">
      <!-- Hero -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <p class="hero-kicker">${esc(lab.fullName)}</p>
            <h1 class="hero-title">${esc(lab.tagline)}</h1>
            <p class="hero-sub">${esc(lab.heroLead)}</p>
            <div class="hero-actions">
              <a href="#research" class="btn btn-primary" id="hero-cta-research">Explore Research</a>
              <a href="${esc(pi.cvFile)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" id="hero-cta-cv">${esc(pi.cvLabel)}</a>
              <a href="#publications" class="btn btn-ghost" id="hero-cta-pubs">Publications (${pubMetrics.peerReviewedCount}) →</a>
            </div>
            <div class="hero-admissions-strip">
              <div>
                <strong>${esc(admissions.statusLabel)}</strong> — Fall 2027 cycle is complete.
              </div>
              <a href="#join" class="text-link">Applicant Guide <span class="arrow">→</span></a>
            </div>
          </div>

          <aside class="pi-hero-card" aria-label="Principal Investigator Profile">
            <div class="pi-hero-photo-wrap">
              <img src="${esc(pi.headshot)}" alt="Portrait of ${esc(pi.name)}, ${esc(pi.credentials)}" class="pi-hero-photo">
            </div>
            <div class="pi-hero-body">
              <h2 class="pi-hero-name">${esc(pi.name)}, ${esc(pi.credentials)}</h2>
              <p class="pi-hero-role">${esc(pi.title)}</p>
              <p class="pi-hero-inst">${esc(lab.department)}<br>${esc(lab.institution)}</p>
              <div class="pi-hero-links">
                <a href="${esc(pi.googleScholar)}" target="_blank" rel="noopener noreferrer" class="chip-link">Google Scholar</a>
                <a href="${esc(pi.orcid)}" target="_blank" rel="noopener noreferrer" class="chip-link">ORCID</a>
                <a href="#about" class="chip-link">Full Bio</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <!-- Dynamic Spotlight Carousel (Joyner Lab + Joshua Awua inspired) -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="mono-label">01 / FEATURED FOCUS</p>
              <h2>Research, Mentorship &amp; Impact</h2>
            </div>
            <a href="#research" class="text-link">See full research agenda <span class="arrow">→</span></a>
          </div>

          <div class="spotlight-frame" id="spotlight-frame">
            <div class="spotlight-grid">
              <div class="spotlight-visual">
                <img src="${esc(spot.image)}" alt="${esc(spot.title)}" id="spotlight-image">
              </div>
              <div class="spotlight-content">
                <div>
                  <p class="mono-label teal" id="spotlight-eyebrow">${esc(spot.eyebrow)}</p>
                  <h3 class="spotlight-title" id="spotlight-title" style="font-family:var(--font-display);">${esc(spot.title)}</h3>
                  <p class="spotlight-desc" id="spotlight-desc">${esc(spot.description)}</p>
                  <a href="${esc(spot.ctaRoute)}" class="btn btn-teal" id="spotlight-cta">${esc(spot.ctaLabel)}</a>
                </div>
                <div class="spotlight-controls">
                  <span class="spotlight-counter" id="spotlight-counter">0${state.spotlightIndex + 1} / 0${spotlights.length}</span>
                  <div class="spotlight-btn-group">
                    <button type="button" class="icon-btn" id="spotlight-prev" aria-label="Previous slide">←</button>
                    <button type="button" class="icon-btn" id="spotlight-pause" aria-label="${state.spotlightPaused ? 'Play slideshow' : 'Pause slideshow'}">${state.spotlightPaused ? '▶' : '❚❚'}</button>
                    <button type="button" class="icon-btn" id="spotlight-next" aria-label="Next slide">→</button>
                  </div>
                </div>
              </div>
            </div>
            <div class="spotlight-tabs" role="tablist" aria-label="Spotlight slides">
              ${spotlights.map((s, idx) => `
                <button type="button" class="spotlight-tab ${idx === state.spotlightIndex ? 'active' : ''}" data-slide-index="${idx}" role="tab" aria-selected="${idx === state.spotlightIndex}">
                  <span class="spotlight-tab-num">0${idx + 1}</span>
                  <span class="spotlight-tab-label">${esc(s.title)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 4 Research Pillars -->
      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="mono-label teal">02 / RESEARCH PILLARS</p>
              <h2>Four Converging Lines of Inquiry</h2>
            </div>
            <a href="#research" class="text-link">Grants &amp; Measures <span class="arrow">→</span></a>
          </div>

          <div class="pillars-grid">
            ${state.research.pillars.map(p => `
              <article class="pillar-card">
                <div class="pillar-img-wrap">
                  <img src="${esc(p.image)}" alt="${esc(p.title)}">
                </div>
                <div class="pillar-body">
                  <span class="pillar-num">PILLAR ${esc(p.number)}${p.phase ? ` · ${esc(p.phase.toUpperCase())}` : ''}</span>
                  <h3>${esc(p.title)}</h3>
                  <p>${esc(p.summary)}</p>
                  <div class="tag-row">
                    ${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Conceptual Research Framework -->
      <section class="section">
        <div class="container">
          <div class="section-header-stack">
            <p class="mono-label">03 / CONCEPTUAL ARCHITECTURE</p>
            <h2>How Our Work Connects</h2>
            <p class="lead" style="margin-top:0.75rem;">${esc(state.research.methodsCore.description)}</p>
          </div>
          ${renderFrameworkModule('home')}
        </div>
      </section>

      <!-- Recent Highlights -->
      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="mono-label teal">04 / RECENT HIGHLIGHTS</p>
              <h2>Lab Milestones &amp; News</h2>
            </div>
            <a href="#publications" class="text-link">Browse all ${pubMetrics.peerReviewedCount} articles <span class="arrow">→</span></a>
          </div>
          <div class="highlights-grid">
            ${highlights.map(h => `
              <a href="${esc(h.route)}" class="highlight-card">
                <div class="highlight-meta">
                  <span class="highlight-year">${esc(h.date)}</span>
                  <span class="tag tag-slate">${esc(h.tag)}</span>
                </div>
                <p class="highlight-title">${esc(h.title)}</p>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 2: ABOUT
   ========================================================================== */
function renderAbout() {
  const { lab, pi } = state.site;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">01 / PRINCIPAL INVESTIGATOR</p>
          <h1>${esc(pi.name)}, ${esc(pi.credentials)}</h1>
          <p class="lead">${esc(pi.title)} · ${esc(lab.program)}, ${esc(lab.institution)}.</p>
        </div>
      </section>

      <section class="section">
        <div class="container about-grid">
          <aside class="about-sidebar">
            <div class="pi-hero-card">
              <div class="pi-hero-photo-wrap">
                <img src="${esc(pi.headshot)}" alt="Portrait of ${esc(pi.name)}" class="pi-hero-photo">
              </div>
              <div class="pi-hero-body">
                <p class="pi-hero-role">${esc(pi.formerRole)}</p>
                <p class="pi-hero-inst">
                  Licensed Psychologist (TX)<br>
                  ${esc(lab.address[0])}<br>
                  ${esc(lab.address[1])}<br>
                  ${esc(lab.phone)}
                </p>
                <div style="display:flex;flex-direction:column;gap:0.55rem;">
                  <a href="${esc(pi.cvFile)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${esc(pi.cvLabel)}</a>
                  <a href="${esc(pi.googleScholar)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Google Scholar Profile</a>
                  <a href="${esc(pi.orcid)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">ORCID: ${esc(pi.orcidId)}</a>
                </div>
              </div>
            </div>
          </aside>

          <div class="about-bio">
            <p class="mono-label">Biography</p>
            <h2 style="margin-bottom:1.25rem;">Clinical training meets quantitative behavioral science.</h2>
            ${pi.fullBio.map(para => `<p>${esc(para)}</p>`).join('')}

            <div style="margin-top:3rem;">
              <p class="mono-label teal">Academic &amp; Clinical Trajectory</p>
              <h2 style="margin-bottom:1.5rem;">Appointments &amp; Education</h2>
              <ol class="timeline-list">
                ${pi.timeline.map(t => `
                  <li class="timeline-item">
                    <div class="timeline-period">${esc(t.period)}</div>
                    <div class="timeline-role">${esc(t.role)}</div>
                    <div class="timeline-org">${esc(t.org)}</div>
                  </li>
                `).join('')}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container two-col-grid">
          <div class="card">
            <p class="mono-label teal">Editorial &amp; Statistical Service</p>
            <h2 style="font-size:1.6rem;margin-bottom:1.25rem;">Editorial Leadership</h2>
            <ul class="list-clean">
              ${pi.editorialRoles.map(ed => `
                <li class="list-row">
                  <div style="flex:1 1 240px;">
                    ${ed.url
                      ? `<a href="${esc(ed.url)}" target="_blank" rel="noopener noreferrer" class="editorial-journal-link">${esc(ed.journal)} <span aria-hidden="true">↗</span></a>`
                      : `<strong style="color:var(--navy);">${esc(ed.journal)}</strong>`}
                    <div style="font-size:0.86rem;color:var(--ink-secondary);">${esc(ed.role)}</div>
                  </div>
                  <span class="mono-label" style="margin:0;white-space:nowrap;">${esc(ed.period)}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="card">
            <p class="mono-label">Recognition &amp; Service</p>
            <h2 style="font-size:1.6rem;margin-bottom:1.25rem;">Endowed Chair, Awards &amp; Consulting</h2>
            <ul class="list-clean">
              ${pi.honors.map(h => `
                <li class="list-row">
                  <div>
                    <strong style="color:var(--navy);">${esc(h.title)}</strong>
                    <div style="font-size:0.86rem;color:var(--ink-secondary);">${esc(h.org)}</div>
                  </div>
                  <span class="mono-label" style="margin:0;">${esc(h.year)}</span>
                </li>
              `).join('')}
            </ul>
            <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border);">
              <p style="font-size:0.92rem;color:var(--ink-secondary);margin-bottom:0.85rem;">
                Interested in quantitative workshops, psychometric consultation, or speaking?
              </p>
              <a href="#teaching" class="text-link">View Workshops &amp; Statistical Consulting <span class="arrow">→</span></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 3: RESEARCH
   ========================================================================== */
function renderResearch() {
  const { overview, pillars, methodsCore, grants } = state.research;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">01 / RESEARCH PROGRAM</p>
          <h1>Addiction, Risk, Culture &amp; Health Disparities</h1>
          <p class="lead">${esc(overview)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-stack">
            <p class="mono-label">01 / THE FOUR PILLARS</p>
            <h2>Interactive Research Framework</h2>
          </div>
          ${renderFrameworkModule('research')}

          <div class="pillars-grid" style="margin-top:2.5rem;">
            ${pillars.map(p => `
              <article class="pillar-card">
                <div class="pillar-img-wrap">
                  <img src="${esc(p.image)}" alt="${esc(p.title)}">
                </div>
                <div class="pillar-body">
                  <span class="pillar-num">PILLAR ${esc(p.number)}${p.phase ? ` · ${esc(p.phase.toUpperCase())}` : ''}</span>
                  <h3>${esc(p.title)}</h3>
                  <p>${esc(p.summary)}</p>
                  <ul class="fw-questions" style="margin:0 0 1.15rem;">
                    ${p.questions.map(q => `<li>${esc(q)}</li>`).join('')}
                  </ul>
                  <div class="tag-row">
                    ${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
                  </div>
                </div>
              </article>
            `).join('')}
          </div>

          ${methodsCore ? `
            <div class="card" style="margin-top:2rem;background:var(--navy-900);color:#FFFFFF;border-color:var(--navy-900);">
              <p class="mono-label" style="color:#8FC4B9;margin-bottom:0.45rem;">CROSS-CUTTING METHODOLOGICAL CORE</p>
              <h3 style="color:#FFFFFF;margin-bottom:0.65rem;">${esc(methodsCore.title.replace(/^Cross-Cutting Core:\s*/i, ''))}</h3>
              <p style="color:#DCE6F0;margin:0;max-width:78ch;line-height:1.7;">${esc(methodsCore.description)}</p>
            </div>
          ` : ''}
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-header-stack">
            <p class="mono-label teal">02 / FUNDED PROJECTS &amp; ENGAGED SCHOLARSHIP</p>
            <h2>Grants &amp; Supported Initiatives</h2>
            <p class="lead" style="margin-top:0.6rem;">Selected extramural, collaborative, internal, and community-engaged research projects.</p>
          </div>

          <div class="two-col-grid">
            ${grants.map(g => `
              <article class="grant-card">
                <div class="grant-top">
                  <span class="pub-year-badge">${esc(g.period)}</span>
                  <span class="tag tag-teal">${esc(g.status)}</span>
                </div>
                <div class="grant-title">${esc(g.title)}</div>
                <div class="grant-meta"><strong>Funder:</strong> ${esc(g.funder)}</div>
                <div class="grant-meta"><strong>Role:</strong> ${esc(g.role)} · <strong>Support:</strong> ${esc(g.amount)}</div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="measures-syntax">
        <div class="container">
          ${renderMeasuresAndSyntax('03')}
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 4: PEOPLE & PARTNERSHIPS (Includes Collaborators; NO Ghana)
   ========================================================================== */
function renderPersonLinks(p) {
  const links = [];
  if (p.dissertationPdfUrl) {
    links.push(`<a href="${esc(p.dissertationPdfUrl)}" target="_blank" rel="noopener noreferrer" class="chip-link chip-link-teal">Dissertation PDF ↗</a>`);
  } else if (p.dissertationUrl) {
    links.push(`<a href="${esc(p.dissertationUrl)}" target="_blank" rel="noopener noreferrer" class="chip-link chip-link-teal">TTU Dissertation ↗</a>`);
  }
  if (p.googleScholar) {
    links.push(`<a href="${esc(p.googleScholar)}" target="_blank" rel="noopener noreferrer" class="chip-link">Google Scholar ↗</a>`);
  }
  if (p.workPage) {
    links.push(`<a href="${esc(p.workPage)}" target="_blank" rel="noopener noreferrer" class="chip-link">${esc(p.workLabel || 'Work Page')} ↗</a>`);
  }
  if (p.website) {
    links.push(`<a href="${esc(p.website)}" target="_blank" rel="noopener noreferrer" class="chip-link">Website ↗</a>`);
  }
  if (p.orcid) {
    links.push(`<a href="${esc(p.orcid)}" target="_blank" rel="noopener noreferrer" class="chip-link">ORCID ↗</a>`);
  }
  return links.length ? `<div class="person-links">${links.join('')}</div>` : '';
}

function renderPersonDissertation(p) {
  if (!p.dissertationTitle && !p.dissertationUrl) return '';
  const targetUrl = p.dissertationUrl || p.dissertationPdfUrl;
  return `
    <div class="person-dissertation">
      <p class="person-pos-item">
        <span class="person-pos-label">TTU Dissertation</span>
        ${targetUrl
          ? `<a href="${esc(targetUrl)}" target="_blank" rel="noopener noreferrer" class="person-diss-link">${esc(p.dissertationTitle || 'View dissertation at Texas Tech University')} ↗</a>`
          : esc(p.dissertationTitle)}
      </p>
    </div>
  `;
}

function renderPersonPositions(p) {
  if (!p.firstPosition && !p.currentPosition) return '';
  return `
    <div class="person-positions">
      ${p.firstPosition ? `
        <p class="person-pos-item">
          <span class="person-pos-label">First Position</span>
          ${esc(p.firstPosition)}
        </p>
      ` : ''}
      ${p.currentPosition ? `
        <p class="person-pos-item">
          <span class="person-pos-label">Current Position</span>
          ${esc(p.currentPosition)}
        </p>
      ` : ''}
    </div>
  `;
}

function renderPeople() {
  const { pi, currentGradStudents, doctoralAlumni, pastGradLabMembers, undergradAlumni, partnerships } = state.people;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">01 / ARCH LAB COMMUNITY</p>
          <h1>People &amp; Partnerships</h1>
          <p class="lead">Meet the scholars, doctoral alumni, undergraduate researchers, and national, Philippine, and community partners advancing the ARCH Lab mission.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <p class="mono-label">Principal Investigator</p>
          <div class="pi-feature" style="margin-top:0.75rem;">
            <img src="${esc(pi.photo)}" alt="${esc(pi.name)}" class="pi-feature-img">
            <div>
              <h2 style="font-size:1.75rem;margin-bottom:0.35rem;">${esc(pi.name)}</h2>
              <p style="font-weight:600;color:var(--slate);margin:0 0 0.85rem;">${esc(pi.role)}</p>
              <p style="color:var(--ink-secondary);margin:0 0 1.2rem;">${esc(pi.bio)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
                <a href="#about" class="btn btn-primary btn-sm">Full Bio &amp; CV</a>
                <a href="mailto:${esc(pi.email)}" class="btn btn-secondary btn-sm">${esc(pi.email)}</a>
              </div>
            </div>
          </div>

          <div style="margin-top:3.5rem;">
            <div class="section-header" style="margin-bottom:1.5rem;">
              <div>
                <p class="mono-label teal">02 / CURRENT DOCTORAL SCHOLARS</p>
                <h2>Ph.D. Students &amp; Candidates (${currentGradStudents.length})</h2>
              </div>
              <a href="#join" class="text-link">Join for Fall 2028 <span class="arrow">→</span></a>
            </div>
            <div class="people-grid">
              ${currentGradStudents.map(s => `
                <article class="person-card">
                  <div class="person-avatar" aria-hidden="true">${initials(s.name)}</div>
                  <div class="person-name">${esc(s.name)}</div>
                  <div class="person-role">${esc(s.role)}</div>
                  <p class="person-focus">${esc(s.focus)}</p>
                  ${renderPersonLinks(s)}
                </article>
              `).join('')}
            </div>
          </div>

          <div style="margin-top:3.5rem;">
            <p class="mono-label">03 / DOCTORAL ALUMNI (DISSERTATION CHAIR)</p>
            <h2 style="margin-bottom:1.5rem;">Graduated Ph.D. Scholars (${doctoralAlumni.length})</h2>
            <div class="people-grid">
              ${doctoralAlumni.map(a => `
                <article class="person-card">
                  <div class="person-avatar alumni" aria-hidden="true">${initials(a.name)}</div>
                  <div class="person-name">${esc(a.name)}</div>
                  <div class="person-role">Ph.D. ${esc(a.graduated)} · ${esc(a.role)}</div>
                  <p class="person-focus">${esc(a.focus)}</p>
                  ${renderPersonDissertation(a)}
                  ${renderPersonPositions(a)}
                  ${renderPersonLinks(a)}
                </article>
              `).join('')}
            </div>
          </div>

          <div style="margin-top:3.5rem;">
            <p class="mono-label teal">04 / PAST GRADUATE LAB MEMBERS</p>
            <h2 style="margin-bottom:1.5rem;">Former Graduate Researchers (${pastGradLabMembers.length})</h2>
            <div class="two-col-grid">
              ${pastGradLabMembers.map(m => `
                <article class="person-card">
                  <div class="person-avatar alumni" aria-hidden="true">${initials(m.name)}</div>
                  <div class="person-name">${esc(m.name)}</div>
                  <div class="person-role">${esc(m.role)}</div>
                  <p class="person-focus">${esc(m.focus)}</p>
                  ${renderPersonPositions(m)}
                  ${renderPersonLinks(m)}
                </article>
              `).join('')}
            </div>
          </div>

          <div class="card" style="margin-top:2.5rem;">
            <p class="mono-label">Mentored Undergraduate Research Assistants (TTU)</p>
            <div class="alumni-names-wrap" style="margin-top:0.75rem;">
              ${undergradAlumni.map(n => `<span class="tag">${esc(n)}</span>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Collaborators & Partnerships -->
      <section class="section section-alt" id="partnerships">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="mono-label teal">05 / COLLABORATORS &amp; PARTNERSHIPS</p>
              <h2>Academic, Cross-Cultural &amp; Community Partners</h2>
            </div>
            <a href="#connect" class="btn btn-secondary btn-sm">Propose a Collaboration</a>
          </div>

          ${partnerships.map(group => `
            <div class="partner-group">
              <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:0.4rem;">${esc(group.region)}</h3>
              <p style="color:var(--ink-secondary);margin:0;max-width:74ch;">${esc(group.summary)}</p>
              <div class="partner-list">
                ${group.partners.map(pt => `
                  <div class="partner-item">
                    <h4>${esc(pt.institution)}</h4>
                    <p>${esc(pt.detail)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 5: PUBLICATIONS EXPLORER
   ========================================================================== */
function getFilteredPublications() {
  const { query, category, pillar, year, studentOnly } = state.pubFilters;
  const q = query.trim().toLowerCase();
  return state.publications.items.filter(p => {
    if (category !== 'All' && p.category !== category) return false;
    if (pillar !== 'All' && !p.pillars.includes(pillar)) return false;
    if (year !== 'All' && String(p.year) !== year) {
      return false;
    }
    if (studentOnly && !p.mentoredGrad && !p.mentoredUndergrad) return false;
    if (q) {
      const hay = `${p.title} ${p.authors} ${p.venue} ${p.yearLabel} ${p.pillars.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderPubCard(p) {
  const requestMailto = `mailto:${state.site.lab.email}?subject=${encodeURIComponent('PDF Request: ' + p.title)}&body=${encodeURIComponent('Hello Dr. Tuliao,\n\nCould I please request a private copy of the following work for individual research or educational use?\n\n' + p.citation + '\n\nThank you!')}`;
  return `
    <article class="pub-item">
      <div class="pub-meta-top">
        <div class="pub-badges">
          <span class="pub-year-badge">${esc(p.yearLabel)}</span>
          <span class="pub-status-badge">${esc(p.category === 'Peer-Reviewed Article' ? p.status : p.category)}</span>
          ${(p.mentoredGrad || p.mentoredUndergrad) ? `<span class="tag">Mentored Student Co-Author</span>` : ''}
          ${p.pdfType === 'Open Access' ? `<span class="tag tag-teal">Open Access</span>` : ''}
        </div>
        ${p.citations !== null && p.citations > 0 ? `<span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-muted);">${p.citations} citations</span>` : ''}
      </div>
      <h3 class="pub-title">${esc(p.title)}</h3>
      <p class="pub-authors">${esc(p.authors)}</p>
      ${p.venue ? `<p class="pub-venue">${esc(p.venue)}</p>` : ''}
      ${p.pdfCredit ? `<p style="font-size:0.78rem;color:var(--ink-muted);margin:0.45rem 0 0;border-left:2px solid var(--border);padding-left:0.65rem;line-height:1.5;">${esc(p.pdfCredit)}</p>` : ''}
      <div class="pub-footer">
        <div class="tag-row">
          ${p.pillars.slice(0, 3).map(t => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
        <div class="pub-actions">
          ${p.pdfUrl
            ? `<a href="${esc(p.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" title="${esc(p.pdfLabel || 'Author Copy PDF')}">PDF ↗</a>`
            : `<a href="${esc(requestMailto)}" class="btn btn-secondary btn-sm">Request PDF</a>`
          }
          ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">DOI / Article →</a>` : ''}
          <button type="button" class="btn btn-ghost btn-sm" data-copy-citation="${esc(p.citation)}">Copy APA</button>
        </div>
      </div>
    </article>
  `;
}

function renderPublications() {
  const { metrics, items } = state.publications;
  const { pi } = state.site;
  const years = [...new Set(items.filter(i => i.year).map(i => i.year))].sort((a, b) => b - a);
  const pillars = [
    ...state.research.pillars.map(p => p.title),
    'Quantitative Methods & Psychometrics'
  ];
  const featured = items.filter(i => i.featured);
  const filtered = getFilteredPublications();

  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">01 / SCHOLARLY OUTPUT</p>
          <h1>Publications</h1>
          <p class="lead">
            Peer-reviewed articles, book chapters, and encyclopedia entries across addiction, behavioral risk, cross-cultural health disparities, and psychometrics.
            <span style="display:block;font-size:0.88rem;color:var(--ink-muted);margin-top:0.4rem;">
              Author notation: <strong>†</strong> Mentored graduate student &nbsp;·&nbsp; <strong>*</strong> Mentored undergraduate student.
            </span>
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1.25rem;">
            <a href="${esc(pi.googleScholar)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Google Scholar Profile →</a>
            <a href="${esc(pi.orcid)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">ORCID Record →</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="metrics-bar">
            <div class="metric-box">
              <div class="metric-value">${metrics.peerReviewedCount}</div>
              <div class="metric-label">Peer-Reviewed Articles</div>
            </div>
            <div class="metric-box">
              <div class="metric-value">${metrics.googleScholarCitations.toLocaleString()}</div>
              <div class="metric-label">Google Scholar Citations (${esc(metrics.asOf)})</div>
            </div>
            <div class="metric-box">
              <div class="metric-value">${metrics.hIndex}</div>
              <div class="metric-label">h-index · i10-index ${metrics.i10Index}</div>
            </div>
            <div class="metric-box">
              <div class="metric-value">${metrics.bookChaptersCount}</div>
              <div class="metric-label">Book Chapters &amp; Encyclopedia Entries</div>
            </div>
          </div>

          <!-- Featured Spotlight -->
          <div style="margin-bottom:3rem;">
            <p class="mono-label teal">Selected Signature Papers</p>
            <h2 style="margin-bottom:1.25rem;">Featured Publications</h2>
            <div class="two-col-grid">
              ${featured.map(p => `
                <article class="card" style="display:flex;flex-direction:column;gap:0.5rem;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                    <span class="pub-year-badge">${esc(p.yearLabel)}</span>
                    ${p.citations ? `<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);">${p.citations} citations</span>` : ''}
                  </div>
                  <h3 style="font-family:var(--font-display);font-size:1.05rem;">${esc(p.title)}</h3>
                  <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0;">${esc(p.authors)}</p>
                  <p style="font-size:0.84rem;font-style:italic;color:var(--ink-muted);margin:0;">${esc(p.venue)}</p>
                  <div style="margin-top:auto;padding-top:0.65rem;display:flex;flex-wrap:wrap;gap:1rem;align-items:center;">
                    ${p.pdfUrl ? `<a href="${esc(p.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="text-link" style="font-size:0.85rem;">Author Copy PDF <span class="arrow">↗</span></a>` : ''}
                    ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="text-link" style="font-size:0.85rem;">Read via DOI <span class="arrow">→</span></a>` : ''}
                  </div>
                </article>
              `).join('')}
            </div>
          </div>

          <!-- Search & Filter Controls -->
          <p class="mono-label">Complete Searchable Library</p>
          <h2 style="margin-bottom:1.15rem;">Published Works (${items.length})</h2>

          <div class="pub-controls">
            <div class="pub-controls-row">
              <input type="search" id="pub-search" class="input-control" placeholder="Search title, author, journal, or topic…" value="${esc(state.pubFilters.query)}" aria-label="Search publications">
              <select id="pub-pillar" class="input-control" aria-label="Filter by research pillar">
                <option value="All">All Research Themes</option>
                ${pillars.map(pl => `<option value="${esc(pl)}" ${state.pubFilters.pillar === pl ? 'selected' : ''}>${esc(pl)}</option>`).join('')}
              </select>
              <select id="pub-year" class="input-control" aria-label="Filter by year">
                <option value="All">All Years</option>
                ${years.map(y => `<option value="${y}" ${state.pubFilters.year === String(y) ? 'selected' : ''}>${y}</option>`).join('')}
              </select>
              <label class="toggle-check">
                <input type="checkbox" id="pub-student-only" ${state.pubFilters.studentOnly ? 'checked' : ''}>
                Student co-authored
              </label>
            </div>

            <div class="filter-pills" role="group" aria-label="Filter by publication category">
              ${['All', 'Peer-Reviewed Article', 'Book Chapter / Encyclopedia'].map(cat => `
                <button type="button" class="filter-pill ${state.pubFilters.category === cat ? 'active' : ''}" data-pub-category="${esc(cat)}">
                  ${cat === 'All' ? 'All Categories' : esc(cat)}
                </button>
              `).join('')}
              <span style="margin-left:auto;font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);" id="pub-count">
                Showing ${filtered.length} of ${items.length}
              </span>
            </div>
          </div>

          <div class="pub-list" id="pub-list">
            ${filtered.length
              ? filtered.map(renderPubCard).join('')
              : `<div class="card"><p style="margin:0;">No publications match your current filters. <button type="button" class="btn btn-ghost btn-sm" id="pub-reset-btn">Reset filters</button></p></div>`
            }
          </div>

          <aside class="card" style="margin-top:2.25rem;background:var(--surface-alt);border-color:var(--border);">
            <p class="mono-label" style="margin-bottom:0.35rem;">Author Copy &amp; Copyright Notice</p>
            <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0;line-height:1.65;">
              Author copies, accepted manuscripts, and open-access PDFs on this page are provided solely for individual, non-commercial scholarly and educational use. Copyright for published versions remains with the respective publishers; please consult each article's linked DOI for the final Version of Record and exact published pagination. For proofs or book chapters, click <strong>Request PDF</strong> to request a private copy directly from Dr. Tuliao.
            </p>
          </aside>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 6: TEACHING, WORKSHOPS, CONSULTING & MEASURES/SYNTAX
   ========================================================================== */
function renderTeaching() {
  const { philosophy, graduateCourses, undergraduateCourses, priorTeaching, workshopsAndConsulting } = state.teaching;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">01 / INSTRUCTION &amp; QUANTITATIVE TRAINING</p>
          <h1>Teaching, Workshops &amp; Consulting</h1>
          <p class="lead">${esc(philosophy.headline)} Graduate quantitative sequences, undergraduate addiction coursework, applied statistical workshops, and open lab measures and syntax.</p>
        </div>
      </section>

      <section class="section">
        <div class="container two-col-grid">
          <div class="card">
            <p class="mono-label teal">Teaching Philosophy</p>
            <h2 style="font-size:1.55rem;margin-bottom:1rem;">${esc(philosophy.headline)}</h2>
            ${philosophy.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
          </div>
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <p class="mono-label">Mentorship Recognition</p>
              <h2 style="font-size:1.55rem;margin-bottom:0.85rem;">${esc(philosophy.award.title)}</h2>
              <p>${esc(philosophy.award.org)} (${esc(philosophy.award.year)})</p>
              <p style="font-size:0.92rem;color:var(--ink-secondary);">
                Dr. Tuliao has chaired <strong>5 completed Ph.D. dissertations</strong>, currently chairs <strong>6 doctoral dissertations in progress</strong>, and has mentored more than <strong>25 undergraduate research assistants</strong> across TTU, UNL, Ateneo de Manila, and Miriam College.
              </p>
            </div>
            <div style="padding-top:1rem;border-top:1px solid var(--border);display:flex;gap:0.75rem;flex-wrap:wrap;">
              <a href="#people" class="text-link">Meet Mentored Scholars <span class="arrow">→</span></a>
              <a href="#teaching-resources" class="text-link" id="jump-to-measures">Jump to Measures &amp; Syntax ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-header-stack">
            <p class="mono-label teal">02 / TEXAS TECH UNIVERSITY · GRADUATE</p>
            <h2>Graduate Quantitative &amp; Core Seminars</h2>
          </div>
          <div class="course-grid">
            ${graduateCourses.map(c => `
              <article class="course-card">
                <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                  <span class="course-code">${esc(c.code)}</span>
                  <span class="tag tag-slate">${esc(c.level)}</span>
                </div>
                <h3>${esc(c.title)}</h3>
                <div class="course-terms">${esc(c.terms)}</div>
                <p style="font-size:0.92rem;color:var(--ink-secondary);margin:0;">${esc(c.description)}</p>
              </article>
            `).join('')}
          </div>

          <div class="section-header-stack" style="margin-top:3.5rem;">
            <p class="mono-label">03 / TEXAS TECH UNIVERSITY · UNDERGRADUATE</p>
            <h2>Undergraduate Courses</h2>
          </div>
          <div class="course-grid">
            ${undergraduateCourses.map(c => `
              <article class="course-card">
                <span class="course-code">${esc(c.code)}</span>
                <h3 style="margin-top:0.25rem;">${esc(c.title)}</h3>
                <div class="course-terms">${esc(c.terms)}</div>
                <p style="font-size:0.92rem;color:var(--ink-secondary);margin:0;">${esc(c.description)}</p>
              </article>
            `).join('')}
          </div>

          <div class="card" style="margin-top:2.25rem;">
            <p class="mono-label">Prior Teaching Appointments</p>
            <ul class="list-clean" style="margin-top:0.65rem;">
              ${priorTeaching.map(pt => `
                <li class="list-row">
                  <div>
                    <strong style="color:var(--navy);">${esc(pt.institution)}</strong>
                    <div style="font-size:0.9rem;color:var(--ink-secondary);">${esc(pt.courses)}</div>
                  </div>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- Workshops & Statistical/Research Consulting -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div style="max-width:680px;">
              <p class="mono-label teal">04 / WORKSHOPS &amp; STATISTICAL CONSULTING</p>
              <h2>Applied Methods Training &amp; Consultation</h2>
              <p class="lead" style="margin-top:0.65rem;">${esc(workshopsAndConsulting.intro)}</p>
            </div>
            <a href="#connect" class="btn btn-primary" data-inquiry-type="consulting">Request Consultation / Workshop</a>
          </div>

          <div class="two-col-grid" style="margin-bottom:2rem;">
            ${workshopsAndConsulting.consultingAreas.map(area => `
              <article class="card">
                <h3>${esc(area.title)}</h3>
                <p style="font-size:0.93rem;">${esc(area.detail)}</p>
              </article>
            `).join('')}
          </div>

          <div class="card">
            <p class="mono-label">Selected Past Workshops</p>
            <ul class="list-clean" style="margin-top:0.75rem;">
              ${workshopsAndConsulting.pastWorkshops.map(w => `
                <li class="list-row">
                  <div>
                    <strong style="color:var(--navy);">${esc(w.title)}</strong>
                    <div style="font-size:0.88rem;color:var(--ink-secondary);">${esc(w.venue)}</div>
                  </div>
                  <span class="mono-label" style="margin:0;">${esc(w.date)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- Measures & Syntax directly accessible under Teaching / Workshops & Consulting -->
      <section class="section section-alt" id="teaching-resources">
        <div class="container">
          ${renderMeasuresAndSyntax('05')}
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 7A: JOIN THE LAB (Fall 2028)
   ========================================================================== */
function renderJoin() {
  const { cycleBanner, pathways, faq } = state.labManual.join;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">LAB &amp; OPPORTUNITIES</p>
          <h1>Join the ARCH Lab</h1>
          <p class="lead">We train collaborative, methodologically grounded scholars committed to equitable addiction and behavioral health science.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-navy" style="border-radius:var(--radius-lg);padding:2.25rem 2.5rem;margin-bottom:2.75rem;">
            <p class="mono-label">${esc(cycleBanner.status)}</p>
            <h2 style="font-size:clamp(1.45rem,2.5vw,2rem);margin-bottom:0.75rem;">${esc(cycleBanner.headline)}</h2>
            <p style="margin:0 0 1.35rem;max-width:68ch;color:#D5E2EE;">${esc(cycleBanner.detail)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="#manual" class="btn btn-teal">Read Our Lab Manual</a>
              <a href="#connect" class="btn btn-secondary" data-inquiry-type="prospective">Contact Dr. Tuliao</a>
            </div>
          </div>

          <div class="people-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">
            ${pathways.map(pw => `
              <article class="card" style="display:flex;flex-direction:column;">
                <h3>${esc(pw.role)}</h3>
                <p style="font-size:0.92rem;">${esc(pw.summary)}</p>
                <ol style="margin:0.5rem 0 0;padding-left:1.15rem;color:var(--ink-secondary);font-size:0.89rem;">
                  ${pw.steps.map(st => `<li style="margin-bottom:0.55rem;">${esc(st)}</li>`).join('')}
                </ol>
              </article>
            `).join('')}
          </div>

          <div style="margin-top:3.5rem;max-width:820px;">
            <p class="mono-label teal">Applicant FAQ</p>
            <h2 style="margin-bottom:1.35rem;">Frequently Asked Questions</h2>
            <div class="faq-list">
              ${faq.map((item, idx) => `
                <div class="faq-item ${idx === 0 ? 'open' : ''}">
                  <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
                    <span>${esc(item.q)}</span>
                    <span class="faq-plus" aria-hidden="true">+</span>
                  </button>
                  <div class="faq-answer">${esc(item.a)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 7B: LAB MANUAL (Poldrack-style transparency)
   ========================================================================== */
function renderManual() {
  const { intro, sections } = state.labManual.manual;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">LAB CULTURE &amp; OPEN SCIENCE</p>
          <h1>ARCH Lab Manual</h1>
          <p class="lead">${esc(intro)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container manual-layout">
          <aside class="manual-toc" aria-label="Lab Manual sections">
            <p class="mono-label" style="margin:0;">Contents</p>
            <ul>
              ${sections.map(s => `
                <li><a href="#manual-sec-${esc(s.number)}" data-scroll-target="manual-sec-${esc(s.number)}">${esc(s.number)} · ${esc(s.title)}</a></li>
              `).join('')}
            </ul>
          </aside>

          <div>
            ${sections.map(s => `
              <article class="manual-section" id="manual-sec-${esc(s.number)}">
                <p class="mono-label teal">Section ${esc(s.number)}</p>
                <h2 style="font-size:1.55rem;">${esc(s.title)}</h2>
                <ul>
                  ${s.points.map(pt => `<li>${esc(pt)}</li>`).join('')}
                </ul>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   VIEW 7C: CONNECT (Routed Inquiries)
   ========================================================================== */
function renderConnect() {
  const { lab, pi, admissions } = state.site;
  return `
    <div class="view-enter">
      <section class="page-header">
        <div class="container">
          <p class="mono-label teal">GET IN TOUCH</p>
          <h1>Connect with Dr. Tuliao &amp; the ARCH Lab</h1>
          <p class="lead">Select your inquiry type below so we can route your message smoothly.</p>
        </div>
      </section>

      <section class="section">
        <div class="container connect-grid">
          <div style="display:flex;flex-direction:column;gap:1.25rem;">
            <div class="card">
              <p class="mono-label teal">Office &amp; Direct Contact</p>
              <h3>${esc(pi.name)}, ${esc(pi.credentials)}</h3>
              <p style="font-size:0.93rem;">
                ${esc(lab.program)}<br>
                ${esc(lab.department)}<br>
                ${esc(lab.college)} · ${esc(lab.institution)}<br>
                ${esc(lab.address[0])}<br>
                ${esc(lab.address[1])}
              </p>
              <p style="font-size:0.93rem;margin-bottom:0;">
                <strong>Email:</strong> <a href="mailto:${esc(lab.email)}">${esc(lab.email)}</a><br>
                <strong>Phone:</strong> ${esc(lab.phone)}
              </p>
            </div>

            <div class="card">
              <p class="mono-label">Academic Profiles</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:0.5rem;">
                <a href="${esc(pi.googleScholar)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Google Scholar</a>
                <a href="${esc(pi.orcid)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">ORCID</a>
                <a href="${esc(pi.cvFile)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">CV (PDF)</a>
              </div>
            </div>

            <div class="card">
              <p class="mono-label teal">Admissions Reminder</p>
              <p style="font-size:0.9rem;margin:0;">
                <strong>${esc(admissions.statusLabel)}.</strong> ${esc(admissions.summary)}
                <a href="#join" class="text-link" style="display:inline-flex;margin-top:0.45rem;">View Applicant FAQ <span class="arrow">→</span></a>
              </p>
            </div>
          </div>

          <div class="card">
            <p class="mono-label">Inquiry Form</p>
            <h2 style="font-size:1.55rem;margin-bottom:1rem;">Send a Message</h2>

            <form id="connect-form" novalidate>
              <div class="form-group">
                <label class="form-label" for="inquiry-type">Reason for Reaching Out</label>
                <select id="inquiry-type" class="input-control" required>
                  <option value="collaboration">Research Collaboration / Grant Partnership</option>
                  <option value="prospective">Prospective Ph.D. Student (Fall 2028) / Undergrad RA</option>
                  <option value="consulting">Workshops, Statistical Consulting, or Measures/Syntax</option>
                  <option value="editorial">Editorial, Speaking, or Media Inquiry</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div class="routing-notice" id="routing-notice">
                We welcome cross-institutional research, grant, and community-engaged collaborations. Please share a short summary of your project idea.
              </div>

              <div class="two-col-grid" style="gap:0.9rem;">
                <div class="form-group">
                  <label class="form-label" for="sender-name">Full Name *</label>
                  <input type="text" id="sender-name" class="input-control" required placeholder="Your name">
                </div>
                <div class="form-group">
                  <label class="form-label" for="sender-email">Email Address *</label>
                  <input type="email" id="sender-email" class="input-control" required placeholder="you@university.edu">
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="sender-org">Institution / Organization</label>
                <input type="text" id="sender-org" class="input-control" placeholder="University, agency, or program">
              </div>

              <div class="form-group">
                <label class="form-label" for="sender-message">Message *</label>
                <textarea id="sender-message" class="input-control" rows="5" required placeholder="Share a brief note on what you have in mind…"></textarea>
                <p class="form-hint">Please do not include confidential clinical or sensitive personal health information.</p>
              </div>

              <button type="submit" class="btn btn-primary" id="connect-submit">Prepare Email to Dr. Tuliao</button>
              <p class="form-hint" style="margin-top:0.65rem;">
                Submitting opens a pre-addressed email draft to <strong>Antover.Tuliao@ttu.edu</strong> in your default mail application.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   Rendering & Event Binding
   ========================================================================== */
function clearSpotlightTimer() {
  if (state.spotlightTimer) {
    clearInterval(state.spotlightTimer);
    state.spotlightTimer = null;
  }
}

function startSpotlightTimer() {
  clearSpotlightTimer();
  if (state.route !== 'home' || state.spotlightPaused) return;
  state.spotlightTimer = setInterval(() => {
    state.spotlightIndex = (state.spotlightIndex + 1) % state.site.spotlights.length;
    updateSpotlightDOM();
  }, 6500);
}

function updateSpotlightDOM() {
  const spot = state.site.spotlights[state.spotlightIndex];
  const img = document.getElementById('spotlight-image');
  if (!img || !spot) return;
  img.src = spot.image;
  img.alt = spot.title;
  document.getElementById('spotlight-eyebrow').textContent = spot.eyebrow;
  document.getElementById('spotlight-title').textContent = spot.title;
  document.getElementById('spotlight-desc').textContent = spot.description;
  const cta = document.getElementById('spotlight-cta');
  cta.textContent = spot.ctaLabel;
  cta.href = spot.ctaRoute;
  document.getElementById('spotlight-counter').textContent = `0${state.spotlightIndex + 1} / 0${state.site.spotlights.length}`;
  document.querySelectorAll('.spotlight-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === state.spotlightIndex);
    tab.setAttribute('aria-selected', String(i === state.spotlightIndex));
  });
}

function bindFrameworkInteractions() {
  document.querySelectorAll('.fw-node').forEach(node => {
    const activate = () => {
      state.activeFrameworkPillar = Number(node.dataset.fwIndex);
      render();
    };
    node.addEventListener('click', activate);
    node.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  document.querySelectorAll('[data-filter-pillar]').forEach(link => {
    link.addEventListener('click', () => {
      state.pubFilters.pillar = link.dataset.filterPillar;
    });
  });
}

function bindHomeInteractions() {
  const prev = document.getElementById('spotlight-prev');
  const next = document.getElementById('spotlight-next');
  const pause = document.getElementById('spotlight-pause');
  const total = state.site.spotlights.length;

  if (prev) {
    prev.addEventListener('click', () => {
      state.spotlightIndex = (state.spotlightIndex - 1 + total) % total;
      updateSpotlightDOM();
      startSpotlightTimer();
    });
  }
  if (next) {
    next.addEventListener('click', () => {
      state.spotlightIndex = (state.spotlightIndex + 1) % total;
      updateSpotlightDOM();
      startSpotlightTimer();
    });
  }
  if (pause) {
    pause.addEventListener('click', () => {
      state.spotlightPaused = !state.spotlightPaused;
      pause.textContent = state.spotlightPaused ? '▶' : '❚❚';
      pause.setAttribute('aria-label', state.spotlightPaused ? 'Play slideshow' : 'Pause slideshow');
      if (state.spotlightPaused) clearSpotlightTimer();
      else startSpotlightTimer();
    });
  }
  document.querySelectorAll('.spotlight-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.spotlightIndex = Number(tab.dataset.slideIndex);
      updateSpotlightDOM();
      startSpotlightTimer();
    });
  });

  bindFrameworkInteractions();
  startSpotlightTimer();
}

function bindPublicationsInteractions() {
  const updateList = () => {
    const filtered = getFilteredPublications();
    const listEl = document.getElementById('pub-list');
    const countEl = document.getElementById('pub-count');
    if (countEl) countEl.textContent = `Showing ${filtered.length} of ${state.publications.items.length}`;
    if (listEl) {
      listEl.innerHTML = filtered.length
        ? filtered.map(renderPubCard).join('')
        : `<div class="card"><p style="margin:0;">No publications match your current filters. <button type="button" class="btn btn-ghost btn-sm" id="pub-reset-btn">Reset filters</button></p></div>`;
      bindCopyButtons();
      const resetBtn = document.getElementById('pub-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.pubFilters = { query: '', category: 'All', pillar: 'All', year: 'All', studentOnly: false };
          render();
        });
      }
    }
  };

  const search = document.getElementById('pub-search');
  const pillar = document.getElementById('pub-pillar');
  const year = document.getElementById('pub-year');
  const studentOnly = document.getElementById('pub-student-only');

  if (search) search.addEventListener('input', e => { state.pubFilters.query = e.target.value; updateList(); });
  if (pillar) pillar.addEventListener('change', e => { state.pubFilters.pillar = e.target.value; updateList(); });
  if (year) year.addEventListener('change', e => { state.pubFilters.year = e.target.value; updateList(); });
  if (studentOnly) studentOnly.addEventListener('change', e => { state.pubFilters.studentOnly = e.target.checked; updateList(); });

  document.querySelectorAll('[data-pub-category]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.pubFilters.category = btn.dataset.pubCategory;
      document.querySelectorAll('[data-pub-category]').forEach(b => b.classList.toggle('active', b === btn));
      updateList();
    });
  });

  bindCopyButtons();
}

function bindCopyButtons() {
  document.querySelectorAll('[data-copy-citation]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const citation = btn.dataset.copyCitation;
      try {
        await navigator.clipboard.writeText(citation);
        showToast('APA citation copied to clipboard');
      } catch {
        showToast('Citation ready to copy');
      }
    });
  });
}

function bindJoinInteractions() {
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
}

function bindManualInteractions() {
  document.querySelectorAll('[data-scroll-target]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(a.dataset.scrollTarget);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function bindTeachingInteractions() {
  const jump = document.getElementById('jump-to-measures');
  if (jump) {
    jump.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById('teaching-resources');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function bindConnectInteractions() {
  const select = document.getElementById('inquiry-type');
  const notice = document.getElementById('routing-notice');
  const form = document.getElementById('connect-form');

  const notices = {
    collaboration: 'We welcome cross-institutional research, grant, and community-engaged collaborations. Please share a short summary of your project idea.',
    prospective: 'Please review the Join the Lab page and Applicant FAQ first. Our Fall 2027 cycle is closed; we plan to accept Ph.D. students for Fall 2028.',
    consulting: 'For quantitative/Mplus/R workshops, statistical consulting, or requesting ARCH Lab measures and syntax files, please note your timeline and topic.',
    editorial: 'For journal editorial, peer-review, keynote, or media inquiries, please include your publication/event and deadline.',
    general: 'Thank you for reaching out to Dr. Antover Tuliao and the ARCH Lab.'
  };

  if (select && notice) {
    if (state.pendingInquiryType && notices[state.pendingInquiryType]) {
      select.value = state.pendingInquiryType;
      state.pendingInquiryType = null;
    }
    notice.textContent = notices[select.value] || notices.general;
    select.addEventListener('change', () => {
      notice.textContent = notices[select.value] || notices.general;
    });
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const org = document.getElementById('sender-org').value.trim();
      const msg = document.getElementById('sender-message').value.trim();
      const typeLabel = select.options[select.selectedIndex].text;

      if (!name || !email || !msg) {
        showToast('Please complete your name, email, and message.');
        return;
      }

      const subject = encodeURIComponent(`[ARCH Lab · ${typeLabel}] Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nInstitution/Org: ${org || 'N/A'}\nTopic: ${typeLabel}\n\nMessage:\n${msg}`
      );
      window.location.href = `mailto:${state.site.lab.email}?subject=${subject}&body=${body}`;
      showToast('Opening email draft to Antover.Tuliao@ttu.edu');
    });
  }
}

function render() {
  clearSpotlightTimer();
  const main = document.getElementById('main-content');
  const route = state.route;
  document.title = ROUTE_TITLES[route] || ROUTE_TITLES.home;
  updateNavActive(route);

  const views = {
    home: renderHome,
    about: renderAbout,
    research: renderResearch,
    people: renderPeople,
    publications: renderPublications,
    teaching: renderTeaching,
    join: renderJoin,
    manual: renderManual,
    connect: renderConnect
  };

  main.innerHTML = (views[route] || renderHome)();

  // Bind inquiry preset links anywhere on page
  document.querySelectorAll('[data-inquiry-type]').forEach(el => {
    el.addEventListener('click', () => {
      state.pendingInquiryType = el.dataset.inquiryType;
    });
  });

  if (route === 'home') bindHomeInteractions();
  if (route === 'research') bindFrameworkInteractions();
  if (route === 'publications') bindPublicationsInteractions();
  if (route === 'teaching') bindTeachingInteractions();
  if (route === 'join') bindJoinInteractions();
  if (route === 'manual') bindManualInteractions();
  if (route === 'connect') bindConnectInteractions();
}

function setupHeaderNavigation() {
  const dropdown = document.getElementById('nav-dropdown-lab');
  const trigger = document.getElementById('nav-lab-trigger');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('primary-nav');

  const closeMenus = () => {
    dropdown.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  };

  trigger.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });

  mobileToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', e => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenus();
  });

  window.addEventListener('hashchange', () => {
    state.route = getRouteFromHash();
    closeMenus();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
}

async function init() {
  try {
    await loadData();
    setupHeaderNavigation();
    state.route = getRouteFromHash();
    render();
  } catch (err) {
    console.error('Failed to initialize ARCH Lab site:', err);
    document.getElementById('main-content').innerHTML = `
      <div class="container section">
        <h2>Unable to load site data</h2>
        <p class="lead">Please serve this folder over HTTP (for example via GitHub Pages, Cloudflare Pages, or a local web server) so browser fetch requests can read the JSON data files.</p>
      </div>
    `;
  }
}

init();
