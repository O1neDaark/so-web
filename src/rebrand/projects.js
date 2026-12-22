import { booksApp, googlePlay } from './featuredProducts';
import { content } from './content';
import { archivePages } from '../archiveData';
import igms from '../assets/igms-cover.png';


export const categories = {
  all: ['Все', 'All'], own: ['Мои продукты', 'My products'], ux: ['UX/UI', 'UX/UI'],
  product: ['Продуктовый дизайн', 'Product design'], business: ['Коммерция', 'Client work'],
  identity: ['Айдентика', 'Identity'], ai: ['ИИ', 'AI'], community: ['Сообщества', 'Community'],
  web: ['Сайты', 'Web'], social: ['Соцсети', 'Social media'], print: ['Полиграфия', 'Print'],
  presentation: ['Презентации','Presentations'], stationery: ['Визитки','Business cards'], packaging: ['Упаковка','Packaging'], lab: ['Эксперименты','Experiments'],
  cards: ['Карточки товаров', 'Product cards'],
};

const live = archivePages.studio.ru.realCases;
const entries = [];
function project(id, names, tags, files, description, options = {}) {
  const images = files ? files.split(' ').map(file => '/archive-assets/' + file + '.jpg') : [];
  entries.push({ id, names: typeof names === 'string' ? [names,names] : names,
    tags: tags.split(' '), images, description, ...options });
}

project('balance',['Доктор баланс','Doctor Balance'],'business identity','real/doctor-balance logos/03',
  ['Логотип и упаковка для магазина БАДов. Оформление компании в Яндекс Картах.','Logo, packaging and a Yandex Maps business listing.'],{url:live[4].href});
project('coffee',['Кофейный сервис','Coffee service'],'business social cards','real/coffee-service cards/06',
  ['Оформление группы ВКонтакте и карточки услуг для Авито.','Community branding and a repair service card for a coffee machine workshop.'],{url:live[0].href});
project('lang','Lang.expert','business web ux','web/08 web/01 web/06',
  ['Главная страница и мобильная версия образовательной платформы.','Desktop and mobile layouts for a language learning platform.']);
project('enterprise','Enterprise Automation','product ux','',
  ['Роли, смены и статусы в одной системе. Управление командой и UX/UI.','Roles, shifts and statuses in one system. Team coordination and UX/UI.'],{route:'/case/enterprise'});
project('rag','RAG Platform','product ux ai','',
  ['Поиск по корпоративным знаниям с проверкой источников.','Enterprise search with source verification.'],{route:'/case/rag'});
project('diagnostics','AI Diagnostics','product ux ai print','print/04 print/06 print/07',
  ['Интерфейс промышленной диагностики и буклет для IT Camp в Сириусе.','Industrial diagnostics interface and brochure for IT Camp in Sirius.'],{year:2025,route:'/case/diagnostics',video:'diagnostics'});
project('club','Engineering Club','community identity social ai','',
  ['Соорганизатор, дизайнер и спикер. От запуска клуба и первых футболок до встречи о создании приложения с ИИ.',
   'Co-organizer, designer and speaker. From launching the club and designing its first shirts to a talk about building an app with AI.'],
  {route:'/case/social',url:'https://t.me/eClub07',rank:3,video:'club',images:['/showcase/club-merch.png','/showcase/talk.png','/showcase/club-shirts.png']});
project('word','LingoSlide Word','own product ux ai','',
  ['Android-приложение для изучения и повторения английских слов.','Android app for learning and reviewing English vocabulary.'],{url:googlePlay,route:'/case/lingoslide',year:2026});
project('lingo','LingoSlide','own product ux ai','',
  ['Английский через истории, упражнения и личный словарь.','English through stories, exercises and a personal vocabulary list.'],{url:booksApp,video:'lingo',detail:['Задача — сделать английское чтение доступным в Telegram. Я спроектировал библиотеку, читалку с переводом и сохранением слов, упражнения и личный словарь. Собрал приложение с помощью ИИ и выпустил работающий продукт. Результат можно попробовать прямо в Telegram.','I designed and released a Telegram reading app with a library, translation, word saving, exercises and personal vocabulary.'],route:'/case/lingoslide-books',year:2026});
project('volt','14 Вольт','business identity social','',
  ['Оформление автосервиса в 2ГИС и ВКонтакте. Обложки, истории и карточки услуг.','Covers, stories and service cards for a repair shop on 2GIS and VK.'],
  {rank:4,images:['/showcase/volt-banner.png','/showcase/volt.png','/archive-assets/real/generator-repair.jpg'],vk:live[2].href,url:'https://2gis.ru/samara/firm/70000001100529554'});
project('flexi','Flexi · Taxi Aggregator','ux product identity','flexi/08 flexi/02 flexi/03 flexi/07 flexi/12 flexi/13 real/taxi-aggregator',
  ['Концепция приложения для заказа такси. Проработал выбор поездки, состояния интерфейса и фирменный стиль.','Ride booking app concept covering ride selection, interface states and brand identity.'],{rank:5,year:2026,url:live[1].href});
const prepared = new Set(entries.map(p=>p.id));
project('igms','iGMS','ux product ai','',['Переписка, бронирования и подсказки для оператора в одном окне.','Guest messages, bookings and AI suggestions in one workspace.'],{images:[igms],route:'/case/igms'});
project('landing',['Сайт LingoSlide','LingoSlide website'],'own web ux','',
  ['Лендинг для знакомства с приложениями и выбора платформы.','Product landing page with platform selection.'],{video:'landing',images:['/rebrand/lingoslide-landing.webp'],url:'https://lingoslide.vercel.app/',year:2026});
project('starter',['Ремонт генераторов','Alternator repair'],'business cards','cards/08 cards/12',
  ['Карточки услуг по ремонту стартеров и генераторов.','Service cards for starter and alternator repairs.']);
project('fitness',['Фитнес-инструктор','Fitness coach'],'business social','real/fitness-trainer',
  ['Обложка и оформление сообщества персонального тренера.','Cover and community graphics for a personal trainer.'],{url:live[3].href});
project('sup','SUPSURF','business web ux','web/02 web/10',['Лендинг, каталог и контактные блоки сервиса проката.','Rental landing page, catalog and contact sections.']);
project('lunara','Lunara','business web ux','web/04 web/07',['Тёмная палитра и последовательность экранов для сайта.','Dark visual identity and website layout.']);

const experiments = [
  ['scooter','car','В разработке','In development'],
  ['finance','wallet','Исследование','Research'],
  ['zoo','palette','На паузе','Paused'],
];
experiments.forEach(([id,icon,ru,en],index)=>{
  const a=content.ru.nowRows[index], b=content.en.nowRows[index];
  project(id,[a.name,b.name],id==='zoo'?'own lab social':'own lab','',
    [ru+' · '+a.desc,en+' · '+b.desc],{icon,detail:[a.detail,b.detail],url:a.href});
});

const collection = file => '/collection/'+file+'.webp';
function archived(id,names,tags,description,assets){
  project(id,names,tags,'',description,{
    images:assets.map(([file])=>collection(file)),captions:assets.map(([,ru,en])=>[ru,en])
  });
}
archived('eng-ai','Eng AI','ux product ai',
  ['Два экрана языкового приложения. На первом знакомлю с форматом занятий, на втором предлагаю выбрать виртуального преподавателя.',
   'Two screens for a language app, introducing the lesson format and helping learners choose a virtual tutor.'],
  [['tutor-home','Приветствие','Welcome'],['tutor-select','Выбор преподавателя','Tutor selection']]);
archived('property',['Размещение недвижимости','Property listings'],'ux product web',
  ['Тестовое задание для Digital Partners Global. Спроектировал форму заявки и два исхода отправки — подтверждение и ошибку с возможностью повторить попытку.',
   'Design exercise for Digital Partners Global. A listing form, confirmation and an error state with a retry option.'],
  [['property-form','Форма заявки','Listing form'],['property-success','Подтверждение','Confirmation'],['property-error','Ошибка','Error state']]);
archived('fish',['Рыбное место','Rybnoye Mesto'],'identity stationery',
  ['Знак с силуэтами рыб на визитке, вывеске, кепке и пакете. На тёмных и светлых поверхностях меняется контраст, а форма знака остаётся узнаваемой.',
   'A fish motif across stationery, signage, apparel and packaging, with contrasting versions for dark and light surfaces.'],
  [['fish-card','Визитка','Business card'],['fish-sign','Вывеска','Sign'],['fish-cap','Кепка','Cap'],['fish-bag','Пакет','Bag']]);
archived('studio','SO Creative','identity stationery',
  ['Личная визитка. На лицевой стороне оставил знак, на обороте разместил QR-коды для перехода к контактам.',
   'Personal stationery with a logo on the front and QR codes for contacts on the back.'],
  [['studio-front','Лицевая сторона','Front'],['studio-back','Оборот','Back']]);
archived('barber','Fisheroni','social identity',
  ['Оформление сообщества барбершопа. Адаптировал горизонтальную обложку для вертикального мобильного формата.',
   'Barbershop community graphics adapted from a wide desktop cover to a vertical mobile layout.'],
  [['barber-wide','Обложка для компьютера','Desktop cover'],['barber-mobile','Мобильная обложка','Mobile cover']]);
archived('street',['Меню стритфуда','Street food menu'],'print',
  ['Широкое меню с разделением на категории. Крупные заголовки и выровненные цены помогают сравнить позиции.',
   'Wide menu with distinct sections, large headings and aligned prices for easy comparison.'],
  [['shawarma','Меню','Menu']]);
archived('cafe',['Меню кафе','Café menu'],'print',
  ['Две композиции одного меню. Перестроил расположение блюд и подписей для горизонтального и вертикального форматов.',
   'A menu in two formats, with food photography and captions rearranged for landscape and portrait.'],
  [['cafe-wide','Горизонтальный формат','Landscape'],['cafe-portrait','Вертикальный формат','Portrait']]);

const zoo = entries.find(item=>item.id==='zoo');
zoo.icon=null;
zoo.images=['zoo-driver','zoo-car','zoo-speed'].map(collection);

const groups = {
  logos: ['business identity','Айдентика и применение знака на носителях.','Brand identity and logo applications.'],
  cards: ['business cards','Карточка товара с акцентом на свойства и сценарий использования.','Product visuals highlighting features and use.'],
  cases: ['business social','Оформление сообщества и визуальный стиль публикаций.','Community design and visual direction for posts.'],
  posts: ['business social','Графика для публикаций и сторис в социальных сетях.','Graphics for social media posts and stories.'],
  print: ['business print','Композиция, типографика и подготовка печатного макета.','Composition, typography and print layout.'],
};
const details = {
  logos: ['В центре работы — форма знака и его сочетание со шрифтом. На макете можно рассмотреть пропорции, цвет и характер бренда.', 'The artwork explores how the symbol and type work together through proportion and color.'],
  cards: ['Сначала в кадре считывается сам товар. Текст и графика рядом с ним помогают сравнить характеристики без перехода к длинному описанию.', 'The product takes center stage. Supporting text and graphics make key features easy to scan.'],
  cases: ['Здесь показано, как обложка, графика и типографика работают вместе на странице сообщества.', 'The layout shows how the cover, graphics and typography fit together on a community page.'],
  posts: ['Задача публикации — быстро передать одну мысль в ленте. В макете можно рассмотреть, как расставлены акценты между заголовком и изображением.', 'The post focuses on a single idea in the feed, balancing the headline against the image.'],
  print: ['В печатном формате важен порядок чтения. Крупные элементы задают тему, а более мелкий набор раскрывает детали.', 'The print layout uses scale to guide the reader from the main theme to the supporting details.'],
};
project('print-12','Harmony Fest','business print','print/12 print/01',
  ['Афиша фестиваля и серия печатных материалов в едином стиле.','Festival poster and a matching series of printed materials.']);
project('print-14',['Искусство гармонии и контраста','The art of harmony and contrast'],'business presentation','print/03 print/14',
  ['Дизайн презентации об искусстве. Титульный слайд и композиция с лоджиями Рафаэля в Эрмитаже.','An art presentation featuring a floral opening slide and the Raphael Loggias at the Hermitage.']);
const works = [
  ['logos','01','DOSKI'],['logos','04','ЗАгоры','Zagory'],['logos','06','QuantumFlow'],['logos','07 08','PRAGMATICA'],['logos','14','Cozy Food'],
  ['cards','01','Игрушка для собак','Dog toy'],['cards','02 09','Патчи для глаз','Eye patches'],['cards','04','Автокомпрессор','Air compressor'],['cards','07','SUP board'],
  ['cases','06 02 01','Onyx Bank'],['cases','05','Бренд в соцсетях','Brand on social media'],['cases','07','Редизайн сообщества','Community redesign'],['cases','09','Витрина профиля','Profile design'],['cases','12','Презентация сообщества','Community presentation'],
  ['posts','01 09','Точка отсчёта','Starting point'],['posts','03 06','Кофе с собой','Coffee to go'],['posts','04','Volna & Code'],['posts','07 08','Криптовзгляд','Crypto outlook'],

];
for(const [folder, numbers, ru, en=ru] of works){
  const [tags, intro, english] = groups[folder];
  const files = numbers.split(' ').map(n=>folder+'/'+n);
  project(folder+'-'+files[0].split('/')[1],[ru,en],tags,files.join(' '),[intro,english],{detail:details[folder]});
}
const formats = {
  'logos/08':['stationery','Визитки','Business cards'],
  'logos/01':['stationery','Визитки и пакет','Business cards and bag'],
  'logos/06':['stationery','Визитки и мерч','Business cards and merchandise'],
  'logos/03':['packaging','Упаковка','Packaging'],
  'logos/04':['packaging','Фирменная упаковка','Branded packaging'],
  'logos/07':['identity','Вывеска','Signage'],
  'print/12':['print','Городская афиша','Outdoor poster'],
  'print/01':['print','Печатные материалы','Printed materials'],
  'print/14':['presentation','Лоджии Рафаэля','Raphael Loggias'],
  'print/03':['presentation','Цветочная композиция','Floral composition'],
  'print/04':['print','Буклет IT Camp','IT Camp booklet'],
  'print/06':['print','Обложка буклета','Brochure cover'],
  'print/07':['print','Разворот буклета','Brochure spread'],
  'cards/06':['cards','Ремонт кофемашин','Coffee machine repair'],
  'cards/08':['cards','Ремонт стартеров','Starter repair'],
  'cards/12':['cards','Ремонт генераторов','Alternator repair'],
  'cards/02':['cards','Применение','How to use'],
  'cards/09':['cards','Обложка товара','Product cover'],
  'real/doctor-balance':['identity','Логотип','Logo'],
  'web/08':['web','Главная','Homepage'],
  'web/01':['web','Адаптивная версия','Responsive design'],
  'web/06':['web','Структура сайта','Site structure'],
  'cases/01':['social','Рекламный макет','Campaign visual'],
  'cases/02':['social','Типографика и цвет','Typography and color'],
  'cases/06':['social','Мобильная версия','Mobile presentation'],
};
const formatOf = src=>formats[src.replace('/archive-assets/','').replace('.jpg','')];
export const projects = entries.map((item,index)=>({
  ...item, tags:[...new Set([...item.tags,...item.images.map(src=>formatOf(src)?.[0]).filter(Boolean)])],
  cover: prepared.has(item.id) ? '/showcase/'+item.id+'.png' : null,
  tone: ['#e0e9ce','#ecdbcc','#ded8ee','#d4deef','#cce6dd','#e9d4cf'][index%6],
}));

export const layouts = entries.flatMap((item,index)=>{
  if(item.captions) return item.images.map((src,n)=>({
    ...item, parent:item.id,id:item.id+'-'+n,images:[src],tone:projects[index].tone,
    names:item.names.map((name,i)=>name+' · '+item.captions[n][i]),
    tags:item.id==='fish' && n>0 ? ['identity'] : item.tags
  }));
  const files=item.images.filter(src=>src.startsWith('/archive-assets/'));
  return files.map((src,n)=>{
    const format=formatOf(src);
    const tags=item.tags.filter(tag=>!['cards','print','identity','social'].includes(tag));
    const medium=src.split('/')[2];
    const fallback={logos:'identity',print:'print',cases:'social',posts:'social',cards:'cards',web:'web',flexi:'ux',real:'social'};
    const type=format?.[0]||fallback[medium];
    const label=format?.slice(1)||categories[type];
    const names=item.names.map((name,i)=>files.length===1 ? name : name+' · '+label[i]+(format?'':' '+(n+1)));
    return {...item,url:item.vk || item.url,vk:null,parent:item.id,id:item.id+'-'+n,names,tags:[...new Set([...tags,type])],
      images:[src],tone:projects[index].tone};
  });
});
