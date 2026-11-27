
"use strict";

/* GARAGE BROS — WEBSITE CONFIGURATION */

const CONFIG = {
  supportEmail: "",
  appStoreURL: ""
};

/* Add your actual email and App Store URL
   between the quotation marks when available. */

const ICONS = {
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.5-3.5a6 6 0 0 1-7.9 7.9l-7.2 7.2a2.1 2.1 0 0 1-3-3l7.2-7.2a6 6 0 0 1 7.9-7.9z"/>',
  car: '<path d="m5 17-2-2V9l3-5h12l3 5v6l-2 2M3 10h18M7 13h.01M17 13h.01M5 17h14M5 17v3M19 17v3"/>',
  history: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h6"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  chart: '<path d="M3 3v18h18M8 17v-5M13 17V8M18 17V4"/>',
  file: '<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 13h7M9 17h7"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 1-10 7 7 0 0 1 13 4 4 4 0 0 1-4 6z"/>',
  shield: '<path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM12 8v5M12 16h.01"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
  message: '<path d="M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4z"/>',
  link: '<path d="M10 7H7a5 5 0 0 0 0 10h3M14 7h3a5 5 0 0 1 0 10h-3M8 12h8"/>',
  book: '<path d="M12 5v16M12 5C8 2 4 3 2 4v15c4-2 7-1 10 2 3-3 6-4 10-2V4c-2-1-6-2-10 1z"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24"
    fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true">
    ${ICONS[name] || ICONS.wrench}
  </svg>`;
}

let language = "en";

try {
  if (localStorage.getItem("gb-language") === "es") {
    language = "es";
  }
} catch (error) {
  // Language selection still works without storage.
}

let billing = "yearly";

/* SHARED NAVIGATION */

const page = document.body.dataset.page || "home";

const navigation = [
  ["home", "index.html", "Home", "Inicio"],
  ["about", "about.html", "About", "Acerca de"],
  ["guide", "get-started.html", "Get Started", "Comenzar"],
  ["plans", "plans.html", "Plans", "Planes"],
  ["support", "support.html", "Support", "Soporte"]
];

const brand = `
  <a class="brand" href="index.html">
    <span class="brand-mark">${icon("wrench")}</span>
    <span>Garage Bros</span>
  </a>
`;

const header = document.getElementById("site-header");

if (header) {
  header.innerHTML = `
    <div class="navbar">
      ${brand}
      <nav class="nav-links" aria-label="Main navigation">
        ${navigation.map(item => `
          <a href="${item[1]}"
            data-es="${item[3]}"
            ${page === item[0] ? 'aria-current="page"' : ''}>
            ${item[2]}
          </a>
        `).join("")}

        <select id="language-select"
          class="language-select"
          aria-label="Language / Idioma">
          <option value="en">English</option>
          <option value="es">Español</option>
        </select>
      </nav>
    </div>
  `;
}

/* SHARED FOOTER */

const footer = document.getElementById("site-footer");

if (footer) {
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          ${brand}
          <p data-es="Tu garaje. Tu mantenimiento. Tu historial.">
            Your garage. Your maintenance. Your history.
          </p>
        </div>

        <div>
          <h3 data-es="Producto">Product</h3>
          <a href="index.html" data-es="Inicio">Home</a>
          <a href="about.html" data-es="Funciones">Features</a>
          <a href="plans.html" data-es="Planes">Plans</a>
        </div>

        <div>
          <h3 data-es="Recursos">Resources</h3>
          <a href="get-started.html" data-es="Comenzar">Get Started</a>
          <a href="support.html" data-es="Centro de ayuda">Help Center</a>
          <a href="account.html" data-es="Cuenta">Account</a>
          <a href="support.html#contact" data-es="Contacto">Contact</a>
        </div>

        <div>
          <h3 data-es="Legal">Legal</h3>
          <a href="privacy.html" data-es="Política de privacidad">
            Privacy Policy
          </a>
          <a href="terms.html" data-es="Términos de servicio">
            Terms of Service
          </a>
          <a href="delete-account.html" data-es="Eliminar cuenta">
            Delete Account
          </a>
        </div>
      </div>

      <div class="copyright">
        &copy; 2026 Garage Bros.
        <span data-es="Todos los derechos reservados.">
          All rights reserved.
        </span>
      </div>
    </div>
  `;
}

/* WEBSITE ICONS */

document.querySelectorAll("[data-icon]").forEach(element => {
  element.innerHTML = icon(element.dataset.icon);
});

/* OPTIONAL PUBLIC SUPPORT EMAIL */

document.querySelectorAll("[data-support-email]").forEach(link => {
  if (CONFIG.supportEmail.trim()) {
    link.href = "mailto:" + CONFIG.supportEmail.trim();
    link.hidden = false;
  } else {
    link.hidden = true;
  }
});

/* OPTIONAL APP STORE BUTTON */

document.querySelectorAll("[data-app-store]").forEach(link => {
  if (CONFIG.appStoreURL.startsWith("https://apps.apple.com/")) {
    link.href = CONFIG.appStoreURL;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
});

/* SUBSCRIPTION PRICING
   Confirm these sample prices before launch. */

const PLANS = [
  {
    name: "Single",
    people: "1 person",
    peopleES: "1 persona",
    monthly: 4.99,
    yearly: 29.99,
    desc: "Unlimited vehicles and access to paid features.",
    descES: "Vehículos ilimitados y acceso a funciones de pago."
  },
  {
    name: "Duo",
    people: "Up to 2 people",
    peopleES: "Hasta 2 personas",
    monthly: 6.99,
    yearly: 39.99,
    desc: "Everything in Single for two individual accounts.",
    descES: "Todo lo de Single para dos cuentas individuales."
  },
  {
    name: "Group",
    people: "Up to 4 people",
    peopleES: "Hasta 4 personas",
    monthly: 12.99,
    yearly: 63.99,
    desc: "Full access for up to four people.",
    descES: "Acceso completo para hasta cuatro personas.",
    featured: true
  },
  {
    name: "Family",
    people: "Up to 10 people",
    peopleES: "Hasta 10 personas",
    monthly: 20.00,
    yearly: 99.99,
    desc: "Full access for up to ten people.",
    descES: "Acceso completo para hasta diez personas."
  }
];

function translate(en, es) {
  return language === "es" ? es : en;
}

function renderPricing() {
  const target = document.getElementById("pricing-grid");

  if (!target) return;

  target.innerHTML = PLANS.map(plan => {
    const yearly = billing === "yearly";
    const price = yearly ? plan.yearly : plan.monthly;

    const period = yearly
      ? translate("/year", "/año")
      : translate("/month", "/mes");

    const savings = (plan.monthly * 12 - plan.yearly).toFixed(2);

    return `
      <article class="plan-card ${plan.featured ? "featured" : ""}">
        <h3>${plan.name}</h3>

        <p class="muted">
          ${translate(plan.people, plan.peopleES)}
        </p>

        <div class="price">
          $${price.toFixed(2)}
          <span class="period">${period}</span>
        </div>

        ${yearly ? `
          <p class="muted small">
            $${(plan.yearly / 12).toFixed(2)}
            ${translate("per month equivalent", "equivalente al mes")}
          </p>

          <p class="saving">
            ${translate("Save", "Ahorra")} $${savings}
            ${translate("per year", "al año")}
          </p>
        ` : `
          <p class="muted small">
            ${translate("Billed monthly", "Facturación mensual")}
          </p>
        `}

        <p class="description">
          ${translate(plan.desc, plan.descES)}
        </p>

        <a class="button secondary" href="#subscribe">
          ${translate("How to subscribe", "Cómo suscribirse")}
        </a>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-billing]").forEach(button => {
    const active = button.dataset.billing === billing;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

document.querySelectorAll("[data-billing]").forEach(button => {
  button.addEventListener("click", () => {
    billing = button.dataset.billing;
    renderPricing();
  });
});

/* SUPPORT CENTER SEARCH */

const search = document.getElementById("support-search");

function filterFAQs() {
  if (!search) return;

  const query = search.value.toLowerCase().trim();
  let count = 0;

  document.querySelectorAll(".faq-group").forEach(group => {
    let groupCount = 0;

    group.querySelectorAll("details").forEach(item => {
      const content = item.textContent.toLowerCase();

      const match = query.split(/\s+/).every(word =>
        content.includes(word)
      );

      item.hidden = !match;

      if (query && match) {
        item.open = true;
      }

      if (match) {
        count++;
        groupCount++;
      }
    });

    group.hidden = groupCount === 0;
  });

  const status = document.getElementById("search-status");

  if (status) {
    status.textContent = query
      ? `${count} ${translate("matching questions", "preguntas encontradas")}`
      : "";
  }
}

if (search) {
  search.addEventListener("input", filterFAQs);

  document.querySelectorAll("[data-faq-link]").forEach(link => {
    link.addEventListener("click", () => {
      search.value = "";
      filterFAQs();
    });
  });
}

/* ENGLISH AND SPANISH LANGUAGE SWITCH */

const translatedElements = Array.from(
  document.querySelectorAll("[data-es]")
);

translatedElements.forEach(element => {
  element.dataset.en = element.textContent.trim();
});

const originalTitle = document.title;

function applyLanguage() {
  document.documentElement.lang = language;

  translatedElements.forEach(element => {
    element.textContent = language === "es"
      ? element.dataset.es
      : element.dataset.en;
  });

  document.querySelectorAll("[data-placeholder-es]").forEach(element => {
    if (!element.dataset.placeholderEn) {
      element.dataset.placeholderEn = element.placeholder;
    }

    element.placeholder = language === "es"
      ? element.dataset.placeholderEs
      : element.dataset.placeholderEn;
  });

  document.title = language === "es"
    ? document.body.dataset.titleEs || originalTitle
    : originalTitle;

  const selector = document.getElementById("language-select");

  if (selector) {
    selector.value = language;
  }

  renderPricing();
  filterFAQs();
}

const languageSelector = document.getElementById("language-select");

if (languageSelector) {
  languageSelector.addEventListener("change", event => {
    language = event.target.value === "es" ? "es" : "en";

    try {
      localStorage.setItem("gb-language", language);
    } catch (error) {
      // Language remains active for the current page.
    }

    applyLanguage();
  });
}

applyLanguage();
