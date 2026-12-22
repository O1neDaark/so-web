import React, { useEffect, useRef, useState } from 'react';
import { content, telegram, channel, store, messageLink } from './content';
import { lingoCaseContent, productSite } from './lingoCaseContent';
import { booksApp, booksName, featuredProducts, googlePlay } from './featuredProducts';
import { PortfolioHome } from './Showcase';

export function Icon({ name = 'arrow-up-right' }) {
  return <i className={`pi pi-${name}`} aria-hidden="true" />;
}

function LinkButton({ children, href, secondary = false, external = false, className = '' }) {
  return (
    <a
      className={`rb-button ${secondary ? 'rb-button-secondary' : ''} ${className}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
      <Icon name={external ? 'arrow-up-right' : 'arrow-right'} />
    </a>
  );
}

function Label({ children }) {
  return <p className="rb-label">{children}</p>;
}

export function Brand({ t }) {
  return (
    <a className="rb-brand" href="/#top" aria-label={t.name}>
      <img className="rb-brand-mark" src="/rebrand/brand-mark.png" alt="" width="40" height="40" />
      <span className="rb-brand-copy" aria-hidden="true">
        {t.name}
      </span>
    </a>
  );
}

export function RebrandHeader({ lang, setLang, path }) {
  const t = content[lang];
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const nav = useRef(null);

  useEffect(() => setOpen(false), [path, lang]);
  useEffect(() => {
    if (!open) return undefined;
    nav.current?.querySelector('a')?.focus();
    const escape = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);

  const ids = ['/', '/projects', '/posts', '/#about', '/resume'];
  const labels = lang === 'ru' ? ['Главная','Все работы','Статьи','Обо мне','Резюме'] : ['Home','All projects','Articles','About','CV'];

  return (
    <>
      <a className="rb-skip" href="#main-content">{t.skip}</a>
      <header className="rb-header">
        <Brand t={t} />
        <nav ref={nav} aria-label={lang === 'ru' ? 'Основная навигация' : 'Main navigation'} className={`rb-nav ${open ? 'is-open' : ''}`} id="rb-navigation">
          {labels.map((text, i) => <a href={ids[i]} aria-current={path===ids[i]?"page":undefined} key={text} onClick={() => setOpen(false)}>{text}</a>)}
        </nav>
        <div className="rb-header-actions">
          <div className="rb-language" aria-label={lang === 'ru' ? 'Язык сайта' : 'Site language'}>
            {['ru', 'en'].map((l) => <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} lang={l}>{l.toUpperCase()}</button>)}
          </div>
          <a className="rb-header-cta" href="/#contact">{lang==='ru'?'Связаться':'Contact'}<Icon /></a>
          <button className="rb-menu" ref={button} type="button" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="rb-navigation" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'times' : 'bars'} />
          </button>
        </div>
      </header>
    </>
  );
}

export function RebrandContact({ t }) {
  return <section className="rb-contact" id="contact"><div className="rb-contact-main"><div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><a className="rb-contact-arrow" href={messageLink(t === content.ru ? 'Привет, Сергей! Хочу обсудить сотрудничество.' : 'Hi Sergey! I’d like to discuss working together.')} target="_blank" rel="noreferrer" aria-label={t.contactCta}><Icon name="arrow-up-right" /></a></div><div className="rb-contact-bottom"><a href={telegram} target="_blank" rel="noreferrer">Telegram <Icon /></a><a href="mailto:sergiys1997@gmail.com">{t.email}<Icon name="arrow-up-right" /></a></div></section>;
}

export function RebrandFooter({ lang }) {
  const t = content[lang];
  return <footer className="rb-footer"><Brand t={t} /><div><span>© {new Date().getFullYear()} {t.name}</span><small>{t.footer}</small></div><span>{t.location}</span><a href={channel} target="_blank" rel="noreferrer">Telegram<Icon /></a><a href="/#top" aria-label={t.top}><Icon name="arrow-up" /></a></footer>;
}

export default function RebrandHome({ lang }) {
  const t = content[lang];
  return <main id="main-content" tabIndex={-1} className="rb-home"><PortfolioHome lang={lang} /><RebrandContact t={t} /></main>;
}

export function LingoSlideBooksCase({ lang }) {
  const t = featuredProducts[lang];
  return (
    <main className="rb-case rb-books-case" id="main-content" tabIndex={-1}>
      <a className="rb-text-link rb-back" href="/projects" data-gallery-back><Icon name="arrow-left" />{t.back}</a>
      <section className="rb-books-hero">
        <div className="rb-books-hero-copy">
          <h1 translate="no">{booksName}</h1>
          <p className="rb-featured-platform">{t.books}</p>
          <p>{t.booksText}</p>
          <div className="rb-actions">
            <LinkButton href={booksApp} external>{t.read}</LinkButton>
            <a className="rb-text-link" href={productSite}>{t.site}<Icon /></a>
          </div>
        </div>
        <div className="rb-featured-art">
          <img className="rb-featured-book" src="/rebrand/lingoslide-books-mitten.webp" alt="" width="720" height="1080" />
          <img className="rb-featured-screen" src="/rebrand/lingoslide-catalog.webp" alt={t.libraryAlt} width="589" height="1278" fetchPriority="high" />
        </div>
      </section>
      <section className="rb-books-walkthrough">
        <div>
          <h2>{t.caseTitle}</h2>
          <p>{t.caseIntro}</p>
          <ol>{t.steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
          <a className="rb-text-link" href="/case/lingoslide">LingoSlide Word · Android<Icon name="arrow-right" /></a>
        </div>
        <figure><img src="/rebrand/lingoslide-reader.jpg" alt={t.readerAlt} width="540" height="1170" loading="lazy" /><figcaption>{t.readerAlt}</figcaption></figure>
      </section>
      <RebrandContact t={content[lang]} />
    </main>
  );
}

export function LingoSlideCase({ lang }) {
  const t = content[lang];
  const c = lingoCaseContent[lang];
  return <main className="rb-case rb-lingo-case" id="main-content" tabIndex={-1}>
    <div id="top" /><a className="rb-text-link rb-back" href="/projects" data-gallery-back><Icon name="arrow-left" />{t.back}</a>
    <section className="rb-lingo-hero">
      <div className="rb-lingo-hero-copy"><Label>{c.label}</Label><h1>{c.title}</h1><p>{featuredProducts[lang].android}</p><p>{c.lead}</p><div className="rb-actions"><LinkButton href={productSite} external>{c.site}</LinkButton><a className="rb-text-link" href={store} target="_blank" rel="noreferrer">{c.store}<Icon /></a><a className="rb-text-link" href={googlePlay} target="_blank" rel="noreferrer">Google Play<Icon /></a></div><span className="rb-lingo-release"><span className="rb-live-dot" />{c.status}</span></div>
      <div className="rb-lingo-hero-art"><img className="rb-lingo-cover" src="/rebrand/lingoslide-device-home.webp" alt={t.imageAlt} width="1122" height="1402" fetchPriority="high" /></div>
    </section>
    <section className="rb-lingo-facts" aria-label={c.status}>{c.facts.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}</section>
    <section className="rb-lingo-ownership"><div><Label>{c.ownershipLabel}</Label><h2>{c.ownershipTitle}</h2><p>{c.ownershipText}</p><div className="rb-lingo-roles">{c.roles.map(([name, role, text], i) => <article className={i === 1 ? 'is-codex' : ''} key={name}><span>0{i + 1}</span><small>{name}</small><h3>{role}</h3><p>{text}</p></article>)}</div></div><div className="rb-lingo-scope">{c.scope.map(([title, text], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="rb-case-chapter"><Label>{c.problemLabel}</Label><div><h2>{c.problemTitle}</h2><p>{c.problemText}</p></div></section>
    <section className="rb-case-chapter"><Label>{c.modelLabel}</Label><div><h2>{c.modelTitle}</h2><p>{c.modelText}</p><ol className="rb-lingo-path">{c.modelSteps.map((step, i) => <li key={step}><span>{i + 1}</span>{step}</li>)}</ol></div></section>
    <figure className="rb-case-gallery rb-lingo-gallery"><div>{[['language', 'language'], ['placement', 'placement'], ['path', 'path'], ['grammar', 'grammar']].map(([imageKey, titleKey], i) => <article className="rb-lingo-shot" key={imageKey}><div><img src={`/rebrand/lingoslide-device-${imageKey}.webp`} alt={c.screenNames[titleKey]} loading="lazy" width="1122" height="1402" /></div><p><span>0{i + 1}</span>{c.screenNames[titleKey]}</p></article>)}</div><figcaption>{c.galleryCaption}</figcaption></figure>
    <section className="rb-lingo-feature"><div><Label>{c.designLabel}</Label><h2>{c.designTitle}</h2><p>{c.designText}</p></div><figure><img src="/rebrand/lingoslide-before-after.png" alt={c.designCaption} loading="lazy" width="1600" height="900" /><figcaption>{c.designCaption}</figcaption></figure></section>
    <section className="rb-lingo-feature is-reversed"><div><Label>{c.processLabel}</Label><h2>{c.processTitle}</h2><p>{c.processText}</p></div><figure><img src="/rebrand/lingoslide-process.png" alt={c.processCaption} loading="lazy" width="1600" height="900" /><figcaption>{c.processCaption}</figcaption></figure></section>
    <section className="rb-lingo-scale"><div className="rb-lingo-scale-copy"><Label>{c.scaleLabel}</Label><h2>{c.scaleTitle}</h2><p>{c.scaleText}</p></div><div className="rb-lingo-scale-facts">{c.scaleFacts.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}</div><img src="/rebrand/lingoslide-mascot-review.webp" alt="" loading="lazy" width="720" height="720" /></section>
    <section className="rb-case-chapter rb-lingo-proof"><Label>{c.proofLabel}</Label><div><h2>{c.proofTitle}</h2><p>{c.proofText}</p></div></section>
    <section className="rb-lingo-result"><img src="/rebrand/lingoslide-trophy.webp" alt="" loading="lazy" width="720" height="720" /><div><Label>{c.resultLabel}</Label><h2>{c.resultTitle}</h2><p>{c.resultText}</p><div className="rb-actions"><LinkButton href={productSite} external>{c.site}</LinkButton><a className="rb-text-link" href={store} target="_blank" rel="noreferrer">RuStore<Icon /></a></div></div></section>
    <RebrandContact t={t} />
  </main>;
}
