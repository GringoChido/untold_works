import {cp, readFile, writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import assert from 'node:assert/strict';

const site = 'https://untold.works';
const get = path => readFile(path,'utf8');
const write = (file,s) => writeFile('dist/'+file,s);
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const canonical = url => new URL(url, site).href;
const images = {
  hiring:'home/untold-idea-form-1942.webp', home:'home/untold-idea-form-1942.webp', directory:'home/bf-mercer-room-1200.webp',
  assignment:'assignment/factory.webp', studio:'case/weekly.webp', shopify:'shopify/storefront-room.webp',
  secondSon:'second-son/glasper-blue-note-la.webp',
  engine:'engine/home-field-pool-hall-1920.webp', spring:'spring/spring-arrival.jpg',
  lalah:'lalah/landing.webp', glasper:'glasper/blue-note-at-sea.webp', festival:'festival/napa.jpg',
  paperboy:'paperboy/film-poster.jpg', femsa:'femsa/coca-cola-femsa-laptop-2224.webp',
  cut:'cut/corner-1600.webp', method:'home/untold-idea-form-1942.webp', privacy:'home/untold-idea-form-1942.webp',
};
const xml = rows => '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n'+rows.join('\n')+'\n</urlset>\n';
const routes = new Map();
export async function prepareRelease(pages, films) {
  // Use the media files from the approved snapshot. Generated output must come from source.
  const generated = new Set(['robots.txt','llms.txt','sitemap.xml','video-sitemap.xml',
    ...films.filter(f => f.track).map(f => f.file.replace(/\.mp4$/, '.vtt'))]);
  await cp('../site', 'dist', {recursive: true, filter: path => {
    const name = path.slice('../site/'.length);
    return !generated.has(name) && !/\.html$|^[^/]+\.(js|css)$/.test(name);
  }});
  const links=[], urls=[], videos=[];
  for (const f of films) if (f.track) await write(f.file.replace(/\.mp4$/,'.vtt'), f.track);
  for(const p of pages){
    const path=p.folder.slice('preview'.length)+'/';
    const url=site+path;
    const file=path.slice(1)+'index.html';
    const film=films.find(f=>'/films/'+f.id+'/'===path);
    const art=film?.cover ?? images[p.script];
    assert(existsSync('dist/'+art),art);
    const social=site+'/'+art;
    const schema={...structuredClone(p.schema),url,inLanguage:'en',image:social};
    const person={'@id':site+'/#joshua-semolik',url:site+'/'};
    if(schema.author) schema.author={...schema.author,...person};
    if(p.script==='home'||p.script==='hiring') Object.assign(schema.mainEntity,person);
    if(schema.mainEntity?.itemListElement) for (const el of schema.mainEntity.itemListElement) el.url=new URL(el.url,url).href;
    if(film) {
      schema.thumbnailUrl=social;
      schema.contentUrl=canonical(film.file);
      const d=schema.duration.match(/^PT(?:(\d+)M)?(?:(\d+)S)?$/);
      const seconds=Number(d[1]||0)*60+Number(d[2]||0);
      videos.push('<url><loc>'+url+'</loc><video:video><video:thumbnail_loc>'+social+'</video:thumbnail_loc><video:title>'+escape(film.title)+'</video:title><video:description>'+escape(schema.description)+'</video:description><video:content_loc>'+schema.contentUrl+'</video:content_loc><video:duration>'+seconds+'</video:duration><video:publication_date>'+film.published+'</video:publication_date></video:video></url>');
    }
    const meta=[
      '<meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1">',
      '<link rel="canonical" href="'+url+'">',
      '<meta property="og:url" content="'+url+'">',
      '<meta property="og:site_name" content="Untold Works">',
      '<meta property="og:type" content="'+(film?'video.other':schema['@type']==='Article'?'article':'website')+'">',
      '<meta property="og:image" content="'+social+'">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:image" content="'+social+'">'
    ];
    const html=(await get('dist/'+file))
       .replace('<meta name="robots" content="noindex,nofollow">',meta.join('\n'))
       .replace(JSON.stringify(p.schema),()=>JSON.stringify(schema).replaceAll('<','\\u003c'));
    assert(!html.includes('noindex') && html.includes('"url":"'+url+'"'),file);
    await write(file,html);
    routes.set(path,html);
    urls.push('<url><loc>'+url+'</loc></url>');
    links.push('- ['+p.title.replaceAll('&amp;','&')+']('+url+'): '+p.description);
  }
  assert.equal(videos.length,7);
  await write('sitemap.xml',xml(urls));
  await write('video-sitemap.xml',xml(videos));
  await write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+site+'/sitemap.xml\nSitemap: '+site+'/video-sitemap.xml\n');
  await write('llms.txt','# Joshua Semolik | Untold Works\n\n> AI Transformation Lead working across marketing, sales and commerce.\n\n## Portfolio\n\n'+links.join('\n')+'\n');
  const expected=JSON.parse(await get('tools/expected-pages.json'));
  assert.deepEqual([...routes.keys()].sort(),expected.slice().sort());
  assert((await get('dist/Joshua-Semolik-Resume.pdf')).startsWith('%PDF-'));
  const redirects = (await get('dist/_redirects')).trim().split('\n').map(line=>line.split(/\s+/));
  const check=(link,from)=>{
    const u=new URL(link,site+from);
    if(u.origin!==site) return;
    const target=routes.get(u.pathname);
    if(!target) assert(!u.pathname.endsWith('/') && existsSync('dist'+u.pathname),from+' -> '+link);
    if(u.hash)assert(target?.includes('id="'+decodeURIComponent(u.hash.slice(1))+'"'), from+' -> '+link);
  };
  for(const [path,html] of routes) for(const [,href] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) check(href,path);
  for (const [from,to] of redirects) {
    if (!from.startsWith('/')) continue;
    assert(!routes.has(from+'/'),from);
    check(to,'/');
  }
  await write('404.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Untold Works</title><meta name="robots" content="noindex"><style>body{background:#f8f8f5;color:#101010;margin:7vw 5vw;font:500 1.1rem Helvetica,Arial,sans-serif}h1{font-size:clamp(3rem,9vw,9rem);letter-spacing:-.06em;line-height:1}a{color:inherit;text-underline-offset:.3em;margin-right:1.4em}span{color:#ff4a20}</style></head><body><main><a href="/">untold<span>.</span>works</a><h1>Page not found<span>.</span></h1><a href="/work/">Explore the work ↗</a><a href="/">Home</a></main></body></html>');
  console.log(routes.size+' pages, '+videos.length+' films. Verified links, fragments, assets and redirects.');
}
