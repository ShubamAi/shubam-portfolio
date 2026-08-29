/**
 * Portfolio JavaScript - Shubam Koundel (Vanilla ES6)
 * Features:
 * 1. Instant Light/Dark Theme Switcher (Zero Delay)
 * 2. Real-Time Storage Listener for Standalone New-Tab Admin Panel (admin.html)
 * 3. Dynamic Rendering of Hero, About, Education, Skills, Experiences, Cases (with Cover Images), Social Posts & Contact
 * 4. Smart Dynamic Side Navigation Bar Arrow Controllers (Hides Up at top, Jump to Top at end)
 * 5. Top Glowing Blue Scroll Progress Line attached to Header
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // --- 1. INSTANT LIGHT / DARK THEME CONTROLLER ---
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  
  function initTheme() {
    const savedTheme = localStorage.getItem('shubam_portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  function updateThemeIcon(theme) {
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('shubam_portfolio_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  initTheme();

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // ==========================================
  // --- 2. INITIAL CMS STATE & LOCALSTORAGE ---
  // ==========================================
  const defaultState = {
    profile: {
      name: "Shubam Koundel",
      title: "Associate Consultant - Marketing",
      subtitle: "Marketing Consultant & SEO Specialist with 3+ years of experience managing client communication, cross-functional teams, technical SEO audits, AI GEO/AEO schema optimization, and workflow automation.",
      email: "subhamkoundel2050@gmail.com",
      phone: "+91 96504 49216",
      location: "Remote / India",
      pin: "1234",
      bio1: "I hold a Master of Computer Applications (MCA) from Ramaiah Institute of Technology, Bangalore and a Bachelor of Computer Applications (BCA) from Bharati Vidyapeeth Deemed University, Delhi.",
      bio2: "With over 3+ years of experience across client communication, SEO audits, AI GEO/AEO optimization, and marketing operations at Oodles Technologies and Rnf Technologies, I excel at coordinating between clients, content creators, designers, and developers to ensure on-time project delivery."
    },
    education: {
      mcaTitle: "Master of Computer Applications (MCA)",
      mcaYear: "2019 – 2022",
      mcaInst: "Ramaiah Institute of Technology, Bangalore",
      mcaDesc: "Advanced software engineering, database architectures, system analysis, and cloud computing.",
      bcaTitle: "Bachelor of Computer Applications (BCA)",
      bcaYear: "2016 – 2019",
      bcaInst: "Bharati Vidyapeeth Deemed University, Delhi",
      bcaDesc: "Core foundation in programming, database systems, web technologies, and IT operations."
    },
    socials: [
      { id: "soc-1", platform: "Email", icon: "fa-solid fa-envelope", url: "mailto:subhamkoundel2050@gmail.com" },
      { id: "soc-2", platform: "Call Direct", icon: "fa-solid fa-phone", url: "tel:+919650449216" },
      { id: "soc-3", platform: "Instagram", icon: "fa-brands fa-instagram", url: "https://instagram.com" },
      { id: "soc-4", platform: "LinkedIn", icon: "fa-brands fa-linkedin", url: "https://linkedin.com" },
      { id: "soc-5", platform: "GitHub", icon: "fa-brands fa-github", url: "https://github.com" }
    ],
    skills: [
      {
        id: "cat-1",
        title: "Marketing & SEO",
        icon: "fa-solid fa-chart-pie",
        items: [
          { name: "SEO & AI GEO/AEO Optimization", level: 96 },
          { name: "Google Analytics & Search Console", level: 92 },
          { name: "Performance Reporting & Metrics", level: 90 },
          { name: "Outreach Partner Management", level: 88 }
        ]
      },
      {
        id: "cat-2",
        title: "Client & Operations",
        icon: "fa-solid fa-people-group",
        items: [
          { name: "Stakeholder Communication", level: 96 },
          { name: "Cross-Functional Coordination", level: 94 },
          { name: "Ticket Ownership & Tracking", level: 92 },
          { name: "Quality Assurance & Review", level: 90 }
        ]
      },
      {
        id: "cat-3",
        title: "Tools & Workflows",
        icon: "fa-solid fa-screwdriver-wrench",
        tags: ["AI GEO / AEO Optimization", "Schema Markup (JSON-LD)", "LLM Crawl Efficiency", "Google Analytics", "Google Search Console", "AI Audit Tools", "MS Excel", "Task Tracking CRM", "HTML5 & CSS3", "JavaScript"]
      }
    ],
    experiences: [
      {
        id: "exp-1",
        role: "Associate Consultant – Marketing",
        company: "Oodles Technologies Pvt. Ltd.",
        date: "Aug 2025 – Present",
        duties: [
          "Served as primary point of contact between clients and internal content, design, and development teams across 3–5 concurrent projects.",
          "Implemented AI GEO/AEO schema optimization tied to key landing pages, improving crawling efficiency for AI LLMs and search robots.",
          "Maintained detailed documentation and tracked timelines in Excel to ensure accurate follow-up and on-time project delivery.",
          "Automated reporting and audit workflows with AI-powered tools, improving turnaround time."
        ]
      },
      {
        id: "exp-2",
        role: "SEO Executive",
        company: "Rnf Technologies Pvt. Ltd.",
        date: "Aug 2023 – Jul 2025",
        duties: [
          "Managed day-to-day client communication, providing timely updates on project status and organic search performance.",
          "Conducted technical website SEO audits to identify crawl issues, indexation bottlenecks, and metadata gaps.",
          "Coordinated with outreach partners and internal squads to execute campaigns without missing deadlines.",
          "Monitored Search Console metrics and translated data into actionable client insights."
        ]
      }
    ],
    caseStudies: [
      {
        id: "case-geo-1",
        category: "automation",
        categoryName: "AI GEO/AEO & Automation",
        icon: "fa-solid fa-robot",
        company: "Oodles Technologies",
        title: "Generative Engine Optimization (GEO/AEO) & Schema Crawl Efficiency",
        excerpt: "Implementing structured JSON-LD schemas tied to key pages to optimize web crawling efficiency for AI LLMs and search robots.",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
        m1Val: "+75%", m1Lbl: "LLM Crawl",
        m2Val: "100%", m2Lbl: "Schema Valid",
        m3Val: "Key Pages", m3Lbl: "Tied & Indexed",
        badge: "AI GEO/AEO & Schema Case Study",
        meta: "Author: Shubam Koundel • Company: Oodles Technologies",
        body: "<h4>Executive Summary</h4><p>At Oodles Technologies, traditional SEO was expanded into Generative Engine Optimization (GEO/AEO) to ensure that AI search engines (Perplexity, ChatGPT, Gemini, Copilot) and search crawlers efficiently index key business pages.</p>"
      },
      {
        id: "case-1",
        category: "automation",
        categoryName: "AI & Automation",
        icon: "fa-solid fa-robot",
        company: "Oodles Technologies",
        title: "AI-Powered Marketing Audit & Reporting Automation",
        excerpt: "Designing an automated reporting framework using AI tools to streamline weekly audit generation for multi-client accounts.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
        m1Val: "-60%", m1Lbl: "Audit Time",
        m2Val: "100%", m2Lbl: "Consistency",
        m3Val: "5+", m3Lbl: "Projects Sync",
        badge: "AI & Process Automation Case Study",
        meta: "Author: Shubam Koundel • Company: Oodles Technologies",
        body: "<h4>Executive Summary</h4><p>At Oodles Technologies, managing 3–5 concurrent marketing projects required significant manual spreadsheet compilation for weekly client audits.</p>"
      },
      {
        id: "case-2",
        category: "seo",
        categoryName: "SEO & Audits",
        icon: "fa-solid fa-magnifying-glass-chart",
        company: "Rnf Technologies",
        title: "Organic Search Performance & Technical SEO Overhaul",
        excerpt: "Identifying crawl errors, indexation bottlenecks, and content gaps across client websites to drive organic traffic growth.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        m1Val: "+45%", m1Lbl: "Organic Traffic",
        m2Val: "0", m2Lbl: "Repeat Errors",
        m3Val: "Weekly", m3Lbl: "Client Sync",
        badge: "SEO & Technical Audits Case Study",
        meta: "Author: Shubam Koundel • Company: Rnf Technologies",
        body: "<h4>Executive Summary</h4><p>A comprehensive SEO audit project fixing technical crawl errors and metadata deficiencies.</p>"
      }
    ],
    posts: [
      {
        id: "post-1",
        platform: "linkedin",
        platformName: "LinkedIn",
        icon: "fa-brands fa-linkedin",
        date: "August 2026",
        caption: "Optimizing for AI search engines! Implemented structured JSON-LD schemas tied to key landing pages to maximize crawl efficiency for LLMs and search robots. #AEO #GEO #SEO",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        url: "https://linkedin.com"
      },
      {
        id: "post-2",
        platform: "instagram",
        platformName: "Instagram",
        icon: "fa-brands fa-instagram",
        date: "July 2026",
        caption: "Behind the scenes at Oodles Technologies: Coordinating multi-disciplinary marketing and dev teams for enterprise client deliverables. 📈🚀",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
        url: "https://instagram.com"
      },
      {
        id: "post-3",
        platform: "linkedin",
        platformName: "LinkedIn",
        icon: "fa-brands fa-linkedin",
        date: "June 2026",
        caption: "Key takeaways from translating Google Search Console metrics for non-technical stakeholders. Clear business communication is the key to client trust!",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
        url: "https://linkedin.com"
      }
    ]
  };

  let state = loadCMSState();

  function loadCMSState() {
    const saved = localStorage.getItem('shubam_portfolio_full_cms');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...defaultState, ...parsed, profile: { ...defaultState.profile, ...(parsed.profile || {}) }, education: { ...defaultState.education, ...(parsed.education || {}) } };
      } catch(e) { return defaultState; }
    }
    return defaultState;
  }

  // LISTEN FOR LIVE REAL-TIME SYNC FROM NEW-TAB ADMIN PANEL (admin.html)
  window.addEventListener('storage', (e) => {
    if (e.key === 'shubam_portfolio_full_cms') {
      state = loadCMSState();
      renderWebsiteDOM();
    }
  });

  // ==========================================
  // --- 3. DYNAMIC WEBSITE DOM RENDERER ---
  // ==========================================
  function renderWebsiteDOM() {
    // 1. Profile & Hero Info
    const heroName = document.getElementById('hero-display-name');
    const heroSub = document.getElementById('hero-display-subtitle');
    const bioP1 = document.getElementById('bio-paragraph-1');
    const bioP2 = document.getElementById('bio-paragraph-2');
    const cEmail = document.getElementById('contact-display-email');
    const cPhone = document.getElementById('contact-display-phone');
    const cLoc = document.getElementById('contact-display-location');

    if (heroName) heroName.textContent = state.profile.name;
    if (heroSub) heroSub.textContent = state.profile.subtitle;
    if (bioP1) bioP1.textContent = state.profile.bio1 || defaultState.profile.bio1;
    if (bioP2) bioP2.textContent = state.profile.bio2 || defaultState.profile.bio2;
    if (cEmail) { cEmail.textContent = state.profile.email; cEmail.href = `mailto:${state.profile.email}`; }
    if (cPhone) { cPhone.textContent = state.profile.phone; cPhone.href = `tel:${state.profile.phone.replace(/[^0-9+]/g, '')}`; }
    if (cLoc) cLoc.textContent = state.profile.location;

    // 2. Education Degrees Rendering
    const eduSection = document.getElementById('education');
    if (eduSection) {
      const eduGrid = eduSection.querySelector('.education-grid');
      if (eduGrid) {
        const edu = state.education || defaultState.education;
        eduGrid.innerHTML = `
          <div class="edu-card">
            <span class="edu-year">${edu.mcaYear || '2019 – 2022'}</span>
            <h4>${edu.mcaTitle || 'Master of Computer Applications (MCA)'}</h4>
            <p class="edu-institution">${edu.mcaInst || 'Ramaiah Institute of Technology, Bangalore'}</p>
            <p class="edu-desc">${edu.mcaDesc || 'Advanced software engineering, database architectures, system analysis, and cloud computing.'}</p>
          </div>
          <div class="edu-card">
            <span class="edu-year">${edu.bcaYear || '2016 – 2019'}</span>
            <h4>${edu.bcaTitle || 'Bachelor of Computer Applications (BCA)'}</h4>
            <p class="edu-institution">${edu.bcaInst || 'Bharati Vidyapeeth Deemed University, Delhi'}</p>
            <p class="edu-desc">${edu.bcaDesc || 'Core foundation in programming, database systems, web technologies, and IT operations.'}</p>
          </div>
        `;
      }
    }

    // 3. Footer Social Links & CLEAN "LOGIN" BUTTON
    const footerSocialBar = document.getElementById('footer-social-bar');
    if (footerSocialBar) {
      footerSocialBar.innerHTML = state.socials.map(s => `
        <a href="${s.url}" target="_blank" class="social-badge">
          <i class="${s.icon}"></i> ${s.platform}
        </a>
      `).join('') + `<a href="admin.html" target="_blank" class="social-badge admin-btn-badge"><i class="fa-solid fa-lock"></i> Login</a>`;
    }

    // 4. Skills Section
    const skillsGrid = document.getElementById('skills-categories-grid');
    if (skillsGrid) {
      skillsGrid.innerHTML = state.skills.map(cat => {
        if (cat.items && cat.items.length > 0) {
          return `
            <div class="skill-category-card">
              <div class="category-header">
                <div class="cat-icon"><i class="${cat.icon}"></i></div>
                <h3>${cat.title}</h3>
              </div>
              <ul class="skill-list">
                ${cat.items.map(item => `
                  <li class="skill-item">
                    <div class="skill-info">
                      <span class="skill-name">${item.name}</span>
                      <span class="skill-level">${item.level}%</span>
                    </div>
                    <div class="progress-bar"><div class="progress-fill" style="width: ${item.level}%;"></div></div>
                  </li>
                `).join('')}
              </ul>
            </div>
          `;
        } else {
          const tags = cat.tags || ["AI GEO / AEO Optimization", "Schema Markup (JSON-LD)", "LLM Crawl Efficiency", "Google Analytics", "Search Console", "AI Tools"];
          return `
            <div class="skill-category-card">
              <div class="category-header">
                <div class="cat-icon"><i class="${cat.icon}"></i></div>
                <h3>${cat.title}</h3>
              </div>
              <div class="tools-tags-container">
                ${tags.map(t => `<span class="tool-chip"><i class="fa-solid fa-check"></i> ${t}</span>`).join('')}
              </div>
            </div>
          `;
        }
      }).join('');
    }

    // 5. Experiences Timeline
    const expTimeline = document.getElementById('experience-timeline');
    if (expTimeline) {
      expTimeline.innerHTML = state.experiences.map(e => `
        <div class="exp-card">
          <div class="exp-header">
            <div>
              <h3 class="exp-role">${e.role}</h3>
              <span class="exp-company">${e.company}</span>
            </div>
            <span class="exp-date-badge"><i class="fa-regular fa-calendar"></i> ${e.date}</span>
          </div>
          <ul class="exp-duties">
            ${e.duties.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    }

    // 6. Case Studies Grid (Renders Cover Images)
    const casesGrid = document.getElementById('case-studies-grid');
    if (casesGrid) {
      casesGrid.innerHTML = state.caseStudies.map(c => `
        <article class="case-card" data-category="${c.category}">
          <div class="case-card-header">
            <span class="category-tag"><i class="${c.icon}"></i> ${c.categoryName}</span>
            <span class="case-date">${c.company}</span>
          </div>
          ${c.image ? `<img src="${c.image}" alt="${c.title}" class="case-card-image" />` : ''}
          <h3 class="case-title">${c.title}</h3>
          <p class="case-excerpt">${c.excerpt}</p>
          <div class="case-metrics">
            <div class="metric-item">
              <span class="metric-value">${c.m1Val}</span>
              <span class="metric-label">${c.m1Lbl}</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">${c.m2Val}</span>
              <span class="metric-label">${c.m2Lbl}</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">${c.m3Val}</span>
              <span class="metric-label">${c.m3Lbl}</span>
            </div>
          </div>
          <button class="btn btn-outline btn-full open-modal-btn" data-type="case" data-id="${c.id}">
            Read Case Study <i class="fa-solid fa-arrow-right"></i>
          </button>
        </article>
      `).join('');
    }

    // 7. Social Posts Grid (LinkedIn & Instagram)
    const postsGrid = document.getElementById('posts-grid');
    if (postsGrid) {
      postsGrid.innerHTML = state.posts.map(p => `
        <article class="post-card" data-category="${p.platform}">
          <div class="post-header">
            <span class="post-platform-badge ${p.platform}"><i class="${p.icon}"></i> ${p.platformName}</span>
            <span class="post-date"><i class="fa-regular fa-calendar"></i> ${p.date}</span>
          </div>
          ${p.image ? `<img src="${p.image}" alt="Social Post" class="post-image" />` : ''}
          <div class="post-content">
            <p class="post-caption">${p.caption}</p>
          </div>
          <div class="post-footer">
            <a href="${p.url}" target="_blank" class="btn btn-outline btn-full btn-sm">
              View on ${p.platformName} <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </div>
        </article>
      `).join('');
    }

    // Re-bind modal triggers
    document.querySelectorAll('.open-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-type');
        const id = btn.getAttribute('data-id');
        openDynamicModal(type, id);
      });
    });

    setupPostFilters();
  }

  // Social Post Filter Setup
  function setupPostFilters() {
    const controls = document.getElementById('post-filter-controls');
    const grid = document.getElementById('posts-grid');
    if (!controls || !grid) return;

    const filterBtns = controls.querySelectorAll('.filter-btn');
    const cards = grid.querySelectorAll('.post-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-filter');
        cards.forEach(card => {
          const cat = card.getAttribute('data-category');
          if (val === 'all' || cat === val) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Open Dynamic Modal Reader
  function openDynamicModal(type, id) {
    const list = state.caseStudies;
    const item = list.find(x => x.id === id);
    if (!item) return;

    document.getElementById('modal-badge').textContent = item.badge || item.categoryName;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-meta').textContent = item.meta || '';
    document.getElementById('modal-body').innerHTML = (item.image ? `<img src="${item.image}" alt="${item.title}" style="width:100%; max-height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 16px;" />` : '') + (item.body || '');

    const modal = document.getElementById('content-modal');
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }

  // Close Reader Modal
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCloseFooterBtn = document.getElementById('modal-close-footer-btn');
  const contentModal = document.getElementById('content-modal');

  function closeReaderModal() {
    if (contentModal) {
      contentModal.classList.remove('active');
      contentModal.setAttribute('aria-hidden', 'true');
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeReaderModal);
  if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeReaderModal);

  // Render Initial Website DOM
  renderWebsiteDOM();

  // ==========================================
  // --- 4. TOP BLUE SCROLL PROGRESS LINE ---
  // ==========================================
  const cardDeckContainer = document.getElementById('card-deck-container');
  const progressLine = document.getElementById('nav-scroll-progress-line');

  function updateScrollProgress() {
    if (!cardDeckContainer || !progressLine) return;
    const scrollTop = cardDeckContainer.scrollTop;
    const scrollHeight = cardDeckContainer.scrollHeight - cardDeckContainer.clientHeight;
    if (scrollHeight > 0) {
      const progressPercent = Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100));
      progressLine.style.width = `${progressPercent}%`;
    }
  }

  if (cardDeckContainer) {
    cardDeckContainer.addEventListener('scroll', updateScrollProgress, { passive: true });
  }

  // ==========================================
  // --- 5. CARD DECK SCROLL SPY & SMART ARROWS ---
  // ==========================================
  const sectionCards = document.querySelectorAll('.section-card');
  const navLinks = document.querySelectorAll('.nav-link');
  const dotItems = document.querySelectorAll('.dot-item');
  const sectionIds = ['hero', 'about', 'education', 'skills', 'experience', 'case-studies', 'posts', 'contact'];
  let currentSectionIdx = 0;

  function updateSideNavArrowStates() {
    const upBtn = document.getElementById('side-nav-up-btn');
    const downBtn = document.getElementById('side-nav-down-btn');

    // 1. Hide Up Arrow when at the top (Hero section)
    if (upBtn) {
      if (currentSectionIdx === 0) {
        upBtn.style.opacity = '0';
        upBtn.style.pointerEvents = 'none';
        upBtn.style.transform = 'scale(0.5)';
      } else {
        upBtn.style.opacity = '1';
        upBtn.style.pointerEvents = 'auto';
        upBtn.style.transform = 'scale(1)';
      }
    }

    // 2. Change Down Arrow to "Jump to Top" at the end of the page (Contact section)
    if (downBtn) {
      const icon = downBtn.querySelector('i');
      if (currentSectionIdx === sectionIds.length - 1) {
        downBtn.title = "Jump to Top";
        downBtn.setAttribute('aria-label', "Jump to Top");
        if (icon) icon.className = "fa-solid fa-angles-up";
      } else {
        downBtn.title = "Next Section (Scroll Down)";
        downBtn.setAttribute('aria-label', "Scroll Down");
        if (icon) icon.className = "fa-solid fa-chevron-down";
      }
    }
  }

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        currentSectionIdx = sectionIds.indexOf(activeId);
        navLinks.forEach(l => { l.classList.remove('active'); if (l.getAttribute('href') === `#${activeId}`) l.classList.add('active'); });
        dotItems.forEach(d => { d.classList.remove('active'); if (d.getAttribute('href') === `#${activeId}`) d.classList.add('active'); });
        updateSideNavArrowStates();
        updateScrollProgress();
      }
    });
  }, { root: cardDeckContainer || null, threshold: 0.5 });

  sectionCards.forEach(card => cardObserver.observe(card));

  // Up Arrow Controller
  const upBtn = document.getElementById('side-nav-up-btn');
  if (upBtn) {
    upBtn.addEventListener('click', () => {
      if (currentSectionIdx > 0) {
        const targetSec = document.getElementById(sectionIds[currentSectionIdx - 1]);
        if (targetSec) targetSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Down Arrow / Jump to Top Controller
  const downBtn = document.getElementById('side-nav-down-btn');
  if (downBtn) {
    downBtn.addEventListener('click', () => {
      if (currentSectionIdx === sectionIds.length - 1) {
        const heroSec = document.getElementById('hero');
        if (heroSec) heroSec.scrollIntoView({ behavior: 'smooth' });
      } else if (currentSectionIdx < sectionIds.length - 1) {
        const targetSec = document.getElementById(sectionIds[currentSectionIdx + 1]);
        if (targetSec) targetSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Initialize progress and arrow states on load
  updateSideNavArrowStates();
  updateScrollProgress();

  // --- 3D VOICE ARTIST ---
  const voicePlayBtn = document.getElementById('voice-play-btn');
  const avatarSphere = document.getElementById('avatar-3d-sphere');
  let synth = window.speechSynthesis;

  if (voicePlayBtn) {
    voicePlayBtn.addEventListener('click', () => {
      if (!synth) return;
      if (synth.speaking) {
        synth.cancel();
        if (avatarSphere) avatarSphere.classList.remove('speaking');
      } else {
        const utt = new SpeechSynthesisUtterance("Welcome to Shubam Koundel's portfolio. Shubam is an Associate Consultant in Marketing and SEO Specialist with over 3 years of experience.");
        utt.onstart = () => { if (avatarSphere) avatarSphere.classList.add('speaking'); };
        utt.onend = () => { if (avatarSphere) avatarSphere.classList.remove('speaking'); };
        synth.speak(utt);
      }
    });
  }
});
