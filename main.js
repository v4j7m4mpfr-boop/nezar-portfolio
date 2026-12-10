(() => {
"use strict";
const $ = (s,root=document) => root.querySelector(s);
const $$ = (s,root=document) => [...root.querySelectorAll(s)];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const modal=$("#project-modal"), modalPanel=$("#modal-panel");
let activeTrigger=null, menuOpen=false, lang="en";
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
$("#year").textContent=new Date().getFullYear();

function setMenu(open){
 const menu=$("#mobile-menu"), btn=$(".menu-toggle");
 menuOpen=open; menu.classList.toggle("open",open); document.body.classList.toggle("menu-open",open);
 btn.setAttribute("aria-expanded",String(open));
 if(open) $(".mobile-menu-close").focus(); else btn.focus();
}
$(".menu-toggle").addEventListener("click",()=>setMenu(!menuOpen));
$(".mobile-menu-close").addEventListener("click",()=>setMenu(false));
$$(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));

const projectById=id=>[...(window.PROJECTS||[]),...(window.MORE_PROJECTS||[])].find(p=>p.id===id);
function artMarkup(p){
 if(p.imageTile) return '<div class="project-art project-shot shot-'+escapeHTML(p.imageTile)+'" role="img" aria-label="'+escapeHTML(p.title)+' website screenshot"></div>';
 if(p.art==="nova") return '<div class="project-art art-nova"><div class="art-window"><div class="window-bar"><i></i><i></i><i></i><b>NOVA DENTAL</b></div><div class="nova-preview"><small>YOUR SMILE, REIMAGINED.</small><strong>CONFIDENCE<br>STARTS HERE.</strong><i></i></div></div></div>';
 if(p.art==="iron") return '<div class="project-art art-iron"><span class="iron-mark">IRON<span>.</span></span><strong>BUILT<br>NOT BORN.</strong><small>STRENGTH · DISCIPLINE · POWER</small></div>';
 if(p.art==="senioro") return '<div class="project-art art-senioro"><span class="senioro-serif">senioro</span><span class="senioro-sub">THE ART OF GIFTING</span></div>';
 if(p.art==="mj") return '<div class="project-art art-mj"><span class="mj-monogram">MJ<span>.</span></span><strong>WE TURN<br>MOMENTS INTO<br><em>MEMORIES.</em></strong><small>EVENTS · EXPERIENCES · MEMORIES</small></div>';
 return '<div class="project-art extra-art">'+escapeHTML(p.artText||p.title)+'</div>';
}
function openProject(p,trigger){
 if(!p)return;
 activeTrigger=trigger||document.activeElement;
 const summary=lang==="ar"?(p.summaryAr||p.summary):p.summary;
 const note=lang==="ar"?(p.noteAr||p.note):p.note;
 const live=p.live ? '<a class="modal-visit" href="'+escapeHTML(p.live)+'" target="_blank" rel="noopener"><span>'+(lang==="ar"?"زيارة الموقع":"VISIT LIVE WEBSITE")+'</span><i>↗</i></a>' : '<div class="modal-visit disabled"><span>'+(lang==="ar"?"المعاينة غير متاحة حاليًا":"WEBSITE PREVIEW NOT AVAILABLE YET")+'</span><i>—</i></div>';
 modalPanel.innerHTML='<div class="modal-visual">'+artMarkup(p)+'</div><div class="modal-copy"><div class="modal-head"><div><span class="micro-label">'+(lang==="ar"?"المشروع / دراسة حالة":"PROJECT / CASE STUDY")+'</span><h2>'+escapeHTML(p.title)+'</h2></div><button class="modal-close" type="button" aria-label="'+(lang==="ar"?"إغلاق":"Close case study")+'">×</button></div><p class="modal-summary">'+escapeHTML(summary||"")+'</p><div class="modal-tags">'+(p.tags||[]).map(t=>'<span>'+escapeHTML(t)+'</span>').join("")+'</div><p class="modal-note">'+escapeHTML(note||"")+'</p>'+live+'</div>';
 modal.setAttribute("aria-label",p.title+(lang==="ar"?" — تفاصيل المشروع":" project case study"));modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");$(".modal-close",modalPanel).focus();
 $(".modal-close",modalPanel).addEventListener("click",closeProject);
}
function closeProject(){
 if(!modal.classList.contains("open"))return;
 modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");
 if(activeTrigger&&activeTrigger.focus)activeTrigger.focus();
}
$("#projects").addEventListener("click",e=>{const card=e.target.closest("[data-project]");if(card)openProject(projectById(card.dataset.project),card)});

addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeProject();if(menuOpen)setMenu(false);return;}
 if(e.key==="Tab"&&modal.classList.contains("open")){
  const items=Array.from(modalPanel.querySelectorAll('button:not([disabled]),a[href], [tabindex]:not([tabindex="-1"])')).filter(el=>el.offsetParent!==null);
  if(!items.length)return;
  const first=items[0],last=items[items.length-1];
  if(!modalPanel.contains(document.activeElement)){e.preventDefault();first.focus();}
  else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
 if(e.key==="Tab"&&menuOpen){
  const menu=$("#mobile-menu"),items=Array.from(menu.querySelectorAll('a[href],button:not([disabled])')).filter(el=>el.offsetParent!==null);
  if(!items.length)return;
  const first=items[0],last=items[items.length-1];
  if(!menu.contains(document.activeElement)){e.preventDefault();first.focus();}
  else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
});
function renderMore(){
 const root=$("#extra-projects");
 root.innerHTML=(window.MORE_PROJECTS||[]).map(p=>'<button class="extra-card" type="button" data-project="'+escapeHTML(p.id)+'"><span class="extra-art">'+escapeHTML(p.artText)+'</span><strong>'+escapeHTML(p.title)+'</strong><small>'+escapeHTML(p.category)+'</small></button>').join("");
 root.addEventListener("click",e=>{const card=e.target.closest("[data-project]");if(card)openProject(projectById(card.dataset.project),card)});
}
renderMore();
$("#more-projects").addEventListener("click",()=>{
 const root=$("#extra-projects"),btn=$("#more-projects"),open=btn.getAttribute("aria-expanded")!=="true";
 btn.setAttribute("aria-expanded",String(open));root.hidden=!open;
 $(".more-projects span",btn).textContent=open?(lang==="en"?"SHOW LESS":"عرض أقل"):(lang==="en"?"EXPLORE MORE PROJECTS":"استكشف مشاريع أخرى");
 $(".more-projects i",btn).textContent=open?"−":"＋";
 if(open)root.scrollIntoView({behavior:reduce?"auto":"smooth",block:"nearest"});
});
const serviceCopy={
 landing:{title:"Landing Pages",arTitle:"صفحات الهبوط",text:"Focused pages designed to introduce an offer, communicate value and guide visitors toward one clear action.",arText:"صفحات مركزة تقدم عرضك، وتوضح قيمته، وتوجه الزوار نحو خطوة واضحة.",cls:"service-landing",label:"01"},
 business:{title:"Business Websites",arTitle:"مواقع الشركات",text:"Complete websites that tell your brand story, present your services and make it easy for customers to connect.",arText:"مواقع متكاملة تحكي قصة علامتك التجارية، وتعرض خدماتك، وتسهل تواصل العملاء معك.",cls:"service-business",label:"02"},
 store:{title:"Online Stores",arTitle:"المتاجر الإلكترونية",text:"Thoughtful storefronts that organize products, support discovery and make the buying journey feel effortless.",arText:"متاجر منظمة تعرض المنتجات، وتسهل اكتشافها، وتجعل رحلة الشراء أكثر سلاسة.",cls:"service-store",label:"03"}
};
function setService(key){
 const item=serviceCopy[key];if(!item)return;
 $$(".service-tab").forEach(b=>{const active=b.dataset.service===key;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active))});
 const title=lang==="ar"?item.arTitle:item.title,text=lang==="ar"?item.arText:item.text;
 $("#service-display").innerHTML='<div class="service-visual '+item.cls+'"><div class="mini-browser"><span></span><span></span><span></span><b>'+(key==="landing"?"YOUR IDEA, IN FOCUS.":key==="business"?"BUILT FOR YOUR BUSINESS.":"A BETTER WAY TO SHOP.")+'</b><i></i><em></em></div></div><div class="service-description"><span class="micro-label">'+item.label+' / '+(lang==="en"?"WHAT I BUILD":"ما أقدمه")+'</span><h3>'+title+'</h3><p>'+text+'</p></div>';
}
$$(".service-tab").forEach(b=>b.addEventListener("click",()=>setService(b.dataset.service)));

function setLanguage(next){
 lang=next;document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";
 $$("[data-en][data-ar]").forEach(el=>{const val=el.dataset[next];if(val!==undefined)el.innerHTML=val});
 $(".lang-toggle").textContent=next==="en"?"AR":"EN";
 $(".mobile-lang").textContent=next==="en"?"EN / AR":"AR / EN";
 const expanded=$("#more-projects").getAttribute("aria-expanded")==="true";
 $(".more-projects span").textContent=expanded?(next==="en"?"SHOW LESS":"عرض أقل"):(next==="en"?"EXPLORE MORE PROJECTS":"استكشف مشاريع أخرى");
 setService($(".service-tab.active")?.dataset.service||"landing");
}
function toggleLanguage(){setLanguage(lang==="en"?"ar":"en")}
$(".lang-toggle").addEventListener("click",toggleLanguage);
$(".mobile-lang").addEventListener("click",toggleLanguage);

let lastY=window.scrollY;
addEventListener("scroll",()=>{
 const y=window.scrollY,nav=$(".nav-shell");
 if(y<80)nav.classList.remove("hidden");else if(y>lastY+5)nav.classList.add("hidden");else if(y<lastY-5)nav.classList.remove("hidden");
 lastY=y;
},{passive:true});
if("IntersectionObserver"in window&&!reduce){
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");io.unobserve(entry.target)}}),{threshold:.12});
 Array.from(document.querySelectorAll(".about-layout,.work-intro,.project-card,.expertise-heading,.services-layout,.tools-block,.contact-content")).forEach(el=>io.observe(el));
}
const navTargets=Array.from(document.querySelectorAll(".desktop-nav a")).map(a=>({link:a,section:document.querySelector(a.getAttribute("href"))})).filter(x=>x.section);
if("IntersectionObserver"in window){
 const navObserver=new IntersectionObserver(entries=>{
  const current=entries.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!current)return;
  navTargets.forEach(x=>x.link.classList.toggle("active",x.section===current.target));
 },{rootMargin:"-30% 0px -55% 0px",threshold:[0,.1,.25,.5]});
 navTargets.forEach(x=>navObserver.observe(x.section));
}
})();