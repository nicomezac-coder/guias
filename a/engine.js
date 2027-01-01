const GAIA={"n":"Made in Gaia · cosméticos naturais","by":"almas","wa":"5512988435051","cta":["Pedir o catálogo","Pedir el catálogo","Ask for the catalogue"],"u":"https://www.instagram.com/madeingaia","d":["Cosméticos naturais feitos com carinho, para cuidar da pele depois do sol e do mar. Peça o catálogo pelo WhatsApp.","Cosméticos naturales para cuidar la piel después del sol y el mar. Pide el catálogo por WhatsApp.","Natural cosmetics to care for your skin after sun and sea. Ask for the catalogue on WhatsApp."],"ind":["Indicação de Nico Meza · Almas Peregrinas","Recomendado por Nico Meza · Almas Peregrinas","Recommended by Nico Meza · Almas Peregrinas"],"msg":["Oi Keila! Vim pelo guia da {casa}, indicação do Nico Meza da Almas Peregrinas. Quero conhecer os produtos da Made in Gaia 🙂","¡Hola Keila! Vengo por la guía de {casa}, recomendación de Nico Meza. Quiero conocer los productos de Made in Gaia 🙂","Hi Keila! I found you in the {casa} guide, recommended by Nico Meza. I'd like to see the Made in Gaia products 🙂"]};

{
const C=window.GUIDE_CONFIG||{};
let AG=window.AGENDA_VIVA||{updated:"",items:[]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang="pt",sample=true,cur=null,prof=null,openRect=null;
const QS=new URLSearchParams(location.search);const MODE=C.mode||"demo";if(MODE!=="demo")sample=(MODE==="amostra");const HOST=MODE==="demo"||QS.has("placa");const TOUR=QS.has("tour");
document.body.classList.toggle("sample",sample);
try{prof=localStorage.getItem("gProf")}catch(e){}
const L=a=>Array.isArray(a)?a[{pt:0,es:1,en:2}[lang]]:(a||"");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const R=document.documentElement.style;R.setProperty("--brand",C.brand);R.setProperty("--accent",C.accent);

const T={
 helloSub:["Tudo da sua estadia em um toque: Wi-Fi, praias, rotas e o melhor de Ubatuba.","Todo tu viaje en un toque: Wi-Fi, playas, rutas y lo mejor de Ubatuba.","Your whole stay in one tap: Wi-Fi, beaches, routes and the best of Ubatuba."],
 hello:["Que bom ter você aqui.","Qué bueno tenerte aquí.","So glad you're here."],
 pass:["Senha","Clave","Password"],copy:["Copiar","Copiar","Copy"],review:["Avalie","Califica","Review"],change:["Trocar perfil","Cambiar perfil","Change profile"],
 copied:["Senha copiada. É só colar no Wi-Fi.","Clave copiada.","Password copied."],
 plateBtn:["Gerar Plaquinha QR Code A5","Generar placa QR A5","Create A5 QR sign"],
 madeBy:["Guia criado por Almas Peregrinas Hospitality · Ubatuba","Guía creada por Almas Peregrinas Hospitality","Guide by Almas Peregrinas Hospitality"],
 locked:["Disponível na versão final do hóspede","Disponible en la versión final","Available in the final version"],
 lockedToast:["Modo amostra: conteúdo liberado após a ativação.","Modo muestra: se libera tras la activación.","Sample mode: unlocked after activation."],
 demoWa:["Na versão final, abre o WhatsApp da hospedagem.","En la versión final, abre el WhatsApp del alojamiento.","In the final version, opens the property's WhatsApp."],
 revT:["Gostou da estadia? Avalie no Google","¿Te gustó? Califícanos en Google","Enjoyed your stay? Review us on Google"],revS:["Leva 30 segundos e ajuda muito a casa","Toma 30 segundos y ayuda mucho","Takes 30 seconds and helps a lot"],
 demoReview:["Na versão final, abre direto a avaliação 5 estrelas no Google.","En la versión final, abre la reseña en Google.","In the final version, opens the Google review."],
 plateTitle:["Plaquinha QR Code A5","Placa QR A5","A5 QR sign"],plateUrl:["Link do guia (o QR aponta para cá)","Link de la guía","Guide link"],
 plateWelcome:["Bem-vindo(a)! Seu guia digital está aqui.","¡Bienvenido(a)! Tu guía digital está aquí.","Welcome! Your digital guide is here."],
 plateScan:["Aponte a câmera do celular","Apunta la cámara del celular","Point your phone camera"],
 plateItems:["Wi-Fi · praias · agenda · trânsito ao vivo","Wi-Fi · playas · agenda · tráfico en vivo","Wi-Fi · beaches · events · live traffic"],
 platePng:["Gerar imagem","Generar imagen","Create image"],platePrint:["Imprimir","Imprimir","Print"],close:["Fechar","Cerrar","Close"],
 pngHint:["Toque e segure (ou clique direito) para salvar e imprimir em A5.","Mantén presionado para guardar e imprimir en A5.","Long-press to save and print on A5."],
 printFail:["Nesta visualização a impressão é bloqueada: use a imagem gerada.","Aquí la impresión está bloqueada: usa la imagen.","Printing is blocked here: use the image."],
 obT:["Como você está viajando?","¿Cómo estás viajando?","How are you travelling?"],
 obP:["Escolha e a gente mostra só o que faz sentido para você.","Elige y te mostramos solo lo que te sirve.","Pick one and we'll show only what fits you."],
 forYou:["Para você","Para ti","For you"],live:["ATUALIZADO","ACTUALIZADO","UPDATED"]
};
const t=k=>T[k]?L(T[k]):k;
const ic={
 casa:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
 praias:'<path d="M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
 transito:'<path d="M3 13l2-6h14l2 6v4H3zM5 17v2M19 17v2"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/>',
 agenda:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 comer:'<path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/>',
 delivery:'<rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
 bemestar:'<path d="M12 21c-4-2-7-5.5-7-9 2.5 0 5 1.5 7 4 2-2.5 4.5-4 7-4 0 3.5-3 7-7 9z"/><path d="M12 16c-1.5-2.5-1.5-6 0-9 1.5 3 1.5 6.5 0 9z"/>',
 experiencias:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 sos:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
 surf:'<path d="M3 18c3 0 4-2 6-2s3 2 6 2 4-2 6-2M4 14C6 7 11 4 17 4c-3 3-3 7-1 10"/>',
 cam:'<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
 ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
 lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',
 fam:'<circle cx="8" cy="6" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 21v-3a5 5 0 0 1 10 0v3M14 21v-2a3 3 0 0 1 6 0v2"/>',
 cas:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
 sol:'<circle cx="12" cy="5" r="3"/><path d="M12 8v7M8 22l4-7 4 7M7 12h10"/>',
 grp:'<circle cx="6" cy="7" r="2.5"/><circle cx="12" cy="6" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M2 20v-2a4 4 0 0 1 8 0M8 20v-3a4 4 0 0 1 8 0v3M14 20v-2a4 4 0 0 1 8 0"/>',
 all:'<path d="M4 6h16M4 12h16M4 18h16"/>'
};
const I=n=>`<svg class="i" viewBox="0 0 24 24">${ic[n]}</svg>`;
const PROFILES=[
 {k:"familia",i:"fam",c:"#e07a3f",t:["Família com crianças","Familia con niños","Family with kids"],s:["Mar calmo, sombra, estrutura","Mar calmo y sombra","Calm sea, shade"]},
 {k:"casal",i:"cas",c:"#c2416b",t:["Casal","Pareja","Couple"],s:["Praias bonitas e tranquilas","Playas lindas y tranquilas","Quiet beaches"]},
 {k:"solo",i:"sol",c:"#3c7a5a",t:["Solo","Solo/a","Solo"],s:["Trilhas e natureza","Senderos y naturaleza","Trails and nature"]},
 {k:"grupo",i:"grp",c:"#6a4bb3",t:["Amigos","Amigos","Friends"],s:["Quiosques e pôr do sol","Kioscos y atardecer","Beach bars, sunset"]},
 {k:"surf",i:"surf",c:"#1d6fa5",t:["Surfista","Surfista","Surfer"],s:["Previsão, picos, câmeras","Pronóstico y picos","Forecast and spots"]},
 {k:"all",i:"all",c:"#4a3a2e",t:["Quero ver tudo","Quiero ver todo","Show me everything"],all:1}
];
/*v11*/if(C.profFirst){const ix=PROFILES.findIndex(x=>x.k===C.profFirst);if(ix>0)PROFILES.unshift(PROFILES.splice(ix,1)[0])}
const BEACHES=C.beaches||[];
const CATS=[
 {k:"casa",t:["Sua Hospedagem","Tu Hospedaje","Your Stay"],s:["Check-in, regras, check-out","Check-in y reglas","Check-in, rules"]},
 {k:"praias",t:["Praias","Playas","Beaches"],s:["Do seu jeito, canto a canto","A tu manera","Your way"]},
 {k:"agenda",t:["Eventos da Semana","Eventos de la Semana","This Week's Events"],s:["Samba, música e festas","Samba, música y fiestas","Samba, music, parties"],live:1},
 {k:"transito",t:["Trânsito","Tráfico","Traffic"],s:["Tempo real, câmeras, TPA","Tiempo real, cámaras, TPA","Live times, cams, TPA"]},
 {k:"bemestar",t:["Bem-estar","Bienestar","Wellbeing"],s:["Yoga, massagem, terapias","Yoga, masajes, terapias","Yoga, massage, therapies"],need:"wellness"},
 {k:"experiencias",t:["Experiências","Experiencias","Experiences"],s:["Comunidades, trilhas, guias locais","Comunidades, senderos, guías","Communities, trails, guides"],need:"experiences"},
 {k:"comer",t:["Onde comer","Dónde comer","Where to eat"],s:["Indicações da casa","Recomendados","House picks"]},
 {k:"delivery",t:["Delivery","Delivery","Delivery"],s:["Comida no quarto","Comida a la pieza","Food to your room"]},
 {k:"sos",t:["Saúde & SOS","Salud y SOS","Health & SOS"],s:["24h, farmácias, telefones","24 h y farmacias","24h, pharmacies"],wide:1}
];
const cp=k=>(C.catPhotos||{})[k]||(C.photos||[])[0];
const link=(u,a,b,icon="ext")=>`<a class="lk" href="${esc(u)}" target="_blank" rel="noopener">${I(icon)}<span>${esc(L(a))}${b?`<small>${esc(L(b))}</small>`:""}</span></a>`;
const filler=()=>`<p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.</p><p>Ut enim ad minim veniam quis nostrud exercitation ullamco.</p>`;
const lockWrap=h=>`<div class="lock"><div class="lc">${sample?filler():h}</div><div class="lockbadge">${I("lock")}<span>${esc(t("locked"))}</span></div></div>`;
const wz=(q,raw)=>"https://waze.com/ul?q="+encodeURIComponent(raw?q:q+", Ubatuba SP")+"&navigate=yes&utm_source=almasperegrinas";
const maps=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q+", Ubatuba SP");
const place=(n,d,q,ph)=>`<div class="place"><div><b>${esc(n)}</b><small>${esc(L(d))}</small>${ph?`<small class="pw">${sample?"(12) •••• ••••":esc(ph)}</small>`:""}</div><a href="${esc(maps(q||n))}" target="_blank" rel="noopener">${lang==="en"?"Map":"Mapa"}</a></div>`;
const profObj=()=>PROFILES.find(p=>p.k===prof)||PROFILES[5];
const G=(h,d)=>`<div class="card glass" style="--d:${d||0}">${h}</div>`;
let di=0;const g=h=>G(h,di++);

const bookMsg=x=>x.msg?encodeURIComponent(L(x.msg).replace("{casa}",C.name)):encodeURIComponent(L(["Olá! Estou hospedado(a) na "+C.name+" e quero reservar: "+x.n,"¡Hola! Estoy en "+C.name+" y quiero reservar: "+x.n,"Hi! I'm staying at "+C.name+" and would like to book: "+x.n]));
function offer(x){
  const who=x.by==="casa"?`<span class="tag official">${L(["Da casa","De la casa","In-house"])}</span>`:x.by==="almas"?`<span class="tag official">${L(["Parceiro recomendado","Socio recomendado","Recommended partner"])}</span>`:x.by==="tbc"?`<span class="tag tbc">${L(["Base comunitária","Base comunitaria","Community-based"])}</span>`:"";
  const meta=[x.dur,x.price].filter(Boolean).map(esc).join(" · ");
  const wa=x.wa||C.whatsapp;
  return g(`${x.img?`<img src="${esc(x.img)}" alt="" loading="lazy" style="width:100%;aspect-ratio:${x.ar||"4/3"};object-fit:cover;object-position:${x.pos||"center"};border-radius:14px;margin:0 0 12px;display:block">`:""}${who}<h3>${esc(x.n)}</h3>${x.ind?`<p class="note" style="margin:-2px 0 8px">✦ ${esc(L(x.ind))}</p>`:""}<p>${esc(L(x.d))}</p>${meta?`<p class="note" style="margin:0 0 10px">${meta}</p>`:""}<div class="bact"><a href="#" data-book="${esc(wa||"")}" data-msg="${bookMsg(x)}">${L(x.cta||["Reservar pelo WhatsApp","Reservar por WhatsApp","Book on WhatsApp"])}</a>${x.map?`<a class="alt" href="${esc(maps(x.map))}" target="_blank" rel="noopener">${L(["Mapa","Mapa","Map"])}</a>`:""}${x.u?`<a class="alt" href="${esc(x.u)}" target="_blank" rel="noopener">${L(["Saiba mais","Más info","More"])}</a>`:""}</div>`);
}
function beachRow(b,i){
  const dots=[b.tags.includes("familia")?"#2ea06e":"",b.sul?"#f2a541":"",b.tags.includes("surf")?"#2868c8":""].filter(Boolean).map(c=>`<i style="background:${c}"></i>`).join("");
  return `<article class="beach glass" style="--d:${di++}"><button aria-expanded="false" data-b="${i}"><span class="bn"><b>${esc(b.n)}</b><small>${esc(L(b.d).split(" · ")[0])}</small></span><span class="bdot">${dots}</span><span class="chev">${I("chev")}</span></button>
  <div class="bbody"><div><div class="binner">
   <p class="note" style="margin:0">${esc(L(b.d))}</p>
   ${b.calm||b.wave?`<div class="corners">${b.calm?`<div class="corner calm"><b>${L(["Lado mais calmo","Lado más calmo","Calmer side"])}</b>${esc(L(b.calm))}</div>`:""}${b.wave?`<div class="corner wave"><b>${L(["Lado com mais onda","Lado con más olas","Rougher side"])}</b>${esc(L(b.wave))}</div>`:""}</div>`:""}
   ${b.tip?`<div class="tip"><b>${L(["Dica de local: ","Dato local: ","Local tip: "])}</b>${esc(L(b.tip))}</div>`:""}
   <div class="bact"><a class="wz" href="${esc(wz(b.q||b.n))}" target="_blank" rel="noopener">${L(["Tempo agora · Waze","Tiempo ahora · Waze","Time now · Waze"])}</a><a class="alt" href="${esc(maps(b.q||b.n))}" target="_blank" rel="noopener">${L(["Mapa","Mapa","Map"])}</a>${b.cam?`<a class="alt" href="${esc(b.cam)}" target="_blank" rel="noopener">${L(["Ver câmera","Ver cámara","Live cam"])}</a>`:""}</div>
  </div></div></div></article>`;
}

const fallsBlock=()=>g(`<span class="tag" style="background:rgba(200,60,40,.12);color:#9b2c1c">${L(["Cachoeiras: leia antes de ir","Cascadas: lee antes de ir","Waterfalls: read before you go"])}</span><h3>${L(["Segurança em primeiro lugar","Seguridad primero","Safety first"])}</h3><ul>
 <li>${L(["Choveu forte na serra nas últimas 24h? Deixe a cachoeira para outro dia.","¿Llovió fuerte en la sierra en las últimas 24 h? Deja la cascada para otro día.","Heavy rain up the mountain in the last 24h? Pick another day."])}</li>
 <li>${L(["Sinais de cabeça d'água: água ficando barrenta, galhos e folhas descendo, barulho mais forte, nível subindo. Saia da água e suba para a margem alta na hora.","Señales de crecida súbita: agua turbia, ramas bajando, más ruido, nivel subiendo. Sal del agua y sube a la orilla alta de inmediato.","Flash-flood signs: muddy water, branches coming down, louder roar, rising level. Get out and climb to high ground at once."])}</li>
 <li>${L(["Pedra molhada escorrega: use calçado com aderência e nunca pule em poço que você não conhece.","Las piedras mojadas resbalan: calzado con agarre y nunca saltes en pozones que no conoces.","Wet rock is slippery: wear grippy shoes and never jump into unknown pools."])}</li>
 <li>${L(["Vá acompanhado, avise alguém do seu roteiro e volte antes de escurecer: o sinal de celular é fraco.","Ve acompañado, avisa tu ruta y vuelve antes de que oscurezca.","Go with company, share your route and be back before dark."])}</li>
 <li>${L(["Receba alertas da Defesa Civil: mande o CEP 11680000 por SMS para 40199. Emergência: 193 (Bombeiros) e 199 (Defesa Civil).","Alertas de Defensa Civil: envía el CEP 11680000 por SMS al 40199. Emergencia: 193 y 199.","Civil Defence alerts: text postcode 11680000 to 40199. Emergency: 193 and 199."])}</li></ul>`)
 +(C.falls||[]).map(f=>g(`${f.guia?`<span class="tag tbc">${L(["Vá com guia","Ve con guía","Go with a guide"])}</span>`:`<span class="tag">${L(["Cachoeira","Cascada","Waterfall"])}</span>`}<h3>${esc(f.n)}</h3><p>${esc(L(f.d))}</p>${f.acc?`<p class="note" style="margin:0 0 10px">${esc(L(f.acc))}</p>`:""}<div class="bact"><a class="wz" href="${esc(wz(f.q||f.n))}" target="_blank" rel="noopener">${L(["Tempo agora · Waze","Tiempo ahora · Waze","Time now · Waze"])}</a><a class="alt" href="${esc(maps(f.q||f.n))}" target="_blank" rel="noopener">${L(["Mapa","Mapa","Map"])}</a></div>`)).join("");
const fmtDay=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3]);return{d:+m[3],w:d.toLocaleDateString({pt:"pt-BR",es:"es",en:"en"}[lang],{weekday:"short"}).replace(".",""),date:d}};

const V={
 casa:()=>(C.gallery&&C.gallery.length?`<div class="gal" style="display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 0 12px;padding-bottom:4px">${C.gallery.map(p=>`<img src="${esc(p)}" alt="" loading="lazy" style="flex:0 0 78%;height:210px;object-fit:cover;border-radius:16px;scroll-snap-align:start">`).join("")}</div>`:"")+g(`<h3>${L(["Horários","Horarios","Times"])}</h3><div class="time"><b>Check-in</b><span>${esc(L(C.checkin))}</span></div><div class="time"><b>Check-out</b><span>${esc(L(C.checkout))}</span></div>${C.breakfast?`<div class="time"><b>${L(["Café","Desayuno","Breakfast"])}</b><span>${esc(L(C.breakfast))}</span></div>`:""}`)
  +g(`<h3>${L(["Chegada e acesso","Llegada y acceso","Arrival"])}</h3>${lockWrap(`<p>${esc(L(C.access))}</p>`)}`)
  +g(`<h3>${L(["Combinados da casa","Acuerdos de la casa","House agreements"])}</h3><ul>${(C.rules||[]).map(r=>`<li>${esc(L(r))}</li>`).join("")}</ul>`)
  +(C.type==="casa"&&C.trash?g(`<h3>${L(["Coleta de lixo","Basura","Trash"])}</h3><p>${esc(L(C.trash))}</p>`):"")
  +`<div class="card glass chk" style="--d:${di++}"><h3>${L(["Check-out rápido","Check-out rápido","Quick check-out"])}</h3>${(C.checklist||[]).map((x,i)=>`<label><input type="checkbox"> ${esc(L(x))}</label>`).join("")}</div>`,

 praias:()=>{
  const p=profObj();let list=p.all?BEACHES:BEACHES.filter(b=>b.tags.includes(p.k));
  const surf=(p.k==="surf"||p.all)?g(`<span class="tag">Surf</span><h3>${L(["Previsão e câmeras do mar","Pronóstico y cámaras","Forecast & sea cams"])}</h3><div class="links">
   ${link("https://www.surfline.com/surf-report/itamambuca/5842041f4e65fad6a7708eb2","Surfline · Itamambuca",["Relatório e previsão","Reporte","Report"],"surf")}
   ${link("https://surfguru.com.br/previsao/brasil/sao-paulo/ubatuba/praia-grande","Surfguru · Praia Grande",["Ondas e vento por hora","Olas y viento","Waves & wind"],"surf")}
   ${link("https://www.windguru.cz/878282","Windguru · Praia Grande",["Vento e rajadas","Viento","Wind"],"surf")}
   ${link("https://www.climatempo.com.br/vento/570/ubatuba-sp",["Vento agora","Viento ahora","Wind now"],["Vento sul? Prefira as praias com ponto amarelo","¿Viento sur? Playas con punto amarillo","South wind? Yellow-dot beaches"],"surf")}
   ${link("https://www.youtube.com/results?search_query=no+click+certo+ubatuba+ao+vivo","No Click Certo",["Lives quase diárias dos picos","En vivo casi a diario","Near-daily live streams"],"cam")}
   ${link("https://www.instagram.com/ubatubasurfclub/","@ubatubasurfclub",["Previsão do dia nos stories","Pronóstico en stories","Daily forecast in stories"])}</div>`):"";
  return `${C.homeBeach?(()=>{const h=C.homeBeach;return g(`${h.img?`<img src="${esc(h.img)}" alt="" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin:0 0 12px;display:block">`:""}<span class="tag official">${L(["Aqui na porta","Aquí en la puerta","Right here"])}</span><h3>${esc(L(h.t))}</h3><ul style="margin:6px 0 10px 18px;padding:0;line-height:1.5">${h.items.map(x=>`<li style="margin:0 0 6px">${esc(L(x))}</li>`).join("")}</ul><div class="bact"><a href="${esc(maps(h.q||h.n+" Ubatuba"))}" target="_blank" rel="noopener">${lang==="en"?"Map":"Mapa"}</a></div>`)})():""}<div class="chips" style="--d:${di++}" role="group" aria-label="Perfil">${PROFILES.map(x=>`<button data-prof="${x.k}" aria-pressed="${x.k===p.k}">${esc(L(x.t))}</button>`).join("")}</div>
  <a class="alert rain" style="--d:${di++}" href="https://www.climatempo.com.br/previsao-do-tempo/15-dias/cidade/570/ubatuba-sp" target="_blank" rel="noopener">${I("ext")}<span><b>${L(["Vai chover?","¿Va a llover?","Will it rain?"])}</b> ${L(["Previsão de 15 dias para Ubatuba, com chance de chuva","Pronóstico de 15 días con probabilidad de lluvia","15-day forecast with rain chance"])}</span></a>
  <a class="alert" style="--d:${di++}" href="https://cetesb.sp.gov.br/praias/boletim-semanal/" target="_blank" rel="noopener">${I("ext")}<span>${L(["Antes do banho: balneabilidade da semana (CETESB)","Antes de bañarte: calidad del agua","Before swimming: water quality"])}</span></a>
  ${p.k==="surf"?surf:""}${(()=>{const nn=C.nearCount||0;if(!nn)return `<div class="bl">${list.map(beachRow).join("")}</div>`;const nearN=BEACHES.slice(0,nn).map(b=>b.n);const a=list.filter(b=>nearN.includes(b.n)),o=list.filter(b=>!nearN.includes(b.n));return `<p class="note" style="--d:${di++};margin:4px 2px 6px;font-weight:600">📍 ${L(["Pertinho de você","Cerca de ti","Near you"])}</p><div class="bl">${a.length?a.map(beachRow).join(""):`<p class="note">${L(["Nenhuma praia próxima com esse perfil. Veja as outras abaixo.","Ninguna cercana con ese perfil.","None nearby for this profile."])}</p>`}</div>${o.length?`<details class="more" style="--d:${di++};margin-top:10px"><summary style="cursor:pointer;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.7);font-weight:600">${L(["Ver outras praias de Ubatuba","Ver otras playas de Ubatuba","See other Ubatuba beaches"])} (${o.length})</summary><div class="bl" style="margin-top:8px">${o.map(beachRow).join("")}</div></details>`:""}`})()}${p.all?surf:""}${(C.falls&&C.falls.length)?fallsBlock():""}
  ${g(`<h3>${L(["Câmeras das praias ao vivo","Cámaras en vivo","Live beach cams"])}</h3><div class="links">${link("https://www.cxtv.com.br/camera-ao-vivo/ubatuba","CXTV",["Enseada, Toninhas, Praia Grande, Tenório","Varias playas","Several beaches"],"cam")}${link("https://ubacam.com.br/praias/","Ubacam",["Itamambuca, Perequê-Açu e mais","Varias playas","Several beaches"],"cam")}</div>`)}
  <p class="note" style="--d:${di++}"><span style="color:#2ea06e">●</span> ${L(["crianças","niños","kids"])} &nbsp;<span style="color:#f2a541">●</span> ${L(["protegida do vento sul","protegida del viento sur","sheltered from south wind"])} &nbsp;<span style="color:#2868c8">●</span> surf</p>`},

 agenda:()=>{
  const today=new Date();today.setHours(0,0,0,0);
  const near=(C.near||[]).map(z=>z.toLowerCase());const isNear=x=>near.some(z=>(x.bairro||"").toLowerCase().includes(z));
  const items=(C.agendaLive===false?[]:(AG.items||[])).map(x=>({...x,f:fmtDay(x.data)})).filter(x=>!x.f||x.f.date>=today).sort((a,b)=>((a.f?a.f.date:9e15)-(b.f?b.f.date:9e15))||(isNear(b)-isNear(a)));
  const dd=x=>x.f?Math.round((x.f.date-today)/864e5):99;
  const dated=items.filter(x=>x.f),rec=items.filter(x=>!x.f);
  const ev=x=>`<div class="ev"><div class="d">${x.f?`<small>${esc(x.f.w)}</small><b>${x.f.d}</b>`:`<small>${L(["toda","cada","every"])}</small><b style="font-size:13px">${esc(x.data)}</b>`}</div><div>${dd(x)===0?`<span class="badge hoje">${L(["Hoje","Hoy","Today"])}</span>`:dd(x)===1?`<span class="badge hoje">${L(["Amanhã","Mañana","Tomorrow"])}</span>`:""}${isNear(x)?`<span class="badge perto">${L(["Perto","Cerca","Nearby"])}</span>`:""}<b>${esc(x.titulo)}</b><small>${esc([x.hora,x.local,x.bairro].filter(Boolean).join(" · "))}</small><small>${esc(x.preco||"")}${x.status&&x.status!=="confirmado"?" · "+esc(x.status):""}</small>${x.fonte?`<a href="${esc(x.fonte)}" target="_blank" rel="noopener">${L(["ver fonte","ver fuente","source"])}</a>`:""}</div></div>`;
  return g(`<div class="upd"><i></i>${L(["Atualizada por IA todos os dias","Actualizada por IA cada día","Updated daily by AI"])}${AG.updated?" · "+esc(AG.updated):""}</div>`)
   +g(`<span class="tag">${L(["Próximos dias","Próximos días","Next days"])}</span>${dated.length?dated.slice(0,12).map(ev).join(""):`<p class="note">${L(["Sem eventos confirmados ainda. Volte mais tarde.","Aún sin eventos confirmados.","No confirmed events yet."])}</p>`}`)
   +(rec.length?g(`<span class="tag">${L(["Toda semana","Cada semana","Weekly"])}</span>${rec.map(ev).join("")}`):"")
   +g(`<h3>${L(["Calendário oficial","Calendario oficial","Official calendar"])}</h3><div class="time"><b>Ubafest</b><span>${L(["Av. Iperoig, todos os dias até 10/01, grátis","Av. Iperoig, hasta el 10/01, gratis","Av. Iperoig, daily to Jan 10, free"])}</span></div><div class="time"><b>31/12</b><span>${L(["Virada com show e fogos na Av. Iperoig","Año Nuevo con fuegos","New Year fireworks"])}</span></div><div class="time"><b>6 a 10/02</b><span>${L(["Carnaval 2027, blocos no Centro","Carnaval 2027","Carnival 2027"])}</span></div><div class="links" style="margin-top:8px">${link("https://turismo.ubatuba.sp.gov.br/eventos/",["Agenda oficial · Turismo Ubatuba","Agenda oficial","Official calendar"],null,"agenda")}</div>`)},

 transito:()=>g(`<div class="tpa"><span class="tag official">TPA</span><h3>${L(["Taxa ambiental de Ubatuba","Tasa ambiental de Ubatuba","Ubatuba environmental fee"])}</h3><p>${L(["Carro de fora que fica mais de 4 horas na cidade paga uma diária (TPA). Pague no site ou app ECO Ubatuba em até 30 dias após a saída, ou deixe a tag de pedágio cobrar sozinha. Placas de Ubatuba e cidades vizinhas são isentas.","Los autos de fuera que se quedan más de 4 horas pagan una tasa diaria (TPA). Se paga en el sitio o app ECO Ubatuba hasta 30 días después de salir, o con el tag de peaje. Patentes de Ubatuba y ciudades vecinas están exentas.","Out-of-town cars staying over 4 hours pay a daily fee (TPA). Pay on the ECO Ubatuba site or app within 30 days of leaving, or let your toll tag handle it. Local and neighbouring-city plates are exempt."])}</p><div class="bact"><a href="https://www.ecoubatuba.com.br/" target="_blank" rel="noopener">${L(["Pagar a TPA","Pagar la TPA","Pay the TPA"])}</a><a class="alt" href="https://apps.apple.com/br/app/id1636684853" target="_blank" rel="noopener">${L(["App iPhone","App iPhone","iPhone app"])}</a></div></div>`)
  +g(`<h3>${L(["Tempo real de viagem","Tiempo real de viaje","Live travel time"])}</h3><p class="note" style="margin:4px 0 10px">${L(["O Waze calcula com o trânsito deste minuto. Toque antes de sair.","Waze calcula con el tráfico de este minuto.","Waze uses this minute's traffic."])}</p><div class="bact"><a class="wz" href="${esc(wz("São Paulo, SP",1))}" target="_blank" rel="noopener">${L(["Até São Paulo","A São Paulo","To São Paulo"])}</a><a class="wz" href="${esc(wz("Centro"))}" target="_blank" rel="noopener">${L(["Até o Centro","Al Centro","To downtown"])}</a></div><div class="bact" style="margin-top:8px"><a class="alt" href="#" data-wzmap="1">${L(["Ver mapa de trânsito ao vivo","Ver mapa de tráfico en vivo","Show live traffic map"])}</a></div><div id="wzmap"></div>`)
  +g(`<h3>${L(["Câmeras das rodovias","Cámaras de carreteras","Highway cameras"])}</h3><div class="links">
   ${link("https://www23.concessionariatamoios.com.br/cameras","Tamoios (SP-099)",["Serra ao vivo","Sierra en vivo","Mountain section live"],"cam")}
   ${link("https://www23.concessionariatamoios.com.br/concessao/obras",["Tamoios · bloqueios","Tamoios · cierres","Tamoios · closures"],["Serra Antiga fecha com chuva forte","Cierra con lluvia","Closes in heavy rain"])}
   ${link("https://mobilidadesampa.com.br/2025/02/cameras-rio-santos-ao-vivo/",["Rio-Santos · câmeras DER","Rio-Santos · cámaras","Rio-Santos · cameras"],"km 55, 73, 83,5, 110,8","cam")}
   ${link("https://x.com/_dersp",["DER-SP · ocorrências","DER-SP · incidentes","DER-SP · incidents"],"Oswaldo Cruz (SP-125)")}</div>`)
  +g(`<h3>${L(["Fuja do pico","Evita el peak","Beat the rush"])}</h3><div class="time"><b>${L(["Sexta","Viernes","Friday"])}</b><span>${L(["Desça até 14h ou depois das 22h","Antes de las 14 h o después de las 22 h","Before 2 pm or after 10 pm"])}</span></div><div class="time"><b>${L(["Sábado","Sábado","Saturday"])}</b><span>${L(["Até 7h ou depois das 20h","Antes de las 7 h o después de las 20 h","Before 7 am or after 8 pm"])}</span></div><div class="time"><b>${L(["Volta","Regreso","Return"])}</b><span>${L(["Domingo: antes das 10h ou depois das 20h","Domingo: antes de las 10 h o tras las 20 h","Sunday: before 10 am or after 8 pm"])}</span></div>`)
  +g(`<h3>${L(["Rotas de fuga","Rutas alternativas","Escape routes"])}</h3>${lockWrap(`<ul><li>${L(["Para SP: Oswaldo Cruz é a mais curta. Travou ou choveu forte? Rio-Santos até Caraguá e suba pela Tamoios.","A SP: Oswaldo Cruz. ¿Taco o lluvia? Rio-Santos a Caraguá y Tamoios.","To SP: Oswaldo Cruz; if jammed, Rio-Santos to Caraguá and the Tamoios."])}</li><li>${L(["Na cidade: evite a Av. Iperoig das 17h à meia-noite durante o Ubafest; vá a pé pela orla.","Evita la Av. Iperoig de noche durante el Ubafest.","Avoid Av. Iperoig evenings during Ubafest."])}</li></ul>`)}`)
  +g(`<p style="margin:0">DER-SP <b>0800 055 5510</b><br>Tamoios <b>0800 545 000</b></p>`),

 bemestar:()=>g(`<p style="margin:0">${esc(L(C.wellnessIntro||["Tudo o que a casa oferece para você desacelerar, num só lugar. Escolha e reserve direto pelo WhatsApp.","Todo lo que la casa ofrece para bajar el ritmo. Reserva por WhatsApp.","Everything the house offers to help you slow down. Book on WhatsApp."]))}</p>`)+[...(C.wellness||[]),...(C.noGaia?[]:[GAIA])].map(offer).join(""),
 experiencias:()=>g(`<p style="margin:0">${esc(L(C.expIntro||["Vivências de baixo impacto, guiadas por quem é daqui. Cada reserva fortalece a comunidade e a mata.","Experiencias de bajo impacto con gente local.","Low-impact experiences led by locals."]))}</p>`)+(C.experiences||[]).map(offer).join(""),
 comer:()=>(C.partners||[]).map(p=>g(`${p.img?`<img src="${esc(p.img)}" alt="" loading="lazy" style="width:100%;aspect-ratio:${p.ar||"4/3"};object-fit:cover;object-position:${p.pos||"center"};border-radius:14px;margin:0 0 12px;display:block">`:""}<span class="tag official">${L(["Indicação Oficial da Casa","Recomendación de la Casa","House Official Pick"])}</span><h3>${esc(p.n)}</h3>${p.onde?`<p class="note" style="margin:-2px 0 8px">📍 ${esc(L(p.onde))}</p>`:""}<p>${esc(L(p.d))}</p>${p.c?lockWrap(`<p><b>${esc(p.c)}</b></p>`):""}${(p.ig||p.q)?`<div class="bact">${p.ig?`<a href="${esc(p.ig)}" target="_blank" rel="noopener">Instagram</a>`:""}${p.q?`<a class="alt" href="${esc(maps(p.q))}" target="_blank" rel="noopener">${lang==="en"?"Map":"Mapa"}</a>`:""}</div>`:""}`)).join("")
  +(C.eat||[]).map(sec=>g(`<span class="tag">${esc(L(sec.tag))}</span>${sec.items.map(x=>place(x.n,x.d,x.q,x.ph)).join("")}${sec.note?`<p class="note">${esc(L(sec.note))}</p>`:""}`)).join(""),

 delivery:()=>{
  const F=C.food||{mode:"open"};
  let h="";
  if(F.house)h+=g(`<span class="tag official">${L(["Da casa","De la casa","From the house"])}</span><h3>${esc(L(F.house.t))}</h3><p>${esc(L(F.house.d))}</p>`);
  if(F.mode==="own")return h;
  const list=(F.mode==="partners"?F.partners:(C.delivery||[]));
  h+=g(`<span class="tag">${L(F.mode==="partners"?["Parceiros da casa","Socios de la casa","House partners"]:["Entregam aqui","Entregan aquí","Deliver here"])}</span>${list.length?lockWrap(list.map(d=>`<div class="place"><div><b>${esc(d.n)}</b><small>${esc(L(d.d))}</small><small>${esc(d.c||"")}</small></div>${d.u?`<a href="${esc(d.u)}" target="_blank" rel="noopener">${L(["Pedir","Pedir","Order"])}</a>`:""}</div>`).join("")):`<p class="note">${L(["Lista em atualização.","Lista en actualización.","List being updated."])}</p>`}`);
  return h+g(link("https://www.ifood.com.br/",["iFood","iFood","iFood"],["Mais opções no app, com entrega no endereço da pousada","Más opciones en la app","More options in the app"]));
 },

 sos:()=>g(`<h3>${L(["Emergência","Emergencia","Emergency"])}</h3>${[["SAMU","192"],[L(["Bombeiros","Bomberos","Fire"]),"193"],[L(["Polícia","Policía","Police"]),"190"],[L(["Defesa Civil","Defensa Civil","Civil defence"]),"199"]].map(x=>`<div class="time"><b><a href="tel:${x[1]}">${x[1]}</a></b><span>${esc(x[0])}</span></div>`).join("")}`)
  +g(`${place("Santa Casa de Ubatuba",["Rua Conceição, 135 · PS adulto e infantil 24h · (12) 3834-3230","Urgencias 24 h","24h ER"],"Santa Casa de Ubatuba")}${place("Drogaria São Paulo 24h",["Rua Dona Maria Alves, 468 · (12) 3832-2997","Farmacia 24 h","24h pharmacy"],"Drogaria São Paulo Rua Dona Maria Alves 468")}${place("Drogasil 24h",["Av. Rio Grande do Sul · (12) 3832-6147","Farmacia 24 h","24h pharmacy"],"Drogasil Av Rio Grande do Sul Ubatuba")}`)
};

let slideI=0,slideT;
function renderHome(){
  const ph=C.heroVideo?[]:(C.photos||[]);
  $("#slides").innerHTML=C.heroVideo?`<div class="slide on"><video src="${esc(C.heroVideo)}" poster="${esc(C.heroPoster||(C.photos||[])[0]||"")}" autoplay muted loop playsinline preload="auto"></video></div>`:ph.map((p,i)=>`<div class="slide${i===slideI?" on":""}"><img src="${esc(p)}" alt=""></div>`).join("");
  $("#dots").innerHTML=ph.length>1?ph.map((_,i)=>`<i class="${i===slideI?"on":""}"></i>`).join(""):"";
  $("#hcopy").innerHTML=`${C.logoLight?`<img class="hlogo rise" src="${esc(C.logoLight)}" alt="${esc(C.name)}"${C.logoH?` style="height:${+C.logoH}px"`:""}>`:`<div class="hword rise">${esc(C.name)}</div>`}<h1 class="rise" style="animation-delay:.1s">${esc(t("hello"))}</h1><p class="rise" style="animation-delay:.2s">${esc(t("helloSub"))}</p>`;
  $("#ssid").textContent=C.wifi.ssid;$("#pw").textContent=sample?"••••••••":C.wifi.pass;
  $$("[data-i]").forEach(e=>{if(T[e.dataset.i])e.textContent=t(e.dataset.i)});
  $("#profLbl").textContent=t("forYou")+" · "+L(profObj().t);
  $("#grid").innerHTML=CATS.filter(c=>(c.k!=="delivery"||(C.food&&C.food.mode!=="hide"))&&(!c.need||(C[c.need]&&C[c.need].length))).map((c,i)=>`<button class="cat rise${c.wide?" wide":""}" style="animation-delay:${.3+i*.06}s" data-v="${c.k}">${(C.catVideos||{})[c.k]?`<video src="${esc(C.catVideos[c.k])}" poster="${esc(cp(c.k))}" autoplay muted loop playsinline preload="metadata"></video>`:`<img src="${esc(cp(c.k))}" alt="" loading="lazy">`}<span class="ci">${I(c.k)}</span>${c.live?`<span class="live"><i></i>${t("live")}</span>`:""}${c.need&&sample?`<span class="prem">Premium</span>`:""}<b>${esc(L(c.t))}</b><small>${esc(L(c.s))}</small></button>`).join("");
  $("#wmText").innerHTML=Array(60).fill("AMOSTRA EXCLUSIVA • ALMAS PEREGRINAS HOSPITALITY").map(s=>`<span>${s}</span>`).join("");
  $("#demoNote").textContent=L(C.note);
  $("#mSample").textContent=L(["Amostra","Muestra","Sample"]);$("#mFinal").textContent="Final";
  document.documentElement.lang={pt:"pt-BR",es:"es",en:"en"}[lang];
  if(cur)fillView(cur);
}
function rotate(){const s=$$(".slide"),d=$$("#dots i");if(s.length<2)return;s[slideI].classList.remove("on");d[slideI]&&d[slideI].classList.remove("on");slideI=(slideI+1)%s.length;s[slideI].classList.add("on");d[slideI]&&d[slideI].classList.add("on")}
slideT=setInterval(rotate,4500);

function fillView(k){
  const c=CATS.find(x=>x.k===k);di=0;
  $("#vbg").innerHTML=`<img src="${esc(cp(k))}" alt="">`;
  $("#vhero").innerHTML=`<img src="${esc(cp(k))}" alt=""><div><h2 id="vTitle">${esc(L(c.t))}</h2><small>${esc(L(c.s))}</small></div>`;
  $("#vBody").innerHTML=V[k]();
}
function rectInset(el){const r=el.getBoundingClientRect(),v=$("#view").getBoundingClientRect();return `inset(${Math.max(0,r.top)}px ${Math.max(0,v.right-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left-v.left)}px round 24px)`}
function openView(k,src){
  if(k==="praias"&&!prof){showOb();return}
  cur=k;fillView(k);const v=$("#view");
  openRect=src?rectInset(src):null;
  if(openRect){v.style.transition="none";v.style.clipPath=openRect;v.style.visibility="visible";void v.offsetWidth;v.style.transition="";v.style.clipPath=""}
  v.scrollTop=0;v.classList.add("on");$("#back").classList.add("on");
}
function closeView(){
  const v=$("#view");const src=cur&&document.querySelector(`.cat[data-v="${cur}"]`);
  if(src){v.style.clipPath=rectInset(src);setTimeout(()=>{v.style.clipPath=""},650)}
  v.classList.remove("on");$("#back").classList.remove("on");cur=null;
}
$("#view").addEventListener("scroll",()=>{const im=$("#vhero img");if(im)im.style.transform=`translateY(${Math.min(60,$("#view").scrollTop*.35)}px) scale(${1+Math.min(.15,$("#view").scrollTop/1500)})`},{passive:true});
function showOb(){
  $("#obT").textContent=t("obT");$("#obP").textContent=t("obP");
  $("#profs").innerHTML=PROFILES.map((p,i)=>`<button class="pf${p.all?" all":""}" style="transition-delay:${.12+i*.05}s" data-p="${p.k}" aria-pressed="${p.k===prof}"><span class="pi" style="background:${p.c}">${I(p.i)}</span><span><b>${esc(L(p.t))}</b>${p.all?"":`<small>${esc(L(p.s))}</small>`}</span></button>`).join("");
  $("#ob").classList.add("on");
}
let tt;function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2800)}
function setMode(s){sample=s;document.body.classList.toggle("sample",s);$("#mSample").setAttribute("aria-pressed",s);$("#mFinal").setAttribute("aria-pressed",!s);renderHome()}

$("#mSample").onclick=()=>setMode(true);$("#mFinal").onclick=()=>setMode(false);
$$("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;$$("[data-lang]").forEach(x=>x.setAttribute("aria-pressed",x===b));renderHome()});
$("#grid").onclick=e=>{const b=e.target.closest("[data-v]");if(b)openView(b.dataset.v,b)};
$("#back").onclick=closeView;
$("#changeProf").onclick=showOb;
$("#profs").onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;prof=b.dataset.p;try{localStorage.setItem("gProf",prof)}catch(x){}$("#ob").classList.remove("on");renderHome();setTimeout(()=>openView("praias",document.querySelector('.cat[data-v="praias"]')),250)};
$("#ob").onclick=e=>{if(e.target.id==="ob")$("#ob").classList.remove("on")};
$("#vBody").addEventListener("click",e=>{
  const c=e.target.closest("[data-prof]");if(c){prof=c.dataset.prof;try{localStorage.setItem("gProf",prof)}catch(x){}$("#profLbl").textContent=t("forYou")+" · "+L(profObj().t);fillView("praias");return}
  const b=e.target.closest("[data-b]");if(b){const a=b.parentElement,o=!a.classList.contains("open");a.classList.toggle("open",o);b.setAttribute("aria-expanded",o);return}
  const bk=e.target.closest("[data-book]");if(bk){e.preventDefault();if(sample||!bk.dataset.book){toast(t("demoWa"));return}window.open(`https://wa.me/${bk.dataset.book}?text=${bk.dataset.msg}`,"_blank");return}
  const w=e.target.closest("[data-wzmap]");if(w){e.preventDefault();const lat=C.lat||"-23.4339",lon=C.lng||"-45.0711",u=`https://embed.waze.com/iframe?zoom=12&lat=${lat}&lon=${lon}&pin=1`;$("#wzmap").innerHTML=`<div class="wzbox"><iframe src="${u}" title="Waze" loading="lazy" allowfullscreen></iframe></div><div class="bact" style="margin-top:8px"><a class="alt" href="${u}" target="_blank" rel="noopener">${L(["Abrir em tela cheia","Abrir en pantalla completa","Open full screen"])}</a></div>`;w.parentElement.remove();return}
  if(sample&&e.target.closest(".lock"))toast(t("lockedToast"));
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#plateModal").classList.remove("on");$("#ob").classList.remove("on");if(cur)closeView()}});
$("#copyWifi").onclick=async()=>{if(sample){toast(t("lockedToast"));return}try{await navigator.clipboard.writeText(C.wifi.pass);toast(t("copied"))}catch(err){toast(C.wifi.ssid+" · "+C.wifi.pass)}};
$("#waze").href=C.lat?`https://waze.com/ul?ll=${C.lat},${C.lng}&navigate=yes`:`https://waze.com/ul?q=${encodeURIComponent(C.address||C.name+" Ubatuba")}&navigate=yes`;
$("#gmaps").href=C.mapsUrl||`https://www.google.com/maps/dir/?api=1&destination=${C.lat},${C.lng}`;
/*v10*/const revUrl=()=>C.review||("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(C.name+" "+(C.address||"Ubatuba")));$("#review").onclick=$("#revcard").onclick=()=>window.open(revUrl(),"_blank");
$("#wa").onclick=()=>{const msg=encodeURIComponent(L(["Olá! Estou hospedado(a) na "+C.name+" e preciso de ajuda.","¡Hola! Estoy en "+C.name+" y necesito ayuda.","Hi! I'm staying at "+C.name+" and need help."]));if(C.whatsapp&&!sample)window.open(`https://wa.me/${C.whatsapp}?text=${msg}`,"_blank");else toast(t("demoWa"))};

function drawQR(){const u=$("#plUrl").value||location.href;$("#qr").innerHTML="";try{new QRCode($("#qr"),{text:u,width:360,height:360,colorDark:"#1a120c",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M})}catch(err){$("#qr").textContent="QR"}}
$("#openPlate").onclick=()=>{$("#plName").textContent=C.name;$("#plLogo").src=C.logo||"";if(!$("#plUrl").value)$("#plUrl").value=C.guideUrl||(location.origin+location.pathname);drawQR();$("#pngOut").innerHTML="";$("#plateModal").classList.add("on")};
$("#plUrl").addEventListener("change",drawQR);
$("#closePlate").onclick=()=>$("#plateModal").classList.remove("on");
$("#doPrint").onclick=()=>{let f=true;try{f=window.self!==window.top}catch(e){}try{window.print()}catch(e){f=true}if(f)setTimeout(()=>toast(t("printFail")),400)};
const ldImg=(u,co)=>new Promise(r=>{if(!u)return r(null);const i=new Image();if(co)i.crossOrigin="anonymous";i.onload=()=>{try{const c=document.createElement("canvas");c.width=c.height=2;const g=c.getContext("2d");g.drawImage(i,0,0,2,2);c.toDataURL();r(i)}catch(e){r(null)}};i.onerror=()=>r(null);i.src=new URL(u,document.baseURI).href});
const tint=(i,col)=>{const c=document.createElement("canvas");c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext("2d");g.drawImage(i,0,0);g.globalCompositeOperation="source-in";g.fillStyle=col;g.fillRect(0,0,c.width,c.height);return c};
$("#mkPng").onclick=async()=>{$("#pngOut").innerHTML=`<p class="note">⏳</p>`;const W=1748,H=2480,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);let lg=await ldImg(C.plateLogo,false);if(!lg&&!C.logoClaro)lg=await ldImg(C.logo,!/^(d|p)\//.test(C.logo||""));if(!lg&&C.logoClaro){const cl=await ldImg(C.logoClaro,false);if(cl)lg=tint(cl,C.brand||"#333")}if(!lg&&C.logo)lg=await ldImg(C.logo,true);if(lg&&lg.naturalWidth){try{const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");g.drawImage(lg,0,0,64,64);const d=g.getImageData(0,0,64,64).data;let n=0,sum=0;for(let k=0;k<d.length;k+=4)if(d[k+3]>100){n++;sum+=(d[k]+d[k+1]+d[k+2])/3}if(n&&sum/n>215)lg=tint(lg,C.brand||"#333")}catch(e){}}if(lg){const nw=lg.naturalWidth||lg.width,nh=lg.naturalHeight||lg.height,lh0=520,lw=Math.min(900,lh0*nw/nh),lh=lw*nh/nw;x.drawImage(lg,W/2-lw/2,140+(520-lh)/2,lw,lh)}x.textAlign="center";x.fillStyle=C.brand;x.font="700 96px Fraunces, Georgia, serif";x.fillText(C.name,W/2,820);x.fillStyle="#5b4a3c";x.font="500 56px Inter, sans-serif";x.fillText(t("plateWelcome"),W/2,910);const src=$("#qr canvas")||$("#qr img");x.fillStyle=C.brand;x.fillRect(W/2-560,1000,1120,1120);x.fillStyle="#fff";x.fillRect(W/2-530,1030,1060,1060);try{x.drawImage(src,W/2-480,1080,960,960)}catch(e){}x.fillStyle=C.brand;x.font="700 72px Inter, sans-serif";x.fillText(t("plateScan"),W/2,2250);x.fillStyle="#5b4a3c";x.font="500 52px Inter, sans-serif";x.fillText(t("plateItems"),W/2,2335);x.fillStyle="#8a7a6c";x.font="500 38px Inter, sans-serif";x.fillText("PT · ES · EN  |  Almas Peregrinas Hospitality",W/2,2425);let du="";try{du=cv.toDataURL("image/png")}catch(e){$("#pngOut").innerHTML=`<p class="note">Não consegui gerar a imagem. Use “Imprimir” e salve como PDF.</p>`;return}$("#pngOut").innerHTML=`<p class="note">${esc(t("pngHint"))}</p><img alt="Placa QR A5" src="${du}"><a class="btn" style="display:block;text-align:center;margin-top:8px" download="Plaquinha-QR-${esc((C.name||"guia").replace(/[^A-Za-z0-9]+/g,"-"))}.png" href="${du}">⬇️ Baixar imagem</a>`;$("#pngOut").scrollIntoView({behavior:"smooth"})};

if(MODE!=="demo"){const sg=$('.seg[aria-label="Modo"]');if(sg)sg.style.display="none"}
if(!HOST){const ob=$("#openPlate");if(ob)ob.style.display="none"}
renderHome();
if(TOUR){prof=null;try{localStorage.removeItem("gProf")}catch(e){}const c=k=>document.querySelector(`.cat[data-v="${k}"]`);const V=()=>$("#view");const st=[[800,()=>scrollTo({top:380,behavior:"smooth"})],[1800,()=>openView("casa",c("casa"))],[3000,()=>V().scrollTo({top:300,behavior:"smooth"})],[4400,()=>closeView()],[5100,()=>openView("praias",c("praias"))],[6300,()=>{const b=document.querySelector('#profs [data-p="'+(C.tourProf||"familia")+'"]');b&&b.click()}],[7700,()=>V().scrollTo({top:330,behavior:"smooth"})],[8500,()=>{const b=document.querySelector("#vBody [data-b]");b&&b.click()}],[9800,()=>closeView()],[10500,()=>openView("agenda",c("agenda"))],[11500,()=>V().scrollTo({top:260,behavior:"smooth"})],[12800,()=>closeView()],[13500,()=>{const k=c("bemestar")?"bemestar":"transito";openView(k,c(k))}],[14500,()=>V().scrollTo({top:240,behavior:"smooth"})],[15700,()=>closeView()],[16400,()=>{const r=$("#revcard");r&&r.scrollIntoView({behavior:"smooth",block:"center"})}],[17300,()=>{const r=$("#revcard");if(r){r.style.transition="transform .25s";r.style.transform="scale(.96)";setTimeout(()=>r.style.transform="",250)}}],[18100,()=>{if(C.review)location.href=C.review}]];st.forEach(([t,f])=>setTimeout(f,t))}
/* Agenda Viva central: todas as guias leem a mesma fonte, atualizada pela IA. Sem rede, usa o arquivo embutido. */
if(C.agendaUrl){try{const ac=new AbortController();setTimeout(()=>ac.abort(),5000);fetch(C.agendaUrl+(C.agendaUrl.includes("?")?"&":"?")+"t="+Date.now(),{cache:"no-store",signal:ac.signal}).then(r=>r.ok?r.json():null).then(j=>{if(j&&Array.isArray(j.items)){AG=j;if(cur==="agenda")fillView("agenda")}}).catch(()=>{})}catch(e){}}
}
