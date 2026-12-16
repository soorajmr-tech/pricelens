/**
 * PriceLens Static Site Interactions (main.js)
 * Zero external dependencies, zero innerHTML, works on GitHub Pages root or subpath.
 */
(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Interactive Hero UI Preview Mockup
  const simButtons = document.querySelectorAll("[data-sim-mode]");
  const mockupPill = document.getElementById("mockup-pill");
  const mockupPillText = document.getElementById("mockup-pill-text");
  const fkOffer = document.getElementById("fk-offer");
  const fkNet = document.getElementById("fk-net");
  const amzOffer = document.getElementById("amz-offer");
  const amzNet = document.getElementById("amz-net");
  const cromaOffer = document.getElementById("croma-offer");
  const cromaNet = document.getElementById("croma-net");

  const SIM_PRESETS = {
    hdfc: {
      isGreen: false,
      pill: "Cheaper on Flipkart: ₹14,499 — Save ₹1,500",
      fkOffer: "10% HDFC (-₹1,500)",
      fkNet: "₹14,499",
      amzOffer: "₹500 Coupon",
      amzNet: "₹15,999",
      cromaOffer: "10% HDFC (-₹1,500)",
      cromaNet: "₹15,490"
    },
    sbi: {
      isGreen: false,
      pill: "Cheaper on Flipkart: ₹14,749 — Save ₹1,250",
      fkOffer: "10% SBI (-₹1,250)",
      fkNet: "₹14,749",
      amzOffer: "₹500 Coupon",
      amzNet: "₹15,999",
      cromaOffer: "No SBI Offer",
      cromaNet: "₹16,990"
    },
    icici: {
      isGreen: true,
      pill: "Lowest effective price here! Save ₹200 vs Flipkart",
      fkOffer: "No ICICI Offer",
      fkNet: "₹15,999",
      amzOffer: "₹500 Coupon + 5% Amz ICICI",
      amzNet: "₹15,799",
      cromaOffer: "5% ICICI (-₹850)",
      cromaNet: "₹16,140"
    },
    none: {
      isGreen: false,
      pill: "Same ₹15,999 net on Amazon & Flipkart",
      fkOffer: "No Card",
      fkNet: "₹15,999",
      amzOffer: "₹500 Coupon",
      amzNet: "₹15,999",
      cromaOffer: "No Card",
      cromaNet: "₹16,990"
    }
  };

  if (simButtons.length > 0 && mockupPill && mockupPillText) {
    simButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-sim-mode");
        const preset = SIM_PRESETS[mode];
        if (!preset) return;

        simButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        mockupPill.classList.toggle("is-green", preset.isGreen);
        mockupPillText.textContent = preset.pill;
        if (fkOffer) fkOffer.textContent = preset.fkOffer;
        if (fkNet) fkNet.textContent = preset.fkNet;
        if (amzOffer) amzOffer.textContent = preset.amzOffer;
        if (amzNet) amzNet.textContent = preset.amzNet;
        if (cromaOffer) cromaOffer.textContent = preset.cromaOffer;
        if (cromaNet) cromaNet.textContent = preset.cromaNet;
      });
    });
  }

  // 3. FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-question");
  faqTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const icon = btn.querySelector(".faq-icon");

      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? "+" : "−";
    });
  });

  // 4. Support Page: Copy Email Button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-email-status");
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", async () => {
      const email = "i.soorajmr@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("input");
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        copyStatus.textContent = "Copied!";
        setTimeout(() => {
          copyStatus.textContent = "";
        }, 2000);
      } catch (_err) {
        copyStatus.textContent = "Please copy: i.soorajmr@gmail.com";
      }
    });
  }

  // 5. Support Page: Static Mailto Form Builder
  const supportForm = document.getElementById("support-form");
  const formStatus = document.getElementById("support-form-status");
  if (supportForm) {
    supportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const issueType = document.getElementById("issue-type").value;
      const browser = document.getElementById("browser-name").value;
      const details = document.getElementById("issue-details").value.trim();

      if (!details) {
        if (formStatus) formStatus.textContent = "Please add a short description of your question or issue.";
        return;
      }

      const subject = "[PriceLens Support] " + issueType + " (" + browser + ")";
      const body =
        "Issue Type: " + issueType + "\n" +
        "Browser: " + browser + "\n\n" +
        "Details:\n" + details + "\n";

      const mailtoUrl =
        "mailto:i.soorajmr@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (formStatus) {
        formStatus.textContent = "Opening your email client with the pre-filled support message...";
      }
      window.location.href = mailtoUrl;
    });
  }
})();
