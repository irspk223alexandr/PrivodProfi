const categories = {
  gearboxes: "Редукторы",
  "motor-gearboxes": "Мотор-редукторы",
  motors: "Электродвигатели",
  converters: "Частотные преобразователи",
  automation: "Промышленная автоматика"
};

// Add technicalDescription, photos and drawings here for each catalog category.
const equipmentCategories = [
  {
    id: "drives",
    title: "Мотор-редукторы, редукторы и вариаторы",
    teaser: "Узлы передачи мощности и регулирования скорости.",
    description: "Приводные узлы соединяют двигатель с рабочим механизмом и помогают согласовать вращение с условиями технологического процесса. Исполнение, передаточное отношение и присоединительные размеры проверяются по документации конкретной серии.",
    applications: "Конвейеры, смесители, упаковочные линии и другое оборудование с механическим приводом.",
    selection: ["Требуемый момент и скорость на выходном валу", "Режим работы и характер нагрузки", "Способ монтажа и положение установки", "Среда эксплуатации и требования к защите"],
    image: "assets/catalog-motor-gearbox.avif",
    technicalDescription: "",
    photos: ["assets/catalog-motor-gearbox.avif"],
    drawings: []
  },
  {
    id: "motors",
    title: "Электродвигатели",
    teaser: "Электрические машины для приводных систем.",
    description: "Электродвигатель преобразует электрическую энергию во вращение и подбирается с учётом нагрузки, сети и условий установки. Техническое описание, руководства и габаритные чертежи уточняем по конкретной серии и производителю.",
    applications: "Насосы, вентиляторы, станки, конвейеры и общепромышленные механизмы.",
    selection: ["Мощность и требуемая частота вращения", "Параметры питающей сети", "Монтажное исполнение и размеры вала", "Условия эксплуатации и степень защиты"],
    image: "assets/catalog-motors.avif",
    technicalDescription: "",
    photos: ["assets/catalog-motors.avif"],
    drawings: []
  },
  {
    id: "converters-soft-starters",
    title: "Частотные преобразователи и устройства плавного пуска",
    teaser: "Управление разгоном и режимами электропривода.",
    description: "Преобразователи частоты и устройства плавного пуска помогают управлять запуском электродвигателей. Подключение и выбор оборудования зависят от двигателя, сети, схемы управления и требований технологического процесса.",
    applications: "Приводы насосов и вентиляторов, конвейерные линии и оборудование с регулируемой скоростью.",
    selection: ["Данные электродвигателя и тип нагрузки", "Напряжение и количество фаз питания", "Нужен ли плавный пуск или регулирование скорости", "Способ управления, защиты и монтажа"],
    image: "assets/catalog-converters.avif",
    technicalDescription: "",
    photos: ["assets/catalog-converters.avif"],
    drawings: []
  },
  {
    id: "kipia",
    title: "КИПиА",
    teaser: "Контрольно-измерительные приборы и автоматика.",
    description: "Контрольно-измерительные приборы и средства автоматизации собирают сигналы процесса, отображают измерения и участвуют в управлении оборудованием. Совместимость датчиков и контроллеров уточняется по сигналам и проектным требованиям.",
    applications: "Контроль технологических параметров и автоматизация производственных установок.",
    selection: ["Измеряемая величина и диапазон", "Тип выходного сигнала и интерфейс", "Условия монтажа и окружающая среда", "Требования к индикации и системе управления"],
    image: "assets/catalog-automation.avif",
    technicalDescription: "",
    photos: ["assets/catalog-automation.avif"],
    drawings: []
  },
  {
    id: "switchgear",
    title: "Щитовое оборудование",
    teaser: "Распределение питания, коммутация и защита.",
    description: "Щитовое оборудование объединяет аппараты коммутации, защиты и управления в электротехнической сборке. Состав и схема определяются проектом, параметрами сети и требованиями к месту установки.",
    applications: "Вводно-распределительные узлы, шкафы управления и комплектация промышленных объектов.",
    selection: ["Назначение и структура электрической схемы", "Параметры сети и подключаемой нагрузки", "Способ установки и габариты шкафа", "Требуемые защиты и условия окружающей среды"],
    image: "assets/switchgear.svg",
    technicalDescription: "",
    photos: [],
    drawings: []
  },
  {
    id: "electrical",
    title: "Электротехническая продукция",
    teaser: "Компоненты для монтажа и обслуживания систем.",
    description: "Электротехническая продукция включает компоненты и материалы для сборки, подключения и обслуживания электрических установок. Подбор выполняется по проектной спецификации и совместимости с системой.",
    applications: "Электромонтаж, обслуживание оборудования и комплектация производственных объектов.",
    selection: ["Назначение и тип компонента", "Электрические параметры системы", "Способ установки и условия монтажа", "Требования проекта и документации"],
    image: "assets/catalog-electrical.avif",
    technicalDescription: "",
    photos: ["assets/catalog-electrical.avif"],
    drawings: []
  },
  {
    id: "transmission",
    title: "Промышленная трансмиссия",
    teaser: "Элементы передачи вращения и механической мощности.",
    description: "Элементы промышленной трансмиссии передают движение между валами и узлами механизма. Геометрические и нагрузочные параметры необходимо сверять с чертежом и спецификацией конкретного оборудования.",
    applications: "Приводные линии, станки, конвейеры и механические сборки.",
    selection: ["Тип соединения и присоединительные размеры", "Передаваемый момент и скорость", "Материал и условия работы", "Требования к точности и совместимости"],
    image: "assets/catalog-transmission.avif",
    technicalDescription: "",
    photos: ["assets/catalog-transmission.avif"],
    drawings: []
  },
  {
    id: "lifting",
    title: "Грузоподъёмное оборудование",
    teaser: "Приводные и механические компоненты подъёмных систем.",
    description: "Грузоподъёмное оборудование и его компоненты подбираются с учётом схемы подъёма, параметров груза, режима работы и требований проекта. Расчёт и безопасность конкретной установки должны подтверждаться профильной документацией.",
    applications: "Подъёмные механизмы и транспортировка грузов на производственных площадках.",
    selection: ["Тип механизма и условия перемещения", "Характеристики груза и режим эксплуатации", "Требования к приводной части и управлению", "Проектные ограничения и документация"],
    image: "assets/hoist.svg",
    technicalDescription: "",
    photos: [],
    drawings: []
  },
  {
    id: "pumps",
    title: "Насосное оборудование",
    teaser: "Насосы и агрегаты для рабочих сред и технологических линий.",
    description: "Насосный агрегат подбирается для перемещения конкретной рабочей среды в заданном технологическом процессе. Требуемые характеристики и материалы уточняются по условиям эксплуатации и документации производителя.",
    applications: "Системы водоснабжения, циркуляции и промышленные технологические процессы.",
    selection: ["Рабочая среда и температура", "Требуемые расход и напор", "Условия всасывания и монтажа", "Материалы проточной части и режим работы"],
    image: "assets/pump.svg",
    technicalDescription: "",
    photos: [],
    drawings: []
  },
  {
    id: "generators",
    title: "Дизельные и бензиновые генераторы",
    teaser: "Автономные источники электроснабжения.",
    description: "Генераторные установки обеспечивают автономное питание оборудования. Мощность, тип топлива, исполнение и автоматизация выбираются по характеру нагрузки и сценарию эксплуатации.",
    applications: "Резервное и автономное электроснабжение объектов и оборудования.",
    selection: ["Состав и режим подключаемой нагрузки", "Требуемая схема резервирования", "Тип топлива и условия эксплуатации", "Уровень автоматизации и место установки"],
    image: "assets/generator.svg",
    technicalDescription: "",
    photos: [],
    drawings: []
  },
  {
    id: "household",
    title: "Хозтовары",
    teaser: "Практичные товары для производственных и хозяйственных нужд.",
    description: "Хозяйственные товары помогают организовать повседневную работу и обслуживание на предприятии. Ассортимент и наличие будут уточняться по запросу и актуальным поставкам.",
    applications: "Технические помещения, производственные площадки и хозяйственная инфраструктура.",
    selection: ["Назначение и условия использования", "Материал и требуемый формат", "Количество и требования к поставке", "Совместимость с внутренними стандартами предприятия"],
    image: "assets/tools.svg",
    technicalDescription: "",
    photos: [],
    drawings: []
  }
];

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
    ".hero-content > h1", ".hero-copy",
    ".hero-actions", ".hero-stats > div", ".hero-slide-copy > *", ".production-feature-copy > *",
    ".help-layout > *", ".delivery-overview > *",
    ".section-heading > *", ".category-card", ".category-tile", ".product-card",
    ".manifesto-inner > h2", ".manifesto-inner > p",
    ".manifesto-inner > .button", ".benefit", ".contact-strip-inner > *",
    ".page-hero h1", ".page-hero .page-lead",
    ".values-grid article",
    ".delivery-card", ".notice-card", ".faq-layout > *", ".contacts-grid > *",
    ".product-detail > *", ".not-found > *", ".demo-note",
    ".category-detail-hero > *", ".technical-grid > *",
    ".category-media-card", ".category-media-placeholder"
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

function categoryLink(category) {
  return `category.html?category=${encodeURIComponent(category.id)}`;
}

function renderCategoryDirectory() {
  document.querySelectorAll("[data-category-grid]").forEach((grid) => {
    grid.innerHTML = equipmentCategories.map((category, index) => `
      <a class="category-tile" href="${categoryLink(category)}">
        <span class="category-tile-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="category-tile-image"><img src="${category.image}" alt="" loading="lazy"></span>
        <span class="category-tile-copy"><strong>${category.title}</strong><small>${category.teaser}</small><span class="category-tile-link">Описание, фото и чертежи</span></span>
      </a>`).join("");
    prepareScrollAnimations(grid);
  });
}

function renderCategoryGallery(images, categoryTitle, label, fieldName) {
  if (images.length) {
    return images.map((src, index) => `<figure class="category-media-card">
      <div class="category-media-image"><img src="${src}" alt="${categoryTitle} — ${label.toLowerCase()} ${index + 1}" loading="lazy"></div>
      <figcaption>${label} ${String(index + 1).padStart(2, "0")}</figcaption>
    </figure>`).join("");
  }

  const isPhotoGallery = fieldName === "photos";
  const placeholderIcon = isPhotoGallery
    ? `<svg class="photo-placeholder-icon" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="12" width="44" height="40" rx="5"></rect><circle cx="24" cy="25" r="4"></circle><path d="m14 47 13-13 8 8 8-8 7 13z"></path></svg>`
    : `<svg class="drawing-placeholder-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 10h22l8 8v36H18z"></path><path d="M40 10v10h9M25 30h16M25 38h16M25 46h10"></path></svg>`;
  const slots = Array.from({ length: 3 }, (_, index) => `<figure class="category-media-card category-media-placeholder">
    <div class="category-media-image category-media-placeholder-art">${placeholderIcon}</div>
    <figcaption>${label} ${String(index + 1).padStart(2, "0")}</figcaption>
  </figure>`).join("");
  return slots;
}

function renderCategoryDetail() {
  const host = document.querySelector("[data-category-detail]");
  if (!host) return;

  const categoryId = new URLSearchParams(location.search).get("category");
  const category = equipmentCategories.find((item) => item.id === categoryId);
  if (!category) {
    host.innerHTML = `<section class="category-detail-hero"><div class="container category-detail-crumbs"><div class="breadcrumbs"><a href="index.html">Главная</a><span>/</span><a href="index.html#directions">Каталог</a><span>/</span><span>Направление</span></div></div></section><section class="section"><div class="container not-found"><h1>Откройте <em>каталог</em></h1><p>Выберите раздел каталога на главной странице, чтобы найти нужную техническую информацию.</p><a class="button button-orange" href="index.html#directions">К каталогу </a></div></section>`;
    return;
  }

  document.title = `${category.title} — ПриводПрофи`;
  const technicalDescription = (category.technicalDescription || "").trim();
  const photos = renderCategoryGallery(category.photos || [], category.title, "Фото", "photos");
  const drawings = renderCategoryGallery(category.drawings || [], category.title, "Чертёж", "drawings");
  host.innerHTML = `
    <section class="category-detail-hero">
      <div class="container category-detail-crumbs"><div class="breadcrumbs"><a href="index.html">Главная</a><span>/</span><a href="index.html#directions">Каталог</a><span>/</span><span data-category-breadcrumb></span></div></div>
      <div class="container category-detail-hero-inner">
      <div class="category-detail-copy"><h1>${category.title}</h1><p class="category-detail-lead">${category.description}</p><a class="button button-orange" href="contacts.html?topic=${encodeURIComponent(category.id)}#request">Запросить консультацию </a></div>
    </div></section>
    <section class="section technical-section"><div class="container technical-grid">
      <article class="technical-overview"><h2>Техническое<br><em>описание</em></h2><p>${technicalDescription || category.description}</p><h3>Где применяется</h3><p>${category.applications}</p></article>
      <aside class="selection-panel"><h2>Что уточнить</h2><ul>${category.selection.map((item) => `<li>${item}</li>`).join("")}</ul><p class="selection-note">Точные характеристики и совместимость сверяются по модели и документации производителя.</p></aside>
    </div></section>
    <section class="section drawing-section"><div class="container">
      <div class="category-media-group"><div class="section-heading"><div><h2>Фотографии <em>оборудования</em></h2></div></div><div class="category-media-grid">${photos}</div></div>
      <div class="category-media-group"><div class="section-heading"><div><h2>Технические <em>чертежи</em></h2></div></div><div class="category-media-grid">${drawings}</div></div>
    </div></section>`;
  host.querySelector("[data-category-breadcrumb]").textContent = category.title;
  prepareScrollAnimations(host);
}

function initHeroSlider() {
  const slider = document.querySelector("[data-home-slider]");
  if (!slider) return;

  const slides = [...slider.querySelectorAll("[data-slide]")];
  const dots = [...slider.querySelectorAll("[data-slide-dot]")];
  if (slides.length < 2) return;

  let activeIndex = 0;
  let slideAnimation = null;
  const setSlide = (index, explicitDirection) => {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === activeIndex) return;
    const previousIndex = activeIndex;
    activeIndex = nextIndex;
    const direction = explicitDirection ?? (nextIndex > previousIndex ? 1 : -1);
    const previousSlide = slides[previousIndex];
    const nextSlide = slides[nextIndex];

    if (slideAnimation) {
      slideAnimation.forEach((animation) => animation.cancel());
      slideAnimation = null;
    }

    previousSlide.classList.remove("is-active");
    previousSlide.setAttribute("aria-hidden", "true");
    previousSlide.inert = true;
    nextSlide.classList.add("is-active");
    nextSlide.setAttribute("aria-hidden", "false");
    nextSlide.inert = false;

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === nextIndex;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && typeof previousSlide.animate === "function") {
      previousSlide.style.zIndex = "1";
      nextSlide.style.zIndex = "2";
      slideAnimation = [
        previousSlide.animate([
          { opacity: 1, transform: "translateX(0)" },
          { opacity: 0, transform: `translateX(${-direction * 100}%)` }
        ], { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" }),
        nextSlide.animate([
          { opacity: 0, transform: `translateX(${direction * 100}%)` },
          { opacity: 1, transform: "translateX(0)" }
        ], { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" })
      ];
      Promise.all(slideAnimation.map((animation) => animation.finished.catch(() => {}))).then(() => {
        previousSlide.style.zIndex = "";
        nextSlide.style.zIndex = "";
        slideAnimation = null;
      });
    }
  };
  setSlide(activeIndex);
  slider.querySelector("[data-slide-prev]").addEventListener("click", () => setSlide(activeIndex - 1, -1));
  slider.querySelector("[data-slide-next]").addEventListener("click", () => setSlide(activeIndex + 1, 1));
  dots.forEach((dot) => dot.addEventListener("click", () => {
    const targetIndex = Number(dot.dataset.slideDot);
    setSlide(targetIndex, targetIndex > activeIndex ? 1 : -1);
  }));

  let touchStartX = 0;
  let touchStartY = 0;
  let touchDeltaX = 0;
  let touchDeltaY = 0;
  let swipePreview = null;
  const resetSwipeStyles = () => {
    slider.classList.remove("is-dragging");
    slides.forEach((slide) => {
      slide.classList.remove("is-swipe-preview");
      slide.style.transform = "";
    });
  };
  slider.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    touchDeltaX = 0;
    touchDeltaY = 0;
  }, { passive: true });
  slider.addEventListener("touchmove", (event) => {
    if (event.touches.length !== 1) return;
    touchDeltaX = event.touches[0].clientX - touchStartX;
    touchDeltaY = event.touches[0].clientY - touchStartY;
    if (Math.abs(touchDeltaX) <= Math.abs(touchDeltaY)) return;
    event.preventDefault();
    slider.classList.add("is-dragging");
    const width = slider.clientWidth;
    const activeSlide = slides[activeIndex];
    activeSlide.style.transform = `translateX(${touchDeltaX}px)`;

    if (swipePreview) {
      swipePreview.classList.remove("is-swipe-preview");
      swipePreview.style.transform = "";
    }
    const previewIndex = touchDeltaX < 0
      ? (activeIndex + 1) % slides.length
      : (activeIndex - 1 + slides.length) % slides.length;
    swipePreview = slides[previewIndex];
    swipePreview.classList.add("is-swipe-preview");
    const previewOffset = touchDeltaX < 0 ? width + touchDeltaX : -width + touchDeltaX;
    swipePreview.style.transform = `translateX(${previewOffset}px)`;
  }, { passive: false });
  slider.addEventListener("touchend", (event) => {
    if (!event.changedTouches.length) return;
    const threshold = Math.min(90, Math.max(50, slider.clientWidth * 0.18));
    const shouldChange = Math.abs(touchDeltaX) >= threshold
      && Math.abs(touchDeltaX) > Math.abs(touchDeltaY);
    const direction = touchDeltaX < 0 ? 1 : -1;
    resetSwipeStyles();
    swipePreview = null;
    if (shouldChange) setSlide(activeIndex + direction, direction);
  }, { passive: true });
}

function productCard(product) {
  return `<a class="product-card" href="${productUrl(product)}">
    <div class="product-image product-image-${product.image}"><span class="product-badge">${product.badge || "В наличии"}</span><div class="product-illustration illustration-${product.image}" aria-hidden="true"></div></div>
    <div class="product-card-info"><span class="product-category">${categories[product.category]}</span><h3>${product.name}</h3><div class="product-card-bottom"><strong>${money.format(product.price)} ₽</strong><span>Подробнее </span></div></div>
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
    host.innerHTML = `<div class="not-found"><h1>Этого товара<br><em>нет на сайте</em></h1><p>Возможно, ссылка устарела. Посмотрите разделы каталога оборудования.</p><a class="button button-orange" href="index.html#directions">Открыть каталог </a></div>`;
    return;
  }
  document.title = `${product.name} — ПриводПрофи`;
  document.querySelector("[data-breadcrumb-product]").textContent = product.name;
  host.innerHTML = `<div class="product-detail">
    <div class="product-detail-image product-image-${product.image}"><span class="product-badge">${product.badge || "В наличии"}</span><div class="product-illustration illustration-${product.image}" aria-hidden="true"></div><span class="detail-image-caption">ПРОМЫШЛЕННОЕ ОБОРУДОВАНИЕ / ${categories[product.category].toUpperCase()}</span></div>
    <div class="product-detail-copy"><h1>${product.name}</h1><div class="detail-stock"><i class="stock-dot"></i> В наличии</div><div class="detail-price">${money.format(product.price)} <span>₽</span></div><p class="detail-description">Надёжное промышленное оборудование для стабильной работы вашей системы. Точную комплектацию, сроки и условия поставки подтвердит специалист.</p><button class="button button-orange buy-button" data-buy-product="${product.id}">Запросить цену / Купить </button><p class="detail-help">Нужна помощь с подбором? <a href="contacts.html">Свяжитесь с нами</a></p><div class="spec-list"><h2>Характеристики</h2>${product.specs.map(([label, value]) => `<div class="spec-row"><span>${label}</span><strong>${value}</strong></div>`).join("")}</div></div>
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
  const search = new URLSearchParams(location.search);
  const topic = equipmentCategories.find((category) => category.id === search.get("topic"));
  document.querySelectorAll("[data-request-form]").forEach((form) => {
    const message = form.querySelector('[name="message"]');
    if (topic && message && !message.value) {
      const requestType = search.get("docs") === "1" ? "Запрос технической документации" : "Консультация";
      message.value = `${requestType} по направлению: ${topic.title}`;
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const success = form.querySelector("[data-form-success]");
      if (success) success.hidden = false;
      form.reset();
    });
  });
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

function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const updateHeader = () => header.classList.toggle("is-compact", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

renderCatalog();
renderFeatured();
renderProduct();
renderCategoryDirectory();
renderCategoryDetail();
initForms();
initNavigation();
initStickyHeader();
initHeroSlider();
prepareScrollAnimations();
