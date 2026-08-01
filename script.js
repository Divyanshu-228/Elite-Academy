import { supabase } from "./supabase/config.js";

/* =============================================
   DOM REFS (containers)
   ============================================= */
const DOM = {
  navbar: document.getElementById("navbar"),
  hamburger: document.querySelector(".hamburger"),
  navLinks: document.querySelector(".nav-links"),

  heroSlideshow: document.getElementById("heroSlideshow"),
  heroFeatures: document.getElementById("heroFeatures"),
  aboutGrid: document.getElementById("aboutGrid"),
  coursesGrid: document.getElementById("coursesGrid"),
  latestGrid: document.getElementById("latestGrid"),
  facultyGrid: document.getElementById("facultyGrid"),
  galleryGrid: document.getElementById("galleryGrid"),
  testimonialsGrid: document.getElementById("testimonialsGrid"),
  faqAccordion: document.getElementById("faqAccordion"),
  contactGrid: document.getElementById("contactGrid"),
  footerContainer: document.getElementById("footerContainer"),

  scrollTopBtn: document.getElementById("scroll-top"),
  overlay: document.getElementById("overlay"),
  overlayCloseBtns: document.querySelectorAll(
    ".overlay-close, .overlay-close-btn",
  ),
  overlayImg: document.getElementById("overlay-img"),
  overlayTitle: document.getElementById("overlay-title"),
  overlayDesc: document.getElementById("overlay-description"),
  overlayDuration: document.getElementById("overlay-duration"),
  overlayEligibility: document.getElementById("overlay-eligibility"),
  overlayCourseDetails: document.getElementById("overlay-course-details"),
  overlayFacultyDetails: document.getElementById("overlay-faculty-details"),
  contactForm: document.querySelector(".contact-form"),
};

/* =============================================
   UTILITY FUNCTIONS
   ============================================= */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function smoothScrollTo(target) {
  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =============================================
   RENDER FUNCTIONS (pure, data-driven)
   ============================================= */

/** Hero Slides */
function renderHeroSlides(slides) {
  const container = DOM.heroSlideshow;
  if (!container) return;
  if (!slides || !slides.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = slides
    .map(
      (slide, i) =>
        `<div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image: url('${slide.image}');"></div>`,
    )
    .join("");
}

/** Hero Features */
function renderHeroFeatures(features) {
  const container = DOM.heroFeatures;
  if (!container) return;
  if (!features || !features.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = features
    .map(
      (f) => `
      <div class="feature-item">
        ${f.icon}
        <span>${f.label}</span>
      </div>
    `,
    )
    .join("");
}

/** About Section */
function renderAbout(data) {
  const container = DOM.aboutGrid;
  if (!container) return;
  if (!data) return;
  const textHtml = data.text.map((p) => `<p>${p}</p>`).join("");
  const cardsHtml = data.cards
    .map(
      (c) => `
    <article class="about-card">
      ${c.icon}
      <h3>${c.title}</h3>
      <p>${c.description}</p>
    </article>
  `,
    )
    .join("");
  container.innerHTML = `
    <div class="about-text">${textHtml}</div>
    <div class="about-cards">${cardsHtml}</div>
  `;
}

/** Courses */
function renderCourses(courses) {
  const container = DOM.coursesGrid;
  if (!container) return;
  if (!courses || !courses.length) {
    container.innerHTML =
      '<p style="text-align:center; color:#4a5a6a;">No courses available.</p>';
    return;
  }
  container.innerHTML = courses
    .map(
      (c) => `
      <article class="course-card" data-id="${c.id}">
        ${c.icon || ""}
        <h3>${c.title}</h3>
        <p>${c.shortDescription || c.description || ""}</p>
        <button class="btn-details" data-target="${c.id}">View Details</button>
      </article>
    `,
    )
    .join("");
}

/** Latest Updates */
function renderLatestUpdates(data) {
  const container = DOM.latestGrid;
  if (!container) return;
  if (!data) return;

  const { square, links } = data;
  const linksHtml = links
    .map(
      (link) => `
    <a href="${link.url}" class="update-link ${link.isNew ? "new" : ""}">
      ${link.label}
      ${link.isNew ? '<span class="new-badge">NEW</span>' : ""}
    </a>
  `,
    )
    .join("");

  container.innerHTML = `
    <div class="latest-square">
      <span class="notice-badge">📢 Notice</span>
      <h3>${square.title}</h3>
      <p>${square.description}</p>
      <span class="update-date">${square.date}</span>
    </div>
    <div class="latest-rectangle">
      <h4>Quick Links</h4>
      <div class="update-links">
        ${linksHtml}
      </div>
    </div>
  `;
}

/** Faculty */
function renderFaculty(faculty) {
  const container = DOM.facultyGrid;
  if (!container) return;
  if (!faculty || !faculty.length) {
    container.innerHTML =
      '<p style="text-align:center; color:#4a5a6a;">No faculty members.</p>';
    return;
  }
  const featured = faculty.find((f) => f.featured === true);
  const others = faculty.filter((f) => !f.featured);

  let html = "";
  if (featured) {
    html += `
      <article class="faculty-featured" data-id="${featured.id}">
        <img src="${featured.image}" alt="${featured.name}" width="220" height="220" loading="lazy" />
        <div class="faculty-info">
          <h3>${featured.name}</h3>
          <p class="faculty-designation">${featured.designation}</p>
          <p class="faculty-experience">${featured.experience}</p>
          <p class="faculty-desc">${featured.bio || featured.description || ""}</p>
          <button class="btn-profile" data-target="${featured.id}">View Profile</button>
        </div>
      </article>
    `;
  }
  html += `<div class="faculty-smalls">`;
  others.forEach((f) => {
    html += `
      <article class="faculty-card" data-id="${f.id}">
        <img src="${f.image}" alt="${f.name}" width="80" height="80" loading="lazy" />
        <h4>${f.name}</h4>
        <p class="faculty-designation">${f.designation}</p>
        <button class="btn-profile" data-target="${f.id}">View Profile</button>
      </article>
    `;
  });
  html += `</div>`;
  container.innerHTML = html;
}

/** Gallery */
function renderGallery(gallery) {
  const container = DOM.galleryGrid;
  if (!container) return;
  if (!gallery || !gallery.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = gallery
    .map(
      (item) => `
      <figure>
        <img src="${item.image}" alt="${item.caption || "Gallery image"}" loading="lazy" />
      </figure>
    `,
    )
    .join("");
}

/** Testimonials */
function renderTestimonials(testimonials) {
  const container = DOM.testimonialsGrid;
  if (!container) return;
  if (!testimonials || !testimonials.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = testimonials
    .map(
      (t) => `
      <article class="testimonial-card">
        <img src="${t.image}" alt="${t.name}" width="72" height="72" loading="lazy" />
        <h3>${t.name}</h3>
        <p class="testimonial-course">${t.course}</p>
        <div class="stars" aria-label="${t.rating || 5} out of 5 stars">${"★".repeat(t.rating || 5)}</div>
        <blockquote>“${t.review}”</blockquote>
      </article>
    `,
    )
    .join("");
}

/** FAQ */
function renderFAQ(faq) {
  const container = DOM.faqAccordion;
  if (!container) return;
  if (!faq || !faq.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = faq
    .map(
      (item, index) => `
      <div class="faq-item">
        <dt>
          <button aria-expanded="false" aria-controls="faq-answer-${index}">
            ${item.question}
          </button>
        </dt>
        <dd id="faq-answer-${index}">
          <p>${item.answer}</p>
        </dd>
      </div>
    `,
    )
    .join("");
}

/** Contact – with Credit Card */
function renderContact(contact) {
  const container = DOM.contactGrid;
  if (!container) return;
  if (!contact) return;
  const {
    phone,
    email,
    address,
    officeHours,
    developerName,
    developerRole,
    developerDescription,
    portfolioURL,
  } = contact;

  const infoHtml = `
    <div class="contact-info">
      <h3>Contact Information</h3>
      <address>
        <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>Office Timing:</strong> ${officeHours}</p>
      </address>
      
      <!-- Site Credits Card -->
      <div class="contact-credit-card section-container">
        <div class="credit-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
            <path d="M12 22v-7"/>
          </svg>
        </div>
        <p class="credit-label">Site Created By</p>
        <h3 class="credit-name">${developerName}</h3>
        <p class="credit-role">${developerRole}</p>
        <p class="credit-desc">${developerDescription}</p>
        <a href="${portfolioURL}" target="_blank" class="credit-btn">
          Visit Portfolio
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </div>
    </div>
  `;

  const formHtml = `
    <form class="contact-form" action="#" method="post" novalidate>
      <h3>Send Us a Message</h3>
      <div class="form-group">
        <label for="contact-name">Full Name <span aria-hidden="true">*</span></label>
        <input type="text" id="contact-name" name="name" placeholder="John Doe" required />
      </div>
      <div class="form-group">
        <label for="contact-phone">Phone Number <span aria-hidden="true">*</span></label>
        <input type="tel" id="contact-phone" name="phone" placeholder="+91 98765 43210" required />
      </div>
      <div class="form-group">
        <label for="contact-email">Email Address <span aria-hidden="true">*</span></label>
        <input type="email" id="contact-email" name="email" placeholder="john@example.com" required />
      </div>
      <div class="form-group">
        <label for="contact-course">Course Interested In</label>
        <select id="contact-course" name="course">
          <option value="">Select a course</option>
          <option value="web-dev">Full Stack Web Development</option>
          <option value="data-science">Data Science &amp; AI</option>
          <option value="mobile-dev">Mobile App Development</option>
          <option value="cloud-devops">Cloud Computing &amp; DevOps</option>
          <option value="cybersecurity">Cybersecurity</option>
          <option value="uiux">UI/UX Design</option>
          <option value="blockchain">Blockchain Development</option>
          <option value="digital-marketing">Digital Marketing</option>
        </select>
      </div>
      <div class="form-group">
        <label for="contact-message">Your Message <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" rows="4" placeholder="Tell us about your goals and queries..." required></textarea>
      </div>
      <button type="submit" class="btn-submit">Submit Enquiry</button>
    </form>
  `;
  container.innerHTML = infoHtml + formHtml;
}

/** Footer – accepts courses for dynamic links */
function renderFooter(footer, courses) {
  const container = DOM.footerContainer;
  if (!container) return;
  if (!footer) return;
  const { logo, description, quickLinks, socialLinks, officialSite } = footer;

  const courseLinks =
    courses && courses.length
      ? courses
          .map((c) => `<li><a href="#courses">${c.title}</a></li>`)
          .join("")
      : `<li><a href="#courses">Web Development</a></li>
       <li><a href="#courses">Data Science</a></li>
       <li><a href="#courses">Mobile Apps</a></li>
       <li><a href="#courses">Cloud &amp; DevOps</a></li>
       <li><a href="#courses">Cybersecurity</a></li>`;

  let html = `
    <div class="footer-brand">
      <img src="${logo}" alt="Elite Academy Logo" width="140" height="140" loading="lazy" />
      <p>${description}</p>
    </div>
    <nav class="footer-links" aria-label="Footer navigation">
      <h4>Quick Links</h4>
      <ul>
        ${quickLinks.map((link) => `<li><a href="${link.url}">${link.label}</a></li>`).join("")}
      </ul>
    </nav>
    <div class="footer-courses">
      <h4>Our Courses</h4>
      <ul>
        ${courseLinks}
      </ul>
    </div>
    <address class="footer-contact">
      <h4>Contact</h4>
      <p><strong>Phone:</strong> <a href="tel:+911234567890">+91 12345 67890</a></p>
      <p><strong>Email:</strong> <a href="mailto:info@eliteacademy.edu">info@eliteacademy.edu</a></p>
      <p><strong>Address:</strong> Sector 62, Noida, UP, India</p>
      ${officialSite ? `<div class="official-site"><strong>Website:</strong> <a href="${officialSite}" target="_blank">${officialSite.replace(/^https?:\/\//, "")}</a></div>` : ""}
    </address>
    <div class="footer-social">
      <h4>Follow Us</h4>
      <div class="social-icons">
        ${socialLinks.map((s) => `<a href="${s.url}" aria-label="${s.platform}">${s.icon}</a>`).join("")}
      </div>
    </div>
  `;
  container.innerHTML = html;
}

/* =============================================
   OVERLAY (reusable)
   ============================================= */
function showOverlay(type, data) {
  const overlay = DOM.overlay;
  if (!overlay) return;

  DOM.overlayImg.src = data.image || "";
  DOM.overlayImg.alt = data.title || "Detail";
  DOM.overlayTitle.textContent = data.title || "Title";
  DOM.overlayDesc.textContent = data.description || "";
  DOM.overlayDuration.querySelector("span").textContent =
    data.duration || "N/A";
  DOM.overlayEligibility.querySelector("span").textContent =
    data.eligibility || "N/A";

  if (type === "course") {
    DOM.overlayCourseDetails.style.display = "block";
    DOM.overlayFacultyDetails.style.display = "none";
  } else if (type === "faculty") {
    DOM.overlayCourseDetails.style.display = "none";
    DOM.overlayFacultyDetails.style.display = "block";
  } else {
    DOM.overlayCourseDetails.style.display = "block";
    DOM.overlayFacultyDetails.style.display = "block";
  }

  overlay.showModal ? overlay.showModal() : (overlay.style.display = "flex");
  overlay.setAttribute("open", "");
  document.body.style.overflow = "hidden";
}

function closeOverlay() {
  const overlay = DOM.overlay;
  if (!overlay) return;
  overlay.close ? overlay.close() : (overlay.style.display = "none");
  overlay.removeAttribute("open");
  document.body.style.overflow = "";
}

DOM.overlayCloseBtns.forEach((btn) =>
  btn.addEventListener("click", closeOverlay),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && DOM.overlay.hasAttribute("open")) closeOverlay();
});
DOM.overlay.addEventListener("click", function (e) {
  if (e.target === this) closeOverlay();
});

/* =============================================
   FETCH FUNCTIONS (placeholders)
   ============================================= */

async function fetchHero() {
  return {
    slides: [
      {
        id: 1,
        image: "images/hero/hero1.jpg",
        title: "Shape Your Future",
        subtitle: "Empowering students with industry-ready skills",
        buttonText: "Explore Courses",
        buttonLink: "#courses",
        status: "published",
      },
      {
        id: 2,
        image: "images/hero/hero2.jpg",
        title: "Learn from Experts",
        subtitle: "Hands-on training and mentorship",
        buttonText: "Contact Now",
        buttonLink: "#contact",
        status: "published",
      },
    ],
    features: [
      {
        icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
                <polyline points="16 11 18 13 22 9"/>
              </svg>`,
        label: "Expert Faculty",
      },
      {
        icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>`,
        label: "Small Batches",
      },
      {
        icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="4" width="16" height="12" rx="2" ry="2"/>
                <line x1="8" y1="20" x2="16" y2="20"/>
                <line x1="12" y1="16" x2="12" y2="20"/>
              </svg>`,
        label: "Practical Training",
      },
      {
        icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="6"/>
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
              </svg>`,
        label: "Certificate Courses",
      },
    ],
  };
}

async function fetchAbout() {
  return {
    text: [
      "Elite Academy is a government-recognized educational institution dedicated to bridging the gap between academic learning and industry demands. With a focus on practical skills, expert mentorship, and career readiness, we prepare students for the future workforce.",
      "Our state-of-the-art infrastructure, experienced faculty, and comprehensive curriculum ensure that every student receives the best possible education and guidance.",
    ],
    cards: [
      {
        icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
        title: "Government Initiative",
        description: "Approved and supported by national education bodies.",
      },
      {
        icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
        title: "Experienced Faculty",
        description:
          "Learn from industry veterans with 10+ years of experience.",
      },
      {
        icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
        title: "Practical Learning",
        description: "Hands-on projects and real-world case studies.",
      },
      {
        icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
        title: "Career Support",
        description: "Dedicated placement cell with 90% placement record.",
      },
    ],
  };
}

async function fetchCourses() {
  return [
    {
      id: "course-1",
      title: "Full Stack Web Development",
      shortDescription:
        "Master frontend & backend with MERN stack and deploy real-world apps.",
      description:
        "Complete full-stack development with MongoDB, Express, React, Node.js.",
      duration: "6 months",
      eligibility: "10+2 or equivalent",
      fees: "₹45,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-2",
      title: "Data Science & AI",
      shortDescription:
        "Learn Python, ML, deep learning, and data visualization with industry tools.",
      description:
        "Comprehensive data science curriculum including Python, Pandas, Scikit-learn, TensorFlow.",
      duration: "6 months",
      eligibility: "Bachelor's degree",
      fees: "₹55,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-3",
      title: "Mobile App Development",
      shortDescription:
        "Build cross-platform apps using Flutter & React Native from scratch.",
      description:
        "Learn to develop native-like mobile apps for iOS and Android using Flutter and React Native.",
      duration: "4 months",
      eligibility: "10+2 or equivalent",
      fees: "₹40,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-4",
      title: "Cloud Computing & DevOps",
      shortDescription:
        "AWS, Azure, CI/CD pipelines, and infrastructure automation.",
      description:
        "Master cloud platforms, containerization, and DevOps practices with real-world projects.",
      duration: "5 months",
      eligibility: "Bachelor's degree",
      fees: "₹50,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9-4-18-3 9H2"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-5",
      title: "Cybersecurity",
      shortDescription:
        "Ethical hacking, network security, and threat analysis with hands-on labs.",
      description:
        "Comprehensive cybersecurity training including ethical hacking, network security, and incident response.",
      duration: "5 months",
      eligibility: "10+2 or equivalent",
      fees: "₹48,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-6",
      title: "UI/UX Design",
      shortDescription:
        "Design thinking, prototyping, and user research with Figma & Adobe XD.",
      description:
        "Learn user-centered design principles, wireframing, prototyping, and usability testing.",
      duration: "3 months",
      eligibility: "10+2 or equivalent",
      fees: "₹35,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-7",
      title: "Blockchain Development",
      shortDescription:
        "Smart contracts, DApps, and DeFi on Ethereum & Solana.",
      description:
        "Deep dive into blockchain technology, smart contract development, and decentralized applications.",
      duration: "6 months",
      eligibility: "Bachelor's degree",
      fees: "₹60,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15 9.5 11 1 19"/><polyline points="17 6 23 6 23 12"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
    {
      id: "course-8",
      title: "Digital Marketing",
      shortDescription:
        "SEO, SEM, social media marketing, and analytics with Google tools.",
      description:
        "Master digital marketing strategies including SEO, SEM, social media, and analytics.",
      duration: "3 months",
      eligibility: "10+2 or equivalent",
      fees: "₹30,000",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
      buttonText: "View Details",
      status: "published",
    },
  ];
}

async function fetchLatestUpdates() {
  return {
    square: {
      title: "Exam Schedule 2026",
      description:
        "Final semester examinations will commence from March 15, 2026. Admit cards are now available for download.",
      date: "March 2026",
    },
    links: [
      { label: "Download Admit Card", url: "#", isNew: true },
      { label: "Exam Timetable", url: "#", isNew: false },
      { label: "Previous Year Papers", url: "#", isNew: false },
      { label: "Results 2025", url: "#", isNew: false },
    ],
  };
}

async function fetchFaculty() {
  return [
    {
      id: "faculty-1",
      name: "Dr. Ananya Sharma",
      designation: "Head of Academics & AI Expert",
      qualification: "Ph.D. in AI",
      experience: "15+ years",
      bio: "Dr. Sharma is a renowned AI researcher with multiple patents and publications. She leads the curriculum development and mentors students in cutting-edge technologies.",
      image: "images/faculty/featured.jpg",
      email: "ananya@eliteacademy.edu",
      linkedin: "#",
      facebook: "#",
      status: "published",
      featured: true,
    },
    {
      id: "faculty-2",
      name: "Prof. Rohan Mehta",
      designation: "Senior Web Developer",
      qualification: "M.Tech in CS",
      experience: "10+ years",
      bio: "Expert in full-stack development with industry experience at top tech firms.",
      image: "images/faculty/faculty1.jpg",
      email: "rohan@eliteacademy.edu",
      linkedin: "#",
      facebook: "#",
      status: "published",
      featured: false,
    },
    {
      id: "faculty-3",
      name: "Ms. Priya Nair",
      designation: "Data Science Mentor",
      qualification: "M.Sc. Statistics",
      experience: "8+ years",
      bio: "Specializes in machine learning and big data analytics.",
      image: "images/faculty/faculty2.jpg",
      email: "priya@eliteacademy.edu",
      linkedin: "#",
      facebook: "#",
      status: "published",
      featured: false,
    },
    {
      id: "faculty-4",
      name: "Mr. Vikram Singh",
      designation: "Cybersecurity Specialist",
      qualification: "Certified Ethical Hacker",
      experience: "12+ years",
      bio: "Certified ethical hacker with extensive experience in network security.",
      image: "images/faculty/faculty3.jpg",
      email: "vikram@eliteacademy.edu",
      linkedin: "#",
      facebook: "#",
      status: "published",
      featured: false,
    },
  ];
}

async function fetchGallery() {
  return [
    {
      id: 1,
      type: "image",
      image: "images/gallery/image1.jpg",
      caption: "Campus view",
      status: "published",
    },
    {
      id: 2,
      type: "image",
      image: "images/gallery/image2.jpg",
      caption: "Lab session",
      status: "published",
    },
    {
      id: 3,
      type: "image",
      image: "images/gallery/image3.jpg",
      caption: "Workshop",
      status: "published",
    },
    {
      id: 4,
      type: "image",
      image: "images/gallery/image4.jpg",
      caption: "Student activities",
      status: "published",
    },
    {
      id: 5,
      type: "image",
      image: "images/gallery/image5.jpg",
      caption: "Student activities",
      status: "published",
    },
    {
      id: 6,
      type: "image",
      image: "images/gallery/image6.jpg",
      caption: "Student activities",
      status: "published",
    },
  ];
}

async function fetchTestimonials() {
  return [
    {
      id: 1,
      name: "Aisha Gupta",
      course: "Full Stack Web Development",
      review:
        "The practical approach and expert guidance at Elite Academy transformed my career. I landed a job at a top MNC within 3 months of completing the course.",
      rating: 5,
      image: "images/students/student1.jpg",
      status: "published",
    },
    {
      id: 2,
      name: "Rahul Verma",
      course: "Data Science & AI",
      review:
        "The curriculum is up-to-date with industry standards. The placement support team helped me secure a role as a Data Analyst at a Fortune 500 company.",
      rating: 5,
      image: "images/students/student2.jpg",
      status: "published",
    },
    {
      id: 3,
      name: "Sneha Patel",
      course: "UI/UX Design",
      review:
        "Small batch sizes meant personalized attention from instructors. I built a strong portfolio and got multiple job offers before graduation.",
      rating: 5,
      image: "images/students/student3.jpg",
      status: "published",
    },
  ];
}

async function fetchFAQ() {
  return [
    {
      id: 1,
      question: "What are the eligibility criteria for enrollment?",
      answer:
        "Any student with a minimum of 50% in their 10+2 or equivalent examination can apply. For postgraduate courses, a bachelor's degree in a relevant field is required.",
      status: "published",
    },
    {
      id: 2,
      question: "Do you offer placement assistance?",
      answer:
        "Yes, we have a dedicated placement cell that provides training, mock interviews, and connects students with top recruiters. Our placement record is over 90%.",
      status: "published",
    },
    {
      id: 3,
      question: "What is the duration of the courses?",
      answer:
        "Course durations vary from 3 months (certification programs) to 12 months (diploma and advanced diploma programs). Flexible weekend batches are also available.",
      status: "published",
    },
    {
      id: 4,
      question: "Is there any scholarship available?",
      answer:
        "Yes, we offer merit-based scholarships and need-based financial aid. Please contact our admissions team for more details.",
      status: "published",
    },
    {
      id: 5,
      question: "Do you provide online classes?",
      answer:
        "Absolutely. We offer both online and hybrid learning modes to cater to students from different geographical locations. All sessions are recorded for future reference.",
      status: "published",
    },
  ];
}

async function fetchContact() {
  return {
    phone: "+91 12345 67890",
    email: "info@eliteacademy.edu",
    address:
      "Elite Academy Campus, Sector 62, Noida, Uttar Pradesh – 201301, India",
    officeHours: "Mon–Sat, 9:00 AM – 6:00 PM (IST)",
    googleMap: "#",
    whatsapp: "https://wa.me/910000000000",
    website: "#",
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
    // Developer config
    developerName: "John Doe",
    developerRole: "Full Stack Web Developer",
    developerDescription:
      "Designed and developed this website with modern web technologies.",
    portfolioURL: "https://yourportfolio.com",
  };
}

async function fetchFooter() {
  return {
    logo: "images/logo.png",
    description:
      "Empowering the next generation of innovators with world-class education and practical skills.",
    quickLinks: [
      { label: "About Us", url: "#about" },
      { label: "Courses", url: "#courses" },
      { label: "Faculty", url: "#faculty" },
      { label: "Gallery", url: "#gallery" },
      { label: "Latest Updates", url: "#latest-updates" },
      { label: "FAQ", url: "#faq" },
      { label: "Contact", url: "#contact" },
    ],
    socialLinks: [
      {
        platform: "Facebook",
        url: "https://facebook.com/eliteacademy",
        icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
      },
    ],
    officialSite: "https://www.eliteacademy.edu",
    copyright: "© 2026 Elite Academy. All rights reserved.",
  };
}

/* =============================================
   EVENT DELEGATION (dynamic content)
   ============================================= */

document.addEventListener("click", function (e) {
  const btn = e.target.closest(".btn-details");
  if (btn) {
    const card = btn.closest(".course-card");
    if (card) {
      const id = card.dataset.id;
      const course = window._coursesData?.find((c) => c.id === id);
      if (course) {
        showOverlay("course", {
          image: "",
          title: course.title,
          description: course.description || course.shortDescription,
          duration: course.duration,
          eligibility: course.eligibility,
        });
      }
    }
  }
});

document.addEventListener("click", function (e) {
  const btn = e.target.closest(".btn-profile");
  if (btn) {
    const card = btn.closest("[data-id]");
    if (card) {
      const id = card.dataset.id;
      const faculty = window._facultyData?.find((f) => f.id === id);
      if (faculty) {
        showOverlay("faculty", {
          image: faculty.image,
          title: faculty.name,
          description: faculty.bio || faculty.description,
          duration: faculty.experience,
          eligibility: faculty.designation,
        });
      }
    }
  }
});

// Gallery lightbox
let galleryLightbox = null;
let galleryImages = [];
let currentGalleryIndex = 0;

function createGalleryLightbox() {
  const lb = document.createElement("div");
  lb.className = "gallery-lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `
    <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
    <button class="lightbox-prev" aria-label="Previous image">&#10094;</button>
    <button class="lightbox-next" aria-label="Next image">&#10095;</button>
    <img class="lightbox-image" src="" alt="Gallery image" />
  `;
  document.body.appendChild(lb);
  return lb;
}

function openGalleryLightbox(imgElement) {
  const allImages = document.querySelectorAll(".gallery-grid figure img");
  galleryImages = Array.from(allImages);
  const idx = galleryImages.indexOf(imgElement);
  if (idx === -1) return;
  currentGalleryIndex = idx;
  if (!galleryLightbox) {
    galleryLightbox = createGalleryLightbox();
    galleryLightbox
      .querySelector(".lightbox-close")
      .addEventListener("click", closeGalleryLightbox);
    galleryLightbox
      .querySelector(".lightbox-prev")
      .addEventListener("click", prevGalleryImage);
    galleryLightbox
      .querySelector(".lightbox-next")
      .addEventListener("click", nextGalleryImage);
    galleryLightbox.addEventListener("click", function (e) {
      if (e.target === this) closeGalleryLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (galleryLightbox && galleryLightbox.style.display === "flex") {
        if (e.key === "Escape") closeGalleryLightbox();
        if (e.key === "ArrowLeft") prevGalleryImage();
        if (e.key === "ArrowRight") nextGalleryImage();
      }
    });
  }
  updateGalleryLightboxImage();
  galleryLightbox.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeGalleryLightbox() {
  if (galleryLightbox) {
    galleryLightbox.style.display = "none";
    document.body.style.overflow = "";
  }
}

function updateGalleryLightboxImage() {
  if (!galleryLightbox || !galleryImages.length) return;
  const img = galleryLightbox.querySelector(".lightbox-image");
  if (img) {
    img.src = galleryImages[currentGalleryIndex].src;
    img.alt = galleryImages[currentGalleryIndex].alt || "Gallery image";
  }
}

function prevGalleryImage() {
  if (!galleryImages.length) return;
  currentGalleryIndex =
    (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGalleryLightboxImage();
}

function nextGalleryImage() {
  if (!galleryImages.length) return;
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
  updateGalleryLightboxImage();
}

document.addEventListener("click", function (e) {
  const img = e.target.closest(".gallery-grid figure img");
  if (img) {
    openGalleryLightbox(img);
  }
});

/* =============================================
   INITIALIZATION (async)
   ============================================= */

async function initializeWebsite() {
  try {
    const heroData = await fetchHero();
    const aboutData = await fetchAbout();
    const coursesData = await fetchCourses();
    const latestData = await fetchLatestUpdates();
    const facultyData = await fetchFaculty();
    const galleryData = await fetchGallery();
    const testimonialsData = await fetchTestimonials();
    const faqData = await fetchFAQ();
    const contactData = await fetchContact();
    const footerData = await fetchFooter();

    window._coursesData = coursesData;
    window._facultyData = facultyData;

    renderHeroSlides(heroData.slides);
    renderHeroFeatures(heroData.features);
    renderAbout(aboutData);
    renderCourses(coursesData);
    renderLatestUpdates(latestData);
    renderFaculty(facultyData);
    renderGallery(galleryData);
    renderTestimonials(testimonialsData);
    renderFAQ(faqData);
    renderContact(contactData);
    renderFooter(footerData, coursesData);

    initFaqAccordion();
    initScrollReveal();

    console.log("✅ Website initialized with CMS data.");
  } catch (error) {
    console.error("Error initializing website:", error);
  }
}

/* =============================================
   FEATURES (navbar, scroll, etc.)
   ============================================= */

function initMobileNav() {
  if (!DOM.hamburger || !DOM.navLinks) return;
  DOM.hamburger.addEventListener("click", function (e) {
    e.stopPropagation();
    const isOpen = DOM.navLinks.classList.toggle("active");
    this.setAttribute("aria-expanded", isOpen);
  });
  DOM.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      DOM.navLinks.classList.remove("active");
      DOM.hamburger.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("click", (e) => {
    if (!DOM.navLinks.contains(e.target) && !DOM.hamburger.contains(e.target)) {
      DOM.navLinks.classList.remove("active");
      DOM.hamburger.setAttribute("aria-expanded", "false");
    }
  });
}

function initStickyNavbar() {
  const navbar = DOM.navbar;
  if (!navbar) return;
  const handleScroll = debounce(() => {
    navbar.style.boxShadow =
      window.scrollY > 20
        ? "0 4px 20px rgba(0,0,0,0.12)"
        : "0 2px 15px rgba(0,0,0,0.06)";
    navbar.style.background =
      window.scrollY > 20 ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.95)";
  }, 50);
  window.addEventListener("scroll", handleScroll);
  handleScroll();
}

function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;
  let currentIndex = 0;
  const total = slides.length;
  function showSlide(index) {
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
  }
  function nextSlide() {
    currentIndex = (currentIndex + 1) % total;
    showSlide(currentIndex);
  }
  let interval = setInterval(nextSlide, 5000);
  const hero = document.getElementById("hero");
  hero.addEventListener("mouseenter", () => clearInterval(interval));
  hero.addEventListener("mouseleave", () => {
    interval = setInterval(nextSlide, 5000);
  });
  window.heroSlider = { showSlide, nextSlide, currentIndex };
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".section-container");
  if (!elements.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );
  elements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    observer.observe(el);
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        smoothScrollTo(target);
      }
    });
  });
}

function initFaqAccordion() {
  const buttons = document.querySelectorAll(".faq-item dt button");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const isExpanded = this.getAttribute("aria-expanded") === "true";
      buttons.forEach((b) => {
        if (b !== this) {
          b.setAttribute("aria-expanded", "false");
          const dd = b.parentElement.nextElementSibling;
          if (dd) {
            dd.style.display = "none";
            dd.style.maxHeight = "0";
          }
        }
      });
      const newState = !isExpanded;
      this.setAttribute("aria-expanded", newState);
      const dd = this.parentElement.nextElementSibling;
      if (dd) {
        if (newState) {
          dd.style.display = "block";
          dd.style.maxHeight = dd.scrollHeight + "px";
        } else {
          dd.style.maxHeight = "0";
          setTimeout(() => {
            dd.style.display = "none";
          }, 300);
        }
      }
    });
    btn.setAttribute("aria-expanded", "false");
    const dd = btn.parentElement.nextElementSibling;
    if (dd) {
      dd.style.display = "none";
      dd.style.maxHeight = "0";
      dd.style.overflow = "hidden";
      dd.style.transition = "max-height 0.3s ease";
    }
  });
}

function initContactForm() {
  const form = DOM.contactForm;
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = this.querySelector("#contact-name");
    const phone = this.querySelector("#contact-phone");
    const email = this.querySelector("#contact-email");
    const message = this.querySelector("#contact-message");
    let isValid = true;
    const errors = [];
    if (!name.value.trim()) {
      isValid = false;
      errors.push("Full Name is required.");
      name.style.borderColor = "red";
    } else name.style.borderColor = "#dce2ec";
    if (!phone.value.trim()) {
      isValid = false;
      errors.push("Phone Number is required.");
      phone.style.borderColor = "red";
    } else if (!/^[\+]?[0-9]{10,13}$/.test(phone.value.replace(/\s/g, ""))) {
      isValid = false;
      errors.push("Valid phone number (10-13 digits).");
      phone.style.borderColor = "red";
    } else phone.style.borderColor = "#dce2ec";
    if (!email.value.trim()) {
      isValid = false;
      errors.push("Email Address is required.");
      email.style.borderColor = "red";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      isValid = false;
      errors.push("Valid email address.");
      email.style.borderColor = "red";
    } else email.style.borderColor = "#dce2ec";
    if (!message.value.trim()) {
      isValid = false;
      errors.push("Message is required.");
      message.style.borderColor = "red";
    } else message.style.borderColor = "#dce2ec";
    if (!isValid) {
      alert("Please fix the following errors:\n\n• " + errors.join("\n• "));
      return;
    }
    alert(
      "Thank you! Your enquiry has been submitted. We will get back to you shortly.",
    );
    form.reset();
  });
}

function initScrollToTop() {
  const btn = DOM.scrollTopBtn;
  if (!btn) return;
  const toggleVisibility = debounce(() => {
    btn.style.display = window.scrollY > 500 ? "flex" : "none";
  }, 100);
  window.addEventListener("scroll", toggleVisibility);
  toggleVisibility();
  btn.addEventListener("click", () => smoothScrollTo("body"));
}

function initRippleEffect() {
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(
      "button, .btn-enquire, .btn-primary, .btn-secondary, .btn-details, .btn-profile, .btn-submit",
    );
    if (!btn) return;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    btn.style.position = "relative";
    btn.style.overflow = "hidden";
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

(function injectStyles() {
  const style = document.createElement("style");
  style.textContent = `
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.4);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }
    @keyframes ripple-animation {
      to { transform: scale(4); opacity: 0; }
    }
    .section-container.revealed {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
})();

/* =============================================
   START
   ============================================= */
document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initStickyNavbar();
  initSmoothScroll();
  initContactForm();
  initScrollToTop();
  initRippleEffect();

  initializeWebsite().then(() => {
    initHeroSlider();
  });
});

window.app = {
  showOverlay,
  closeOverlay,
  fetchHero,
  fetchCourses,
  fetchLatestUpdates,
  fetchFaculty,
  fetchGallery,
  fetchTestimonials,
  fetchFAQ,
  fetchContact,
  fetchFooter,
  renderCourses,
  renderLatestUpdates,
  renderFaculty,
  renderGallery,
  renderTestimonials,
  renderFAQ,
  renderContact,
  renderFooter,
  initializeWebsite,
};
