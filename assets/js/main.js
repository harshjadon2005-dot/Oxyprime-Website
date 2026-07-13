(function () {
  "use strict";

  document.body.classList.add("loaded");

  const navbar = document.querySelector(".navbar-premium");
  const setNavState = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  setNavState();
  window.addEventListener("scroll", setNavState, { passive: true });

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const linkFile = href.split("#")[0] || "index.html";
    if (linkFile === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll('a[href^="#"], a[href*=".html#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const collapse = document.querySelector(".navbar-collapse.show");
      if (collapse && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });

  document.querySelectorAll("[data-category-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.categoryFilter;
      document.querySelectorAll("[data-category-filter]").forEach((item) => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });

      document.querySelectorAll("[data-product-category]").forEach((card) => {
        const categories = (card.dataset.productCategory || "").split(" ");
        card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
      });

      document.querySelectorAll("[data-product-section]").forEach((section) => {
        const cards = Array.from(section.querySelectorAll("[data-product-category]"));
        const hasVisibleCard = cards.some((card) => !card.classList.contains("is-hidden"));
        section.hidden = filter !== "all" && !hasVisibleCard;
      });

      if (window.AOS) window.AOS.refreshHard();
    });
  });

  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const lines = [
        "Product enquiry from promotional website",
        "",
        `Name: ${data.get("name") || ""}`,
        `Phone: ${data.get("phone") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Interest: ${data.get("interest") || ""}`,
        "",
        data.get("message") || ""
      ];

      const mailto = `mailto:Cbrhealthcaregroup@gmail.com?subject=${encodeURIComponent("Medical equipment enquiry")}&body=${encodeURIComponent(lines.join("\n"))}`;
      const notice = form.querySelector("[data-form-notice]");

      if (notice) {
        notice.hidden = false;
        notice.focus();
      }

      window.setTimeout(() => {
        window.location.href = mailto;
      }, 260);
    });
  });

  if (window.AOS) {
    window.AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 80
    });
  }

  if (window.lucide) {
    window.lucide.createIcons({
      attrs: {
        "stroke-width": 2.2
      }
    });
  }
})();
