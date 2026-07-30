/**
 * Portfolio — Sipho Masango
 * Modular vanilla ES6 JavaScript
 */

(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     DOM references
     -------------------------------------------------------------------------- */
  const elements = {
    loader: document.getElementById("loader"),
    header: document.getElementById("header"),
    menuIcon: document.getElementById("menu-icon"),
    navbar: document.getElementById("navbar"),
    navLinks: document.querySelectorAll(".nav-link"),
    typingText: document.getElementById("typing-text"),
    scrollTopBtn: document.getElementById("scroll-top"),
    revealItems: document.querySelectorAll(".reveal"),
    contactForm: document.getElementById("contact-form"),
    formStatus: document.getElementById("form-status"),
    year: document.getElementById("year"),
    demoLinks: document.querySelectorAll("[data-demo-unavailable]"),
  };

  const sections = document.querySelectorAll("section[id]");

  /* Typing animation phrases */
  const typingPhrases = [
    "Junior Full-Stack Developer",
    "Python & Flask Developer",
    "REST API Integrator",
    "Continuous Learner",
  ];

  /* --------------------------------------------------------------------------
     Loader
     -------------------------------------------------------------------------- */
  const initLoader = () => {
    const hideLoader = () => {
      elements.loader?.classList.add("hidden");
      document.body.classList.remove("no-scroll");
    };

    document.body.classList.add("no-scroll");

    if (document.readyState === "complete") {
      setTimeout(hideLoader, 600);
    } else {
      window.addEventListener("load", () => setTimeout(hideLoader, 600));
    }
  };

  /* --------------------------------------------------------------------------
     Typing effect
     -------------------------------------------------------------------------- */
  const initTypingEffect = () => {
    if (!elements.typingText) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentPhrase = typingPhrases[phraseIndex];

      if (isDeleting) {
        elements.typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
      } else {
        elements.typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        delay = 400;
      }

      setTimeout(type, delay);
    };

    type();
  };

  /* --------------------------------------------------------------------------
     Mobile navigation
     -------------------------------------------------------------------------- */
  const toggleMobileNav = () => {
    elements.navbar?.classList.toggle("active");
    elements.menuIcon?.classList.toggle("bx-x");
    document.body.classList.toggle("no-scroll");
  };

  const closeMobileNav = () => {
    elements.navbar?.classList.remove("active");
    elements.menuIcon?.classList.remove("bx-x");
    document.body.classList.remove("no-scroll");
  };

  const initMobileNav = () => {
    elements.menuIcon?.addEventListener("click", toggleMobileNav);
    elements.menuIcon?.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMobileNav();
      }
    });

    elements.navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });
  };

  /* --------------------------------------------------------------------------
     Sticky header on scroll
     -------------------------------------------------------------------------- */
  const initStickyHeader = () => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        elements.header?.classList.add("scrolled");
      } else {
        elements.header?.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  /* --------------------------------------------------------------------------
     Active navigation highlighting (Intersection Observer)
     -------------------------------------------------------------------------- */
  const initActiveNav = () => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -55% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          elements.navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((section) => observer.observe(section));
  };

  /* --------------------------------------------------------------------------
     Scroll reveal (Intersection Observer)
     -------------------------------------------------------------------------- */
  const initScrollReveal = () => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.revealItems.forEach((item) => revealObserver.observe(item));
  };

  /* --------------------------------------------------------------------------
     Scroll-to-top button
     -------------------------------------------------------------------------- */
  const initScrollToTop = () => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        elements.scrollTopBtn?.classList.add("visible");
      } else {
        elements.scrollTopBtn?.classList.remove("visible");
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });

    elements.scrollTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  /* --------------------------------------------------------------------------
     Contact form
     -------------------------------------------------------------------------- */
  const initContactForm = () => {
    elements.contactForm?.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(elements.contactForm);
      const name = formData.get("name")?.toString().trim();
      const email = formData.get("email")?.toString().trim();
      const subject = formData.get("subject")?.toString().trim();
      const message = formData.get("message")?.toString().trim();

      if (!name || !email || !subject || !message) {
        showFormStatus("Please fill in all fields.", "error");
        return;
      }

      if (!isValidEmail(email)) {
        showFormStatus("Please enter a valid email address.", "error");
        return;
      }

      /* Opens default mail client — no backend required */
      const mailtoLink = `mailto:masangosipho007@gmail.com?subject=${encodeURIComponent(`Portfolio: ${subject}`)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`;

      window.location.href = mailtoLink;
      showFormStatus("Opening your email client…", "success");
      elements.contactForm.reset();
    });
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const showFormStatus = (message, type) => {
    if (!elements.formStatus) return;
    elements.formStatus.textContent = message;
    elements.formStatus.className = `form-status ${type}`;
  };

  /* --------------------------------------------------------------------------
     Demo links without live URLs
     -------------------------------------------------------------------------- */
  const initDemoLinks = () => {
    elements.demoLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        link.setAttribute("title", "Live demo coming soon");
      });
    });
  };

  /* --------------------------------------------------------------------------
     Footer year
     -------------------------------------------------------------------------- */
  const initFooterYear = () => {
    if (elements.year) {
      elements.year.textContent = new Date().getFullYear();
    }
  };

  /* --------------------------------------------------------------------------
     Initialize all modules
     -------------------------------------------------------------------------- */
  const init = () => {
    initLoader();
    initTypingEffect();
    initMobileNav();
    initStickyHeader();
    initActiveNav();
    initScrollReveal();
    initScrollToTop();
    initContactForm();
    initDemoLinks();
    initFooterYear();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
