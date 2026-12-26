// Koleksiyonlar: isim, kısa tanım, halı kodları buradan değişir. İsim ve görseller prestigehali.com.tr'den.
// Kısa tanımlar taslaktır. Görseller: assets/hali/{id}-{sıra}.webp ve -s.webp; boy: [genişlik, yükseklik]
const KOLEKSIYONLAR=[
  {"id":"divan","ad":"Divan","tanim":"Açık tonlarda, işlemeli çerçeveli klasik desenler. Akrilik.","kod":["DVN 101","DVN 102","DVN 103","DVN 104","DVN 105","DVN 106"],"boy":[[554,800],[541,790],[541,793],[534,791],[543,789],[541,785]]},
  {"id":"buhara","ad":"Buhara","tanim":"Göbekli ve bordürlü, krem ağırlıklı desenler. Akrilik.","kod":["BHR 200","BHR 201","BHR 202","BHR 203","BHR 204","BHR 205"],"boy":[[474,761],[489,767],[485,755],[487,765],[484,753],[488,767]]},
  {"id":"bohem","ad":"Bohem","tanim":"Geometrik bloklar ve ince şeritler, bej ve gri. Akrilik.","kod":["BH 5001","BH 5002","BH 5003","BH 5004","BH 5005","BH 5006"],"boy":[[509,750],[501,747],[516,752],[535,800],[506,752],[510,764]]},
  {"id":"premium","ad":"Premium","tanim":"Sık işlenmiş çiçek desenleri ve sade bordürler. Akrilik.","kod":["4001","4002","4003","4004","4005","4006"],"boy":[[519,796],[522,796],[521,797],[519,799],[522,799],[522,799]]},
  {"id":"santana","ad":"Santana","tanim":"Çizgili ve dokulu modern yüzeyler, açık gri. Akrilik.","kod":["SN 406","SN 407","SN 410","SN 416","SN 420","SN 421"],"boy":[[1000,1448],[1000,1447],[1000,1448],[1000,1445],[1000,1444],[1000,1447]]},
  {"id":"nirvana","ad":"Nirvana","tanim":"Altın tonlu bordürler ve göbekli krem desenler. Akrilik.","kod":["301","302","303","304","305","306"],"boy":[[521,800],[522,800],[522,799],[522,799],[522,800],[519,798]]},
  {"id":"shark","ad":"Shark","tanim":"Sade zemin, belirgin çerçeve. Akrilik.","kod":["1002","1003","1004","1005","1006","1007"],"boy":[[522,799],[522,799],[521,800],[521,800],[521,800],[522,800]]},
  {"id":"lois","ad":"Lois","tanim":"Geometrik formlar ve soyut dokular. Akrilik.","kod":["5500","5501","5502","5503","5504","5505"],"boy":[[522,800],[521,800],[522,800],[522,800],[522,800],[522,800]]},
  {"id":"anadolu","ad":"Anadolu","tanim":"Kiremit ve bej dokunuşlu soyut geometri. Akrilik.","kod":["AN 1001","AN 1002","AN 1003","AN 1004","AN 1005","AN 1006"],"boy":[[507,764],[507,764],[503,764],[504,766],[509,765],[496,765]]},
  {"id":"style","ad":"Style","tanim":"Eskitme görünümlü klasik desenler, toprak tonları. Polipropilen ve polyester.","kod":["ST 2001","ST 2002","ST 2003","ST 2004","ST 2005","ST 2006"],"boy":[[494,770],[494,770],[489,770],[493,770],[491,770],[498,770]]},
  {"id":"hermes","ad":"Hermes","tanim":"Gri tonlarda soyut ve eskitme dokular. Polipropilen ve polyester.","kod":["HM 6001","HM 6002","HM 6003","HM 6004","HM 6006","HM 6007"],"boy":[[1000,1445],[1000,1445],[1000,1445],[1000,1447],[1000,1445],[998,1454]]},
  {"id":"touch","ad":"Touch","tanim":"Krem zeminde göbekli ve bordürlü desenler. Polipropilen ve polyester.","kod":["TO 347","TO 348","TO 349","TO 350","TO 356","TO 358"],"boy":[[1000,1445],[1000,1445],[1000,1445],[1000,1445],[1000,1445],[1000,1445]]},
  {"id":"aura","ad":"Aura","tanim":"Açık zeminde yumuşak madalyon ve çerçeveler. Polipropilen ve polyester.","kod":["AR 8001","AR 8002","AR 8003","AR 8004","AR 8005","AR 8006"],"boy":[[508,770],[505,770],[506,770],[508,770],[506,770],[508,770]]},
  {"id":"uren","ad":"Uren","tanim":"Yatay çizgiler ve baklava desenleri, gri ve krem. Polipropilen ve polyester.","kod":["601","602","603","604","605","606"],"boy":[[521,799],[521,800],[521,800],[522,800],[522,799],[522,800]]},
  {"id":"ventura","ad":"Ventura","tanim":"Etnik motifli, bej ve gri desenler. Polipropilen ve polyester.","kod":["VNT 101","VNT 102","VNT 103","VNT 104","VNT 109","VNT 110"],"boy":[[1000,1445],[1000,1444],[1000,1445],[1000,1447],[1000,1445],[1000,1447]]},
  {"id":"viola","ad":"Viola","tanim":"Ton üstü ton geometrik kabartmalar. Polipropilen ve polyester.","kod":["VIO 301","VIO 302","VIO 303","VIO 304","VIO 305","VIO 306"],"boy":[[1000,1445],[1000,1445],[1000,1445],[1000,1445],[1000,1445],[1000,1445]]},
  {"id":"wool-touch","ad":"Wool Touch","tanim":"Düz, yün görünümlü doğal dokular. Polipropilen ve polyester.","kod":["WLT 901","WLT 902","WLT 903","WLT 904"],"boy":[[513,764],[498,766],[499,763],[518,759]]},
  {"id":"eko-kilim","ad":"Eko Kilim","tanim":"Çizgisel desenli, canlı renk seçenekli kilim. Pamuk şönil.","kod":["EKO 118","EKO 119","EKO 120","EKO 123","EKO 319","EKO 335"],"boy":[[903,1373],[911,1374],[914,1373],[908,1370],[533,783],[543,1035]]},
  {"id":"vintage-kilim","ad":"Vintage Kilim","tanim":"Koyu tonlarda eskitme dokulu kilim. Pamuk şönil.","kod":["101","102","105","112","115","119"],"boy":[[522,800],[522,800],[522,800],[522,800],[522,800],[522,800]]},
  {"id":"liv-kilim","ad":"Liv Kilim","tanim":"Tek renk, sade dokulu kilim. Pamuk şönil.","kod":["LV 383","LV 384","LV 385","LV 387","LV 389","LV 390"],"boy":[[994,1453],[994,1453],[994,1453],[994,1453],[994,1453],[994,1453]]},
  {"id":"bukle-kilim","ad":"Bukle Kilim","tanim":"Gri melanj, bukle dokulu kilim. Pamuk şönil.","kod":["BK 480","BK 482","BK 484","BK 485","BK 486","BK 176"],"boy":[[507,763],[494,759],[500,762],[496,763],[496,766],[1000,1445]]}
];
// 2027 koleksiyonları: isim ve görseller yer tutucu
const KOLEKSIYONLAR_2027=[
  {id:'k1',ad:'KOLEKSİYON 01',kod:['HALI 01','HALI 02','HALI 03','HALI 04','HALI 05'],boy:[[1000,1567],[1000,1574],[1000,1550],[1000,1567],[1000,1563]]},
  {id:'k2',ad:'KOLEKSİYON 02',kod:['HALI 01','HALI 02','HALI 03','HALI 04','HALI 05','HALI 06'],boy:[[1000,1496],[1000,1524],[1000,1501],[1000,1508],[1000,1505],[1000,1539]]},
  {id:'k3',ad:'KOLEKSİYON 03',kod:['HALI 01','HALI 02','HALI 03','HALI 04','HALI 05','HALI 06'],boy:[[1000,1563],[1000,1563],[1000,1561],[1000,1548],[1000,1573],[1000,1566]]},
  {id:'k4',ad:'KOLEKSİYON 04',kod:['HALI 01','HALI 02','HALI 03','HALI 04','HALI 05'],boy:[[1000,1483],[1000,1476],[1000,1491],[1000,1498],[1000,1458]]},
  {id:'k5',ad:'KOLEKSİYON 05',kod:['HALI 01','HALI 02','HALI 03','HALI 04','HALI 05','HALI 06'],boy:[[1000,1523],[1000,1507],[1000,1519],[1000,1516],[1000,1540],[1000,1526]]},
  {id:'k6',ad:'KOLEKSİYON 06',kod:['HALI 01','HALI 02','HALI 03','HALI 04','HALI 05','HALI 06'],boy:[[1000,1497],[1000,1455],[1000,1463],[1000,1463],[1000,1494],[1000,1516]]}
];
const METIN='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.';
const ILETISIM='iletisim.html', INSTAGRAM='https://www.instagram.com/prestigehali/';

const gorsel=(K,i,sizes,acil)=>{const [w,h]=K.boy[i-1],y=`assets/hali/${K.id}-${i}`;
  return `<img src="${y}.webp" srcset="${y}-s.webp ${Math.min(K.id[0]==='k'&&w===1000?560:420,w)}w, ${y}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${K.ad} ${K.kod[i-1]}, üstten görünüm" ${acil?'fetchpriority="high"':'loading="lazy"'} draggable="false">`};

document.querySelector('.ust').innerHTML=`<div class="bar"><button class="ac" aria-expanded="false" aria-controls="menu">MENÜ</button>
<a href="index.html" aria-label="Prestige Halı ana sayfa"><span class="logo"></span></a></div>
<nav class="menu" id="menu"><button class="kolac" aria-expanded="false" aria-controls="kollar">Koleksiyonlar <span aria-hidden="true">&gt;</span></button>
<div class="kollar" id="kollar"><div><ul><li class="tam"><a href="koleksiyon2027.html">2027 Koleksiyonları</a></li><li class="tam"><a href="koleksiyonlar.html">Tüm koleksiyonlar</a></li>${KOLEKSIYONLAR.map((k,i)=>`<li><a href="koleksiyon.html?k=${i+1}">${k.ad}</a></li>`).join('')}</ul></div></div><a href="belgeler.html">Belgelerimiz &amp; Politikalarımız</a><a href="${ILETISIM}">İletişim</a></nav>`;
document.querySelector('.alt').innerHTML=`<a href="index.html" aria-label="Prestige Halı ana sayfa"><span class="logo"></span></a><nav aria-label="Alt bağlantılar"><a href="${ILETISIM}">İletişim</a><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></nav>`;

const kok=document.documentElement,ac=document.querySelector('.ac'),ortu=document.createElement('div');
ortu.className='ortu';document.body.append(ortu);
function menu(a){kok.classList.toggle('menu-acik',a);ac.setAttribute('aria-expanded',a);ac.textContent=a?'KAPAT':'MENÜ';
  document.querySelectorAll('main,.alt').forEach(e=>e.inert=a);if(!a)kollar(false)}
function kollar(a){const b=document.querySelector('.kolac');b.setAttribute('aria-expanded',a);document.querySelector('.kollar').classList.toggle('acik',a)}
document.querySelector('.kolac').onclick=e=>kollar(e.currentTarget.getAttribute('aria-expanded')!=='true');
ac.onclick=()=>menu(!kok.classList.contains('menu-acik'));
ortu.onclick=()=>menu(false);
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&kok.classList.contains('menu-acik')){menu(false);ac.focus()}});
addEventListener('pageshow',()=>{menu(false);vardi()});

const sakin=matchMedia('(prefers-reduced-motion:reduce)');

// Sayfa geçişi: perde ve üst çubuk gidilen sayfanın rengine döner, sonra sayfa açılır
const RENK={index:['#EDEDED','#01336A'],koleksiyonlar:['#EDEDED','#01336A'],koleksiyon2027:['#EDEDED','#01336A'],koleksiyon:['#01336A','#fff'],iletisim:['#EDEDED','#01336A'],belgeler:['#EDEDED','#01336A']};
const perde=document.createElement('div'),ust=document.querySelector('.ust');
perde.className='perde';document.body.append(perde);
let git=u=>{location.href=u},yolda=0;
function vardi(){yolda=0;kok.classList.remove('gidiyor');ust.style.cssText=''}
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const u=a.getAttribute('href'),r=RENK[(u.match(/^(\w+)\.html/)||[])[1]];
  if(u[0]==='#'){const h=document.querySelector(u);if(h){e.preventDefault();kay(h.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(kok).scrollPaddingTop))}return}
  if(!r)return;
  e.preventDefault();if(yolda)return;yolda=1;
  if(sakin.matches)return git(u);
  perde.style.background=r[0];ust.style.backgroundColor=r[0];ust.style.color=r[1];
  kok.classList.add('gidiyor');setTimeout(()=>git(u),520);
});

// Ağır kaydırma: fare tekerleği ve trackpad. Parmakla kaydırma telefonun kendi kaydırmasıdır.
// AGIRLIK büyüdükçe sayfa daha geç durur (ms), ADIM küçüldükçe daha az yol alır.
const AGIRLIK=230,ADIM=.8;
let hedef=0,yer=0,kare=0,son=0;
const sinir=y=>Math.max(0,Math.min(y,kok.scrollHeight-innerHeight));
function kay(y){
  if(sakin.matches)return scrollTo(0,y);
  if(!kare){yer=scrollY;son=performance.now();kare=requestAnimationFrame(akis)}
  hedef=sinir(y);
}
function akis(t){
  if(Math.abs(scrollY-yer)>3){kare=0;return} // klavye, kaydırma çubuğu ya da parmak devraldı
  const dt=Math.max(0,Math.min(50,t-son));son=t;
  yer+=(hedef-yer)*(1-Math.exp(-dt/AGIRLIK));
  if(Math.abs(hedef-yer)<.5)yer=hedef;
  scrollTo(0,yer);
  kare=yer===hedef?0:requestAnimationFrame(akis);
}
addEventListener('wheel',e=>{
  if(sakin.matches||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||kok.classList.contains('menu-acik')||kok.classList.contains('yakinda'))return;
  e.preventDefault();
  const d=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1)*ADIM;
  kay((kare?hedef:scrollY)+d);
},{passive:false});
addEventListener('touchstart',()=>{if(kare){cancelAnimationFrame(kare);kare=0}},{passive:true});
