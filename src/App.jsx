import { Gallery } from "./rebrand/Showcase";
import React, { useEffect, useMemo, useRef, useState } from "react";
import RebrandHome, { RebrandHeader, RebrandFooter, LingoSlideCase, LingoSlideBooksCase, RebrandContact } from "./rebrand/Rebrand";
import { booksName, booksPath, featuredProducts } from "./rebrand/featuredProducts";
import { content as rebrandContent } from "./rebrand/content";
import ArchivePage from "./ArchivePage";
import { getArchivePage, archiveNavigation } from "./archiveData";
import { CaseOverview, CaseConclusion, NextProject, NotFound } from "./rebrand/CaseComponents";
import { caseStories } from "./rebrand/caseStories";
import logoMark from "./assets/co-logo-mark.png";
import heroPortrait from "./assets/sergey-hero.webp";
import heroPortraitPrimary from "./assets/sergey-hero-primary.jpeg";
import resumePortrait from "./assets/sergey-resume.jpg";
import igmsCover from "./assets/igms-cover.png";
import igmsImage01 from "./assets/igms-01.png";
import igmsImage02 from "./assets/igms-02.png";
import igmsImage03 from "./assets/igms-03.png";
import igmsImage04 from "./assets/igms-04.png";
import igmsImage05 from "./assets/igms-05.png";
const enterpriseCover = "/rebrand/enterprise-nda-interface.png";
import diagnosticsCover from "./assets/diagnostics-cover.png";
import diagnosticsProduct from "./assets/diagnostics-product.png";
import diagnosticsStage from "./assets/diagnostics-stage.png";
import diagnosticsAward from "./assets/diagnostics-award.png";
import diagnosticsBrochure from "./assets/diagnostics-brochure.png";
const ragCover = "/rebrand/rag-nda-interface.png";
import socialFeedback from "./assets/social-feedback.png";
import engineeringClub01 from "./assets/engineering-club-01.jpg";
import engineeringClub02 from "./assets/engineering-club-02.jpg";
import engineeringClub03 from "./assets/engineering-club-03.jpg";

const telegramUrl = "https://t.me/Sergey_Designer";
const themeStorageKey = "so-creative-theme";

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(themeStorageKey);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getPreferredTheme() {
  return readStoredTheme() ?? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
}

const navIcons = ["pi-user", "pi-briefcase", "pi-sparkles", "pi-sitemap", "pi-send"];
const heroMetricIcons = ["pi-briefcase", "pi-search-plus", "pi-wave-pulse", "pi-trophy"];
const aboutIcons = ["pi-search", "pi-sitemap", "pi-desktop"];
const caseHighlightIcons = ["pi-compass", "pi-lightbulb", "pi-chart-line"];
const serviceIcons = ["pi-desktop", "pi-microchip-ai", "pi-palette", "pi-search", "pi-images", "pi-globe"];
const processIcons = ["pi-search", "pi-sitemap", "pi-pencil", "pi-check-circle"];
const caseIcons = {
  igms: "pi-comments",
  monitoring: "pi-chart-bar",
  diagnostics: "pi-wave-pulse",
  rag: "pi-microchip-ai",
  talk: "pi-microphone",
};
const socialLinks = [
  ["Telegram", "@Sergey_Designer", "https://t.me/Sergey_Designer", "pi-send"],
  ["Telegram-канал", "@soc_blog", "https://t.me/soc_blog", "pi-megaphone"],
  ["LinkedIn", "sergey-ostaev", "https://www.linkedin.com/in/sergey-ostaev/", "pi-linkedin"],
  ["Behance", "OSTAEVARTS", "https://www.behance.net/OSTAEVARTS", "pi-images"],
  ["Pinterest", "sergey_des1gner", "https://pinterest.com/sergey_des1gner/", "pi-pinterest"],
  ["VK", "SO Creative", "https://vk.com/soc_blog", "pi-comments"],
  ["Instagram", "@ostaev_arts", "https://www.instagram.com/ostaev_arts", "pi-instagram"],
  ["WhatsApp", "SO Creative", "https://wa.me/79277146456", "pi-whatsapp"],
];

function PrimeIcon({ name, className = "" }) {
  return <i className={`pi ${name} ${className}`.trim()} aria-hidden="true" />;
}

function AccentText({ text, terms = [] }) {
  if (!terms.length) return text;
  const escaped = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");
  const accentSet = new Set(terms.map((term) => term.toLocaleLowerCase()));

  return text.split(pattern).map((part, index) =>
    accentSet.has(part.toLocaleLowerCase()) ? (
      <mark className="text-accent" key={`${part}-${index}`}>{part}</mark>
    ) : part,
  );
}

function parseCounterValue(value) {
  const raw = String(value);
  const match = raw.match(/-?\d+(?:[.,]\d+)?/);
  if (!match) return null;

  const numericPart = match[0];
  const decimals = numericPart.includes(".") || numericPart.includes(",")
    ? numericPart.split(/[.,]/)[1].length
    : 0;

  return {
    target: Number(numericPart.replace(",", ".")),
    decimals,
    prefix: raw.slice(0, match.index),
    suffix: raw.slice(match.index + numericPart.length),
  };
}

function formatCounterValue(parsed, amount) {
  const number = parsed.decimals > 0 ? amount.toFixed(parsed.decimals) : Math.round(amount).toString();
  return `${parsed.prefix}${number}${parsed.suffix}`;
}

function AnimatedNumber({ value, delay = 0 }) {
  const parsed = useMemo(() => parseCounterValue(value), [value]);
  const valueLength = String(value).length;
  const sizeClass = valueLength > 5 ? "is-long" : valueLength > 3 ? "is-medium" : "";
  const [displayValue, setDisplayValue] = useState(() => (parsed ? formatCounterValue(parsed, 0) : value));
  const ref = useRef(null);

  useEffect(() => {
    setDisplayValue(parsed ? formatCounterValue(parsed, 0) : value);
    if (!parsed) return undefined;

    const node = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!node || reduceMotion || !("IntersectionObserver" in window)) {
      setDisplayValue(value);
      return undefined;
    }

    let frame = 0;
    let timeout = 0;

    const start = () => {
      const startedAt = performance.now();
      const duration = 980;

      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(formatCounterValue(parsed, parsed.target * eased));
        if (progress < 1) {
          frame = window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };

      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        timeout = window.setTimeout(start, delay);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      window.cancelAnimationFrame(frame);
    };
  }, [delay, parsed, value]);

  return (
    <span className={`count-number ${sizeClass}`.trim()} ref={ref}>
      {displayValue}
    </span>
  );
}

function buildTelegramUrl(message) {
  return `${telegramUrl}?text=${encodeURIComponent(message)}`;
}

const copy = {
  ru: {
    nav: ["Профиль", "Кейсы", "Экспертиза", "Процесс", "Контакты"],
    navIds: ["about", "cases", "services", "process", "contact"],
    write: "Связаться",
    resumeButton: "Резюме",
    heroKicker: "Сергей Остаев / AI Product Designer",
    heroLines: ["Проектирую B2B и AI-интерфейсы", "которые сокращают ручную работу"],
    heroText:
      "Помогаю продуктовым и операционным командам превращать сложные регламенты и ручные процессы в понятные цифровые продукты — от исследования и AI-сценариев до прототипа, дизайн-системы и handoff.",
    heroCta: "Обсудить проект",
    heroCases: "Смотреть кейсы",
    metrics: [
      ["9+", "запущенных продуктов автоматизации"],
      ["×2", "ускорение поиска в базе знаний"],
      ["↓1.5x", "снижение нагрузки на поддержку"],
      ["IT Camp", "специальный приз в 2025 году"],
    ],
    aboutLabel: "Профиль",
    aboutTitle:
      "Превращаю сложную логику в понятные рабочие интерфейсы.",
    aboutText: [
      "Беру запутанные B2B, enterprise и AI-сценарии, раскладываю их в понятную архитектуру и довожу до прототипа, который можно показать бизнесу, разработке и пользователям.",
      "Мой сильный фокус — интерфейсы, где важны скорость решения, контроль ошибок, доверие к AI и аккуратный handoff без потери смысла между дизайном и разработкой.",
    ],
    aboutCards: [
      ["01", "Разбираю сложность", "Интервью, CJM, роли, ограничения, сценарии и точки риска до первого экрана."],
      ["02", "Собираю продуктовую логику", "Навигация, состояния, AI-flow, правила доверия, пустые и ошибочные сценарии."],
      ["03", "Делаю быстро проверяемо", "Кликабельные прототипы, демо-сценарии, презентация решения и аргументы для команды."],
    ],
    casesLabel: "Кейсы",
    casesTitle: "Портфолио собрано вокруг результата, а не набора экранов.",
    casesText:
      "Каждый кейс показывает контекст, роль, продуктовую задачу, дизайн-решение и измеримый эффект для бизнеса или команды.",
    casesHighlights: [
      ["Контекст", "что было сложно в продукте"],
      ["Решение", "как устроена логика интерфейса"],
      ["Эффект", "что изменилось для бизнеса"],
    ],
    servicesLabel: "Экспертиза",
    archiveLabel: "Так же, я делаю",
    archiveTitle: "Продуктовый дизайн — ядро. Остальные направления усиливают мои результаты.",
    archiveText:
      "Работаю не только с интерфейсом: собираю сайты, айдентику, соцсети, карточки, контент и презентации в одну понятную систему. Это помогает продукту выглядеть цельно для пользователя, команды и бизнеса.",
    archiveCta: "Открыть направление",
    processLabel: "Процесс",
    processTitle: "От сложной предметной области к решению, понятному бизнесу и разработке.",
    manifesto:
      "Сильный интерфейс в enterprise не спорит с пользователем. Он убирает лишнее, подсвечивает главное и делает сложное действие очевидным.",
    contactLabel: "Контакты",
    contactTitle: "Расскажите, какую систему нужно спроектировать.",
    contactText:
      "Можно без готового ТЗ. Напишите 3–5 строк о продукте, аудитории, ограничениях и текущем состоянии — я предложу, с чего лучше начать: UX, AI-сценарии, прототип, дизайн-система или презентация решения.",
    contactCta: "Написать в Telegram",
    socialLabel: "Каналы и профессиональные профили",
    footer: "AI Product Design / B2B / Enterprise",
    accentTerms: ["AI-интерфейсы", "продуктовую логику", "результата", "решению", "систему", "главное"],
  },
  en: {
    nav: ["Profile", "Cases", "Expertise", "Process", "Contact"],
    navIds: ["about", "cases", "services", "process", "contact"],
    write: "Contact",
    resumeButton: "Resume",
    heroKicker: "Sergey Ostaev / AI Product Designer",
    heroLines: ["I design B2B and AI interfaces", "that reduce manual work"],
    heroText:
      "I help product and operations teams turn complex rules and manual workflows into clear digital products — from research and AI scenarios to prototypes, design systems, and engineering handoff.",
    heroCta: "Discuss project",
    heroCases: "View cases",
    metrics: [
      ["9+", "automation products launched"],
      ["RAG", "source-grounded knowledge search"],
      ["↓1.5x", "lower support workload"],
      ["IT Camp", "special award in 2025"],
    ],
    aboutLabel: "Profile",
    aboutTitle:
      "I turn complex product logic into clear, usable interfaces.",
    aboutText: [
      "I take tangled B2B, enterprise, and AI workflows, structure them into clear product architecture, and turn them into prototypes that business, engineering, and users can evaluate.",
      "My strongest focus is on interfaces where speed, error control, AI trust, and clean handoff matter more than decorative screens.",
    ],
    aboutCards: [
      ["01", "Untangle complexity", "Interviews, CJM, roles, constraints, scenarios, and risks before the first screen."],
      ["02", "Shape product logic", "Navigation, states, AI flows, trust rules, empty states, and error scenarios."],
      ["03", "Make it testable fast", "Clickable prototypes, demo scenarios, solution decks, and arguments for the team."],
    ],
    casesLabel: "Cases",
    casesTitle: "The portfolio is built around outcomes, not a gallery of screens.",
    casesText:
      "Each case shows context, role, product challenge, design decision, and measurable impact for the business or team.",
    casesHighlights: [
      ["Context", "what made the product hard"],
      ["Solution", "how the interface logic works"],
      ["Impact", "what changed for the business"],
    ],
    servicesLabel: "Expertise",
    archiveLabel: "I also design",
    archiveTitle: "Product design is the core. The other disciplines strengthen my results.",
    archiveText:
      "I work beyond the interface: websites, identity, social media, product cards, content, and presentations can become one coherent system. This helps the product feel complete to users, teams, and business stakeholders.",
    archiveCta: "Open direction",
    processLabel: "Process",
    processTitle: "From complex domain logic to a solution business and engineering understand.",
    manifesto:
      "A strong enterprise interface does not fight the user. It removes noise, highlights what matters, and makes the complex action obvious.",
    contactLabel: "Contact",
    contactTitle: "Tell me what system we need to design.",
    contactText:
      "No finished brief is required. Send 3–5 lines about the product, audience, constraints, and current state — I will suggest the strongest starting point: UX, AI workflows, prototype, design system, or solution deck.",
    contactCta: "Message on Telegram",
    socialLabel: "Channels and professional profiles",
    footer: "AI Product Design / B2B / Enterprise",
    accentTerms: ["AI interfaces", "product logic", "outcomes", "solution", "system", "what matters"],
  },
};

const conversionCopy = {
  ru: {
    proofLine: "7+ лет в автоматизации / 9+ продуктов / B2B, Enterprise, AI",
    aiLabel: "Нейросети в работе",
    aiTitle: "AI ускоряет мой путь от исследования до запуска.",
    aiText:
      "Собираю AI-сценарии для продуктов и использую нейросети как рабочий инструмент: от исследования и прототипа до кода, визуалов и автоматизации повторяющихся задач.",
    aiTabsLabel: "Выберите направление AI-работы",
    aiResultLabel: "Что получает проект",
    serviceCta: "Обсудить задачу",
    briefLabel: "С чего начнем",
    briefTitle: "Выберите задачу — я подготовлю сообщение, с которого удобно начать разговор.",
    briefOptions: ["Спроектировать продукт", "Добавить AI-сценарии", "Собрать дизайн-систему", "Нанять в команду"],
    briefDescriptions: [
      "Разберу задачу, аудиторию и ограничения, соберу продуктовую логику и предложу путь от исследования до проверяемого прототипа.",
      "Найду процессы, где AI действительно сокращает ручную работу: помощники, RAG, генерация ответов, маршрутизация и контроль качества.",
      "Соберу компоненты, состояния, правила и документацию, чтобы команда выпускала интерфейсы быстрее и без визуального расхождения.",
      "Подключусь как AI Product Designer: помогу с исследованиями, архитектурой сценариев, прототипами, дизайн-системой и handoff.",
    ],
    briefMessages: [
      "Сергей, хочу обсудить проектирование продукта. Расскажу о задаче и текущем состоянии проекта.",
      "Сергей, хочу обсудить AI-сценарии для продукта: помощник, RAG, автоматизация или доверие к ответам.",
      "Сергей, хочу обсудить дизайн-систему и передачу интерфейса в разработку.",
      "Сергей, хочу обсудить возможную роль в продуктовой команде.",
    ],
    caseFooterEyebrow: "Есть похожая задача?",
    caseFooterTitle: "Обсудим, как улучшить ваш продукт.",
    caseFooterText: "Можно прийти с идеей, сырым процессом, сложной B2B-логикой или уже работающим продуктом.",
    caseFooterCta: "Обсудить проект в Telegram",
    caseBack: "Вернуться к кейсам",
    modalClose: "Закрыть",
    dockLabels: ["Профиль", "Кейсы", "AI", "Связаться"],
  },
  en: {
    proofLine: "7+ years in automation / 9+ products / B2B, Enterprise, AI",
    aiLabel: "AI in my workflow",
    aiTitle: "AI speeds up my path from research to launch.",
    aiText:
      "I design AI product scenarios and use neural tools throughout the workflow: research, prototyping, code, visuals, and automation of repetitive work.",
    aiTabsLabel: "Choose an AI capability",
    aiResultLabel: "What the project gets",
    serviceCta: "Discuss this task",
    briefLabel: "Start here",
    briefTitle: "Choose a task and I will prepare a useful first Telegram message.",
    briefOptions: ["Design a product", "Add AI workflows", "Build a design system", "Hire for the team"],
    briefDescriptions: [
      "I will clarify the problem, audience, and constraints, shape the product logic, and propose a path from research to a testable prototype.",
      "I will identify where AI can remove manual work through assistants, RAG, answer generation, routing, and quality controls.",
      "I will define components, states, rules, and documentation so the team can ship interfaces faster and more consistently.",
      "I can join as an AI Product Designer across research, scenario architecture, prototypes, design systems, and engineering handoff.",
    ],
    briefMessages: [
      "Sergey, I would like to discuss product design. I can share the task and current product state.",
      "Sergey, I would like to discuss AI workflows: an assistant, RAG, automation, or trust in AI answers.",
      "Sergey, I would like to discuss a design system and engineering handoff.",
      "Sergey, I would like to discuss a possible role on the product team.",
    ],
    caseFooterEyebrow: "Working on something similar?",
    caseFooterTitle: "Let us improve your product.",
    caseFooterText: "Bring an idea, a rough workflow, complex B2B logic, or an existing product that needs improvement.",
    caseFooterCta: "Discuss the project on Telegram",
    caseBack: "Back to cases",
    modalClose: "Close",
    dockLabels: ["Profile", "Cases", "AI", "Contact"],
  },
};

const aiToolkit = {
  ru: [
    {
      icon: "pi-compass",
      title: "Исследование и стратегия",
      text: "Ускоряю разбор рынка, интервью, сценариев и гипотез, сохраняя проверку фактов и продуктовую логику за человеком.",
      tools: ["ChatGPT", "Claude", "Perplexity", "Deep Research"],
      result: "Быстрее перейти от размытой идеи к карте рисков, ролей и проверяемых гипотез.",
    },
    {
      icon: "pi-microchip-ai",
      title: "AI UX и RAG",
      text: "Проектирую промпт-сценарии, уточнение контекста, работу с источниками, состояния доверия, ошибки и передачу диалога человеку.",
      tools: ["RAG", "Prompt design", "Embeddings", "AI agents"],
      result: "AI-функция, которой можно доверять и которую команда понимает, как развивать.",
    },
    {
      icon: "pi-code",
      title: "Прототипы и код",
      text: "Собираю интерактивные прототипы и рабочие фронтенд-концепты, чтобы проверять сценарий до дорогой разработки.",
      tools: ["Figma AI", "Codex", "Cursor", "React"],
      result: "Не статичный макет, а понятный сценарий, который можно показать бизнесу и разработке.",
    },
    {
      icon: "pi-images",
      title: "Контент и визуалы",
      text: "Создаю и арт-дирекчу AI-визуалы, презентации, видео-концепты и материалы для защиты продукта.",
      tools: ["Midjourney", "Krea", "Runway", "Kling"],
      result: "Быстрая и цельная упаковка продукта без потери качества и смысла.",
    },
    {
      icon: "pi-bolt",
      title: "Автоматизация",
      text: "Связываю AI с рабочими процессами: классификация, маршрутизация, генерация черновиков, обработка знаний и контроль человеком.",
      tools: ["n8n", "Make", "API", "Human-in-the-loop"],
      result: "Меньше ручной рутины и прозрачный процесс, который можно измерять и улучшать.",
    },
  ],
  en: [
    {
      icon: "pi-compass",
      title: "Research and strategy",
      text: "I accelerate market analysis, interviews, scenarios, and hypotheses while keeping fact-checking and product judgment human-led.",
      tools: ["ChatGPT", "Claude", "Perplexity", "Deep Research"],
      result: "Move faster from a fuzzy idea to a map of risks, roles, and testable hypotheses.",
    },
    {
      icon: "pi-microchip-ai",
      title: "AI UX and RAG",
      text: "I design prompt workflows, context clarification, sources, trust states, errors, and smooth handoff to a human.",
      tools: ["RAG", "Prompt design", "Embeddings", "AI agents"],
      result: "An AI feature people can trust and the team can confidently evolve.",
    },
    {
      icon: "pi-code",
      title: "Prototypes and code",
      text: "I build interactive prototypes and working frontend concepts to validate workflows before expensive development.",
      tools: ["Figma AI", "Codex", "Cursor", "React"],
      result: "A tangible scenario that business and engineering can evaluate, not a static mockup.",
    },
    {
      icon: "pi-images",
      title: "Content and visuals",
      text: "I create and art-direct AI visuals, presentations, video concepts, and materials for product pitches.",
      tools: ["Midjourney", "Krea", "Runway", "Kling"],
      result: "Fast, coherent product packaging without losing quality or meaning.",
    },
    {
      icon: "pi-bolt",
      title: "Automation",
      text: "I connect AI to real workflows: classification, routing, draft generation, knowledge processing, and human review.",
      tools: ["n8n", "Make", "API", "Human-in-the-loop"],
      result: "Less repetitive work and a transparent process the team can measure and improve.",
    },
  ],
};

const cases = {
  ru: [
    {
      id: "igms",
      index: "CASE 03 / iGMS",
      title: "iGMS: концепция единого рабочего места",
      role: "Февраль - март 2026 / Product Design, AI UX, Figma, FigJam",
      description:
        "Спроектировал единый интерфейс для работы с сообщениями из Airbnb, Booking и Vrbo: 3-колоночный layout, контекст бронирования, AI-помощник и библиотека шаблонов.",
      stats: [
        ["Скорость ответа", "×6 быстрее"],
        ["Переписка", "-60% времени"],
        ["Рейтинг", "4.6 → 4.8"],
      ],
      inside: "omnichannel inbox · AI replies · booking context · templates",
      detail:
        "Разрозненные диалоги были собраны в единую рабочую среду. Оператор видит гостя, бронирование, историю и рекомендованный ответ без переключения между сервисами.",
      cta: "Смотреть полный кейс",
      href: "/case/igms",
      visual: "messages",
      cover: igmsCover,
    },
    {
      id: "monitoring",
      index: "CASE 01 / ENTERPRISE",
      title: "Enterprise-система управления рабочим временем",
      role: "2025 - 2026 / NDA, enterprise ecosystem",
      description:
        "Спроектировал интерфейс, который делает сложный учет времени интуитивным: один экран, цветовые индикаторы, умная валидация и быстрые сценарии оформления отсутствий.",
      stats: [
        ["Оформление", "×3-5 быстрее"],
        ["Ошибки", "-5x"],
        ["Статус", "считывается сразу"],
      ],
      inside: "one-screen flow · validation · color status · absence requests",
      detail:
        "Детали обезличены под NDA, но сохранена суть: интерфейс убирает ручную путаницу и помогает пользователю быстро понять, что требует действия.",
      cta: "Смотреть полный кейс",
      href: "/case/enterprise",
      visual: "monitoring",
      cover: enterpriseCover,
    },
    {
      id: "diagnostics",
      index: "CASE 04 / INDUSTRIAL AI",
      title: "AI-диагностика электродвигателей",
      role: "IT Camp Sirius / Газпром нефть / 2025",
      description:
        "За 72 рабочих часа команда спроектировала рабочую среду для экспертов нефтегазовой отрасли: валидация гипотез, демонстрационный сценарий и презентация решения перед жюри.",
      stats: [
        ["Срок", "72 часа"],
        ["Формат", "hackathon MVP"],
        ["Аудитория", "эксперты и инвесторы"],
      ],
      inside: "diagnostics dashboard · expert review · demo flow · pitch deck",
      detail:
        "Кейс показывает способность быстро входить в сложную предметную область, собирать понятный прототип и объяснять ценность технического решения бизнес-аудитории.",
      cta: "Смотреть полный кейс",
      href: "/case/diagnostics",
      visual: "diagnostics",
      cover: diagnosticsCover,
    },
    {
      id: "rag",
      index: "CASE 02 / RAG PLATFORM",
      title: "RAG-платформа для интеллектуальной поддержки",
      role: "2024 - 2025 / AI product, on-premise, knowledge base",
      description:
        "Платформа объединяет фрагментированные базы знаний через семантический поиск, формирует релевантный контекст и генерирует ответы с учетом роли пользователя.",
      stats: [
        ["Поиск", "×2 быстрее"],
        ["Задачи", "до 30% автозакрытия"],
        ["Данные", "on-premise"],
      ],
      inside: "semantic search · role context · prompt templates · routing",
      detail:
        "Спроектировал интерфейс с окном уточнения, маршрутизацией по отделам и логикой безопасного разворачивания внутри инфраструктуры компании.",
      cta: "Смотреть полный кейс",
      href: "/case/rag",
      visual: "rag",
      cover: ragCover,
    },
    {
      id: "talk",
      index: "CASE 05 / PUBLIC LOG",
      title: "Социальная активность: встречи, доклады и AI-практика",
      role: "Пополняемый раздел / митапы, видео, доклады, отзывы",
      description:
        "Живой журнал публичной экспертизы: выступления, видео, отзывы и материалы о том, как объяснять AI-продукты понятным языком.",
      stats: [
        ["Формат", "журнал"],
        ["Темы", "AI / UX / продукт"],
        ["Фокус", "доверие и экспертность"],
      ],
      inside: "talk structure · AI scenarios · workshop thinking · demo",
      detail:
        "Социальная активность усиливает портфолио: показывает, что сложные AI-решения можно объяснять понятно, защищать перед аудиторией и превращать в продуктовые гипотезы.",
      cta: "Смотреть полный раздел",
      href: "/case/social",
      visual: "talk",
      cover: engineeringClub02,
    },
  ],
  en: [
    {
      id: "igms",
      index: "CASE 03 / iGMS",
      title: "iGMS: a unified workspace concept",
      role: "February - March 2026 / Product Design, AI UX, Figma, FigJam",
      description:
        "Designed a unified interface for Airbnb, Booking, and Vrbo messages: a 3-column layout, booking context, AI assistant, and template library.",
      stats: [
        ["Response speed", "×6 faster"],
        ["Messaging", "-60% time"],
        ["Rating", "4.6 → 4.8"],
      ],
      inside: "omnichannel inbox · AI replies · booking context · templates",
      detail:
        "Scattered conversations became one workspace. The operator sees the guest, reservation, history, and suggested response without jumping between services.",
      cta: "Review similar product",
      href: "/case/igms",
      visual: "messages",
      cover: igmsCover,
    },
    {
      id: "monitoring",
      index: "CASE 01 / ENTERPRISE",
      title: "Enterprise workforce management system",
      role: "2025 - 2026 / NDA, enterprise ecosystem",
      description:
        "Designed an interface that makes complex time tracking intuitive: one screen, color indicators, smart validation, and fast absence-request flows.",
      stats: [
        ["Requests", "×3-5 faster"],
        ["Errors", "-5x"],
        ["Status", "instant read"],
      ],
      inside: "one-screen flow · validation · color status · absence requests",
      detail:
        "Details are anonymized under NDA, but the essence remains: the interface reduces manual confusion and helps users instantly understand what needs action.",
      cta: "View full case",
      href: "/case/enterprise",
      visual: "monitoring",
      cover: enterpriseCover,
    },
    {
      id: "diagnostics",
      index: "CASE 04 / INDUSTRIAL AI",
      title: "AI motor diagnostics",
      role: "IT Camp Sirius / Gazprom Neft / 2025",
      description:
        "In 72 working hours, the team designed a workspace for oil and gas experts: hypothesis validation, demo scenario, and solution presentation for the jury.",
      stats: [
        ["Timeline", "72 hours"],
        ["Format", "hackathon MVP"],
        ["Audience", "experts and investors"],
      ],
      inside: "diagnostics dashboard · expert review · demo flow · pitch deck",
      detail:
        "The case shows fast immersion into a complex domain, a clear prototype, and a business-readable explanation of a technical solution.",
      cta: "View full case",
      href: "/case/diagnostics",
      visual: "diagnostics",
      cover: diagnosticsCover,
    },
    {
      id: "rag",
      index: "CASE 02 / RAG PLATFORM",
      title: "RAG platform for intelligent support",
      role: "2024 - 2025 / AI product, on-premise, knowledge base",
      description:
        "The platform connects fragmented knowledge bases through semantic search, builds relevant context, and generates role-aware answers.",
      stats: [
        ["Search", "×2 faster"],
        ["Tasks", "up to 30% auto-closed"],
        ["Data", "on-premise"],
      ],
      inside: "semantic search · role context · prompt templates · routing",
      detail:
        "Designed the clarification window, department routing, and a secure deployment logic inside company infrastructure.",
      cta: "View full case",
      href: "/case/rag",
      visual: "rag",
      cover: ragCover,
    },
    {
      id: "talk",
      index: "CASE 05 / PUBLIC LOG",
      title: "Social activity: meetups, talks, and AI practice",
      role: "Living section / meetups, videos, talks, feedback",
      description:
        "A living log of public expertise: talks, videos, feedback, and materials about explaining AI products in a clear human language.",
      stats: [
        ["Format", "log"],
        ["Topics", "AI / UX / product"],
        ["Focus", "trust and expertise"],
      ],
      inside: "talk structure · AI scenarios · workshop thinking · demo",
      detail:
        "Public work strengthens the portfolio: it shows the ability to explain complex AI solutions, defend ideas, and turn them into product hypotheses.",
      cta: "View full section",
      href: "/case/social",
      visual: "talk",
      cover: engineeringClub02,
    },
  ],
};

const caseOrder = ["igms", "diagnostics", "rag", "monitoring", "talk"];

const services = {
  ru: [
    ["01", "Проектирование сложных интерфейсов", "B2B-интерфейсы, роли, состояния, навигация и сценарии, в которых цена ошибки особенно высока.", ["UX-аудит", "Архитектура", "Кликабельный прототип"]],
    ["02", "AI UX и AI-first продукты", "Промпт-сценарии, RAG, уточняющие окна, AI-помощники, контроль доверия и ошибок.", ["AI-сценарии", "Prompt UX", "Контроль доверия"]],
    ["03", "Дизайн-системы и handoff", "Компоненты, паттерны, состояния и спецификации, с которыми разработке проще собрать продукт без потери логики.", ["Компоненты", "Токены", "Handoff"]],
    ["04", "Продуктовые исследования", "Интервью, гипотезы, CJM, user flow и прототипы для быстрой проверки ценности до дорогой разработки.", ["Интервью", "CJM", "Проверка гипотез"]],
    ["05", "Бренд-системы и визуальная упаковка", "Айдентика, презентации, оформление соцсетей и маркетплейсов в единой системе бренда.", ["Айдентика", "Презентации", "Контент-система"]],
    ["06", "Сайты и лендинги под ключ", "Структура, UX-логика, адаптивный интерфейс и подготовка сайта к публикации и целевому действию.", ["React", "Лендинги", "Веб-дизайн"]],
  ],
  en: [
    ["01", "Complex Interface Design", "Complex B2B interfaces, scenarios, states, roles, and navigation architecture.", ["UX audit", "Architecture", "Clickable prototype"]],
    ["02", "AI UX and AI-first products", "Prompt scenarios, RAG, clarification windows, AI assistants, trust and error control.", ["AI flow", "Prompt UX", "Trust and safety"]],
    ["03", "Design Systems and handoff", "Components, patterns, states, engineering specs, and design review.", ["Components", "Tokens", "Handoff"]],
    ["04", "Product Discovery", "Hypotheses, CJM, user flows, prototypes, demo scenarios, and fast value validation.", ["Interviews", "CJM", "Hypothesis testing"]],
    ["05", "Brand systems and visual packaging", "Identity, decks, social media, and marketplace design assembled into one coherent brand system.", ["Identity", "Presentations", "Content system"]],
    ["06", "Websites and landing pages", "Structure, UX logic, responsive UI, and a publication-ready experience designed around the target action.", ["React", "Landing pages", "Web design"]],
  ],
};

const archiveItems = {
  ru: [
    ["01", "Обзор архива SO Creative", "Коммерческие и авторские работы: семь направлений в единой системе портфолио.", "/archive/studio", "pi-briefcase"],
    ["02", "Flexi: агрегатор такси", "Продуктовая концепция, исследование, UX-архитектура, интерфейс и бренд-система.", "/archive/flexi", "pi-car"],
    ["03", "Сайты и лендинги", "Lang.expert, SUPSURF, Lunara и Geely: от структуры до финального интерфейса.", "/archive/web", "pi-globe"],
    ["04", "Логотипы и айдентика", "Системы для DOSKI, ЗАгоры, QuantumFlow, PRAGMATICA и других брендов.", "/archive/logos", "pi-palette"],
    ["05", "Карточки товаров", "50+ карточек для Ozon, Wildberries, Яндекс Маркета, Авито и сервисных компаний.", "/archive/cards", "pi-shopping-bag"],
    ["06", "Оформление соцсетей", "Позиционирование, навигация, рубрики и шаблоны для цельного образа сообщества.", "/archive/cases", "pi-hashtag"],
    ["07", "Посты и контент", "Серии для событий, экспертных блогов и коммерческих аккаунтов.", "/archive/posts", "pi-megaphone"],
    ["08", "Полиграфия и презентации", "Буклет IT Camp, афиши, журнальные макеты и материалы для защиты решений.", "/archive/print", "pi-file-edit"],
  ],
  en: [
    ["01", "SO Creative archive overview", "Commercial and self-initiated work across seven disciplines in one portfolio system.", "/archive/studio", "pi-briefcase"],
    ["02", "Flexi taxi aggregator", "Product concept, research, UX architecture, interface, and brand system.", "/archive/flexi", "pi-car"],
    ["03", "Websites and landing pages", "Lang.expert, SUPSURF, Lunara, and Geely: from structure to final interface.", "/archive/web", "pi-globe"],
    ["04", "Logos and identity", "Systems for DOSKI, Zagory, QuantumFlow, PRAGMATICA, and other brands.", "/archive/logos", "pi-palette"],
    ["05", "Marketplace product cards", "50+ cards for Ozon, Wildberries, Yandex Market, Avito, and service businesses.", "/archive/cards", "pi-shopping-bag"],
    ["06", "Social media packaging", "Positioning, navigation, recurring formats, and templates for coherent communities.", "/archive/cases", "pi-hashtag"],
    ["07", "Posts and content", "Content series for events, expert blogs, and commercial accounts.", "/archive/posts", "pi-megaphone"],
    ["08", "Print and presentations", "IT Camp brochure, posters, editorial layouts, and materials for solution pitches.", "/archive/print", "pi-file-edit"],
  ],
};

const processSteps = {
  ru: [
    ["01", "Понять систему", "Разбираю роли, ограничения, данные, риск ошибок и бизнес-метрики."],
    ["02", "Собрать сценарии", "Строю user flow, информационную архитектуру и критические состояния интерфейса."],
    ["03", "Сделать прототип", "Собираю кликабельное решение, AI-паттерны и визуальную систему в Figma."],
    ["04", "Довести до внедрения", "Готовлю handoff, объясняю логику команде и помогаю пройти ревью."],
  ],
  en: [
    ["01", "Understand the system", "Map roles, constraints, data, error risks, and business metrics."],
    ["02", "Build scenarios", "Create user flows, information architecture, and critical interface states."],
    ["03", "Prototype", "Build clickable solution, AI patterns, and visual system in Figma."],
    ["04", "Ship with the team", "Prepare handoff, explain logic, and support review."],
  ],
};

const igmsCase = {
  ru: {
    back: "Вернуться к кейсам",
    taskLabel: "Задача",
    constraintsLabel: "Ограничения",
    strategyLabel: "Product strategy",
    cjmLabel: "CJM / AI impact",
    galleryLabel: "Screens and process",
    eyebrow: "CASE 03 / iGMS / Property Management System",
    title: "iGMS: концепция единого рабочего места",
    subtitle:
      "Единый inbox для Airbnb, Booking и Vrbo: контекст бронирования, AI-рекомендации и быстрые ответы без переключения между платформами.",
    period: "Февраль - март 2026 / Product Design, AI UX, Figma, FigJam",
    heroStats: [
      ["3", "панели в едином рабочем месте"],
      ["AI", "подсказки в контексте диалога"],
      ["Концепт", "сценарии и прототип"],
      ["2 недели", "от задачи до прототипа"],
    ],
    intro:
      "У владельца 20-30 объектов на разных площадках есть постоянный поток сообщений: уточнения до брони, вопросы перед заездом, проблемы во время проживания и пост-коммуникация после выезда. Если ответы медленные или непоследовательные, гость уходит, конфликт эскалируется, рейтинг падает, а команда тонет в ручной переписке.",
    challenge: [
      "Разработать дизайн диалога между гостем и хозяином или агентом поддержки в системе управления объектами недвижимости.",
      "Собрать разрозненные чаты Airbnb, Booking, Vrbo и других площадок в один рабочий контур.",
      "Помочь оператору отвечать быстро, видеть контекст бронирования и снижать риск плохого отзыва.",
    ],
    constraints: [
      "У хозяина 20-30 объявлений на разных платформах и 2-3 помощника, которые тоже общаются с гостями.",
      "Команда уже использует шаблоны сообщений, но им не хватает контекста, гибкости и единого процесса.",
      "Нужно рассмотреть разные исходы диалогов: уточнение, подтверждение, вопросы перед заездом, инциденты и завершение проживания.",
    ],
    solutionTitle: "Единое рабочее место вокруг бронирования",
    solution:
      "Я спроектировал 3-колоночный интерфейс: список диалогов и фильтры, активный чат с подсказками, правая панель с деталями бронирования, AI-аналитикой и историей действий. Такой layout убирает хаос между платформами и делает решение по каждому диалогу быстрее: оператор видит проблему, контекст, риск, сумму, статус и рекомендованный ответ в одном экране.",
    pillars: [
      ["Omnichannel inbox", "Все обращения из Airbnb, Booking, Vrbo и прямых каналов собираются в единый список с приоритетами."],
      ["AI-совет", "AI определяет категорию проблемы, риск плохого отзыва, уровень критичности и предлагает тон ответа."],
      ["Контекст брони", "Справа всегда видны объект, даты, сумма, статус оплаты, код брони и история действий."],
      ["Шаблоны без робота", "Быстрые ответы ускоряют переписку, но сохраняют возможность адаптировать сообщение под ситуацию."],
    ],
    scenarioTitle: "Сценарии, которые закрывает интерфейс",
    scenarios: [
      ["Поступает запрос", "AI готовит черновик первого ответа; оператор проверяет его перед отправкой."],
      ["Уточнение и бронь", "Шаблоны и подсказки помогают ответить с учётом деталей бронирования."],
      ["Подтверждение", "Автосообщения уменьшают ошибки, разные языки и больше доверия."],
      ["Перед заездом", "FAQ до заезда отвечает на повторяющиеся вопросы о проживании."],
      ["Инцидент во время проживания", "AI выделяет риск и передаёт контекст оператору для решения инцидента."],
      ["После проживания", "AI повышает качество пост-коммуникации и шанс хорошего отзыва."],
    ],
    gallery: [
      [igmsImage01, "Задача и ограничения", "Сформулировал продуктовую задачу и реальные ограничения: много объектов, разные платформы, помощники и разные исходы диалогов."],
      [igmsImage02, "Архитектура блоков", "Разложил интерфейс на зоны: навигация, фильтры, активный диалог, подсказки, AI-сводка, рекомендации и история действий."],
      [igmsImage03, "CJM и сценарии", "Описал путь гостя от первого запроса до пост-коммуникации и показал, где AI усиливает бизнес."],
      [igmsImage04, "Wireframe рабочего места", "Собрал первый макет единого рабочего места для оператора с чатами, фильтрами и правой контекстной панелью."],
      [igmsImage05, "AI-сценарий эскалации", "Показал, как AI помогает снизить напряжение в конфликте и подготовить эмпатичный ответ."],
    ],
  },
  en: {
    back: "Back to cases",
    taskLabel: "Challenge",
    constraintsLabel: "Constraints",
    strategyLabel: "Product strategy",
    cjmLabel: "CJM / AI impact",
    galleryLabel: "Screens and process",
    eyebrow: "CASE 03 / iGMS / Property Management System",
    title: "iGMS: a unified workspace concept",
    subtitle:
      "A unified inbox for Airbnb, Booking, and Vrbo: booking context, AI recommendations, and fast replies without switching between platforms.",
    period: "February - March 2026 / Product Design, AI UX, Figma, FigJam",
    heroStats: [
      ["3", "panels in one workspace"],
      ["AI", "context-aware response assistance"],
      ["Concept", "scenarios and prototype"],
      ["2 weeks", "from brief to prototype"],
    ],
    intro:
      "A host managing 20-30 properties across several platforms receives a constant flow of messages: pre-booking questions, check-in details, issues during the stay, and post-stay follow-ups. Slow or inconsistent replies make guests leave, escalate conflicts, damage ratings, and bury the team in manual communication.",
    challenge: [
      "Design the conversation experience between a guest and a host or support agent inside a property management system.",
      "Bring fragmented Airbnb, Booking, Vrbo, and direct-channel conversations into one operational workspace.",
      "Help the operator reply quickly, see booking context, and reduce the risk of a negative review.",
    ],
    constraints: [
      "The host manages 20-30 listings across multiple platforms and works with 2-3 assistants who also communicate with guests.",
      "The team already uses message templates, but they lack context, flexibility, and a unified process.",
      "The design needed to cover multiple conversation outcomes: clarification, booking confirmation, pre-check-in questions, incidents, and post-stay communication.",
    ],
    solutionTitle: "One workspace built around each booking",
    solution:
      "I designed a three-column interface: conversation list and filters, active chat with smart suggestions, and a right-side panel with booking details, AI analytics, and action history. This layout removes platform chaos and speeds up every decision: the operator sees the issue, context, risk, amount, status, and recommended reply in one screen.",
    pillars: [
      ["Omnichannel inbox", "Messages from Airbnb, Booking, Vrbo, and direct channels are collected into one prioritized queue."],
      ["AI assistant", "AI detects the problem category, negative-review risk, urgency level, and suggested tone of voice."],
      ["Booking context", "Property, dates, payment status, booking code, amount, and action history stay visible on the right."],
      ["Human templates", "Quick replies speed up communication while keeping the answer flexible and situation-aware."],
    ],
    scenarioTitle: "Core scenarios covered by the product",
    scenarios: [
      ["Incoming request", "AI prepares a first-response draft for the operator to review."],
      ["Clarification and booking", "Templates and hints help the operator respond with booking context."],
      ["Confirmation", "Automated messages reduce errors, support languages, and build trust."],
      ["Before check-in", "A pre-arrival FAQ answers recurring questions about the stay."],
      ["Incident during stay", "AI highlights risk and hands the context to an operator."],
      ["After stay", "AI improves post-stay communication and the chance of a positive review."],
    ],
    gallery: [
      [igmsImage01, "Challenge and constraints", "Defined the product challenge and real-world constraints: many properties, multiple platforms, assistants, and different conversation outcomes."],
      [igmsImage02, "Information architecture", "Mapped the workspace zones: navigation, filters, active dialogue, hints, AI summary, recommendations, and action history."],
      [igmsImage03, "CJM and scenarios", "Outlined the guest journey from first request to post-stay communication and highlighted where AI creates business value."],
      [igmsImage04, "Operator workspace wireframe", "Created the first unified workspace mockup with chats, filters, and a right-side context panel."],
      [igmsImage05, "AI escalation scenario", "Showed how AI can reduce tension in a conflict and prepare an empathetic response."],
    ],
  },
};

const enterpriseCase = {
  ru: {
    back: "Вернуться к кейсам",
    taskLabel: "Задача",
    constraintsLabel: "Ограничения",
    strategyLabel: "Leadership and delivery",
    cjmLabel: "Operating system",
    galleryLabel: "Как я вел проект",
    eyebrow: "CASE 01 / BIG TECH · TELECOM / NDA",
    coverCaption: "Интерфейс анонимизирован под NDA · Big Tech / Telecom",
    coverOpen: "Открыть анонимизированный экран Enterprise в полном размере",
    title: "Enterprise-система управления рабочим временем",
    subtitle:
      "Enterprise-интерфейс, который превращает сложный учет статусов, смен и отсутствий в понятный рабочий процесс для сотрудников, руководителей и поддержки.",
    period: "2025 - 2026 / Руководитель направления автоматизации / Product Design",
    heroStats: [
      ["Роли", "сотрудник, руководитель, поддержка"],
      ["Сценарии", "смены, статусы и отсутствия"],
      ["5", "специалистов в команде"],
      ["NDA", "экраны и данные анонимизированы"],
    ],
    intro:
      "Проект для Big Tech / Telecom работает внутри enterprise-инфраструктуры. Представленный экран анонимизирован под NDA: названия и данные заменены. В кейсе показываю, как разобрал сложную предметную область, выстроил работу команды и спроектировал интерфейс, который снижает операционную нагрузку.",
    challenge: [
      "Сделать сложный учет рабочего времени понятным без длинных инструкций и ручной поддержки.",
      "Свести разные статусы, смены, отсутствия, роли и исключения в один читаемый интерфейс.",
      "Помочь пользователям быстро понимать: что уже оформлено, что требует действия и где есть ошибка.",
    ],
    constraints: [
      "Enterprise-среда: ограничения безопасности, внутренние роли, согласования и зависимость от существующей инфраструктуры.",
      "Публичные экраны анонимизированы под NDA; реальные названия, данные и архитектурные детали не раскрываются.",
      "Проект требовал синхронизации дизайна, аналитики, разработки, поддержки и бизнес-заказчиков.",
    ],
    solutionTitle: "От исследования до внедрения",
    solution:
      "Я вел направление как дизайн-лид и продуктовый связующий: собирал контекст через интервью, переводил обратную связь в задачи, координировал команду из 5 специалистов, проводил дизайн-ревью и контролировал передачу решений в разработку. На уровне UX фокус был на мгновенном считывании статуса: цветовые индикаторы, понятные состояния, умная валидация и сценарии без лишних переходов.",
    pillars: [
      ["Discovery через интервью", "Разговаривал с пользователями и участниками процесса, чтобы вытащить реальные боли, исключения и повторяющиеся ошибки."],
      ["Задачи вместо хаоса", "Переводил обратную связь в понятные задачи, приоритеты и сценарии для команды."],
      ["Дизайн-ревью и handoff", "Проверял логику состояний, спецификации, edge cases и готовность решений к разработке."],
      ["Управление командой", "Координировал синхронизации, распределение ответственности и движение проекта между ролями."],
    ],
    scenarioTitle: "Что было спроектировано внутри продукта",
    scenarios: [
      ["Календарь смен", "Сотрудник видит месячный контекст, смены, статусы и отклонения без ручной сверки."],
      ["Статусы и валидация", "Цветовые маркеры и правила подсвечивают, где все корректно, а где нужно действие."],
      ["Оформление отсутствий", "Короткий сценарий снижает количество вопросов к поддержке и руководителям."],
      ["Роли и доступы", "Интерфейс учитывает разные права: сотрудник, руководитель, поддержка, администратор."],
      ["AI-помощник", "Концепт AI-подсказок помогает объяснять состояние и предлагать следующий шаг."],
      ["История действий", "Система фиксирует изменения, чтобы разбирать спорные ситуации без ручного расследования."],
    ],
    accents: [
      ["01", "Сначала процесс, потом UI", "Я не начинал с экранов. Сначала разобрал, где ломается рабочий сценарий: какие статусы непонятны, какие ошибки повторяются, где пользователи ждут помощи."],
      ["02", "Интервью → инсайты → задачи", "Обратная связь не оставалась заметками. Я превращал ее в задачи, приоритеты, пользовательские сценарии и критерии готовности для команды."],
      ["03", "Визуальная система статусов", "Главная UX-ставка была на мгновенное считывание: пользователь должен понять состояние без расшифровки, обучения и обращения к инструкции."],
      ["04", "Enterprise без потери скорости", "Даже при NDA, согласованиях и инфраструктурных ограничениях проект двигался итеративно: прототипы, review, уточнения, handoff."],
    ],
  },
  en: {
    back: "Back to cases",
    taskLabel: "Challenge",
    constraintsLabel: "Constraints",
    strategyLabel: "Leadership and delivery",
    cjmLabel: "Operating system",
    galleryLabel: "How I led the project",
    eyebrow: "CASE 01 / BIG TECH · TELECOM / NDA",
    coverCaption: "Interface anonymized under NDA · Big Tech / Telecom",
    coverOpen: "Open the anonymized Enterprise screen at full size",
    title: "Enterprise workforce management system",
    subtitle:
      "An enterprise interface that turns complex statuses, shifts, and absence workflows into a clear operating process for employees, managers, and support teams.",
    period: "2025 - 2026 / Automation Lead / Product Design",
    heroStats: [
      ["Roles", "employee, manager and support"],
      ["Flows", "shifts, statuses and absences"],
      ["5", "specialists coordinated"],
      ["NDA", "screens and data anonymized"],
    ],
    intro:
      "This Big Tech / Telecom product operates inside enterprise infrastructure. The screen shown here is anonymized under NDA: names and data have been replaced. The case explains how I unpacked a complex domain, coordinated delivery, and designed an interface that reduced operational load.",
    challenge: [
      "Make complex working-time tracking understandable without long instructions or constant support.",
      "Bring statuses, shifts, absences, roles, and exceptions into one readable interface.",
      "Help users instantly understand what is complete, what needs action, and where an error exists.",
    ],
    constraints: [
      "Enterprise environment: security constraints, internal roles, approvals, and dependency on existing infrastructure.",
      "Public screens are anonymized under NDA; real names, data, and architectural details are not disclosed.",
      "The project required synchronization between design, analytics, engineering, support, and business stakeholders.",
    ],
    solutionTitle: "From discovery to adoption",
    solution:
      "I led the direction as a design lead and product connector: gathered context through interviews, translated feedback into tasks, coordinated a 5-person team, ran design reviews, and controlled handoff to engineering. On the UX side, the focus was instant status recognition: color indicators, clear states, smart validation, and flows without unnecessary navigation.",
    pillars: [
      ["Interview-led discovery", "Interviewed users and process participants to uncover real pain points, exceptions, and recurring mistakes."],
      ["Tasks over chaos", "Turned feedback into clear tasks, priorities, scenarios, and team-ready requirements."],
      ["Design review and handoff", "Checked state logic, specifications, edge cases, and engineering readiness."],
      ["Team coordination", "Managed syncs, ownership, and project movement across design, analytics, and engineering roles."],
    ],
    scenarioTitle: "What was designed inside the product",
    scenarios: [
      ["Shift calendar", "Employees see monthly context, shifts, statuses, and deviations without manual checking."],
      ["Statuses and validation", "Color markers and rules show what is correct and what needs action."],
      ["Absence requests", "A short flow reduces questions to support and managers."],
      ["Roles and access", "The interface supports different rights: employee, manager, support, administrator."],
      ["AI assistant", "AI hints explain the current state and suggest the next step."],
      ["Action history", "The system stores changes to resolve disputes without manual investigation."],
    ],
    accents: [
      ["01", "Process before UI", "I did not start with screens. I first mapped where the workflow broke: unclear statuses, repeated mistakes, and moments where users needed help."],
      ["02", "Interviews → insights → tasks", "Feedback did not stay as notes. I turned it into tasks, priorities, user scenarios, and acceptance criteria for the team."],
      ["03", "A visual status system", "The main UX bet was instant recognition: users should understand the state without decoding, training, or reading instructions."],
      ["04", "Enterprise without losing speed", "Even with NDA, approvals, and infrastructure constraints, the project moved iteratively: prototypes, reviews, refinements, handoff."],
    ],
  },
};

const diagnosticsCase = {
  ru: {
    back: "Вернуться к кейсам",
    taskLabel: "Задача",
    constraintsLabel: "Ограничения",
    strategyLabel: "Как я упаковал решение",
    cjmLabel: "Процесс",
    galleryLabel: "Доказательства проекта",
    eyebrow: "CASE 04 / INDUSTRIAL AI / IT CAMP",
    title: "AI-диагностика электродвигателей",
    subtitle:
      "MVP для нефтегазовой промышленности: от сложной инженерной задачи до понятного интерфейса, демо-сценария и защиты решения перед экспертами.",
    period: "IT Camp Sirius / Газпром нефть / 2025",
    videoUrl: "https://kinescope.io/a5xU7fcMvYPibAK4dQeA8N",
    videoCta: "Смотреть демо",
    videoTitle: "Видео-демо системы токовой диагностики",
    heroStats: [
      ["72", "часа на исследование, прототип и демо"],
      ["6", "этапов от discovery до валидации"],
      ["AI", "выявление дефектов по токовым данным"],
      ["Prize", "специальный приз на IT Camp"],
    ],
    intro:
      "Кейс показывает не только интерфейс, а способность быстро войти в промышленную предметную область, собрать рабочую логику продукта и объяснить техническую ценность бизнес-аудитории. В центре решения — система, которая помогает специалистам загружать данные токовой диагностики, видеть критичность дефектов и быстрее переходить от CSV-файла к понятному выводу.",
    challenge: [
      "Сделать сложную диагностику электродвигателей понятной для экспертов, которые работают с файлами, метриками и критичностью дефектов.",
      "Собрать интерфейс, где можно подключить API, выбрать период, загрузить данные, обновить результат и увидеть график тяжести во времени.",
      "Подготовить демо, которое можно защитить перед экспертами: не как красивый экран, а как работающее продуктово-техническое решение.",
    ],
    constraints: [
      "Сжатый формат IT Camp: нужно было быстро пройти исследование, архитектуру, прототип, визуальный дизайн и демонстрацию.",
      "Сложная промышленная тема: токовая диагностика, дефекты, уровни критичности и понятная интерпретация графиков.",
      "Аудитория разная: технические эксперты, жюри, бизнес и люди, которым нужно быстро увидеть ценность решения.",
    ],
    solutionTitle: "Диагностический продукт из сырых данных",
    solution:
      "Я сфокусировался на упаковке сложной логики в простой рабочий сценарий: загрузить данные, запустить обработку, увидеть дефект, оценить степень и перейти к графику. Визуально система получила темную industrial-подачу, четкие кнопки действий, таблицу результатов и график, который сразу показывает пики риска. Для защиты я помог собрать историю решения: проблема, процесс, интерфейс, демо и эффект для отрасли.",
    pillars: [
      ["Research", "Разобрали предметную область и язык экспертов, чтобы интерфейс говорил не абстрактно, а через файлы, дефекты, степень и действия."],
      ["Architecture", "Собрали сценарий вокруг главного пути: подключить источник, выбрать период, загрузить CSV, обновить данные и посмотреть график."],
      ["Prototype", "Сделали интерфейс, который можно показывать как продукт: с состояниями, действиями, таблицей и визуализацией риска."],
      ["Pitch", "Упаковали решение для защиты: техническая польза стала понятной через сценарий, метрики и демонстрацию."],
    ],
    scenarioTitle: "Что пользователь видит в продукте",
    scenarios: [
      ["Подключить API", "Сценарий начинается с источника данных, а не с пустого экрана."],
      ["Выбрать период", "Пользователь задает интервал анализа и понимает, за какой отрезок смотрит диагностику."],
      ["Загрузить файл", "CSV превращается в понятную строку результата с временем, дефектом, степенью и действиями."],
      ["Оценить критичность", "Метки High и график помогают быстро увидеть, где нужен приоритет."],
      ["Открыть график", "Диагностика становится визуальной: пики риска видны без ручного просмотра таблиц."],
      ["Скачать результат", "Эксперт может забрать данные дальше в рабочий процесс."],
    ],
    processSteps: [
      ["01", "Исследование", "Понять задачу, язык экспертов, данные и критерии ценности."],
      ["02", "Архитектура решения", "Собрать путь от источника данных до понятного результата."],
      ["03", "Прототипирование", "Быстро проверить сценарий на кликабельном рабочем макете."],
      ["04", "Визуальный дизайн", "Сделать industrial-интерфейс читаемым, уверенным и демо-готовым."],
      ["05", "Передача в разработку", "Подготовить логику состояний, экранов и ключевых действий."],
      ["06", "Валидация и демо", "Показать решение экспертам как работающий продуктовый сценарий."],
    ],
    gallery: [
      [diagnosticsProduct, "Интерфейс продукта", "Рабочая зона для диагностики: подключение API, выбор периода, загрузка файла, таблица результатов и график тяжести дефекта.", "screen"],
      [null, "Процесс решения", "Линейка работы была собрана как понятный путь: исследование, архитектура, прототип, визуальный дизайн, передача в разработку, валидация и демо.", "process"],
      [diagnosticsBrochure, "Материалы для защиты", "Решение было упаковано не только в экран, но и в понятные материалы, которые помогали объяснять ценность продукта экспертам.", "photo"],
      [diagnosticsStage, "Публичная защита", "Команда представила решение перед аудиторией и экспертами IT Camp, показывая не концепцию, а собранную продуктовую историю.", "photo"],
      [diagnosticsAward, "Результат", "Проект получил специальный приз: сильный сигнал, что решение было понятно, убедительно и ценно для контекста индустрии.", "photo"],
    ],
  },
  en: {
    back: "Back to cases",
    taskLabel: "Challenge",
    constraintsLabel: "Constraints",
    strategyLabel: "How I framed the solution",
    cjmLabel: "Process",
    galleryLabel: "Project proof",
    eyebrow: "CASE 04 / INDUSTRIAL AI / IT CAMP",
    title: "AI motor diagnostics",
    subtitle:
      "An MVP for the oil and gas industry: from a complex engineering problem to a clear interface, demo flow, and expert-facing solution story.",
    period: "IT Camp Sirius / Gazprom Neft / 2025",
    videoUrl: "https://kinescope.io/a5xU7fcMvYPibAK4dQeA8N",
    videoCta: "Watch demo",
    videoTitle: "Current diagnostics system demo video",
    heroStats: [
      ["72", "hours for research, prototype, and demo"],
      ["6", "steps from discovery to validation"],
      ["AI", "defect detection from current data"],
      ["Prize", "special award at IT Camp"],
    ],
    intro:
      "This case is not just about an interface. It shows the ability to enter a complex industrial domain fast, build product logic, and explain technical value to a business and expert audience. The system helps specialists upload current diagnostics data, understand defect severity, and move from a CSV file to a readable conclusion faster.",
    challenge: [
      "Make electric-motor diagnostics understandable for experts working with files, metrics, defect types, and severity.",
      "Build an interface where users can connect an API, select a period, upload data, refresh results, and inspect a severity chart over time.",
      "Prepare a demo that could be defended in front of experts as a working product-technical solution, not just a polished screen.",
    ],
    constraints: [
      "Compressed IT Camp format: research, architecture, prototype, visual design, and demo had to happen quickly.",
      "Complex industrial domain: current diagnostics, defects, severity levels, and chart interpretation.",
      "Mixed audience: technical experts, jury, business stakeholders, and people who needed to understand the value quickly.",
    ],
    solutionTitle: "A diagnostic product built from raw data",
    solution:
      "I focused on packaging complex logic into a simple working scenario: upload data, run processing, see the defect, assess severity, and open the chart. Visually, the product received a dark industrial feel, clear action buttons, a results table, and a chart that immediately highlights risk peaks. For the pitch, I helped shape the story: problem, process, interface, demo, and industry impact.",
    pillars: [
      ["Research", "Unpacked the expert language so the interface could speak through files, defects, severity, and actions."],
      ["Architecture", "Built the flow around the main path: connect source, select period, upload CSV, refresh data, and inspect chart."],
      ["Prototype", "Created a product-like interface with states, actions, table output, and risk visualization."],
      ["Pitch", "Framed the solution for presentation so the technical value became clear through scenario, metrics, and demo."],
    ],
    scenarioTitle: "What the user sees in the product",
    scenarios: [
      ["Connect API", "The workflow starts from a data source instead of an empty screen."],
      ["Select period", "The user defines the analysis window and understands what time range is being inspected."],
      ["Upload file", "A CSV becomes a readable result row with time, defect, severity, and actions."],
      ["Assess criticality", "High labels and the chart help identify what needs priority."],
      ["Open chart", "Diagnostics become visual: risk peaks are visible without manually scanning tables."],
      ["Download result", "The expert can move the output into the next workflow."],
    ],
    processSteps: [
      ["01", "Research", "Understand the challenge, expert language, data, and value criteria."],
      ["02", "Solution architecture", "Build the path from data source to readable diagnostic result."],
      ["03", "Prototyping", "Validate the workflow quickly through a clickable working mockup."],
      ["04", "Visual design", "Make the industrial interface readable, confident, and demo-ready."],
      ["05", "Development handoff", "Prepare state logic, screens, and key actions for implementation."],
      ["06", "Validation and demo", "Present the solution to experts as a working product scenario."],
    ],
    gallery: [
      [diagnosticsProduct, "Product interface", "A working diagnostics area: API connection, period selection, file upload, results table, and defect severity chart.", "screen"],
      [null, "Solution process", "The work was framed as a clear path: research, architecture, prototyping, visual design, development handoff, validation, and demo.", "process"],
      [diagnosticsBrochure, "Pitch materials", "The solution was packaged beyond the screen: materials helped explain the product value to experts.", "photo"],
      [diagnosticsStage, "Public defense", "The team presented the solution to the IT Camp audience and experts, showing a complete product story.", "photo"],
      [diagnosticsAward, "Outcome", "The project received a special award, signaling that the solution was clear, convincing, and valuable in the industrial context.", "photo"],
    ],
  },
};

const ragCase = {
  ru: {
    back: "Вернуться к кейсам",
    taskLabel: "Задача",
    constraintsLabel: "Ограничения",
    strategyLabel: "Product architecture",
    cjmLabel: "Сценарии платформы",
    galleryLabel: "Как устроено решение",
    eyebrow: "CASE 02 / BIG TECH · TELECOM / NDA",
    coverCaption: "Интерфейс анонимизирован под NDA · Big Tech / Telecom",
    coverOpen: "Открыть анонимизированный экран RAG в полном размере",
    title: "RAG-платформа для интеллектуальной поддержки",
    subtitle:
      "AI-сервис, который превращает разрозненные базы знаний компании в управляемую систему поиска, уточнения контекста и генерации ответов с учетом роли пользователя.",
    period: "2024 - 2025 / AI Product / On-premise / Knowledge base",
    heroStats: [
      ["RAG", "поиск с привязкой к источникам"],
      ["Контекст", "роль и права пользователя"],
      ["On-premise", "развертывание внутри контура"],
      ["NDA", "экран и данные анонимизированы"],
    ],
    intro:
      "В больших компаниях знания живут фрагментами: регламенты, инструкции, документы, FAQ, переписки и локальные базы отделов. Пользователь тратит время не на решение задачи, а на поиск правильного источника и проверку актуальности. RAG-платформа собирает этот хаос в понятный AI-интерфейс: задаешь вопрос, уточняешь контекст, получаешь ответ с учетом роли, источников и безопасных правил доступа.",
    challenge: [
      "Сделать поиск по корпоративным знаниям быстрее и понятнее без ручного обхода десятков источников.",
      "Спроектировать AI-flow, где система не просто отвечает, а уточняет контекст и показывает надежность ответа.",
      "Сохранить безопасность: on-premise контур, роли, права доступа, маршрутизация по отделам и контроль источников.",
    ],
    constraints: [
      "Публичный экран анонимизирован под NDA; реальные документы, данные, архитектура и названия внутренних систем не раскрываются.",
      "Сложный trust layer: пользователю нужно понимать, откуда взят ответ и можно ли на него опираться.",
      "Разные роли и сценарии: сотрудник, поддержка, эксперт отдела, администратор знаний и владелец процесса.",
    ],
    solutionTitle: "AI-слой для знаний, ролей и задач",
    solution:
      "Ключевая идея была в том, чтобы убрать ощущение магии и сделать AI управляемым инструментом. Я собрал интерфейс вокруг понятного цикла: вопрос → уточнение контекста → подбор источников → генерация ответа → проверка → действие. В продуктовой логике появились role-aware ответы, шаблоны промптов, маршрутизация по отделам, состояния доверия и безопасная работа внутри инфраструктуры компании.",
    pillars: [
      ["Semantic search", "Поиск работает по смыслу, а не только по ключевым словам: пользователь быстрее находит релевантный фрагмент знания."],
      ["Role context", "Ответ учитывает роль, отдел и доступы, чтобы не выдавать лишнее и не смешивать разные уровни информации."],
      ["Prompt templates", "Типовые запросы превращены в управляемые сценарии: меньше случайности, больше предсказуемости."],
      ["Secure routing", "Сложные вопросы можно направлять в нужный отдел или экспертную группу, не теряя контекст."],
    ],
    scenarioTitle: "Сценарии, которые делают AI полезным в работе",
    scenarios: [
      ["Задать вопрос", "Пользователь формулирует запрос естественным языком, без знания структуры базы."],
      ["Уточнить контекст", "Система просит выбрать область, роль или папку, чтобы сузить поиск и повысить точность."],
      ["Собрать источники", "RAG подтягивает релевантные фрагменты и показывает, на чем основан ответ."],
      ["Получить ответ", "AI формирует ответ с учетом роли пользователя и ограничений доступа."],
      ["Проверить доверие", "Интерфейс показывает сигналы надежности: источники, свежесть, совпадения, предупреждения."],
      ["Передать дальше", "Если вопрос сложный, система сохраняет контекст и маршрутизирует задачу экспертам."],
    ],
    flow: [
      ["01", "Question", "Запрос пользователя становится входной точкой сценария."],
      ["02", "Context", "Система уточняет роль, область знаний и ограничения."],
      ["03", "Retrieval", "Семантический поиск собирает релевантные фрагменты."],
      ["04", "Answer", "AI генерирует ответ с привязкой к источникам."],
      ["05", "Trust", "Пользователь видит, почему ответу можно доверять."],
      ["06", "Action", "Ответ превращается в действие, задачу или маршрутизацию."],
    ],
    accents: [
      ["01", "Не просто чат", "Главная ценность была не в поле ввода, а в управляемом контуре: источники, роли, доверие, маршрутизация и сценарии."],
      ["02", "Доверие как часть UX", "Для enterprise AI важно показать не только ответ, но и основание: откуда информация, насколько она актуальна и кому доступна."],
      ["03", "AI без риска для данных", "Логика проектировалась под безопасное развертывание: on-premise, права доступа и аккуратная работа с внутренними знаниями."],
      ["04", "Быстрее поддержка", "Типовые вопросы могут закрываться автоматически, а сложные уходят экспертам уже с контекстом и источниками."],
    ],
  },
  en: {
    back: "Back to cases",
    taskLabel: "Challenge",
    constraintsLabel: "Constraints",
    strategyLabel: "Product architecture",
    cjmLabel: "Platform scenarios",
    galleryLabel: "How the solution works",
    eyebrow: "CASE 02 / BIG TECH · TELECOM / NDA",
    coverCaption: "Interface anonymized under NDA · Big Tech / Telecom",
    coverOpen: "Open the anonymized RAG screen at full size",
    title: "RAG platform for intelligent support",
    subtitle:
      "An AI service that turns fragmented company knowledge bases into a managed system for semantic search, context clarification, and role-aware answers.",
    period: "2024 - 2025 / AI Product / On-premise / Knowledge base",
    heroStats: [
      ["RAG", "source-grounded knowledge search"],
      ["Context", "user role and access permissions"],
      ["On-premise", "deployment inside company perimeter"],
      ["NDA", "screen and data anonymized"],
    ],
    intro:
      "In large companies, knowledge is scattered across regulations, instructions, documents, FAQs, conversations, and local department bases. Users spend time not on solving the task, but on finding the right source and checking relevance. The RAG platform turns this chaos into a clear AI interface: ask a question, clarify context, receive a role-aware answer with sources and safe access rules.",
    challenge: [
      "Make corporate knowledge search faster and clearer without forcing users to browse many sources manually.",
      "Design an AI flow where the system clarifies context and shows answer reliability instead of simply replying.",
      "Keep the solution secure: on-premise deployment, roles, access rights, department routing, and source control.",
    ],
    constraints: [
      "The public screen is anonymized under NDA; real documents, data, architecture, and internal system names are not disclosed.",
      "Complex trust layer: users need to understand where the answer came from and whether it can be relied on.",
      "Different roles and scenarios: employee, support, department expert, knowledge admin, and process owner.",
    ],
    solutionTitle: "An AI layer for knowledge, roles, and tasks",
    solution:
      "The key idea was to remove the feeling of magic and make AI a controlled tool. I shaped the interface around a clear loop: question, context clarification, source retrieval, answer generation, verification, and action. The product logic included role-aware answers, prompt templates, department routing, trust states, and safe work inside company infrastructure.",
    pillars: [
      ["Semantic search", "Search works by meaning, not only keywords, helping users find relevant knowledge faster."],
      ["Role context", "The answer reflects role, department, and access rights so information levels do not get mixed."],
      ["Prompt templates", "Common requests become managed scenarios: less randomness, more predictable output."],
      ["Secure routing", "Complex questions can be routed to the right expert group while keeping context intact."],
    ],
    scenarioTitle: "Scenarios that make AI useful in real work",
    scenarios: [
      ["Ask a question", "The user starts with natural language instead of knowing the knowledge-base structure."],
      ["Clarify context", "The system asks for domain, role, or folder to narrow search and improve accuracy."],
      ["Retrieve sources", "RAG pulls relevant fragments and shows what the answer is based on."],
      ["Generate answer", "AI creates a response considering user role and access constraints."],
      ["Check trust", "The interface shows reliability signals: sources, freshness, matches, and warnings."],
      ["Route forward", "If the question is complex, the system keeps context and routes the task to experts."],
    ],
    flow: [
      ["01", "Question", "The user request becomes the scenario entry point."],
      ["02", "Context", "The system clarifies role, knowledge area, and constraints."],
      ["03", "Retrieval", "Semantic search collects relevant fragments."],
      ["04", "Answer", "AI generates a source-grounded response."],
      ["05", "Trust", "The user sees why the answer can be trusted."],
      ["06", "Action", "The answer becomes an action, task, or route."],
    ],
    accents: [
      ["01", "Not just chat", "The value was not the input field, but the managed layer: sources, roles, trust, routing, and scenarios."],
      ["02", "Trust as UX", "Enterprise AI must show not only the answer, but the basis: where information came from, how fresh it is, and who can access it."],
      ["03", "AI without data risk", "The logic was designed for safe deployment: on-premise, access rights, and careful handling of internal knowledge."],
      ["04", "Faster support", "Common questions can be resolved automatically, while complex ones reach experts with context and sources attached."],
    ],
  },
};

const socialCase = {
  ru: {
    back: "Вернуться к кейсам",
    taskLabel: "Зачем это в портфолио",
    constraintsLabel: "Что это доказывает",
    strategyLabel: "Public expertise",
    cjmLabel: "Форматы активности",
    galleryLabel: "Видео и выступления",
    eyebrow: "CASE 05 / PUBLIC LOG / SOCIAL ACTIVITY",
    title: "Публичный журнал: встречи, доклады и AI-практика",
    subtitle:
      "Пополняемый раздел с мероприятиями, видео, отзывами и материалами о том, как я объясняю AI-продукты, дизайн и продуктовые решения живой аудитории.",
    period: "Living archive / Talks / Meetups / AI / Product thinking",
    heroStats: [
      ["2", "видео-материала в разделе"],
      ["AI", "главная тема публичной экспертизы"],
      ["Product", "фокус на пользе, а не хайпе"],
      ["Trust", "доказательство коммуникации и лидерства"],
    ],
    intro:
      "Это не страница одного события, а живой архив социальной активности. Здесь будут собираться мои встречи, доклады, видео, отзывы и публичные материалы. Для клиента это важный слой доверия: видно, что я умею не только проектировать интерфейсы, но и объяснять сложные AI-идеи людям, командам и бизнесу.",
    challenge: [
      "Показать, что AI-продукты можно объяснять понятно без перегруза терминами и красивых, но пустых обещаний.",
      "Усилить доверие к портфолио через публичные выступления, видео и живую коммуникацию.",
      "Связать социальную активность с продуктовой ценностью: гипотезы, сценарии, внедрение, командное согласование.",
    ],
    constraints: [
      "Публичный формат требует говорить просто, но не упрощать смысл до банальности.",
      "Нужно удержать баланс между экспертностью, личным брендом и коммерческой ценностью для клиента.",
      "AI-тема быстро меняется, поэтому важно показывать мышление и подход, а не только набор инструментов.",
    ],
    solutionTitle: "Публичность как часть продуктовой упаковки",
    solution:
      "Социальная активность здесь работает как proof of expertise. Видео и выступления показывают, что я могу не только спроектировать интерфейс, но и объяснить логику решения, собрать внимание аудитории, аргументировать ценность AI и перевести сложную технологию в язык задач, сценариев и результата.",
    pillars: [
      ["Объяснять сложное", "AI, RAG, автоматизация и продуктовая логика становятся понятными через примеры, сценарии и визуальные опоры."],
      ["Защищать решения", "Публичный формат тренирует аргументацию: почему решение нужно, как оно работает и что меняет для пользователей."],
      ["Вести аудиторию", "Умение говорить с людьми напрямую усиливает доверие клиента к процессу и результату."],
      ["Строить личный бренд", "Экспертность видна не только в кейсах, но и в том, как дизайнер мыслит, объясняет и делится опытом."],
    ],
    scenarios: [
      ["Доклад", "Структурированное объяснение темы, проблемы, примеров и выводов."],
      ["Видео", "Формат, который можно быстро посмотреть и понять подачу, тон и уровень экспертизы."],
      ["Демо-логика", "Сложная идея раскрывается через сценарий: что было, что изменилось, как это использовать."],
      ["Командная сессия", "Публичное мышление легко переносится в воркшопы, discovery и защиту решений."],
      ["Личный бренд", "Активность помогает клиенту увидеть человека за интерфейсами."],
      ["Доверие", "Если эксперт умеет объяснять публично, с ним легче начинать проект."],
    ],
    videos: [
      {
        title: "YouTube: как AI меняет поведение пользователя",
        text: "Горизонтальный формат для просмотра доклада и оценки подачи материала.",
        src: "https://www.youtube.com/embed/-VtU71KIZek?si=50HaijeXs_r6K8sR",
        type: "wide",
      },
      {
        title: "Фрагмент встречи",
        text: "Вертикальный формат для быстрых заметок, коротких выступлений и живых моментов с мероприятий.",
        src: "https://kinescope.io/embed/urmhUGX7M86dK1VWZ7Usp6",
        type: "vertical",
      },
    ],
    eventsLabel: "Новые встречи",
    events: [
      {
        title: "Первая встреча Engineering Club",
        meta: "Engineering Club / IT-сообщество / офлайн и онлайн",
        text: [
          "Провели первую официальную встречу Engineering Club. Это только начало: мы хотим собрать сильное IT-сообщество, где можно делиться опытом, находить единомышленников и запускать новые проекты.",
          "Если у вас есть экспертиза в IT и вы готовы выступить с докладом или провести разбор интересной темы — можно написать в комментариях или в личные сообщения. Если вы ищете сотрудников, сооснователей или команду для стартапа — тоже подключайтесь, будем знакомить людей друг с другом.",
          "Если вы не из Самары, это не проблема: формат можно расширять до онлайн-встреч.",
        ],
        links: [
          ["Engineering Club", "https://t.me/eClub07"],
          ["Написать в ЛС", telegramUrl],
        ],
        video: "https://kinescope.io/embed/29VgmG3cNwFxaJTf2C9MKu",
        images: [engineeringClub01, engineeringClub02, engineeringClub03],
      },
    ],
    feedbackLabel: "Реакция аудитории",
    feedbackTitle: "Живой отзыв после встречи",
    feedbackText:
      "Такой короткий фидбек важен для портфолио: он показывает, что встреча не просто состоялась, а оставила у аудитории хорошее впечатление и ожидание следующих материалов.",
    accents: [
      ["01", "Не только дизайн", "Клиент покупает не макет, а способность провести идею от хаоса до понятного решения."],
      ["02", "Коммуникация как навык", "AI-продукты требуют объяснения, согласования и доверия. Публичная активность показывает этот навык напрямую."],
      ["03", "Экспертность в движении", "Видео добавляют живой слой к портфолио: видно мышление, голос, аргументы и способ объяснять."],
      ["04", "Фриланс-доверие", "Когда человек говорит ясно и уверенно, клиенту проще написать и начать проект."],
    ],
  },
  en: {
    back: "Back to cases",
    taskLabel: "Why this belongs in the portfolio",
    constraintsLabel: "What it proves",
    strategyLabel: "Public expertise",
    cjmLabel: "Activity formats",
    galleryLabel: "Videos and talks",
    eyebrow: "CASE 05 / PUBLIC LOG / SOCIAL ACTIVITY",
    title: "Public log: meetups, talks, and AI practice",
    subtitle:
      "A living section with events, videos, feedback, and materials showing how I explain AI products, design, and product decisions to a live audience.",
    period: "Living archive / Talks / Meetups / AI / Product thinking",
    heroStats: [
      ["2", "video materials in the section"],
      ["AI", "main topic of public expertise"],
      ["Product", "focus on value, not hype"],
      ["Trust", "proof of communication and leadership"],
    ],
    intro:
      "This is not a page for one event, but a living archive of social activity. It will collect meetups, talks, videos, feedback, and public materials. For clients, this is an important trust layer: it shows that I can not only design interfaces, but also explain complex AI ideas to people, teams, and business.",
    challenge: [
      "Show that AI products can be explained clearly without drowning people in terms or empty promises.",
      "Strengthen portfolio trust through public talks, video, and live communication.",
      "Connect social activity with product value: hypotheses, scenarios, adoption, and team alignment.",
    ],
    constraints: [
      "Public formats require simplicity without flattening the meaning.",
      "The balance matters: expertise, personal brand, and commercial value for the client.",
      "AI changes fast, so the key proof is thinking and approach, not just tools.",
    ],
    solutionTitle: "Public work as part of product packaging",
    solution:
      "Social activity works here as proof of expertise. Videos and talks show that I can not only design an interface, but also explain solution logic, hold audience attention, argue AI value, and translate complex technology into tasks, scenarios, and outcomes.",
    pillars: [
      ["Explain complexity", "AI, RAG, automation, and product logic become clear through examples, scenarios, and visual anchors."],
      ["Defend decisions", "Public speaking trains argumentation: why a solution matters, how it works, and what it changes."],
      ["Lead attention", "Speaking directly with people strengthens client trust in the process and result."],
      ["Build personal brand", "Expertise appears not only in cases, but also in how a designer thinks, explains, and shares experience."],
    ],
    scenarios: [
      ["Talk", "Structured explanation of a topic, problem, examples, and conclusions."],
      ["Video", "A fast way to understand tone, delivery, and expertise level."],
      ["Demo logic", "A complex idea becomes clear through a scenario: before, after, and how to use it."],
      ["Team session", "Public thinking transfers naturally into workshops, discovery, and solution defense."],
      ["Personal brand", "Activity helps clients see the person behind the interfaces."],
      ["Trust", "If an expert explains clearly in public, it is easier to start a project with them."],
    ],
    videos: [
      {
        title: "YouTube: how AI changes user behavior",
        text: "Horizontal format for watching the talk and evaluating the delivery.",
        src: "https://www.youtube.com/embed/-VtU71KIZek?si=50HaijeXs_r6K8sR",
        type: "wide",
      },
      {
        title: "Meetup fragment",
        text: "Vertical format for quick notes, short talks, and live moments from events.",
        src: "https://kinescope.io/embed/urmhUGX7M86dK1VWZ7Usp6",
        type: "vertical",
      },
    ],
    eventsLabel: "New meetups",
    events: [
      {
        title: "First Engineering Club meetup",
        meta: "Engineering Club / IT community / offline and online",
        text: [
          "We held the first official Engineering Club meetup. This is only the beginning: the goal is to build a strong IT community where people can share experience, find like-minded collaborators, and launch new projects.",
          "If you have IT expertise and want to give a talk or lead a session on an interesting topic, you can reach out. If you are looking for employees, co-founders, or a team for a startup, this is also the place to connect.",
          "And if you are not in Samara, that is fine too: the format can expand into online meetups.",
        ],
        links: [
          ["Engineering Club", "https://t.me/eClub07"],
          ["Message me", telegramUrl],
        ],
        video: "https://kinescope.io/embed/29VgmG3cNwFxaJTf2C9MKu",
        images: [engineeringClub01, engineeringClub02, engineeringClub03],
      },
    ],
    feedbackLabel: "Audience reaction",
    feedbackTitle: "Live feedback after the meeting",
    feedbackText:
      "This kind of short feedback matters in the portfolio: it shows that the meeting did not just happen, but left the audience with a positive impression and interest in future materials.",
    accents: [
      ["01", "Not only design", "The client buys not a mockup, but the ability to move an idea from chaos to a clear solution."],
      ["02", "Communication as a skill", "AI products require explanation, alignment, and trust. Public activity shows this skill directly."],
      ["03", "Expertise in motion", "Video adds a living layer to the portfolio: thinking, voice, arguments, and explanation style."],
      ["04", "Freelance trust", "When a person speaks clearly and confidently, it is easier for a client to reach out."],
    ],
  },
};

const resumeContent = {
  ru: {
    back: "Вернуться к портфолио",
    eyebrow: "Резюме / AI Product Designer",
    title: "Сергей Остаев",
    subtitle: "Руководитель направления автоматизации / AI Product Designer",
    summary:
      "7+ лет в продуктовой логике, B2B-интерфейсах и автоматизации. Проектирую AI-driven и enterprise-продукты полного цикла: от исследования сценариев и CJM до high-fidelity прототипов, handoff и внедрения в реальные процессы.",
    location: "Готов работать из любой точки мира / удаленно / гибрид / релокация",
    photoAlt: "Сергей Остаев на IT Camp 2025",
    downloadLabel: "Скачать резюме в PDF",
    downloadHint: "RU / 2 страницы / готово для HR",
    pdfHref: "/resume/Sergey_Ostaev_CV_RU.pdf",
    contacts: [
      ["Telegram", "@Sergey_Designer", "https://t.me/Sergey_Designer"],
      ["Email", "sergiys1997@gmail.com", "mailto:sergiys1997@gmail.com"],
      ["Портфолио", "Текущий сайт", "/"],
    ],
    metrics: [
      ["7+ лет", "опыта в продуктовой логике и автоматизации"],
      ["9", "запущенных продуктов и сервисов автоматизации"],
      ["1.5x", "снижение нагрузки на поддержку и аналитиков"],
      ["2x", "ускорение поиска в корпоративной базе знаний"],
    ],
    sections: {
      experience: "Опыт",
      achievements: "Ключевые достижения",
      skills: "Навыки",
      education: "Образование и развитие",
    },
    experience: [
      {
        period: "Май 2023 - сейчас",
        company: "Ростелеком Информационные Технологии",
        role: "Руководитель направления автоматизации / AI Product Designer",
        points: [
          "Проектирую архитектуру и интерфейсы AI-продуктов и систем автоматизации: CJM, User Flow, прототипы в Figma.",
          "Создаю сложные B2B-интерфейсы: аналитические дашборды, админ-панели, управление пользователями и статистикой.",
          "Руковожу командой из более чем семи человек. Распределяю задачи, провожу онбординг и дизайн-ревью, отвечаю за развитие сотрудников.",
          "Работаю с backend, frontend, аналитиками и ML-инженерами, чтобы продуктовая логика не терялась на реализации.",
        ],
      },
      {
        period: "Январь 2022 - июнь 2023",
        company: "X5 Tech",
        role: "Менеджер по запуску проекта",
        points: [
          "Работал с внутренними IT-системами, бизнес-пользователями и запросами смежных подразделений.",
          "Выявлял проблемы в интерфейсах и процессах сервисов, подсвечивал узкие места для технических команд.",
          "Участвовал в обучении junior-специалистов и описании пользовательских сценариев внутренних сервисов.",
        ],
      },
      {
        period: "Апрель 2019 - январь 2022",
        company: "Честный знак",
        role: "Специалист по продуктовой логике",
        points: [
          "Анализировал инциденты продукта: баги, ошибки API, сценарии второй и третьей линии поддержки.",
          "Участвовал в актуализации технической документации и базы знаний продукта маркировки товаров.",
          "Выявлял системные ошибки и улучшал внутренние CRM-процессы на основе обращений пользователей.",
        ],
      },
    ],
    achievements: [
      "Спроектировал и внедрил 9 продуктов и сервисов автоматизации.",
      "Один из продуктов получил статус лучшего продуктового решения внутри компании в 2025 году.",
      "Отобран Ростелекомом для участия в IT Camp 2025 Университета Сириус, где проектировал решение для Газпром нефти.",
      "Одним из первых освоил и внедрил рабочую среду Jaga в рамках импортозамещения.",
    ],
    skills: [
      "Product Design",
      "UI/UX Design",
      "UX Research",
      "Design System",
      "Information Architecture",
      "User Flow",
      "CJM",
      "Jobs To Be Done",
      "Usability Testing",
      "Wireframing",
      "Prototyping",
      "Interaction Design",
      "Product Discovery",
      "Hypothesis Testing",
      "Stakeholder Management",
      "Design Review",
      "B2B Product Design",
      "AI Products",
      "Complex Interface Design",
      "AI UX Patterns",
      "Project Management",
    ],
    education: [
      "2021 / Поволжский государственный университет телекоммуникаций и информатики - высшее образование, информационно-вычислительная техника.",
      "2017 / Самарский авиационный техникум при Самарском национальном исследовательском университете им. С.П. Королева - техник по компьютерным сетям, компьютерные системы управления качеством для автоматизированных производств.",
      "2025 / Научно-технический университет Сириус - передовые IT-технологии: ключевые направления, методы и практические умения для решения бизнес-задач.",
    ],
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Resume / AI Product Designer",
    title: "Sergey Ostaev",
    subtitle: "Automation Lead / AI Product Designer",
    summary:
      "7+ years across product logic, B2B interfaces, and automation. I design full-cycle AI-driven and enterprise products: from scenario research and CJM to high-fidelity prototypes, handoff, and adoption inside real workflows.",
    location: "Ready to work from anywhere / remote / hybrid / relocation",
    photoAlt: "Sergey Ostaev at IT Camp 2025",
    downloadLabel: "Download resume PDF",
    downloadHint: "EN / 2 pages / HR-ready",
    pdfHref: "/resume/Sergey_Ostaev_CV_EN.pdf",
    contacts: [
      ["Telegram", "@Sergey_Designer", "https://t.me/Sergey_Designer"],
      ["Email", "sergiys1997@gmail.com", "mailto:sergiys1997@gmail.com"],
      ["Portfolio", "Current website", "/"],
    ],
    metrics: [
      ["7+ years", "in product logic and automation"],
      ["9", "automation products and services launched"],
      ["1.5x", "lower workload for support and analysts"],
      ["2x", "faster search in the corporate knowledge base"],
    ],
    sections: {
      experience: "Experience",
      achievements: "Key achievements",
      skills: "Skills",
      education: "Education and growth",
    },
    experience: [
      {
        period: "May 2023 - present",
        company: "Rostelecom Information Technologies",
        role: "Automation Lead / AI Product Designer",
        points: [
          "Design architecture and interfaces for AI products and automation systems: CJM, user flows, and Figma prototypes.",
          "Create complex B2B interfaces: analytics dashboards, admin panels, user management, and statistics workflows.",
          "Coordinate a 5-person team through syncs, design reviews, delivery control, and handoff to engineering.",
          "Work with backend, frontend, analysts, and ML engineers to keep product logic intact during implementation.",
        ],
      },
      {
        period: "January 2022 - June 2023",
        company: "X5 Tech",
        role: "Project Launch Manager",
        points: [
          "Worked with internal IT systems, business users, and requests from adjacent departments.",
          "Identified interface and service-process issues, highlighting bottlenecks for technical teams.",
          "Supported junior onboarding and documented user scenarios for internal services.",
        ],
      },
      {
        period: "April 2019 - January 2022",
        company: "Chestny Znak",
        role: "Product Logic Specialist",
        points: [
          "Analyzed product incidents, bugs, API errors, and second- and third-line support scenarios.",
          "Contributed to technical documentation and knowledge-base updates for the product marking system.",
          "Detected systemic product issues and improved internal CRM processes based on user requests.",
        ],
      },
    ],
    achievements: [
      "Designed and launched 9 automation products and services.",
      "One product was recognized as the company's best product solution in 2025.",
      "Selected by Rostelecom for IT Camp 2025 at Sirius University, designing a solution for Gazprom Neft.",
      "Among the first to adopt and implement Jaga as part of the company's import-substitution transition.",
    ],
    skills: [
      "Product Design",
      "UI/UX Design",
      "UX Research",
      "Design System",
      "Information Architecture",
      "User Flow",
      "CJM",
      "Jobs To Be Done",
      "Usability Testing",
      "Wireframing",
      "Prototyping",
      "Interaction Design",
      "Product Discovery",
      "Hypothesis Testing",
      "Stakeholder Management",
      "Design Review",
      "B2B Product Design",
      "AI Products",
      "Complex Interface Design",
      "AI UX Patterns",
      "Project Management",
    ],
    education: [
      "2021 / Povolzhskiy State University of Telecommunications and Informatics - higher education, computer engineering.",
      "2017 / Samara Aviation Technical College at Samara National Research University - computer network technician, quality-management computer systems for automated production.",
      "2025 / Sirius Science and Technology University - advanced IT technologies, methods, and practical skills for solving business tasks.",
    ],
  },
};

function hashTarget(hash) {
  if (!hash) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function App({ initialLanguage }) {
  const [lang, setLanguage] = useState(initialLanguage);
  const setLang = (language) => {
    setLanguage(language);
    try { localStorage.setItem("sergey-language-choice", language); } catch { /* The current page still switches. */ }
  };
  const [path, setPath] = useState(() => window.location.pathname);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const t = { ...copy[lang], ...conversionCopy[lang] };
  const currentCases = useMemo(
    () => [...cases[lang]].sort((a, b) => caseOrder.indexOf(a.id) - caseOrder.indexOf(b.id)),
    [lang],
  );
  const isLingoPage = path.replace(/\/$/, "") === "/case/lingoslide";
  const isBooksPage = path.replace(/\/$/, "") === booksPath;
  const [search, setSearch] = useState(location.search);
  const isGallery = path.replace(/\/$/, "") === "/projects";
  const isResumePage = path.replace(/\/$/, "") === "/resume";
  const isIgmsCasePage = path.replace(/\/$/, "") === "/case/igms";
  const isEnterpriseCasePage = path.replace(/\/$/, "") === "/case/enterprise";
  const isDiagnosticsCasePage = path.replace(/\/$/, "") === "/case/diagnostics";
  const isRagCasePage = path.replace(/\/$/, "") === "/case/rag";
  const isSocialCasePage = path.replace(/\/$/, "") === "/case/social";
  const archiveMatch = path.replace(/\/$/, "").match(/^\/archive\/([^/]+)$/);
  const archiveSlug = archiveMatch?.[1] ?? "studio";
  const isArchivePage = Boolean(archiveMatch) && archiveNavigation.some(item => item.slug === archiveSlug);
  const isCasePage = isIgmsCasePage || isEnterpriseCasePage || isDiagnosticsCasePage || isRagCasePage || isSocialCasePage;
  const isHomePage = path === "/";
  const isNotFound = !isGallery && !isHomePage && !isResumePage && !isCasePage && !isArchivePage && !isLingoPage && !isBooksPage;
  const pageMeta = (() => {
    const homeTitle = lang === "ru" ? "Сергей Остаев — создание и запуск цифровых продуктов" : "Sergey Ostaev — building and launching digital products";
    if (isNotFound) return { title: lang === "ru" ? "Страница не найдена" : "Page not found", description: lang === "ru" ? "Перейдите к актуальным проектам Сергея Остаева." : "Explore Sergey Ostaev’s current projects." };
    if (isGallery) return { title: lang==="ru"?"Все работы":"All projects", description: homeTitle };
    if (isHomePage) return { title: homeTitle, description: rebrandContent[lang].lead + " " + rebrandContent[lang].intro };
    if (isLingoPage) return { title: "LingoSlide Word", description: rebrandContent[lang].caseLead };
    if (isBooksPage) return { title: booksName, description: featuredProducts[lang].booksText };
    if (isResumePage) return { title: `${resumeContent[lang].title} — ${t.resumeButton}`, description: resumeContent[lang].summary };
    if (isIgmsCasePage) return { title: igmsCase[lang].title, description: igmsCase[lang].subtitle };
    if (isEnterpriseCasePage) return { title: enterpriseCase[lang].title, description: enterpriseCase[lang].subtitle };
    if (isDiagnosticsCasePage) return { title: diagnosticsCase[lang].title, description: diagnosticsCase[lang].subtitle };
    if (isRagCasePage) return { title: ragCase[lang].title, description: ragCase[lang].subtitle };
    if (isSocialCasePage) return { title: socialCase[lang].title, description: socialCase[lang].subtitle };
    if (isArchivePage) {
      const archive = getArchivePage(archiveSlug)[lang];
      return { title: archive.title, description: archive.lead };
    }
    return { title: homeTitle, description: t.heroText };
  })();

  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    document.documentElement.dataset.intro = "done";
    document.documentElement.style.colorScheme = "light";
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const fullTitle = isHomePage ? pageMeta.title : `${pageMeta.title} — Sergey Ostaev`;
    document.title = fullTitle;
    const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute("content", value);
    setMeta('meta[name="robots"]', isNotFound ? "noindex, follow" : "index, follow");
    setMeta('meta[name="description"]', pageMeta.description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', pageMeta.description);
    setMeta('meta[property="og:locale"]', lang === "ru" ? "ru_RU" : "en_US");
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', pageMeta.description);
  }, [isHomePage, isNotFound, lang, pageMeta.description, pageMeta.title]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.setAttribute("data-visible", "true"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-visible", "true");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node, index) => {
      node.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 55}ms`);
      Array.from(node.querySelectorAll("[data-reveal-item], [data-counter-item]")).forEach((child, childIndex) => {
        if (!child.style.getPropertyValue("--item-delay")) {
          child.style.setProperty("--item-delay", `${Math.min(childIndex, 7) * 55}ms`);
        }
      });
      if (node.getBoundingClientRect().top < window.innerHeight * 0.96) {
        node.setAttribute("data-visible", "true");
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [lang, path, isResumeOpen]);

  useEffect(() => {
    const handleNavigation = () => {
      setPath(location.pathname);
      setSearch(location.search);
      const y = history.state?.scrollY;
      if (y != null) requestAnimationFrame(() => window.scrollTo({top:y, behavior:"instant"}));
    };
    window.addEventListener("popstate", handleNavigation);
    return () => window.removeEventListener("popstate", handleNavigation);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      hashTarget(window.location.hash)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [path]);

  useEffect(() => {
    const handleInternalNavigation = (event) => {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!anchor || event.defaultPrevented || anchor.target === "_blank" || anchor.hasAttribute("download") || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;

      const routeChanged = url.pathname !== window.location.pathname;
      event.preventDefault();
      if (history.state?.fromGallery && anchor.hasAttribute("data-gallery-back")) {
        history.go(history.state.fromGallery === 2 ? -2 : -1);
        return;
      }
      const gallery = location.pathname.startsWith("/projects");
      const detail = !routeChanged && gallery && url.searchParams.has("project");
      history.replaceState({...history.state, scrollY:window.scrollY}, "");
      const fromGallery = gallery && url.pathname.startsWith("/case/")
        ? (history.state?.detail ? 2 : 1) : 0;
      history.pushState({detail, fromGallery}, "", url.href);
      setSearch(url.search);
      if (detail) return;
      setPath(url.pathname);
      setIsResumeOpen(false);

      window.requestAnimationFrame(() => {
        if (url.hash) {
          const target = hashTarget(url.hash);
          if (target && !target.hasAttribute("tabindex")) target.tabIndex = -1;
          target?.focus({ preventScroll: true });
          target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        } else {
          if (routeChanged) {
            const main = document.getElementById("main-content");
            if (main && !main.hasAttribute("tabindex")) main.tabIndex = -1;
            main?.focus({ preventScroll: true });
          }
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    };

    document.addEventListener("click", handleInternalNavigation);
    return () => document.removeEventListener("click", handleInternalNavigation);
  }, []);

  useEffect(() => {
    if (!isResumeOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      document.documentElement.classList.add("instant-modal-close");
      setIsResumeOpen(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => document.documentElement.classList.remove("instant-modal-close"));
      });
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [isResumeOpen]);

  return (
    <>
      <RebrandHeader lang={lang} setLang={setLang} path={path} />
      {isNotFound ? (
        <NotFound lang={lang} />
      ) : isGallery ? (
        <Gallery lang={lang} search={search} setSearch={setSearch} />
      ) : isLingoPage ? (
        <LingoSlideCase lang={lang} />
      ) : isBooksPage ? (
        <LingoSlideBooksCase lang={lang} />
      ) : isResumePage ? (
        <ResumePage data={resumeContent[lang]} />
      ) : isIgmsCasePage ? (
        <IgmsCasePage data={{ ...igmsCase[lang], lang, rebrand: caseStories.igms[lang] }} />
      ) : isEnterpriseCasePage ? (
        <EnterpriseCasePage data={{ ...enterpriseCase[lang], lang, rebrand: caseStories.enterprise[lang] }} />
      ) : isDiagnosticsCasePage ? (
        <DiagnosticsCasePage data={{ ...diagnosticsCase[lang], lang, rebrand: caseStories.diagnostics[lang] }} />
      ) : isRagCasePage ? (
        <RagCasePage data={{ ...ragCase[lang], lang, rebrand: caseStories.rag[lang] }} />
      ) : isSocialCasePage ? (
        <SocialCasePage data={socialCase[lang]} />
      ) : isArchivePage ? (
        <ArchivePage slug={archiveSlug} lang={lang} />
      ) : (
        <RebrandHome lang={lang} />
      )}
      {(isCasePage || isLingoPage) && <div className="rb-inner-wrap"><NextProject current={path.split("/")[2]} lang={lang} />{isCasePage && <RebrandContact t={rebrandContent[lang]} />}</div>}
      <RebrandFooter lang={lang} />
      {isResumeOpen && <ResumeModal
        data={resumeContent[lang]}
        t={t}
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />}
    </>
  );
}

function ResumeModal({ data, t, isOpen, onClose }) {
  return (
    <div className="resume-modal" data-open={isOpen ? "true" : "false"} aria-hidden={!isOpen}>
      <button className="resume-modal-backdrop" type="button" aria-label={t.modalClose} onClick={onClose} />
      <div className="resume-modal-panel" role="dialog" aria-modal="true" aria-label={data.title}>
        <button className="resume-modal-close" type="button" onClick={onClose}>
          <PrimeIcon name="pi-times" />
          {t.modalClose}
        </button>
        <ResumePage data={data} isModal />
      </div>
    </div>
  );
}

function MobileDock({ t, isHomePage }) {
  const prefix = isHomePage ? "" : "/";
  const items = [
    ["about", "pi-user", t.dockLabels[0]],
    ["cases", "pi-briefcase", t.dockLabels[1]],
    ["ai-stack", "pi-microchip-ai", t.dockLabels[2]],
  ];

  return (
    <nav className="mobile-dock" aria-label="Mobile navigation">
      {items.map(([id, icon, label]) => (
        <a href={`${prefix}#${id}`} key={id}>
          <PrimeIcon name={icon} />
          <span>{label}</span>
        </a>
      ))}
      <a className="mobile-dock-primary" href={telegramUrl} target="_blank" rel="noreferrer">
        <PrimeIcon name="pi-send" />
        <span>{t.dockLabels[3]}</span>
      </a>
    </nav>
  );
}

function Header({ lang, setLang, t, isResumePage, isHomePage, onResumeOpen, theme, onThemeToggle }) {
  const homePrefix = isHomePage ? "" : "/";

  return (
    <header className="header">
      <a className="logo" href={isHomePage ? "#top" : "/#top"} aria-label="Sergey Ostaev">
        <img className="logo-mark" src={logoMark} alt="" aria-hidden="true" />
      </a>
      <div className="header-quick-actions">
        <button
          className={`pill-link resume-link${isResumePage ? " pill-link-active" : ""}`}
          type="button"
          onClick={onResumeOpen}
        >
          <PrimeIcon name="pi-file-pdf" />
          {t.resumeButton}
        </button>
        <a className="pill-link header-contact-link" href={telegramUrl} target="_blank" rel="noreferrer">
          <PrimeIcon name="pi-send" />
          {t.write}
        </a>
      </div>
      <nav className="nav" aria-label="Navigation">
        {t.nav.map((label, index) => (
          <a href={`${homePrefix}#${t.navIds[index]}`} key={label}>
            <PrimeIcon name={navIcons[index]} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <div className="header-utilities" aria-label={lang === "ru" ? "Настройки отображения" : "Display settings"}>
          <button
            className="theme-switch"
            type="button"
            aria-label={theme === "dark"
              ? (lang === "ru" ? "Включить светлую тему" : "Switch to light theme")
              : (lang === "ru" ? "Включить тёмную тему" : "Switch to dark theme")}
            title={theme === "dark"
              ? (lang === "ru" ? "Светлая тема" : "Light theme")
              : (lang === "ru" ? "Тёмная тема" : "Dark theme")}
            onClick={onThemeToggle}
          >
            <PrimeIcon name={theme === "dark" ? "pi-sun" : "pi-moon"} />
          </button>
          <button
            className="lang-switch"
            type="button"
            aria-label={lang === "ru" ? "Переключить на английский" : "Switch to Russian"}
            onClick={() => setLang(lang === "ru" ? "en" : "ru")}
          >
            <PrimeIcon name="pi-language" className="lang-icon" />
            <span className={lang === "ru" ? "lang-current" : ""}>RU</span>
            <span className={lang === "en" ? "lang-current" : ""}>ENG</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section className="hero" data-reveal>
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-main">
            <div className="hero-meta">
              <p className="kicker">{t.heroKicker}</p>
            </div>
            <h1 className="hero-title">
              {t.heroLines.map((line) => (
                <span key={line}><AccentText text={line} terms={t.accentTerms} /></span>
              ))}
            </h1>
            <div className="hero-bottom">
              <div className="hero-copy">
                <p>{t.heroText}</p>
                <span className="hero-proof">{t.proofLine}</span>
              </div>
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-portrait" aria-label="Portrait of Sergey Ostaev">
              <img className="hero-portrait-image hero-portrait-image-secondary" src={heroPortrait} alt="" aria-hidden="true" />
              <img className="hero-portrait-image hero-portrait-image-primary" src={heroPortraitPrimary} alt="" aria-hidden="true" />
              <div className="hero-portrait-card">
                <span>AI Product Designer</span>
                <strong>B2B / Enterprise / RAG</strong>
              </div>
            </div>
            <div className="hero-cta">
              <a className="button button-light" href={telegramUrl} target="_blank" rel="noreferrer">
                <PrimeIcon name="pi-send" />
                {t.heroCta}
              </a>
              <a className="button button-dark" href="#cases">
                <PrimeIcon name="pi-briefcase" />
                {t.heroCases}
              </a>
            </div>
          </div>
          <div className="metric-strip metric-strip-wide" aria-label="Portfolio metrics" data-counter-group>
            {t.metrics.map(([value, label], index) => (
              <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
                <PrimeIcon name={heroMetricIcons[index]} />
                <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const tags = ["AI UX", "B2B PRODUCTS", "ENTERPRISE", "DESIGN SYSTEMS", "RAG", "PRODUCT DISCOVERY"];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...tags, ...tags].map((tag, index) => (
          <span key={`${tag}-${index}`}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

function About({ t }) {
  return (
    <section className="section about" id="about" data-reveal>
      <p className="section-label">{t.aboutLabel}</p>
      <div className="about-grid">
        <div className="about-lead">
          <h2><AccentText text={t.aboutTitle} terms={t.accentTerms} /></h2>
          <div className="about-copy">
            {t.aboutText.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="about-stack" aria-label={t.aboutLabel}>
          {t.aboutCards.map(([number, title, text], index) => (
            <article className="about-card" key={title}>
              <div className="about-card-meta" aria-label={`Шаг ${number}`}>
                <span className="about-card-icon">
                  <PrimeIcon name={aboutIcons[index]} />
                </span>
                <span className="about-card-number">{number}</span>
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases({ t, items }) {
  return (
    <section className="section cases" id="cases">
      <div className="section-intro" data-reveal>
        <p className="section-label">{t.casesLabel}</p>
        <h2><AccentText text={t.casesTitle} terms={t.accentTerms} /></h2>
        <p>{t.casesText}</p>
        <div className="case-intro-icons" aria-label={t.casesLabel}>
          {t.casesHighlights.map(([title, text], index) => (
            <article className="case-intro-item" key={title}>
              <span className="case-intro-icon" aria-hidden="true">
                <PrimeIcon name={caseHighlightIcons[index]} />
              </span>
              <strong>{title}</strong>
              <small>{text}</small>
            </article>
          ))}
        </div>
      </div>
      {items.map((item, index) => (
        <CaseStudy item={item} reverse={index % 2 === 1} key={item.id} />
      ))}
    </section>
  );
}

function ResumePage({ data, isModal = false }) {
  return (
    <main id="main-content" tabIndex={-1} className={`resume-page${isModal ? " resume-page-modal" : ""}`}>
      <section className="resume-hero" data-reveal>
        {!isModal && (
          <a className="resume-back" href="/#top">
            {data.back}
          </a>
        )}
        <div className="resume-hero-grid">
          <div>
            <p className="section-label">{data.eyebrow}</p>
            <h1>{data.title}</h1>
            <h2>{data.subtitle}</h2>
            <p className="resume-summary">{data.summary}</p>
            <p className="resume-location">{data.location}</p>
          </div>
          <aside className="resume-sidebar" aria-label="Resume contacts">
            <figure className="resume-photo">
              <img src={resumePortrait} alt={data.photoAlt} />
            </figure>
            <div className="cv-files">
              <strong>{data.downloadLabel}</strong>
              <div>{['ru','en'].map(code => (
                <a key={code} href={resumeContent[code].pdfHref} download lang={code}>
                  <PrimeIcon name="pi-download" /> {code==='ru'?'Русский':'English'}
                </a>
              ))}</div>
            </div>
            <div className="resume-contact-card">
              {data.contacts.map(([label, value, href]) => (
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </a>
              ))}
            </div>
          </aside>
        </div>
        <div className="resume-metrics" aria-label="Resume metrics" data-counter-group>
          {data.metrics.map(([value, label], index) => (
            <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
              <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section resume-experience" data-reveal>
        <p className="section-label">{data.sections.experience}</p>
        <div className="resume-timeline">
          {data.experience.map((item) => (
            <article className="resume-job" key={`${item.company}-${item.period}`}>
              <div>
                <span>{item.period}</span>
                <h3>{item.company}</h3>
                <p>{item.role}</p>
              </div>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section resume-split" data-reveal>
        <div>
          <p className="section-label">{data.sections.achievements}</p>
          <div className="resume-achievements">
            {data.achievements.map((achievement, index) => (
              <article key={achievement}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{achievement}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <p className="section-label">{data.sections.education}</p>
          <div className="resume-education">
            {data.education.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-section" data-reveal>
        <p className="section-label">{data.sections.skills}</p>
        <div className="resume-skills">
          {data.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>
    </main>
  );
}

function IgmsCasePage({ data }) {
  return (
    <main id="main-content" tabIndex={-1} className="case-page igms-page">
      <section className="case-page-hero" data-reveal>
        <a className="resume-back" href="/projects" data-gallery-back>
          {data.back}
        </a>
        <div className="case-page-kicker">
          <p className="section-label">{data.eyebrow}</p>
          <span>{data.period}</span>
        </div>
        <h1>{data.title}</h1>
        <p className="case-page-subtitle">{data.subtitle}</p>
        <CaseOverview story={data.rebrand} lang={data.lang} />
        <div className="case-page-cover">
          <img src={igmsCover} alt="iGMS interface on laptop" />
        </div>
        <div className="resume-metrics case-page-metrics" data-counter-group>
          {data.heroStats.map(([value, label], index) => (
            <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
              <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-intro" data-reveal>
        <p>{data.intro}</p>
      </section>

      <section className="case-page-section case-gallery" data-reveal>
        <p className="section-label">{data.galleryLabel}</p>
        {data.gallery.map(([image, title, text], index) => (
          <article className="case-gallery-item" key={title}>
            <div>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            <img src={image} alt={title} />
          </article>
        ))}
      </section>

      <section className="case-page-section case-page-solution" data-reveal>
        <div>
          <p className="section-label">{data.strategyLabel}</p>
          <h2>{data.solutionTitle}</h2>
        </div>
        <p>{data.solution}</p>
      </section>

      <section className="case-page-section" data-reveal>
        <div className="case-pillars">
          {data.pillars.map(([title, text]) => (
            <article key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-scenarios case-page-scenarios-final" data-reveal>
        <div>
          <p className="section-label">{data.cjmLabel}</p>
          <h2>{data.scenarioTitle}</h2>
        </div>
        <div className="scenario-grid">
          {data.scenarios.map(([title, text]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <CaseConclusion story={data.rebrand} lang={data.lang} />
    </main>
  );
}

function EnterpriseCasePage({ data }) {
  return (
    <main id="main-content" tabIndex={-1} className="case-page enterprise-page">
      <section className="case-page-hero enterprise-hero" data-reveal>
        <a className="resume-back" href="/projects" data-gallery-back>
          {data.back}
        </a>
        <div className="case-page-kicker">
          <p className="section-label">{data.eyebrow}</p>
          <span>{data.period}</span>
        </div>
        <h1>{data.title}</h1>
        <p className="case-page-subtitle">{data.subtitle}</p>
        <CaseOverview story={data.rebrand} lang={data.lang} />
        <figure className="case-page-cover enterprise-cover nda-case-media">
          <a href={enterpriseCover} target="_blank" rel="noreferrer" aria-label={data.coverOpen}>
            <img src={enterpriseCover} alt={data.coverCaption} />
          </a>
          <figcaption>{data.coverCaption}</figcaption>
        </figure>
        <div className="resume-metrics case-page-metrics" data-counter-group>
          {data.heroStats.map(([value, label], index) => (
            <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
              <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-intro enterprise-intro" data-reveal>
        <p>{data.intro}</p>
      </section>

      <section className="case-page-section case-page-two" data-reveal>
        <CaseTextBlock title={data.taskLabel} items={data.challenge} />
        <CaseTextBlock title={data.constraintsLabel} items={data.constraints} />
      </section>

      <section className="case-page-section case-page-solution enterprise-leadership" data-reveal>
        <div>
          <p className="section-label">{data.strategyLabel}</p>
          <h2>{data.solutionTitle}</h2>
        </div>
        <p>{data.solution}</p>
      </section>

      <section className="case-page-section" data-reveal>
        <div className="case-pillars enterprise-pillars">
          {data.pillars.map(([title, text]) => (
            <article key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-scenarios" data-reveal>
        <div>
          <p className="section-label">{data.cjmLabel}</p>
          <h2>{data.scenarioTitle}</h2>
        </div>
        <div className="scenario-grid enterprise-scenarios">
          {data.scenarios.map(([title, text]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section enterprise-accents" data-reveal>
        <p className="section-label">{data.galleryLabel}</p>
        <div className="enterprise-accent-grid">
          {data.accents.map(([number, title, text]) => (
            <article key={title}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <CaseConclusion story={data.rebrand} lang={data.lang} />
    </main>
  );
}

function DiagnosticsCasePage({ data }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoEmbedUrl = `${data.videoUrl.replace("https://kinescope.io/", "https://kinescope.io/embed/")}?autoplay=1`;

  useEffect(() => {
    if (!isVideoOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsVideoOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isVideoOpen]);

  return (
    <main id="main-content" tabIndex={-1} className="case-page diagnostics-page">
      <section className="case-page-hero diagnostics-hero" data-reveal>
        <a className="resume-back" href="/projects" data-gallery-back>
          {data.back}
        </a>
        <div className="case-page-kicker">
          <p className="section-label">{data.eyebrow}</p>
          <span>{data.period}</span>
        </div>
        <h1>{data.title}</h1>
        <p className="case-page-subtitle">{data.subtitle}</p>
        <CaseOverview story={data.rebrand} lang={data.lang} />
        <div className="case-page-cover diagnostics-cover">
          <img src={diagnosticsCover} alt="IT Camp project materials and presentation" />
          <button className="diagnostics-video-link" type="button" onClick={() => setIsVideoOpen(true)}>
            <PrimeIcon name="pi-play" />
            {data.videoCta}
          </button>
        </div>
        <div className="resume-metrics case-page-metrics" data-counter-group>
          {data.heroStats.map(([value, label], index) => (
            <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
              <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-intro diagnostics-intro" data-reveal>
        <p>{data.intro}</p>
      </section>

      <section className="case-page-section case-page-two" data-reveal>
        <CaseTextBlock title={data.taskLabel} items={data.challenge} />
        <CaseTextBlock title={data.constraintsLabel} items={data.constraints} />
      </section>

      <section className="case-page-section case-page-solution diagnostics-solution" data-reveal>
        <div>
          <p className="section-label">{data.strategyLabel}</p>
          <h2>{data.solutionTitle}</h2>
        </div>
        <p>{data.solution}</p>
      </section>

      <section className="case-page-section" data-reveal>
        <div className="case-pillars diagnostics-pillars">
          {data.pillars.map(([title, text]) => (
            <article key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-scenarios" data-reveal>
        <div>
          <p className="section-label">{data.cjmLabel}</p>
          <h2>{data.scenarioTitle}</h2>
        </div>
        <div className="scenario-grid diagnostics-scenarios">
          {data.scenarios.map(([title, text]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section case-gallery diagnostics-gallery" data-reveal>
        <p className="section-label">{data.galleryLabel}</p>
        {data.gallery.map(([image, title, text, type = "default"], index) => (
          <article className="case-gallery-item" key={title}>
            <div>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            {type === "process" ? (
              <DiagnosticsProcess steps={data.processSteps} />
            ) : (
              <figure className={`case-media-frame case-media-${type}`}>
                <img src={image} alt={title} />
              </figure>
            )}
          </article>
        ))}
      </section>

      {isVideoOpen && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={data.videoTitle}>
          <button className="video-modal-backdrop" type="button" aria-label="Close video" onClick={() => setIsVideoOpen(false)} />
          <div className="video-modal-panel">
            <button className="video-modal-close" type="button" onClick={() => setIsVideoOpen(false)}>
              <PrimeIcon name="pi-times" />
              Close
            </button>
            <iframe
              src={videoEmbedUrl}
              title={data.videoTitle}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
      <CaseConclusion story={data.rebrand} lang={data.lang} />
    </main>
  );
}

function DiagnosticsProcess({ steps }) {
  return (
    <div className="diagnostics-process" aria-label="Diagnostics solution process">
      <div className="diagnostics-process-line" aria-hidden="true" />
      {steps.map(([number, title, text]) => (
        <article className="diagnostics-process-step" key={title}>
          <span>{number}</span>
          <div>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function RagCasePage({ data }) {
  return (
    <main id="main-content" tabIndex={-1} className="case-page rag-page">
      <section className="case-page-hero rag-hero" data-reveal>
        <a className="resume-back" href="/projects" data-gallery-back>
          {data.back}
        </a>
        <div className="case-page-kicker">
          <p className="section-label">{data.eyebrow}</p>
          <span>{data.period}</span>
        </div>
        <h1>{data.title}</h1>
        <p className="case-page-subtitle">{data.subtitle}</p>
        <CaseOverview story={data.rebrand} lang={data.lang} />
        <figure className="case-page-cover rag-cover nda-case-media">
          <a href={ragCover} target="_blank" rel="noreferrer" aria-label={data.coverOpen}>
            <img src={ragCover} alt={data.coverCaption} />
          </a>
          <figcaption>{data.coverCaption}</figcaption>
        </figure>
        <div className="resume-metrics case-page-metrics" data-counter-group>
          {data.heroStats.map(([value, label], index) => (
            <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
              <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-intro rag-intro" data-reveal>
        <p>{data.intro}</p>
      </section>

      <section className="case-page-section case-page-two" data-reveal>
        <CaseTextBlock title={data.taskLabel} items={data.challenge} />
        <CaseTextBlock title={data.constraintsLabel} items={data.constraints} />
      </section>

      <section className="case-page-section case-page-solution rag-solution" data-reveal>
        <div>
          <p className="section-label">{data.strategyLabel}</p>
          <h2>{data.solutionTitle}</h2>
        </div>
        <p>{data.solution}</p>
      </section>

      <section className="case-page-section" data-reveal>
        <div className="case-pillars rag-pillars">
          {data.pillars.map(([title, text]) => (
            <article key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-scenarios" data-reveal>
        <div>
          <p className="section-label">{data.cjmLabel}</p>
          <h2>{data.scenarioTitle}</h2>
        </div>
        <div className="scenario-grid rag-scenarios">
          {data.scenarios.map(([title, text]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section rag-flow-section" data-reveal>
        <p className="section-label">{data.galleryLabel}</p>
        <RagFlow steps={data.flow} />
      </section>

      <section className="case-page-section rag-accents" data-reveal>
        <div className="enterprise-accent-grid rag-accent-grid">
          {data.accents.map(([number, title, text]) => (
            <article key={title}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <CaseConclusion story={data.rebrand} lang={data.lang} />
    </main>
  );
}

function RagFlow({ steps }) {
  return (
    <div className="rag-flow" aria-label="RAG product flow">
      {steps.map(([number, title, text], index) => (
        <article className="rag-flow-step" key={title}>
          <span>{number}</span>
          <strong>{title}</strong>
          <p>{text}</p>
          {index < steps.length - 1 && <i aria-hidden="true" />}
        </article>
      ))}
    </div>
  );
}

function SocialCasePage({ data }) {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  const getPopupSrc = (src) => {
    const separator = src.includes("?") ? "&" : "?";
    return `${src}${separator}autoplay=1`;
  };

  return (
    <main id="main-content" tabIndex={-1} className="case-page social-page">
      <section className="case-page-hero social-hero" data-reveal>
        <a className="resume-back" href="/projects" data-gallery-back>
          {data.back}
        </a>
        <div className="case-page-kicker">
          <p className="section-label">{data.eyebrow}</p>
          <span>{data.period}</span>
        </div>
        <h1>{data.title}</h1>
        <p className="case-page-subtitle">{data.subtitle}</p>
        <div className="social-hero-card">
          <span>PUBLIC LOG</span>
          <strong>Meetups / talks / videos / feedback</strong>
          <p>{data.solutionTitle}</p>
        </div>
        <div className="resume-metrics case-page-metrics" data-counter-group>
          {data.heroStats.map(([value, label], index) => (
            <div key={label} data-counter-item style={{ "--counter-delay": `${index * 90}ms` }}>
              <strong><AnimatedNumber value={value} delay={index * 150} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-intro social-intro" data-reveal>
        <p>{data.intro}</p>
      </section>

      <section className="case-page-section case-page-two" data-reveal>
        <CaseTextBlock title={data.taskLabel} items={data.challenge} />
        <CaseTextBlock title={data.constraintsLabel} items={data.constraints} />
      </section>

      <section className="case-page-section case-page-solution social-solution" data-reveal>
        <div>
          <p className="section-label">{data.strategyLabel}</p>
          <h2>{data.solutionTitle}</h2>
        </div>
        <p>{data.solution}</p>
      </section>

      <section className="case-page-section" data-reveal>
        <div className="case-pillars social-pillars">
          {data.pillars.map(([title, text]) => (
            <article key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section case-page-scenarios" data-reveal>
        <div>
          <p className="section-label">{data.cjmLabel}</p>
          <h2>{data.cjmLabel}</h2>
        </div>
        <div className="scenario-grid social-scenarios">
          {data.scenarios.map(([title, text]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section social-videos" data-reveal>
        <p className="section-label">{data.galleryLabel}</p>
        <div className="social-video-grid">
          {data.videos.map((video) => (
            <article className={`social-video-card social-video-${video.type}`} key={video.src}>
              <div>
                <h2>{video.title}</h2>
                <p>{video.text}</p>
              </div>
              <div className="social-video-frame">
                <iframe
                  src={video.src}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen; screen-wake-lock"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <button
                  className="social-video-expand"
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Open video: ${video.title}`}
                >
                  <PrimeIcon name="pi-expand" />
                  Раскрыть
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="case-page-section social-events" data-reveal>
        <p className="section-label">{data.eventsLabel}</p>
        {data.events.map((event) => (
          <article className="social-event-card" key={event.title}>
            <div className="social-event-copy">
              <span>{event.meta}</span>
              <h2>{event.title}</h2>
              {event.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="social-event-links">
                {event.links.map(([label, href]) => (
                  <a href={href} target="_blank" rel="noreferrer" key={href}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="social-event-media">
              <div className="social-event-video">
                <iframe
                  src={event.video}
                  title={event.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen; screen-wake-lock"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <button
                  className="social-video-expand"
                  type="button"
                  onClick={() => setActiveVideo({ src: event.video, title: event.title, type: "vertical" })}
                  aria-label={`Open video: ${event.title}`}
                >
                  <PrimeIcon name="pi-expand" />
                  Раскрыть
                </button>
              </div>
              <div className="social-event-gallery">
                {event.images.map((image, index) => (
                  <img src={image} alt={`${event.title} ${index + 1}`} key={image} />
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      {activeVideo && (
        <div className="video-modal social-video-modal" role="dialog" aria-modal="true" aria-label={activeVideo.title}>
          <button className="video-modal-backdrop" type="button" aria-label="Close video" onClick={() => setActiveVideo(null)} />
          <div className={`video-modal-panel social-video-modal-panel social-video-modal-${activeVideo.type}`}>
            <button className="video-modal-close" type="button" onClick={() => setActiveVideo(null)}>
              <PrimeIcon name="pi-times" />
              Close
            </button>
            <iframe
              src={getPopupSrc(activeVideo.src)}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen; screen-wake-lock"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <section className="case-page-section social-feedback" data-reveal>
        <div>
          <p className="section-label">{data.feedbackLabel}</p>
          <h2>{data.feedbackTitle}</h2>
          <p>{data.feedbackText}</p>
        </div>
        <figure className="social-feedback-card">
          <img src={socialFeedback} alt={data.feedbackTitle} />
        </figure>
      </section>

      <section className="case-page-section social-accents" data-reveal>
        <div className="enterprise-accent-grid social-accent-grid">
          {data.accents.map(([number, title, text]) => (
            <article key={title}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function CaseTextBlock({ title, items }) {
  const visibleItems = items.slice(0, 2);
  const extraItems = items.slice(2);
  const moreLabel = document.documentElement.lang === "en" ? "More context" : "Больше контекста";

  return (
    <article className="case-text-block">
      <h2>{title}</h2>
      <ul>
        {visibleItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {extraItems.length > 0 && (
        <details className="case-text-more">
          <summary>{moreLabel}</summary>
          <ul>
            {extraItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}

function CaseStudy({ item, reverse }) {
  return (
    <article
      className="case-block"
      id={`case-${item.id}`}
      data-logo-side={reverse ? "left" : "right"}
      data-reveal
    >
      <div className="case-heading">
        <p className="case-index">{item.index}</p>
        <h3>{item.title}</h3>
      </div>
      <div className={`case-card ${reverse ? "reverse" : ""} ${item.id ? `case-card-${item.id}` : ""}`}>
        {!reverse && <CaseVisual type={item.visual} cover={item.cover} />}
        <div className="case-info">
          <p className="case-role">
            <PrimeIcon name={caseIcons[item.id] || "pi-briefcase"} />
            {item.role}
          </p>
          <p className="case-desc">{item.description}</p>
          <div className="stats">
            {item.stats.map(([label, value], index) => (
              <div key={label}>
                <PrimeIcon name={index === 0 ? "pi-bolt" : index === 1 ? "pi-clock" : "pi-chart-line"} />
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <a className="case-cta" href={item.href || telegramUrl} target="_blank" rel="noreferrer">
            <PrimeIcon name="pi-arrow-up-right" />
            {item.cta}
          </a>
        </div>
        {reverse && <CaseVisual type={item.visual} cover={item.cover} />}
      </div>
      <div className="case-detail">
        <div className="detail-stat">
          <span className="detail-label">
            <PrimeIcon name="pi-box" />
            Inside
          </span>
          <div className="detail-tags" aria-label={item.inside}>
            {item.inside.split("·").map((tag) => (
              <strong key={tag}>{tag}</strong>
            ))}
          </div>
        </div>
        <p>{item.detail}</p>
      </div>
    </article>
  );
}

function CaseVisual({ type, cover }) {
  if (cover) return <img className="case-cover-image" src={cover} alt="" aria-hidden="true" />;
  if (type === "messages") return <MessagesVisual />;
  if (type === "monitoring") return <MonitoringVisual />;
  if (type === "diagnostics") return <DiagnosticsVisual />;
  if (type === "rag") return <RagVisual />;
  return <TalkVisual />;
}

function MessagesVisual() {
  return (
    <div className="client-visual product-visual" aria-label="AI inbox mockup">
      <div className="product-shell three-column">
        <div className="side-list">
          <span className="active"><PrimeIcon name="pi-inbox" /> Airbnb · Anna</span>
          <span><PrimeIcon name="pi-calendar" /> Booking · Leo</span>
          <span><PrimeIcon name="pi-home" /> Vrbo · Maria</span>
          <span><PrimeIcon name="pi-users" /> Direct · Team</span>
        </div>
        <div className="chat-panel">
          <span className="mini-label"><PrimeIcon name="pi-comments" /> Guest thread</span>
          <strong>Check-in question</strong>
          <p>AI suggests a response using booking context and house rules.</p>
        </div>
        <div className="ai-panel">
          <span><PrimeIcon name="pi-microchip-ai" /> AI reply</span>
          <strong>15 min</strong>
          <p>Template matched · tone adjusted</p>
        </div>
      </div>
    </div>
  );
}

function MonitoringVisual() {
  return (
    <div className="client-visual product-visual warm" aria-label="Enterprise monitoring mockup">
      <div className="product-shell dashboard">
        <div className="status-row ok"><span /><PrimeIcon name="pi-check-circle" /> Workday complete</div>
        <div className="status-row warn"><span /><PrimeIcon name="pi-clock" /> Missing confirmation</div>
        <div className="status-row danger"><span /><PrimeIcon name="pi-exclamation-triangle" /> Requires action</div>
        <div className="timeline">
          <i style={{ height: "44%" }} />
          <i style={{ height: "70%" }} />
          <i style={{ height: "52%" }} />
          <i style={{ height: "84%" }} />
          <i style={{ height: "62%" }} />
        </div>
      </div>
    </div>
  );
}

function DiagnosticsVisual() {
  return (
    <div className="client-visual product-visual blue" aria-label="Diagnostics dashboard mockup">
      <div className="product-shell diagnostics">
        <div className="signal-ring">72h</div>
        <div className="signal-copy">
          <span><PrimeIcon name="pi-wave-pulse" /> Motor current diagnostics</span>
          <strong>Expert review</strong>
          <p>Hypothesis · pattern · risk level · pitch demo</p>
        </div>
      </div>
    </div>
  );
}

function RagVisual() {
  return (
    <div className="client-visual product-visual green" aria-label="RAG platform mockup">
      <div className="product-shell rag">
        <div className="search-line"><PrimeIcon name="pi-search" /> Ask knowledge base...</div>
        <div className="rag-answer">
          <strong><PrimeIcon name="pi-microchip-ai" /> Role-aware answer</strong>
          <p>Context from semantic search + prompt template + secure routing.</p>
        </div>
        <div className="source-grid">
          <span><PrimeIcon name="pi-id-card" /> HR</span>
          <span><PrimeIcon name="pi-server" /> IT</span>
          <span><PrimeIcon name="pi-shield" /> Legal</span>
        </div>
      </div>
    </div>
  );
}

function TalkVisual() {
  return (
    <div className="client-visual product-visual violet" aria-label="AI talk mockup">
      <div className="product-shell talk">
        <span className="stage-pill"><PrimeIcon name="pi-microphone" /> Meetup · Samara</span>
        <strong>How AI changes user behavior</strong>
        <p>Hypotheses, examples, demo logic, and practical adoption.</p>
      </div>
    </div>
  );
}

function Services({ t, items }) {
  return (
    <section className="section services" id="services" data-reveal>
      <p className="section-label">{t.servicesLabel}</p>
      <div className="service-list">
        {items.map(([number, title, text, tags], index) => (
          <div className="service-row" key={title}>
            <span>
              <PrimeIcon name={serviceIcons[index] || "pi-sparkles"} />
              {number}
            </span>
            <h3>{title}</h3>
            <div className="service-copy">
              <p>{text}</p>
              <div className="service-tags" aria-label={title}>
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a
                className="service-cta"
                href={buildTelegramUrl(`${t.serviceCta}: ${title}`)}
                target="_blank"
                rel="noreferrer"
              >
                {t.serviceCta}
                <PrimeIcon name="pi-arrow-up-right" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Archive({ t, items }) {
  return (
    <section className="section archive" id="archive" data-reveal>
      <div className="archive-heading">
        <div>
          <p className="section-label">{t.archiveLabel}</p>
          <h2>{t.archiveTitle}</h2>
        </div>
        <p>{t.archiveText}</p>
      </div>
      <div className="archive-grid">
        {items.map(([number, title, text, href, icon]) => (
          <a className="archive-card" href={href} target="_blank" rel="noreferrer" key={href}>
            <span className="archive-card-meta"><PrimeIcon name={icon} />{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <strong>{t.archiveCta}<PrimeIcon name="pi-arrow-up-right" /></strong>
          </a>
        ))}
      </div>
    </section>
  );
}

function AiToolkit({ t, items }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];

  return (
    <section className="section ai-toolkit" id="ai-stack" data-reveal>
      <div className="ai-toolkit-heading">
        <div>
          <p className="section-label">{t.aiLabel}</p>
          <h2><AccentText text={t.aiTitle} terms={t.accentTerms} /></h2>
        </div>
        <p>{t.aiText}</p>
      </div>
      <div className="ai-toolkit-shell">
        <div className="ai-toolkit-tabs" role="tablist" aria-label={t.aiTabsLabel}>
          {items.map((item, index) => (
            <button
              className={activeIndex === index ? "is-active" : ""}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              key={item.title}
            >
              <PrimeIcon name={item.icon} />
              <span>{item.title}</span>
              <PrimeIcon name="pi-arrow-right" className="ai-tab-arrow" />
            </button>
          ))}
        </div>
        <article className="ai-toolkit-panel" role="tabpanel" key={active.title}>
          <span className="ai-panel-index">0{activeIndex + 1}</span>
          <PrimeIcon name={active.icon} className="ai-panel-icon" />
          <h3>{active.title}</h3>
          <p>{active.text}</p>
          <div className="ai-tool-chips">
            {active.tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
          <div className="ai-result">
            <span>{t.aiResultLabel}</span>
            <strong>{active.result}</strong>
          </div>
        </article>
      </div>
    </section>
  );
}

function Process({ t, items }) {
  return (
    <section className="section process" id="process" data-reveal>
      <p className="section-label">{t.processLabel}</p>
      <h2><AccentText text={t.processTitle} terms={t.accentTerms} /></h2>
      <div className="process-grid">
        {items.map(([number, title, text], index) => (
          <div key={title}>
            <div className="process-step-meta">
              <span className="process-step-icon">
                <PrimeIcon name={processIcons[index] || "pi-check-circle"} />
              </span>
              <span className="process-step-number">{number}</span>
            </div>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Manifesto({ t }) {
  return (
    <section className="section manifesto" data-reveal>
      <p><AccentText text={t.manifesto} terms={t.accentTerms} /></p>
    </section>
  );
}

function Contact({ t }) {
  const [briefIndex, setBriefIndex] = useState(0);

  return (
    <section className="section contact" id="contact" data-reveal>
      <div className="contact-intro">
        <p className="section-label">{t.contactLabel}</p>
        <h2><AccentText text={t.contactTitle} terms={t.accentTerms} /></h2>
        <div className="contact-links">
          <p>{t.socialLabel}</p>
          <a href="mailto:sergiys1997@gmail.com"><PrimeIcon name="pi-envelope" /><span><strong>Email</strong><small>sergiys1997@gmail.com</small></span></a>
          {socialLinks.map(([label, handle, href, icon]) => (
            <a href={href} target="_blank" rel="noreferrer" key={href}>
              <PrimeIcon name={icon} />
              <span><strong>{label}</strong><small>{handle}</small></span>
            </a>
          ))}
        </div>
      </div>
      <div className="contact-card">
        <p>{t.contactText}</p>
        <div className="contact-brief">
          <span>{t.briefLabel}</span>
          <strong>{t.briefTitle}</strong>
          <div className="contact-options" aria-label={t.briefLabel}>
            {t.briefOptions.map((option, index) => (
              <button
                className={briefIndex === index ? "is-active" : ""}
                type="button"
                aria-pressed={briefIndex === index}
                onClick={() => setBriefIndex(index)}
                key={option}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="contact-option-description" aria-live="polite" key={briefIndex}>
            {t.briefDescriptions[briefIndex]}
          </p>
        </div>
        <a className="button button-light" href={buildTelegramUrl(t.briefMessages[briefIndex])} target="_blank" rel="noreferrer">
          <PrimeIcon name="pi-send" />
          {t.contactCta}
        </a>
      </div>
    </section>
  );
}

function CaseFooterCta({ t }) {
  return (
    <section className="case-footer-cta" data-reveal>
      <a className="case-footer-back" href="/projects" data-gallery-back>
        <PrimeIcon name="pi-arrow-left" />
        {t.caseBack}
      </a>
      <div>
        <p className="section-label">{t.caseFooterEyebrow}</p>
        <h2>{t.caseFooterTitle}</h2>
        <p>{t.caseFooterText}</p>
      </div>
      <a
        className="button button-light"
        href={buildTelegramUrl(t.caseFooterTitle)}
        target="_blank"
        rel="noreferrer"
      >
        <PrimeIcon name="pi-send" />
        {t.caseFooterCta}
      </a>
    </section>
  );
}

export default App;
