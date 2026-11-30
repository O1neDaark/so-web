export const telegram = 'https://t.me/Sergey_Designer';
export const channel = 'https://t.me/soc_blog';
export const store = 'https://www.rustore.ru/catalog/app/app.lingoslide';
export const messageLink = (text) => `${telegram}?text=${encodeURIComponent(text)}`;
export const content = {
  ru: {
    brand: ['Серёга —', 'есть идея!'], name: 'Сергей Остаев', nav: ['Проекты', 'Подход', 'Обо мне', 'Резюме', 'Вместе'], menu: 'Открыть меню', close: 'Закрыть меню', skip: 'К содержанию',
    idea: 'Есть идея?', see: 'Смотреть проекты', discuss: 'Обсудить сотрудничество', back: 'Все проекты', read: 'Открыть кейс',
    hero: ['Создаю', 'цифровые продукты'], lead: 'Я Сергей Остаев. Беру на себя путь от идеи до запуска.',
    intro: 'Выпускаю свои приложения и веду командные проекты. Разбираю задачу, проектирую интерфейсы и координирую работу команды до релиза.',
    note: 'Давай сделаем\nчто-нибудь настоящее.', portrait: 'Сергей Остаев',
    proof: [['9+', 'продуктов и сервисов'], ['5', 'специалистов в команде'], ['IT Camp ’25', 'проект для «Газпром нефти»']],
    nowTitle: 'Открытая мастерская', nowText: 'Здесь собраны эксперименты: от первых идей до прототипов.',
    nowRows: [
      {name:'Scooter Game',desc:'Эксперимент с игровой механикой',status:'BUILDING',detail:'Собираю 2D-игру про самокат. Исследую, как превратить простое действие в интересный игровой цикл.',icon:'bolt'},
      {name:'Личные финансы',desc:'Ищу удобный способ понимать свои деньги',status:'EXPLORING',detail:'Проверяю идею помощника для личных финансов. Сейчас — вопросы, сценарии и поиск полезного первого шага.',icon:'wallet'},
      {name:'AiZooFamily',desc:'Вселенная персонажей · 30 000+ показов',status:'PAUSED',detail:'Проект сейчас на паузе, но Pinterest продолжает приносить не менее 30 000 показов. Я создавал персонажей, визуальную вселенную и контент-систему, а затем остановил активное производство, когда оно стало забирать слишком много ресурсов.',href:'https://pinterest.com/AiZooFamily/',external:true,icon:'pause'}
    ],
    processTitle: 'Как я работаю',
    processIntro: 'Разбираю задачу, выбираю первый сценарий и проверяю, как он работает в продукте.',
    steps: [
      { title: 'Разбираю реальный процесс', text: 'Начинаю с того, как люди работают сегодня: кто принимает решения, где возникают сбои и какие исключения нельзя потерять. Так разложил сложный процесс на роли, смены и статусы.', example: 'Кейс Enterprise Automation', href: '/case/enterprise' },
      { title: 'Делаю следующий шаг понятным', text: 'В LingoSlide на главном экране видно, что делать дальше: продолжить урок или повторить слова. Сначала проверяю этот сценарий, потом берусь за остальные экраны.', example: 'Кейс LingoSlide', href: '/case/lingoslide' },
      { title: 'Использую ИИ и проверяю результат', text: 'ИИ помогает мне быстрее собирать и проверять прототипы. Решения и критерии проверки задаю сам. Когда ИИ отвечает пользователю, как в RAG Platform, показываю источники, чтобы ответ можно было проверить.', example: 'Кейс RAG Platform', href: '/case/rag' },
      { title: 'Готовлю выпуск и проверяю продукт', text: 'Перед релизом прохожу ключевые сценарии в работающем продукте. В LingoSlide Mini App проверяю, что читатель может закрыть книгу, вернуться к ней и найти сохранённые слова.', example: 'Кейс LingoSlide Mini App', href: '/case/lingoslide-books' },
    ],
    workTitle:'Избранные кейсы', workText:'Корпоративные системы, продуктовые концепции и промышленная диагностика', archive:'Дизайн-архив',
    projects:[
      {id:'enterprise',tag:'BIG TECH / TELECOM · NDA / LEADERSHIP',ndaLabel:'АНОНИМИЗИРОВАНО ПОД NDA',title:'Из сложного процесса — в понятную систему.',name:'Enterprise Automation',desc:'Роли, сценарии и автоматизация внутренних процессов. От разбора задачи до работы с командой внедрения.'},
      {id:'rag',tag:'BIG TECH / TELECOM · NDA / AI / KNOWLEDGE',ndaLabel:'АНОНИМИЗИРОВАНО ПОД NDA',title:'Знания компании, с которыми можно говорить.',name:'RAG Platform',desc:'Поиск по базе знаний компании: ответы на вопросы со ссылками на источники.'},
      {id:'igms',tag:'PRODUCT / CONCEPT',title:'Весь контекст. Один диалог.',name:'iGMS',desc:'Концепция единого рабочего окна для управления недвижимостью: переписка, бронирования и подсказки от ИИ.'},
      {id:'diagnostics',tag:'INDUSTRIAL AI / IT CAMP 2025',title:'Разобраться в сложном. Успеть собрать.',name:'AI Diagnostics',desc:'Продуктовое решение для промышленной диагностики на IT Camp в Сириусе.'}
    ],
    storyLabel:'СВОЙ ПРОДУКТ / LINGOSLIDE', storyTitle:'Я продумал продукт.\nИ довёл его до релиза.', storyText:'От личной задачи до LingoSlide 1.1.0: продуктовая концепция, образовательная система, все пользовательские сценарии, UX/UI, локализация и контроль качества.', storyCta:'Разобрать весь кейс', storyFacts:[['34 дня','до второй версии'],['16','языковых направлений'],['240 / 240','тестов прошли']],
    aboutTitle:'Обо мне', aboutLead:'Я пришёл к созданию продуктов через поддержку, внутренние сервисы и автоматизацию.',
    aboutText:[
      'В «Честном знаке» разбирал обращения и ошибки продукта. В X5 Tech работал с внутренними сервисами и помогал техническим командам понять, где у пользователей возникали проблемы.',
      'В Ростелеком ИТ проектировал системы автоматизации и корпоративные продукты с ИИ, координировал команду из пяти специалистов. В LingoSlide и LingoSlide Mini App прошёл путь от идеи и учебных сценариев до выпуска приложений.',
    ], resume:'Посмотреть резюме', cameraAlt:'Сергей Остаев с камерой',
    cvLabel:'05 / РЕЗЮМЕ',cvTitle:'Опыт — в одном файле.',cvText:'Две актуальные версии резюме. Выберите удобный язык и скачайте PDF.',cvRu:'Резюме на русском',cvEn:'CV in English',cvPages:'страницы',cvMore:'Посмотреть опыт на сайте',
    waysLabel:'06 / СДЕЛАЕМ ВМЕСТЕ', waysTitle:'Можно начать\nс одной мысли.', waysText:'Необязательно иметь готовое ТЗ. Расскажи, что хочется изменить, — найдём первый практический шаг.',
    ways:[['Разбор идеи','Есть мысль, но пока нет ясности. Разберём задачу, ограничения и решим, что проверять первым.','Понятный следующий шаг','comments'],['Product Sprint','Нужно увидеть, как идея будет работать. Соберём ключевой сценарий и прототип для проверки.','От задачи до прототипа','bolt'],['Менторство','Есть проект, портфолио или желание запустить своё. Помогу увидеть точки роста и составить план.','Обратная связь и движение','users'],['Партнёрство','Ищешь человека, который включится в продукт целиком. Обсудим роли, ценность и совместную работу.','Общее дело','compass']],
    labLabel:'IDEA LAB / ЗАМЕТКИ ПО ПУТИ', labTitle:'Показываю, как получается.', labText:'Идеи, эксперименты, решения и то, что пришлось переделать. Продолжение истории — в Telegram.', labCta:'Заглянуть в мастерскую',
    contactTitle:'Давай обсудим', contactText:'Новый продукт, запуск или роль в команде.', contactCta:'Написать Сергею в Telegram', email:'Написать на почту', location:'Самара. Работаю удалённо.', footer:'От первой мысли до работающего продукта.', top:'Наверх',
    caseLabel:'СОБСТВЕННЫЙ ПРОДУКТ / ANDROID', caseTitle:'LingoSlide — продуктовый дизайн и запуск', caseLead:'Кейс о том, как я продумал продукт, спроектировал учебную логику и все взаимодействия, отрисовал интерфейс и довёл LingoSlide 1.1.0 до релиза.',
    caseSections:[
      ['01 / ОТПРАВНАЯ ТОЧКА','Хотелось регулярно учить слова.','Нам не хватало простого способа увеличивать словарный запас. Задача была конкретной: учить новые слова, отмечать знакомые и возвращаться к сложным. Отсюда выросла идея отдельного тренажёра.'],
      ['02 / ПРОДУКТОВАЯ ЛОГИКА','Небольшое действие. Понятный прогресс.','В основе — 5000 слов от A1 до C1, карточки с переводом и примерами, отметки «знаю / не знаю». Сложные слова возвращаются на повторение, а дополнительные режимы помогают менять темп практики.'],
      ['03 / МОЯ РОЛЬ','Собрать весь путь, а не один экран.','Я отвечал за идею, продуктовую логику, UX, визуальное направление и организацию разработки с AI. Дальше — проверка сценариев, подготовка Android-релиза и публикация. Решения по продукту оставались за мной; AI помогал их реализовать.'],
      ['04 / AI В ПРОЦЕССЕ','Использовать инструмент там, где он полезен.','Codex помогал с разработкой и процессом локализации: интерфейсными строками, словарём и согласованностью изменений. Важная часть работы — проверять результат в приложении и возвращаться к ошибкам.'],
      ['05 / ЗАПУСК','Пройти дальше прототипа.','В RuStore опубликовано Android-приложение: изучение и повторение слов, избранное, Speed Run и сохранение прогресса. Приложением можно пользоваться без обязательной регистрации.'],
      ['06 / ЧТО ДАЛЬШЕ','Улучшать то, чем действительно пользуются.','Следующий этап — собирать обратную связь, проверять сложные места в обучении и постепенно развивать сценарии. Самое ценное в этом проекте — возможность пройти весь путь и отвечать за каждое решение.']
    ], screenshots:'Настоящие экраны приложения из RuStore', next:'Обсудим твой продукт?', imageAlt:'Промоэкран LingoSlide из RuStore',
    statusLabels:{SHIPPED:'Запущен',BUILDING:'В разработке',EXPLORING:'Исследую',PAUSED:'На паузе'},
  },
  en: {
    brand:['Sergey —','got an idea!'], name:'Sergey Ostaev',nav:['Projects','Approach','About','CV','Work together'],menu:'Open menu',close:'Close menu',skip:'Skip to content',idea:'Got an idea?',see:'Explore projects',discuss:'Discuss a project',back:'All projects',read:'Read the story',
    hero:['I build','digital products'],lead:'I’m Sergey Ostaev. I take products from idea to launch.',intro:'I ship my own apps and lead team projects. I define what to build, design how it works and coordinate the team through release.',note:'Let’s make\nsomething real.',portrait:'Sergey Ostaev',
    proof:[['9+','products and services'],['5','specialists coordinated'],['IT Camp ’25','project for Gazprom Neft']],
    nowTitle:'Open workshop',nowText:'Experiments at different stages, from early ideas to prototypes.',
    nowRows:[
      {name:'Scooter Game',desc:'An experiment with game mechanics',status:'BUILDING',detail:'Building a 2D scooter game. Exploring how a simple action becomes a compelling gameplay loop.',icon:'bolt'},
      {name:'Personal Finance',desc:'A clearer way to understand money',status:'EXPLORING',detail:'Exploring a personal finance assistant. Right now: questions, scenarios and a useful first step.',icon:'wallet'},
      {name:'AiZooFamily',desc:'Character universe · 30K+ impressions',status:'PAUSED',detail:'The project is currently paused, but Pinterest still generates at least 30K impressions. I built the characters, visual universe and content system, then paused active production when the resource cost became too high.',href:'https://pinterest.com/AiZooFamily/',external:true,icon:'pause'}
    ],
    processTitle:'How I work',
    processIntro:'I define the problem, pick the first workflow to build and test it in the working product.',
    steps:[
      { title:'Understand how the work happens', text:'I start with how people work today: who makes decisions, where things break and which exceptions matter. That’s how I mapped a complex process into roles, shifts and statuses.', example:'Enterprise Automation case study', href:'/case/enterprise' },
      { title:'Make the next step clear', text:'The LingoSlide home screen shows learners whether to continue a lesson or review words. I check that core workflow before expanding to the other screens.', example:'LingoSlide case study', href:'/case/lingoslide' },
      { title:'Use AI and verify the result', text:'AI helps me prototype and test ideas faster. I make the decisions and set the acceptance criteria. When AI answers a user, as in RAG Platform, I show the sources so people can check the answer.', example:'RAG Platform case study', href:'/case/rag' },
      { title:'Prepare and check the release', text:'Before shipping, I run through key workflows in the working product. In LingoSlide Mini App, I check that readers can close a book, pick it up again and find their saved words.', example:'LingoSlide Mini App case study', href:'/case/lingoslide-books' },
    ],
    workTitle:'Selected work',workText:'Enterprise systems, product concepts and industrial diagnostics',archive:'Design archive',
    projects:[
      {id:'enterprise',tag:'BIG TECH / TELECOM · NDA / LEADERSHIP',ndaLabel:'ANONYMIZED UNDER NDA',title:'Complex processes. Clear systems.',name:'Enterprise Automation',desc:'Roles, scenarios and internal automation. From understanding the problem to collaborating with the delivery team.'},
      {id:'rag',tag:'BIG TECH / TELECOM · NDA / AI / KNOWLEDGE',ndaLabel:'ANONYMIZED UNDER NDA',title:'Company knowledge you can talk to.',name:'RAG Platform',desc:'Enterprise knowledge search that answers questions and links to its sources.'},
      {id:'igms',tag:'PRODUCT / CONCEPT',title:'Every detail. One conversation.',name:'iGMS',desc:'A unified inbox concept for property management. Messages, bookings and AI assistance.'},
      {id:'diagnostics',tag:'INDUSTRIAL AI / IT CAMP 2025',title:'Understand complexity. Build quickly.',name:'AI Diagnostics',desc:'An industrial diagnostics product solution developed at IT Camp in Sirius.'}
    ],
    storyLabel:'OWN PRODUCT / LINGOSLIDE',storyTitle:'I designed the product.\nThen I shipped it.',storyText:'From a personal need to LingoSlide 1.1.0: product concept, learning system, every user flow, UX/UI, localization and release quality.',storyCta:'Explore the full case',storyFacts:[['34 days','to version two'],['16','language tracks'],['240 / 240','tests passed']],
    aboutTitle:'About me',aboutLead:'I came to product work through support, internal tools and automation.',
    aboutText:[
      'At Chestny Znak, I investigated user reports and product bugs. At X5 Tech, I worked on internal tools and helped engineering teams see where users were getting stuck.',
      'At Rostelecom IT, I designed automation systems and enterprise AI products and coordinated a team of five specialists. With LingoSlide and LingoSlide Mini App, I took the idea and learning flows all the way to release.',
    ],resume:'View my CV',cameraAlt:'Sergey Ostaev holding a camera',
    cvLabel:'05 / CV',cvTitle:'The experience, in one file.',cvText:'Two current versions of my CV. Choose your language and download the PDF.',cvRu:'Резюме на русском',cvEn:'CV in English',cvPages:'pages',cvMore:'Explore my experience online',
    waysLabel:'06 / WORK TOGETHER',waysTitle:'One thought\nis a good start.',waysText:'You don’t need a finished brief. Tell me what you want to change, and we’ll find a practical first step.',ways:[['Idea review','An idea without a clear direction? We’ll explore the problem, constraints and what to test first.','A clear next step','comments'],['Product Sprint','See how your idea could work. We’ll build the core scenario and a prototype to test.','From problem to prototype','bolt'],['Mentoring','A project, a portfolio or the ambition to launch something. I’ll help identify opportunities and make a plan.','Feedback and progress','users'],['Partnership','Looking for someone to get involved across the product? Let’s discuss roles, value and working together.','Something we build together','compass']],
    labLabel:'IDEA LAB / NOTES ALONG THE WAY',labTitle:'Sharing the making of it.',labText:'Ideas, experiments, decisions and things I had to rethink. Follow the story on Telegram.',labCta:'Visit the workshop',contactTitle:'Let’s talk',contactText:'A new product, a launch or a role on your team.',contactCta:'Message Sergey on Telegram',email:'Send an email',location:'Samara. Working remotely.',footer:'From a first thought to a working product.',top:'Back to top',
    caseLabel:'OWN PRODUCT / ANDROID',caseTitle:'LingoSlide — product design and launch',caseLead:'A case study of how I defined the product, designed its learning logic and every interaction, created the interface and took LingoSlide 1.1.0 through release.',
    caseSections:[['01 / THE START','We wanted to learn words consistently.','We needed a simple way to grow our vocabulary: learn new words, mark familiar ones and return to difficult ones. That specific need became the starting point for a dedicated trainer.'],['02 / PRODUCT LOGIC','A small action. Visible progress.','The core includes 5,000 words across A1–C1, flashcards with translations and examples, and “know / don’t know” actions. Difficult words return for review; extra practice modes change the pace.'],['03 / MY ROLE','Build the whole journey.','I owned the idea, product logic, UX, visual direction and coordination of AI-assisted development. Then came scenario checks, Android release preparation and publishing. I made product decisions; AI helped implement them.'],['04 / AI IN THE PROCESS','Use the tool where it helps.','Codex supported development and localization workflows: interface strings, vocabulary and consistent changes. An essential part was checking the results in the app and fixing mistakes.'],['05 / RELEASE','Beyond the prototype.','The Android app is published on RuStore with word learning and review, favourites, Speed Run and saved progress. It can be used without mandatory registration.'],['06 / WHAT’S NEXT','Improve what people actually use.','The next step is gathering feedback, finding friction in learning and developing useful scenarios. The value of this project is owning the whole journey and every decision along the way.']],screenshots:'Actual app promotional screens from RuStore',next:'Let’s talk about your product.',imageAlt:'LingoSlide promotional screen from RuStore',statusLabels:{SHIPPED:'Launched',BUILDING:'In development',EXPLORING:'Exploring',PAUSED:'Paused'}
  }
};
