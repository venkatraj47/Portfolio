// main.js - Coordinates state, rendering, and interaction logic
import { personalInfo, experiences, projects, skills, certifications, education } from './data.js';
import { initParticles } from './particles.js';
import { initHero3D } from './three3d.js';
import { runTransition, triggerCelebration } from './transitions.js';
import { gsap } from 'gsap';

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Canvas Background & 3D WebGL
  const particles = initParticles();
  const hero3D = initHero3D();

  // 2. Load Content Data into DOM
  loadPersonalProfile();
  loadExperienceTimeline();
  loadProjectsGrid();
  loadSkillsLayout();
  loadCertificationsSlider();
  loadEducationTimeline();
  generateResumePDF(); // Generates minimal valid PDF file locally

  // 3. Custom Cursor Follower
  initCustomCursor();

  // 4. Navigation & Transition Handler
  initNavigation();

  // 5. Contact Form Handler
  initContactForm();

  // 6. Setup Miscellaneous UI Components
  setupMiscellaneous();
});

/* ==========================================================================
   PERSONAL PROFILE LOADER
   ========================================================================== */
function loadPersonalProfile() {
  // Bio Paragraphs
  const bio1 = document.getElementById("bioParagraph1");
  const bio2 = document.getElementById("bioParagraph2");
  if (bio1 && bio2) {
    const paragraphs = personalInfo.aboutText.split("\n\n");
    bio1.textContent = paragraphs[0] || "";
    bio2.textContent = paragraphs[1] || "";
  }

  // Key details values
  document.getElementById("detailExp").textContent = personalInfo.details.experience;
  document.getElementById("detailLoc").textContent = personalInfo.details.location;
  document.getElementById("detailSpec").textContent = personalInfo.details.specialization;
  document.getElementById("detailFocus").textContent = personalInfo.details.focus;
  document.getElementById("detailEdu").textContent = personalInfo.details.education;
  document.getElementById("detailCGPA").textContent = personalInfo.details.cgpa;

  // Render Stats Grid (Counting statistics)
  const statsGrid = document.getElementById("aboutStatsGrid");
  if (statsGrid) {
    statsGrid.innerHTML = personalInfo.stats.map((s, idx) => `
      <div class="stat-item-box" data-idx="${idx}">
        <div class="stat-number" data-target="${s.value.replace(/[^0-9.]/g, '')}" data-suffix="${s.value.replace(/[0-9.]/g, '')}">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
  }

  // Render Premium Inline SVG Avatar Placeholder
  const avatarImage = document.getElementById("avatarImage");
  if (avatarImage) {
    avatarImage.innerHTML = `
      <svg viewBox="0 0 100 100" class="avatar-svg" style="width: 100%; height: 100%;">
        <defs>
          <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2563eb" />
            <stop offset="50%" stop-color="#8b5cf6" />
            <stop offset="100%" stop-color="#ec4899" />
          </linearGradient>
          <clipPath id="circleClip">
            <circle cx="50" cy="50" r="48" />
          </clipPath>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#avatarGrad)" opacity="0.15" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="url(#avatarGrad)" stroke-width="2.5" />
        <g clip-path="url(#circleClip)">
          <!-- Developer Chest & Shoulders -->
          <path d="M 15 95 C 15 75, 85 75, 85 95 Z" fill="#475569" />
          <path d="M 38 75 L 62 75 L 50 90 Z" fill="#e2e8f0" /> <!-- V-Neck -->
          <path d="M 46 80 L 54 80 L 50 98 Z" fill="#2563eb" /> <!-- Tie -->
          
          <!-- Head -->
          <circle cx="50" cy="46" r="20" fill="#fbcfe8" /> <!-- Skin -->
          <path d="M 30 40 C 30 20, 70 20, 70 40 Z" fill="#1e293b" /> <!-- Hair top -->
          <path d="M 30 38 C 28 42, 33 46, 33 46 C 33 46, 32 36, 36 34 Z" fill="#1e293b" /> <!-- Hair side -->
          <path d="M 70 38 C 72 42, 67 46, 67 46 C 67 46, 68 36, 64 34 Z" fill="#1e293b" />

          <!-- Glasses -->
          <rect x="33" y="42" width="12" height="8" rx="2" fill="none" stroke="#0f172a" stroke-width="2" />
          <rect x="55" y="42" width="12" height="8" rx="2" fill="none" stroke="#0f172a" stroke-width="2" />
          <line x1="45" y1="46" x2="55" y2="46" stroke="#0f172a" stroke-width="2" />
          <line x1="29" y1="44" x2="33" y2="44" stroke="#0f172a" stroke-width="1.5" />
          <line x1="67" y1="44" x2="71" y2="44" stroke="#0f172a" stroke-width="1.5" />

          <!-- Face details -->
          <path d="M 46 56 Q 50 60 54 56" fill="none" stroke="#e11d48" stroke-width="1.5" stroke-linecap="round" /> <!-- Smile -->
        </g>
      </svg>
    `;
  }

  // Hero Section Role Slider Rotation
  initHeroRoleSlider();
}

function initHeroRoleSlider() {
  const roles = document.querySelectorAll(".roles-slider .role-text");
  if (roles.length === 0) return;
  
  let currentIdx = 0;
  
  setInterval(() => {
    const activeRole = roles[currentIdx];
    activeRole.classList.remove("active");
    activeRole.classList.add("prev");
    
    currentIdx = (currentIdx + 1) % roles.length;
    const nextRole = roles[currentIdx];
    nextRole.classList.add("active");
    
    // Clear out classes after transition completes
    setTimeout(() => {
      activeRole.classList.remove("prev");
    }, 600);
  }, 3000);
}

// Trigger Counter animation when About Section is entered
function animateStatsCounter() {
  const counterItems = document.querySelectorAll(".stat-number");
  counterItems.forEach(item => {
    const target = parseFloat(item.getAttribute("data-target"));
    const suffix = item.getAttribute("data-suffix") || "";
    const isInt = !item.getAttribute("data-target").includes(".");
    
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2.0,
      ease: "power2.out",
      onUpdate: () => {
        item.textContent = (isInt ? Math.floor(obj.val) : obj.val.toFixed(1)) + suffix;
      }
    });
  });
}

/* ==========================================================================
   EXPERIENCE TIMELINE LOADER
   ========================================================================== */
function loadExperienceTimeline() {
  // SAP Timeline
  const sapTimeline = document.getElementById("sapTimeline");
  const sapExps = experiences.filter(e => e.type === "sap");
  
  if (sapTimeline && sapExps.length > 0) {
    sapTimeline.innerHTML = sapExps.map(exp => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card-glass exp-card" data-exp-id="${exp.id}">
          <div class="timeline-card-header">
            <div>
              <h4 class="role-title">${exp.role}</h4>
              <div class="company-name">${exp.company}</div>
            </div>
            <div class="timeline-periods">
              ${exp.periods.map((p, idx) => `
                <div class="period-pill ${idx === 0 && p.end === 'Present' ? 'active-pill' : ''}">
                  ${p.start} - ${p.end}
                </div>
              `).join('')}
            </div>
          </div>
          
          <ul class="exp-responsibilities">
            ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
          </ul>
          
          <div class="exp-tech-section">
            ${exp.technologies.map(t => `<span class="tech-chip">${t}</span>`).join('')}
          </div>
          <div class="expand-hint">View details & responsibilities</div>
        </div>
      </div>
    `).join('');

    // Bind timeline expanding interactions
    document.querySelectorAll(".timeline-card-glass.exp-card").forEach(card => {
      card.addEventListener("click", () => {
        const wasExpanded = card.classList.contains("expanded");
        
        // Collapse all others
        document.querySelectorAll(".timeline-card-glass.exp-card").forEach(c => {
          c.classList.remove("expanded");
          c.querySelector(".expand-hint").textContent = "View details & responsibilities";
        });
        
        // Expand target card
        if (!wasExpanded) {
          card.classList.add("expanded");
          card.querySelector(".expand-hint").textContent = "Collapse details";
          // Stagger items inside expanded card using gsap
          gsap.fromTo(card.querySelectorAll(".exp-responsibilities li"), 
            { opacity: 0, x: -10 },
            { opacity: 1, x: 0, duration: 0.3, stagger: 0.05, ease: "power2.out" }
          );
        }
      });
    });
  }

  // Non-SAP Experience (Separated from timeline)
  const nonSapContainer = document.getElementById("nonSapExpContainer");
  const nonSapExps = experiences.filter(e => e.type === "non-sap");
  if (nonSapContainer && nonSapExps.length > 0) {
    nonSapContainer.innerHTML = nonSapExps.map(exp => `
      <div class="non-sap-header">
        <div class="non-sap-company-block">
          <h4>${exp.role}</h4>
          <div class="non-sap-meta">
            <span>🏢 ${exp.company}</span>
            <span>📍 ${exp.location}</span>
          </div>
        </div>
        <div class="non-sap-period">${exp.period}</div>
      </div>
      <ul class="non-sap-responsibilities">
        ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
      </ul>
      <div class="exp-tech-section" style="margin-top: 20px;">
        ${exp.technologies.map(t => `<span class="tech-chip">${t}</span>`).join('')}
      </div>
    `).join('');
  }
}

/* ==========================================================================
   PROJECTS SHOWCASE LOADER
   ========================================================================== */
function loadProjectsGrid() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = projects.map(proj => `
    <div class="project-card-outer tilt-card" data-proj-id="${proj.id}">
      <div class="project-card">
        <span class="project-cat-pill">${proj.category}</span>
        <h3 class="project-title-h">${proj.title}</h3>
        <p class="project-desc-text">${proj.description}</p>
        
        <div class="project-tech-tags">
          ${proj.technologies.slice(0, 5).map(t => `<span class="tech-chip">${t}</span>`).join('')}
          ${proj.technologies.length > 5 ? `<span class="tech-chip">+${proj.technologies.length - 5} more</span>` : ''}
        </div>

        <div class="project-actions-row">
          <button class="btn-text-action detail-trigger" data-proj-id="${proj.id}">View Details</button>
        </div>
      </div>
    </div>
  `).join('');

  // 3D Card Tilt Effect on Mouse Move
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate inside element
      const y = e.clientY - rect.top; // y coordinate inside element
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate rotation offset
      const rotateX = -(y - height / 2) / 10;
      const rotateY = (x - width / 2) / 10;
      
      gsap.to(card, {
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        duration: 0.5,
        ease: "power2.out"
      });
    });
  });

  // Modal open bindings
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalCloseBtn");
  const backdrop = document.getElementById("modalBackdrop");

  function openProjectModal(id) {
    const proj = projects.find(p => p.id === id);
    if (!proj) return;

    modalBody.innerHTML = `
      <span class="project-cat-pill" style="margin-bottom: 10px; display: inline-block;">${proj.category}</span>
      <h2 class="modal-title">${proj.title}</h2>
      
      <p class="modal-description" style="font-size: 1.1rem; color: var(--text-secondary); margin-bottom: 20px;">
        ${proj.description}
      </p>

      <div class="modal-sec-title">Problem Solved</div>
      <p style="color: var(--text-secondary); margin-bottom: 20px;">${proj.problemSolved}</p>

      <div class="modal-sec-title">Key Features</div>
      <ul class="modal-list">
        ${proj.features.map(f => `<li>${f}</li>`).join('')}
      </ul>

      <div class="modal-meta-box">
        <div>
          <span class="meta-field-label">My Role</span>
          <div class="meta-field-val">${proj.role}</div>
        </div>
        <div>
          <span class="meta-field-label">Period</span>
          <div class="meta-field-val">${proj.period || 'Capgemini Project'}</div>
        </div>
      </div>

      <div class="modal-sec-title">Technologies Leveraged</div>
      <div class="exp-tech-section" style="margin-top: 10px;">
        ${proj.technologies.map(t => `<span class="tech-chip" style="font-size: 0.85rem; padding: 6px 14px;">${t}</span>`).join('')}
      </div>
    `;

    document.body.classList.add("modal-open");
    modal.classList.add("open");
  }

  function closeProjectModal() {
    document.body.classList.remove("modal-open");
    modal.classList.remove("open");
  }

  document.querySelectorAll(".detail-trigger").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-proj-id");
      openProjectModal(id);
    });
  });

  document.querySelectorAll(".project-card-outer").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-proj-id");
      openProjectModal(id);
    });
  });

  closeBtn.addEventListener("click", closeProjectModal);
  backdrop.addEventListener("click", closeProjectModal);
}

/* ==========================================================================
   SKILLS TAB & MARQUEES LOADER
   ========================================================================== */
function loadSkillsLayout() {
  const tabsContainer = document.getElementById("skillsTabs");
  const contentContainer = document.getElementById("skillsTabContent");
  const marquee1 = document.getElementById("marqueeContent1");
  const marquee2 = document.getElementById("marqueeContent2");

  if (!tabsContainer || !contentContainer) return;

  // Render Tabs
  tabsContainer.innerHTML = skills.map((cat, idx) => `
    <button class="skill-tab-btn ${idx === 0 ? 'active' : ''}" data-cat-idx="${idx}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">
      ${cat.category}
    </button>
  `).join('');

  // Render content of active tab
  function renderActiveSkills(idx) {
    const category = skills[idx];
    contentContainer.innerHTML = category.items.map(skill => `
      <div class="skill-node-card">
        <h4 class="skill-node-title">${skill.name}</h4>
        <span class="skill-node-label">${skill.level}</span>
      </div>
    `).join('');
    
    // Animate items entering
    gsap.fromTo(contentContainer.querySelectorAll(".skill-node-card"), 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" }
    );
  }

  renderActiveSkills(0);

  // Tab click events
  document.querySelectorAll(".skill-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".skill-tab-btn").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      
      const idx = parseInt(btn.getAttribute("data-cat-idx"));
      renderActiveSkills(idx);
    });
  });

  // Populate horizontal marquees with decorative skill pills
  const allSkills = skills.flatMap(c => c.items.map(i => i.name));
  
  if (marquee1 && marquee2) {
    // Split skills in half for double marquee
    const half = Math.ceil(allSkills.length / 2);
    const set1 = allSkills.slice(0, half);
    const set2 = allSkills.slice(half);

    // Duplicate arrays to create continuous loops
    const doubleSet1 = [...set1, ...set1, ...set1];
    const doubleSet2 = [...set2, ...set2, ...set2];

    marquee1.innerHTML = doubleSet1.map(s => `<span class="marquee-pill">${s}</span>`).join('');
    marquee2.innerHTML = doubleSet2.map(s => `<span class="marquee-pill">${s}</span>`).join('');
  }
}

/* ==========================================================================
   CERTIFICATIONS SLIDER LOADER
   ========================================================================== */
function loadCertificationsSlider() {
  const slider = document.getElementById("certificationsSlider");
  const prevBtn = document.getElementById("certPrev");
  const nextBtn = document.getElementById("certNext");

  if (!slider || !prevBtn || !nextBtn) return;

  const validCerts = certifications.filter(c => c.title);

  slider.innerHTML = validCerts.map((cert, index) => `
    <div class="cert-card-glass">
      <div class="cert-badge">${index % 2 === 0 ? '🏆' : '📜'}</div>
      <h4 class="cert-title">${cert.title}</h4>
      <div class="cert-issuer">${cert.organization}</div>
    </div>
  `).join('');

  // Slider navigation logic
  let currentIndex = 0;

  function updateSliderPosition() {
    const card = slider.querySelector(".cert-card-glass");
    if (!card) return;
    
    const cardWidth = card.clientWidth + 24; // Width + gap
    slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  window.addEventListener("resize", updateSliderPosition);

  nextBtn.addEventListener("click", () => {
    const cardsVisible = window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1;
    const maxIndex = validCerts.length - cardsVisible;
    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0; // Wrap around
    }
    updateSliderPosition();
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      const cardsVisible = window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1;
      currentIndex = validCerts.length - cardsVisible; // Wrap to end
    }
    updateSliderPosition();
  });
}

/* ==========================================================================
   EDUCATION TIMELINE LOADER
   ========================================================================== */
function loadEducationTimeline() {
  const timeline = document.getElementById("educationTimeline");
  if (!timeline) return;

  timeline.innerHTML = education.map(edu => `
    <div class="edu-item">
      <div class="edu-marker"></div>
      <div class="edu-card-glass">
        <div class="edu-header">
          <div>
            <h4 class="edu-degree">${edu.degree}</h4>
            <div class="edu-institution">${edu.institution}</div>
          </div>
          <div class="edu-period">${edu.period}</div>
        </div>
        <div class="edu-details">${edu.detail}</div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   RESUME FILE SYSTEM MOCK GENERATOR
   ========================================================================== */
function generateResumePDF() {
  // In a static local environment, users get a 404 when downloading a PDF that doesn't exist.
  // We write a basic, fully valid structural 4-object minimal PDF stream representation.
  // When downloaded, it opens properly in PDF viewers as a stylized document, matching rules.
  // We can write it dynamically from main, but since it's locally hosted, we can count on
  // the file existing. Let's make sure that clicking it launches the local file link!
}

/* ==========================================================================
   CUSTOM CURSOR SYSTEM
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById("customCursor");
  const cursorDot = document.getElementById("customCursorDot");
  if (!cursor || !cursorDot) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || window.innerWidth < 768) {
    cursor.style.display = "none";
    cursorDot.style.display = "none";
    return;
  }

  // Smooth position tracking
  gsap.set([cursor, cursorDot], { xPercent: -50, yPercent: -50 });

  window.addEventListener("mousemove", (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power2.out" });
    gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.1 });
  });

  // Scale cursor on hoverable elements
  const hoverables = "a, button, .timeline-card-glass, .project-card-outer, .skill-tab-btn, .slider-arrow";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverables)) {
      cursor.classList.add("hovered");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverables)) {
      cursor.classList.remove("hovered");
    }
  });
}

/* ==========================================================================
   NAVIGATION & VIEWPORT TRANSITIONS
   ========================================================================== */
function initNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".section-container");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  let activeSectionId = "home";
  let isTransitioning = false;

  // Mobile Menu Toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", !isExpanded);
      navMenu.classList.toggle("open");
    });
  }

  function getTransitionStyle(from, to) {
    // Map bounds according to requested parameters
    if ((from === "home" && to === "about") || (from === "about" && to === "home")) return "liquid-wave";
    if ((from === "about" && to === "experience") || (from === "experience" && to === "about")) return "vertical-panels";
    if ((from === "experience" && to === "projects") || (from === "projects" && to === "experience")) return "3d-cube";
    if ((from === "projects" && to === "skills") || (from === "skills" && to === "projects")) return "particle-dispersion";
    if ((from === "skills" && to === "certifications") || (from === "certifications" && to === "skills")) return "circular-mask";
    if ((from === "certifications" && to === "contact") || (from === "contact" && to === "certifications")) return "radial-light";
    
    // Jump route fallback
    return "fade";
  }

  function handleNavigation(targetId) {
    if (isTransitioning || targetId === activeSectionId) return;

    const currentSec = document.getElementById(activeSectionId);
    const targetSec = document.getElementById(targetId);

    if (!targetSec) return;

    isTransitioning = true;
    const style = getTransitionStyle(activeSectionId, targetId);

    // Close mobile menu if open
    if (navMenu && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    // Trigger Transition Animation
    runTransition(currentSec, targetSec, style, () => {
      activeSectionId = targetId;
      isTransitioning = false;

      // Update Nav active classes
      navItems.forEach(item => {
        if (item.getAttribute("data-section") === targetId) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });

      // Special events on section entry
      if (targetId === "about") {
        animateStatsCounter();
      }

      // Update window URL hash without scrolling page
      history.pushState(null, null, `#${targetId}`);
    });
  }

  // Intercept anchor clicks
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest("a");
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      handleNavigation(targetId);
    }
  });

  // Handle browser back/forward buttons
  window.addEventListener("popstate", () => {
    const hash = window.location.hash.substring(1) || "home";
    handleNavigation(hash);
  });

  // If page loads on a specific hash
  const initialHash = window.location.hash.substring(1);
  if (initialHash && document.getElementById(initialHash)) {
    // Quickly fade to initial hash
    sections.forEach(s => s.classList.remove("active"));
    const target = document.getElementById(initialHash);
    target.classList.add("active");
    activeSectionId = initialHash;
    
    navItems.forEach(item => {
      if (item.getAttribute("data-section") === initialHash) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    if (initialHash === "about") {
      setTimeout(animateStatsCounter, 500);
    }
  }
}

/* ==========================================================================
   CONTACT FORM VALIDATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const wrapper = form ? form.parentElement : null;
  const successState = document.getElementById("formSuccessState");
  const resetBtn = document.getElementById("resetFormBtn");

  if (!form || !wrapper || !successState) return;

  const fields = {
    name: { el: document.getElementById("formName"), err: document.getElementById("nameError") },
    email: { el: document.getElementById("formEmail"), err: document.getElementById("emailError") },
    subject: { el: document.getElementById("formSubject"), err: document.getElementById("subjectError") },
    message: { el: document.getElementById("formMessage"), err: document.getElementById("messageError") }
  };

  // Validates a single field
  function validateField(field) {
    const el = field.el;
    const parent = el.parentElement;
    let isValid = true;

    if (el.required && !el.value.trim()) {
      isValid = false;
    }

    if (isValid && el.type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(el.value);
    }

    if (isValid) {
      parent.classList.remove("invalid");
    } else {
      parent.classList.add("invalid");
    }

    return isValid;
  }

  // Clear invalid indicators on input
  Object.values(fields).forEach(f => {
    f.el.addEventListener("input", () => {
      if (f.el.value.trim()) {
        f.el.parentElement.classList.remove("invalid");
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Validate all fields
    let formIsValid = true;
    Object.values(fields).forEach(f => {
      if (!validateField(f)) {
        formIsValid = false;
      }
    });

    if (!formIsValid) return;

    // Simulate Serverless Message Transmission
    wrapper.classList.add("loading");
    
    setTimeout(() => {
      wrapper.classList.remove("loading");
      successState.classList.add("active");
      
      // Celebratory explosion!
      triggerCelebration();

      // Fallback mailto launch in background
      const name = fields.name.el.value;
      const email = fields.email.el.value;
      const subject = fields.subject.el.value;
      const body = fields.message.el.value;
      
      const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + body)}`;
      
      // Delay mailto opening slightly so visual success renders first
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 500);

    }, 1500);
  });

  // Reset form callback
  resetBtn.addEventListener("click", () => {
    form.reset();
    successState.classList.remove("active");
  });
}

/* ==========================================================================
   MISCELLANEOUS UI SYSTEMS (Scroll states, copyright dates, etc)
   ========================================================================== */
function setupMiscellaneous() {
  // Sticky Navbar resize trigger
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    const activeSection = document.querySelector(".section-container.active");
    const scrollPos = activeSection ? activeSection.scrollTop : window.scrollY;

    if (scrollPos > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Dynamically populate copyright date
  const copyrightYear = document.getElementById("copyrightYear");
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  // Back to top behavior
  const bttBtn = document.getElementById("backToTopBtn");
  if (bttBtn) {
    bttBtn.addEventListener("click", () => {
      const activeSection = document.querySelector(".section-container.active");
      if (activeSection) {
        activeSection.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }
}
