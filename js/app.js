const categories = {
  gearboxes: "Редукторы",
  "motor-gearboxes": "Мотор-редукторы",
  motors: "Электродвигатели",
  converters: "Частотные преобразователи",
  automation: "Промышленная автоматика"
};

const catalogCategoryByProductCategory = {
  gearboxes: "drives",
  "motor-gearboxes": "drives",
  motors: "motors",
  converters: "converters-soft-starters",
  automation: "kipia"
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
  { id: "gearbox-rv063", name: "Червячный редуктор RV 063", category: "gearboxes", manufacturer: "Редукторика", productType: "Червячный редуктор", reducerType: "Червячный", price: 18400, date: "2026-12-18", image: "gear", stock: true, badge: "Хит", specs: [["Тип", "Червячный"], ["Типоразмер", "063"], ["Передаточное число", "7,5–100"], ["Мощность", "до 1,5 кВт"], ["Материал корпуса", "Алюминий"]] },
  { id: "motor-air100", name: "Электродвигатель АИР 100L2", category: "motors", manufacturer: "МоторФорм", productType: "Асинхронный электродвигатель", reducerType: "Не редуктор", price: 27300, date: "2026-12-16", image: "motor", stock: true, badge: "Новинка", specs: [["Мощность", "5,5 кВт"], ["Обороты", "3000 об/мин"], ["Напряжение", "380 В"], ["Степень защиты", "IP55"], ["Монтаж", "Лапы"]] },
  { id: "converter-vd100", name: "Преобразователь частоты VD100", category: "converters", manufacturer: "ВекторПривод", productType: "Преобразователь частоты", reducerType: "Не редуктор", price: 32800, date: "2026-12-13", image: "drive", stock: true, badge: "", specs: [["Мощность", "4 кВт"], ["Питание", "3 фазы, 380 В"], ["Диапазон частот", "0–400 Гц"], ["Степень защиты", "IP20"], ["Управление", "Векторное"]] },
  { id: "motor-gearbox-mr50", name: "Мотор-редуктор MR 50", category: "motor-gearboxes", manufacturer: "АльтаПривод", productType: "Червячный мотор-редуктор", reducerType: "Червячный", price: 41200, date: "2026-12-10", image: "motor", stock: true, badge: "", specs: [["Тип", "Червячный мотор-редуктор"], ["Мощность", "0,37 кВт"], ["Передаточное число", "10–100"], ["Напряжение", "380 В"], ["Монтаж", "Фланец"]] },
  { id: "contactor-km25", name: "Контактор КМ-25", category: "automation", manufacturer: "ТехноСфера", productType: "Контактор", reducerType: "Не редуктор", price: 3850, date: "2026-12-08", image: "control", stock: true, badge: "В наличии", specs: [["Номинальный ток", "25 А"], ["Катушка", "220 В AC"], ["Количество полюсов", "3"], ["Монтаж", "DIN-рейка / панель"], ["Серия", "КМ"]] },
  { id: "gearbox-cmrv040", name: "Червячный редуктор CMRV 040", category: "gearboxes", manufacturer: "Редукторика", productType: "Червячный редуктор", reducerType: "Червячный", price: 12600, date: "2026-12-04", image: "gear", stock: true, badge: "", specs: [["Тип", "Червячный"], ["Типоразмер", "040"], ["Передаточное число", "7,5–100"], ["Мощность", "до 0,75 кВт"], ["Материал корпуса", "Алюминий"]] },
  { id: "motor-air90", name: "Электродвигатель АИР 90L4", category: "motors", manufacturer: "МоторФорм", productType: "Асинхронный электродвигатель", reducerType: "Не редуктор", price: 19800, date: "2026-11-29", image: "motor", stock: true, badge: "", specs: [["Мощность", "1,5 кВт"], ["Обороты", "1500 об/мин"], ["Напряжение", "380 В"], ["Степень защиты", "IP55"], ["Монтаж", "Лапы"]] },
  { id: "converter-vd200", name: "Преобразователь частоты VD200", category: "converters", manufacturer: "ВекторПривод", productType: "Преобразователь частоты", reducerType: "Не редуктор", price: 46700, date: "2026-11-24", image: "drive", stock: true, badge: "", specs: [["Мощность", "7,5 кВт"], ["Питание", "3 фазы, 380 В"], ["Диапазон частот", "0–400 Гц"], ["Степень защиты", "IP20"], ["Управление", "Векторное"]] },
  { id: "motor-gearbox-mr70", name: "Мотор-редуктор MR 70", category: "motor-gearboxes", manufacturer: "АльтаПривод", productType: "Червячный мотор-редуктор", reducerType: "Червячный", price: 53800, date: "2026-11-20", image: "motor", stock: true, badge: "", specs: [["Тип", "Червячный мотор-редуктор"], ["Мощность", "0,75 кВт"], ["Передаточное число", "10–100"], ["Напряжение", "380 В"], ["Монтаж", "Фланец"]] },
  { id: "relay-rk4", name: "Реле контроля фаз RK-4", category: "automation", manufacturer: "ТехноСфера", productType: "Реле контроля фаз", reducerType: "Не редуктор", price: 4950, date: "2026-11-14", image: "control", stock: true, badge: "", specs: [["Контроль", "Обрыв и чередование фаз"], ["Питание", "3 × 400 В"], ["Монтаж", "DIN-рейка"], ["Контакты", "1 переключающий"], ["Серия", "RK"]] }
];

const demoManufacturers = [
  { id: "alta-drive", name: "АльтаПривод" },
  { id: "vector-drive", name: "ВекторПривод" },
  { id: "motorform", name: "МоторФорм" },
  { id: "reductorica", name: "Редукторика" },
  { id: "technosphere", name: "ТехноСфера" }
];

const demoCategoryProducts = {
  gearboxes: [
    { model: "WG40", name: "Червячный редуктор", type: "Червячный", price: 14500, specs: [["Тип", "Червячный"], ["Передаточное число", "7,5–100"], ["Корпус", "Алюминий"]] },
    { model: "C80", name: "Цилиндрический редуктор", type: "Цилиндрический", price: 29800, specs: [["Тип", "Цилиндрический"], ["Передаточное число", "5–80"], ["Корпус", "Чугун"]] },
    { model: "B100", name: "Конический редуктор", type: "Конический", price: 36200, specs: [["Тип", "Конический"], ["Передаточное число", "5–60"], ["Корпус", "Чугун"]] }
  ],
  "motor-gearboxes": [
    { model: "MW40", name: "Червячный мотор-редуктор", type: "Червячный", price: 27900, specs: [["Тип", "Червячный"], ["Мощность", "0,37 кВт"], ["Монтаж", "Фланец"]] },
    { model: "MC80", name: "Цилиндрический мотор-редуктор", type: "Цилиндрический", price: 41800, specs: [["Тип", "Цилиндрический"], ["Мощность", "0,75 кВт"], ["Монтаж", "Лапы"]] },
    { model: "MB100", name: "Конический мотор-редуктор", type: "Конический", price: 52600, specs: [["Тип", "Конический"], ["Мощность", "1,5 кВт"], ["Монтаж", "Фланец"]] }
  ],
  motors: [
    { model: "M80S2", name: "Электродвигатель", productType: "Асинхронный электродвигатель", type: "Не редуктор", price: 14900, specs: [["Мощность", "1,5 кВт"], ["Обороты", "3000 об/мин"], ["Защита", "IP55"]] },
    { model: "M90L4", name: "Электродвигатель", productType: "Асинхронный электродвигатель", type: "Не редуктор", price: 19700, specs: [["Мощность", "1,5 кВт"], ["Обороты", "1500 об/мин"], ["Защита", "IP55"]] },
    { model: "M100L2", name: "Электродвигатель", productType: "Асинхронный электродвигатель", type: "Не редуктор", price: 28400, specs: [["Мощность", "5,5 кВт"], ["Обороты", "3000 об/мин"], ["Защита", "IP55"]] }
  ],
  converters: [
    { model: "FC2", name: "Преобразователь частоты", type: "Не редуктор", price: 18700, specs: [["Мощность", "2,2 кВт"], ["Питание", "220 В"], ["Управление", "Векторное"]] },
    { model: "FC5", name: "Преобразователь частоты", type: "Не редуктор", price: 31600, specs: [["Мощность", "5,5 кВт"], ["Питание", "380 В"], ["Управление", "Векторное"]] },
    { model: "FC11", name: "Преобразователь частоты", type: "Не редуктор", price: 47900, specs: [["Мощность", "11 кВт"], ["Питание", "380 В"], ["Управление", "Векторное"]] }
  ],
  automation: [
    { model: "KM25", name: "Контактор", type: "Не редуктор", price: 3200, specs: [["Номинальный ток", "25 А"], ["Катушка", "220 В AC"], ["Полюса", "3"]] },
    { model: "RK4", name: "Реле контроля фаз", type: "Не редуктор", price: 4600, specs: [["Контроль", "Обрыв и чередование фаз"], ["Питание", "3 × 400 В"], ["Монтаж", "DIN-рейка"]] },
    { model: "BU3", name: "Блок управления приводом", type: "Не редуктор", price: 12800, specs: [["Входы", "3 цифровых"], ["Питание", "24 В DC"], ["Монтаж", "DIN-рейка"]] }
  ]
};

demoManufacturers.forEach((manufacturer, manufacturerIndex) => {
  Object.entries(demoCategoryProducts).forEach(([category, variants]) => {
    variants.forEach((variant, variantIndex) => {
      const model = `${manufacturer.id}-${variant.model.toLowerCase()}`;
      products.push({
        id: `demo-${model}`,
        name: `${variant.name} ${manufacturer.name} ${variant.model}`,
        category,
        manufacturer: manufacturer.name,
        productType: variant.productType || variant.name,
        reducerType: variant.type,
        price: variant.price + manufacturerIndex * 900 + variantIndex * 650,
        date: "2026-12-01",
        image: category === "gearboxes" ? "gear" : category === "motor-gearboxes" || category === "motors" ? "motor" : category === "converters" ? "drive" : "control",
        stock: true,
        badge: "",
        specs: [["Модель", variant.model], ...variant.specs]
      });
    });
  });
});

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
    ".section-heading > *", ".category-card", ".category-tile",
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
  return "catalog.html";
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

function renderFullCatalog() {
  const grid = document.querySelector("[data-full-catalog-products]");
  if (!grid) return;
  const sidebar = document.querySelector(".catalog-sidebar");

  const search = document.querySelector("[data-catalog-search]");
  const sort = document.querySelector("[data-catalog-sort]");
  const categoryFilters = document.querySelector("[data-catalog-category-filters]");
  const categoryToggle = document.querySelector("[data-catalog-category-toggle]");
  const manufacturerFilters = document.querySelector("[data-catalog-manufacturer-filters]");
  const manufacturerToggle = document.querySelector("[data-catalog-manufacturer-toggle]");
  const typeFilters = document.querySelector("[data-catalog-type-filters]");
  const typeToggle = document.querySelector("[data-catalog-type-toggle]");
  const count = document.querySelector("[data-full-catalog-count]");
  const empty = document.querySelector("[data-full-catalog-empty]");
  const mobileFilterSheet = document.querySelector("[data-mobile-filter-sheet]");
  const mobileFilterTitle = document.querySelector("[data-mobile-filter-title]");
  const mobileFilterOptions = document.querySelector("[data-mobile-filter-options]");
  const mobileFilterDrag = document.querySelector("[data-mobile-filter-drag]");

  const categoryOptions = equipmentCategories.map(({ id, title }) => [id, title]);
  const manufacturers = [...new Set(products.map((item) => item.manufacturer).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "ru"));
  const manufacturerOptions = manufacturers.map((value) => [value, value]);
  const filterOptionLimit = 5;
  const expandedFilters = {
    category: false,
    manufacturer: false,
    type: false
  };
  const renderFilterOptions = (host, toggle, name, options, selectedValues, expanded) => {
    const selected = new Set(selectedValues);
    const selectedOptions = options.filter(([value]) => selected.has(value));
    const unselectedOptions = options.filter(([value]) => !selected.has(value));
    const visibleOptions = expanded
      ? [...selectedOptions, ...unselectedOptions]
      : [...selectedOptions, ...unselectedOptions.slice(0, Math.max(0, filterOptionLimit - selectedOptions.length))];
    host.innerHTML = visibleOptions.map(([value, label]) => `
      <label class="catalog-filter-option">
        <input type="checkbox" name="${name}" value="${value}"${selected.has(value) ? " checked" : ""}>
        <span>${label}</span>
      </label>`).join("");
    toggle.hidden = options.length <= filterOptionLimit;
    toggle.textContent = expanded ? "Скрыть" : "Показать полностью";
    toggle.setAttribute("aria-expanded", String(expanded));
  };
  const getAvailableTypes = (selectedCategories) => [...new Set(products
    .filter((item) => selectedCategories.length === 0 || selectedCategories.includes(catalogCategoryByProductCategory[item.category]))
    .map((item) => item.productType)
    .filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "ru"));
  const selectedValues = (host) => [...host.querySelectorAll("input:checked")].map((input) => input.value);
  const mobileFilterConfig = {
    category: { title: "Категория", host: categoryFilters, toggle: categoryToggle, name: "catalog-category", options: () => categoryOptions },
    manufacturer: { title: "Производитель", host: manufacturerFilters, toggle: manufacturerToggle, name: "catalog-manufacturer", options: () => manufacturerOptions },
    type: { title: "Тип", host: typeFilters, toggle: typeToggle, name: "catalog-type", options: () => getAvailableTypes(selectedValues(categoryFilters)).map((value) => [value, value]) }
  };
  let activeMobileFilter = null;

  const renderMobileFilterSheet = (filter) => {
    activeMobileFilter = filter;
    if (filter === "sort") {
      mobileFilterTitle.textContent = "Показать сначала";
      mobileFilterOptions.innerHTML = [...sort.options].map((option) => `
        <label class="mobile-filter-option">
          <input type="radio" name="mobile-catalog-sort" value="${option.value}"${option.value === sort.value ? " checked" : ""}>
          <span>${option.textContent}</span>
        </label>`).join("");
      return;
    }

    const config = mobileFilterConfig[filter];
    mobileFilterTitle.textContent = config.title;
    const selected = new Set(selectedValues(config.host));
    mobileFilterOptions.innerHTML = config.options().map(([value, label]) => `
      <label class="mobile-filter-option">
        <input type="checkbox" value="${value}"${selected.has(value) ? " checked" : ""}>
        <span>${label}</span>
      </label>`).join("");
  };

  const applyMobileFilter = (closeSheet = true) => {
    if (activeMobileFilter === "sort") {
      const selectedSort = mobileFilterOptions.querySelector("input:checked");
      if (selectedSort) sort.value = selectedSort.value;
      update();
    } else if (activeMobileFilter) {
      const config = mobileFilterConfig[activeMobileFilter];
      const selected = [...mobileFilterOptions.querySelectorAll("input:checked")].map((input) => input.value);
      expandedFilters[activeMobileFilter] = true;
      renderFilterOptions(config.host, config.toggle, config.name, config.options(), selected, true);
      update();
    }
    if (closeSheet && mobileFilterSheet.open) mobileFilterSheet.close();
  };
  let sheetDragStartY = null;
  const resetSheetDrag = () => {
    sheetDragStartY = null;
    mobileFilterSheet.classList.remove("is-dragging");
    mobileFilterSheet.style.removeProperty("--sheet-drag-offset");
    mobileFilterSheet.style.removeProperty("--sheet-backdrop-opacity");
  };
  mobileFilterDrag.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    sheetDragStartY = event.clientY;
    mobileFilterSheet.classList.add("is-dragging");
    mobileFilterSheet.style.setProperty("--sheet-backdrop-opacity", "0.35");
    mobileFilterDrag.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  mobileFilterDrag.addEventListener("pointermove", (event) => {
    if (sheetDragStartY === null) return;
    const offset = Math.max(0, event.clientY - sheetDragStartY);
    const dragProgress = Math.min(1, offset / Math.max(300, mobileFilterSheet.offsetHeight));
    mobileFilterSheet.style.setProperty("--sheet-drag-offset", `${offset}px`);
    mobileFilterSheet.style.setProperty("--sheet-backdrop-opacity", String(0.35 - dragProgress * 0.25));
  });
  mobileFilterDrag.addEventListener("pointerup", (event) => {
    if (sheetDragStartY === null) return;
    const shouldClose = event.clientY - sheetDragStartY >= Math.max(90, mobileFilterSheet.offsetHeight * 0.2);
    sheetDragStartY = null;
    if (shouldClose) mobileFilterSheet.close();
    else resetSheetDrag();
  });
  mobileFilterDrag.addEventListener("pointercancel", resetSheetDrag);
  mobileFilterSheet.addEventListener("close", resetSheetDrag);

  const reset = () => {
    search.value = "";
    sort.value = "popular";
    document.querySelectorAll("[name='catalog-category'], [name='catalog-manufacturer'], [name='catalog-type']")
      .forEach((filter) => { filter.checked = false; });
    update();
  };

  function update() {
    const query = search.value.trim().toLocaleLowerCase("ru");
    const selectedCategories = selectedValues(categoryFilters);
    const selectedManufacturers = selectedValues(manufacturerFilters);
    const selectedTypes = selectedValues(typeFilters);
    const availableTypes = getAvailableTypes(selectedCategories);
    const retainedTypes = selectedTypes.filter((type) => availableTypes.includes(type));
    renderFilterOptions(categoryFilters, categoryToggle, "catalog-category", categoryOptions, selectedCategories, expandedFilters.category);
    renderFilterOptions(manufacturerFilters, manufacturerToggle, "catalog-manufacturer", manufacturerOptions, selectedManufacturers, expandedFilters.manufacturer);
    renderFilterOptions(typeFilters, typeToggle, "catalog-type", availableTypes.map((value) => [value, value]), retainedTypes, expandedFilters.type);
    const shown = products.filter((item) => {
      const matchesSearch = !query || item.name.toLocaleLowerCase("ru").includes(query);
      const matchesManufacturer = selectedManufacturers.length === 0 || selectedManufacturers.includes(item.manufacturer);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(catalogCategoryByProductCategory[item.category]);
      const matchesType = retainedTypes.length === 0 || retainedTypes.includes(item.productType);
      return item.stock && matchesSearch && matchesManufacturer && matchesCategory && matchesType;
    });

    if (sort.value === "name") shown.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    else if (sort.value === "price-asc") shown.sort((a, b) => a.price - b.price);
    else if (sort.value === "price-desc") shown.sort((a, b) => b.price - a.price);
    else if (sort.value === "newest") shown.sort((a, b) => b.date.localeCompare(a.date));
    else shown.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)) || b.date.localeCompare(a.date));

    grid.innerHTML = shown.map(productCard).join("");
    count.textContent = `${shown.length} ${shown.length === 1 ? "товар" : shown.length < 5 ? "товара" : "товаров"}`;
    empty.hidden = shown.length > 0;
    grid.hidden = shown.length === 0;
    document.querySelectorAll("[data-mobile-filter-count]").forEach((badge) => {
      const selectedCount = selectedValues(mobileFilterConfig[badge.dataset.mobileFilterCount].host).length;
      badge.textContent = selectedCount ? String(selectedCount) : "";
      badge.hidden = selectedCount === 0;
    });
    prepareScrollAnimations(grid);
  }

  search.addEventListener("input", update);
  sort.addEventListener("change", update);
  categoryFilters.addEventListener("change", update);
  categoryToggle.addEventListener("click", () => {
    expandedFilters.category = !expandedFilters.category;
    update();
  });
  manufacturerToggle.addEventListener("click", () => {
    expandedFilters.manufacturer = !expandedFilters.manufacturer;
    update();
  });
  typeToggle.addEventListener("click", () => {
    expandedFilters.type = !expandedFilters.type;
    update();
  });
  manufacturerFilters.addEventListener("change", update);
  typeFilters.addEventListener("change", update);
  document.querySelectorAll("[data-full-catalog-reset], [data-full-catalog-reset-empty]")
    .forEach((button) => button.addEventListener("click", reset));
  document.querySelectorAll("[data-mobile-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      renderMobileFilterSheet(button.dataset.mobileFilter);
      mobileFilterSheet.showModal();
    });
  });
  document.querySelector("[data-mobile-filter-close]").addEventListener("click", () => mobileFilterSheet.close());
  document.querySelector("[data-mobile-filter-apply]").addEventListener("click", () => applyMobileFilter());
  document.querySelector("[data-mobile-filter-reset]").addEventListener("click", () => {
    mobileFilterOptions.querySelectorAll("input").forEach((input) => { input.checked = false; });
    if (activeMobileFilter === "sort") {
      const popular = mobileFilterOptions.querySelector('input[value="popular"]');
      if (popular) popular.checked = true;
    } else {
      applyMobileFilter(false);
      renderMobileFilterSheet(activeMobileFilter);
    }
  });
  mobileFilterSheet.addEventListener("click", (event) => {
    if (event.target === mobileFilterSheet) mobileFilterSheet.close();
  });
  update();
  initDirectionalCatalogSidebar(sidebar);
}

function initDirectionalCatalogSidebar(sidebar) {
  if (!sidebar) return;

  let previousScrollY = window.scrollY;
  let direction = "up";
  const updateOffset = () => {
    const bottomOffset = Math.max(20, window.innerHeight - sidebar.getBoundingClientRect().height - 20);
    sidebar.style.top = `${direction === "down" ? bottomOffset : 20}px`;
  };
  const updateDirection = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY !== previousScrollY) {
      direction = currentScrollY > previousScrollY ? "down" : "up";
      previousScrollY = currentScrollY;
    }
    updateOffset();
  };

  updateOffset();
  window.addEventListener("scroll", updateDirection, { passive: true });
  window.addEventListener("resize", updateOffset);
}

function productGalleryMarkup(product) {
  const images = Array.isArray(product.images) && product.images.length
    ? product.images
    : [null, null, null];
  const slides = images.map((image, index) => {
    const imageContent = image
      ? `<img class="product-gallery-image" src="${image}" alt="${product.name} — изображение ${index + 1}"${index ? " loading=\"lazy\"" : ""}>`
      : `<div class="product-gallery-placeholder" aria-hidden="true">
          <svg viewBox="0 0 64 64"><rect x="9" y="12" width="46" height="40" rx="5"></rect><circle cx="24" cy="25" r="4"></circle><path d="m13 47 13-13 8 8 8-8 9 13z"></path></svg>
          <span>Фото ${String(index + 1).padStart(2, "0")}</span>
        </div>`;
    return `<div class="product-gallery-slide" data-gallery-slide="${index}" role="group" aria-roledescription="слайд" aria-label="${index + 1} из ${images.length}" aria-hidden="${index !== 0}"${index ? " hidden" : ""}>${imageContent}</div>`;
  }).join("");
  const controls = images.length > 1 ? `
    <button class="product-gallery-arrow product-gallery-prev" type="button" data-gallery-prev aria-label="Предыдущее изображение">‹</button>
    <button class="product-gallery-arrow product-gallery-next" type="button" data-gallery-next aria-label="Следующее изображение">›</button>
    <div class="product-gallery-thumbnails" role="group" aria-label="Выбрать изображение">
      ${images.map((_, index) => `<button type="button" data-gallery-thumb="${index}" aria-label="Показать изображение ${index + 1}" aria-pressed="${index === 0}">${index + 1}</button>`).join("")}
    </div>` : "";

  return `<div class="product-detail-image product-detail-gallery" data-product-gallery>
    <span class="product-badge">${product.badge || "В наличии"}</span>
    <div class="product-gallery-stage" aria-live="polite">${slides}</div>
    ${controls}
    <span class="detail-image-caption">ПРОМЫШЛЕННОЕ ОБОРУДОВАНИЕ / ${categories[product.category].toUpperCase()}</span>
  </div>`;
}

function productMediaPlaceholders(product) {
  const placeholder = (index) => `<article class="product-media-placeholder">
    <div class="product-media-placeholder-art" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M14 9h25l11 11v35H14z"></path><path d="M39 9v12h11M21 31h21M21 39h21M21 47h14"></path></svg></div>
    <p>${product.name} — чертёж ${String(index).padStart(2, "0")}</p>
    <small>Изображение будет добавлено позже</small>
  </article>`;
  return `<section class="product-media-section" aria-label="Чертежи и схемы товара">
    <div class="product-media-group"><div class="section-heading"><div><h2>Чертежи <em>и схемы</em></h2></div></div><div class="product-media-grid">${[1, 2, 3].map(placeholder).join("")}</div></div>
  </section>`;
}

function initProductGallery(host, imageCount) {
  if (imageCount < 2) return;
  const gallery = host.querySelector("[data-product-gallery]");
  const slides = [...gallery.querySelectorAll("[data-gallery-slide]")];
  const thumbnails = [...gallery.querySelectorAll("[data-gallery-thumb]")];
  let activeIndex = 0;
  let touchStart = null;

  const showImage = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.hidden = !active;
      slide.setAttribute("aria-hidden", String(!active));
      thumbnails[slideIndex].setAttribute("aria-pressed", String(active));
    });
  };

  gallery.querySelector("[data-gallery-prev]").addEventListener("click", () => showImage(activeIndex - 1));
  gallery.querySelector("[data-gallery-next]").addEventListener("click", () => showImage(activeIndex + 1));
  thumbnails.forEach((button) => button.addEventListener("click", () => {
    showImage(Number(button.dataset.galleryThumb));
  }));
  gallery.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  gallery.addEventListener("touchend", (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showImage(activeIndex + (deltaX < 0 ? 1 : -1));
    }
  }, { passive: true });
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
    ${productGalleryMarkup(product)}
    <div class="product-detail-copy"><h1>${product.name}</h1><div class="detail-stock"><i class="stock-dot"></i> В наличии</div><div class="detail-price">${money.format(product.price)} <span>₽</span></div><p class="detail-description">Надёжное промышленное оборудование для стабильной работы вашей системы. Точную комплектацию, сроки и условия поставки подтвердит специалист.</p><button class="button button-orange buy-button" data-buy-product="${product.id}">Купить</button><p class="detail-help">Нужна помощь с подбором? <a href="contacts.html">Свяжитесь с нами</a></p><div class="spec-list"><h2>Характеристики</h2>${product.specs.map(([label, value]) => `<div class="spec-row"><span>${label}</span><strong>${value}</strong></div>`).join("")}</div></div>
  </div>${productMediaPlaceholders(product)}`;
  initProductGallery(host, host.querySelectorAll("[data-gallery-slide]").length);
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

function initBackToTop() {
  const button = document.querySelector("[data-back-to-top]");
  if (!button) return;

  const updateButton = () => { button.hidden = window.scrollY <= 350; };
  button.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
  window.addEventListener("scroll", updateButton, { passive: true });
  updateButton();
}

renderCatalog();
renderFullCatalog();
renderFeatured();
renderProduct();
renderCategoryDirectory();
renderCategoryDetail();
initForms();
initNavigation();
initStickyHeader();
initBackToTop();
initHeroSlider();
prepareScrollAnimations();
