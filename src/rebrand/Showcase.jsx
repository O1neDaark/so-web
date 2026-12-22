import {PostList} from "./Posts";
import React, { useEffect, useRef, useState } from 'react';
import { Recordings } from './Club';
import { booksApp, booksPath } from './featuredProducts';
import { categories, projects, layouts } from './projects';

const areas = [
  ['product','/rebrand/enterprise-nda-interface.png',
    ['Команда и продуктовый дизайн','Team and product design'],
    ['Руковожу командой из более чем семи человек. Распределяю задачи, помогаю новичкам освоиться и планирую развитие сотрудников. Сам проектирую интерфейсы.',
     'I lead a team of more than seven, assign work, onboard new colleagues and guide their growth. I also design interfaces.']],
  ['business','/showcase/volt-banner.png',['Коммерческий дизайн','Client work'],
    ['Создаю фирменный стиль, сайты и графику для бизнеса. Оформляю карточки компаний в 2ГИС и Яндекс Картах.',
     'I design brand identities, websites, graphics and business listings on 2GIS and Yandex Maps.']],
  ['own','/rebrand/lingoslide-device-home.webp',['Свои приложения и ИИ','My apps and AI'],
    ['Показываю, как с помощью ИИ создал и выпустил LingoSlide для Telegram и LingoSlide Word для Android.',
     'How I built and released LingoSlide for Telegram and LingoSlide Word for Android with AI.']],
  ['community','/showcase/club-merch.png',['Сообщества и выступления','Community and talks'],
    ['Помог запустить Engineering Club. Создал фирменный стиль клуба, организую встречи и выступаю на них.',
     'I helped launch Engineering Club, created its visual identity and now organize and speak at meetups.']],
];

export function PortfolioHome({lang}) {
  const ru = lang === 'ru';
  const i = ru ? 0 : 1;
  const all = <a href="/projects">{ru?'Все работы':'All projects'} ↗</a>;
  return <div className="pf" id="top">
    <section className="pf-hero">
      <div>
        <h1>{ru?'Создаю продукты.':'I build products.'}<br/><em>{ru?'Веду команду.':'I lead a team.'}</em></h1>
        <p>{ru?'Я Сергей Остаев. С 2019 года работаю с цифровыми сервисами. Сейчас руковожу направлением автоматизации, проектирую интерфейсы и выпускаю свои приложения.':'I’m Sergey Ostaev. I’ve worked on digital services since 2019. Today I lead automation projects, design interfaces and ship my own apps.'}</p>
        <div className="pf-actions" id="cv">{all}<a href="/resume">{ru?'Смотреть резюме':'View CV'} →</a></div>
      </div>
      <div className="pf-photo"><img src="/rebrand/sergey-portrait.webp" alt={ru?'Сергей Остаев':'Sergey Ostaev'}/><span>{ru?'А что,':'What'}<br/>{ru?'если…':'if…'}</span></div>
    </section>
    <section id="now" className="pf-feature">
      <div><h2>LingoSlide</h2>
        <p>{ru?'Мой проект для изучения английского. Открой историю, посмотри перевод и сохрани новое слово в свой словарь.':'My English learning app. Open a story, check the translation and save a new word to your vocabulary list.'}</p>
        <div className="pf-actions"><a href={booksApp} target="_blank" rel="noreferrer">{ru?'Попробовать':'Try it'} ↗</a><a href={booksPath}>{ru?'Как я его создал':'How I built it'} →</a></div>
      </div>
      <div className="pf-books"><img src="/rebrand/lingoslide-books-mitten.webp" alt="One Red Mitten"/><img src="/rebrand/lingoslide-catalog.webp" alt={ru?'Каталог книг':'Book catalog'}/></div>
    </section>
    <section id="cases">
      <div className="pf-row" id="services"><h2>{ru?'Чем я занимаюсь':'What I do'}</h2>{all}</div>
      <div className="pf-areas" id="process">{areas.map(([id,img,name,desc])=>
        <a key={id} href={'/projects?category='+id+'&view=covers'}>
          <img className={'pf-area-'+id} loading="lazy" src={img} alt=""/>
          <h3>{name[i]}</h3><p>{desc[i]}</p>
        </a>)}</div>
      <a className="pf-index" href="/projects">{ru?'Все работы за 2019–2026 годы':'All work from 2019–2026'} <em>↗</em></a>
    </section>
    <Recordings lang={lang}/>
    <Education lang={lang}/>
    <PostList lang={lang}/>
  </div>;
}

function Details({item,i,close}) {
  const dialog = useRef(null);
  useEffect(()=>{
    const node = dialog.current;
    node.showModal();
    return ()=>node.close();
  },[]);
  return <dialog ref={dialog} className="pf-detail" aria-labelledby="detail-title"
    onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current) close();}}>
    <article>
      <button type="button" className="pf-close" onClick={close} aria-label={i?'Close':'Закрыть'}>×</button>
      <small>{[item.year,...item.tags.map(tag=>categories[tag][i])].filter(Boolean).join(' · ')}</small>
      <h2 id="detail-title">{item.names[i]}</h2><p>{item.description[i]}</p>
      {item.detail && <p>{item.detail[i]}</p>}
      <div className="pf-actions">
        {item.route && <a href={item.route}>{i?'Read case study':'Читать кейс'} →</a>}
        {item.url && <a href={item.url} target="_blank" rel="noreferrer">{item.vk?(i?'2GIS':'2ГИС'):(i?'View project':'Посмотреть проект')} ↗</a>}
        {item.vk && <a href={item.vk} target="_blank" rel="noreferrer">{i?'VK':'ВКонтакте'} ↗</a>}
      </div>
      {item.video && <Recordings lang={i?'en':'ru'} group={item.video} compact/>}
      {item.images.map((src,n)=><img key={src} src={src} alt={item.names[i]+' · '+(n+1)}/>)}
    </article>
  </dialog>;
}

export function Gallery({lang,search,setSearch}) {
  const i = lang==='ru'?0:1;
  const params = new URLSearchParams(search);

  const covers = params.get('view')==='covers';
  const sort = ['asc','desc'].includes(params.get('sort')) ? params.get('sort') : '';
  const expanded = params.get('mode')==='layouts';
  const source = expanded ? layouts : projects;
  const filters = Object.entries(categories).filter(([key])=>key==='all'||source.some(p=>p.tags.includes(key)));
  const category = filters.find(([key])=>key===params.get('category'))?.[0] || 'all';
  const subset = source.filter(p=>category==='all'||p.tags.includes(category));
  const years = [...new Set(subset.map(p=>p.year||'unknown'))];
  const year = years.find(y=>String(y)===params.get('year'));
  const priority = p => p.url ? 2 : p.route ? 1 : 0;
  const visible = subset.filter(p=>!year||(p.year||'unknown')===year)
    .map(p=>{
      if (expanded || !['stationery','packaging','cards','print'].includes(category)) return p;
      const image = layouts.find(l=>l.parent===p.id && l.tags.includes(category))?.images[0];
      return image ? {...p,cover:null,images:[image,...p.images.filter(src=>src!==image)]} : p;
    })
    .sort((a,b)=>{
      const rank=p=>p.rank||(p.id==='word'?1:p.id==='lingo'?2:99);
      if(!sort&&rank(a)!==rank(b))return rank(a)-rank(b);
      if (!sort && priority(a)!==priority(b)) return priority(b)-priority(a);
      if (!a.year || !b.year) return Number(!!b.year)-Number(!!a.year);
      return (sort==='asc'?1:-1)*(a.year-b.year);
    });
  const selected = visible.find(p=>p.id===params.get('project'));
  function link(changes){
    const query=new URLSearchParams(params);
    for(const [key,value] of Object.entries(changes)) value?query.set(key,value):query.delete(key);
    return '/projects'+(query.size?'?'+query:'');
  }
  function change(values){
    history.replaceState(history.state,'',link(values));
    setSearch(location.search);
  }
  function choose(key){
    change({category:key==='all'?null:key,year:null});
  }
  return <main className="pf pf-gallery" id="main-content" tabIndex={-1}>
    <a href="/">← {i?'Home':'На главную'}</a>
    <h1>{i?'All projects':'Все работы'}</h1>
    <div className="pf-modes">
      <button aria-pressed={!expanded} onClick={()=>change({mode:null,year:null})}>{i?'Projects':'Проекты'}</button>
      <button aria-pressed={expanded} onClick={()=>change({mode:'layouts',year:null,category:layouts.some(p=>p.tags.includes(category))?category:null})}>{i?'All designs':'Все макеты'}</button>
    </div>
    <div className="pf-filters">{filters.map(([key,label])=>
      <button key={key} aria-pressed={category===key} onClick={()=>choose(key)}>{label[i]}</button>)}</div>
    <select className="pf-category" aria-label={i?'Category':'Категория'} value={category} onChange={e=>choose(e.target.value)}>
      {filters.map(([key,label])=><option key={key} value={key}>{key==='all'?(i?'All categories':'Все категории'):label[i]}</option>)}
    </select>
    <div className="pf-tools">
      <strong aria-live="polite">{expanded?(i?'Designs':'Макетов'):(i?'Projects':'Проектов')} · {visible.length}</strong>
      <select aria-label={i?'Year':'Год'} value={year||''} onChange={e=>change({year:e.target.value})}>
        <option value="">{i?'All years':'Все годы'}</option>
        {years.map(y=><option key={y} value={y}>{y==='unknown'?(i?'Undated':'Без даты'):y}</option>)}
      </select>
      <select aria-label={i?'Order':'Порядок'} value={sort} onChange={e=>change({sort:e.target.value})}>
        <option value="">{i?'Links first':'Сначала со ссылками'}</option><option value="asc">{i?'Oldest first':'Сначала старые'}</option><option value="desc">{i?'Newest first':'Сначала новые'}</option>
      </select>
      <button onClick={()=>change({view:covers?null:'covers'})}>{covers?(i?'Show descriptions':'С описаниями'):(i?'Covers only':'Только обложки')}</button>
    </div>
    <div className="pf-grid">{visible.map((p,index)=>
      <article key={p.id} className="pf-card">
      <a href={p.images.length||p.icon?link({project:p.id}):p.route} aria-label={p.names[i]}>
        <div className={'pf-cover '+(p.cover?'':'pf-framed')} style={{background:p.tone}}>
          {p.icon ? <span className="pf-study"><i className={'pi pi-'+p.icon} aria-hidden="true"/>{p.names[i]}</span> : <img src={p.cover||p.images[0]} loading={index<3?"eager":"lazy"} alt=""/>}
        </div>
        <h3>{p.names[i]}</h3>
        {!covers&&<p>{p.year&&<b>{p.year} · </b>}{p.description[i]}</p>}
      </a>
      {(p.url||p.video) && <div className="pf-links">{p.url && <a className="pf-live" href={p.url} target="_blank" rel="noreferrer"
        aria-label={(i?'Open external project link for ':'Открыть внешний проект ')+p.names[i]}>
        {p.vk?(i?'2GIS':'2ГИС'):(i?'Open project':'Открыть проект')} ↗
      </a>}{p.video && <a className="pf-live" href={link({project:p.id})}>▶ {i?"Watch video":"Смотреть видео"}</a>}{p.vk && <a className="pf-live" href={p.vk} target="_blank" rel="noreferrer">{i?'VK':'ВКонтакте'} ↗</a>}</div>}
      </article>)}</div>
    {selected&&<Details item={selected} i={i} close={()=>history.state?.detail?history.back():change({project:null})}/>}
  </main>;
}

const courses = [
  [2025,'Сириус','Sirius','Передовые ИТ-технологии · 80 часов','Advanced IT technologies · 80 hours'],
  [2024,'OTUS','OTUS','Системный аналитик. Basic · 172 ак. часа','Systems Analyst. Basic · 172 academic hours'],
  [2022,'Digital Art Club','Digital Art Club','Основы 3D Blender','3D Blender fundamentals','blender'],
  [2021,'Логомашина','Logomachine','Марафон по фирменному стилю','Brand identity workshop','logomachine'],
  [2021,'DISKILL','DISKILL','Logo Start · 18 часов','Logo Start · 18 hours','logo'],
  [2021,'DISKILL','DISKILL','Illustration Start · 18 часов','Illustration Start · 18 hours','illustration'],
];
function Education({lang}) {
  const ru=lang==='ru';
  const [certificate,setCertificate]=useState(null);
  const preview=useRef(null);
  useEffect(()=>{if(certificate)preview.current.showModal()},[certificate]);
  return <section id="about" className="pf-education">
    <h2>{ru?'Обо мне':'About me'}</h2>
    <p>{ru?'В работе мне важны две вещи — создавать что-то своё и помогать другим расти. В команде я разбираю с коллегами их решения, с 26 июня по 20 декабря 2026 года был одним из трёх организаторов Engineering Club. Помог развить сообщество с нуля и наладить встречи. Затем вышел из состава, чтобы сосредоточиться на собственном проекте.':'I care about making things and helping people grow. I review design decisions with my team and share lessons from my own projects at Engineering Club meetups.'}</p>
    <h3>{ru?'Обучение и сертификаты':'Training and certificates'}</h3>
    {courses.map(([year,school,en,title,english,file])=><div className="pf-course" key={title}>
      <time>{year}</time><strong>{ru?title:english}</strong><span>{ru?school:en}</span>
      {file?<button onClick={()=>setCertificate(file)}>{ru?'Сертификат':'Certificate'} ↗</button>:<span>{ru?'Повышение квалификации':'Professional development'}</span>}
    </div>)}
    {certificate&&<dialog ref={preview} className="pf-detail" onCancel={()=>setCertificate(null)} onClick={e=>{if(e.target===preview.current)setCertificate(null)}}><article><button className="pf-close" onClick={()=>setCertificate(null)}>×</button><img src={'/collection/course-'+certificate+'.webp'} alt="Certificate"/></article></dialog>}
  </section>;
}
