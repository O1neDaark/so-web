import React from 'react';
import posts from './posts.json';
export {posts};
export function PostList({lang='ru'}) {
 return <section className="pf-posts"><h2>{lang==='ru'?'Статьи и заметки':'Articles and notes'}</h2><div className="pf-playlist">{posts.map(p=><a href={'/posts/'+p.slug} key={p.slug}><img className="pf-post-cover" src={p.cover} alt="" loading="lazy"/><time dateTime={p.published}>{new Date(p.published).toLocaleDateString("ru-RU")}</time><h3>{p.title}</h3><p>{p.description}</p><span>Читать статью →</span></a>)}</div></section>;
}
export default function Posts({slug,lang}){
 const post=posts.find(p=>p.slug===slug);
 return <main className="pf pf-gallery pf-article" id="main-content"><a href="/posts">← Все статьи</a>{post?<article><h1>{post.title}</h1><img className="pf-post-cover" src={post.cover} alt="" fetchPriority="high"/><time dateTime={post.published}>{new Date(post.published).toLocaleDateString("ru-RU")}</time><p className="pf-byline">Сергей Остаев · Авторская статья</p>{post.blocks.map((b,n)=>b.tag==="image"?<figure key={n}><img src={b.src} alt={b.text||post.title} loading="lazy"/>{b.text&&<figcaption>{b.text}</figcaption>}</figure>:React.createElement(b.tag==='li'?'p':b.tag,{key:n},b.text))}<p><a href={post.source} target="_blank" rel="noreferrer">Первоначальная публикация в LinkedIn ↗</a></p></article>:<PostList lang={lang}/>}</main>;
}
