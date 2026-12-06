// =========================================================
// SHAHU NIKAM — EDITORIAL PORTFOLIO SCRIPT
// =========================================================

// 1. Scroll Progress Bar
const scrollBar = document.getElementById("scrollBar");
window.addEventListener("scroll", () => {
  if (!scrollBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
});

// 2. Resume Quick-Access: Open in New Tab AND Trigger Download Simultaneously
document.querySelectorAll(".js-cv-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    const pdfUrl = trigger.getAttribute("href");
    if (!pdfUrl) return;

    // Open in new tab for instant preview
    window.open(pdfUrl, "_blank", "noopener,noreferrer");

    // Trigger file download
    const dlLink = document.createElement("a");
    dlLink.href = pdfUrl;
    dlLink.download = "Shahu_Nikam_Resume.pdf";
    document.body.appendChild(dlLink);
    dlLink.click();
    dlLink.remove();
  });
});

// 3. Mobile Navigation Drawer
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.classList.toggle("active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 4. Section Reveal + Skill Bar Animation on Intersection
const revealSections = document.querySelectorAll(".reveal");
const skillFills = document.querySelectorAll(".skill-fill");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        if (entry.target.id === "skills") {
          skillFills.forEach((bar) => {
            const target = bar.getAttribute("data-width");
            if (target) bar.style.width = target;
          });
        }
      }
    });
  },
  { threshold: 0.1 }
);

revealSections.forEach((sec) => sectionObserver.observe(sec));

// 5. Project Case Study Modal Data (Resume + GitHub Repositories)
const PROJECT_DATA = {
  anizoo: {
    num: "01",
    title: "ANI-zOO AI – Smart Animal Image Classifier",
    stack: "Flask · TensorFlow / Keras (MobileNetV2) · SQLite",
    bullets: [
      "Built an AI-powered Flask web application that identifies animals from uploaded images using a MobileNetV2-based Keras model.",
      "Implemented user authentication (registration, login, logout with hashed passwords) and SQLite-backed prediction history.",
      "Added an active-learning loop where low-confidence predictions can be labeled by users to grow the training dataset."
    ],
    links: [
      { label: "View Repository on GitHub", href: "https://github.com/shahu-nikam/ANI-zOO-AI" }
    ]
  },
  deltadetect: {
    num: "02",
    title: "DeltaDetect – AI Content & Plagiarism Detection",
    stack: "Python · NLP · SQLite · IJIRT Published",
    bullets: [
      "Developed a web-based prototype for assessing AI-generated content and document originality.",
      "Implemented text extraction and statistical feature analysis to generate interpretable content scores.",
      "Designed a hybrid similarity approach using TF-IDF, cosine similarity, and sentence embeddings.",
      "Co-authored a research paper: DeltaDetect AI-Powered Plagiarism Detection and Automated Report Generation, IJIRT, Vol. 13, Issue 5, October 2026 (Paper ID: 209569)."
    ],
    links: [
      { label: "View GitHub Profile", href: "https://github.com/shahu-nikam" }
    ]
  },
  deplib: {
    num: "03",
    title: "DEPLIB – Automated Application Deployment Platform",
    stack: "Flask · SQLite · scikit-learn",
    bullets: [
      "Built a lightweight platform to deploy Flask applications from ZIP files with automated setup.",
      "Automated dependency installation, port allocation, and application process management.",
      "Used machine learning models to estimate startup time and deployment success probability."
    ],
    links: [
      { label: "View GitHub Profile", href: "https://github.com/shahu-nikam" }
    ]
  },
  spaceshooter: {
    num: "04",
    title: "Space Shooter – 2D Arcade Game",
    stack: "Python · Pygame",
    bullets: [
      "Developed a 2D arcade game with multiple difficulty levels, enemy types, and boss encounters.",
      "Implemented power-ups, combo scoring, lives, high scores, and interactive game menus.",
      "Designed game mechanics, collision detection, and real-time score tracking."
    ],
    links: [
      { label: "View Repository on GitHub", href: "https://github.com/shahu-nikam/Spaceshooter" }
    ]
  },
  powerbi: {
    num: "05",
    title: "Sales KPI Dashboard & Analytics Pipeline",
    stack: "Power BI · Python · SQL · R3 Systems Internship",
    bullets: [
      "Analyzed datasets using Python to identify patterns, trends, and actionable insights at R3 Systems India Pvt. Ltd. (May 2026 – July 2026).",
      "Performed data cleaning, preprocessing, and exploratory analysis to improve data quality.",
      "Used SQL for data extraction and manipulation to support analysis and reporting.",
      "Built an interactive Power BI sales dashboard with KPI tracking, profit analysis, and dynamic filters."
    ],
    links: [
      { label: "Explore Portfolio Repo", href: "https://github.com/shahu-nikam/Portfolio" }
    ]
  }
};

const modal = document.getElementById("projectModal");
const modalNum = document.getElementById("modalNum");
const modalTitle = document.getElementById("modalTitle");
const modalStack = document.getElementById("modalStack");
const modalBullets = document.getElementById("modalBullets");
const modalActions = document.getElementById("modalActions");

function openProjectModal(key) {
  const data = PROJECT_DATA[key];
  if (!data || !modal) return;

  modalNum.textContent = data.num;
  modalTitle.textContent = data.title;
  modalStack.textContent = data.stack;
  modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  modalActions.innerHTML = data.links
    .map(
      (l) =>
        `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="btn-editorial">${l.label} &nearr;</a>`
    )
    .join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-item").forEach((card) => {
  const key = card.getAttribute("data-project");
  card.addEventListener("click", () => openProjectModal(key));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProjectModal(key);
    }
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeProjectModal);
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hidden) {
    closeProjectModal();
  }
});

// 6. Async Web3Forms Contact Submission
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.textContent = "Sending...";
    try {
      const formData = new FormData(contactForm);
      const res = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        formStatus.textContent = "Message sent! Thank you for reaching out.";
        contactForm.reset();
      } else {
        formStatus.textContent = "Could not send message. Please email shahunikam2008@gmail.com directly.";
      }
    } catch {
      formStatus.textContent = "Network error. Please email shahunikam2008@gmail.com directly.";
    }
  });
}
