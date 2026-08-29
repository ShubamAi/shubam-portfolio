/**
 * Admin Panel JavaScript Module - Shubam Koundel Portfolio
 * Handles authentication, 30-Second Access Denied Pop-Up Modal lockout timer,
 * Pop-Up Editor Modal system with Case Study Image URL input, and real-time localStorage syncing.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Default Portfolio State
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
  let failedAttempts = 0;
  let isLockoutActive = false;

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

  function saveCMSState() {
    localStorage.setItem('shubam_portfolio_full_cms', JSON.stringify(state));
  }

  // Auth UI Controls
  const loginView = document.getElementById('admin-login-view');
  const forgotView = document.getElementById('admin-forgot-view');
  const dashboardView = document.getElementById('admin-dashboard-view');
  const loginForm = document.getElementById('admin-login-form');
  const pinInput = document.getElementById('admin-pin-input');
  const loginSubmitBtn = document.getElementById('admin-login-submit-btn');
  const loginStatus = document.getElementById('admin-login-status');
  const forgotLink = document.getElementById('forgot-pin-link');
  const backToLoginLink = document.getElementById('back-to-login-link');
  const forgotForm = document.getElementById('admin-forgot-form');
  const forgotEmailInput = document.getElementById('forgot-email-input');
  const newPinInput = document.getElementById('new-pin-input');
  const forgotStatus = document.getElementById('forgot-status-msg');
  const logoutBtn = document.getElementById('admin-logout-btn');

  // Denied Modal Controls
  const accessDeniedModal = document.getElementById('access-denied-modal');
  const lockoutCountdownText = document.getElementById('lockout-countdown-text');

  let isLoggedIn = sessionStorage.getItem('shubam_admin_logged_in') === 'true';

  function renderAuthViews() {
    if (isLoggedIn) {
      if (loginView) loginView.style.display = 'none';
      if (forgotView) forgotView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'block';
      updateSummaryHeaders();
      renderAllSummaries();
    } else {
      if (loginView) loginView.style.display = 'block';
      if (forgotView) forgotView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
    }
  }

  // 30-SECOND LOCKOUT FUNCTION
  function trigger30sLockout() {
    isLockoutActive = true;
    if (pinInput) pinInput.disabled = true;
    if (loginSubmitBtn) loginSubmitBtn.disabled = true;
    if (accessDeniedModal) accessDeniedModal.classList.add('active');

    let secondsLeft = 30;
    if (lockoutCountdownText) lockoutCountdownText.textContent = `Access Locked: ${secondsLeft}s remaining`;

    const timer = setInterval(() => {
      secondsLeft--;
      if (lockoutCountdownText) lockoutCountdownText.textContent = `Access Locked: ${secondsLeft}s remaining`;

      if (secondsLeft <= 0) {
        clearInterval(timer);
        isLockoutActive = false;
        failedAttempts = 0;
        if (pinInput) { pinInput.disabled = false; pinInput.value = ''; }
        if (loginSubmitBtn) loginSubmitBtn.disabled = false;
        if (accessDeniedModal) accessDeniedModal.classList.remove('active');
        if (loginStatus) { loginStatus.className = "form-status-msg"; loginStatus.textContent = ''; }
      }
    }, 1000);
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isLockoutActive) return;

      const enteredPin = pinInput.value.trim();
      const actualPin = state.profile.pin || "1234";

      if (enteredPin === actualPin) {
        failedAttempts = 0;
        isLoggedIn = true;
        sessionStorage.setItem('shubam_admin_logged_in', 'true');
        loginStatus.className = "form-status-msg success";
        loginStatus.textContent = "Access Granted! Opening Control Center...";
        setTimeout(() => {
          loginStatus.textContent = '';
          pinInput.value = '';
          renderAuthViews();
        }, 400);
      } else {
        failedAttempts++;
        if (failedAttempts >= 3) {
          trigger30sLockout();
        } else {
          loginStatus.className = "form-status-msg error";
          loginStatus.textContent = `Incorrect Security PIN. (${3 - failedAttempts} attempt(s) remaining before 30-second security lockout)`;
        }
      }
    });
  }

  if (forgotLink) {
    forgotLink.addEventListener('click', () => {
      loginView.style.display = 'none';
      forgotView.style.display = 'block';
    });
  }
  if (backToLoginLink) {
    backToLoginLink.addEventListener('click', () => {
      forgotView.style.display = 'none';
      loginView.style.display = 'block';
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = forgotEmailInput.value.trim();
      const newPin = newPinInput.value.trim();

      if (email.toLowerCase() === state.profile.email.toLowerCase()) {
        state.profile.pin = newPin;
        saveCMSState();
        failedAttempts = 0;
        forgotStatus.className = "form-status-msg success";
        forgotStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Security PIN updated in real-time! Log in now.`;
        setTimeout(() => {
          forgotView.style.display = 'none';
          loginView.style.display = 'block';
          forgotStatus.textContent = '';
        }, 1500);
      } else {
        forgotStatus.className = "form-status-msg error";
        forgotStatus.textContent = `Invalid recovery email address.`;
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      isLoggedIn = false;
      sessionStorage.removeItem('shubam_admin_logged_in');
      renderAuthViews();
    });
  }

  // Navigation Tabs Switcher
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const tabPanes = document.querySelectorAll('.admin-tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const pane = document.getElementById(targetId);
      if (pane) pane.classList.add('active');
      renderAllSummaries();
    });
  });

  function updateSummaryHeaders() {
    const sumName = document.getElementById('sum-hero-name');
    const sumRole = document.getElementById('sum-hero-role');
    if (sumName) sumName.textContent = state.profile.name;
    if (sumRole) sumRole.textContent = state.profile.title;
  }

  // RENDER SUMMARY LIST CARDS FOR ALL SECTIONS
  function renderAllSummaries() {
    updateSummaryHeaders();

    // 1. Skills Summary
    const skillsList = document.getElementById('cms-skills-summary-list');
    if (skillsList) {
      skillsList.innerHTML = state.skills.map((cat, idx) => `
        <div class="cms-summary-card">
          <div class="cms-summary-info">
            <span class="cms-summary-title"><i class="${cat.icon}"></i> ${cat.title}</span>
            <span class="cms-summary-meta">${cat.items ? `${cat.items.length} Sub-Skills Rating Items` : `${(cat.tags || []).length} Tools Tags`}</span>
          </div>
          <div class="cms-summary-actions">
            <button class="btn btn-primary btn-sm" onclick="openPopupEditor('skill', ${idx})"><i class="fa-solid fa-pen-to-square"></i> Pop-Up Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteSkillCat(${idx})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }

    // 2. Experience Summary
    const expList = document.getElementById('cms-exp-summary-list');
    if (expList) {
      expList.innerHTML = state.experiences.map((exp, idx) => `
        <div class="cms-summary-card">
          <div class="cms-summary-info">
            <span class="cms-summary-title"><i class="fa-solid fa-briefcase"></i> ${exp.role}</span>
            <span class="cms-summary-meta">${exp.company} • ${exp.date}</span>
          </div>
          <div class="cms-summary-actions">
            <button class="btn btn-primary btn-sm" onclick="openPopupEditor('exp', ${idx})"><i class="fa-solid fa-pen-to-square"></i> Pop-Up Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteExperience(${idx})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }

    // 3. Case Studies Summary (Includes Cover Image Indicator)
    const casesList = document.getElementById('cms-cases-summary-list');
    if (casesList) {
      casesList.innerHTML = state.caseStudies.map((c, idx) => `
        <div class="cms-summary-card">
          <div class="cms-summary-info">
            <span class="cms-summary-title"><i class="${c.icon}"></i> ${c.title}</span>
            <span class="cms-summary-meta">${c.company} • ${c.categoryName} ${c.image ? '• 🖼️ Image Attached' : ''}</span>
          </div>
          <div class="cms-summary-actions">
            <button class="btn btn-primary btn-sm" onclick="openPopupEditor('case', ${idx})"><i class="fa-solid fa-pen-to-square"></i> Pop-Up Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteCaseStudy(${idx})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }

    // 4. Social Posts Summary
    const postsList = document.getElementById('cms-posts-summary-list');
    if (postsList) {
      postsList.innerHTML = state.posts.map((p, idx) => `
        <div class="cms-summary-card">
          <div class="cms-summary-info">
            <span class="cms-summary-title"><i class="${p.icon}"></i> ${p.platformName} Post (${p.date})</span>
            <span class="cms-summary-meta">${p.caption.substring(0, 70)}...</span>
          </div>
          <div class="cms-summary-actions">
            <button class="btn btn-primary btn-sm" onclick="openPopupEditor('post', ${idx})"><i class="fa-solid fa-pen-to-square"></i> Pop-Up Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deletePost(${idx})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }

    // 5. Contact Badges Summary
    const socialsList = document.getElementById('cms-socials-summary-list');
    if (socialsList) {
      socialsList.innerHTML = state.socials.map((s, idx) => `
        <div class="cms-summary-card">
          <div class="cms-summary-info">
            <span class="cms-summary-title"><i class="${s.icon}"></i> ${s.platform}</span>
            <span class="cms-summary-meta">${s.url}</span>
          </div>
          <div class="cms-summary-actions">
            <button class="btn btn-primary btn-sm" onclick="openPopupEditor('social', ${idx})"><i class="fa-solid fa-pen-to-square"></i> Pop-Up Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteSocial(${idx})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }
  }

  // POP-UP EDITOR MODAL ENGINE
  const popupOverlay = document.getElementById('edit-popup-modal');
  const popupTitle = document.getElementById('edit-popup-title');
  const popupBody = document.getElementById('edit-popup-body');
  const popupForm = document.getElementById('edit-popup-form');
  const popupCloseBtn = document.getElementById('edit-popup-close-btn');
  const popupCancelBtn = document.getElementById('edit-popup-cancel-btn');

  let currentEditContext = { type: null, index: null };

  function closePopupModal() {
    if (popupOverlay) popupOverlay.classList.remove('active');
  }

  if (popupCloseBtn) popupCloseBtn.addEventListener('click', closePopupModal);
  if (popupCancelBtn) popupCancelBtn.addEventListener('click', closePopupModal);

  window.openPopupEditor = (type, index = null) => {
    currentEditContext = { type, index };
    popupBody.innerHTML = '';

    if (type === 'hero') {
      popupTitle.innerHTML = `<i class="fa-solid fa-house"></i> Edit Hero & Profile Info`;
      popupBody.innerHTML = `
        <div class="form-row">
          <div class="form-group"><label>Full Display Name</label><input type="text" id="pop-hero-name" value="${state.profile.name}" required /></div>
          <div class="form-group"><label>Professional Role Title</label><input type="text" id="pop-hero-title" value="${state.profile.title}" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Location & Work Mode</label><input type="text" id="pop-hero-loc" value="${state.profile.location}" required /></div>
          <div class="form-group"><label>Primary Email Address</label><input type="email" id="pop-hero-email" value="${state.profile.email}" required /></div>
        </div>
        <div class="form-group"><label>Hero Subtitle Pitch Summary</label><textarea id="pop-hero-sub" rows="4" required>${state.profile.subtitle}</textarea></div>
      `;
    } else if (type === 'about') {
      popupTitle.innerHTML = `<i class="fa-solid fa-user-gear"></i> Edit About Me Bio`;
      popupBody.innerHTML = `
        <div class="form-group"><label>Bio Paragraph 1 (Degrees Summary)</label><textarea id="pop-bio-1" rows="3" required>${state.profile.bio1}</textarea></div>
        <div class="form-group"><label>Bio Paragraph 2 (Career Summary)</label><textarea id="pop-bio-2" rows="3" required>${state.profile.bio2}</textarea></div>
      `;
    } else if (type === 'education') {
      popupTitle.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> Edit Educational Degrees`;
      const edu = state.education;
      popupBody.innerHTML = `
        <h4 style="color: var(--accent-cyan); font-size: 0.9rem;">Master Degree (MCA)</h4>
        <div class="form-row">
          <div class="form-group"><label>Degree Title</label><input type="text" id="pop-mca-title" value="${edu.mcaTitle}" required /></div>
          <div class="form-group"><label>Year Range</label><input type="text" id="pop-mca-year" value="${edu.mcaYear}" required /></div>
        </div>
        <div class="form-group"><label>Institution</label><input type="text" id="pop-mca-inst" value="${edu.mcaInst}" required /></div>
        <div class="form-group"><label>Description</label><textarea id="pop-mca-desc" rows="2" required>${edu.mcaDesc}</textarea></div>

        <h4 style="color: var(--accent-cyan); font-size: 0.9rem; margin-top: 10px;">Bachelor Degree (BCA)</h4>
        <div class="form-row">
          <div class="form-group"><label>Degree Title</label><input type="text" id="pop-bca-title" value="${edu.bcaTitle}" required /></div>
          <div class="form-group"><label>Year Range</label><input type="text" id="pop-bca-year" value="${edu.bcaYear}" required /></div>
        </div>
        <div class="form-group"><label>Institution</label><input type="text" id="pop-bca-inst" value="${edu.bcaInst}" required /></div>
        <div class="form-group"><label>Description</label><textarea id="pop-bca-desc" rows="2" required>${edu.bcaDesc}</textarea></div>
      `;
    } else if (type === 'skill') {
      const cat = state.skills[index];
      popupTitle.innerHTML = `<i class="${cat.icon}"></i> Edit Skill Category`;
      popupBody.innerHTML = `
        <div class="form-row">
          <div class="form-group"><label>Category Title</label><input type="text" id="pop-skill-title" value="${cat.title}" required /></div>
          <div class="form-group"><label>Icon Class (FontAwesome)</label><input type="text" id="pop-skill-icon" value="${cat.icon}" required /></div>
        </div>
        ${cat.items ? `
          <label style="font-size: 0.85rem; font-weight: 600; color: var(--accent-secondary);">Sub-Skills & Level Ratings</label>
          <div id="pop-skill-items-container" style="display: flex; flex-direction: column; gap: 8px;">
            ${cat.items.map((item, iIdx) => `
              <div class="form-row" style="align-items: center; background: var(--bg-primary); padding: 8px; border-radius: 6px;">
                <input type="text" class="pop-subskill-name" value="${item.name}" required />
                <input type="number" min="0" max="100" class="pop-subskill-level" value="${item.level}" required />
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="form-group">
            <label>Tools & Workflows Tags (comma separated)</label>
            <input type="text" id="pop-skill-tags" value="${(cat.tags || []).join(', ')}" required />
          </div>
        `}
      `;
    } else if (type === 'exp') {
      const exp = state.experiences[index];
      popupTitle.innerHTML = `<i class="fa-solid fa-briefcase"></i> Edit Work Experience`;
      popupBody.innerHTML = `
        <div class="form-row">
          <div class="form-group"><label>Job Role Title</label><input type="text" id="pop-exp-role" value="${exp.role}" required /></div>
          <div class="form-group"><label>Company Name</label><input type="text" id="pop-exp-company" value="${exp.company}" required /></div>
        </div>
        <div class="form-group"><label>Date Range</label><input type="text" id="pop-exp-date" value="${exp.date}" required /></div>
        <div class="form-group"><label>Key Duties (one per line)</label><textarea id="pop-exp-duties" rows="4" required>${exp.duties.join('\n')}</textarea></div>
      `;
    } else if (type === 'case') {
      const c = state.caseStudies[index];
      popupTitle.innerHTML = `<i class="${c.icon}"></i> Edit Case Study`;
      popupBody.innerHTML = `
        <div class="form-row">
          <div class="form-group"><label>Case Title</label><input type="text" id="pop-case-title" value="${c.title}" required /></div>
          <div class="form-group"><label>Company Name</label><input type="text" id="pop-case-company" value="${c.company}" required /></div>
        </div>
        <div class="form-group">
          <label>Case Study Cover Image URL</label>
          <input type="text" id="pop-case-image" value="${c.image || ''}" placeholder="https://images.unsplash.com/photo-..." />
        </div>
        <div class="form-group"><label>Excerpt Summary</label><textarea id="pop-case-excerpt" rows="2" required>${c.excerpt}</textarea></div>
        <div class="form-row">
          <div class="form-group"><label>Metric 1 (Value & Label)</label><input type="text" id="pop-case-m1v" value="${c.m1Val}" /><input type="text" id="pop-case-m1l" value="${c.m1Lbl}" style="margin-top:4px;" /></div>
          <div class="form-group"><label>Metric 2 (Value & Label)</label><input type="text" id="pop-case-m2v" value="${c.m2Val}" /><input type="text" id="pop-case-m2l" value="${c.m2Lbl}" style="margin-top:4px;" /></div>
        </div>
      `;
    } else if (type === 'post') {
      const p = state.posts[index];
      popupTitle.innerHTML = `<i class="${p.icon}"></i> Edit Social Post`;
      popupBody.innerHTML = `
        <div class="form-row">
          <div class="form-group">
            <label>Platform</label>
            <select id="pop-post-platform">
              <option value="linkedin" ${p.platform === 'linkedin' ? 'selected' : ''}>LinkedIn</option>
              <option value="instagram" ${p.platform === 'instagram' ? 'selected' : ''}>Instagram</option>
            </select>
          </div>
          <div class="form-group"><label>Post Date</label><input type="text" id="pop-post-date" value="${p.date}" required /></div>
        </div>
        <div class="form-group"><label>Caption Text</label><textarea id="pop-post-caption" rows="3" required>${p.caption}</textarea></div>
        <div class="form-row">
          <div class="form-group"><label>Image URL</label><input type="text" id="pop-post-image" value="${p.image || ''}" /></div>
          <div class="form-group"><label>Direct Link</label><input type="text" id="pop-post-url" value="${p.url}" required /></div>
        </div>
      `;
    } else if (type === 'social') {
      const s = state.socials[index];
      popupTitle.innerHTML = `<i class="${s.icon}"></i> Edit Contact Social Badge`;
      popupBody.innerHTML = `
        <div class="form-row">
          <div class="form-group"><label>Platform Name</label><input type="text" id="pop-soc-platform" value="${s.platform}" required /></div>
          <div class="form-group"><label>Icon Class (FontAwesome)</label><input type="text" id="pop-soc-icon" value="${s.icon}" required /></div>
        </div>
        <div class="form-group"><label>Link / Action URL</label><input type="text" id="pop-soc-url" value="${s.url}" required /></div>
      `;
    }

    if (popupOverlay) popupOverlay.classList.add('active');
  };

  // Submit Pop-Up Editor Form
  if (popupForm) {
    popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { type, index } = currentEditContext;

      if (type === 'hero') {
        state.profile.name = document.getElementById('pop-hero-name').value.trim();
        state.profile.title = document.getElementById('pop-hero-title').value.trim();
        state.profile.location = document.getElementById('pop-hero-loc').value.trim();
        state.profile.email = document.getElementById('pop-hero-email').value.trim();
        state.profile.subtitle = document.getElementById('pop-hero-sub').value.trim();
      } else if (type === 'about') {
        state.profile.bio1 = document.getElementById('pop-bio-1').value.trim();
        state.profile.bio2 = document.getElementById('pop-bio-2').value.trim();
      } else if (type === 'education') {
        state.education.mcaTitle = document.getElementById('pop-mca-title').value.trim();
        state.education.mcaYear = document.getElementById('pop-mca-year').value.trim();
        state.education.mcaInst = document.getElementById('pop-mca-inst').value.trim();
        state.education.mcaDesc = document.getElementById('pop-mca-desc').value.trim();
        state.education.bcaTitle = document.getElementById('pop-bca-title').value.trim();
        state.education.bcaYear = document.getElementById('pop-bca-year').value.trim();
        state.education.bcaInst = document.getElementById('pop-bca-inst').value.trim();
        state.education.bcaDesc = document.getElementById('pop-bca-desc').value.trim();
      } else if (type === 'skill') {
        const cat = state.skills[index];
        cat.title = document.getElementById('pop-skill-title').value.trim();
        cat.icon = document.getElementById('pop-skill-icon').value.trim();
        if (cat.items) {
          const names = document.querySelectorAll('.pop-subskill-name');
          const levels = document.querySelectorAll('.pop-subskill-level');
          cat.items = Array.from(names).map((el, i) => ({
            name: el.value.trim(),
            level: parseInt(levels[i].value) || 80
          }));
        } else {
          const tagsVal = document.getElementById('pop-skill-tags').value;
          cat.tags = tagsVal.split(',').map(t => t.trim()).filter(t => t.length > 0);
        }
      } else if (type === 'exp') {
        const exp = state.experiences[index];
        exp.role = document.getElementById('pop-exp-role').value.trim();
        exp.company = document.getElementById('pop-exp-company').value.trim();
        exp.date = document.getElementById('pop-exp-date').value.trim();
        exp.duties = document.getElementById('pop-exp-duties').value.split('\n').filter(d => d.trim().length > 0);
      } else if (type === 'case') {
        const c = state.caseStudies[index];
        c.title = document.getElementById('pop-case-title').value.trim();
        c.company = document.getElementById('pop-case-company').value.trim();
        c.image = document.getElementById('pop-case-image').value.trim();
        c.excerpt = document.getElementById('pop-case-excerpt').value.trim();
        c.m1Val = document.getElementById('pop-case-m1v').value.trim();
        c.m1Lbl = document.getElementById('pop-case-m1l').value.trim();
        c.m2Val = document.getElementById('pop-case-m2v').value.trim();
        c.m2Lbl = document.getElementById('pop-case-m2l').value.trim();
      } else if (type === 'post') {
        const p = state.posts[index];
        p.platform = document.getElementById('pop-post-platform').value;
        p.platformName = p.platform === 'linkedin' ? 'LinkedIn' : 'Instagram';
        p.icon = p.platform === 'linkedin' ? 'fa-brands fa-linkedin' : 'fa-brands fa-instagram';
        p.date = document.getElementById('pop-post-date').value.trim();
        p.caption = document.getElementById('pop-post-caption').value.trim();
        p.image = document.getElementById('pop-post-image').value.trim();
        p.url = document.getElementById('pop-post-url').value.trim();
      } else if (type === 'social') {
        const s = state.socials[index];
        s.platform = document.getElementById('pop-soc-platform').value.trim();
        s.icon = document.getElementById('pop-soc-icon').value.trim();
        s.url = document.getElementById('pop-soc-url').value.trim();
      }

      saveCMSState();
      closePopupModal();
      renderAllSummaries();
    });
  }

  // Deletion Actions
  window.deleteSkillCat = (idx) => { if (confirm('Delete this skill category?')) { state.skills.splice(idx, 1); saveCMSState(); renderAllSummaries(); } };
  window.deleteExperience = (idx) => { if (confirm('Delete this work experience role?')) { state.experiences.splice(idx, 1); saveCMSState(); renderAllSummaries(); } };
  window.deleteCaseStudy = (idx) => { if (confirm('Delete this case study?')) { state.caseStudies.splice(idx, 1); saveCMSState(); renderAllSummaries(); } };
  window.deletePost = (idx) => { if (confirm('Delete this social post?')) { state.posts.splice(idx, 1); saveCMSState(); renderAllSummaries(); } };
  window.deleteSocial = (idx) => { if (confirm('Delete this contact badge?')) { state.socials.splice(idx, 1); saveCMSState(); renderAllSummaries(); } };

  // Add New Item Actions
  const addSocialBtn = document.getElementById('add-social-btn');
  if (addSocialBtn) {
    addSocialBtn.addEventListener('click', () => {
      state.socials.push({ id: `soc-${Date.now()}`, platform: "New Social Badge", icon: "fa-solid fa-link", url: "https://example.com" });
      saveCMSState();
      renderAllSummaries();
      openPopupEditor('social', state.socials.length - 1);
    });
  }

  const addSkillBtn = document.getElementById('add-skill-btn');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      state.skills.push({ id: `cat-${Date.now()}`, title: "New Skill Category", icon: "fa-solid fa-bolt", items: [{ name: "New Skill", level: 85 }] });
      saveCMSState();
      renderAllSummaries();
      openPopupEditor('skill', state.skills.length - 1);
    });
  }

  const addExpBtn = document.getElementById('add-exp-btn');
  if (addExpBtn) {
    addExpBtn.addEventListener('click', () => {
      state.experiences.unshift({ id: `exp-${Date.now()}`, role: "New Role Title", company: "Company Name", date: "2026", duties: ["Responsibility 1"] });
      saveCMSState();
      renderAllSummaries();
      openPopupEditor('exp', 0);
    });
  }

  const addCaseBtn = document.getElementById('add-case-btn');
  if (addCaseBtn) {
    addCaseBtn.addEventListener('click', () => {
      state.caseStudies.unshift({ id: `case-${Date.now()}`, category: "automation", categoryName: "AI & Automation", icon: "fa-solid fa-robot", company: "Oodles Technologies", title: "New AI Case Study", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80", excerpt: "Case study excerpt description.", m1Val: "+50%", m1Lbl: "Metric", m2Val: "100%", m2Lbl: "Success" });
      saveCMSState();
      renderAllSummaries();
      openPopupEditor('case', 0);
    });
  }

  const addPostBtn = document.getElementById('add-post-btn');
  if (addPostBtn) {
    addPostBtn.addEventListener('click', () => {
      state.posts.unshift({ id: `post-${Date.now()}`, platform: "linkedin", platformName: "LinkedIn", icon: "fa-brands fa-linkedin", date: "August 2026", caption: "New social post caption.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80", url: "https://linkedin.com" });
      saveCMSState();
      renderAllSummaries();
      openPopupEditor('post', 0);
    });
  }

  const resetAllBtn = document.getElementById('reset-all-data-btn');
  if (resetAllBtn) {
    resetAllBtn.addEventListener('click', () => {
      if (confirm('Reset all portfolio content back to default values?')) {
        localStorage.removeItem('shubam_portfolio_full_cms');
        state = defaultState;
        saveCMSState();
        location.reload();
      }
    });
  }

  renderAuthViews();
});
