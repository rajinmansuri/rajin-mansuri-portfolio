import {readFileSync,writeFileSync} from 'node:fs';
const arg=process.argv[2];
if(!arg){console.error('Usage: node set-site-url.mjs https://your-domain.example');process.exit(1)}
const parsed=new URL(arg);
if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.port||parsed.pathname!=='/'||parsed.search||parsed.hash)throw new Error('Use an HTTPS website origin, without path, query, or credentials.');
const origin=parsed.origin;
let html=readFileSync('public/index.html','utf8');
html=html.replace(/<meta property="og:url"[^>]*>\s*/g,'').replace(/<link rel="canonical"[^>]*>\s*/g,'');
html=html.replace('<meta property="og:type" content="website">','<meta property="og:type" content="website">\n<meta property="og:url" content="'+origin+'/">\n<link rel="canonical" href="'+origin+'/">');
html=html.replace(/<meta property="og:image"[^>]*>/,'<meta property="og:image" content="'+origin+'/assets/social.png">');
html=html.replace(/(<script type="application\/ld\+json">)([^<]+)(<\/script>)/,(_,a,b,c)=>{const j=JSON.parse(b);j.url=origin+'/';return a+JSON.stringify(j)+c});
writeFileSync('public/index.html',html);
writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+origin+'/</loc></url></urlset>\n');
console.log('SEO origin configured:',origin);
