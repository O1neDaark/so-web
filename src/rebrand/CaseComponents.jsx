import React from 'react';
import {caseStories} from './caseStories';
import {Icon} from './Rebrand';
const words={ru:{role:'Моя роль',scope:'Задача',artifact:'Что собрано',result:'ИТОГ / ЧТО ПОКАЗЫВАЕТ ПРОЕКТ',next:'Следующий проект',all:'Все проекты',missing:'Такой страницы пока нет.',hint:'Возможно, ссылка изменилась. Все актуальные проекты собраны на главной.',home:'На главную'},en:{role:'My role',scope:'The challenge',artifact:'What I built',result:'OUTCOME / WHAT THIS PROJECT SHOWS',next:'Next project',all:'All projects',missing:'This page isn’t here.',hint:'The link may have changed. You can find all current projects on the homepage.',home:'Back to home'}};
export function CaseOverview({story,lang}){if(!story)return null;const w=words[lang];return <dl className="rb-case-overview">{['role','scope','artifact'].map(key=><div key={key}><dt>{w[key]}</dt><dd>{story[key]}</dd></div>)}</dl>}
export function CaseConclusion({story,lang}){if(!story)return null;return <section className="rb-case-conclusion"><p className="rb-label">{words[lang].result}</p><div><h2>{story.title}</h2><p>{story.text}</p><p className="rb-case-lesson">{story.lesson}</p></div></section>}
export function NextProject({current,lang}) {
  const w = words[lang];
  const next = current === 'lingoslide' ? 'lingoslide-books' : caseStories[current]?.next || 'enterprise';
  const name = next === 'lingoslide-books' ? 'LingoSlide' : caseStories[next]?.name || 'LingoSlide Word';
  return <nav className="rb-next-project" aria-label={w.next}>
    <a href="/projects" data-gallery-back className="rb-text-link"><Icon name="arrow-left"/>{w.all}</a>
    <a className="rb-next-project-link" href={`/case/${next}`}><span><small>{w.next}</small><strong>{name}</strong></span><Icon name="arrow-right"/></a>
  </nav>;
}
export function NotFound({lang}){const w=words[lang];return <main id="main-content" tabIndex={-1} className="rb-not-found"><p className="rb-label">404</p><h1>{w.missing}</h1><p>{w.hint}</p><a className="rb-button" href="/">{w.home}<Icon name="arrow-right"/></a></main>}
