import React, { useState, useRef, useEffect } from 'react';
import first from '../assets/engineering-club-01.jpg';
import second from '../assets/engineering-club-02.jpg';
import third from '../assets/engineering-club-03.jpg';
import feedback from '../assets/social-feedback.png';


const films = [
  ['-VtU71KIZek','Как ИИ меняет поведение пользователей и принятие решений','How AI changes user behavior and decision-making'],
  ['29VgmG3cNwFxaJTf2C9MKu','Первая встреча Engineering Club','First Engineering Club meetup'],
  ['urmhUGX7M86dK1VWZ7Usp6','Фрагмент встречи','Meetup excerpt'],
  ['a5xU7fcMvYPibAK4dQeA8N','AI Diagnostics · Демо системы','AI Diagnostics · Product demo'],
];

export function Recordings({lang,group,compact=false}) {
  const ru=lang==='ru';
  const [active,setActive]=useState(null);
  const modal=useRef(null);
  useEffect(()=>{
    if(active===null) return;
    const node=modal.current;
    node.showModal();
    node.querySelector('button').focus({preventScroll:true});
    return ()=>node.close();
  },[active]);
  const local=group==='lingo'||group==='landing';
  const indexes=local?[0]:group==='diagnostics'?[3]:group==='club'?[0,1,2]:[0,1,2,3];
  const title=film=>local?(group==='lingo'?'LingoSlide · Telegram demo':'LingoSlide · Website video'):film[ru?1:2];
  const player=active===0?'https://www.youtube.com/embed/':'https://kinescope.io/embed/';
  const direct=active===0?'https://www.youtube.com/watch?v=':'https://kinescope.io/';
  return <section className="pf-films" id={compact?undefined:"recordings"}>
    {compact ? <h3>{ru?'Видео проекта':'Project videos'}</h3> : <h2>{ru?'Выступления и видео':'Talks and videos'}</h2>}
    <div className="pf-playlist">
      {indexes.map(n=><button type="button" aria-haspopup="dialog" key={n} aria-pressed={active===n} onClick={()=>setActive(n===active?null:n)}>
        <span aria-hidden="true">{n===active?'■':'▶'}</span>
        <span>{title(films[n])}<small>{n?'Kinescope':'YouTube'}</small></span>
      </button>)}
    </div>
    {active!==null && <dialog ref={modal} className="pf-screen" aria-label={title(films[active])}
      onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();setActive(null)}}}
      onCancel={e=>{e.preventDefault();e.stopPropagation();setActive(null)}}
      onClick={e=>{if(e.target===modal.current)setActive(null)}}>
      <div className={active===2?"pf-player is-portrait":"pf-player"}>
      {local?<video controls autoPlay playsInline src={'/collection/lingoslide-'+(group==='lingo'?'demo':'site')+'.mp4'} style={{width:'100%',maxHeight:'75dvh'}}/>:<iframe key={active} src={player+films[active][0]+'?autoplay=1'} title={title(films[active])} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}
      <div><a href={direct+films[active][0]} target="_blank" rel="noreferrer">{ru?'Открыть на':'Watch on'} {active?'Kinescope':'YouTube'} ↗</a>
      <button onClick={()=>setActive(null)}>{ru?'Закрыть':'Close'} ×</button></div>
    </div></dialog>}
  </section>;
}

export default function Club({lang}) {
  const ru=lang==='ru';
  const t=(a,b)=>ru?a:b;
  return <main className="pf pf-gallery pf-club" id="main-content" tabIndex={-1}>
    <a href="/projects?category=community" data-gallery-back>← {t('К проектам','Back to projects')}</a>
    <h1>Engineering Club</h1>
    <p>{t('Помог запустить инженерное сообщество в Самаре. С 26 июня по 20 декабря 2026 года был одним из трёх организаторов. Развивал сообщество с нуля, создал визуальный стиль и выступал на встречах. В декабре вышел из состава, чтобы сосредоточиться на собственном проекте.','I helped launch an engineering community in Samara. I co-organize the club, created its visual identity and speak at meetups.')}</p>
    <div className="pf-actions"><a href="#recordings">{t('Смотреть видео','Watch videos')} ↓</a><a href="https://t.me/eClub07" target="_blank" rel="noreferrer">{t('Канал клуба','Club channel')} ↗</a></div>
    <div className="pf-club-photos">{[first,second,third].map((src,n)=><img key={src} src={src} alt={t('Встреча клуба','Club meetup')+' · '+(n+1)}/>)}</div>
    <section className="pf-chapter">
      <div><h2>{t('С чего начинался клуб','How the club started')}</h2>
      <p>{t('Нам хотелось собрать в одном месте людей, которые создают цифровые продукты. На встречах можно показать свою работу, обсудить техническое решение и найти тех, с кем хочется попробовать что-то новое.','We wanted a place for people building digital products to show their work, discuss technical decisions and meet future collaborators.')}</p>
      <p>{t('Я подключился на старте. Вместе с другими организаторами помогал запускать встречи, а на себя взял визуальное оформление клуба — от знака до анонсов в Telegram.','I joined at the start. I helped get the meetups going and took responsibility for the visual identity, from the mark to Telegram announcements.')}</p>
      <a href="https://t.me/eClub07/6" target="_blank" rel="noreferrer">{t('Первые публикации клуба','Early club posts')} ↗</a></div>
      <img src="/showcase/club-shirts.png" alt={t('Футболки с логотипом клуба','Printed club shirts')} loading="lazy"/>
    </section>
    <section className="pf-chapter">
      <div><h2>{t('Один знак для экрана и ткани','One mark for screens and clothing')}</h2>
      <p>{t('В основе логотипа — буква «е» в красном облачке диалога. В маленькой аватарке работает сам знак. На футболке рядом с ним появляется название клуба, а на спине худи — фраза «Больше чем код».','The logo puts a lowercase e inside a red speech bubble. The mark stands alone in a small avatar. The shirts pair it with the club name, while the hoodie carries the phrase “More than code” on the back.')}</p>
      <p>{t('В афишах я оставил те же цвета и крупный заголовок. Сначала читатель видит тему встречи, потом — кто выступает и что можно будет попробовать.','The posters keep the same colors and large type. Readers see the topic first, then the speaker and what they can try.')}</p></div>
      <img src="/showcase/club-merch.png" alt={t('Концепция худи Engineering Club','Engineering Club hoodie concept')} loading="lazy"/>
    </section>
    <section className="pf-chapter">
      <div><h2>{t('Как я запустил приложение с ИИ','How I launched an app with AI')}</h2>
      <p>{t('На встрече клуба я разобрал путь LingoSlide от идеи до работающего приложения. Показал, как без опыта в программировании использовал Codex для разработки и как развернул приложение на сервере.','In my session I walked through LingoSlide from idea to release. I explained how I built it with Codex without a programming background and deployed it to a server.')}</p>
      <p>{t('Вместо того чтобы ограничиваться слайдами, предложил открыть приложение прямо в Telegram. На примере чтения участники могли пройти весь сценарий — выбрать книгу, посмотреть перевод и сохранить слово.','I invited attendees to open the app in Telegram and try the reading flow themselves, from picking a book to checking a translation and saving a word.')}</p>
      <div className="pf-actions"><a href="https://t.me/eClub07/71" target="_blank" rel="noreferrer">{t('Анонс встречи','Event post')} ↗</a><a href="/case/lingoslide-books">{t('Кейс LingoSlide','LingoSlide case study')} →</a></div></div>
      <img src="/showcase/talk.png" alt={t('Афиша выступления Сергея Остаева','Sergey Ostaev’s talk poster')} loading="lazy"/>
    </section>
    <Recordings lang={lang} group="club"/>
    <section className="pf-chapter"><h2>{t('Отзыв после встречи','Feedback after the meetup')}</h2><img src={feedback} alt={t('Сообщение участника встречи','Message from an attendee')} loading="lazy"/></section>
  </main>;
}
