import { ASSETS } from './assets'

const BRIDGE = `<script>(function(){
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(h.charAt(0)==='#')return;e.preventDefault();parent.postMessage({hscNav:h,blank:a.target==='_blank'},'*')},true);
document.addEventListener('submit',function(e){e.preventDefault();var f=e.target,d=new FormData(f),r=[];d.forEach(function(v,k){r.push([k,String(v)])});parent.postMessage({hscForm:r},'*')},true);
})()</script>`

/** Build the srcdoc: swap built-in images and local CSS files, add the click/submit bridge. */
export function buildDoc(html: string, files: Record<string, string> = {}) {
  let out = html.replace(/<link\b[^>]*href\s*=\s*["']([^"']+\.css)["'][^>]*>/gi, (m, f) => (f in files ? `<style>${files[f]}</style>` : m))
  out = out.replace(/(src|href)\s*=\s*(["'])([^"']+)\2/gi, (m, attr, q, v) => (ASSETS[v] ? `${attr}=${q}${ASSETS[v].uri}${q}` : m))
  return /<\/body>/i.test(out) ? out.replace(/<\/body>/i, BRIDGE + '</body>') : out + BRIDGE
}
