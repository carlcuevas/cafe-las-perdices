"use strict";
// Replace these demo placeholders only with confirmed, authorized JyR Autos information.
const CONFIG={whatsappNumber:"",facebook:"",youtube:"",statusConfirmed:false};
const notConfirmed="[DATO A CONFIRMAR]";
const vehicles=[
 {id:"mazda-cx5",make:"Mazda",model:"CX-5",version:"GT",year:2014,price:10280000,type:"SUV",status:"Disponible",image:""},
 {id:"suzuki-swift",make:"Suzuki",model:"Swift",version:"",year:2023,price:10780000,type:"Hatchback",status:"Disponible",image:""},
 {id:"toyota-fortuner",make:"Toyota",model:"Fortuner",version:"SRX",year:2023,price:30480000,type:"SUV",status:"Reserva en proceso",image:""},
 {id:"kia-k3",make:"Kia",model:"K3",version:"EX",year:2025,price:16380000,type:"Por confirmar",status:"Venta en proceso",image:""},
 {id:"mazda-cx30",make:"Mazda",model:"CX-30",version:"",year:2025,price:19980000,type:"SUV",status:"Disponible",image:""},
 {id:"mercedes-glb",make:"Mercedes-Benz",model:"GLB 200",version:"",year:2022,price:25480000,type:"SUV",status:"Vendido",image:""}
].map(v=>({...v,km:null,transmission:null,fuel:null,traction:null}));
const icons={
 chat:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M8.5 10.1c1.4 2.8 3 4.3 5.5 5.2l1.7-1.7 2.2 1.1"/>',
 car:'<path d="M5 17h14l1-2v-3l-2-2-1.8-5H7.8L6 10l-2 2v3l1 2z"/><path d="M6 10h12M7 17v2M17 17v2M7 13h2m6 0h2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 shield:'<path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
 gauge:'<path d="M4 19a10 10 0 1 1 16 0H4z"/><path d="m12 14 4-4"/>',
 settings:'<path d="M6 4v16M18 4v16M6 8h12M6 16h12M12 8v8"/>',
 fuel:'<path d="M3 22h12M5 22V4h8v18M5 11h8m0 2h2l2 2v3a2 2 0 0 0 4 0v-8l-4-4"/>',
 wheel:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m12 4v5m7 7-5-3m-9 3 5-3"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
 handshake:'<path d="m2 12 4-7 5 2 3-1 8 6-4 6-3 1-6-3-3-2-4-2z"/><path d="m10 7-3 4 3 2 3-3 5 5M5 15l2-2m2 5 2-3m3 4 1-3"/>',
 key:'<circle cx="8" cy="8" r="5"/><path d="m12 12 9 9m-2-2 2-2m-5-1 2-2"/>',
 wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8h17m1 4h-5a2 2 0 0 0 0 4h5"/>',
 calculator:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h1m4 0h1m-6 4h1m4 0h1m-6 3h1m4 0h1"/>',
 check:'<path d="m5 12 4 4 10-10"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.1 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.2 4a2 2 0 0 1 2-2.1h3a2 2 0 0 1 2 1.7l.6 2.9a2 2 0 0 1-.6 2l-1.3 1.3a16 16 0 0 0 6.1 6.1l1.3-1.3a2 2 0 0 1 2-.6l2.9.6a2 2 0 0 1 1.8 2.3z"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
 tiktok:'<path d="M14 3v12a5 5 0 1 1-5-5m5-7c0 4 2 6 6 6"/>',
 facebook:'<path d="M14 21v-8h3l.5-4H14V7c0-1.2.6-2 2-2h2V2h-3a5 5 0 0 0-5 5v2H7v4h3v8"/>',
 youtube:'<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 share:'<path d="M12 16V3m-5 5 5-5 5 5M5 12v8h14v-8"/>'
};
const icon=(name)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||icons.info)+'</svg>';
const $=(id)=>document.getElementById(id), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const format=(price)=>"$"+Math.round(price).toLocaleString("es-CL");
const escapeHTML=(s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setIcons(root=document){$$("[data-icon]",root).forEach(x=>x.innerHTML=icon(x.dataset.icon))}
setIcons();
const msg=v=>"Hola, me interesa el "+v.make+" "+v.model+(v.version?" "+v.version:"")+" "+v.year+" publicado en "+format(v.price);
const statusClass=s=>({"Disponible":"","Reserva en proceso":"reserve","Venta en proceso":"pending","Vendido":"sold"}[s]||"");
const specList=v=>[
 ["calendar","Año",v.year],["gauge","Kilometraje",v.km===null?notConfirmed:v.km+" km"],["settings","Transmisión",v.transmission||notConfirmed],["fuel","Combustible",v.fuel||notConfirmed],["wheel","Tracción",v.traction||notConfirmed]
].map(([ic,label,value])=>'<div class="spec">'+icon(ic)+'<div><b>'+label+'</b><span>'+escapeHTML(value)+'</span></div></div>').join("");
const media=(v,detail=false)=>'<div class="car-media '+(detail?'detail-media':'')+'"><span class="status '+statusClass(v.status)+'" title="Estado ilustrativo; confirmar con JyR Autos">'+v.status+'</span>'+(v.image?'<img src="'+escapeHTML(v.image)+'" alt="'+escapeHTML(v.make+" "+v.model)+'" loading="lazy" decoding="async">':'<div class="media-placeholder">'+icon("image")+'<span>Foto del vehículo</span><small>'+escapeHTML(v.make+" "+v.model)+' · pendiente</small></div>')+'</div>';
const brandOptions=[...new Set(vehicles.map(v=>v.make))].sort().map(m=>'<option>'+m+'</option>').join("");
$("quick-brand").insertAdjacentHTML("beforeend",brandOptions);
$("brand-filter").insertAdjacentHTML("beforeend",brandOptions);
$("finance-car").innerHTML=vehicles.map(v=>'<option value="'+v.price+'" data-id="'+v.id+'">'+escapeHTML(v.make+" "+v.model)+' · '+format(v.price)+'</option>').join("");
let activeStatus="";
function renderCars(){let cars=vehicles.filter(v=>(!$("brand-filter").value||v.make===$("brand-filter").value)&&(!$("budget-filter").value||v.price<=Number($("budget-filter").value))&&(!$("type-filter").value||v.type===$("type-filter").value)&&(!activeStatus||v.status===activeStatus));
const sort=$("sort-filter").value;
if(sort==="price-asc")cars.sort((a,b)=>a.price-b.price);if(sort==="price-desc")cars.sort((a,b)=>b.price-a.price);if(sort==="year-desc")cars.sort((a,b)=>b.year-a.year);
$("result-count").textContent=cars.length+" "+(cars.length===1?"vehículo":"vehículos");
$("empty").hidden=cars.length>0;
$("cars").innerHTML=cars.map(v=>'<article class="car-card">'+media(v)+'<div class="car-body"><div class="car-make">'+v.make+' · '+v.year+'</div><h3>'+v.model+(v.version?' '+v.version:'')+'</h3><div class="car-version">'+(v.version?'Versión '+v.version:'Versión '+notConfirmed)+'</div><div class="car-price">'+format(v.price)+'</div><div class="car-specs">'+specList(v)+'</div><div class="car-actions"><button class="btn" data-interest="'+v.id+'">'+icon("chat")+' Me interesa</button><button class="btn secondary" data-detail="'+v.id+'" aria-label="Ver ficha de '+escapeHTML(v.make+" "+v.model)+'">'+icon("info")+'</button></div></div></article>').join("");
}
function chooseStatus(val){activeStatus=val;$$(".chip").forEach(x=>{const on=x.dataset.status===val;x.classList.toggle("active",on);x.setAttribute("aria-pressed",on)});renderCars()}
function resetFilters(){["brand-filter","budget-filter","type-filter"].forEach(id=>$(id).value="");$("sort-filter").value="featured";chooseStatus("")}
["brand-filter","budget-filter","type-filter","sort-filter"].forEach(id=>$(id).addEventListener("change",renderCars));
$("status-filters").addEventListener("click",e=>{const b=e.target.closest("[data-status]");if(b)chooseStatus(b.dataset.status)});
$("reset-filters").addEventListener("click",resetFilters);$("empty-reset").addEventListener("click",resetFilters);
$("quick-form").addEventListener("submit",e=>{e.preventDefault();$("brand-filter").value=$("quick-brand").value;$("budget-filter").value=$("quick-budget").value;$("type-filter").value=$("quick-type").value;chooseStatus("");$("stock").scrollIntoView({behavior:reduced?"auto":"smooth"})});
renderCars();
const notice=$("notice-dialog"),detail=$("vehicle-dialog");
function toast(text){$("toast").textContent=text;$("toast").classList.add("visible");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("visible"),2600)}
function showNotice(html){$("notice-content").innerHTML=html;if(detail.open)detail.close();if(!notice.open)notice.showModal()}
function whatsapp(message){const number=CONFIG.whatsappNumber.replace(/\D/g,"");const url="https://wa.me/"+number+"?text="+encodeURIComponent(message);if(number){window.open(url,"_blank","noopener");return}
showNotice('<h3>Consulta por WhatsApp</h3><p>Vista de demostración: el teléfono oficial aún está pendiente. Puedes copiar o abrir el mensaje en WhatsApp sin destinatario preseleccionado.</p><div class="message-box">'+escapeHTML(message)+'</div><div class="notice-actions"><button class="btn btn-outline" id="copy-message">Copiar mensaje</button><a class="btn" href="'+url+'" target="_blank" rel="noopener">Abrir WhatsApp</a></div>');
$("copy-message").onclick=async()=>{try{await navigator.clipboard.writeText(message);toast("Mensaje copiado")}catch{toast("No se pudo copiar. Selecciona el texto del mensaje.")}}}
function showDetail(v){$("vehicle-detail").innerHTML=media(v,true)+'<div class="detail-body"><div class="eyebrow">FICHA DE VEHÍCULO DE EJEMPLO</div><h2>'+escapeHTML(v.make+" "+v.model+(v.version?" "+v.version:""))+'</h2><div class="car-price">'+format(v.price)+'</div><p>Precio entregado para la propuesta. Las fotografías, especificaciones y el estado de publicación están pendientes de confirmación.</p><div class="car-specs">'+specList(v)+'</div><div class="car-actions"><button class="btn" data-interest="'+v.id+'">'+icon("chat")+' Me interesa</button><button class="btn btn-outline" data-finance="'+v.id+'">'+icon("calculator")+' Simular cuota</button><button class="btn btn-outline" data-share="'+v.id+'">'+icon("share")+' Compartir</button></div></div>';if(!detail.open)detail.showModal()}
document.addEventListener("click",e=>{const wa=e.target.closest("[data-wa]");if(wa){whatsapp(wa.dataset.wa);return}
 const interest=e.target.closest("[data-interest]");if(interest){const v=vehicles.find(v=>v.id===interest.dataset.interest);if(v)whatsapp(msg(v));return}
 const d=e.target.closest("[data-detail]");if(d){const v=vehicles.find(v=>v.id===d.dataset.detail);if(v)showDetail(v);return}
 const f=e.target.closest("[data-finance]");if(f){const v=vehicles.find(v=>v.id===f.dataset.finance);if(v){$("finance-car").value=v.price;updateFinance();detail.close();$("financiamiento").scrollIntoView({behavior:reduced?"auto":"smooth"});}return}
 const sh=e.target.closest("[data-share]");if(sh){const u=new URL(location.href);u.hash="auto="+sh.dataset.share;navigator.clipboard?.writeText(u.href).then(()=>toast("Enlace de ficha copiado")).catch(()=>toast("No se pudo copiar; usa la dirección del navegador."));return}
 const service=e.target.closest("[data-service]");if(service){if(form.hidden){form.hidden=false;$("form-success").hidden=true;form.reset()}goStep(0);$("service-select").value=service.dataset.service;$("tasacion").scrollIntoView({behavior:reduced?"auto":"smooth"});return}
 const pend=e.target.closest("[data-pending]");if(pend)showNotice('<h3>'+escapeHTML(pend.dataset.pending)+'</h3><p>Enlace oficial pendiente de confirmación.</p><button class="btn" id="close-pending">Entendido</button>'),$("close-pending").onclick=()=>notice.close();
 const close=e.target.closest(".close-dialog");if(close)close.closest("dialog").close();
});
[notice,detail].forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
const menu=$$(".menu-toggle")[0],nav=$("navlinks");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open);menu.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")});$$("a",nav).forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
const steps=$$(".form-step"),form=$("valuation-form");let step=0;
function goStep(i){step=i;steps.forEach((st,k)=>{st.hidden=k!==i;st.classList.toggle("active",k===i);$$("input,textarea,select",st).forEach(el=>el.disabled=k!==i)});$("progress-fill").style.width=(i+1)/3*100+"%";$("step-number").textContent="Paso "+(i+1)+" de 3";$("prev-step").hidden=i===0;$("next-step").textContent=i===2?"Finalizar demostración":"Continuar";$("form-status").textContent=""}
function validStep(){for(const el of $$("input,textarea,select",steps[step])){if(!el.checkValidity()){el.reportValidity();$("form-status").textContent="Completa los campos obligatorios antes de continuar.";return false}}return true}
form.addEventListener("submit",e=>{e.preventDefault();if(!validStep())return;if(step<2){goStep(step+1);steps[step].querySelector("input,select")?.focus();return}form.hidden=true;$("form-success").hidden=false;$("progress-fill").style.width="100%";$("step-number").textContent="Completado";form.reset()});
$("prev-step").addEventListener("click",()=>goStep(Math.max(0,step-1)));
$("restart-form").addEventListener("click",()=>{form.hidden=false;$("form-success").hidden=true;form.reset();goStep(0)});
goStep(0);
function updateFinance(){const price=Number($("finance-car").value);const down=Number($("down-range").value);const principal=price*(1-down/100),term=Number($("term").value),raw=$("rate").value,r=Math.max(0,Math.min(10,Number(raw)||0))/100;const pay=r?principal*r/(1-Math.pow(1+r,-term)):principal/term;
$("down-value").textContent=down+"%";$("down-cash").textContent=format(price*down/100);$("principal").textContent=format(principal);$("monthly-payment").textContent=format(pay);$("payment-caption").textContent=r?"Cuota estimada con tasa ingresada":"División referencial sin interés";$("rate-note").textContent=r?"Cálculo ilustrativo con tasa ingresada por el usuario; no incluye comisiones ni otros gastos. No es una oferta ni aprobación de crédito.":"Sin tasa confirmada, la cifra no incluye intereses, comisiones ni gastos. No es una oferta ni aprobación de crédito."}
["finance-car","down-range","term","rate"].forEach(id=>$(id).addEventListener("input",updateFinance));updateFinance();
$("load-map").addEventListener("click",()=>{const frame=$("map-frame");frame.hidden=false;frame.innerHTML='<iframe title="Mapa de referencia: Av. Francisco Bilbao, La Reina" src="https://maps.google.com/maps?q=Av%20Francisco%20Bilbao%205833%2C%20La%20Reina%2C%20Chile&z=14&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';$$(".map-preview")[0].hidden=true});
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver" in window&&!reduced){const observer=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("visible");observer.unobserve(x.target)}}),{threshold:0.07});$$(".reveal").forEach(x=>{x.classList.add("js-reveal");observer.observe(x)});
 const counters=new IntersectionObserver(entries=>entries.forEach(x=>{if(!x.isIntersecting)return;let start=performance.now(),max=Number(x.target.dataset.count);function count(t){let p=Math.min(1,(t-start)/850);x.target.textContent=(x.target.dataset.prefix||"")+Math.round(max*(1-Math.pow(1-p,3)))+(x.target.dataset.suffix||"");if(p<1)requestAnimationFrame(count)}requestAnimationFrame(count);counters.unobserve(x.target)}),{threshold:.35});$$("[data-count]").forEach(x=>counters.observe(x));
}
function fromHash(){if(location.hash.startsWith("#auto=")){const v=vehicles.find(v=>v.id===location.hash.slice(6));if(v){$("stock").scrollIntoView();showDetail(v)}}}
window.addEventListener("hashchange",fromHash);fromHash();
