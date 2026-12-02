/**
 * Lemma Tadesse — Enterprise Portfolio Controller
 * Handles project rendering, architecture modals, theme persistence, and contact shortcuts.
 */

const PROJECTS = [
  {
    id: "key-customer-portal",
    title: "Enterprise Key Customer Directory & RBAC Portal",
    category: "enterprise",
    categoryLabel: "Enterprise Portal",
    impact: "5-Tier RBAC Security",
    summary: "Multi-tier customer management system engineered with granular Role-Based Access Control (SuperAdmin, Admin, Regional, CSC, Viewer) and cascading geographic filters.",
    challenge: "Regional and Customer Service Center (CSC) teams lacked centralized, permission-scoped access to priority key customer account records across multiple regions.",
    architecture: "Built using Google Apps Script (HtmlService + google.script.run) backed by structured data stores, enforcing server-side role verification and dynamic cascading Region-to-CSC dropdowns.",
    outcome: "Eliminated unauthorized record edits while reducing customer lookup latency for regional supervisors and contact center agents.",
    tags: ["Google Apps Script", "JavaScript", "RBAC Security", "HTML5/CSS3"],
    liveUrl: null,
    repoUrl: "https://github.com/LemmaTadesse"
  },
  {
    id: "dispatcher-lan-app",
    title: "Utility Dispatcher LAN Desktop Application (.exe)",
    category: "desktop",
    categoryLabel: "Desktop & LAN",
    impact: "Zero-Latency Local SQL",
    summary: "Standalone Windows executable desktop client connected to a local-network MySQL database for live Address/RSG lookup, historical phone tracing, and dispatch logging.",
    challenge: "Contact center dispatchers needed instantaneous infrastructure lookups (Address and RSG codes) and repeat-caller history without relying on external internet bandwidth.",
    architecture: "Engineered in Python (Tkinter) interfacing with a shared XAMPP/MySQL LAN server. Features one-click ID copying, automated caller history lookup, an Admin CRUD panel, and PyInstaller single-binary packaging.",
    outcome: "Cut average call-handling and ticket-dispatch time while maintaining full operational continuity on the internal LAN.",
    tags: ["Python", "Tkinter", "MySQL", "XAMPP", "PyInstaller"],
    liveUrl: null,
    repoUrl: "https://github.com/LemmaTadesse"
  },
  {
    id: "sla-deduplication-engine",
    title: "Automated SLA Validation & Deduplication Engine",
    category: "enterprise",
    categoryLabel: "Data Pipeline",
    impact: "3,100+ Records Cleaned",
    summary: "Concurrency-safe batch validation and deduplication pipeline that audited and cleaned over 3,100 historical utility complaint records and enforced 24-hour SLA tracking.",
    challenge: "High-volume emergency ticket submissions produced duplicate records and obscured 24-hour late-response SLA breaches across operational reports.",
    architecture: "Implemented atomic script locking (LockService) and deterministic record hashing in Google Apps Script to detect duplicates in real time and flag overdue escalations.",
    outcome: "Cleaned 3,100+ legacy records and established accurate, auditable SLA compliance metrics for leadership.",
    tags: ["Google Apps Script", "LockService", "ETL Pipeline", "SLA Analytics"],
    liveUrl: null,
    repoUrl: "https://github.com/LemmaTadesse"
  },
  {
    id: "shift-scheduler-web",
    title: "905 Contact Center Live Shift Schedule Web App",
    category: "web",
    categoryLabel: "Production Web App",
    impact: "Live 24/7 Production",
    summary: "Real-time four-group (A, B, C, D) shift rotation and duty tracking web application hosted on GitHub Pages for 24/7 utility contact center personnel.",
    challenge: "Rotating 24/7 shift teams needed an instant, mobile-accessible way to verify active shift groups and upcoming rotations without static spreadsheets.",
    architecture: "Lightweight, zero-dependency static web architecture deployed via GitHub Pages with deterministic date-cycle calculation algorithms and mobile-first responsive UI.",
    outcome: "Actively used in production by contact center staff to verify live shift coverage across desktop and mobile devices.",
    tags: ["JavaScript (ES6+)", "HTML5", "CSS3", "GitHub Pages"],
    liveUrl: "https://eeucc.github.io/shift/",
    repoUrl: "https://github.com/LemmaTadesse"
  },
  {
    id: "operations-master-dashboard",
    title: "Dual-Pane Customer Operations Master Dashboard",
    category: "enterprise",
    categoryLabel: "Enterprise Portal",
    impact: "Unified Intake & Analytics",
    summary: "Dual-pane agent workspace combining an automated complaint data collection portal with live operational telemetry and status tracking.",
    challenge: "Agents had to switch between disconnected forms and tracking sheets during peak call surges, increasing data entry errors.",
    architecture: "Designed a split-pane interface pairing validated intake forms with real-time queue visibility, keyboard shortcuts, and server-side validation.",
    outcome: "Streamlined agent intake workflows and improved structured data accuracy across daily shift handoffs.",
    tags: ["Full-Stack JS", "Apps Script", "UI/UX Workflow", "Data Validation"],
    liveUrl: null,
    repoUrl: "https://github.com/LemmaTadesse"
  },
  {
    id: "sap-self-service-tree",
    title: "SAP Self-Service New Connection Lookup System",
    category: "enterprise",
    categoryLabel: "Enterprise Tooling",
    impact: "Automated Workflow Tree",
    summary: "Structured decision-tree lookup system and developer technical documentation supporting mobile self-service new connection workflows.",
    challenge: "Complex SAP service connection workflows required rapid status mapping for customer self-service channels and technical teams.",
    architecture: "Engineered structured lookup matrices (Master_SAP_Tree & Developer_Guide_Tree) paired with clear API/workflow documentation.",
    outcome: "Accelerated troubleshooting and standardized self-service status resolution across technical and support teams.",
    tags: ["Systems Analysis", "SAP Workflow", "Technical Docs", "Data Modeling"],
    liveUrl: null,
    repoUrl: "https://github.com/LemmaTadesse"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderProjects("all");
  initFilters();
  initModal();
  initCopyButtons();
  initContactForm();
  document.getElementById("current-year").textContent = new Date().getFullYear();
});

/* ==========================================================================
   Theme Management (Dark Mode Default + LocalStorage Persistence)
   ========================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem("lemma-portfolio-theme") || "dark";
  applyTheme(savedTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("lemma-portfolio-theme", next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const sunIcon = document.getElementById("sun-icon");
  const moonIcon = document.getElementById("moon-icon");

  if (theme === "light") {
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
  } else {
    moonIcon.classList.add("hidden");
    sunIcon.classList.remove("hidden");
  }
}

/* ==========================================================================
   Project Grid & Filtering
   ========================================================================== */
function renderProjects(filter) {
  const grid = document.getElementById("projects-grid");
  const filtered = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered.map((project) => `
    <article class="project-card">
      <div>
        <div class="project-meta">
          <span class="project-type">${project.categoryLabel}</span>
          <span class="project-impact-badge">${project.impact}</span>
        </div>
        <h3>${project.title}</h3>
        <p class="project-desc">${project.summary}</p>
        <div class="tag-list">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
      <div class="project-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-project-id="${project.id}">
          Architecture Details
        </button>
        ${project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live System &nearr;</a>`
          : `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">GitHub &nearr;</a>`
        }
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });
}

/* ==========================================================================
   Case Study Modal
   ========================================================================== */
function initModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const backdrop = document.getElementById("modal-backdrop");

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  document.getElementById("modal-category").textContent = `${project.categoryLabel} • ${project.impact}`;
  document.getElementById("modal-title").textContent = project.title;

  document.getElementById("modal-body").innerHTML = `
    <div class="modal-section">
      <h4>Business &amp; Operational Challenge</h4>
      <p class="muted">${project.challenge}</p>
    </div>
    <div class="modal-section">
      <h4>Technical Architecture &amp; Implementation</h4>
      <p class="muted">${project.architecture}</p>
    </div>
    <div class="modal-section">
      <h4>Enterprise Outcome &amp; ROI</h4>
      <p class="muted">${project.outcome}</p>
    </div>
    <div class="modal-section">
      <h4>Technologies Used</h4>
      <div class="tag-list">
        ${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
    <div class="project-actions">
      ${project.liveUrl
        ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Launch Live Deployment &nearr;</a>`
        : ""
      }
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View GitHub Profile &nearr;</a>
    </div>
  `;

  const modal = document.getElementById("project-modal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

/* ==========================================================================
   One-Click Email Copy & Toast Feedback
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* ==========================================================================
   Contact Form (Mailto Composer + Ctrl+Enter Shortcut)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const textarea = document.getElementById("project-message");

  textarea.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const scope = document.getElementById("project-scope").value;
    const message = textarea.value.trim();

    const subject = encodeURIComponent(`[Enterprise Inquiry: ${scope}] from ${name}`);
    const body = encodeURIComponent(
      `Name / Organization: ${name}\nReply Email: ${email}\nInquiry Scope: ${scope}\n\nProject Details:\n${message}`
    );

    showToast("Opening your email client with pre-filled brief...");
    window.location.href = `mailto:lemmatadesse908@gmail.com?subject=${subject}&body=${body}`;
  });
}