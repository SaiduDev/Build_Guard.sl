/**
 * BuildGuard SL — Main JavaScript
 * Handles: loader, navbar, mobile menu, scroll reveal, counters,
 * testimonials, modals, FAQ, form validation, scroll-to-top
 */

(function () {
  "use strict";

  /* ---------- DOM Ready ---------- */
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    initPageLoader();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initTestimonialSlider();
    initScrollToTop();
    initLazyImages();
    initServiceModals();
    initFAQ();
    initContactForm();
  }

  /* ---------- Page Loader ---------- */
  function initPageLoader() {
    const loader = document.querySelector(".page-loader");
    if (!loader) return;

    document.body.classList.add("loading");

    window.addEventListener("load", function () {
      setTimeout(function () {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
      }, 1800);
    });

    // Fallback if load event already fired
    if (document.readyState === "complete") {
      setTimeout(function () {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
      }, 1800);
    }
  }

  /* ---------- Navbar Scroll Effect ---------- */
  function initNavbar() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const hero = document.querySelector(".hero, .page-hero");
    const threshold = hero ? hero.offsetHeight * 0.15 : 80;

    function updateNavbar() {
      if (window.scrollY > threshold) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar__link, .mobile-menu__link").forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  /* ---------- Mobile Menu ---------- */
  function initMobileMenu() {
    const toggle = document.querySelector(".navbar__toggle");
    const menu = document.querySelector(".mobile-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      toggle.classList.toggle("active");
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.classList.remove("active");
        menu.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Scroll Reveal (Intersection Observer) ---------- */
  function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Animated Counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const prefix = el.getAttribute("data-prefix") || "";
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = prefix + current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = prefix + target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  /* ---------- Testimonial Slider ---------- */
  function initTestimonialSlider() {
    const slider = document.querySelector(".testimonial-slider");
    if (!slider) return;

    const track = slider.querySelector(".testimonial-slides");
    const slides = slider.querySelectorAll(".testimonial-slide");
    const prevBtn = slider.querySelector(".testimonial-nav__btn--prev");
    const nextBtn = slider.querySelector(".testimonial-nav__btn--next");
    const dotsContainer = slider.querySelector(".testimonial-dots");

    if (!track || !slides.length) return;

    let current = 0;
    let autoplayInterval;

    // Create dots
    if (dotsContainer) {
      slides.forEach(function (_, i) {
        const dot = document.createElement("button");
        dot.className = "testimonial-dots__dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
        dot.addEventListener("click", function () {
          goTo(i);
        });
        dotsContainer.appendChild(dot);
      });
    }

    const dots = dotsContainer ? dotsContainer.querySelectorAll(".testimonial-dots__dot") : [];

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === current);
      });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); resetAutoplay(); });

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      autoplayInterval = setInterval(function () { goTo(current + 1); }, 6000);
    }

    autoplayInterval = setInterval(function () { goTo(current + 1); }, 6000);
  }

  /* ---------- Scroll to Top ---------- */
  function initScrollToTop() {
    const btn = document.querySelector(".scroll-top");
    if (!btn) return;

    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    }, { passive: true });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Lazy Loading Images ---------- */
  function initLazyImages() {
    const images = document.querySelectorAll("img[data-src]");
    if (!images.length) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.getAttribute("data-src");
              img.removeAttribute("data-src");
              img.classList.add("loaded");
              observer.unobserve(img);
            }
          });
        },
        { rootMargin: "100px" }
      );

      images.forEach(function (img) {
        observer.observe(img);
      });
    } else {
      images.forEach(function (img) {
        img.src = img.getAttribute("data-src");
      });
    }
  }

  /* ---------- Service Modals ---------- */
  function initServiceModals() {
    const modalOverlay = document.getElementById("serviceModal");
    if (!modalOverlay) return;

    const modalTitle = modalOverlay.querySelector(".modal__title");
    const modalBody = modalOverlay.querySelector(".modal__body");
    const modalIcon = modalOverlay.querySelector(".modal__icon");
    const closeBtn = modalOverlay.querySelector(".modal__close");

    const serviceData = {
      supervision: {
        icon: "👷",
        title: "Construction Supervision",
        body: "<p>Our certified supervisors oversee every phase of your build on the ground in Sierra Leone, ensuring work matches approved plans and quality standards.</p><ul class='modal__list'><li>Daily site presence and progress checks</li><li>Quality control against specifications</li><li>Issue reporting and resolution tracking</li><li>Direct liaison with your chosen contractors</li></ul>"
      },
      monitoring: {
        icon: "📹",
        title: "Remote Project Monitoring",
        body: "<p>Stay connected to your project from anywhere in the world through our technology-driven monitoring platform and regular digital updates.</p><ul class='modal__list'><li>Live dashboard with milestone tracking</li><li>Photo and video documentation</li><li>Instant alerts for critical decisions</li><li>Secure client portal access</li></ul>"
      },
      procurement: {
        icon: "📦",
        title: "Material Procurement",
        body: "<p>We source and verify building materials from trusted local suppliers, preventing substandard products and protecting your investment.</p><ul class='modal__list'><li>Supplier vetting and price comparison</li><li>Material quality inspection on delivery</li><li>Transparent purchase receipts</li><li>Inventory and usage tracking</li></ul>"
      },
      verification: {
        icon: "✅",
        title: " Contractor Verification",
        body: "<p>Every worker and contractor on your project is background-checked, skill-assessed, and contractually bound to our standards of accountability.</p><ul class='modal__list'><li>Identity and reference checks</li><li>Portfolio and site visit reviews</li><li>Written performance agreements</li><li>Ongoing performance evaluations</li></ul>"
      },
      reporting: {
        icon: "🎬",
        title: "Weekly Video Reporting",
        body: "<p>Receive comprehensive weekly video walkthroughs of your site with narrated explanations of progress, challenges, and upcoming work.</p><ul class='modal__list'><li>HD video site tours every week</li><li>Narrated progress summaries</li><li>Comparison with project timeline</li><li>Archived reports for your records</li></ul>"
      },
      budget: {
        icon: "💰",
        title: "Budget Tracking",
        body: "<p>Full financial transparency with itemized expense reports, variance alerts, and approval workflows before any major expenditure.</p><ul class='modal__list'><li>Detailed expense categorization</li><li>Budget vs. actual variance reports</li><li>Pre-approval for large purchases</li><li>Monthly financial summaries</li></ul>"
      },
      renovation: {
        icon: "🔧",
        title: "Renovation Management",
        body: "<p>Whether upgrading an existing property or completing an unfinished build, we manage renovations with the same rigor as new construction.</p><ul class='modal__list'><li>Structural assessment and planning</li><li>Phased renovation scheduling</li><li>Minimal disruption coordination</li><li>Before-and-after documentation</li></ul>"
      },
      inspection: {
        icon: "🔍",
        title: "Site Inspection",
        body: "<p>Independent inspections at critical milestones — foundation, framing, roofing, and handover — with detailed written and photographic reports.</p><ul class='modal__list'><li>Milestone-based inspection schedule</li><li>Structural and safety compliance checks</li><li>Third-party engineer coordination</li><li>Defect punch-list management</li></ul>"
      }
    };

    function openModal(serviceId) {
      const data = serviceData[serviceId];
      if (!data) return;

      modalIcon.textContent = data.icon;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.body;
      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-service]").forEach(function (card) {
      card.addEventListener("click", function () {
        openModal(card.getAttribute("data-service"));
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card.getAttribute("data-service"));
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
        closeModal();
      }
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFAQ() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      const question = item.querySelector(".faq-item__question");
      if (!question) return;

      question.addEventListener("click", function () {
        const isActive = item.classList.contains("active");

        // Close all others
        faqItems.forEach(function (other) {
          other.classList.remove("active");
          other.querySelector(".faq-item__question").setAttribute("aria-expanded", "false");
        });

        if (!isActive) {
          item.classList.add("active");
          question.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- Contact Form Validation ---------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const rules = {
      fullName: { required: true, minLength: 2, message: "Please enter your full name (at least 2 characters)." },
      email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address." },
      phone: { required: true, minLength: 8, message: "Please enter a valid phone number." },
      country: { required: true, message: "Please select your country." },
      projectType: { required: true, message: "Please select a project type." },
      budget: { required: false },
      message: { required: true, minLength: 20, message: "Please provide a message (at least 20 characters)." }
    };

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      let isValid = true;

      Object.keys(rules).forEach(function (fieldName) {
        const field = form.elements[fieldName];
        if (!field) return;
        if (!validateField(field, rules[fieldName])) {
          isValid = false;
        }
      });
      let fullName = document.getElementById("fullName").value.trim();
      let email = document.getElementById("email").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let country = document.getElementById("country").value;
      let projectType = document.getElementById("projectType").value;
      let budget = document.getElementById("budget").value;
      let message = document.getElementById("message").value;


      if (isValid) {
        showFormSuccess(form);
      }
    });

    // Real-time validation on blur
    Object.keys(rules).forEach(function (fieldName) {
      const field = form.elements[fieldName];
      if (!field) return;
      field.addEventListener("blur", function () {
        validateField(field, rules[fieldName]);
      });
      field.addEventListener("input", function () {
        if (field.classList.contains("error")) {
          validateField(field, rules[fieldName]);
        }
      });
    });
  }

  function validateField(field, rule) {
    const value = field.value.trim();
    const errorEl = field.parentElement.querySelector(".error-msg");
    let valid = true;

    if (rule.required && !value) {
      valid = false;
    } else if (rule.minLength && value.length < rule.minLength) {
      valid = false;
    } else if (rule.pattern && value && !rule.pattern.test(value)) {
      valid = false;
    }

    if (!valid) {
      field.classList.add("error");
      if (errorEl) {
        errorEl.textContent = rule.message || "This field is required.";
        errorEl.classList.add("show");
      }
    } else {
      field.classList.remove("error");
      if (errorEl) errorEl.classList.remove("show");
    }

    return valid;
  }

  function showFormSuccess(form) {
    const fieldsWrapper = form.querySelector(".contact-form__fields");
    const successEl = form.querySelector(".form-success");

    if (fieldsWrapper) fieldsWrapper.style.display = "none";
    if (successEl) successEl.classList.add("show");
    form.classList.add("hide-form");
  }
})();
