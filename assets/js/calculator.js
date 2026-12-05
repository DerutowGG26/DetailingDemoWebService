/**
 * NOVA DETAIL — Interactive Detailing Price Calculator
 * Separates pricing configuration and pure calculation logic from DOM presentation.
 */

(() => {
  "use strict";

  const STUDIO_EMAIL = "hello@novadetail-demo.pl";
  const RANGE_LOW_FACTOR = 0.9;
  const RANGE_HIGH_FACTOR = 1.1;

  /**
   * Editable pricing data — modify prices or multipliers here.
   */
  const PRICING_CONFIG = Object.freeze({
    sizes: {
      compact: { label: "Compact / Small Car", multiplier: 1.0 },
      sedan: { label: "Sedan / Estate", multiplier: 1.15 },
      suv: { label: "SUV", multiplier: 1.3 },
      "large-suv": { label: "Large SUV / Van", multiplier: 1.45 },
    },
    conditions: {
      good: { label: "Good Condition", multiplier: 1.0 },
      moderate: { label: "Moderate Condition", multiplier: 1.1 },
      heavy: { label: "Heavily Soiled", multiplier: 1.2 },
    },
    services: {
      "detailing-wash": { label: "Detailing Wash", price: 120 },
      "paint-decontamination": { label: "Paint Decontamination", price: 260 },
      "interior-detailing": { label: "Interior Detailing", price: 300 },
      "one-step-correction": { label: "One-Step Paint Correction", price: 700 },
      "ceramic-coating": { label: "Ceramic Coating", price: 1200 },
      "headlight-restoration": { label: "Headlight Restoration", price: 150 },
      "engine-bay-cleaning": { label: "Engine Bay Cleaning", price: 100 },
      "pet-hair-removal": { label: "Pet Hair Removal", price: 80 },
    },
  });

  const DEFAULT_SIZE = "compact";
  const DEFAULT_CONDITION = "good";

  /* ========================================================================
     Pure Calculation & Formatting Helpers (No DOM access)
     ======================================================================== */

  function formatPLN(amount) {
    return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} PLN`;
  }

  function formatRangePLN(minAmount, maxAmount) {
    const fmt = new Intl.NumberFormat("en-US");
    return `${fmt.format(minAmount)}–${fmt.format(maxAmount)} PLN`;
  }

  /**
   * Compute estimate breakdown from selected service keys and multipliers.
   * Returns null when no services are selected.
   */
  function calculateEstimate({ serviceKeys, sizeKey, conditionKey }) {
    const size = PRICING_CONFIG.sizes[sizeKey] || PRICING_CONFIG.sizes[DEFAULT_SIZE];
    const condition =
      PRICING_CONFIG.conditions[conditionKey] || PRICING_CONFIG.conditions[DEFAULT_CONDITION];

    const selectedServices = serviceKeys
      .map((key) => PRICING_CONFIG.services[key])
      .filter(Boolean);

    if (selectedServices.length === 0) {
      return {
        hasServices: false,
        size,
        condition,
        selectedServices: [],
        basePrice: 0,
        adjustedPrice: 0,
        minEstimate: 0,
        maxEstimate: 0,
      };
    }

    const basePrice = selectedServices.reduce((sum, service) => sum + service.price, 0);
    const adjustedPrice = basePrice * size.multiplier * condition.multiplier;
    const minEstimate = Math.round(adjustedPrice * RANGE_LOW_FACTOR);
    const maxEstimate = Math.round(adjustedPrice * RANGE_HIGH_FACTOR);

    return {
      hasServices: true,
      size,
      condition,
      selectedServices,
      basePrice,
      adjustedPrice,
      minEstimate,
      maxEstimate,
    };
  }

  /**
   * Generate a prefilled mailto: URI containing the user's selected services and estimate.
   */
  function buildQuoteMailto(estimate) {
    const subject = "NOVA DETAIL — Detailing Quote Request";

    if (!estimate.hasServices) {
      const fallbackBody = [
        "Hello NOVA DETAIL team,",
        "",
        "I would like to request a detailing quote for my vehicle.",
        "",
        "Vehicle make & model:",
        "Preferred date:",
        "",
        "Best regards,",
      ].join("\n");
      return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fallbackBody)}`;
    }

    const serviceLines = estimate.selectedServices
      .map((s) => `- ${s.label} (${formatPLN(s.price)})`)
      .join("\n");

    const body = [
      "Hello NOVA DETAIL team,",
      "",
      "I used the online price estimator and would like to ask for an exact quote:",
      "",
      `Vehicle Category: ${estimate.size.label} (x${estimate.size.multiplier.toFixed(2)})`,
      `Vehicle Condition: ${estimate.condition.label} (x${estimate.condition.multiplier.toFixed(2)})`,
      "",
      "Selected Services:",
      serviceLines,
      "",
      `Base Price: ${formatPLN(estimate.basePrice)}`,
      `Estimated Price Range: ${formatRangePLN(estimate.minEstimate, estimate.maxEstimate)}`,
      "",
      "Vehicle make, model & year:",
      "Preferred appointment window:",
      "",
      "Best regards,",
    ].join("\n");

    return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  /* ========================================================================
     DOM Presentation Controller
     ======================================================================== */

  function initCalculator() {
    const form = document.getElementById("price-calculator-form");
    if (!form) return;

    const summarySize = document.getElementById("summary-size");
    const summaryCondition = document.getElementById("summary-condition");
    const summaryServicesList = document.getElementById("summary-services-list");
    const summaryEmpty = document.getElementById("summary-empty");
    const summaryResults = document.getElementById("summary-results");
    const summaryBase = document.getElementById("summary-base");
    const summaryMultipliers = document.getElementById("summary-multipliers");
    const summaryRange = document.getElementById("summary-range");
    const quoteBtn = document.getElementById("calc-quote-btn");
    const resetBtn = document.getElementById("calc-reset-btn");

    const readFormState = () => {
      const sizeInput = form.querySelector('input[name="vehicleSize"]:checked');
      const conditionInput = form.querySelector('input[name="vehicleCondition"]:checked');
      const serviceInputs = Array.from(form.querySelectorAll('input[name="services"]:checked'));

      return {
        sizeKey: sizeInput ? sizeInput.value : DEFAULT_SIZE,
        conditionKey: conditionInput ? conditionInput.value : DEFAULT_CONDITION,
        serviceKeys: serviceInputs.map((input) => input.value),
      };
    };

    const renderSummary = () => {
      const state = readFormState();
      const estimate = calculateEstimate(state);

      if (summarySize) {
        summarySize.textContent = `${estimate.size.label} (×${estimate.size.multiplier.toFixed(2)})`;
      }

      if (summaryCondition) {
        summaryCondition.textContent = `${estimate.condition.label} (×${estimate.condition.multiplier.toFixed(2)})`;
      }

      if (summaryServicesList) {
        summaryServicesList.innerHTML = "";
        estimate.selectedServices.forEach((service) => {
          const li = document.createElement("li");
          const nameSpan = document.createElement("span");
          nameSpan.textContent = service.label;

          const priceSpan = document.createElement("span");
          priceSpan.className = "calc-selected-list__price num";
          priceSpan.textContent = formatPLN(service.price);

          li.append(nameSpan, priceSpan);
          summaryServicesList.appendChild(li);
        });
      }

      if (estimate.hasServices) {
        if (summaryEmpty) summaryEmpty.classList.add("is-hidden-panel");
        if (summaryResults) summaryResults.classList.remove("is-hidden-panel");

        if (summaryBase) {
          summaryBase.textContent = formatPLN(estimate.basePrice);
        }

        if (summaryMultipliers) {
          summaryMultipliers.textContent = `×${estimate.size.multiplier.toFixed(2)} size • ×${estimate.condition.multiplier.toFixed(2)} condition`;
        }

        if (summaryRange) {
          summaryRange.textContent = `Estimated cost: ${formatRangePLN(estimate.minEstimate, estimate.maxEstimate)}`;
        }

        if (quoteBtn) {
          quoteBtn.href = buildQuoteMailto(estimate);
          quoteBtn.removeAttribute("aria-disabled");
        }
      } else {
        if (summaryEmpty) summaryEmpty.classList.remove("is-hidden-panel");
        if (summaryResults) summaryResults.classList.add("is-hidden-panel");

        if (quoteBtn) {
          quoteBtn.href = buildQuoteMailto(estimate);
          quoteBtn.setAttribute("aria-disabled", "true");
        }
      }
    };

    // Automatic recalculation whenever any input changes
    form.addEventListener("change", renderSummary);

    // Clear Selection button
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.querySelectorAll('input[name="services"]').forEach((checkbox) => {
          checkbox.checked = false;
        });

        const defaultSizeRadio = form.querySelector(`input[name="vehicleSize"][value="${DEFAULT_SIZE}"]`);
        if (defaultSizeRadio) defaultSizeRadio.checked = true;

        const defaultConditionRadio = form.querySelector(`input[name="vehicleCondition"][value="${DEFAULT_CONDITION}"]`);
        if (defaultConditionRadio) defaultConditionRadio.checked = true;

        renderSummary();
      });
    }

    // Quick-add buttons from the Detailed Services catalogue above
    document.querySelectorAll("[data-add-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const serviceKey = btn.dataset.addService;
        if (!serviceKey) return;

        const targetCheckbox = form.querySelector(`input[name="services"][value="${serviceKey}"]`);
        if (targetCheckbox) {
          targetCheckbox.checked = true;
          renderSummary();
        }

        const calculatorSection = document.getElementById("calculator");
        if (calculatorSection) {
          calculatorSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Initial render
    renderSummary();
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
