(()=>{
const n=window.STUDIO.whatsapp, wa=m=>`https://wa.me/${n}?text=${encodeURIComponent(m)}`;
const set=(a,m)=>{a.href=wa(m);a.target="_blank";a.rel="noopener"};
document.querySelectorAll("[data-wa]").forEach(a=>set(a,a.dataset.wa));
document.querySelectorAll(".float,.mbar a.red,header nav a.btn").forEach(a=>set(a,"Hi Ink Room by PRAD! I would like to book a piercing."));
const dots=[...document.querySelectorAll(".dot")], items=[...document.querySelectorAll(".spots li[data-spot]")];
const pick=s=>[...dots,...items].forEach(e=>e.classList.toggle("on",e.dataset.spot===s));
dots.forEach(d=>d.addEventListener("click",()=>{pick(d.dataset.spot);items.find(i=>i.dataset.spot===d.dataset.spot).scrollIntoView({block:"nearest",behavior:"smooth"})}));
items.forEach(i=>i.addEventListener("click",()=>pick(i.dataset.spot)));
pick("lobe");
})();
