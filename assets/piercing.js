(()=>{
const n=window.STUDIO.whatsapp, wa=m=>`https://wa.me/${n}?text=${encodeURIComponent(m)}`;
const set=(a,m)=>{a.href=wa(m);a.target="_blank";a.rel="noopener"};
document.querySelectorAll("[data-wa]").forEach(a=>set(a,a.dataset.wa));
document.querySelectorAll(".float,.mbar a.red,header nav a.btn").forEach(a=>set(a,"Hi Ink Room by PRAD! I would like to book a piercing."));
const dots=[...document.querySelectorAll(".dot")], items=[...document.querySelectorAll(".spots button")];
const info=document.querySelector(".pinfo");
const pick=k=>{
  [...dots,...items].forEach(e=>{const on=e.dataset.i===k;e.classList.toggle("on",on);e.setAttribute("aria-pressed",on)});
  const b=items[+k], name=b.querySelector("span").textContent;
  info.querySelector("h3").textContent=name; info.querySelector("p").textContent=b.dataset.about;
  set(info.querySelector("a"),`Hi Ink Room by PRAD! I would like to book this ear piercing: ${name}.`);
};
[...dots,...items].forEach(e=>e.addEventListener("click",()=>pick(e.dataset.i)));
pick("0");
})();
