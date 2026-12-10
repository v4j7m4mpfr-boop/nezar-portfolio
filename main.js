(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const projects = window.PROJECTS || [];
  const copy = {
    en:{skip:"Skip to content",skipIntro:"Skip intro",home:"Home",about:"About",work:"Work",expertise:"Expertise",contact:"Contact",heroKicker:"INDEPENDENT WEB DEVELOPER",heroEyebrow:"THOUGHTFUL DESIGN. PURPOSEFUL DEVELOPMENT.",heroTitle:"I build websites<br>that bring <em>ideas</em><br>to life<span>.</span>",heroDescription:"From focused landing pages to business websites and online stores, I bring creative direction and front-end development together to make digital experiences feel clear, useful, and memorable.",heroServices:"LANDING PAGES <i>·</i> BUSINESS WEBSITES <i>·</i> E-COMMERCE",aboutSide:"THE PERSON BEHIND THE STUDIO",aboutEyebrow:"A POINT OF VIEW, BUILT INTO EVERY DETAIL",aboutTitle:"Good design<br>is only the <em>beginning.</em>",aboutLead:"I'm Nezar Elsawy — an independent web developer building digital experiences through Nezar Web Studio.",aboutBody:"I bring creative thinking and front-end development together to make websites that feel considered, work smoothly, and communicate clearly. From the first layout to the smallest interaction, every decision should have a reason.",aboutNote:"A clear idea. A thoughtful interface. A better experience.",workSide:"A FEW THINGS I'VE BUILT",workTitle:"Selected <em>Work</em><span>.</span>",workIntro:"A selection of websites and digital experiences, each shaped around a different idea.",explore:"Explore More Projects",showLess:"Show Less",expertiseSide:"WHAT I BUILD / WHAT I USE",expertiseTitle:"Built with <em>intention.</em>",expertiseIntro:"The right mix of creative direction and practical development, shaped around what each project needs.",buildTitle:"What I Build",useTitle:"What I Use",useIntro:"A focused toolkit for building modern, responsive websites.",contactSide:"START A CONVERSATION",contactEyebrow:"THE NEXT GOOD THING STARTS WITH A MESSAGE",contactTitle:"Every good idea<br>deserves a <em>digital home.</em>",contactDescription:"Tell me what you're building. Let's make it clear, useful, and unmistakably yours.",whatsappLabel:"LET'S TALK ON",followAlong:"FOLLOW ALONG",rights:"ALL RIGHTS RESERVED.",backTop:"BACK TO TOP",modalKicker:"PROJECT / CASE STUDY",visit:"VISIT LIVE WEBSITE",personalConcept:"INDEPENDENT CONCEPT",projectInProgress:"IN PROGRESS",projectPreviewStatus:"PREVIEW BUILD"},
    ar:{skip:"تخطي إلى المحتوى",skipIntro:"تخطي المقدمة",home:"الرئيسية",about:"نبذة عني",work:"الأعمال",expertise:"الخدمات",contact:"تواصل",heroKicker:"مطور ويب مستقل",heroEyebrow:"تصميم مدروس. تطوير له هدف.",heroTitle:"أبني مواقع<br>تحوّل <em>الأفكار</em><br>إلى واقع<span>.</span>",heroDescription:"من صفحات الهبوط المركزة إلى مواقع الشركات والمتاجر الإلكترونية، أجمع بين الرؤية الإبداعية وتطوير الواجهات لبناء تجارب رقمية واضحة وعملية وتترك أثرًا.",heroServices:"صفحات هبوط <i>·</i> مواقع شركات <i>·</i> متاجر إلكترونية",aboutSide:"الشخص وراء الاستوديو",aboutEyebrow:"رؤية واضحة تظهر في كل تفصيلة",aboutTitle:"التصميم الجيد<br>هو مجرد <em>بداية.</em>",aboutLead:"أنا نزار الصاوي — مطور ويب مستقل، أقدّم تجاربي الرقمية من خلال Nezar Web Studio.",aboutBody:"أجمع بين التفكير الإبداعي وتطوير الواجهات لبناء مواقع مدروسة، سلسة في الاستخدام، وواضحة في رسالتها. من أول تخطيط إلى أصغر تفاعل، كل تفصيلة لها سبب.",aboutNote:"فكرة واضحة. واجهة مدروسة. تجربة أفضل.",workSide:"مجموعة من الأعمال التي طورتها",workTitle:"أعمال <em>مختارة</em><span>.</span>",workIntro:"مجموعة من المواقع والتجارب الرقمية، لكل مشروع فكرته وشخصيته الخاصة.",explore:"استكشف المزيد من المشاريع",showLess:"عرض أقل",expertiseSide:"ما أبنيه / ما أستخدمه",expertiseTitle:"تنفيذ يبدأ من <em>الفكرة.</em>",expertiseIntro:"مزيج من الرؤية الإبداعية والتطوير العملي، يتشكل حسب احتياج كل مشروع.",buildTitle:"ما أبنيه",useTitle:"ما أستخدمه",useIntro:"مجموعة أدوات مركزة لبناء مواقع حديثة ومتجاوبة.",contactSide:"لنبدأ محادثة",contactEyebrow:"الخطوة القادمة تبدأ برسالة",contactTitle:"كل فكرة تستحق<br>حضورًا <em>رقميًا يليق بها.</em>",contactDescription:"احكي لي عن فكرتك أو مشروعك. خلينا نحوله لتجربة واضحة وعملية وليها شخصية.",whatsappLabel:"كلمني على",followAlong:"تابعني على",rights:"جميع الحقوق محفوظة.",backTop:"العودة للأعلى",modalKicker:"المشروع / دراسة حالة",visit:"زيارة الموقع",personalConcept:"مشروع تصوري مستقل",projectInProgress:"قيد التطوير",projectPreviewStatus:"نسخة معاينة"}
  };
  const services={
    en:[{key:"landing",title:"Landing Pages",description:"Focused pages that make an offer clear and guide visitors toward one meaningful action.",detail:"Clarity · Focus · Conversion",tag:"WEB / 01"},{key:"business",title:"Business Websites",description:"Thoughtful multi-page websites that build trust, explain what a business does, and make the next step easy.",detail:"Structure · Trust · Presence",tag:"WEB / 02"},{key:"ecommerce",title:"E-commerce",description:"Online stores designed to make product discovery simple and the path from browsing to buying feel natural.",detail:"Products · Shopping · Checkout",tag:"WEB / 03"}],
    ar:[{key:"landing",title:"صفحات الهبوط",description:"صفحات مركزة توضّح العرض بسرعة وتوجّه الزائر نحو خطوة واحدة واضحة.",detail:"وضوح · تركيز · تحويل",tag:"ويب / 01"},{key:"business",title:"مواقع الشركات",description:"مواقع متعددة الصفحات تبني الثقة، وتشرح نشاط الشركة، وتجعل الخطوة التالية سهلة.",detail:"تنظيم · ثقة · حضور",tag:"ويب / 02"},{key:"ecommerce",title:"المتاجر الإلكترونية",description:"متاجر تجعل اكتشاف المنتجات سهلًا، والانتقال من التصفح إلى الشراء تجربة طبيعية.",detail:"منتجات · تسوق · شراء",tag:"ويب / 03"}]
  };
  let language=localStorage.getItem("nezar-language")||"en";
  let activeService=0,currentProject=null,lastProjectTrigger=null,lastMenuFocus=null;
  const intro=$("#intro");
  const navigationEntry=performance.getEntriesByType?performance.getEntriesByType("navigation")[0]:null;
  const isReload=navigationEntry&&navigationEntry.type==="reload";
  const introSeen=sessionStorage.getItem("nezar-intro-seen")==="1";
  const exitIntro=()=>{if(!intro||intro.classList.contains("is-leaving"))return;intro.classList.add("is-leaving");window.setTimeout(()=>intro.remove(),850);};
  if(intro&&!reduceMotion&&(!introSeen||isReload)){sessionStorage.setItem("nezar-intro-seen","1");window.setTimeout(exitIntro,2550);$("#intro-skip").addEventListener("click",exitIntro);}else if(intro){intro.remove();}
  $$(".current-year").forEach(el=>el.textContent=String(new Date().getFullYear()));
  function esc(value){return String(value==null?"":value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
  function applyLanguage(){
    const strings=copy[language];document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";document.documentElement.classList.toggle("is-arabic",language==="ar");
    $$("[data-copy]").forEach(el=>{const key=el.dataset.copy;if(strings[key]!==undefined)el.innerHTML=strings[key];});
    $$("[data-lang-toggle]").forEach(button=>{$$(".lang-en",button).forEach(el=>el.classList.toggle("is-current",language==="en"));$$(".lang-ar",button).forEach(el=>el.classList.toggle("is-current",language==="ar"));button.setAttribute("aria-label",language==="en"?"Switch to Arabic":"Switch to English");});
    localStorage.setItem("nezar-language",language);renderServices();renderProjects();
    if(currentProject){const selected=projects.find(project=>project.id===currentProject);if(selected)renderModal(selected);}
  }
  $$("[data-lang-toggle]").forEach(button=>button.addEventListener("click",()=>{language=language==="en"?"ar":"en";applyLanguage();}));
  function projectCard(project,index,more){
    const category=language==="ar"?(project.categoryAr||project.category):project.category;
    const device=project.device==="mobile"?"mobile":"desktop";
    return '<article class="project-card '+(more?"is-more":"is-featured")+'"><button class="project-trigger" type="button" data-project="'+esc(project.id)+'" aria-label="'+esc(language==="ar"?"عرض مشروع "+project.title:"View "+project.title+" project")+'"><span class="project-title-row"><strong class="project-title">'+esc(project.title)+'</strong><span class="project-category">'+esc(category)+'</span></span><span class="project-image"><span class="device-frame device-'+device+'"><img src="'+esc(project.image)+'" alt="'+esc(language==="ar"?"معاينة موقع "+project.title:project.title+" website preview")+'" loading="lazy" decoding="async"></span><span class="project-image-overlay" aria-hidden="true">↗</span></span></button></article>';
  }
  function renderProjects(){
    const featured=projects.filter(project=>project.featured),more=projects.filter(project=>!project.featured);
    $("#featured-projects").innerHTML=featured.map((project,index)=>projectCard(project,index,false)).join("");
    $("#more-projects").innerHTML=more.map((project,index)=>projectCard(project,index,true)).join("");
    const expanded=$("#explore-more").dataset.expanded==="true";$("#more-projects").hidden=!expanded;$("#explore-more [data-copy]").innerHTML=expanded?copy[language].showLess:copy[language].explore;$("#explore-more").setAttribute("aria-expanded",String(expanded));
  }
  const exploreButton=$("#explore-more");
  exploreButton.addEventListener("click",()=>{
    const expanded=exploreButton.dataset.expanded!=="true";exploreButton.dataset.expanded=String(expanded);$("#more-projects").hidden=!expanded;exploreButton.setAttribute("aria-expanded",String(expanded));exploreButton.querySelector("[data-copy]").textContent=expanded?copy[language].showLess:copy[language].explore;
    if(expanded){$("#more-projects").classList.remove("is-revealing");void $("#more-projects").offsetWidth;$("#more-projects").classList.add("is-revealing");}else{$("#work").scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});}
  });
  function renderServices(){
    const list=services[language];$("#service-selector").innerHTML=list.map((service,index)=>'<button class="service-option '+(index===activeService?"is-active":"")+'" type="button" role="tab" aria-selected="'+String(index===activeService)+'" data-service-index="'+index+'"><strong>'+esc(service.title)+'</strong><span>0'+(index+1)+'</span></button>').join("");updateService();
  }
  function updateService(){
    const service=services[language][activeService],display=$("#service-display");display.dataset.service=service.key;$("#service-index").textContent=(language==="ar"?"ما أبنيه / ":"WHAT I BUILD / ")+"0"+(activeService+1);$("#service-title").textContent=service.title;$("#service-description").textContent=service.description;$("#service-detail").textContent=service.detail;$(".service-art-tag").textContent=service.tag;
    $$(".service-option",$("#service-selector")).forEach((button,index)=>{const active=index===activeService;button.classList.toggle("is-active",active);button.setAttribute("aria-selected",String(active));});
  }
  $("#service-selector").addEventListener("click",event=>{const button=event.target.closest("[data-service-index]");if(!button)return;activeService=Number(button.dataset.serviceIndex);updateService();});
  const modal=$("#project-modal"),modalPanel=$("#project-modal-panel");
  function renderModal(project){
    const summary=language==="ar"?project.summaryAr:project.summary,note=language==="ar"?project.noteAr:project.note,category=language==="ar"?project.categoryAr:project.category;
    const status=project.id==="senioro"?copy[language].projectPreviewStatus:(project.id==="mj-events"?copy[language].projectInProgress:copy[language].personalConcept);
    const device=project.device==="mobile"?"mobile":"desktop";
    modalPanel.style.setProperty("--modal-bg",project.theme||"#111318");modalPanel.style.setProperty("--modal-accent",project.accent||"#b6c4ef");modalPanel.style.setProperty("--modal-accent-soft",project.accentSoft||"rgba(255,255,255,.12)");
    modalPanel.innerHTML='<button class="project-modal-close" type="button" aria-label="'+esc(language==="ar"?"إغلاق":"Close")+'">×</button><div class="modal-visual"><div class="device-frame modal-device device-'+device+'"><img src="'+esc(project.image)+'" alt="'+esc(language==="ar"?"معاينة موقع "+project.title:project.title+" website preview")+'"></div><span class="modal-visual-label">'+esc(copy[language].modalKicker)+'</span></div><div class="modal-copy"><p class="modal-kicker">'+esc(status)+'</p><h2 id="modal-title">'+esc(project.title)+'</h2><p class="modal-category">'+esc(category)+'</p><p class="modal-description" id="modal-description">'+esc(summary)+'</p><p class="modal-note">'+esc(note)+'</p><a class="modal-visit" href="'+esc(project.live)+'" target="_blank" rel="noopener noreferrer">'+esc(copy[language].visit)+' <span>↗</span></a></div>';
    $(".project-modal-close",modalPanel).addEventListener("click",closeProject);
  }
  function openProject(project,trigger){if(!project)return;currentProject=project.id;lastProjectTrigger=trigger||document.activeElement;renderModal(project);modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");$(".project-modal-close",modalPanel).focus();}
  function closeProject(){if(!modal.classList.contains("is-open"))return;modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");currentProject=null;if(lastProjectTrigger&&document.contains(lastProjectTrigger))lastProjectTrigger.focus();}
  $("#featured-projects").addEventListener("click",event=>{const trigger=event.target.closest("[data-project]");if(trigger)openProject(projects.find(project=>project.id===trigger.dataset.project),trigger);});
  $("#more-projects").addEventListener("click",event=>{const trigger=event.target.closest("[data-project]");if(trigger)openProject(projects.find(project=>project.id===trigger.dataset.project),trigger);});
  const menu=$("#mobile-menu"),menuButton=$("#menu-toggle"),closeMenuButton=$("#menu-close");
  function setMenu(open){menu.classList.toggle("is-open",open);menu.setAttribute("aria-hidden",String(!open));document.body.classList.toggle("menu-open",open);menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?(language==="ar"?"إغلاق القائمة":"Close menu"):(language==="ar"?"فتح القائمة":"Open menu"));if(open){lastMenuFocus=document.activeElement;$("nav a",menu).focus();}else if(lastMenuFocus&&document.contains(lastMenuFocus)){lastMenuFocus.focus();}else{menuButton.focus();}}
  menuButton.addEventListener("click",()=>setMenu(menuButton.getAttribute("aria-expanded")!=="true"));closeMenuButton.addEventListener("click",()=>setMenu(false));$$("nav a",menu).forEach(link=>link.addEventListener("click",()=>setMenu(false)));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){if(modal.classList.contains("is-open"))closeProject();if(menu.classList.contains("is-open"))setMenu(false);}
    if(event.key==="Tab"&&modal.classList.contains("is-open")){const focusable=$$("button,a[href]",modalPanel).filter(el=>!el.disabled);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  });
  const nav=$("#site-nav");let previousScroll=window.scrollY;
  window.addEventListener("scroll",()=>{const current=window.scrollY;if(!menu.classList.contains("is-open")){if(current>130&&current>previousScroll+5)nav.classList.add("is-hidden");else if(current<previousScroll-4||current<70)nav.classList.remove("is-hidden");}previousScroll=current;},{passive:true});
  const sections=["home","about","work","expertise","contact"].map(id=>document.getElementById(id));
  if("IntersectionObserver"in window){const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)$$(".desktop-nav .nav-link").forEach(link=>link.classList.toggle("is-active",link.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-35% 0px -55% 0px",threshold:0});sections.forEach(section=>sectionObserver.observe(section));}
  const cursor=$("#cursor");
  if(cursor&&finePointer&&!reduceMotion){
    document.addEventListener("pointermove",event=>{cursor.style.left=event.clientX+"px";cursor.style.top=event.clientY+"px";cursor.classList.add("is-visible");const scene=$(".hero-scene");if(scene&&window.scrollY<window.innerHeight){const rect=scene.getBoundingClientRect();scene.style.setProperty("--px",((event.clientX-rect.left)/rect.width-.5)*13+"px");scene.style.setProperty("--py",((event.clientY-rect.top)/rect.height-.5)*13+"px");}},{passive:true});
    document.addEventListener("pointerover",event=>{const project=event.target.closest(".project-trigger"),interactive=event.target.closest("a,button");cursor.classList.toggle("is-project",Boolean(project));cursor.classList.toggle("is-hover",Boolean(interactive)&&!project);});
    document.addEventListener("pointerout",event=>{if(!event.relatedTarget||!event.relatedTarget.closest("a,button"))cursor.classList.remove("is-hover","is-project");});
    document.addEventListener("pointerleave",()=>cursor.classList.remove("is-visible"));
  }else if(cursor){cursor.remove();}
  applyLanguage();
})();