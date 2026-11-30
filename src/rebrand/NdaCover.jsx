import React from 'react';
import './nda-cover.css';

const screens = {
  enterprise: '/rebrand/enterprise-nda-interface.png',
  rag: '/rebrand/rag-nda-interface.png',
};

const copy = {
  ru: {
    enterprise: ['Календарь смен', 'Фрагмент календаря со сменами и статусами'],
    rag: ['Внутренняя база знаний', 'Фрагменты экрана поиска по внутренним документам'],
    note: 'Фрагмент интерфейса · NDA',
  },
  en: {
    enterprise: ['Shift calendar', 'Calendar excerpt showing shifts and statuses'],
    rag: ['Internal knowledge base', 'Excerpts from the internal document search screen'],
    note: 'Interface excerpt · NDA',
  },
};

export default function NdaCover({ id, lang }) {
  const t = copy[lang];
  const [title, description] = t[id];
  return (
    <figure className="rb-nda-cover">
      <strong>{title}</strong>
      <div className={'rb-nda-screen rb-nda-screen-' + id} role="img" aria-label={description}>
        {id === 'rag' && <div className="rb-nda-crop rb-nda-intro"><img src={screens[id]} alt="" loading="lazy" /></div>}
        <div className="rb-nda-crop rb-nda-detail"><img src={screens[id]} alt="" loading="lazy" /></div>
      </div>
      <figcaption>{t.note}</figcaption>
    </figure>
  );
}
