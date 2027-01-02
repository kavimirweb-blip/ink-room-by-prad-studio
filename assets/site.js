/* fonts load without blocking first paint */
document.querySelectorAll("link[data-font]").forEach(l=>l.media="all");
(()=>{
const S=window.STUDIO, W=window.WORK, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const page=document.body.dataset.page;
const wa=t=>`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const hello=wa("Hi Ink Room by PRAD! I would like to ask about a tattoo.");
const img=(n,small)=>`assets/img/${n}${small?"-s":""}.webp`;
const byN=n=>W.find(w=>w.n===n);

/* header, footer, floating buttons, phone bar */
const ICON={
 wa:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.900-.9 2.100s.9 2.400 1 2.600c.1.2 1.800 2.800 4.400 3.900 1.600.7 2.300.8 3.100.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.2z"/></svg>',
 tel:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.3.2 2.500.6 3.600.1.300 0 .700-.2 1z"/></svg>'
};
const links=[["index.html","Home"],["work.html","Tattoo work"],page==="nails"?["index.html","Tattoo"]:["nails.html","Nails"],page==="piercing"?["index.html","Tattoo"]:["piercing.html","Piercing"],["studio.html","The studio"],["index.html#reels","Videos"],["index.html#services","Services"],["index.html#visit","Locate us"],["index.html#faq","FAQs"],["studio.html#aftercare","Aftercare"]];
const head=document.createElement("header");
head.innerHTML=`<a class="logo" href="index.html"><img src="assets/mark-s.webp" alt="" width="64" height="44"><span>Ink Room<small>by Prad</small></span></a>
<div class="tools">${[["nails","Nails","nailbtn"],["piercing","Piercing","piercebtn"]].map(([k,t,c])=>`<a class="btn locate ${c}" href="${page===k?"index":k}.html">${page===k?"Tattoo":t}</a>`).join("")}<a class="btn locate" href="index.html#visit">Locate Us</a>
<a class="round wa" href="${hello}" target="_blank" rel="noopener" aria-label="WhatsApp the studio">${ICON.wa}</a>
<a class="round" href="tel:+${S.whatsapp}" aria-label="Call the studio">${ICON.tel}</a>
<button class="round burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i></button></div>
<nav id="menu">${links.filter((l,i)=>!((page==="nails"||page==="piercing")&&i<2)).map(([h,t])=>`<a href="${h}"${h===page+".html"?' aria-current="page"':""}>${t}</a>`).join("")}<a class="btn red" href="book.html">Book an appointment</a></nav>`;
document.body.prepend(head);
const mainEl=$("main"); if(mainEl){mainEl.id=mainEl.id||"content";document.body.insertAdjacentHTML("afterbegin",`<a class="skip" href="#${mainEl.id}">Skip to content</a>`)}
const burger=$(".burger",head);
const menu=on=>{head.classList.toggle("open",on);burger.setAttribute("aria-expanded",on)};
burger.onclick=()=>menu(!head.classList.contains("open"));
$$("nav a",head).forEach(a=>a.addEventListener("click",()=>menu(false)));
addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});

const styleLinks=window.STYLES.map(([id,n])=>`<li><a href="work.html?style=${id}">${n} tattoos</a></li>`).join("");
const foot=document.createElement("footer");
foot.innerHTML=`<div class="foot">
<div><a class="badge-logo" href="index.html"><img src="assets/logo-s.webp" alt="Ink Room by PRAD: tattoo, nails, piercing, temporary tattoo" width="168" height="168" loading="lazy"></a>
<p>Ink Room by PRAD is a tattoo, piercing and nail art studio in Sarojini Nagar, New Delhi.</p>
<div class="contact"><a href="tel:+${S.whatsapp}">${ICON.tel}${S.phoneShown}</a></div><div class="social"><a class="wa" href="${hello}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a><a class="ig" href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg></a><a class="yt" href="${S.youtube}" target="_blank" rel="noopener" aria-label="YouTube"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.2 3-5.200 3z"/></svg></a><a class="em" href="mailto:${S.email}" aria-label="Email"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 9L4 8v10h16V8l-8 5zm0-2 8-5H4l8 5z"/></svg></a></div><p>${S.hours}</p>
<p>${S.locations.map(l=>l.lines.join(", ")).join("<br>")}</p></div>
<div><h2 class="fh">Tattoo Styles</h2><ul>${styleLinks}</ul></div>
<div><h2 class="fh">Services</h2><ul><li><a href="book.html">Custom tattoos</a></li><li><a href="book.html">Cover-ups</a></li><li><a href="book.html">Home service</a></li><li><a href="piercing.html">Piercing</a></li><li><a href="nails.html">Nail art</a></li><li><a href="${hello}" target="_blank" rel="noopener">Temporary tattoos</a></li></ul></div>
<div><h2 class="fh">Important Links</h2><ul><li><a href="work.html">Portfolio</a></li><li><a href="studio.html">The studio</a></li><li><a href="studio.html#aftercare">Tattoo aftercare</a></li><li><a href="index.html#faq">FAQs</a></li><li><a href="book.html">Book an appointment</a></li></ul></div>
</div><div class="copy">© ${new Date().getFullYear()} Ink Room by PRAD</div>`;
document.body.append(foot);
if(page!=="book") document.body.insertAdjacentHTML("beforeend",`<div class="mbar"><a class="btn" href="tel:+${S.whatsapp}">Call</a><a class="btn red" href="book.html">Book appointment</a></div>
<a class="float" href="${hello}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICON.wa}</a>`);
if(page==="index") document.body.insertAdjacentHTML("beforeend",`<div class="badges"><div><b>${S.rating}★</b>Google</div><div><b>${W.length}</b>pieces on show</div></div>`);

/* "Book an appointment / call / WhatsApp" row. data-cta="Label|link" changes the button. */
$$("[data-cta]").forEach(box=>{const [label,href]=(box.dataset.cta||"Book an Appointment|book.html").split("|");
 box.className="cta"; box.innerHTML=`<a class="btn solid" href="${href}">${label}</a>`; if(box.hasAttribute("data-calls")) box.innerHTML+=`<div class="calls"><a href="tel:+${S.whatsapp}">${ICON.tel}Book on Call</a><a class="wa" href="${hello}" target="_blank" rel="noopener">${ICON.wa}Book on WhatsApp</a></div>`});

/* the half mandala from the studio wall */
function wall(el){
 const P=(r,a)=>[400+r*Math.cos(a),400+r*Math.sin(a)].map(v=>v.toFixed(1)).join(" ");
 let d="";
 [390,340,250,190,140].forEach(r=>d+=`<circle class="draw" pathLength="1" cx="400" cy="400" r="${r}" stroke-width="${r>300?9:4}"/>`);
 for(let i=0;i<32;i++){const a=i/32*Math.PI*2,h=Math.PI/32;
  d+=`<path class="draw" pathLength="1" stroke-width="3" d="M${P(250,a-h)} Q${P(285,a-h*.2)} ${P(318,a)} Q${P(285,a+h*.2)} ${P(250,a+h)}"/>`;
  d+=`<path class="draw" pathLength="1" stroke-width="3" d="M${P(190,a-h)} Q${P(250,a)} ${P(190,a+h)}"/>`;}
 el.setAttribute("viewBox","0 0 800 800"); el.innerHTML=`<g>${d}</g>`;
}
$$("svg.wall").forEach(wall);
if(!calm) addEventListener("scroll",()=>$$("svg.wall g").forEach(g=>g.style.rotate=(scrollY*.04)+"deg"),{passive:true});

/* work tiles + lightbox */
const tile=(w,cls="",ratio=true)=>`<button type="button" class="tile rv ${cls}" data-n="${w.n}"><div class="ph"><img src="${img(w.n,1)}" srcset="${img(w.n,1)} 640w, ${img(w.n)} 1600w" sizes="(max-width:760px) 50vw, 33vw" alt="${w.title}, tattoo on the ${w.place.toLowerCase()}" loading="lazy"${ratio?"":""}></div><b>${w.title}</b><i>${w.place}</i></button>`;
$$("[data-work]").forEach(box=>{box.innerHTML=box.dataset.work.split(",").map((s,i)=>{const [n,c]=s.split(":");return tile(byN(n),c||"")}).join("")});

let list=W, at=0, dlg;
function show(){
 const w=list[at];
 $(".lb img",dlg).src=img(w.n); $(".lb img",dlg).alt=w.title;
 $(".lb h3",dlg).textContent=w.title; $(".lb .pl",dlg).textContent=w.place;
 $(".lb .nt",dlg).textContent=w.note||"Done at Ink Room by PRAD. Your piece is drawn for you, so size and detail can change.";
 $(".lb .go",dlg).href=`book.html?ref=${w.n}`;
}
function open(n,from){
 if(!dlg){
  dlg=document.createElement("dialog"); dlg.setAttribute("aria-label","Tattoo photo");
  dlg.innerHTML=`<div class="lb"><div class="pic"><img alt=""></div><div class="txt"><button class="x">Close ✕</button><span class="k pl"></span><h3></h3><p class="nt"></p><a class="btn red go">I want something like this</a><div class="nav"><button data-d="-1">← Previous</button><button data-d="1">Next →</button></div></div></div>`;
  document.body.append(dlg);
  $(".x",dlg).onclick=()=>dlg.close();
  $$("[data-d]",dlg).forEach(b=>b.onclick=()=>{at=(at+ +b.dataset.d+list.length)%list.length;show()});
  dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")$('[data-d="-1"]',dlg).click();if(e.key==="ArrowRight")$('[data-d="1"]',dlg).click()});
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
 }
 list=from; at=Math.max(0,list.findIndex(w=>w.n===n)); show(); dlg.showModal();
}
document.addEventListener("click",e=>{const t=e.target.closest(".tile"); if(!t)return;
 const group=$$(".tile",t.parentElement).map(x=>byN(x.dataset.n)); open(t.dataset.n,group)});

/* home: stories, photo wall and style cards */
const stories=$("[data-stories]");
if(stories) stories.innerHTML=[
 ["sp11","The end is the beginning","A Sanskrit line under a trishul"],
 ["nw13","From a name to a crown","An old tattoo, covered"],
 ["bg06","One serpent each","A matching sun and moon pair"],
 ["bg16","Roses and time","A full forearm in black and grey"],
 ["sp01","Shiva and the moons","Fine shading along the forearm"],
 ["mi17","Me with my sister","A promise in one line"]
].map(([n,t,s])=>`<button type="button" class="tile" data-n="${n}"><img src="${img(n,1)}" srcset="${img(n,1)} 600w, ${img(n)} 1200w" sizes="(max-width:760px) 70vw, 33vw" alt="${byN(n).title} tattoo" loading="lazy"><span><strong>${t}</strong><em>${s} ›</em></span></button>`).join("");
$$("[data-mosaic]").forEach(box=>box.innerHTML=box.dataset.mosaic.split(",").map(n=>`<img src="${img(n,1)}" alt="" loading="lazy">`).join(""));
const cats=$("[data-cats]");
if(cats) cats.innerHTML=window.STYLES.map(([id,n,,p])=>`<a class="cat" href="work.html?style=${id}"><img src="${img(p,1)}" srcset="${img(p,1)} 600w, ${img(p)} 1200w" sizes="(max-width:760px) 70vw, 33vw" alt="${n} tattoo" loading="lazy"><span>${n}<br>Tattoos</span></a>`).join("");

/* videos: load and play only while on screen */
$$("[data-reels]").forEach(box=>box.innerHTML=box.dataset.reels.split(",").map(id=>`<figure><video data-v="${id}"></video><figcaption>${window.VIDEOS[id]}</figcaption></figure>`).join(""));
const vids=$$("video[data-v]");
vids.forEach(v=>{const id=v.dataset.v; v.muted=v.loop=v.playsInline=true; v.preload="none"; v.poster=`assets/video/${id}.webp`; v.src=`assets/video/${id}.mp4`;
 v.setAttribute("aria-label",window.VIDEOS[id]); if(calm){v.controls=true}else v.onclick=()=>{v.dataset.held=v.paused?"":"1"; v.paused?v.play().catch(()=>{}):v.pause()}});
if(!calm&&"IntersectionObserver" in window){const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target; if(e.isIntersecting){if(!v.dataset.held)v.play().catch(()=>{})}else v.pause()}),{threshold:.6}); vids.forEach(v=>vo.observe(v))}
$$("[data-reviews]").forEach(a=>a.href=S.reviewsUrl);

/* arrows for the sliding rows */
$$(".rail").forEach(r=>{const wrap=document.createElement("div"); wrap.className="slider"; r.before(wrap); wrap.append(r);
 [["prev","‹",-1,"Previous"],["next","›",1,"Next"]].forEach(([c,t,d,label])=>{const b=document.createElement("button"); b.type="button"; b.className="arrow "+c; b.textContent=t; b.setAttribute("aria-label",label);
  b.onclick=()=>{const end=r.scrollWidth-r.clientWidth; const to=r.scrollLeft+d*r.clientWidth*.66;
   r.scrollTo({left:d>0&&r.scrollLeft>=end-4?0:d<0&&r.scrollLeft<=4?end:to,behavior:calm?"auto":"smooth"})}; wrap.append(b)});});

/* locations */
$$("[data-locations]").forEach(box=>box.innerHTML=S.locations.map(l=>`<article class="place rv"><img src="${img(l.photo)}" alt="Inside ${S.name}, ${l.area}" loading="lazy"><div><h3><b>${l.area}</b>, ${l.city}</h3><address>${l.lines.join("<br>")}<br>${S.hours}<br><a href="tel:+${S.whatsapp}">${S.phoneShown}</a></address><p class="acts"><a class="btn" href="${l.maps}" target="_blank" rel="noopener">Directions</a><a class="btn red" href="book.html?loc=${l.id}">Book here</a></p></div></article>`).join(""));

/* questions. An empty answer is filled with the studio addresses. */
$$("[data-faq]").forEach(box=>box.innerHTML=window.STUDIO_FAQ.map(([q,a],i)=>`<details${i?"":" open"}><summary>${q}</summary><p>${a||S.locations.map(l=>l.lines.join(", ")).join(" · ")+". Call "+S.phoneShown+"."}</p></details>`).join(""));

/* work page */
const grid=$("#grid");
if(grid){
 const f=$("#filters"), tags=[["all","All work"],...window.STYLES.map(s=>[s[0],s[1]])];
 f.innerHTML=tags.map(([id,n])=>`<button type="button" data-t="${id}">${n}</button>`).join("");
 const set=t=>{if(!tags.some(x=>x[0]===t))t="all";
  const items=W.filter(w=>t==="all"||w.tags.includes(t));
  grid.innerHTML=items.map(w=>tile(w,"",false)).join("");
  $("#count").textContent=`${items.length} pieces from the studio`;
  $$("button",f).forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));
  history.replaceState(null,"",t==="all"?location.pathname:`?style=${t}`); watch();};
 f.onclick=e=>{const b=e.target.closest("button"); if(b){set(b.dataset.t); if(scrollY>300) scrollTo({top:f.offsetTop-70})}};
 var startFilter=()=>set(new URLSearchParams(location.search).get("style")||"all");
}

/* booking */
const form=$("#form");
if(form){
 const q=new URLSearchParams(location.search), ref=byN(q.get("ref"));
 const locBox=$("#loc");
 if(S.locations.length>1){locBox.hidden=false;
  $(".chips",locBox).innerHTML=S.locations.map((l,i)=>`<label><input type="radio" name="loc" value="${l.area}"${(q.get("loc")?q.get("loc")===l.id:!i)?" checked":""}><span>${l.area}</span></label>`).join("")}
 if(ref){const st=window.STYLES.find(s=>ref.tags.includes(s[0])); const r=$(`input[name=style][value="${st[1]}"]`,form); if(r)r.checked=true;
  $("#slipImg").src=img(ref.n,1); $("#slipImg").alt=ref.title; $("#slipImg").hidden=false;}
 const day=$("input[type=date]",form); day.min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
 const read=()=>{const d=new FormData(form),g=k=>(d.get(k)||"").trim();
  const loc=S.locations.length>1?g("loc"):S.locations[0].area;
  const date=g("date")?new Date(g("date")+"T12:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"";
  return [["Studio",loc],["Visit",g("where")],["Style",g("style")],["Placement",g("place")],["Size",g("size")],["Idea",g("idea")],["Like",ref?ref.title:""],["Day",date],["Time",g("time")],["Name",g("name")]]};
 const paint=()=>{$("#slip").innerHTML=read().map(([k,v])=>(k==="Like"&&!v)?"":`<dt>${k}</dt><dd>${v?v.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])):"—"}</dd>`).join("");
  $("#send").href=wa("Hi Ink Room by PRAD! I would like to book a tattoo.\n"+read().filter(x=>x[1]).map(([k,v])=>`${k}: ${v}`).join("\n"))};
 form.addEventListener("input",paint); form.addEventListener("submit",e=>e.preventDefault()); paint();
}

/* reveal, with a fallback so nothing stays hidden */
let io;
function watch(){ const els=$$(".rv:not(.in)");
 if(!("IntersectionObserver" in window)||calm){els.forEach(e=>e.classList.add("in"));return}
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
 els.forEach(e=>io.observe(e)); }
if(grid) startFilter();
watch();
addEventListener("beforeprint",()=>$$(".rv").forEach(e=>e.classList.add("in")));
})();
