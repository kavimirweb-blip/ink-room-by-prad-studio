(()=>{
const S=window.STUDIO, N=window.NAILS, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const wa=t=>`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const src=(id,small)=>`assets/nails/${id}${small?"-s":""}.webp`;
const ask="Hi Ink Room by PRAD! I would like to book nail art.";
$$("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
$$("[data-tel]").forEach(a=>a.href=`tel:+${S.whatsapp}`);
/* the shared floating button and phone bar ask about nails on this page */
$$(".float,.mbar a.red,header nav a.btn").forEach(a=>{a.href=wa(ask);a.target="_blank";a.rel="noopener"});

const tags=[["all","All designs","conic-gradient(#e2708c,#f6c56f,#8fb8e8,#e2708c)"],["french","French tips","linear-gradient(#fff 45%,#f4b6c2 45%)"],
 ["art","Hand painted","radial-gradient(#ffd45e 28%,#8fb8e8 30%)"],["shine","Glitter & chrome","linear-gradient(135deg,#f5e3b0,#c99d55 50%,#fff1cf)"],
 ["solid","Classic colour","#8c1d35"],["mehndi","With mehndi","#8a4b2a"]];
const f=$("#nfilters"), grid=$("#ngrid");
f.innerHTML=tags.map(([id,n,c])=>`<button type="button" data-t="${id}"><i style="background:${c}"></i>${n}</button>`).join("");
let list=N, at=0;
const set=t=>{list=N.filter(x=>t==="all"||x[2].split(" ").includes(t));
 grid.innerHTML=list.map(([id,title,,y],i)=>`<button type="button" class="nail" data-i="${i}"><span><img src="${src(id,1)}" alt="${title}, nail art" loading="lazy" style="object-position:50% ${y}%"></span><b>${title}</b></button>`).join("");
 $("#ncount").textContent=`${list.length} designs`;
 $$("#nfilters button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t))};
f.onclick=e=>{const b=e.target.closest("button"); if(b)set(b.dataset.t)};
set("all");

const dlg=document.createElement("dialog"); dlg.className="nbox"; dlg.setAttribute("aria-label","Nail design photo");
dlg.innerHTML=`<button type="button" class="x">Close ✕</button><img alt=""><h3></h3><a class="nbtn fill" target="_blank" rel="noopener">I want this design</a><div class="nav"><button type="button" data-d="-1">← Previous</button><button type="button" data-d="1">Next →</button></div>`;
document.body.append(dlg);
const show=()=>{const [id,title]=list[at]; const i=dlg.querySelector("img"); i.src=src(id); i.alt=title; dlg.querySelector("h3").textContent=title;
 dlg.querySelector("a").href=wa(`Hi Ink Room by PRAD! I would like this nail design: ${title}\n${new URL(src(id),location.href)}`)};
grid.onclick=e=>{const b=e.target.closest(".nail"); if(!b)return; at=+b.dataset.i; show(); dlg.showModal()};
dlg.querySelector(".x").onclick=()=>dlg.close();
dlg.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{at=(at+ +b.dataset.d+list.length)%list.length;show()});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")dlg.querySelector('[data-d="-1"]').click();if(e.key==="ArrowRight")dlg.querySelector('[data-d="1"]').click()});

$("#nvisit").innerHTML=`<span class="script">Find us</span><h2>Visit the <em>studio</em></h2>`+S.locations.map(l=>`<address>${l.lines.join("<br>")}<br>${S.hours}</address><div class="nbtns mid"><a class="nbtn" href="${l.maps}" target="_blank" rel="noopener">Directions</a><a class="nbtn" href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">Instagram</a></div>`).join("")+`<p class="also"><a href="index.html">Looking for tattoos? Go to the tattoo studio →</a></p>`;
})();
