/* ============ DATA ============ */
const techStack = [
  { name: "HTML5", category: "frontend", icon: "html5-plain" },
  { name: "CSS3", category: "frontend", icon: "css3-plain" },
  { name: "JavaScript", category: "frontend", icon: "javascript-plain" },
  { name: "React", category: "frontend", icon: "react-plain" },
  { name: "Vue.js", category: "frontend", icon: "vuejs-plain" },
  { name: "Tailwind CSS", category: "frontend", icon: "tailwindcss-plain" },
  { name: "Flutter", category: "frontend", icon: "flutter-plain" },

  { name: "Node.js", category: "backend", icon: "nodejs-plain" },
  { name: "MySQL", category: "backend", icon: "mysql-plain" },
  { name: "PostgreSQL", category: "backend", icon: "postgresql-plain" },
  { name: "REST API", category: "backend", icon: "fastapi-plain" },
  { name: "Firebase", category: "backend", icon: "firebase-plain" },

  { name: "Git", category: "tools", icon: "github-plain" },
  { name: "Figma", category: "tools", icon: "figma-plain" },
  { name: "VSCode", category: "tools", icon: "vscode-plain" },
  { name: "Arduino IDE", category: "tools", icon: "arduino-plain" },
  {
    name: "Android Studio",
    category: "tools",
    icon: "androidstudio-plain-wordmark",
  },
  { name: "AI Agent", category: "tools", icon: "claudecode-plain" },
];

const projects = [
  {
    id: 1,
    title: "Trabass",
    description:
      "Sistem Keamanan Sepeda Sewa Berbasis IoT. Menggunakan perangkat mikrokontroler ESP32 dan sensor GPS Neo-6M dengan memanfaatkan jaringan GSM dari modul SIM800L untuk mengupload data melalui MQTT",
    tags: ["React", "Node.js", "Mysql", "Mosquitto", "Arduino", "Midtrans"],
    image: "assets/images/projects/project-1.jpeg",
    repo: "https://github.com/rizkyadde23/Trabass_IoT_Frontend",
  },
  {
    id: 2,
    title: "SehatYuk",
    description:
      "Aplikasi Artikel Kesehatan. Dengan sistem autentikasi dan database per user sehingga dapat aplikasi yang berbasis personalisasi serta penyimpanan riwayat baca user.",
    tags: ["Flutter", "Firebase", "Mobile", "Android Studio"],
    image: "assets/images/projects/project-2.jpeg",
    repo: "https://github.com/farielzky/sehatyuk-app",
  },
  {
    id: 3,
    title: "ALPRO",
    description:
      "Website Pembacaan Plat Nomor Kendaraan. Website pembacaan plat nomor kendaraan menggunakan pengolahan citra berbasis YoloV8n dan OCR",
    tags: ["Python", "YOLOV8n", "OCR", "Image Processing", "Machine Learning"],
    image: "assets/images/projects/project-3.jpeg",
    repo: "https://github.com/rizkyadde23/PC_Plat_Kendaraan",
  },
];

const experience = [
  {
    year: "May 2026 - now",
    title: "Member of Mobile Development Division",
    company: "Information Technology Club UPNYK",
    details: "",
  },
  {
    year: "March 2026 - Desember 2026",
    title: "Head of Academic and Research Division",
    company: "Badan Eksekutif Mahasiswa Fakultas Teknik Industri UPNYK",
    details: "",
  },
  {
    year: "March 2025 - Desember 2025",
    title: "Staff of Ministry of Development, Career, and Innovation",
    company: "Badan Eksekutif Mahasiswa Keluarga Mahasiswa UPNYK",
    details: "",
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
    title: "Kecerdasan Artifisial No-Code Studio",
    issuer: "Digital Talent Scholarship 2026",
    year: "2026",
    image: "assets/images/certificates/cert-1.jpg",
    credentialLink: "",
  },
  {
    id: 2,
    title: "AMD Tech Gen Talkshow",
    issuer: "AMD Ryzen AI",
    year: "2026",
    image: "assets/images/certificates/cert-2.jpg",
    credentialLink: "",
  },
  {
    id: 3,
    title: "Intelligent by Design: Build an AI Agent",
    issuer: "IBM Skillsbuild",
    year: "2026",
    image: "assets/images/certificates/cert-3.jpg",
    credentialLink: "",
  },
  {
    id: 4,
    title: "Introduction to Large Language Models",
    issuer: "IBM Skillsbuild",
    year: "2026",
    image: "assets/images/certificates/cert-4.jpg",
    credentialLink: "",
  },
  {
    id: 5,
    title: "Dart & Flutter : The Complete Flutter Development Course",
    issuer: "Udemy Course",
    year: "2026",
    image: "assets/images/certificates/cert-5.jpg",
    credentialLink: "",
  },
];

/* ============ RENDER FUNCTIONS ============ */
function renderTechStack() {
  const techGrid = document.getElementById("techGrid");
  techGrid.innerHTML = techStack
    .map(
      (tech) => `
    <div class="tech-card" data-category="${tech.category}">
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
      <div class="project-card__image">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
      </div>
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
      <h2 class="experience-item__company">${exp.company}</h2>
      <p class="experience-item__title">${exp.title}</p>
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
  if (!certGallery) return;

  certGallery.innerHTML = certificates
    .map((cert, index) => {
      const isImage = cert.image.includes("/") || cert.image.includes(".");
      const imageHTML = isImage
        ? `<img src="${cert.image}" alt="${cert.title} logo" />`
        : `<i class="${cert.image}"></i>`;

      return `
    <div class="cert-card" data-cert-id="${cert.id}" style="animation-delay: ${index * 0.08}s">
      <div class="cert-card__image">${imageHTML}</div>
      <div class="cert-card__info">
        <h4 class="cert-card__title">${cert.title}</h4>
        <p class="cert-card__issuer">${cert.issuer}</p>
        <p class="cert-card__year">${cert.year}</p>
      </div>
    </div>
  `;
    })
    .join("");

  // Add click listeners to open modal
  certGallery.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", () => {
      const certId = parseInt(card.dataset.certId, 10);
      const cert = certificates.find((c) => c.id === certId);
      if (cert) openCertModal(cert);
    });
  });
}

/* ============ MODAL FUNCTIONS ============ */
function openCertModal(cert) {
  if (!cert) return;
  const modal = document.getElementById("certModal");
  const modalImage = document.getElementById("modalImage");
  const modalLink = document.getElementById("modalLink");
  const isImage = cert.image?.includes("/") || cert.image?.includes(".");
  if (isImage) {
    modalImage.src = cert.image;
    modalImage.alt = cert.title;
    modalImage.style.display = "block";
  } else {
    modalImage.src = "";
    modalImage.style.display = "none";
  }
  document.getElementById("modalTitle").textContent = cert.title;
  document.getElementById("modalIssuer").textContent = cert.issuer;
  document.getElementById("modalYear").textContent = cert.year;
  if (cert.credentialLink) {
    modalLink.href = cert.credentialLink;
    modalLink.style.display = "inline-block";
  } else {
    modalLink.removeAttribute("href");
    modalLink.style.display = "none";
  }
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
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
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

    // Loading state
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.classList.add("is-loading");
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> SENDING...`;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "ef8c661c-75c0-45c2-acb0-35870dd81508",
          name,
          email,
          message,
        }),
      });
      const data = await response.json();

      if (data.success) {
        notificationText.innerHTML = `<i class="fas fa-check-circle"></i> Terima kasih, ${name}! Pesan Anda telah diterima. Saya akan segera menghubungi Anda!`;
        notification.classList.remove("hidden");
        form.reset();
      } else {
        notificationText.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Kirim gagal: ${data.message || "Unknown error"}`;
        notification.classList.remove("hidden");
      }
    } catch (err) {
      notificationText.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Terjadi kesalahan jaringan. Coba lagi nanti.`;
      notification.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove("is-loading");
      submitBtn.innerHTML = originalBtnHTML;
    }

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

/* ============ SPIDEY LOADER (no physics - static with CSS animation) ============ */
/* From Uiverse.io by TechByElijah - https://uiverse.io/TechByElijah/ugly-termite-49 */
/* MIT License, Copyright (c) TechByElijah (Eli-gantStyle) */
function setupSpideyLoader() {
  const loader = document.querySelector(".spidey-loader-container");
  const anchor = document.querySelector(".spidey-anchor");
  const web = document.querySelector(".spidey-web");
  const rope = document.querySelector(".spidey-loader-container .rope");

  if (!loader || !anchor || !rope) return;

  // Position loader centered; rope swing handled by CSS animation only
  loader.style.transform = "translate(0, 0)";

  // Web line hangs from navbar anchor down to loader center
  const loaderRect = loader.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();
  const anchorX = anchorRect.left + anchorRect.width / 2;
  const anchorY = anchorRect.top + anchorRect.height / 2;
  const loaderX = loaderRect.left + loaderRect.width / 2;
  const loaderY = loaderRect.top + loaderRect.height / 2;

  const dx = loaderX - anchorX;
  const dy = loaderY - anchorY;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  if (web) {
    web.style.position = "absolute";
    web.style.top = `${anchorY}px`;
    web.style.left = `${anchorX}px`;
    web.style.width = "0.15em";
    web.style.height = `${length}px`;
    web.style.backgroundColor = "#fff";
    web.style.transformOrigin = "top center";
    web.style.transform = `rotate(${angle}deg)`;
    web.style.zIndex = "5";
    web.style.pointerEvents = "none";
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
