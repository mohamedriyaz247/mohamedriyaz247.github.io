const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("show");
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  themeToggle?.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
applyTheme(document.documentElement.dataset.theme || "light");
themeToggle?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (_) {}
});

const loader = document.getElementById("loader");
window.addEventListener("load", () => {
  window.setTimeout(() => loader?.classList.add("loaded"), 650);
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("revealed");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

const scrollProgress = document.getElementById("scrollProgress");
function updateScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
}
addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("filtered-out", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalType = document.getElementById("modalType");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const projectDetails = {
  sentiment: {
    title: "IMDb Sentiment Analysis",
    type: "NLP & Machine Learning",
    description: "Built a binary sentiment classifier for IMDb reviews using text preprocessing and TF-IDF feature extraction. Trained and evaluated Scikit-learn models to classify positive and negative review samples.",
    tags: ["Python", "Pandas", "NumPy", "NLP", "TF-IDF", "Scikit-learn"]
  },
  streaming: {
    title: "Streaming Platform Clone",
    type: "2024 · Front-End Development",
    description: "Created a responsive streaming-platform prototype inspired by a modern entertainment interface. Implemented key layouts and UI components with HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript", "Git", "GitHub"]
  },
  motion: {
    title: "Moving Object Detection",
    type: "2023 · Computer Vision",
    description: "Developed a Python and OpenCV application that processes video frames to identify moving objects using image-processing and object-tracking concepts.",
    tags: ["Python", "OpenCV", "Computer Vision", "Image Processing"]
  }
};

function openProject(card) {
  const details = projectDetails[card.dataset.project];
  if (!details || !projectModal) return;
  modalTitle.textContent = details.title;
  modalType.textContent = details.type;
  modalDescription.textContent = details.description;
  modalTags.replaceChildren(...details.tags.map((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  projectModal.showModal();
  document.body.classList.add("modal-open");
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => openProject(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card);
    }
  });
});

projectModal?.querySelector(".modal-close")?.addEventListener("click", () => projectModal.close());
projectModal?.addEventListener("close", () => document.body.classList.remove("modal-open"));
projectModal?.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
