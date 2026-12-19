const categories = {
  gearboxes: "Редукторы",
  "motor-gearboxes": "Мотор-редукторы",
  motors: "Электродвигатели",
  converters: "Частотные преобразователи",
  automation: "Промышленная автоматика"
};

const products = [
  { id: "gearbox-rv063", name: "Червячный редуктор RV 063", category: "gearboxes", price: 18400, date: "2026-12-18", image: "gear", stock: true, badge: "Хит", specs: [["Тип", "Червячный"], ["Типоразмер", "063"], ["Передаточное число", "7,5–100"], ["Мощность", "до 1,5 кВт"], ["Материал корпуса", "Алюминий"]] },
  { id: "motor-air100", name: "Электродвигатель АИР 100L2", category: "motors", price: 27300, date: "2026-12-16", image: "motor", stock: true, badge: "Новинка", specs: [["Мощность", "5,5 кВт"], ["Обороты", "3000 об/мин"], ["Напряжение", "380 В"], ["Степень защиты", "IP55"], ["Монтаж", "Лапы"]] },
  { id: "converter-vd100", name: "Преобразователь частоты VD100", category: "converters", price: 32800, date: "2026-12-13", image: "drive", stock: true, badge: "", specs: [["Мощность", "4 кВт"], ["Питание", "3 фазы, 380 В"], ["Диапазон частот", "0–400 Гц"], ["Степень защиты", "IP20"], ["Управление", "Векторное"]] },
  { id: "motor-gearbox-mr50", name: "Мотор-редуктор MR 50", category: "motor-gearboxes", price: 41200, date: "2026-12-10", image: "motor", stock: true, badge: "", specs: [["Тип", "Червячный мотор-редуктор"], ["Мощность", "0,37 кВт"], ["Передаточное число", "10–100"], ["Напряжение", "380 В"], ["Монтаж", "Фланец"]] },
  { id: "contactor-km25", name: "Контактор КМ-25", category: "automation", price: 3850, date: "2026-12-08", image: "control", stock: true, badge: "В наличии", specs: [["Номинальный ток", "25 А"], ["Катушка", "220 В AC"], ["Количество полюсов", "3"], ["Монтаж", "DIN-рейка / панель"], ["Серия", "КМ"]] },
  { id: "gearbox-cmrv040", name: "Червячный редуктор CMRV 040", category: "gearboxes", price: 12600, date: "2026-12-04", image: "gear", stock: true, badge: "", specs: [["Тип", "Червячный"], ["Типоразмер", "040"], ["Передаточное число", "7,5–100"], ["Мощность", "до 0,75 кВт"], ["Материал корпуса", "Алюминий"]] },
  { id: "motor-air90", name: "Электродвигатель АИР 90L4", category: "motors", price: 19800, date: "2026-11-29", image: "motor", stock: true, badge: "", specs: [["Мощность", "1,5 кВт"], ["Обороты", "1500 об/мин"], ["Напряжение", "380 В"], ["Степень защиты", "IP55"], ["Монтаж", "Лапы"]] },
  { id: "converter-vd200", name: "Преобразователь частоты VD200", category: "converters", price: 46700, date: "2026-11-24", image: "drive", stock: true, badge: "", specs: [["Мощность", "7,5 кВт"], ["Питание", "3 фазы, 380 В"], ["Диапазон частот", "0–400 Гц"], ["Степень защиты", "IP20"], ["Управление", "Векторное"]] },
  { id: "motor-gearbox-mr70", name: "Мотор-редуктор MR 70", category: "motor-gearboxes", price: 53800, date: "2026-11-20", image: "motor", stock: true, badge: "", specs: [["Тип", "Червячный мотор-редуктор"], ["Мощность", "0,75 кВт"], ["Передаточное число", "10–100"], ["Напряжение", "380 В"], ["Монтаж", "Фланец"]] },
  { id: "relay-rk4", name: "Реле контроля фаз RK-4", category: "automation", price: 4950, date: "2026-11-14", image: "control", stock: true, badge: "", specs: [["Контроль", "Обрыв и чередование фаз"], ["Питание", "3 × 400 В"], ["Монтаж", "DIN-рейка"], ["Контакты", "1 переключающий"], ["Серия", "RK"]] }
];

const money = new Intl.NumberFormat("ru-RU");
const productUrl = (product) => `product.html?id=${encodeURIComponent(product.id)}`;
let scrollRevealObserver;

function prepareScrollAnimations(root = document) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  document.documentElement.classList.add("has-scroll-animations");
  if ("IntersectionObserver" in window && !scrollRevealObserver) {
    scrollRevealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  }

  const revealSelector = [
    ".hero-content > .eyebrow", ".hero-content > h1", ".hero-copy",
    ".hero-actions", ".hero-stats > div", ".section-heading > *",
    ".category-card", ".product-card", ".manifesto-inner > .eyebrow",
    ".manifesto-inner > h2", ".manifesto-inner > p:not(.eyebrow)",
    ".manifesto-inner > .button", ".benefit", ".contact-strip-inner > *",
    ".page-hero .eyebrow", ".page-hero h1", ".page-hero .page-lead",
    ".story-grid > *", ".stats-band-inner > *", ".values-grid article",
    ".delivery-card", ".notice-card", ".faq-layout > *", ".contacts-grid > *",
    ".product-detail > *", ".not-found > *", ".demo-note"
  ].join(", ");
  const reveals = [];

  if (root.matches?.(revealSelector)) reveals.push(root);
  if (root.querySelectorAll) reveals.push(...root.querySelectorAll(revealSelector));

  reveals.forEach((element) => {
    if (element.classList.contains("scroll-reveal")) return;
    element.classList.add("scroll-reveal");
    const siblings = [...element.parentElement.children].filter((sibling) =>
      sibling.matches(revealSelector)
    );
    const siblingIndex = siblings.indexOf(element);
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 5) * 80}ms`);

    if (scrollRevealObserver) scrollRevealObserver.observe(element);
    else element.classList.add("is-visible");
  });

  const headings = [];
  if (root.matches?.("main h1, main h2")) headings.push(root);
  if (root.querySelectorAll) headings.push(...root.querySelectorAll("main h1, main h2"));

  headings.forEach((heading) => {
    if (heading.dataset.writingReady) return;
    heading.dataset.writingReady = "true";
    heading.setAttribute("aria-label", heading.innerText.replace(/\s+/g, " ").trim());
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let letterIndex = 0;
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      textNode.textContent.split(/(\s+)/).forEach((part) => {
        if (!part || /^\s+$/.test(part)) {
          fragment.append(part);
          return;
        }

        const word = document.createElement("span");
        word.className = "writing-word";
        word.setAttribute("aria-hidden", "true");
        [...part].forEach((character) => {
          const letter = document.createElement("span");
          letter.className = "writing-letter";
          letter.style.setProperty("--letter-delay", `${Math.min(letterIndex, 34) * 16}ms`);
          letter.textContent = character;
          letterIndex += 1;
          word.append(letter);
        });
        fragment.append(word);
      });
      textNode.replaceWith(fragment);
    });
  });
}

function productCard(product) {
  return `<a class="product-card" href="${productUrl(product)}">
    <div class="product-image product-image-${product.image}"><span class="product-badge">${product.badge || "В наличии"}</span><div class="product-illustration illustration-${product.image}" aria-hidden="true"></div><span class="product-arrow">↗</span></div>
    <div class="product-card-info"><span class="product-category">${categories[product.category]}</span><h3>${product.name}</h3><div class="product-card-bottom"><strong>${money.format(product.price)} ₽</strong><span>Подробнее ↗</span></div></div>
  </a>`;
}

function renderCatalog() {
  const grid = document.querySelector("[data-catalog-products]");
  if (!grid) return;
  const filters = [...document.querySelectorAll("[data-category]")];
  const sort = document.querySelector("#sort-products");
  const count = document.querySelector("[data-product-count]");
  const empty = document.querySelector("[data-empty-state]");
  let selected = new URLSearchParams(location.search).get("category") || "all";

  function update() {
    let shown = products.filter((item) => item.stock && (selected === "all" || item.category === selected));
    if (sort.value === "name") shown.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    else if (sort.value === "price-asc") shown.sort((a, b) => a.price - b.price);
    else if (sort.value === "price-desc") shown.sort((a, b) => b.price - a.price);
    else shown.sort((a, b) => b.date.localeCompare(a.date));
    grid.innerHTML = shown.map(productCard).join("");
    count.textContent = `${shown.length} ${shown.length === 1 ? "товар" : shown.length < 5 ? "товара" : "товаров"}`;
    empty.hidden = shown.length > 0;
    grid.hidden = shown.length === 0;
    filters.forEach((button) => button.classList.toggle("active", button.dataset.category === selected));
    prepareScrollAnimations(grid);
  }
  filters.forEach((button) => button.addEventListener("click", () => { selected = button.dataset.category; update(); }));
  sort.addEventListener("change", update);
  document.querySelector("[data-reset-filter]").addEventListener("click", () => { selected = "all"; update(); });
  update();
}

function renderFeatured() {
  const grid = document.querySelector("[data-featured-products]");
  if (grid) grid.innerHTML = products.slice(0, 4).map(productCard).join("");
}

function renderProduct() {
  const host = document.querySelector("[data-product-detail]");
  if (!host) return;
  const product = products.find((item) => item.id === new URLSearchParams(location.search).get("id"));
  if (!product || !product.stock) {
    host.innerHTML = `<div class="not-found"><p class="eyebrow"><span class="eyebrow-line"></span> Позиция не найдена</p><h1>Этого товара<br><em>нет в каталоге</em></h1><p>Возможно, ссылка устарела. Посмотрите оборудование в каталоге.</p><a class="button button-orange" href="catalog.html">Перейти в каталог <span>↗</span></a></div>`;
    return;
  }
  document.title = `${product.name} — ПриводПрофи`;
  document.querySelector("[data-breadcrumb-product]").textContent = product.name;
  host.innerHTML = `<div class="product-detail">
    <div class="product-detail-image product-image-${product.image}"><span class="product-badge">${product.badge || "В наличии"}</span><div class="product-illustration illustration-${product.image}" aria-hidden="true"></div><span class="detail-image-caption">ПРОМЫШЛЕННОЕ ОБОРУДОВАНИЕ / ${categories[product.category].toUpperCase()}</span></div>
    <div class="product-detail-copy"><p class="eyebrow"><span class="eyebrow-line"></span> ${categories[product.category]}</p><h1>${product.name}</h1><div class="detail-stock"><i class="stock-dot"></i> В наличии</div><div class="detail-price">${money.format(product.price)} <span>₽</span></div><p class="detail-description">Надёжное промышленное оборудование для стабильной работы вашей системы. Точную комплектацию, сроки и условия поставки подтвердит специалист.</p><button class="button button-orange buy-button" data-buy-product="${product.id}">Запросить цену / Купить <span>↗</span></button><p class="detail-help">Нужна помощь с подбором? <a href="contacts.html">Свяжитесь с нами</a></p><div class="spec-list"><h2>Характеристики</h2>${product.specs.map(([label, value]) => `<div class="spec-row"><span>${label}</span><strong>${value}</strong></div>`).join("")}</div></div>
  </div>`;
  const dialog = document.querySelector("[data-request-dialog]");
  document.querySelector("[data-buy-product]").addEventListener("click", () => {
    document.querySelector("[data-dialog-product]").textContent = product.name;
    dialog.showModal();
  });
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}

function initForms() {
  document.querySelectorAll("[data-request-form]").forEach((form) => form.addEventListener("submit", (event) => {
    event.preventDefault();
    const success = form.querySelector("[data-form-success]");
    if (success) success.hidden = false;
    form.reset();
  }));
}

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
}

renderCatalog();
renderFeatured();
renderProduct();
initForms();
initNavigation();
prepareScrollAnimations();
