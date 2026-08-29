import"./style-D2Fep9YH.js";document.addEventListener("DOMContentLoaded",()=>{const E=document.getElementById("theme-toggle-btn"),I=document.getElementById("theme-icon");function j(){const t=localStorage.getItem("shubam_portfolio_theme")||"dark";document.documentElement.setAttribute("data-theme",t),A(t)}function A(t){I&&(I.className=t==="light"?"fa-solid fa-moon":"fa-solid fa-sun")}E&&E.addEventListener("click",()=>{const a=(document.documentElement.getAttribute("data-theme")||"dark")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",a),localStorage.setItem("shubam_portfolio_theme",a),A(a)}),j();const S=document.getElementById("mobile-toggle"),k=document.getElementById("nav-menu");S&&k&&S.addEventListener("click",()=>{k.classList.toggle("active")});const l={profile:{name:"Shubam Koundel",title:"Associate Consultant - Marketing",subtitle:"Marketing Consultant & SEO Specialist with 3+ years of experience managing client communication, cross-functional teams, technical SEO audits, AI GEO/AEO schema optimization, and workflow automation.",email:"subhamkoundel2050@gmail.com",phone:"+91 96504 49216",location:"Remote / India",pin:"1234",bio1:"I hold a Master of Computer Applications (MCA) from Ramaiah Institute of Technology, Bangalore and a Bachelor of Computer Applications (BCA) from Bharati Vidyapeeth Deemed University, Delhi.",bio2:"With over 3+ years of experience across client communication, SEO audits, AI GEO/AEO optimization, and marketing operations at Oodles Technologies and Rnf Technologies, I excel at coordinating between clients, content creators, designers, and developers to ensure on-time project delivery."},education:{mcaTitle:"Master of Computer Applications (MCA)",mcaYear:"2019 – 2022",mcaInst:"Ramaiah Institute of Technology, Bangalore",mcaDesc:"Advanced software engineering, database architectures, system analysis, and cloud computing.",bcaTitle:"Bachelor of Computer Applications (BCA)",bcaYear:"2016 – 2019",bcaInst:"Bharati Vidyapeeth Deemed University, Delhi",bcaDesc:"Core foundation in programming, database systems, web technologies, and IT operations."},socials:[{id:"soc-1",platform:"Email",icon:"fa-solid fa-envelope",url:"mailto:subhamkoundel2050@gmail.com"},{id:"soc-2",platform:"Call Direct",icon:"fa-solid fa-phone",url:"tel:+919650449216"},{id:"soc-3",platform:"Instagram",icon:"fa-brands fa-instagram",url:"https://instagram.com"},{id:"soc-4",platform:"LinkedIn",icon:"fa-brands fa-linkedin",url:"https://linkedin.com"},{id:"soc-5",platform:"GitHub",icon:"fa-brands fa-github",url:"https://github.com"}],skills:[{id:"cat-1",title:"Marketing & SEO",icon:"fa-solid fa-chart-pie",items:[{name:"SEO & AI GEO/AEO Optimization",level:96},{name:"Google Analytics & Search Console",level:92},{name:"Performance Reporting & Metrics",level:90},{name:"Outreach Partner Management",level:88}]},{id:"cat-2",title:"Client & Operations",icon:"fa-solid fa-people-group",items:[{name:"Stakeholder Communication",level:96},{name:"Cross-Functional Coordination",level:94},{name:"Ticket Ownership & Tracking",level:92},{name:"Quality Assurance & Review",level:90}]},{id:"cat-3",title:"Tools & Workflows",icon:"fa-solid fa-screwdriver-wrench",tags:["AI GEO / AEO Optimization","Schema Markup (JSON-LD)","LLM Crawl Efficiency","Google Analytics","Google Search Console","AI Audit Tools","MS Excel","Task Tracking CRM","HTML5 & CSS3","JavaScript"]}],experiences:[{id:"exp-1",role:"Associate Consultant – Marketing",company:"Oodles Technologies Pvt. Ltd.",date:"Aug 2025 – Present",duties:["Served as primary point of contact between clients and internal content, design, and development teams across 3–5 concurrent projects.","Implemented AI GEO/AEO schema optimization tied to key landing pages, improving crawling efficiency for AI LLMs and search robots.","Maintained detailed documentation and tracked timelines in Excel to ensure accurate follow-up and on-time project delivery.","Automated reporting and audit workflows with AI-powered tools, improving turnaround time."]},{id:"exp-2",role:"SEO Executive",company:"Rnf Technologies Pvt. Ltd.",date:"Aug 2023 – Jul 2025",duties:["Managed day-to-day client communication, providing timely updates on project status and organic search performance.","Conducted technical website SEO audits to identify crawl issues, indexation bottlenecks, and metadata gaps.","Coordinated with outreach partners and internal squads to execute campaigns without missing deadlines.","Monitored Search Console metrics and translated data into actionable client insights."]}],caseStudies:[{id:"case-geo-1",category:"automation",categoryName:"AI GEO/AEO & Automation",icon:"fa-solid fa-robot",company:"Oodles Technologies",title:"Generative Engine Optimization (GEO/AEO) & Schema Crawl Efficiency",excerpt:"Implementing structured JSON-LD schemas tied to key pages to optimize web crawling efficiency for AI LLMs and search robots.",image:"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",m1Val:"+75%",m1Lbl:"LLM Crawl",m2Val:"100%",m2Lbl:"Schema Valid",m3Val:"Key Pages",m3Lbl:"Tied & Indexed",badge:"AI GEO/AEO & Schema Case Study",meta:"Author: Shubam Koundel • Company: Oodles Technologies",body:"<h4>Executive Summary</h4><p>At Oodles Technologies, traditional SEO was expanded into Generative Engine Optimization (GEO/AEO) to ensure that AI search engines (Perplexity, ChatGPT, Gemini, Copilot) and search crawlers efficiently index key business pages.</p>"},{id:"case-1",category:"automation",categoryName:"AI & Automation",icon:"fa-solid fa-robot",company:"Oodles Technologies",title:"AI-Powered Marketing Audit & Reporting Automation",excerpt:"Designing an automated reporting framework using AI tools to streamline weekly audit generation for multi-client accounts.",image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",m1Val:"-60%",m1Lbl:"Audit Time",m2Val:"100%",m2Lbl:"Consistency",m3Val:"5+",m3Lbl:"Projects Sync",badge:"AI & Process Automation Case Study",meta:"Author: Shubam Koundel • Company: Oodles Technologies",body:"<h4>Executive Summary</h4><p>At Oodles Technologies, managing 3–5 concurrent marketing projects required significant manual spreadsheet compilation for weekly client audits.</p>"},{id:"case-2",category:"seo",categoryName:"SEO & Audits",icon:"fa-solid fa-magnifying-glass-chart",company:"Rnf Technologies",title:"Organic Search Performance & Technical SEO Overhaul",excerpt:"Identifying crawl errors, indexation bottlenecks, and content gaps across client websites to drive organic traffic growth.",image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",m1Val:"+45%",m1Lbl:"Organic Traffic",m2Val:"0",m2Lbl:"Repeat Errors",m3Val:"Weekly",m3Lbl:"Client Sync",badge:"SEO & Technical Audits Case Study",meta:"Author: Shubam Koundel • Company: Rnf Technologies",body:"<h4>Executive Summary</h4><p>A comprehensive SEO audit project fixing technical crawl errors and metadata deficiencies.</p>"}],posts:[{id:"post-1",platform:"linkedin",platformName:"LinkedIn",icon:"fa-brands fa-linkedin",date:"August 2026",caption:"Optimizing for AI search engines! Implemented structured JSON-LD schemas tied to key landing pages to maximize crawl efficiency for LLMs and search robots. #AEO #GEO #SEO",image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",url:"https://linkedin.com"},{id:"post-2",platform:"instagram",platformName:"Instagram",icon:"fa-brands fa-instagram",date:"July 2026",caption:"Behind the scenes at Oodles Technologies: Coordinating multi-disciplinary marketing and dev teams for enterprise client deliverables. 📈🚀",image:"https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",url:"https://instagram.com"},{id:"post-3",platform:"linkedin",platformName:"LinkedIn",icon:"fa-brands fa-linkedin",date:"June 2026",caption:"Key takeaways from translating Google Search Console metrics for non-technical stakeholders. Clear business communication is the key to client trust!",image:"https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",url:"https://linkedin.com"}]};let n=w();function w(){const t=localStorage.getItem("shubam_portfolio_full_cms");if(t)try{const a=JSON.parse(t);return{...l,...a,profile:{...l.profile,...a.profile||{}},education:{...l.education,...a.education||{}}}}catch{return l}return l}window.addEventListener("storage",t=>{t.key==="shubam_portfolio_full_cms"&&(n=w(),L())});function L(){const t=document.getElementById("hero-display-name"),a=document.getElementById("hero-display-subtitle"),s=document.getElementById("bio-paragraph-1"),i=document.getElementById("bio-paragraph-2"),c=document.getElementById("contact-display-email"),d=document.getElementById("contact-display-phone"),m=document.getElementById("contact-display-location");t&&(t.textContent=n.profile.name),a&&(a.textContent=n.profile.subtitle),s&&(s.textContent=n.profile.bio1||l.profile.bio1),i&&(i.textContent=n.profile.bio2||l.profile.bio2),c&&(c.textContent=n.profile.email,c.href=`mailto:${n.profile.email}`),d&&(d.textContent=n.profile.phone,d.href=`tel:${n.profile.phone.replace(/[^0-9+]/g,"")}`),m&&(m.textContent=n.profile.location);const h=document.getElementById("education");if(h){const e=h.querySelector(".education-grid");if(e){const o=n.education||l.education;e.innerHTML=`
          <div class="edu-card">
            <span class="edu-year">${o.mcaYear||"2019 – 2022"}</span>
            <h4>${o.mcaTitle||"Master of Computer Applications (MCA)"}</h4>
            <p class="edu-institution">${o.mcaInst||"Ramaiah Institute of Technology, Bangalore"}</p>
            <p class="edu-desc">${o.mcaDesc||"Advanced software engineering, database architectures, system analysis, and cloud computing."}</p>
          </div>
          <div class="edu-card">
            <span class="edu-year">${o.bcaYear||"2016 – 2019"}</span>
            <h4>${o.bcaTitle||"Bachelor of Computer Applications (BCA)"}</h4>
            <p class="edu-institution">${o.bcaInst||"Bharati Vidyapeeth Deemed University, Delhi"}</p>
            <p class="edu-desc">${o.bcaDesc||"Core foundation in programming, database systems, web technologies, and IT operations."}</p>
          </div>
        `}}const D=document.getElementById("footer-social-bar");D&&(D.innerHTML=n.socials.map(e=>`
        <a href="${e.url}" target="_blank" class="social-badge">
          <i class="${e.icon}"></i> ${e.platform}
        </a>
      `).join("")+'<a href="admin.html" target="_blank" class="social-badge admin-btn-badge"><i class="fa-solid fa-lock"></i> Login</a>');const N=document.getElementById("skills-categories-grid");N&&(N.innerHTML=n.skills.map(e=>{if(e.items&&e.items.length>0)return`
            <div class="skill-category-card">
              <div class="category-header">
                <div class="cat-icon"><i class="${e.icon}"></i></div>
                <h3>${e.title}</h3>
              </div>
              <ul class="skill-list">
                ${e.items.map(o=>`
                  <li class="skill-item">
                    <div class="skill-info">
                      <span class="skill-name">${o.name}</span>
                      <span class="skill-level">${o.level}%</span>
                    </div>
                    <div class="progress-bar"><div class="progress-fill" style="width: ${o.level}%;"></div></div>
                  </li>
                `).join("")}
              </ul>
            </div>
          `;{const o=e.tags||["AI GEO / AEO Optimization","Schema Markup (JSON-LD)","LLM Crawl Efficiency","Google Analytics","Search Console","AI Tools"];return`
            <div class="skill-category-card">
              <div class="category-header">
                <div class="cat-icon"><i class="${e.icon}"></i></div>
                <h3>${e.title}</h3>
              </div>
              <div class="tools-tags-container">
                ${o.map(v=>`<span class="tool-chip"><i class="fa-solid fa-check"></i> ${v}</span>`).join("")}
              </div>
            </div>
          `}}).join(""));const P=document.getElementById("experience-timeline");P&&(P.innerHTML=n.experiences.map(e=>`
        <div class="exp-card">
          <div class="exp-header">
            <div>
              <h3 class="exp-role">${e.role}</h3>
              <span class="exp-company">${e.company}</span>
            </div>
            <span class="exp-date-badge"><i class="fa-regular fa-calendar"></i> ${e.date}</span>
          </div>
          <ul class="exp-duties">
            ${e.duties.map(o=>`<li>${o}</li>`).join("")}
          </ul>
        </div>
      `).join(""));const V=document.getElementById("case-studies-grid");V&&(V.innerHTML=n.caseStudies.map(e=>`
        <article class="case-card" data-category="${e.category}">
          <div class="case-card-header">
            <span class="category-tag"><i class="${e.icon}"></i> ${e.categoryName}</span>
            <span class="case-date">${e.company}</span>
          </div>
          ${e.image?`<img src="${e.image}" alt="${e.title}" class="case-card-image" />`:""}
          <h3 class="case-title">${e.title}</h3>
          <p class="case-excerpt">${e.excerpt}</p>
          <div class="case-metrics">
            <div class="metric-item">
              <span class="metric-value">${e.m1Val}</span>
              <span class="metric-label">${e.m1Lbl}</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">${e.m2Val}</span>
              <span class="metric-label">${e.m2Lbl}</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">${e.m3Val}</span>
              <span class="metric-label">${e.m3Lbl}</span>
            </div>
          </div>
          <button class="btn btn-outline btn-full open-modal-btn" data-type="case" data-id="${e.id}">
            Read Case Study <i class="fa-solid fa-arrow-right"></i>
          </button>
        </article>
      `).join(""));const q=document.getElementById("posts-grid");q&&(q.innerHTML=n.posts.map(e=>`
        <article class="post-card" data-category="${e.platform}">
          <div class="post-header">
            <span class="post-platform-badge ${e.platform}"><i class="${e.icon}"></i> ${e.platformName}</span>
            <span class="post-date"><i class="fa-regular fa-calendar"></i> ${e.date}</span>
          </div>
          ${e.image?`<img src="${e.image}" alt="Social Post" class="post-image" />`:""}
          <div class="post-content">
            <p class="post-caption">${e.caption}</p>
          </div>
          <div class="post-footer">
            <a href="${e.url}" target="_blank" class="btn btn-outline btn-full btn-sm">
              View on ${e.platformName} <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </div>
        </article>
      `).join("")),document.querySelectorAll(".open-modal-btn").forEach(e=>{e.addEventListener("click",()=>{const o=e.getAttribute("data-type"),v=e.getAttribute("data-id");_(o,v)})}),R()}function R(){const t=document.getElementById("post-filter-controls"),a=document.getElementById("posts-grid");if(!t||!a)return;const s=t.querySelectorAll(".filter-btn"),i=a.querySelectorAll(".post-card");s.forEach(c=>{c.addEventListener("click",()=>{s.forEach(m=>m.classList.remove("active")),c.classList.add("active");const d=c.getAttribute("data-filter");i.forEach(m=>{const h=m.getAttribute("data-category");d==="all"||h===d?m.style.display="flex":m.style.display="none"})})})}function _(t,a){const i=n.caseStudies.find(d=>d.id===a);if(!i)return;document.getElementById("modal-badge").textContent=i.badge||i.categoryName,document.getElementById("modal-title").textContent=i.title,document.getElementById("modal-meta").textContent=i.meta||"",document.getElementById("modal-body").innerHTML=(i.image?`<img src="${i.image}" alt="${i.title}" style="width:100%; max-height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 16px;" />`:"")+(i.body||"");const c=document.getElementById("content-modal");c.classList.add("active"),c.setAttribute("aria-hidden","false")}const O=document.getElementById("modal-close-btn"),C=document.getElementById("modal-close-footer-btn"),y=document.getElementById("content-modal");function B(){y&&(y.classList.remove("active"),y.setAttribute("aria-hidden","true"))}O&&O.addEventListener("click",B),C&&C.addEventListener("click",B),L();const p=document.getElementById("card-deck-container"),$=document.getElementById("nav-scroll-progress-line");function b(){if(!p||!$)return;const t=p.scrollTop,a=p.scrollHeight-p.clientHeight;if(a>0){const s=Math.min(100,Math.max(0,t/a*100));$.style.width=`${s}%`}}p&&p.addEventListener("scroll",b,{passive:!0});const H=document.querySelectorAll(".section-card"),z=document.querySelectorAll(".nav-link"),J=document.querySelectorAll(".dot-item"),u=["hero","about","education","skills","experience","case-studies","posts","contact"];let r=0;function x(){const t=document.getElementById("side-nav-up-btn"),a=document.getElementById("side-nav-down-btn");if(t&&(r===0?(t.style.opacity="0",t.style.pointerEvents="none",t.style.transform="scale(0.5)"):(t.style.opacity="1",t.style.pointerEvents="auto",t.style.transform="scale(1)")),a){const s=a.querySelector("i");r===u.length-1?(a.title="Jump to Top",a.setAttribute("aria-label","Jump to Top"),s&&(s.className="fa-solid fa-angles-up")):(a.title="Next Section (Scroll Down)",a.setAttribute("aria-label","Scroll Down"),s&&(s.className="fa-solid fa-chevron-down"))}}const K=new IntersectionObserver(t=>{t.forEach(a=>{if(a.isIntersecting){const s=a.target.getAttribute("id");r=u.indexOf(s),z.forEach(i=>{i.classList.remove("active"),i.getAttribute("href")===`#${s}`&&i.classList.add("active")}),J.forEach(i=>{i.classList.remove("active"),i.getAttribute("href")===`#${s}`&&i.classList.add("active")}),x(),b()}})},{root:p||null,threshold:.5});H.forEach(t=>K.observe(t));const T=document.getElementById("side-nav-up-btn");T&&T.addEventListener("click",()=>{if(r>0){const t=document.getElementById(u[r-1]);t&&t.scrollIntoView({behavior:"smooth"})}});const M=document.getElementById("side-nav-down-btn");M&&M.addEventListener("click",()=>{if(r===u.length-1){const t=document.getElementById("hero");t&&t.scrollIntoView({behavior:"smooth"})}else if(r<u.length-1){const t=document.getElementById(u[r+1]);t&&t.scrollIntoView({behavior:"smooth"})}}),x(),b();const G=document.getElementById("voice-play-btn"),g=document.getElementById("avatar-3d-sphere");let f=window.speechSynthesis;G&&G.addEventListener("click",()=>{if(f)if(f.speaking)f.cancel(),g&&g.classList.remove("speaking");else{const t=new SpeechSynthesisUtterance("Welcome to Shubam Koundel's portfolio. Shubam is an Associate Consultant in Marketing and SEO Specialist with over 3 years of experience.");t.onstart=()=>{g&&g.classList.add("speaking")},t.onend=()=>{g&&g.classList.remove("speaking")},f.speak(t)}})});
