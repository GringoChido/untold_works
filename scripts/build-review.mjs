// Produce a portable, unpublished review of the current site. All application code
// and styles are embedded; existing media and fonts load from the live site.
import { build } from 'esbuild';
import postcss from 'postcss';
import tailwind from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
const target = process.argv[2];
const initialRoute = process.argv[3] ?? '/';
if (!target) throw new Error('Pass an absolute output HTML path.');
const result = await build({
  absWorkingDir:resolve(import.meta.dirname,'..'),entryPoints:['src/main.tsx'],outfile:'review.js',write:false,bundle:true,splitting:false,
  format:'iife',target:'es2022',minify:true,jsx:'automatic',
  define:{'process.env.NODE_ENV':'"production"','import.meta.env.PROD':'false','import.meta.env.VITE_FEATURE_SCALE':'"false"'},
  plugins:[{name:'review-navigation',setup(b){
    b.onLoad({filter:/src\/App\.tsx$/},async args=>({contents:(await readFile(args.path,'utf8')).replaceAll('BrowserRouter','HashRouter'),loader:'tsx'}));
    b.onLoad({filter:/src\/main\.tsx$/},async args=>({contents:(await readFile(args.path,'utf8')).replace('window.location.pathname',"(window.location.hash.slice(1).split('#')[0] || '/')"),loader:'tsx'}));
  }}],
});
const js=result.outputFiles.find(f=>f.path.endsWith('.js')).text;
const raw=result.outputFiles.find(f=>f.path.endsWith('.css')).text;
const css=(await postcss([tailwind({config:resolve('tailwind.config.js')}),autoprefixer]).process(raw,{from:undefined})).css.replace(/url\((['"]?)\//g,'url($1https://untold.works/');
const page=await readFile('index.html','utf8');
const fontLinks=[...page.matchAll(/<link[^>]+href="[^"]*(?:font|\.css)[^"]*"[^>]*>/g)].map(m=>m[0].replace(/href="\//g,'href="https://untold.works/')).join('\n');
// New, unpublished project media must travel with the review file.
const reviewMedia = {};
for (const file of (await readdir('public/images')).filter(name => name.startsWith('succabone-') || name.startsWith('untold-risograph-devices-') || name === 'cl-bailey-storefront-poster.jpg')) {
  const mime = file.endsWith('.svg') ? 'image/svg+xml' : file.endsWith('.jpg') ? 'image/jpeg' : 'image/webp';
  reviewMedia['/images/' + file] = `data:${mime};base64,${(await readFile('public/images/' + file)).toString('base64')}`;
}
const helper=`
if(!location.hash)location.hash=${JSON.stringify(initialRoute)};
const live='https://untold.works';
const reviewMedia=${JSON.stringify(reviewMedia)};
function patchMedia(){document.querySelectorAll('[src],[srcset],[poster],a[download]').forEach(el=>{
 const embedded=reviewMedia[el.getAttribute('src')];if(embedded){el.removeAttribute('srcset');el.setAttribute('src',embedded);}
 const embeddedPoster=reviewMedia[el.getAttribute('poster')];if(embeddedPoster)el.setAttribute('poster',embeddedPoster);
 for(const key of ['src','srcset','poster']){const value=el.getAttribute(key);if(value&&/(^|,\\s*)\\/(images|video|fonts|media)\\//.test(value))el.setAttribute(key,value.replace(/(^|,\\s*)(\\/)/g,'$1'+live+'/'));}
 const href=el.getAttribute('href');if(el.hasAttribute('download')&&href?.startsWith('/'))el.setAttribute('href',live+href);
});}
new MutationObserver(patchMedia).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset','poster','href']});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const href=a.getAttribute('href');if(href?.startsWith('/')&&!href.startsWith('//')){e.preventDefault();location.hash=href;}else if(href?.startsWith('#')&&!href.startsWith('#/')){e.preventDefault();location.hash=(location.hash.slice(1).split('#')[0]||'/')+href;}},true);
`;
await mkdir(dirname(target),{recursive:true});
await writeFile(target,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Untold connected offer | Review preview</title>${fontLinks}<style>${css.replaceAll('</style','<\\/style')}</style></head><body><div id="root"></div><script>${helper}${js.replaceAll('</script','<\\/script')}</script></body></html>`);
console.log('Created review preview:',target);
