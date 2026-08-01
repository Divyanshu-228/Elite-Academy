import { requireAuth } from "../supabase/auth.js";
await requireAuth();

// =============================================
//  NAVIGATION
// =============================================
const pageTitle = document.getElementById("pageTitle");
const sidebarItems = document.querySelectorAll(".nav-item");
const pageContainers = {
  dashboard: document.getElementById("page-dashboard"),
  hero: document.getElementById("page-hero"),
  about: document.getElementById("page-about"),
  courses: document.getElementById("page-courses"),
  updates: document.getElementById("page-updates"),
  faculty: document.getElementById("page-faculty"),
  gallery: document.getElementById("page-gallery"),
  testimonials: document.getElementById("page-testimonials"),
  faq: document.getElementById("page-faq"),
  contact: document.getElementById("page-contact"),
  enquiries: document.getElementById("page-enquiries"),
};
const pageNames = {
  dashboard: "Dashboard",
  hero: "Hero",
  about: "About",
  courses: "Courses",
  updates: "Latest Updates",
  faculty: "Faculty",
  gallery: "Gallery",
  testimonials: "Testimonials",
  faq: "FAQ",
  contact: "Contact",
  enquiries: "Enquiries",
};

function navigateTo(page) {
  Object.values(pageContainers).forEach((el) => el.classList.remove("active"));
  if (pageContainers[page]) pageContainers[page].classList.add("active");
  pageTitle.textContent = pageNames[page] || "Dashboard";
  sidebarItems.forEach((item) => item.classList.remove("active"));
  const activeItem = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (activeItem) activeItem.classList.add("active");
  closeSidebar();
}

document.querySelectorAll(".nav-item a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const page = this.dataset.page;
    if (page) navigateTo(page);
  });
});

const hamburger = document.getElementById("hamburgerBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

function toggleSidebar() {
  sidebar.classList.toggle("open");
  overlay.style.display = sidebar.classList.contains("open") ? "block" : "none";
}
function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.style.display = "none";
}
hamburger.addEventListener("click", toggleSidebar);
overlay.addEventListener("click", closeSidebar);

// =============================================
//  UTILITIES
// =============================================
function generateId() {
  return Date.now() + Math.random().toString(36).substr(2, 5);
}
function getCurrentDate() {
  return new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
function getCurrentTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// 🛠️ FIXED: inline SVG placeholder – no external dependencies
function getDefaultImage(width, height, bg, fg, text) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="#${bg}"/>
    <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" fill="#${fg}" font-family="sans-serif" font-size="${Math.min(width, height) * 0.08}px">${text}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// =============================================
//  MODAL SYSTEM
// =============================================
const modal = document.getElementById("universalModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalSave = document.getElementById("modalSave");
const modalCancel = document.getElementById("modalCancel");
const modalClose = document.getElementById("modalClose");

function openModal(title, bodyHTML, saveCallback) {
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHTML;
  modal.showModal();
  // Remove previous listeners
  const newSave = modalSave.cloneNode(true);
  modalSave.parentNode.replaceChild(newSave, modalSave);
  newSave.addEventListener("click", function (e) {
    if (saveCallback) saveCallback(e);
  });
  modalCancel.onclick = () => modal.close();
  modalClose.onclick = () => modal.close();
  modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.close();
  });
}
function closeModal() {
  modal.close();
}

// =============================================
//  CONFIRMATION DIALOG
// =============================================
const confirmDialog = document.getElementById("confirmationDialog");
const confirmMessage = document.getElementById("confirmMessage");
const confirmDeleteBtn = document.getElementById("confirmDelete");
const confirmCancelBtn = document.getElementById("confirmCancel");

function openDeleteConfirm(type, id, label) {
  const items = {
    hero: heroSlides,
    aboutCard: aboutCards,
    update: updates,
    course: courses,
    faculty: faculty,
    gallery: gallery,
    testimonial: testimonials,
    faq: faqs,
    enquiry: enquiries,
  };
  const item = items[type]?.find((i) => i.id === id);
  if (!item) return;
  confirmMessage.textContent = `Are you sure you want to delete this ${label}? This action cannot be undone.`;
  confirmDialog.showModal();
  const newDelete = confirmDeleteBtn.cloneNode(true);
  confirmDeleteBtn.parentNode.replaceChild(newDelete, confirmDeleteBtn);
  newDelete.addEventListener("click", function () {
    items[type] = items[type].filter((i) => i.id !== id);
    confirmDialog.close();
    const renderMap = {
      hero: renderHero,
      aboutCard: renderAbout,
      update: renderUpdates,
      course: renderCourses,
      faculty: renderFaculty,
      gallery: renderGallery,
      testimonial: renderTestimonials,
      faq: renderFAQ,
      enquiry: renderEnquiries,
    };
    if (renderMap[type]) renderMap[type]();
    showToast("success", `${label} deleted.`);
  });
  confirmCancelBtn.onclick = () => confirmDialog.close();
}

// =============================================
//  TOAST SYSTEM
// =============================================
const toast = document.getElementById("toast");
const toastTitle = toast.querySelector(".toast-title");
const toastMessage = toast.querySelector(".toast-message");
const toastIcon = toast.querySelector(".toast-icon");
const toastClose = toast.querySelector(".toast-close");
let toastTimeout;

function showToast(type, message) {
  const icons = { success: "✅", error: "❌", warning: "⚠️", info: "ℹ️" };
  toastIcon.textContent = icons[type] || "✅";
  toastTitle.textContent = type.charAt(0).toUpperCase() + type.slice(1);
  toastMessage.textContent = message;
  toast.className = "toast " + type;
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 4000);
}
toastClose.addEventListener("click", function () {
  toast.classList.remove("show");
  clearTimeout(toastTimeout);
});

// =============================================
//  HERO
// =============================================
let heroSlides = [
  {
    id: generateId(),
    title: "Welcome to Elite Academy",
    subtitle: "Shape Your Future with Us",
    image: getDefaultImage(800, 400, "0A2342", "ffffff", "Slide 1"),
  },
  {
    id: generateId(),
    title: "Expert Faculty",
    subtitle: "Learn from the Best",
    image: getDefaultImage(800, 400, "D4AF37", "0A2342", "Slide 2"),
  },
];

function renderHero() {
  const container = document.getElementById("heroContainer");
  if (!container) return;
  if (!heroSlides.length) {
    container.innerHTML = `
            <div class="empty-state">
                <svg class="empty-illustration" viewBox="0 0 200 150" fill="none" stroke="var(--gray-300)" stroke-width="1.5"><rect x="20" y="20" width="160" height="110" rx="8"/><circle cx="60" cy="55" r="15"/><rect x="100" y="45" width="60" height="20" rx="4"/><rect x="100" y="75" width="40" height="20" rx="4"/><rect x="100" y="105" width="50" height="20" rx="4"/><path d="M20 130h160" stroke-dasharray="4 4"/></svg>
                <h3>No Hero Slides</h3>
                <p>Start by adding your first hero slide.</p>
                <button class="btn btn-primary" id="emptyAddHeroBtn">Add Hero Slide</button>
            </div>
        `;
    document
      .getElementById("emptyAddHeroBtn")
      ?.addEventListener("click", openAddHeroModal);
    return;
  }
  let html = '<div class="hero-grid">';
  heroSlides.forEach((slide, idx) => {
    html += `
            <div class="hero-card" data-id="${slide.id}">
                <div class="hero-card-image"><img src="${slide.image}" alt="${slide.title}"></div>
                <div class="hero-card-content">
                    <div class="hero-card-header"><span class="hero-slide-number">#${idx + 1}</span><span class="badge badge-published">Published</span></div>
                    <h4>${slide.title}</h4>
                    <p>${slide.subtitle}</p>
                    <div class="hero-card-actions">
                        <button class="btn btn-sm btn-outline" data-action="editHero" data-id="${slide.id}">Edit</button>
                        <button class="btn btn-sm btn-danger" data-action="deleteHero" data-id="${slide.id}">Delete</button>
                        <button class="btn btn-sm btn-ghost" data-action="moveHeroUp" data-id="${slide.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                        <button class="btn btn-sm btn-ghost" data-action="moveHeroDown" data-id="${slide.id}" ${idx === heroSlides.length - 1 ? "disabled" : ""}>↓</button>
                    </div>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleHeroAction(action, id);
    });
  });
}

function handleHeroAction(action, id) {
  if (action === "editHero") openEditHeroModal(id);
  else if (action === "deleteHero") openDeleteConfirm("hero", id, "hero slide");
  else if (action === "moveHeroUp") moveHero(id, -1);
  else if (action === "moveHeroDown") moveHero(id, 1);
}
function moveHero(id, dir) {
  const idx = heroSlides.findIndex((s) => s.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= heroSlides.length) return;
  [heroSlides[idx], heroSlides[newIdx]] = [heroSlides[newIdx], heroSlides[idx]];
  renderHero();
  showToast("success", "Slide reordered.");
}
function openAddHeroModal() {
  const html = `
        <div class="form-group"><label class="form-label">Hero Title</label><input type="text" class="form-control" id="heroTitle" placeholder="Enter title" required></div>
        <div class="form-group"><label class="form-label">Hero Subtitle</label><input type="text" class="form-control" id="heroSubtitle" placeholder="Enter subtitle" required></div>
        <div class="form-group"><label class="form-label">Hero Image</label><input type="file" class="form-control" id="heroImage" accept="image/*"><div id="heroPreview" style="margin-top:0.5rem;max-width:200px;display:none;"><img src="" alt="Preview" style="width:100%;border-radius:8px;border:1px solid var(--border-color);"></div></div>
    `;
  openModal("Add Hero Slide", html, function () {
    const title = document.getElementById("heroTitle").value.trim();
    const subtitle = document.getElementById("heroSubtitle").value.trim();
    const file = document.getElementById("heroImage").files[0];
    const preview = document.querySelector("#heroPreview img");
    const image = preview ? preview.src : "";
    if (!title || !subtitle || !image) {
      showToast("error", "All fields are required.");
      return;
    }
    heroSlides.push({ id: generateId(), title, subtitle, image });
    renderHero();
    closeModal();
    showToast("success", "Hero slide added.");
  });
  document.getElementById("heroImage").addEventListener("change", function () {
    const preview = document.getElementById("heroPreview");
    const img = preview.querySelector("img");
    if (this.files && this.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
        preview.style.display = "block";
      };
      reader.readAsDataURL(this.files[0]);
    }
  });
}
function openEditHeroModal(id) {
  const slide = heroSlides.find((s) => s.id === id);
  if (!slide) return;
  const html = `
        <div class="form-group"><label class="form-label">Hero Title</label><input type="text" class="form-control" id="heroTitle" value="${slide.title}" required></div>
        <div class="form-group"><label class="form-label">Hero Subtitle</label><input type="text" class="form-control" id="heroSubtitle" value="${slide.subtitle}" required></div>
        <div class="form-group"><label class="form-label">Hero Image</label><input type="file" class="form-control" id="heroImage" accept="image/*"><div id="heroPreview" style="margin-top:0.5rem;max-width:200px;"><img src="${slide.image}" alt="Current" style="width:100%;border-radius:8px;border:1px solid var(--border-color);"></div></div>
    `;
  openModal("Edit Hero Slide", html, function () {
    const title = document.getElementById("heroTitle").value.trim();
    const subtitle = document.getElementById("heroSubtitle").value.trim();
    const file = document.getElementById("heroImage").files[0];
    const preview = document.querySelector("#heroPreview img");
    let image = preview ? preview.src : "";
    if (!title || !subtitle) {
      showToast("error", "Title and subtitle required.");
      return;
    }
    if (file && file.length) {
      const reader = new FileReader();
      reader.onload = (e) => {
        image = e.target.result;
        update();
      };
      reader.readAsDataURL(file);
    } else {
      update();
    }
    function update() {
      slide.title = title;
      slide.subtitle = subtitle;
      if (image) slide.image = image;
      renderHero();
      closeModal();
      showToast("success", "Hero updated.");
    }
  });
  document.getElementById("heroImage").addEventListener("change", function () {
    const preview = document.getElementById("heroPreview");
    const img = preview.querySelector("img");
    if (this.files && this.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
      };
      reader.readAsDataURL(this.files[0]);
    }
  });
}

// =============================================
//  ABOUT
// =============================================
let aboutInfo = {
  heading: "About Elite Academy",
  description:
    "Elite Academy is a government-recognized educational institution dedicated to bridging the gap between academic learning and industry demands. With a focus on practical skills, expert mentorship, and career readiness, we prepare students for the future workforce.",
  lastUpdated: getCurrentDate(),
  updatedBy: "Admin",
};
let aboutCards = [
  {
    id: generateId(),
    icon: getDefaultImage(80, 80, "0A2342", "ffffff", "1"),
    title: "Government Initiative",
    description: "Approved and supported by national education bodies.",
  },
  {
    id: generateId(),
    icon: getDefaultImage(80, 80, "D4AF37", "0A2342", "2"),
    title: "Experienced Faculty",
    description: "Learn from industry veterans with 10+ years of experience.",
  },
];

function renderAbout() {
  const container = document.getElementById("aboutContent");
  if (!container) return;
  const infoHTML = `
        <div class="about-info-card">
            <h3 class="info-heading">${aboutInfo.heading}</h3>
            <p class="info-description">${aboutInfo.description}</p>
            <div class="info-meta"><span>📅 Last updated: ${aboutInfo.lastUpdated}</span><span>👤 Updated by: ${aboutInfo.updatedBy}</span></div>
            <div class="info-actions"><button class="btn btn-primary btn-sm" id="editAboutInfoBtn">Edit About</button></div>
        </div>
    `;
  let cardsHTML = "";
  if (aboutCards.length) {
    cardsHTML = `
            <div class="about-section-header"><h3>Why Choose Us</h3><button class="btn btn-primary btn-sm" id="addAboutCardBtn">+ Add Card</button></div>
            <div class="about-cards-grid">
                ${aboutCards
                  .map(
                    (c, idx) => `
                    <div class="about-card-item" data-id="${c.id}">
                        <img src="${c.icon}" alt="Icon" class="card-icon" />
                        <h4>${c.title}</h4>
                        <p>${c.description}</p>
                        <div class="card-actions">
                            <button class="btn btn-sm btn-outline" data-action="editAboutCard" data-id="${c.id}">Edit</button>
                            <button class="btn btn-sm btn-danger" data-action="deleteAboutCard" data-id="${c.id}">Delete</button>
                            <button class="btn btn-sm btn-ghost" data-action="moveAboutCardUp" data-id="${c.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                            <button class="btn btn-sm btn-ghost" data-action="moveAboutCardDown" data-id="${c.id}" ${idx === aboutCards.length - 1 ? "disabled" : ""}>↓</button>
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        `;
  } else {
    cardsHTML = `
            <div class="empty-state">
                <svg class="empty-illustration" viewBox="0 0 200 150" fill="none" stroke="var(--gray-300)" stroke-width="1.5"><rect x="20" y="20" width="160" height="110" rx="8"/><circle cx="60" cy="55" r="15"/><rect x="100" y="45" width="60" height="20" rx="4"/><rect x="100" y="75" width="40" height="20" rx="4"/><rect x="100" y="105" width="50" height="20" rx="4"/><path d="M20 130h160" stroke-dasharray="4 4"/></svg>
                <h3>No About Cards</h3>
                <p>Start by adding your first About card.</p>
                <button class="btn btn-primary" id="emptyAddAboutCardBtn">Add Card</button>
            </div>
        `;
  }
  container.innerHTML = infoHTML + cardsHTML;
  document
    .getElementById("editAboutInfoBtn")
    ?.addEventListener("click", openEditAboutModal);
  document
    .getElementById("addAboutCardBtn")
    ?.addEventListener("click", openAddAboutCardModal);
  document
    .getElementById("emptyAddAboutCardBtn")
    ?.addEventListener("click", openAddAboutCardModal);
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleAboutAction(action, id);
    });
  });
}

function handleAboutAction(action, id) {
  if (action === "editAboutCard") openEditAboutCardModal(id);
  else if (action === "deleteAboutCard")
    openDeleteConfirm("aboutCard", id, "about card");
  else if (action === "moveAboutCardUp") moveAboutCard(id, -1);
  else if (action === "moveAboutCardDown") moveAboutCard(id, 1);
}
function moveAboutCard(id, dir) {
  const idx = aboutCards.findIndex((c) => c.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= aboutCards.length) return;
  [aboutCards[idx], aboutCards[newIdx]] = [aboutCards[newIdx], aboutCards[idx]];
  renderAbout();
  showToast("success", "Card reordered.");
}
function openEditAboutModal() {
  const html = `
        <div class="form-group"><label class="form-label">About Heading</label><input type="text" class="form-control" id="aboutHeading" value="${aboutInfo.heading}" required></div>
        <div class="form-group"><label class="form-label">About Description</label><textarea class="form-control" id="aboutDescription" rows="4" required>${aboutInfo.description}</textarea></div>
    `;
  openModal("Edit About Section", html, function () {
    const heading = document.getElementById("aboutHeading").value.trim();
    const description = document
      .getElementById("aboutDescription")
      .value.trim();
    if (!heading || !description) {
      showToast("error", "All fields required.");
      return;
    }
    aboutInfo.heading = heading;
    aboutInfo.description = description;
    aboutInfo.lastUpdated = getCurrentDate();
    renderAbout();
    closeModal();
    showToast("success", "About updated.");
  });
}
function openAddAboutCardModal() {
  const html = `
        <div class="form-group"><label class="form-label">Icon Image</label><input type="file" class="form-control" id="aboutCardIcon" accept="image/*"><div id="aboutCardPreview" style="margin-top:0.5rem;max-width:80px;display:none;"><img src="" alt="Preview" style="width:100%;border-radius:50%;border:2px solid var(--accent-gold);"></div></div>
        <div class="form-group"><label class="form-label">Card Title</label><input type="text" class="form-control" id="aboutCardTitle" placeholder="Enter title" required></div>
        <div class="form-group"><label class="form-label">Card Description</label><textarea class="form-control" id="aboutCardDesc" rows="3" placeholder="Enter description" required></textarea></div>
    `;
  openModal("Add About Card", html, function () {
    const title = document.getElementById("aboutCardTitle").value.trim();
    const desc = document.getElementById("aboutCardDesc").value.trim();
    const preview = document.querySelector("#aboutCardPreview img");
    const icon = preview ? preview.src : "";
    if (!title || !desc || !icon) {
      showToast("error", "All fields required.");
      return;
    }
    aboutCards.push({ id: generateId(), icon, title, description: desc });
    renderAbout();
    closeModal();
    showToast("success", "Card added.");
  });
  document
    .getElementById("aboutCardIcon")
    .addEventListener("change", function () {
      const preview = document.getElementById("aboutCardPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}
function openEditAboutCardModal(id) {
  const card = aboutCards.find((c) => c.id === id);
  if (!card) return;
  const html = `
        <div class="form-group"><label class="form-label">Icon Image</label><input type="file" class="form-control" id="aboutCardIcon" accept="image/*"><div id="aboutCardPreview" style="margin-top:0.5rem;max-width:80px;"><img src="${card.icon}" alt="Current" style="width:100%;border-radius:50%;border:2px solid var(--accent-gold);"></div></div>
        <div class="form-group"><label class="form-label">Card Title</label><input type="text" class="form-control" id="aboutCardTitle" value="${card.title}" required></div>
        <div class="form-group"><label class="form-label">Card Description</label><textarea class="form-control" id="aboutCardDesc" rows="3" required>${card.description}</textarea></div>
    `;
  openModal("Edit About Card", html, function () {
    const title = document.getElementById("aboutCardTitle").value.trim();
    const desc = document.getElementById("aboutCardDesc").value.trim();
    const file = document.getElementById("aboutCardIcon").files[0];
    const preview = document.querySelector("#aboutCardPreview img");
    let icon = preview ? preview.src : "";
    if (!title || !desc) {
      showToast("error", "Title and description required.");
      return;
    }
    if (file && file.length) {
      const reader = new FileReader();
      reader.onload = (e) => {
        icon = e.target.result;
        update();
      };
      reader.readAsDataURL(file);
    } else {
      update();
    }
    function update() {
      card.title = title;
      card.description = desc;
      if (icon) card.icon = icon;
      renderAbout();
      closeModal();
      showToast("success", "Card updated.");
    }
  });
  document
    .getElementById("aboutCardIcon")
    .addEventListener("change", function () {
      const preview = document.getElementById("aboutCardPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}

// =============================================
//  LATEST UPDATES
// =============================================
let updates = [
  {
    id: generateId(),
    title: "Exam Schedule Released",
    description: "Final semester exams will start from March 15.",
    date: getCurrentDate(),
    links: ["https://example.com/exam-schedule.pdf"],
    isNew: true,
  },
  {
    id: generateId(),
    title: "New Course Added",
    description: "Blockchain Development course now available.",
    date: getCurrentDate(),
    links: ["https://example.com/course-details"],
    isNew: false,
  },
];

function renderUpdates() {
  const container = document.getElementById("updatesContent");
  if (!container) return;
  if (!updates.length) {
    container.innerHTML = `
            <div class="empty-state">
                <svg class="empty-illustration" viewBox="0 0 200 150" ... ></svg>
                <h3>No Updates</h3>
                <p>Start by adding your first update.</p>
                <button class="btn btn-primary" id="emptyAddUpdateBtn">Add Update</button>
            </div>
        `;
    document
      .getElementById("emptyAddUpdateBtn")
      ?.addEventListener("click", openAddUpdateModal);
    return;
  }
  let html = '<div class="update-grid">';
  updates.forEach((u, idx) => {
    const isNew = u.isNew
      ? `<span class="badge badge-new update-badge">NEW</span>`
      : "";
    const linksHtml = u.links
      .map((l) => `<a href="${l}" target="_blank">${l}</a>`)
      .join("");
    html += `
            <div class="update-card" data-id="${u.id}">
                ${isNew}
                <h4>${u.title}</h4>
                <p>${u.description}</p>
                <div class="update-date">${u.date}</div>
                <div class="update-links">${linksHtml}</div>
                <div class="update-actions">
                    <button class="btn btn-sm btn-outline" data-action="editUpdate" data-id="${u.id}">Edit</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteUpdate" data-id="${u.id}">Delete</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveUpdateUp" data-id="${u.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveUpdateDown" data-id="${u.id}" ${idx === updates.length - 1 ? "disabled" : ""}>↓</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleUpdateAction(action, id);
    });
  });
}
function handleUpdateAction(action, id) {
  if (action === "editUpdate") openEditUpdateModal(id);
  else if (action === "deleteUpdate") openDeleteConfirm("update", id, "update");
  else if (action === "moveUpdateUp") moveUpdate(id, -1);
  else if (action === "moveUpdateDown") moveUpdate(id, 1);
}
function moveUpdate(id, dir) {
  const idx = updates.findIndex((u) => u.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= updates.length) return;
  [updates[idx], updates[newIdx]] = [updates[newIdx], updates[idx]];
  // Update NEW badge
  updates.forEach((u, i) => (u.isNew = i === 0));
  renderUpdates();
  showToast("success", "Update reordered.");
}
function openAddUpdateModal() {
  const html = `
        <div class="form-group"><label class="form-label">Title</label><input type="text" class="form-control" id="updateTitle" placeholder="Enter title" required></div>
        <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" id="updateDesc" rows="3" placeholder="Enter description" required></textarea></div>
        <div class="form-group"><label class="form-label">Links (one per line)</label><textarea class="form-control" id="updateLinks" rows="2" placeholder="https://example.com/file.pdf"></textarea></div>
    `;
  openModal("Add Update", html, function () {
    const title = document.getElementById("updateTitle").value.trim();
    const desc = document.getElementById("updateDesc").value.trim();
    const links = document
      .getElementById("updateLinks")
      .value.split("\n")
      .map((l) => l.trim())
      .filter((l) => l);
    if (!title || !desc) {
      showToast("error", "Title and description required.");
      return;
    }
    updates.unshift({
      id: generateId(),
      title,
      description: desc,
      date: getCurrentDate(),
      links,
      isNew: true,
    });
    // Only the first is NEW
    updates.forEach((u, i) => (u.isNew = i === 0));
    renderUpdates();
    closeModal();
    showToast("success", "Update added.");
  });
}
function openEditUpdateModal(id) {
  const update = updates.find((u) => u.id === id);
  if (!update) return;
  const html = `
        <div class="form-group"><label class="form-label">Title</label><input type="text" class="form-control" id="updateTitle" value="${update.title}" required></div>
        <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" id="updateDesc" rows="3" required>${update.description}</textarea></div>
        <div class="form-group"><label class="form-label">Links (one per line)</label><textarea class="form-control" id="updateLinks" rows="2">${update.links.join("\n")}</textarea></div>
    `;
  openModal("Edit Update", html, function () {
    const title = document.getElementById("updateTitle").value.trim();
    const desc = document.getElementById("updateDesc").value.trim();
    const links = document
      .getElementById("updateLinks")
      .value.split("\n")
      .map((l) => l.trim())
      .filter((l) => l);
    if (!title || !desc) {
      showToast("error", "Title and description required.");
      return;
    }
    update.title = title;
    update.description = desc;
    update.links = links;
    update.date = getCurrentDate();
    renderUpdates();
    closeModal();
    showToast("success", "Update updated.");
  });
}

// =============================================
//  COURSES
// =============================================
let courses = [
  {
    id: generateId(),
    image: getDefaultImage(400, 200, "0A2342", "ffffff", "Web"),
    name: "Full Stack Web Development",
    shortDesc: "Master MERN stack",
    fullDesc:
      "Complete full-stack development with MongoDB, Express, React, Node.js.",
    duration: "6 months",
    eligibility: "10+2",
    fees: "₹45,000",
    hidden: false,
  },
  {
    id: generateId(),
    image: getDefaultImage(400, 200, "D4AF37", "0A2342", "Data"),
    name: "Data Science & AI",
    shortDesc: "Python, ML, Deep Learning",
    fullDesc: "Comprehensive data science curriculum.",
    duration: "6 months",
    eligibility: "Bachelor's",
    fees: "₹55,000",
    hidden: false,
  },
];

function renderCourses() {
  const container = document.getElementById("coursesContent");
  if (!container) return;
  if (!courses.length) {
    container.innerHTML = `
            <div class="empty-state">
                <svg class="empty-illustration" viewBox="0 0 200 150" ... ></svg>
                <h3>No Courses</h3>
                <p>Start by adding your first course.</p>
                <button class="btn btn-primary" id="emptyAddCourseBtn">Add Course</button>
            </div>
        `;
    document
      .getElementById("emptyAddCourseBtn")
      ?.addEventListener("click", openAddCourseModal);
    return;
  }
  let html = '<div class="course-grid">';
  courses.forEach((c, idx) => {
    html += `
            <div class="course-card" data-id="${c.id}">
                <img src="${c.image}" alt="${c.name}">
                <div class="course-body">
                    <h4>${c.name} ${c.hidden ? '<span class="badge badge-draft">Hidden</span>' : ""}</h4>
                    <p>${c.shortDesc}</p>
                    <div class="course-meta"><span>⏱ ${c.duration}</span><span>🎓 ${c.eligibility}</span><span>💰 ${c.fees}</span></div>
                </div>
                <div class="course-actions">
                    <button class="btn btn-sm btn-outline" data-action="editCourse" data-id="${c.id}">Edit</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteCourse" data-id="${c.id}">Delete</button>
                    <button class="btn btn-sm btn-ghost" data-action="toggleHideCourse" data-id="${c.id}">${c.hidden ? "Show" : "Hide"}</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveCourseUp" data-id="${c.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveCourseDown" data-id="${c.id}" ${idx === courses.length - 1 ? "disabled" : ""}>↓</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleCourseAction(action, id);
    });
  });
}
function handleCourseAction(action, id) {
  if (action === "editCourse") openEditCourseModal(id);
  else if (action === "deleteCourse") openDeleteConfirm("course", id, "course");
  else if (action === "toggleHideCourse") toggleHideCourse(id);
  else if (action === "moveCourseUp") moveCourse(id, -1);
  else if (action === "moveCourseDown") moveCourse(id, 1);
}
function toggleHideCourse(id) {
  const course = courses.find((c) => c.id === id);
  if (course) {
    course.hidden = !course.hidden;
    renderCourses();
    showToast("success", `Course ${course.hidden ? "hidden" : "shown"}.`);
  }
}
function moveCourse(id, dir) {
  const idx = courses.findIndex((c) => c.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= courses.length) return;
  [courses[idx], courses[newIdx]] = [courses[newIdx], courses[idx]];
  renderCourses();
  showToast("success", "Course reordered.");
}
function openAddCourseModal() {
  const html = `
        <div class="form-group"><label class="form-label">Course Name</label><input type="text" class="form-control" id="courseName" required></div>
        <div class="form-group"><label class="form-label">Short Description</label><input type="text" class="form-control" id="courseShort" required></div>
        <div class="form-group"><label class="form-label">Full Description</label><textarea class="form-control" id="courseFull" rows="3" required></textarea></div>
        <div class="form-group"><label class="form-label">Duration</label><input type="text" class="form-control" id="courseDuration" placeholder="e.g. 6 months" required></div>
        <div class="form-group"><label class="form-label">Eligibility</label><input type="text" class="form-control" id="courseEligibility" placeholder="e.g. 10+2" required></div>
        <div class="form-group"><label class="form-label">Fees</label><input type="text" class="form-control" id="courseFees" placeholder="e.g. ₹45,000" required></div>
        <div class="form-group"><label class="form-label">Image</label><input type="file" class="form-control" id="courseImage" accept="image/*"><div id="coursePreview" style="margin-top:0.5rem;max-width:200px;display:none;"><img src="" alt="Preview" style="width:100%;border-radius:8px;border:1px solid var(--border-color);"></div></div>
    `;
  openModal("Add Course", html, function () {
    const name = document.getElementById("courseName").value.trim();
    const shortDesc = document.getElementById("courseShort").value.trim();
    const fullDesc = document.getElementById("courseFull").value.trim();
    const duration = document.getElementById("courseDuration").value.trim();
    const eligibility = document
      .getElementById("courseEligibility")
      .value.trim();
    const fees = document.getElementById("courseFees").value.trim();
    const preview = document.querySelector("#coursePreview img");
    const image = preview ? preview.src : "";
    if (
      !name ||
      !shortDesc ||
      !fullDesc ||
      !duration ||
      !eligibility ||
      !fees ||
      !image
    ) {
      showToast("error", "All fields required.");
      return;
    }
    courses.push({
      id: generateId(),
      image,
      name,
      shortDesc,
      fullDesc,
      duration,
      eligibility,
      fees,
      hidden: false,
    });
    renderCourses();
    closeModal();
    showToast("success", "Course added.");
  });
  document
    .getElementById("courseImage")
    .addEventListener("change", function () {
      const preview = document.getElementById("coursePreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}
function openEditCourseModal(id) {
  const course = courses.find((c) => c.id === id);
  if (!course) return;
  const html = `
        <div class="form-group"><label class="form-label">Course Name</label><input type="text" class="form-control" id="courseName" value="${course.name}" required></div>
        <div class="form-group"><label class="form-label">Short Description</label><input type="text" class="form-control" id="courseShort" value="${course.shortDesc}" required></div>
        <div class="form-group"><label class="form-label">Full Description</label><textarea class="form-control" id="courseFull" rows="3" required>${course.fullDesc}</textarea></div>
        <div class="form-group"><label class="form-label">Duration</label><input type="text" class="form-control" id="courseDuration" value="${course.duration}" required></div>
        <div class="form-group"><label class="form-label">Eligibility</label><input type="text" class="form-control" id="courseEligibility" value="${course.eligibility}" required></div>
        <div class="form-group"><label class="form-label">Fees</label><input type="text" class="form-control" id="courseFees" value="${course.fees}" required></div>
        <div class="form-group"><label class="form-label">Image</label><input type="file" class="form-control" id="courseImage" accept="image/*"><div id="coursePreview" style="margin-top:0.5rem;max-width:200px;"><img src="${course.image}" alt="Current" style="width:100%;border-radius:8px;border:1px solid var(--border-color);"></div></div>
    `;
  openModal("Edit Course", html, function () {
    const name = document.getElementById("courseName").value.trim();
    const shortDesc = document.getElementById("courseShort").value.trim();
    const fullDesc = document.getElementById("courseFull").value.trim();
    const duration = document.getElementById("courseDuration").value.trim();
    const eligibility = document
      .getElementById("courseEligibility")
      .value.trim();
    const fees = document.getElementById("courseFees").value.trim();
    const file = document.getElementById("courseImage").files[0];
    const preview = document.querySelector("#coursePreview img");
    let image = preview ? preview.src : "";
    if (
      !name ||
      !shortDesc ||
      !fullDesc ||
      !duration ||
      !eligibility ||
      !fees
    ) {
      showToast("error", "All fields required.");
      return;
    }
    if (file && file.length) {
      const reader = new FileReader();
      reader.onload = (e) => {
        image = e.target.result;
        update();
      };
      reader.readAsDataURL(file);
    } else {
      update();
    }
    function update() {
      course.name = name;
      course.shortDesc = shortDesc;
      course.fullDesc = fullDesc;
      course.duration = duration;
      course.eligibility = eligibility;
      course.fees = fees;
      if (image) course.image = image;
      renderCourses();
      closeModal();
      showToast("success", "Course updated.");
    }
  });
  document
    .getElementById("courseImage")
    .addEventListener("change", function () {
      const preview = document.getElementById("coursePreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}

// =============================================
//  FACULTY
// =============================================
let faculty = [
  {
    id: generateId(),
    photo: getDefaultImage(100, 100, "0A2342", "ffffff", "Dr"),
    name: "Dr. Ananya Sharma",
    experience: "15+ years",
    bio: "AI researcher with patents.",
  },
  {
    id: generateId(),
    photo: getDefaultImage(100, 100, "D4AF37", "0A2342", "Prof"),
    name: "Prof. Rohan Mehta",
    experience: "10+ years",
    bio: "Full-stack expert.",
  },
];

function renderFaculty() {
  const container = document.getElementById("facultyContent");
  if (!container) return;
  if (!faculty.length) {
    container.innerHTML = `<div class="empty-state">...<button class="btn btn-primary" id="emptyAddFacultyBtn">Add Faculty</button></div>`;
    document
      .getElementById("emptyAddFacultyBtn")
      ?.addEventListener("click", openAddFacultyModal);
    return;
  }
  let html = '<div class="faculty-grid">';
  faculty.forEach((f, idx) => {
    html += `
            <div class="faculty-card" data-id="${f.id}">
                <img src="${f.photo}" alt="${f.name}">
                <h4>${f.name}</h4>
                <div class="faculty-role">${f.bio}</div>
                <div class="faculty-experience">${f.experience}</div>
                <div class="faculty-actions">
                    <button class="btn btn-sm btn-outline" data-action="editFaculty" data-id="${f.id}">Edit</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteFaculty" data-id="${f.id}">Delete</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveFacultyUp" data-id="${f.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveFacultyDown" data-id="${f.id}" ${idx === faculty.length - 1 ? "disabled" : ""}>↓</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleFacultyAction(action, id);
    });
  });
}
function handleFacultyAction(action, id) {
  if (action === "editFaculty") openEditFacultyModal(id);
  else if (action === "deleteFaculty")
    openDeleteConfirm("faculty", id, "faculty member");
  else if (action === "moveFacultyUp") moveFaculty(id, -1);
  else if (action === "moveFacultyDown") moveFaculty(id, 1);
}
function moveFaculty(id, dir) {
  const idx = faculty.findIndex((f) => f.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= faculty.length) return;
  [faculty[idx], faculty[newIdx]] = [faculty[newIdx], faculty[idx]];
  renderFaculty();
  showToast("success", "Faculty reordered.");
}
function openAddFacultyModal() {
  const html = `
        <div class="form-group"><label class="form-label">Name</label><input type="text" class="form-control" id="facultyName" required></div>
        <div class="form-group"><label class="form-label">Bio / Role</label><input type="text" class="form-control" id="facultyBio" required></div>
        <div class="form-group"><label class="form-label">Experience</label><input type="text" class="form-control" id="facultyExp" placeholder="e.g. 10+ years" required></div>
        <div class="form-group"><label class="form-label">Photo</label><input type="file" class="form-control" id="facultyPhoto" accept="image/*"><div id="facultyPreview" style="margin-top:0.5rem;max-width:80px;display:none;"><img src="" alt="Preview" style="width:100%;border-radius:50%;border:2px solid var(--accent-gold);"></div></div>
    `;
  openModal("Add Faculty", html, function () {
    const name = document.getElementById("facultyName").value.trim();
    const bio = document.getElementById("facultyBio").value.trim();
    const exp = document.getElementById("facultyExp").value.trim();
    const preview = document.querySelector("#facultyPreview img");
    const photo = preview ? preview.src : "";
    if (!name || !bio || !exp || !photo) {
      showToast("error", "All fields required.");
      return;
    }
    faculty.push({ id: generateId(), photo, name, experience: exp, bio });
    renderFaculty();
    closeModal();
    showToast("success", "Faculty added.");
  });
  document
    .getElementById("facultyPhoto")
    .addEventListener("change", function () {
      const preview = document.getElementById("facultyPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}
function openEditFacultyModal(id) {
  const f = faculty.find((f) => f.id === id);
  if (!f) return;
  const html = `
        <div class="form-group"><label class="form-label">Name</label><input type="text" class="form-control" id="facultyName" value="${f.name}" required></div>
        <div class="form-group"><label class="form-label">Bio / Role</label><input type="text" class="form-control" id="facultyBio" value="${f.bio}" required></div>
        <div class="form-group"><label class="form-label">Experience</label><input type="text" class="form-control" id="facultyExp" value="${f.experience}" required></div>
        <div class="form-group"><label class="form-label">Photo</label><input type="file" class="form-control" id="facultyPhoto" accept="image/*"><div id="facultyPreview" style="margin-top:0.5rem;max-width:80px;"><img src="${f.photo}" alt="Current" style="width:100%;border-radius:50%;border:2px solid var(--accent-gold);"></div></div>
    `;
  openModal("Edit Faculty", html, function () {
    const name = document.getElementById("facultyName").value.trim();
    const bio = document.getElementById("facultyBio").value.trim();
    const exp = document.getElementById("facultyExp").value.trim();
    const file = document.getElementById("facultyPhoto").files[0];
    const preview = document.querySelector("#facultyPreview img");
    let photo = preview ? preview.src : "";
    if (!name || !bio || !exp) {
      showToast("error", "All fields required.");
      return;
    }
    if (file && file.length) {
      const reader = new FileReader();
      reader.onload = (e) => {
        photo = e.target.result;
        update();
      };
      reader.readAsDataURL(file);
    } else {
      update();
    }
    function update() {
      f.name = name;
      f.bio = bio;
      f.experience = exp;
      if (photo) f.photo = photo;
      renderFaculty();
      closeModal();
      showToast("success", "Faculty updated.");
    }
  });
  document
    .getElementById("facultyPhoto")
    .addEventListener("change", function () {
      const preview = document.getElementById("facultyPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}

// =============================================
//  GALLERY
// =============================================
let gallery = [
  {
    id: generateId(),
    image: getDefaultImage(300, 200, "0A2342", "ffffff", "Campus"),
    caption: "Campus view",
    category: "Campus",
    type: "image",
  },
  {
    id: generateId(),
    image: getDefaultImage(300, 200, "D4AF37", "0A2342", "Lab"),
    caption: "Lab session",
    category: "Academics",
    type: "image",
  },
];

function renderGallery() {
  const container = document.getElementById("galleryContent");
  if (!container) return;
  if (!gallery.length) {
    container.innerHTML = `<div class="empty-state">...<button class="btn btn-primary" id="emptyAddGalleryBtn">Upload Image</button></div>`;
    document
      .getElementById("emptyAddGalleryBtn")
      ?.addEventListener("click", openAddGalleryModal);
    return;
  }
  let html = '<div class="gallery-grid">';
  gallery.forEach((g, idx) => {
    html += `
            <div class="gallery-item" data-id="${g.id}">
                <img src="${g.image}" alt="${g.caption}">
                <div class="gallery-caption">${g.caption} <small>(${g.category})</small></div>
                <div class="gallery-actions">
                    <button class="btn btn-sm btn-outline" data-action="editGallery" data-id="${g.id}">Edit</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteGallery" data-id="${g.id}">Delete</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveGalleryUp" data-id="${g.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveGalleryDown" data-id="${g.id}" ${idx === gallery.length - 1 ? "disabled" : ""}>↓</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleGalleryAction(action, id);
    });
  });
}
function handleGalleryAction(action, id) {
  if (action === "editGallery") openEditGalleryModal(id);
  else if (action === "deleteGallery")
    openDeleteConfirm("gallery", id, "gallery item");
  else if (action === "moveGalleryUp") moveGallery(id, -1);
  else if (action === "moveGalleryDown") moveGallery(id, 1);
}
function moveGallery(id, dir) {
  const idx = gallery.findIndex((g) => g.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= gallery.length) return;
  [gallery[idx], gallery[newIdx]] = [gallery[newIdx], gallery[idx]];
  renderGallery();
  showToast("success", "Gallery reordered.");
}
function openAddGalleryModal() {
  const html = `
        <div class="form-group"><label class="form-label">Image</label><input type="file" class="form-control" id="galleryImage" accept="image/*" required><div id="galleryPreview" style="margin-top:0.5rem;max-width:200px;display:none;"><img src="" alt="Preview" style="width:100%;border-radius:8px;border:1px solid var(--border-color);"></div></div>
        <div class="form-group"><label class="form-label">Caption</label><input type="text" class="form-control" id="galleryCaption" required></div>
        <div class="form-group"><label class="form-label">Category</label><input type="text" class="form-control" id="galleryCategory" placeholder="e.g. Campus, Academics" required></div>
    `;
  openModal("Upload Image", html, function () {
    const caption = document.getElementById("galleryCaption").value.trim();
    const category = document.getElementById("galleryCategory").value.trim();
    const preview = document.querySelector("#galleryPreview img");
    const image = preview ? preview.src : "";
    if (!caption || !category || !image) {
      showToast("error", "All fields required.");
      return;
    }
    gallery.push({ id: generateId(), image, caption, category, type: "image" });
    renderGallery();
    closeModal();
    showToast("success", "Image uploaded.");
  });
  document
    .getElementById("galleryImage")
    .addEventListener("change", function () {
      const preview = document.getElementById("galleryPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}
function openEditGalleryModal(id) {
  const g = gallery.find((g) => g.id === id);
  if (!g) return;
  const html = `
        <div class="form-group"><label class="form-label">Image</label><input type="file" class="form-control" id="galleryImage" accept="image/*"><div id="galleryPreview" style="margin-top:0.5rem;max-width:200px;"><img src="${g.image}" alt="Current" style="width:100%;border-radius:8px;border:1px solid var(--border-color);"></div></div>
        <div class="form-group"><label class="form-label">Caption</label><input type="text" class="form-control" id="galleryCaption" value="${g.caption}" required></div>
        <div class="form-group"><label class="form-label">Category</label><input type="text" class="form-control" id="galleryCategory" value="${g.category}" required></div>
    `;
  openModal("Edit Gallery Item", html, function () {
    const caption = document.getElementById("galleryCaption").value.trim();
    const category = document.getElementById("galleryCategory").value.trim();
    const file = document.getElementById("galleryImage").files[0];
    const preview = document.querySelector("#galleryPreview img");
    let image = preview ? preview.src : "";
    if (!caption || !category) {
      showToast("error", "Caption and category required.");
      return;
    }
    if (file && file.length) {
      const reader = new FileReader();
      reader.onload = (e) => {
        image = e.target.result;
        update();
      };
      reader.readAsDataURL(file);
    } else {
      update();
    }
    function update() {
      g.caption = caption;
      g.category = category;
      if (image) g.image = image;
      renderGallery();
      closeModal();
      showToast("success", "Gallery item updated.");
    }
  });
  document
    .getElementById("galleryImage")
    .addEventListener("change", function () {
      const preview = document.getElementById("galleryPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}

// =============================================
//  TESTIMONIALS
// =============================================
let testimonials = [
  {
    id: generateId(),
    photo: getDefaultImage(70, 70, "0A2342", "ffffff", "AG"),
    name: "Aisha Gupta",
    course: "Web Development",
    stars: 5,
    review: "Great experience!",
  },
  {
    id: generateId(),
    photo: getDefaultImage(70, 70, "D4AF37", "0A2342", "RV"),
    name: "Rahul Verma",
    course: "Data Science",
    stars: 5,
    review: "Excellent curriculum.",
  },
];

function renderTestimonials() {
  const container = document.getElementById("testimonialsContent");
  if (!container) return;
  if (!testimonials.length) {
    container.innerHTML = `<div class="empty-state">...<button class="btn btn-primary" id="emptyAddTestimonialBtn">Add Testimonial</button></div>`;
    document
      .getElementById("emptyAddTestimonialBtn")
      ?.addEventListener("click", openAddTestimonialModal);
    return;
  }
  let html = '<div class="testimonial-grid">';
  testimonials.forEach((t, idx) => {
    const stars = "★".repeat(t.stars) + "☆".repeat(5 - t.stars);
    html += `
            <div class="testimonial-card" data-id="${t.id}">
                <img src="${t.photo}" alt="${t.name}">
                <h4>${t.name}</h4>
                <div class="testimonial-course">${t.course}</div>
                <div class="testimonial-stars">${stars}</div>
                <blockquote>${t.review}</blockquote>
                <div class="testimonial-actions">
                    <button class="btn btn-sm btn-outline" data-action="editTestimonial" data-id="${t.id}">Edit</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteTestimonial" data-id="${t.id}">Delete</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveTestimonialUp" data-id="${t.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveTestimonialDown" data-id="${t.id}" ${idx === testimonials.length - 1 ? "disabled" : ""}>↓</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleTestimonialAction(action, id);
    });
  });
}
function handleTestimonialAction(action, id) {
  if (action === "editTestimonial") openEditTestimonialModal(id);
  else if (action === "deleteTestimonial")
    openDeleteConfirm("testimonial", id, "testimonial");
  else if (action === "moveTestimonialUp") moveTestimonial(id, -1);
  else if (action === "moveTestimonialDown") moveTestimonial(id, 1);
}
function moveTestimonial(id, dir) {
  const idx = testimonials.findIndex((t) => t.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= testimonials.length) return;
  [testimonials[idx], testimonials[newIdx]] = [
    testimonials[newIdx],
    testimonials[idx],
  ];
  renderTestimonials();
  showToast("success", "Testimonial reordered.");
}
function openAddTestimonialModal() {
  const html = `
        <div class="form-group"><label class="form-label">Student Name</label><input type="text" class="form-control" id="testimonialName" required></div>
        <div class="form-group"><label class="form-label">Course</label><input type="text" class="form-control" id="testimonialCourse" required></div>
        <div class="form-group"><label class="form-label">Stars (1-5)</label><input type="number" class="form-control" id="testimonialStars" min="1" max="5" value="5" required></div>
        <div class="form-group"><label class="form-label">Review</label><textarea class="form-control" id="testimonialReview" rows="3" required></textarea></div>
        <div class="form-group"><label class="form-label">Photo</label><input type="file" class="form-control" id="testimonialPhoto" accept="image/*"><div id="testimonialPreview" style="margin-top:0.5rem;max-width:80px;display:none;"><img src="" alt="Preview" style="width:100%;border-radius:50%;border:2px solid var(--accent-gold);"></div></div>
    `;
  openModal("Add Testimonial", html, function () {
    const name = document.getElementById("testimonialName").value.trim();
    const course = document.getElementById("testimonialCourse").value.trim();
    const stars = parseInt(document.getElementById("testimonialStars").value);
    const review = document.getElementById("testimonialReview").value.trim();
    const preview = document.querySelector("#testimonialPreview img");
    const photo = preview ? preview.src : "";
    if (!name || !course || !review || !photo) {
      showToast("error", "All fields required.");
      return;
    }
    testimonials.push({ id: generateId(), photo, name, course, stars, review });
    renderTestimonials();
    closeModal();
    showToast("success", "Testimonial added.");
  });
  document
    .getElementById("testimonialPhoto")
    .addEventListener("change", function () {
      const preview = document.getElementById("testimonialPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}
function openEditTestimonialModal(id) {
  const t = testimonials.find((t) => t.id === id);
  if (!t) return;
  const html = `
        <div class="form-group"><label class="form-label">Student Name</label><input type="text" class="form-control" id="testimonialName" value="${t.name}" required></div>
        <div class="form-group"><label class="form-label">Course</label><input type="text" class="form-control" id="testimonialCourse" value="${t.course}" required></div>
        <div class="form-group"><label class="form-label">Stars (1-5)</label><input type="number" class="form-control" id="testimonialStars" min="1" max="5" value="${t.stars}" required></div>
        <div class="form-group"><label class="form-label">Review</label><textarea class="form-control" id="testimonialReview" rows="3" required>${t.review}</textarea></div>
        <div class="form-group"><label class="form-label">Photo</label><input type="file" class="form-control" id="testimonialPhoto" accept="image/*"><div id="testimonialPreview" style="margin-top:0.5rem;max-width:80px;"><img src="${t.photo}" alt="Current" style="width:100%;border-radius:50%;border:2px solid var(--accent-gold);"></div></div>
    `;
  openModal("Edit Testimonial", html, function () {
    const name = document.getElementById("testimonialName").value.trim();
    const course = document.getElementById("testimonialCourse").value.trim();
    const stars = parseInt(document.getElementById("testimonialStars").value);
    const review = document.getElementById("testimonialReview").value.trim();
    const file = document.getElementById("testimonialPhoto").files[0];
    const preview = document.querySelector("#testimonialPreview img");
    let photo = preview ? preview.src : "";
    if (!name || !course || !review) {
      showToast("error", "All fields required.");
      return;
    }
    if (file && file.length) {
      const reader = new FileReader();
      reader.onload = (e) => {
        photo = e.target.result;
        update();
      };
      reader.readAsDataURL(file);
    } else {
      update();
    }
    function update() {
      t.name = name;
      t.course = course;
      t.stars = stars;
      t.review = review;
      if (photo) t.photo = photo;
      renderTestimonials();
      closeModal();
      showToast("success", "Testimonial updated.");
    }
  });
  document
    .getElementById("testimonialPhoto")
    .addEventListener("change", function () {
      const preview = document.getElementById("testimonialPreview");
      const img = preview.querySelector("img");
      if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
        };
        reader.readAsDataURL(this.files[0]);
      }
    });
}

// =============================================
//  FAQ
// =============================================
let faqs = [
  {
    id: generateId(),
    question: "What is the eligibility?",
    answer: "10+2 with 50% marks.",
  },
  {
    id: generateId(),
    question: "Do you offer placement?",
    answer: "Yes, we have a placement cell.",
  },
];

function renderFAQ() {
  const container = document.getElementById("faqContent");
  if (!container) return;
  if (!faqs.length) {
    container.innerHTML = `<div class="empty-state">...<button class="btn btn-primary" id="emptyAddFaqBtn">Add Question</button></div>`;
    document
      .getElementById("emptyAddFaqBtn")
      ?.addEventListener("click", openAddFaqModal);
    return;
  }
  let html = '<div class="faq-grid">';
  faqs.forEach((f, idx) => {
    html += `
            <div class="faq-item-card" data-id="${f.id}">
                <button class="faq-question" data-toggle="faq">${f.question}</button>
                <div class="faq-answer">${f.answer}</div>
                <div class="faq-actions">
                    <button class="btn btn-sm btn-outline" data-action="editFaq" data-id="${f.id}">Edit</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteFaq" data-id="${f.id}">Delete</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveFaqUp" data-id="${f.id}" ${idx === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-ghost" data-action="moveFaqDown" data-id="${f.id}" ${idx === faqs.length - 1 ? "disabled" : ""}>↓</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  // Toggle FAQ answer
  container.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", function () {
      const answer = this.nextElementSibling;
      answer.classList.toggle("open");
      this.classList.toggle("expanded");
    });
  });
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleFaqAction(action, id);
    });
  });
}
function handleFaqAction(action, id) {
  if (action === "editFaq") openEditFaqModal(id);
  else if (action === "deleteFaq") openDeleteConfirm("faq", id, "FAQ");
  else if (action === "moveFaqUp") moveFaq(id, -1);
  else if (action === "moveFaqDown") moveFaq(id, 1);
}
function moveFaq(id, dir) {
  const idx = faqs.findIndex((f) => f.id === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= faqs.length) return;
  [faqs[idx], faqs[newIdx]] = [faqs[newIdx], faqs[idx]];
  renderFAQ();
  showToast("success", "FAQ reordered.");
}
function openAddFaqModal() {
  const html = `
        <div class="form-group"><label class="form-label">Question</label><input type="text" class="form-control" id="faqQuestion" required></div>
        <div class="form-group"><label class="form-label">Answer</label><textarea class="form-control" id="faqAnswer" rows="3" required></textarea></div>
    `;
  openModal("Add FAQ", html, function () {
    const question = document.getElementById("faqQuestion").value.trim();
    const answer = document.getElementById("faqAnswer").value.trim();
    if (!question || !answer) {
      showToast("error", "Both fields required.");
      return;
    }
    faqs.push({ id: generateId(), question, answer });
    renderFAQ();
    closeModal();
    showToast("success", "FAQ added.");
  });
}
function openEditFaqModal(id) {
  const f = faqs.find((f) => f.id === id);
  if (!f) return;
  const html = `
        <div class="form-group"><label class="form-label">Question</label><input type="text" class="form-control" id="faqQuestion" value="${f.question}" required></div>
        <div class="form-group"><label class="form-label">Answer</label><textarea class="form-control" id="faqAnswer" rows="3" required>${f.answer}</textarea></div>
    `;
  openModal("Edit FAQ", html, function () {
    const question = document.getElementById("faqQuestion").value.trim();
    const answer = document.getElementById("faqAnswer").value.trim();
    if (!question || !answer) {
      showToast("error", "Both fields required.");
      return;
    }
    f.question = question;
    f.answer = answer;
    renderFAQ();
    closeModal();
    showToast("success", "FAQ updated.");
  });
}

// =============================================
//  CONTACT
// =============================================
let contactInfo = {
  address: "Elite Academy Campus, Sector 62, Noida, UP",
  phone: "+91 12345 67890",
  email: "info@eliteacademy.edu",
  officeHours: "Mon–Sat, 9:00 AM – 6:00 PM",
  googleMap: "https://maps.google.com/...",
};
const devInfo = {
  name: "John Doe",
  role: "Full Stack Web Developer",
  description: "Designed and developed this CMS with modern web technologies.",
};

function renderContact() {
  const container = document.getElementById("contactContent");
  if (!container) return;
  const html = `
        <div class="contact-info-grid">
            <div class="contact-details">
                <h3>Contact Information</h3>
                <p><span class="contact-label">Address:</span> ${contactInfo.address}</p>
                <p><span class="contact-label">Phone:</span> ${contactInfo.phone}</p>
                <p><span class="contact-label">Email:</span> ${contactInfo.email}</p>
                <p><span class="contact-label">Office Hours:</span> ${contactInfo.officeHours}</p>
                <p><span class="contact-label">Google Map:</span> <a href="${contactInfo.googleMap}" target="_blank">Open Map</a></p>
                <button class="btn btn-primary btn-sm" id="editContactBtn2">Edit Contact</button>
            </div>
            <div>
                <div class="contact-dev-card">
                    <div class="dev-icon">👨‍💻</div>
                    <h4>${devInfo.name} <span class="locked-badge">🔒 Locked</span></h4>
                    <p class="dev-role">${devInfo.role}</p>
                    <p>${devInfo.description}</p>
                    <p style="font-size:0.8rem;color:var(--text-light);margin-top:0.5rem;">This card is managed by the system.</p>
                </div>
            </div>
        </div>
    `;
  container.innerHTML = html;
  document
    .getElementById("editContactBtn2")
    ?.addEventListener("click", openEditContactModal);
}
function openEditContactModal() {
  const html = `
        <div class="form-group"><label class="form-label">Address</label><input type="text" class="form-control" id="contactAddress" value="${contactInfo.address}" required></div>
        <div class="form-group"><label class="form-label">Phone</label><input type="text" class="form-control" id="contactPhone" value="${contactInfo.phone}" required></div>
        <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" id="contactEmail" value="${contactInfo.email}" required></div>
        <div class="form-group"><label class="form-label">Office Hours</label><input type="text" class="form-control" id="contactHours" value="${contactInfo.officeHours}" required></div>
        <div class="form-group"><label class="form-label">Google Map URL</label><input type="text" class="form-control" id="contactMap" value="${contactInfo.googleMap}" required></div>
    `;
  openModal("Edit Contact", html, function () {
    const address = document.getElementById("contactAddress").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const hours = document.getElementById("contactHours").value.trim();
    const map = document.getElementById("contactMap").value.trim();
    if (!address || !phone || !email || !hours || !map) {
      showToast("error", "All fields required.");
      return;
    }
    contactInfo.address = address;
    contactInfo.phone = phone;
    contactInfo.email = email;
    contactInfo.officeHours = hours;
    contactInfo.googleMap = map;
    renderContact();
    closeModal();
    showToast("success", "Contact updated.");
  });
}

// =============================================
//  ENQUIRIES
// =============================================
let enquiries = [
  {
    id: generateId(),
    name: "John Doe",
    phone: "+91 98765 43210",
    email: "john@example.com",
    course: "Full Stack Web Development",
    message: "I want to know more about the course.",
    date: getCurrentDate(),
    time: getCurrentTime(),
    status: "unopened",
  },
  {
    id: generateId(),
    name: "Jane Smith",
    phone: "+91 98765 43211",
    email: "jane@example.com",
    course: "Data Science",
    message: "Is the course available online?",
    date: getCurrentDate(),
    time: getCurrentTime(),
    status: "seen",
  },
];

function renderEnquiries() {
  const container = document.getElementById("enquiriesContent");
  if (!container) return;
  if (!enquiries.length) {
    container.innerHTML = `<div class="empty-state"><h3>No Enquiries</h3><p>Enquiries from students will appear here.</p></div>`;
    return;
  }
  let html = '<div class="enquiry-grid">';
  enquiries.forEach((e) => {
    const statusClass = e.status;
    html += `
            <div class="enquiry-card" data-id="${e.id}">
                <div class="enquiry-header">
                    <span class="enquiry-name">${e.name}</span>
                    <span class="enquiry-status ${statusClass}">${e.status}</span>
                </div>
                <div class="enquiry-course">${e.course}</div>
                <div class="enquiry-meta">
                    <span>📞 ${e.phone}</span>
                    <span>📧 ${e.email}</span>
                    <span>📅 ${e.date} at ${e.time}</span>
                </div>
                <div class="enquiry-actions">
                    <button class="btn btn-sm btn-outline" data-action="viewEnquiry" data-id="${e.id}">View</button>
                    <button class="btn btn-sm btn-success" data-action="markSeen" data-id="${e.id}" ${e.status === "seen" ? "disabled" : ""}>Mark Seen</button>
                    <button class="btn btn-sm btn-primary" data-action="markContacted" data-id="${e.id}" ${e.status === "contacted" ? "disabled" : ""}>Mark Contacted</button>
                    <button class="btn btn-sm btn-danger" data-action="deleteEnquiry" data-id="${e.id}">Delete</button>
                </div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
  container.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const id = this.dataset.id;
      const action = this.dataset.action;
      handleEnquiryAction(action, id);
    });
  });
}
function handleEnquiryAction(action, id) {
  const enquiry = enquiries.find((e) => e.id === id);
  if (!enquiry) return;
  if (action === "viewEnquiry") {
    const html = `
            <h3>Enquiry Details</h3>
            <p><strong>Name:</strong> ${enquiry.name}</p>
            <p><strong>Phone:</strong> ${enquiry.phone}</p>
            <p><strong>Email:</strong> ${enquiry.email}</p>
            <p><strong>Course:</strong> ${enquiry.course}</p>
            <p><strong>Message:</strong> ${enquiry.message}</p>
            <p><strong>Date:</strong> ${enquiry.date}</p>
            <p><strong>Time:</strong> ${enquiry.time}</p>
            <p><strong>Status:</strong> <span class="enquiry-status ${enquiry.status}">${enquiry.status}</span></p>
        `;
    openModal("Enquiry Details", html, function () {
      closeModal();
    });
    // Override footer to only have close
    document.querySelector(".modal-footer").innerHTML =
      `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`;
  } else if (action === "markSeen") {
    enquiry.status = "seen";
    renderEnquiries();
    showToast("success", "Enquiry marked as seen.");
  } else if (action === "markContacted") {
    enquiry.status = "contacted";
    renderEnquiries();
    showToast("success", "Enquiry marked as contacted.");
  } else if (action === "deleteEnquiry") {
    openDeleteConfirm("enquiry", id, "enquiry");
  }
}

// =============================================
//  ADD BUTTON EVENTS
// =============================================
document
  .getElementById("addHeroBtn")
  ?.addEventListener("click", openAddHeroModal);
document
  .getElementById("addUpdateBtn")
  ?.addEventListener("click", openAddUpdateModal);
document
  .getElementById("addCourseBtn")
  ?.addEventListener("click", openAddCourseModal);
document
  .getElementById("addFacultyBtn")
  ?.addEventListener("click", openAddFacultyModal);
document
  .getElementById("addGalleryBtn")
  ?.addEventListener("click", openAddGalleryModal);
document
  .getElementById("addTestimonialBtn")
  ?.addEventListener("click", openAddTestimonialModal);
document
  .getElementById("addFaqBtn")
  ?.addEventListener("click", openAddFaqModal);
document
  .getElementById("editContactBtn")
  ?.addEventListener("click", openEditContactModal);
document
  .getElementById("exportEnquiriesBtn")
  ?.addEventListener("click", function () {
    showToast("info", "Export functionality coming soon.");
  });

// =============================================
//  RENDER ALL – with error boundaries
// =============================================
function renderAll() {
  try {
    renderHero();
  } catch (e) {
    console.warn("Hero render failed:", e);
  }
  try {
    renderAbout();
  } catch (e) {
    console.warn("About render failed:", e);
  }
  try {
    renderUpdates();
  } catch (e) {
    console.warn("Updates render failed:", e);
  }
  try {
    renderCourses();
  } catch (e) {
    console.warn("Courses render failed:", e);
  }
  try {
    renderFaculty();
  } catch (e) {
    console.warn("Faculty render failed:", e);
  }
  try {
    renderGallery();
  } catch (e) {
    console.warn("Gallery render failed:", e);
  }
  try {
    renderTestimonials();
  } catch (e) {
    console.warn("Testimonials render failed:", e);
  }
  try {
    renderFAQ();
  } catch (e) {
    console.warn("FAQ render failed:", e);
  }
  try {
    renderContact();
  } catch (e) {
    console.warn("Contact render failed:", e);
  }
  try {
    renderEnquiries();
  } catch (e) {
    console.warn("Enquiries render failed:", e);
  }
}

// =============================================
//  INITIALIZATION
// =============================================
document.addEventListener("DOMContentLoaded", async function () {
  // Check if user is already logged in
  const session = await getSession();

  if (session) {
    window.location.href = "admin.html";
    return;
  }

  // Initialize login page
  initTogglePassword();
  initFormSubmit();
  initKeyboardShortcuts();
  initLiveErrorClearing();
  initRememberMe();

  console.log("✅ CMS Login page initialized.");
});
