"use strict";
/** Progressive enhancement only. All primary content is semantic static HTML. */
const $=id=>document.getElementById(id);
const root=document.documentElement;
const theme=$("theme-toggle");
function updateTheme(){
  const light=root.dataset.theme==="light";
  theme.setAttribute("aria-label",light?"Switch to dark theme":"Switch to light theme");
  $("theme-label").textContent=light?"Dark":"Light";
  document.querySelector('meta[name="theme-color"]').content=light?"#FAFAFA":"#09090B";
}
theme.addEventListener("click",()=>{
  root.dataset.theme=root.dataset.theme==="light"?"dark":"light";
  try{localStorage.setItem("rajin-theme",root.dataset.theme);}catch{}
  updateTheme();
});
updateTheme();
const menu=$("menu-toggle"),nav=$("main-nav");
function setMenu(open,restoreFocus=false){
  nav.classList.toggle("is-open",open);
  menu.setAttribute("aria-expanded",String(open));
  if(restoreFocus)menu.focus();
}
menu.addEventListener("click",()=>setMenu(menu.getAttribute("aria-expanded")!=="true"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true")setMenu(false,true);});
document.addEventListener("click",e=>{if(menu.getAttribute("aria-expanded")==="true"&&!nav.contains(e.target)&&!menu.contains(e.target))setMenu(false);});
const desktop=matchMedia("(min-width:951px)");desktop.addEventListener?.("change",e=>{if(e.matches)setMenu(false);});
const navLinks=[...nav.querySelectorAll("a")];
const sectionLinks=navLinks.map(link=>({link,section:document.querySelector(link.hash)})).filter(x=>x.section);
function markActive(){
  const y=window.scrollY+Math.min(200,innerHeight*.28);
  let active=sectionLinks[0];
  for(const item of sectionLinks)if(item.section.offsetTop<=y&&item.section.offsetTop>=active.section.offsetTop)active=item;
  // Near the bottom, ensure contact remains selected.
  if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-35)active=sectionLinks.find(item=>item.section.id==="contact")||active;
  for(const item of sectionLinks)item.link.toggleAttribute("aria-current",item===active);
  active.link.setAttribute("aria-current","location");
}
let frame=false;window.addEventListener("scroll",()=>{if(!frame){frame=true;requestAnimationFrame(()=>{markActive();frame=false;});}},{passive:true});window.addEventListener("resize",markActive,{passive:true});markActive();
const filters=[...document.querySelectorAll("[data-filter]")],cards=[...document.querySelectorAll(".project-card")];
filters.forEach(button=>button.addEventListener("click",()=>{
  const key=button.dataset.filter;let count=0;
  for(const card of cards){const visible=key==="all"||card.dataset.category.split(" ").includes(key);card.hidden=!visible;if(visible)count++;}
  for(const item of filters)item.setAttribute("aria-pressed",String(item===button));
  $("filter-count").textContent=count+" case "+(count===1?"study":"studies");
}));
const policy=$("policy-form");
function setCheck(id,state,label){const item=$(id);item.dataset.state=state;item.querySelector("strong").textContent=label;}
/** Sanitized toy policy, entirely local. No production policy or network requests. */
function evaluate(){
  const actor=$("actor-org").value,target=$("target-org").value,role=$("actor-role").value,operation=$("actor-action").value;
  const tenantOk=actor===target;
  const roleOk=role==="admin"||operation==="read";
  setCheck("tenant-check",tenantOk?"pass":"deny",tenantOk?"Pass":"Denied");
  setCheck("role-check",!tenantOk?"skip":roleOk?"pass":"deny",!tenantOk?"Not checked":roleOk?"Pass":"Denied");
  const allowed=tenantOk&&roleOk;
  $("policy-status").dataset.state=allowed?"pass":"deny";
  $("policy-status").textContent=allowed?"200 OK":"403 Forbidden";
  $("policy-explain").textContent=!tenantOk?"Denied: signed-in and requested organizations differ. No data access is evaluated.":!roleOk?"Denied: a member cannot update organization settings, even in the same tenant.":"Allowed: tenant and role checks passed. The requested operation is permitted by this illustrative policy.";
}
policy.addEventListener("submit",e=>{e.preventDefault();evaluate();});
document.querySelectorAll("[data-preset]").forEach(b=>b.addEventListener("click",()=>{
  $("actor-org").value="a";$("target-org").value=b.dataset.preset==="tenant"?"b":"a";
  $("actor-role").value="member";$("actor-action").value=b.dataset.preset==="role"?"write":"read";
  evaluate();
}));
const gu="આ API નો કોડ રિવ્યૂ કરો. સુરક્ષા, પરફોર્મન્સ અને બગ્સ તપાસો.",en="Review this API. Check security, performance and bugs.";
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("[data-lang]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  $("prompt-text").lang=b.dataset.lang;$("prompt-text").textContent=b.dataset.lang==="gu"?gu:en;
}));
$("prompt-run").addEventListener("click",()=>{
  const show=$("prompt-result").hidden;$("prompt-result").hidden=!show;
  $("prompt-run").setAttribute("aria-expanded",String(show));$("prompt-run").textContent=show?"Hide structured task":"Show structured task";
});
$("copy-email").addEventListener("click",async()=>{
  try{if(!navigator.clipboard?.writeText)throw Error("Unavailable");await navigator.clipboard.writeText("rajinmansuri9558@gmail.com");$("copy-status").textContent="Email copied.";}
  catch{$("copy-status").textContent="Clipboard unavailable. Select the displayed email address or use the email link.";}
});
