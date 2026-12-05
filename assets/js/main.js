/**
 * NOVA DETAIL — Core UI Interactions
 * Handles header scroll state, responsive mobile navigation, portfolio filtering,
 * accessible image lightbox, FAQ accordion, and dynamic copyright year.
 */

(() => {
  "use strict";

  const DESKTOP_BREAKPOINT = 960;

  /**
   * 1. Dynamic Copyright Year
   */
  function initCurrentYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = year;
    });
  }

  /**
   * 2. Sticky Header Scroll State
   */
  function initStickyHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /**
   * 3. Responsive Mobile Navigation Drawer
   */
  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-mobile-nav]");
    if (!toggle || !drawer) return;

    const closeNav = ({ restoreFocus = false } = {}) => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (restoreFocus) {
        toggle.focus();
      }
    };

    const openNav = () => {
      toggle.setAttribute("aria-expanded", "true");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close drawer after selecting any link inside mobile navigation
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeNav());
    });

    // Close on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeNav({ restoreFocus: true });
      }
    });

    // Reset drawer cleanly if viewport widens to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > DESKTOP_BREAKPOINT && drawer.classList.contains("is-open")) {
        closeNav();
      }
    });
  }

  /**
   * 4. Portfolio Category Filtering & Lightweight Accessible Lightbox
   */
  function initPortfolio() {
    const filterButtons = Array.from(document.querySelectorAll("[data-filter-btn]"));
    const galleryItems = Array.from(document.querySelectorAll("[data-gallery-item]"));
    const statusEl = document.getElementById("gallery-status");

    if (filterButtons.length > 0 && galleryItems.length > 0) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const selectedFilter = btn.dataset.filter || "all";

          filterButtons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });

          let visibleCount = 0;
          galleryItems.forEach((item) => {
            const category = item.dataset.category || "";
            const shouldShow = selectedFilter === "all" || category === selectedFilter;
            item.classList.toggle("is-hidden", !shouldShow);
            if (shouldShow) visibleCount += 1;
          });

          if (statusEl) {
            const label = btn.textContent ? btn.textContent.trim() : selectedFilter;
            statusEl.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? "" : "s"} in ${label}.`;
          }
        });
      });
    }

    // Lightbox modal setup
    const lightbox = document.getElementById("portfolio-lightbox");
    if (!lightbox) return;

    const lbImg = document.getElementById("lightbox-img");
    const lbCat = document.getElementById("lightbox-cat");
    const lbTitle = document.getElementById("lightbox-title");
    const lbDesc = document.getElementById("lightbox-desc");
    const closeBtn = lightbox.querySelector("[data-lightbox-close]");
    const prevBtn = lightbox.querySelector("[data-lightbox-prev]");
    const nextBtn = lightbox.querySelector("[data-lightbox-next]");

    let activeIndex = -1;
    let lastTrigger = null;

    const getVisibleTriggers = () =>
      galleryItems
        .filter((item) => !item.classList.contains("is-hidden"))
        .map((item) => item.querySelector("[data-lightbox-trigger]"))
        .filter(Boolean);

    const renderLightboxItem = (trigger) => {
      if (!trigger || !lbImg || !lbTitle || !lbCat || !lbDesc) return;
      const img = trigger.querySelector("img");
      lbImg.src = trigger.dataset.fullSrc || (img ? img.src : "");
      lbImg.alt = img ? img.alt : trigger.dataset.title || "Detailing project preview";
      lbCat.textContent = trigger.dataset.categoryLabel || "";
      lbTitle.textContent = trigger.dataset.title || "";
      lbDesc.textContent = trigger.dataset.description || "";
    };

    const openLightbox = (trigger) => {
      const visible = getVisibleTriggers();
      activeIndex = visible.indexOf(trigger);
      lastTrigger = trigger;

      renderLightboxItem(trigger);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");

      if (closeBtn) {
        closeBtn.focus();
      }
    };

    const closeLightbox = () => {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastTrigger) {
        lastTrigger.focus();
      }
    };

    const stepLightbox = (delta) => {
      const visible = getVisibleTriggers();
      if (visible.length === 0) return;
      activeIndex = (activeIndex + delta + visible.length) % visible.length;
      renderLightboxItem(visible[activeIndex]);
    };

    document.querySelectorAll("[data-lightbox-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", () => openLightbox(trigger));
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => stepLightbox(-1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => stepLightbox(1));
    }

    // Close when clicking dark backdrop outside dialog content
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard support: Escape to close, Left/Right arrows to browse
    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      }
    });
  }

  /**
   * 5. Accessible FAQ Accordion (single expanded item at a time)
   */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll("[data-faq-trigger]"));
    if (triggers.length === 0) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const currentItem = trigger.closest(".faq-item");
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";

        // Collapse all items first so only one remains open
        triggers.forEach((otherTrigger) => {
          const otherItem = otherTrigger.closest(".faq-item");
          otherTrigger.setAttribute("aria-expanded", "false");
          if (otherItem) {
            otherItem.classList.remove("is-open");
          }
        });

        // Expand clicked item if it was previously closed
        if (!isExpanded && currentItem) {
          trigger.setAttribute("aria-expanded", "true");
          currentItem.classList.add("is-open");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCurrentYear();
    initStickyHeader();
    initMobileNav();
    initPortfolio();
    initFaqAccordion();
  });
})();
