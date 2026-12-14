/* ============ DATA ============ */
const techStack = [
  { name: "HTML5", category: "frontend", level: 95, icon: "html5" },
  { name: "CSS3", category: "frontend", level: 95, icon: "css3" },
  { name: "JavaScript", category: "frontend", level: 90, icon: "javascript" },
  { name: "React", category: "frontend", level: 85, icon: "react" },
  { name: "Vue.js", category: "frontend", level: 80, icon: "vuejs" },
  { name: "Tailwind CSS", category: "frontend", level: 90, icon: "tailwindcss" },

  { name: "Node.js", category: "backend", level: 80, icon: "nodejs" },
  { name: "Express.js", category: "backend", level: 80, icon: "express" },
  { name: "MongoDB", category: "backend", level: 75, icon: "mongodb" },
  { name: "PostgreSQL", category: "backend", level: 70, icon: "postgresql" },
  { name: "REST API", category: "backend", level: 85, icon: "fastapi" },

  { name: "Git", category: "tools", level: 90, icon: "git" },
  { name: "Figma", category: "tools", level: 88, icon: "figma" },
  { name: "VSCode", category: "tools", level: 95, icon: "vscode" },
  { name: "ChatGPT/Claude", category: "tools", level: 90, icon: "openai" },
  { name: "Webpack", category: "tools", level: 70, icon: "webpack" },
];

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Platform e-commerce full-stack dengan React, Node.js, dan MongoDB. Fitur cart, payment integration, user auth, dan dashboard admin.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "fas fa-shopping-cart",
    repo: "https://github.com/rizkyaddrachmad/ecommerce-platform",
  },
  {
    id: 2,
    title: "Portfolio Dashboard",
    description:
      "Dashboard interaktif untuk memantau project, stats, dan analytics real-time. Dibangun dengan Vue.js dan Firebase.",
    tags: ["Vue.js", "Firebase", "Chart.js", "Responsive"],
    image: "fas fa-chart-line",
    repo: "https://github.com/rizkyaddrachmad/portfolio-dashboard",
  },
  {
    id: 3,
    title: "Mobile App UI Kit",
    description:
      "Komprehensif mobile UI kit library dengan 50+ komponen reusable. Figma design system + React component library.",
    tags: ["Figma", "React", "Design System", "Storybook"],
    image: "fas fa-mobile-alt",
    repo: "https://github.com/rizkyaddrachmad/mobile-ui-kit",
  },
  {
    id: 4,
    title: "UI Kit",
    description:
      "UI kit library dengan 50+ komponen reusable. Figma design system + React component library.",
    tags: ["Figma", "React", "Design System", "Storybook"],
    image: "fas fa-mobile-alt",
    repo: "https://github.com/rizkyaddrachmad/mobile-ui-kit",
  },
];

const experience = [
  {
    year: "2023 - Present",
    title: "Senior Frontend Developer",
    company: "Tech Studio Jakarta",
    details:
      "Lead frontend team, architect scalable components, mentor junior developers. Implemented performance optimization reducing load time 60%.",
  },
  {
    year: "2021 - 2023",
    title: "Full-Stack Developer",
    company: "Digital Agency Plus",
    details:
      "Developed 15+ client projects, built REST APIs, managed databases. Specialized in React ecosystem dan responsive design.",
  },
  {
    year: "2020 - 2021",
    title: "Frontend Developer",
    company: "Startup Momentum",
    details:
      "Built UI components, optimized web performance. Learned agile development dan collaborated dengan cross-functional teams.",
  },
  {
    year: "2019 - 2020",
    title: "Web Developer Intern",
    company: "PT. Web Solutions",
    details:
      "First professional role. Learned HTML, CSS, JavaScript foundations. Contributed to 5+ live projects.",
  },
];

const education = [
  {
    name: "SMA Negeri 1 Kota Mungkid",
    program: "Math & Science Program (MIPA)",
    year: "2021 - 2024",
    logo: "assets/images/logos/logo-sma.png",
  },
  {
    name: "Universitas Pembangunan Nasional 'Veteran' Yogyakarta",
    program: "Informatics",
    year: "2024 - Now",
    logo: "assets/images/logos/logo-kampus.png",
  },
];

const certificates = [
  {
    id: 1,
    title: "React Advanced Patterns",
    issuer: "Udemy",
    year: "2023",
    image: "fas fa-certificate",
    credentialLink: "https://udemy.com/certificate/react-advanced",
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    issuer: "Codecademy",
    year: "2022",
    image: "fas fa-certificate",
    credentialLink: "https://codecademy.com/certificate/fullstack",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    issuer: "Google Design Academy",
    year: "2022",
    image: "fas fa-certificate",
    credentialLink: "https://google.com/certificate/uiux",
  },
  {
    id: 4,
    title: "JavaScript Mastery",
    issuer: "freeCodeCamp",
    year: "2021",
    image: "fas fa-certificate",
    credentialLink: "https://freecodecamp.org/certificate/js",
  },
];

/* ============ RENDER FUNCTIONS ============ */
function renderTechStack() {
  const techGrid = document.getElementById("techGrid");
  techGrid.innerHTML = techStack
    .map(
      (tech, index) => `
    <div class="tech-card" data-category="${tech.category}" style="animation-delay: ${index * 0.08}s">
      <div class="tech-card__icon"><i class="devicon-${tech.icon} colored" style="font-size: 3.5rem;"></i></div>
      <div class="tech-card__name">${tech.name}</div>
    </div>
  `,
    )
    .join("");
}

function renderProjects() {
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = projects
    .map(
      (project, index) => `
    <div class="project-card" style="animation-delay: ${index * 0.15}s">
      <div class="project-card__badge">MISSION ${String(index + 1).padStart(2, "0")}</div>
      <div class="project-card__image"><i class="${project.image}"></i></div>
      <div class="project-card__content">
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__description">${project.description}</p>
        <div class="project-card__tags">
          ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
        <div class="project-card__action">
          <a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">VIEW REPO →</a>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

function renderExperience() {
  const timeline = document.getElementById("experienceTimeline");
  timeline.innerHTML = experience
    .map(
      (exp, index) => `
    <div class="experience-item" style="animation-delay: ${index * 0.1}s">
      <div class="experience-item__year">${exp.year}</div>
      <h3 class="experience-item__title">${exp.title}</h3>
      <p class="experience-item__company">${exp.company}</p>
      <p class="experience-item__details">${exp.details}</p>
    </div>
  `,
    )
    .join("");
}

function renderEducation() {
  const eduGrid = document.getElementById("educationGrid");
  eduGrid.innerHTML = education
    .map((edu) => {
      const isImage = edu.logo.includes("/") || edu.logo.includes(".");
      const logoHTML = isImage
        ? `<img src="${edu.logo}" alt="Logo ${edu.name}" class="education-card__logo-img" />`
        : edu.logo;

      return `
        <div class="education-card">
          <div class="education-card__logo">${logoHTML}</div>
          <h3 class="education-card__name">${edu.name}</h3>
          <p class="education-card__program">${edu.program}</p>
          <p class="education-card__year">${edu.year}</p>
        </div>
      `;
    })
    .join("");
}

function renderCertificates() {
  const certGallery = document.getElementById("certificatesGallery");
  certGallery.innerHTML = certificates
    .map(
      (cert, index) => `
    <div class="cert-card" data-cert-id="${cert.id}" style="animation-delay: ${index * 0.08}s">
      <div class="cert-card__image"><i class="${cert.image}"></i></div>
      <div class="cert-card__info">
        <h4 class="cert-card__title">${cert.title}</h4>
        <p class="cert-card__issuer">${cert.issuer}</p>
        <p class="cert-card__year">${cert.year}</p>
      </div>
    </div>
  `,
    )
    .join("");

  // Add click listeners to open modal
  document.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", () => {
      const certId = parseInt(card.dataset.certId);
      const cert = certificates.find((c) => c.id === certId);
      openCertModal(cert);
    });
  });
}

/* ============ MODAL FUNCTIONS ============ */
function openCertModal(cert) {
  const modal = document.getElementById("certModal");
  document.getElementById("modalImage").src = "";
  document.getElementById("modalImage").alt = cert.title;
  document.getElementById("modalTitle").textContent = cert.title;
  document.getElementById("modalIssuer").textContent = cert.issuer;
  document.getElementById("modalYear").textContent = cert.year;
  document.getElementById("modalLink").href = cert.credentialLink;
  modal.classList.add("active");
}

function closeCertModal() {
  document.getElementById("certModal").classList.remove("active");
}

/* ============ FILTER TECH ============ */
function setupTechFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
      btn.classList.add("filter-btn--active");

      const filter = btn.dataset.filter;
      const techCards = document.querySelectorAll(".tech-card");

      techCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
          setTimeout(() => {
            card.style.animation = "none";
            setTimeout(() => {
              card.style.animation = "slideIn 0.5s ease-out";
            }, 10);
          }, 10);
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

/* ============ HOVER ONOMATOPOEIA ============ */
function setupTechHoverEffects() {
  const techCards = document.querySelectorAll(".tech-card");
  const onomatopoeia = [
    "ZAP!",
    "POW!",
    "BAM!",
    "BOOM!",
    "CLICK!",
    "MAX!",
    "NICE!",
  ];

  techCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      const random =
        onomatopoeia[Math.floor(Math.random() * onomatopoeia.length)];
      const element = document.createElement("div");
      element.className = "onomatopoeia";
      element.textContent = random;
      element.style.left = Math.random() * 100 + "%";
      card.appendChild(element);

      setTimeout(() => {
        element.remove();
      }, 600);
    });
  });
}

/* ============ SCROLL PROGRESS ============ */
function setupScrollProgress() {
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + "%";
  });
}

/* ============ INTERSECTION OBSERVER - REVEAL ============ */
function setupRevealAnimations() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ============ MOBILE MENU ============ */
function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const headerMenu = document.getElementById("headerMenu");

  menuToggle.addEventListener("click", () => {
    headerMenu.classList.toggle("active");
  });

  headerMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      headerMenu.classList.remove("active");
    });
  });
}

/* ============ SMOOTH SCROLL ============ */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

/* ============ CONTACT FORM ============ */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const notification = document.getElementById("formNotification");
  const notificationText = document.getElementById("notificationText");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const message = document.getElementById("messageInput").value.trim();

    // Reset errors
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";

    let isValid = true;

    if (!name) {
      document.getElementById("nameError").textContent =
        "Nama tidak boleh kosong";
      isValid = false;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("emailError").textContent = "Email tidak valid";
      isValid = false;
    }

    if (!message) {
      document.getElementById("messageError").textContent =
        "Pesan tidak boleh kosong";
      isValid = false;
    }

    if (!isValid) return;

    // Success
    notificationText.innerHTML = `<i class="fas fa-check-circle"></i> Terima kasih, ${name}! Pesan Anda telah diterima. Saya akan segera menghubungi Anda!`;
    notification.classList.remove("hidden");

    form.reset();

    setTimeout(() => {
      notification.classList.add("hidden");
    }, 5000);
  });
}

/* ============ MODAL CLOSE ============ */
function setupModalClose() {
  const modal = document.getElementById("certModal");
  const modalClose = document.getElementById("modalClose");
  const modalOverlay = document.getElementById("modalOverlay");

  modalClose.addEventListener("click", closeCertModal);
  modalOverlay.addEventListener("click", closeCertModal);
}

/* ============ SPIDEY LOADER INTERACTIVITY ============ */
/* From Uiverse.io by TechByElijah - https://uiverse.io/TechByElijah/ugly-termite-49 */
/* MIT License, Copyright (c) TechByElijah (Eli-gantStyle) */
function setupSpideyLoader() {
  const loader = document.querySelector(".spidey-loader-container");
  const rope = document.querySelector(".spidey-loader-container .rope");
  const eyes = document.querySelectorAll(".spidey-loader-container .eye-l, .spidey-loader-container .eye-r");
  const hands = document.querySelectorAll(".spidey-loader-container .hand-l, .spidey-loader-container .hand-r");
  const web = document.querySelector(".spidey-web");
  const anchor = document.querySelector(".spidey-anchor");

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;
  let currentX = 0;
  let currentY = 0;
  let velocityX = 0;
  let velocityY = 0;
  const maxRadius = 130;
  const friction = 0.92;

  // Store initial anchor position
  const anchorRect = anchor.getBoundingClientRect();
  const loaderRect = loader.getBoundingClientRect();
  const anchorX = anchorRect.left - loaderRect.left + anchorRect.width / 2;
  const anchorY = anchorRect.top - loaderRect.top + anchorRect.height / 2;

  // Hand animation (sine wave when not dragging)
  let handPhase = 0;
  setInterval(() => {
    if (!isDragging) {
      handPhase += 0.05;
      const handSwing = Math.sin(handPhase) * 15;
      hands.forEach((hand, i) => {
        const isRight = hand.classList.contains("hand-r");
        const baseRotation = isRight ? -22 : 22;
        hand.style.transform = `rotate(${baseRotation + handSwing}deg)`;
      });
    }
  }, 30);

  // Eye interaction (hover = red, click = green)
  eyes.forEach((eye) => {
    eye.addEventListener("mouseenter", () => {
      eye.style.backgroundColor = "#ff0000";
    });
    eye.addEventListener("mouseleave", () => {
      eye.style.backgroundColor = "#ffffff";
    });
    eye.addEventListener("click", () => {
      eye.style.backgroundColor = "#00ff00";
      setTimeout(() => {
        eye.style.backgroundColor = "#ffffff";
      }, 300);
    });
  });

  loader.addEventListener("mousedown", (e) => {
    isDragging = true;
    loader.classList.add("dragging");
    const rect = rope.getBoundingClientRect();
    const loaderRect = loader.getBoundingClientRect();
    offsetX = e.clientX - loaderRect.left - currentX;
    offsetY = e.clientY - loaderRect.top - currentY;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const loaderRect = loader.getBoundingClientRect();
    const newX = e.clientX - loaderRect.left - offsetX;
    const newY = e.clientY - loaderRect.top - offsetY;

    // Calculate distance from anchor
    const dx = newX - anchorX;
    const dy = newY - anchorY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Constrain to maxRadius
    if (distance > maxRadius) {
      const angle = Math.atan2(dy, dx);
      currentX = anchorX + Math.cos(angle) * maxRadius;
      currentY = anchorY + Math.sin(angle) * maxRadius;
    } else {
      currentX = newX;
      currentY = newY;
    }

    updateSpideyPosition();
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
    loader.classList.remove("dragging");
    // Spring return to center
    animateReturn();
  });

  // Touch support
  loader.addEventListener("touchstart", (e) => {
    isDragging = true;
    loader.classList.add("dragging");
    const touch = e.touches[0];
    const rect = rope.getBoundingClientRect();
    const loaderRect = loader.getBoundingClientRect();
    offsetX = touch.clientX - loaderRect.left - currentX;
    offsetY = touch.clientY - loaderRect.top - currentY;
  });

  document.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const loaderRect = loader.getBoundingClientRect();
    const newX = touch.clientX - loaderRect.left - offsetX;
    const newY = touch.clientY - loaderRect.top - offsetY;

    const dx = newX - anchorX;
    const dy = newY - anchorY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > maxRadius) {
      const angle = Math.atan2(dy, dx);
      currentX = anchorX + Math.cos(angle) * maxRadius;
      currentY = anchorY + Math.sin(angle) * maxRadius;
    } else {
      currentX = newX;
      currentY = newY;
    }

    updateSpideyPosition();
  });

  document.addEventListener("touchend", () => {
    isDragging = false;
    loader.classList.remove("dragging");
    animateReturn();
  });

  function updateSpideyPosition() {
    rope.style.transform = `translateX(calc(-50% + ${currentX - anchorX}px)) rotate(${Math.atan2(currentY - anchorY, currentX - anchorX) * (180 / Math.PI)}deg)`;
    loader.style.transform = `translate(${currentX}px, ${currentY}px)`;

    // Update web line
    if (web) {
      const webLength = Math.sqrt(Math.pow(currentX - anchorX, 2) + Math.pow(currentY - anchorY, 2));
      web.style.height = webLength + "px";
      web.style.transform = `translateX(-50%) rotate(${Math.atan2(currentY - anchorY, currentX - anchorX) * (180 / Math.PI)}deg)`;
    }
  }

  function animateReturn() {
    const springStrength = 0.1;
    const returnInterval = setInterval(() => {
      velocityX += (anchorX - currentX) * springStrength;
      velocityY += (anchorY - currentY) * springStrength;

      velocityX *= friction;
      velocityY *= friction;

      currentX += velocityX;
      currentY += velocityY;

      updateSpideyPosition();

      if (Math.abs(velocityX) < 0.5 && Math.abs(velocityY) < 0.5) {
        currentX = anchorX;
        currentY = anchorY;
        updateSpideyPosition();
        clearInterval(returnInterval);
      }
    }, 16);
  }
}

/* ============ INIT ============ */
function init() {
  renderTechStack();
  renderProjects();
  renderExperience();
  renderEducation();
  renderCertificates();

  setupTechFilter();
  setupTechHoverEffects();
  setupScrollProgress();
  setupRevealAnimations();
  setupMobileMenu();
  setupSmoothScroll();
  setupContactForm();
  setupModalClose();
  setupSpideyLoader();

  // Add staggered animation to project cards
  document.querySelectorAll(".project-card").forEach((card, i) => {
    card.style.animationDelay = i * 0.15 + "s";
  });
}

document.addEventListener("DOMContentLoaded", init);
