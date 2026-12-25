import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
const html=readFileSync("public/index.html","utf8");
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
if(new Set(ids).size!==ids.length)throw Error("Duplicate IDs");
const links=[...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(x=>x[1]);
for(const url of links){
 if(url.startsWith("#")&&!ids.includes(url.slice(1)))throw Error("Missing anchor "+url);
 if(url.startsWith("/")&&!existsSync(resolve("public",url.split("#")[0].slice(1))))throw Error("Missing local asset "+url);
}
const person=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
if(person.name!=="Rajin Mansuri"||!person.sameAs.includes("https://github.com/rajinmansuri"))throw Error("Missing profile metadata");
if((html.match(/class="project-card"/g)||[]).length!==6)throw Error("Expected six case studies");
if((html.match(/<h1\b/g)||[]).length!==1)throw Error("Expected one H1");
if(!html.includes('data-theme="dark"'))throw Error("Dark-first theme missing");
const css=readFileSync("public/styles.css","utf8");
if(!css.includes("prefers-reduced-motion")||!css.includes("focus-visible"))throw Error("Missing accessibility styling");
if(html.includes("chatgpt.site")||html.includes("placeholder.com"))throw Error("Unexpected private or placeholder link");
const sizes=["index.html","styles.css","script.js","assets/manrope.woff","assets/dm-sans.woff","assets/gujarati.woff","assets/rajin-avatar.webp","assets/mascot.svg","assets/Rajin-Mansuri-Resume.pdf","assets/social.png"].map(f=>[f,statSync("public/"+f).size]);
console.log("Verified",ids.length,"unique IDs,",links.length,"links/assets,", "6 case studies and Person metadata.");
console.table(sizes.map(([file,bytes])=>({file,bytes})));
console.log("Core HTML, CSS and JavaScript:",sizes.slice(0,3).reduce((s,x)=>s+x[1],0),"uncompressed bytes");
