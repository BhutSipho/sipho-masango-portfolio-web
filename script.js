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
    formSuccess: document.getElementById("form-success"),
    formFields: document.getElementById("contact-form-fields"),
    formReset: document.getElementById("form-reset"),
    contactSubmit: document.getElementById("contact-submit"),
    year: document.getElementById("year"),
    demoLinks: document.querySelectorAll("[data-demo-unavailable]"),
  };

  const sections = document.querySelectorAll("section[id]");

  /* Certification catalogue */
  const certifications = [
    {
      id: "aws-cloud-foundations",
      category: "aws",
      categoryLabel: "AWS",
      title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
      issuer: "Amazon Web Services Training and Certification",
      badge: "assets/badges/aws-academy-graduate-cloud-foundations-training-bad.png",
      description:
        "Earners of this badge have taken the AWS Academy Cloud Foundations course.",
      skills: ["AWS Architecture", "AWS Cloud", "AWS Core Services", "AWS Pricing", "AWS Support"],
      issued: "12 Mar 2025",
      credlyUrl:
        "https://www.credly.com/badges/83c5e76f-41dc-4250-a965-aa5befebaea7/public_url",
    },
    {
      id: "aws-cloud-security",
      category: "aws",
      categoryLabel: "AWS",
      title: "AWS Academy Graduate - Cloud Security Foundations - Training Badge",
      issuer: "Amazon Web Services Training and Certification",
      badge: "assets/badges/aws-academy-graduate-cloud-security-foundations-tra.png",
      description:
        "Earners of this badge have completed AWS Academy Cloud Security Foundations.",
      skills: ["Cloud Security", "AWS", "AWS Cloud", "AWS Cloud Security"],
      issued: "5 May 2025",
      credlyUrl:
        "https://www.credly.com/badges/4fa0974e-4d62-4ccc-8088-f19f97abd131/public_url",
    },
    {
      id: "aws-data-center",
      category: "aws",
      categoryLabel: "AWS",
      title: "AWS Academy Graduate - Data Center Technician - Training Badge",
      issuer: "Amazon Web Services Training and Certification",
      badge: "assets/badges/aws-academy-graduate-data-center-technician-trainin.png",
      description:
        "Earners of this badge have taken the AWS Academy Data Center Technician course.",
      skills: [
        "Computer Components",
        "Data Center Operations",
        "Hardware Fundamentals",
        "Networking Fundamentals",
        "Operating System Fundamentals",
        "Programming Fundamentals",
      ],
      issued: "7 May 2025",
      credlyUrl:
        "https://www.credly.com/badges/9bdb8e88-bf70-4067-92ee-7efe915fb419/public_url",
    },
    {
      id: "aws-ccp",
      category: "aws",
      categoryLabel: "AWS",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services Training and Certification",
      badge: "assets/badges/aws-certified-cloud-practitioner.png",
      description:
        "Earners of this certification have a fundamental understanding of IT services and their uses in the AWS Cloud. They demonstrated cloud fluency and foundational AWS knowledge. Badge owners are able to identify essential AWS services necessary to set up AWS-focused projects.",
      skills: [
        "Cloud Computing",
        "Cloud Services",
        "Amazon Web Services",
        "AWS",
        "AWS Certification",
        "AWS Cloud",
        "Cloud Certification",
        "Cloud Platform",
      ],
      issued: "17 Apr 2025",
      expires: "17 Apr 2028",
      credlyUrl:
        "https://www.credly.com/badges/367d8f09-606a-44fd-8eed-03d11d4793c4/public_url",
    },
    {
      id: "cisco-cybersecurity",
      category: "cisco",
      categoryLabel: "Cisco",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco",
      badge: "assets/badges/introduction-to-cybersecurity.png",
      description:
        "Cisco verifies the earner of this badge successfully completed the Introduction to Cybersecurity course.",
      skills: [
        "Cybersecurity",
        "Threat Detection",
        "Cyber Best Practices",
        "Network Vulnerabilities",
        "Privacy And Data Confidentiality",
      ],
      issued: "28 Jul 2022",
      credlyUrl:
        "https://www.credly.com/badges/b774ad8b-e1d3-45b6-b79d-59ad1468e149/public_url",
    },
    {
      id: "cisco-it-essentials",
      category: "cisco",
      categoryLabel: "Cisco",
      title: "IT Essentials",
      issuer: "Cisco",
      badge: "assets/badges/it-essentials.png",
      description:
        "Cisco verifies the earner of this badge successfully completed the IT Essentials course.",
      skills: [
        "Computer Hardware",
        "Troubleshooting",
        "Laptops",
        "Mobile Devices",
        "Networking Concepts",
        "Operating Systems",
        "Printers",
      ],
      issued: "23 Feb 2023",
      credlyUrl:
        "https://www.credly.com/badges/78ee4e1a-782a-481e-9805-0c6d08efe18a/public_url",
    },
    {
      id: "sfia-cfmg",
      category: "sfia",
      categoryLabel: "SFIA",
      title: "SFIA - Skills - Configuration management (CFMG) - Level 3",
      issuer: "APMG International",
      badge: "assets/badges/sfia-skills-configuration-management-cfmg-level-3.png",
      description:
        "Earners of this badge have been assessed under a SFIA Foundation approved assessment.",
      skills: ["Configuration Management", "CFMG"],
      issued: "6 Jul 2026",
      expires: "6 Jul 2029",
      credlyUrl:
        "https://www.credly.com/badges/fcebd2ba-afc4-4c9d-81a2-ae29c2c5b915/public_url",
    },
    {
      id: "sfia-prog",
      category: "sfia",
      categoryLabel: "SFIA",
      title: "SFIA - Skills - Programming/software development (PROG) - Level 3",
      issuer: "APMG International",
      badge: "assets/badges/sfia-skills-programming-software-development-prog-l..png",
      description:
        "Earners of this badge have been assessed under a SFIA Foundation approved assessment.",
      skills: ["PROG", "Programming/software development"],
      issued: "6 Jul 2026",
      expires: "6 Jul 2029",
      credlyUrl:
        "https://www.credly.com/badges/3bbd1fbd-1493-4184-b38d-c7d3c292cae9/public_url",
    },
    {
      id: "sfia-reqm",
      category: "sfia",
      categoryLabel: "SFIA",
      title: "SFIA - Skills - Requirements definition and management (REQM) - Level 3",
      issuer: "APMG International",
      badge: "assets/badges/sfia-skills-requirements-definition-and-management-..png",
      description:
        "Earners of this badge have been assessed under a SFIA Foundation approved assessment.",
      skills: ["REQM", "Requirements definition and management"],
      issued: "6 Jul 2026",
      expires: "6 Jul 2029",
      credlyUrl:
        "https://www.credly.com/badges/bbe8cf04-d04a-4d40-8d35-95796d6bbed2/public_url",
    },
    {
      id: "sfia-sint",
      category: "sfia",
      categoryLabel: "SFIA",
      title: "SFIA - Skills - Systems integration and build (SINT) - Level 3",
      issuer: "APMG International",
      badge: "assets/badges/sfia-skills-systems-integration-and-build-sint-leve.1.png",
      description:
        "Earners of this badge have been assessed under a SFIA Foundation approved assessment.",
      skills: ["HSIN", "SFIA", "SFIA Foundation", "Systems installation and removal"],
      issued: "6 Jul 2026",
      expires: "6 Jul 2029",
      credlyUrl:
        "https://www.credly.com/badges/3381aea5-4ea5-45e4-86c4-85a7a2431c22/public_url",
    },
    {
      id: "sfia-sysp",
      category: "sfia",
      categoryLabel: "SFIA",
      title: "SFIA - Skills - System software (SYSP) - Level 3",
      issuer: "APMG International",
      badge: "assets/badges/sfia-skills-system-software-sysp-level-3.png",
      description:
        "Earners of this badge have been assessed under a SFIA Foundation approved assessment.",
      skills: ["SFIA", "SFIA Foundation", "SINT", "Systems integration and build"],
      issued: "6 Jul 2026",
      expires: "6 Jul 2029",
      credlyUrl:
        "https://www.credly.com/badges/cd5e3a02-e50b-4df1-ba39-5cdf2085dac6/public_url",
    },
    {
      id: "sfia-test",
      category: "sfia",
      categoryLabel: "SFIA",
      title: "SFIA - Skills - Testing (TEST) - Level 3",
      issuer: "APMG International",
      badge: "assets/badges/sfia-skills-testing-test-level-3.png",
      description:
        "Earners of this badge have been assessed under a SFIA Foundation approved assessment.",
      skills: ["SFIA", "SFIA Foundation", "Test", "Testing"],
      issued: "6 Jul 2026",
      expires: "6 Jul 2029",
      credlyUrl:
        "https://www.credly.com/badges/931024fb-68c7-482a-8480-db8159904031/public_url",
    },
  ];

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
     Contact form (Web3Forms)
     -------------------------------------------------------------------------- */
  const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

  const initContactForm = () => {
    elements.contactForm?.addEventListener("submit", async (event) => {
      event.preventDefault();

      const formData = new FormData(elements.contactForm);
      const name = formData.get("name")?.toString().trim();
      const email = formData.get("email")?.toString().trim();
      const subjectLine = formData.get("subject_line")?.toString().trim();
      const message = formData.get("message")?.toString().trim();

      if (!name || !email || !subjectLine || !message) {
        showFormStatus("Please fill in all fields.", "error");
        return;
      }

      if (!isValidEmail(email)) {
        showFormStatus("Please enter a valid email address.", "error");
        return;
      }

      formData.set("subject", `Portfolio: ${subjectLine}`);

      setFormSubmitting(true);
      showFormStatus("", "");

      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (response.ok && result.success) {
          showFormSuccess();
          elements.contactForm.reset();
        } else {
          showFormStatus(
            result.message || "Something went wrong. Please try again.",
            "error"
          );
        }
      } catch {
        showFormStatus("Unable to send message. Please check your connection and try again.", "error");
      } finally {
        setFormSubmitting(false);
      }
    });

    elements.formReset?.addEventListener("click", hideFormSuccess);
  };

  const setFormSubmitting = (isSubmitting) => {
    if (!elements.contactSubmit) return;

    const btnText = elements.contactSubmit.querySelector(".btn-text");
    const btnLoading = elements.contactSubmit.querySelector(".btn-loading");

    elements.contactSubmit.disabled = isSubmitting;
    if (btnText) btnText.hidden = isSubmitting;
    if (btnLoading) btnLoading.hidden = !isSubmitting;
  };

  const showFormSuccess = () => {
    elements.formFields?.setAttribute("hidden", "");
    elements.formSuccess?.removeAttribute("hidden");
    showFormStatus("", "");
  };

  const hideFormSuccess = () => {
    elements.formSuccess?.setAttribute("hidden", "");
    elements.formFields?.removeAttribute("hidden");
    showFormStatus("", "");
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const showFormStatus = (message, type) => {
    if (!elements.formStatus) return;
    elements.formStatus.textContent = message;
    elements.formStatus.className = type ? `form-status ${type}` : "form-status";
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
     Certifications — filter tabs, cards, modal
     -------------------------------------------------------------------------- */
  const initCertifications = () => {
    const certGrid = document.getElementById("cert-grid");
    const certModal = document.getElementById("cert-modal");
    const filterButtons = document.querySelectorAll(".cert-filter");

    if (!certGrid || !certModal) return;

    const modalFields = {
      badge: document.getElementById("cert-modal-badge"),
      category: document.getElementById("cert-modal-category"),
      title: document.getElementById("cert-modal-title"),
      issuer: document.getElementById("cert-modal-issuer"),
      description: document.getElementById("cert-modal-description"),
      skills: document.getElementById("cert-modal-skills"),
      date: document.getElementById("cert-modal-date"),
      expiryWrap: document.getElementById("cert-modal-expiry-wrap"),
      expiry: document.getElementById("cert-modal-expiry"),
      verify: document.getElementById("cert-modal-verify"),
    };

    let activeFilter = "all";
    let lastFocusedElement = null;

    const categoryCounts = certifications.reduce(
      (counts, cert) => {
        counts.all += 1;
        counts[cert.category] = (counts[cert.category] || 0) + 1;
        return counts;
      },
      { all: 0, aws: 0, cisco: 0, sfia: 0 }
    );

    document.querySelectorAll(".cert-filter-count").forEach((badge) => {
      const key = badge.dataset.countFor;
      if (key && categoryCounts[key] !== undefined) {
        badge.textContent = categoryCounts[key];
      }
    });

    const createCertCard = (cert, index) => {
      const card = document.createElement("article");
      card.className = "cert-card reveal";
      card.role = "listitem";
      card.tabIndex = 0;
      card.dataset.category = cert.category;
      card.dataset.certId = cert.id;
      card.style.animationDelay = `${index * 0.06}s`;
      card.setAttribute("aria-label", `View details for ${cert.title}`);

      card.innerHTML = `
        <div class="cert-card-badge-wrap">
          <img
            class="cert-card-badge"
            src="${cert.badge}"
            alt="${cert.title} badge"
            width="120"
            height="120"
            loading="lazy"
          />
        </div>
        <span class="cert-card-category">${cert.categoryLabel}</span>
        <h3>${cert.title}</h3>
        <p class="cert-card-issuer">${cert.issuer}</p>
        <p class="cert-card-meta">
          <i class="bx bx-calendar" aria-hidden="true"></i>
          Issued: ${cert.issued}
        </p>
        <span class="cert-card-action">
          <i class="bx bx-info-circle" aria-hidden="true"></i> View Details
        </span>
      `;

      card.addEventListener("click", () => openCertModal(cert, card));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openCertModal(cert, card);
        }
      });

      return card;
    };

    const renderCertCards = () => {
      certGrid.innerHTML = "";
      const visibleCerts = certifications.filter(
        (cert) => activeFilter === "all" || cert.category === activeFilter
      );

      visibleCerts.forEach((cert, index) => {
        certGrid.appendChild(createCertCard(cert, index));
      });

      observeRevealItems(certGrid.querySelectorAll(".reveal"));
    };

    const observeRevealItems = (items) => {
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

      items.forEach((item) => revealObserver.observe(item));
    };

    const openCertModal = (cert, trigger) => {
      lastFocusedElement = trigger;

      modalFields.badge.src = cert.badge;
      modalFields.badge.alt = `${cert.title} badge`;
      modalFields.category.textContent = cert.categoryLabel;
      modalFields.title.textContent = cert.title;
      modalFields.issuer.textContent = cert.issuer;
      modalFields.description.textContent = cert.description;
      modalFields.date.textContent = `Earned: ${cert.issued}`;
      modalFields.verify.href = cert.credlyUrl;

      modalFields.skills.innerHTML = cert.skills
        .map((skill) => `<li>${skill}</li>`)
        .join("");

      if (cert.expires) {
        modalFields.expiryWrap.hidden = false;
        modalFields.expiry.textContent = `Expires: ${cert.expires}`;
      } else {
        modalFields.expiryWrap.hidden = true;
      }

      certModal.classList.add("is-open");
      certModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      certModal.querySelector(".cert-modal-close")?.focus();
    };

    const closeCertModal = () => {
      certModal.classList.remove("is-open");
      certModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      lastFocusedElement?.focus();
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";

        filterButtons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", isActive ? "true" : "false");
        });

        renderCertCards();
      });
    });

    certModal.querySelectorAll("[data-cert-modal-close]").forEach((el) => {
      el.addEventListener("click", closeCertModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && certModal.classList.contains("is-open")) {
        closeCertModal();
      }
    });

    renderCertCards();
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
    initCertifications();
    initFooterYear();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
