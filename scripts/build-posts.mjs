import fs from 'node:fs';
const posts=JSON.parse(fs.readFileSync('src/rebrand/posts.json','utf8'));
const template=fs.readFileSync('dist/index.html','utf8');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
for(const p of posts){
 const url='https://ostaev.vercel.app/posts/'+p.slug;
 let html=template.replace(/<title>.*?<\/title>/s,'<title>'+escape(p.title)+' — Сергей Остаев</title>').replace(/<div id="root"><\/div>/,'<div id="root"><main><article><h1>'+escape(p.title)+'</h1>'+p.blocks.map(b=>b.tag==='image'?'<figure><img src="'+b.src+'" alt="'+escape(b.text)+'"><figcaption>'+escape(b.text)+'</figcaption></figure>':'<'+b.tag+'>'+escape(b.text)+'</'+b.tag+'>').join('')+'</article></main></div>');
 html=html.replace(/<link[^>]*rel="canonical"[^>]*>/g,'').replace(/<meta[^>]*name="description"[^>]*>/g,'');
 html=html.replace('</head>','<link rel="canonical" href="'+url+'"><meta name="description" content="'+escape(p.description)+'"><script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:p.title,datePublished:p.published,image:'https://ostaev.vercel.app'+p.cover,author:{'@type':'Person',name:'Сергей Остаев'},inLanguage:'ru',mainEntityOfPage:url}).replaceAll('<','\\u003c')+'</script></head>');
 fs.mkdirSync('dist/posts/'+p.slug,{recursive:true});fs.writeFileSync('dist/posts/'+p.slug+'/index.html',html);
}
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','/projects','/resume','/posts',...posts.map(p=>'/posts/'+p.slug)].map(path=>'<url><loc>https://ostaev.vercel.app'+path+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: https://ostaev.vercel.app/sitemap.xml\n');
