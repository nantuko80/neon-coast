/* Neon Coast — mapa ilustrado da Leonida (desenho original, posições aproximadas) */
(function(){
const NS='http://www.w3.org/2000/svg';
const W=1000,H=1300;

/* Âncoras por zona: palavras-chave do campo "zona" → posição no mapa (aproximada) */
const ANCHORS=[
 ['peacock bay',850,948],['southside',812,976],['decor district',852,898],['shoreline',856,922],['vcia',770,928],['belville',866,700],['vespucci',912,972],['cottonmouth',742,1046],['wetman',706,1082],['bobcat key',492,992],['tallaloko',720,178],['breakwater',624,784],['emerald springs',590,646],['frogswater',676,330],['bonanza',548,300],['draper',212,232],['thirsty wolf',700,640],['three sheets',552,1190],['gibson',620,1120],['druthers',866,792],['palmis',832,892],['pearl house',222,200],
 ['ocean beach',902,905],['washington beach',906,935],['vice beach',900,880],['starfish',872,905],['rialto',862,882],['waxman',868,938],
 ['downtown',842,928],['bayside',846,905],['crosstown',826,940],['little cuba',812,952],['la perle',832,890],['stockyard',806,920],
 ['tequesta',840,960],['rockridge',808,888],['salton',820,968],['balsero',800,936],['aeroporto',770,930],['airport',770,930],
 ['terminal privado',772,922],['jack of hearts',826,940],['y hotel',906,935],['lucretia',842,928],['ajax',896,915],['vault',842,930],
 ['vyb',838,918],['penthouse',848,925],['sinfrontera',840,960],['tequesta',840,960],['vice city',838,930],['capri',740,1040],
 ['watson bay',705,1060],['waning sands',872,760],['leonard',870,780],
 ['hamlet',768,1030],['skeeter',770,1035],['mia',764,1026],
 ['key lento',560,1182],['maroon key',470,1215],['corsair key',640,1150],['keys',600,1170],['fleeca',565,1178],['brian',585,1172],
 ['moonstone',552,1186],['coastal auto',570,1176],['ammu',548,1180],['jason',575,1188],['mandy',560,1192],['crastenburg',615,1160],
 ['pelican valley',590,930],['grassrivers',630,905],['kingfisher',612,935],['bobcat bay',505,975],['southwind',650,995],
 ['mud club',300,300],['port gellhorn',230,215],['starlet',250,232],['delights',215,205],['alpha',255,238],['gellhorn',230,215],
 ['kelly',260,250],['celeiro',300,268],['sucata',205,240],['watkins',190,222],['bargain',240,210],['pearl house',222,200],
 ['hank',270,230],['kingpin',280,205],['avery',245,195],['trader',200,235],['thrillbilly',300,300],['dunk',318,245],
 ['ambrosia',640,600],['lake leonida',705,580],['lummox',600,160],['grayson',560,175],['kalaga',650,150],
 ['cruzeiro',940,990],['guarda costeira',930,1010],['mile zero',360,1250]
];
const COUNTY={'Mariana':[600,1160],'Vice-Dale':[835,930],'Kelly':[240,222],'Leonard':[868,770],'Lummox':[600,170]};
const CHAP_DEFAULT={0:[560,1182],1:[580,1175],2:[235,220],3:[835,930],4:[845,925],5:[848,925]};

function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function anchorFor(m){
  const z=(m.zona+' '+m.nome).toLowerCase();
  for(const [k,x,y] of ANCHORS) if(z.includes(k)) return [x,y];
  return (m.kind==='r'&&COUNTY[m.condado])||CHAP_DEFAULT[m.capitulo]||[600,700];
}
function autoPos(m){
  const [x,y]=anchorFor(m),h=hash(m.id),a=(h%360)*Math.PI/180,vc=x>740&&y>840&&y<1000,r=(vc?10:6)+(h>>9)%(vc?34:18);
  return [x+Math.cos(a)*r,y+Math.sin(a)*r];
}

/* ---------- desenho do mapa ---------- */
const LAND='M28 92 C200 76 380 70 540 72 C660 72 770 68 858 90 C888 98 904 122 910 160 C922 280 914 400 906 520 C898 640 900 760 904 840 C908 920 892 982 864 1020 C838 1058 792 1092 744 1100 C702 1106 670 1088 650 1056 C628 1020 612 990 594 960 C584 944 566 948 556 932 C540 904 552 880 534 860 C512 836 492 808 478 780 C466 754 474 730 466 706 C456 676 440 660 444 630 C448 604 472 600 466 576 C460 552 432 560 426 536 C420 510 444 494 436 466 C426 430 402 400 384 366 C364 330 340 300 312 280 C280 258 244 248 206 248 C150 248 96 246 60 232 C36 222 26 198 26 166 C26 132 22 104 28 92 Z';
const ISLAND_VC='M884 842 C892 836 900 840 902 852 L922 958 C924 972 918 980 910 978 C902 976 898 966 896 956 L880 860 C878 852 878 846 884 842 Z';
const KEYS=[[716,1112,22,9,-20],[688,1126,16,7,-24],[660,1140,24,9,-24],[628,1152,18,7,-20],[596,1166,28,10,-18],[560,1180,34,12,-14],
  [522,1196,20,8,-12],[492,1208,24,9,-10],[460,1218,18,7,-8],[430,1226,22,8,-6],[398,1234,16,6,-4],[364,1244,26,9,-2],[330,1252,14,6,0]];
const LABELS=[
 ['MOUNT KALAGA',650,128,22,'Lummox County'],['PORT GELLHORN',210,176,22,'Kelly County'],['AMBROSIA',600,648,22,'Lago Leonida'],
 ['GRASSRIVERS',640,860,24,'Mariana County'],['VICE CITY',800,1000,30,'Vice-Dale County'],['LEONIDA KEYS',470,1278,20,''],
 ['Waning Sands',872,736,13,''],['Hamlet',768,1052,13,''],['Key Lento',560,1210,13,''],['Gulf of Leonida',190,640,16,''],['Oceano Atlântico',955,560,15,'']
];
const DISTRICTS=[['Ocean Beach',925,905],['Washington Beach',930,945],['Downtown',842,922],['Little Cuba',808,958],['Crosstown',826,944],['La Perle',830,884],['Stockyard',796,918],['Tequesta',842,966],['Aeroporto',766,920],['Starfish Island',870,898]];

function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}

function drawBase(svg){
  svg.innerHTML=`
  <defs>
    <radialGradient id="sea" cx="62%" cy="70%" r="80%"><stop offset="0" stop-color="#13325a"/><stop offset=".55" stop-color="#0d1f3a"/><stop offset="1" stop-color="#070b1d"/></radialGradient>
    <linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1638"/><stop offset="1" stop-color="#160f2a"/></linearGradient>
    <radialGradient id="vcglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff2e88" stop-opacity=".55"/><stop offset=".5" stop-color="#ff8a3d" stop-opacity=".18"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
    <radialGradient id="pgglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd23f" stop-opacity=".35"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
    <pattern id="marsh" width="22" height="16" patternUnits="userSpaceOnUse"><path d="M2 8h7M13 3h6M12 13h7" stroke="#19e3c9" stroke-opacity=".28" stroke-width="1.6" stroke-linecap="round"/><circle cx="5" cy="13" r="1" fill="#19e3c9" fill-opacity=".3"/></pattern>
    <pattern id="grid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 .5H9M.5 0V9" stroke="#ffd23f" stroke-opacity=".22" stroke-width=".7"/><circle cx="4.5" cy="4.5" r=".9" fill="#ff2e88" fill-opacity=".55"/></pattern>
    <pattern id="trees" width="18" height="16" patternUnits="userSpaceOnUse"><path d="M4 13l4-8 4 8zM11 9l3-6 3 6z" fill="#19e3c9" fill-opacity=".16"/></pattern>
    <pattern id="waves" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M0 15c10-6 20-6 30 0s20 6 30 0" fill="none" stroke="#19e3c9" stroke-opacity=".07" stroke-width="1.2"/></pattern>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
    <path id="hw" d="M250 228 C340 260 420 330 470 420 C520 500 590 560 640 606 C700 660 760 760 800 860 C810 890 820 910 828 930 M640 606 C700 520 780 420 860 360 M828 930 C800 980 780 1010 768 1030 C740 1070 720 1100 716 1112 M716 1112 C680 1130 640 1146 596 1166 C560 1180 520 1196 470 1214 C420 1228 380 1238 330 1252 M640 606 C620 700 610 800 600 930"/>
    <clipPath id="landclip"><path d="${LAND}"/></clipPath>
  </defs>
  <rect x="-4000" y="-4000" width="9000" height="9300" fill="#070b1d"/><rect x="-500" y="-500" width="${W+1000}" height="${H+1000}" fill="url(#sea)"/>
  <rect x="-500" y="-500" width="${W+1000}" height="${H+1000}" fill="url(#waves)"/>
  <g stroke="#19e3c9" stroke-opacity=".08" stroke-width="1">${[200,400,600,800,1000,1200].map(y=>`<path d="M-500 ${y}H1500"/>`).join('')}${[200,400,600,800].map(x=>`<path d="M${x} -500V1800"/>`).join('')}</g>
  <path d="${LAND}" fill="none" stroke="#ff2e88" stroke-width="14" stroke-opacity=".35" filter="url(#glow)"/>
  ${KEYS.map(k=>`<ellipse cx="${k[0]}" cy="${k[1]}" rx="${k[2]+4}" ry="${k[3]+4}" transform="rotate(${k[4]} ${k[0]} ${k[1]})" fill="#ff2e88" fill-opacity=".25" filter="url(#soft)"/>`).join('')}
  <path d="${LAND}" fill="url(#land)"/>
  <g clip-path="url(#landclip)">
    <path d="M460 760 C520 820 560 900 600 960 C640 1020 680 1080 760 1090 C820 1060 830 980 800 900 C760 820 700 760 620 740 C560 726 500 730 460 760 Z" fill="#0f2a2e" opacity=".85"/>
    <path d="M460 760 C520 820 560 900 600 960 C640 1020 680 1080 760 1090 C820 1060 830 980 800 900 C760 820 700 760 620 740 C560 726 500 730 460 760 Z" fill="url(#marsh)"/>
    <g fill="none" stroke="#19e3c9" stroke-opacity=".25" stroke-width="1.4">
      <path d="M520 800 C560 850 600 880 620 940 C640 990 690 1020 720 1070"/><path d="M580 790 C610 830 650 870 660 920"/><path d="M700 830 C690 880 700 930 740 980"/>
    </g>
    <g fill="none" stroke="#b9a8cf" stroke-opacity=".22" stroke-width="1.4">
      ${[0,1,2,3,4,5].map(i=>`<ellipse cx="650" cy="160" rx="${150-i*22}" ry="${62-i*9}"/>`).join('')}
      ${[0,1,2,3].map(i=>`<ellipse cx="500" cy="150" rx="${80-i*16}" ry="${36-i*7}"/>`).join('')}
    </g>
    <path d="M420 92 C520 120 640 110 760 96 C820 120 840 180 800 230 C700 250 560 240 440 220 C400 180 400 130 420 92Z" fill="url(#trees)"/>
    <g fill="none" stroke="#b9a8cf" stroke-opacity=".18" stroke-width="1.2" stroke-dasharray="6 6"><path d="M380 250 C520 280 700 290 906 300"/><path d="M466 700 C600 690 760 700 904 720"/><path d="M560 300 C560 420 560 560 560 700"/></g>
    <path d="M610 144 l14-22 14 22z M640 150 l18-30 18 30z M676 146 l12-18 12 18z" fill="#b9a8cf" fill-opacity=".35"/>
    <ellipse cx="702" cy="572" rx="70" ry="54" fill="#0d1f3a"/>
    <ellipse cx="702" cy="572" rx="70" ry="54" fill="none" stroke="#19e3c9" stroke-opacity=".45" stroke-width="2"/>
    <circle cx="240" cy="222" r="70" fill="url(#pgglow)"/>
    <circle cx="830" cy="928" r="140" fill="url(#vcglow)"/>
    <path d="M760 860 C790 846 840 846 880 860 L896 980 C860 1000 806 998 770 984 C752 950 750 900 760 860 Z" fill="url(#grid)"/>
    <circle cx="640" cy="606" r="22" fill="url(#pgglow)"/>
    <circle cx="330" cy="268" r="7" fill="url(#pgglow)"/><circle cx="330" cy="268" r="1.6" fill="#ffd23f"/><circle cx="420" cy="320" r="7" fill="url(#pgglow)"/><circle cx="420" cy="320" r="1.6" fill="#ffd23f"/><circle cx="470" cy="430" r="7" fill="url(#pgglow)"/><circle cx="470" cy="430" r="1.6" fill="#ffd23f"/><circle cx="520" cy="500" r="7" fill="url(#pgglow)"/><circle cx="520" cy="500" r="1.6" fill="#ffd23f"/><circle cx="590" cy="560" r="7" fill="url(#pgglow)"/><circle cx="590" cy="560" r="1.6" fill="#ffd23f"/><circle cx="760" cy="760" r="7" fill="url(#pgglow)"/><circle cx="760" cy="760" r="1.6" fill="#ffd23f"/><circle cx="800" cy="860" r="7" fill="url(#pgglow)"/><circle cx="800" cy="860" r="1.6" fill="#ffd23f"/><circle cx="860" cy="360" r="7" fill="url(#pgglow)"/><circle cx="860" cy="360" r="1.6" fill="#ffd23f"/><circle cx="880" cy="520" r="7" fill="url(#pgglow)"/><circle cx="880" cy="520" r="1.6" fill="#ffd23f"/><circle cx="890" cy="640" r="7" fill="url(#pgglow)"/><circle cx="890" cy="640" r="1.6" fill="#ffd23f"/><circle cx="300" cy="230" r="7" fill="url(#pgglow)"/><circle cx="300" cy="230" r="1.6" fill="#ffd23f"/><circle cx="150" cy="215" r="7" fill="url(#pgglow)"/><circle cx="150" cy="215" r="1.6" fill="#ffd23f"/><circle cx="90" cy="190" r="7" fill="url(#pgglow)"/><circle cx="90" cy="190" r="1.6" fill="#ffd23f"/><circle cx="560" cy="175" r="7" fill="url(#pgglow)"/><circle cx="560" cy="175" r="1.6" fill="#ffd23f"/><circle cx="740" cy="180" r="7" fill="url(#pgglow)"/><circle cx="740" cy="180" r="1.6" fill="#ffd23f"/><circle cx="768" cy="1030" r="7" fill="url(#pgglow)"/><circle cx="768" cy="1030" r="1.6" fill="#ffd23f"/><circle cx="612" cy="935" r="7" fill="url(#pgglow)"/><circle cx="612" cy="935" r="1.6" fill="#ffd23f"/>
  </g>
  <path d="${LAND}" fill="none" stroke="#ff8ab8" stroke-width="2" stroke-opacity=".8"/>
  <path d="${ISLAND_VC}" fill="url(#land)" stroke="#ff8ab8" stroke-width="1.6"/>
  <path d="${ISLAND_VC}" fill="url(#grid)" opacity=".8"/>
  <path d="M902 846 L922 958" stroke="#ffd23f" stroke-opacity=".7" stroke-width="2"/>
  ${KEYS.map(k=>`<ellipse cx="${k[0]}" cy="${k[1]}" rx="${k[2]}" ry="${k[3]}" transform="rotate(${k[4]} ${k[0]} ${k[1]})" fill="url(#land)" stroke="#ff8ab8" stroke-width="1.4"/>`).join('')}
  <g fill="none" stroke-linecap="round">
    <use href="#hw" stroke="#ff8a3d" stroke-width="7" stroke-opacity=".22" filter="url(#soft)"/>
    <use href="#hw" stroke="#ff8a3d" stroke-width="2.4" stroke-opacity=".85"/>
    <path d="M828 930 L896 900 M836 952 L904 944 M844 908 L888 870" stroke="#ffd23f" stroke-width="1.6" stroke-opacity=".8"/>
  </g>
  <g id="labels" font-family="Anton, Impact, sans-serif">
    ${LABELS.map(l=>`<text x="${l[1]}" y="${l[2]}" text-anchor="middle" font-size="${l[3]}" fill="${l[3]>=20?'#fdf3ff':'#b9a8cf'}" ${l[0]==='Gulf of Leonida'||l[0]==='Oceano Atlântico'?'font-style="italic" fill-opacity=".55"':''} letter-spacing="${l[3]>=20?2:0.5}" paint-order="stroke" stroke="#0b0716" stroke-width="${l[3]>=20?5:3}">${l[0]}</text>${l[4]?`<text x="${l[1]}" y="${l[2]+16}" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="11" fill="#b9a8cf" paint-order="stroke" stroke="#0b0716" stroke-width="3">${l[4]}</text>`:''}`).join('')}
  </g>
  <g id="districts" font-family="Manrope, sans-serif" font-weight="800" font-size="6.5" fill="#fdf3ff" fill-opacity=".85">
    ${DISTRICTS.map(d=>`<text x="${d[1]}" y="${d[2]}" text-anchor="middle" paint-order="stroke" stroke="#0b0716" stroke-width="1.6">${d[0]}</text>`).join('')}
  </g>
  <g transform="translate(110 1130)" font-family="Anton, Impact, sans-serif">
    <circle r="46" fill="none" stroke="#b9a8cf" stroke-opacity=".35"/><circle r="34" fill="none" stroke="#b9a8cf" stroke-opacity=".2"/>
    <path d="M0 -58 L9 0 L0 10 L-9 0Z" fill="#ff2e88"/><path d="M0 58 L9 0 L0 -10 L-9 0Z" fill="#3a2c55"/>
    <text y="-64" text-anchor="middle" font-size="16" fill="#fdf3ff">N</text>
  </g>
  <g transform="translate(60 900)">
    <text font-family="Anton, Impact, sans-serif" font-size="58" fill="#fdf3ff" letter-spacing="3">LEONIDA</text>
    <text y="24" font-family="Manrope, sans-serif" font-weight="700" font-size="14" fill="#b9a8cf">Estado do sol, dos jacarés e das más decisões</text>
    <rect y="36" width="230" height="6" rx="3" fill="#ff2e88"/><rect x="0" y="36" width="150" height="6" rx="3" fill="#ff8a3d"/><rect y="36" width="70" height="6" rx="3" fill="#ffd23f"/>
  </g>
  <g id="pins"></g>`;
}

/* ---------- pins, pan e zoom ---------- */
const COL={historia:'#ff2e88',opcional:'#19e3c9',tarefa:'#ffd23f'};
const RCOL={penhores:'#ff8a3d',joalharias:'#ffd23f',payday:'#19e3c9',bancos:'#ff2e88',cofres:'#ff5c5c',gangs:'#b98cff'};
const isDone=m=>m.kind==='r'?!!NC.st.rdone[m.id]:!!NC.st.done[m.id];
const find=id=>NC.all().find(x=>x.id===id)||NC.roubos().find(x=>x.id===id);
let svg,world,pinsG,routeG,route=null,k=1,tx=0,ty=0,sel=null,edit=false,filt={cap:'all',todo:false,layer:'m'},ready=false;

let lastK=0;
function apply(){
  if(ready&&!edit&&Math.abs(Math.log(k/(lastK||k)))>0.12){lastK=k;render()}
  world.setAttribute('transform',`translate(${tx} ${ty}) scale(${k})`);
  const s=(k<1.5?0.72:1)/Math.min(k,6);
  pinsG.parentNode.querySelectorAll('g[data-id],g[data-cl],g[data-rt]').forEach(g=>g.setAttribute('transform',`translate(${g.dataset.x} ${g.dataset.y}) scale(${s*(g.dataset.id&&g.dataset.id===sel?1.35:1)})`));
  svg.classList.toggle('zoomed',k>=1.8);
}
function fit(){
  const r=svg.getBoundingClientRect(),sc=Math.min(r.width/W,r.height/H)*0.98;
  k=sc;tx=(r.width-W*sc)/2;ty=(r.height-H*sc)/2;apply();
}
function zoomAt(f,cx,cy){
  const r=svg.getBoundingClientRect(),min=Math.min(r.width/W,r.height/H)*0.9,nk=Math.max(min,Math.min(min*14,k*f));
  const px=cx-r.left,py=cy-r.top;tx=px-(px-tx)*(nk/k);ty=py-(py-ty)*(nk/k);k=nk;apply();
}
function focusOn(x,y,z){
  const r=svg.getBoundingClientRect(),min=Math.min(r.width/W,r.height/H);k=min*z;tx=r.width/2-x*k;ty=r.height*0.42-y*k;apply();
}
function posOf(m){const p=NC.st.pos&&NC.st.pos[m.id];return p?[p[0],p[1]]:autoPos(m)}
function visible(){
  if(filt.layer==='r')return NC.roubos().filter(r=>!filt.todo||!NC.st.rdone[r.id]);
  return NC.all().filter(m=>(filt.cap==='all'||String(m.capitulo||1)===filt.cap||(filt.cap==='1'&&m.capitulo===0))&&(!filt.todo||!NC.st.done[m.id]));
}
function drawPins(){lastK=k;render();drawRoute();apply()}
function drawRoute(){if(!routeG)return;routeG.innerHTML='';if(!route||filt.layer!=='r')return;
  const pts=route.map(id=>{const m=find(id);return m?posOf(m):null}).filter(Boolean);if(pts.length<2)return;
  const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
  el('path',{d,fill:'none',stroke:'#ff2e88','stroke-width':10,'stroke-opacity':.25,'vector-effect':'non-scaling-stroke',filter:'url(#soft)'},routeG);
  el('path',{d,fill:'none',stroke:'#ffd23f','stroke-width':3,'stroke-dasharray':'8 6','stroke-linecap':'round','vector-effect':'non-scaling-stroke'},routeG);
  pts.forEach((p,i)=>{const g=el('g',{'data-rt':i,'data-x':p[0],'data-y':p[1]},routeG);const c=el('g',{transform:'translate(16 -34)'},g);el('circle',{r:10,fill:'#ffd23f',stroke:'#0b0716','stroke-width':2},c);const t=el('text',{y:4,'text-anchor':'middle','font-family':'JetBrains Mono, monospace','font-weight':700,'font-size':11,fill:'#1a0614'},c);t.textContent=i+1});
}
function render(){
  const ms=visible();pinsG.innerHTML='';
  const R=(k<1.5?26:34)/k,cl=[];
  for(const m of ms){
    const [x,y]=posOf(m);
    if(edit||m.id===sel||(route&&filt.layer==='r'&&route.includes(m.id))){cl.push({x,y,ms:[m],solo:true});continue}
    let c=cl.find(c=>!c.solo&&Math.hypot(c.x-x,c.y-y)<R);
    if(c){c.ms.push(m);c.x+=(x-c.x)/c.ms.length;c.y+=(y-c.y)/c.ms.length}else cl.push({x,y,ms:[m]});
  }
  for(const c of cl){
    if(c.ms.length>1){
      const todo=c.ms.filter(m=>!isDone(m)).length,warn=c.ms.some(m=>m.kind!=='r'&&!isDone(m)&&(m.antesDeComecar.semRetorno||m.antesDeComecar.saveManual));
      const g=el('g',{'data-cl':c.ms.map(m=>m.id).join(','),'data-x':c.x,'data-y':c.y,class:'pin',tabindex:0,role:'button','aria-label':`${c.ms.length} locais aqui, toca para aproximar`},pinsG);
      const r=c.ms.length>9?19:16;
      el('circle',{r:r+9,fill:todo?'#ff2e88':'#6d5a8c','fill-opacity':.22,filter:'url(#soft)'},g);
      el('circle',{r:r+4,fill:'none',stroke:todo?'#ff2e88':'#6d5a8c','stroke-width':2,'stroke-opacity':.7,'stroke-dasharray':'3 3'},g);
      el('circle',{r,fill:'#140d24',stroke:todo?'#ff2e88':'#6d5a8c','stroke-width':3},g);
      const t=el('text',{y:4.5,'text-anchor':'middle','font-family':'JetBrains Mono, monospace','font-weight':600,'font-size':13,fill:'#fdf3ff'},g);t.textContent=c.ms.length;
      if(warn) el('circle',{cx:r*.75,cy:-r*.75,r:5,fill:'#ff5c5c',stroke:'#0b0716','stroke-width':1.5},g);
      continue;
    }
    const m=c.ms[0],x=c.x,y=c.y;
    if(m.kind==='r'){const done=isDone(m),col=done?'#6d5a8c':(RCOL[m.cat]||'#ff8a3d');
      const g=el('g',{'data-id':m.id,'data-x':x,'data-y':y,class:'pin',tabindex:0,role:'button','aria-label':m.nome},pinsG);
      el('ellipse',{cx:0,cy:2,rx:9,ry:3,fill:'#000','fill-opacity':.45},g);
      if(m.id===sel) el('circle',{cx:0,cy:-14,r:20,fill:col,'fill-opacity':.35,filter:'url(#soft)'},g);
      el('path',{d:'M0 0 L-6 -6 H-11 a4 4 0 0 1 -4 -4 V-24 a4 4 0 0 1 4 -4 H11 a4 4 0 0 1 4 4 V-10 a4 4 0 0 1 -4 4 H6 Z',fill:col,stroke:'#0b0716','stroke-width':2},g);
      if(done) el('path',{d:'M-5 -17 l3.5 3.5 7 -7',fill:'none',stroke:'#fdf3ff','stroke-width':2.4,'stroke-linecap':'round','stroke-linejoin':'round'},g);
      else{const t=el('text',{x:0,y:-13,'text-anchor':'middle','font-family':'JetBrains Mono, monospace','font-weight':700,'font-size':12,fill:'#1a0614'},g);t.textContent='$'}
      continue}
    const done=!!NC.st.done[m.id],col=done?'#6d5a8c':(COL[m.tipo]||COL.historia),warn=m.antesDeComecar.semRetorno||m.antesDeComecar.saveManual;
    const g=el('g',{'data-id':m.id,'data-x':x,'data-y':y,class:'pin',tabindex:0,role:'button','aria-label':m.nome},pinsG);
    el('ellipse',{cx:0,cy:2,rx:9,ry:3,fill:'#000','fill-opacity':.45},g);
    if(m.id===sel) el('circle',{cx:0,cy:-16,r:20,fill:col,'fill-opacity':.35,filter:'url(#soft)'},g);
    el('path',{d:'M0 0 C-4 -6 -13 -11 -13 -19 A13 13 0 1 1 13 -19 C13 -11 4 -6 0 0Z',fill:col,stroke:'#0b0716','stroke-width':2},g);
    if(done) el('path',{d:'M-5 -19 l3.5 3.5 7 -7',fill:'none',stroke:'#fdf3ff','stroke-width':2.4,'stroke-linecap':'round','stroke-linejoin':'round'},g);
    else{const t=el('text',{x:0,y:-15,'text-anchor':'middle','font-family':'JetBrains Mono, monospace','font-weight':600,'font-size':10,fill:'#1a0614'},g);t.textContent=m.ordem}
    if(warn&&!done) el('circle',{cx:10,cy:-30,r:5,fill:'#ff5c5c',stroke:'#0b0716','stroke-width':1.5},g);
  }
  document.getElementById('mcount').textContent=`${ms.length} ${filt.layer==='r'?'roubos':'missões'} no mapa`;
}
function openCluster(g){
  const ids=g.dataset.cl.split(','),ps=ids.map(id=>posOf(find(id)));
  const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  const span=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),8),r=svg.getBoundingClientRect();
  const nk=Math.min(Math.min(r.width,r.height)*0.55/span,Math.min(r.width/W,r.height/H)*14);
  const target=Math.max(nk,k*1.8);k=target;tx=r.width/2-cx*k;ty=r.height*0.45-cy*k;apply();
}
function sheet(id){
  sel=id;const m=find(id),box=document.getElementById('msheet');
  if(!m){box.hidden=true;drawPins();return}
  if(m.kind==='r'){const e=NC.esc,done=isDone(m);box.hidden=false;
    box.innerHTML=`<div class="grab" aria-hidden="true"></div><div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start"><div><div class="cs">${e(m.catNome)}</div><div class="d" style="font-size:24px;margin:2px 0 4px">${e(m.nome)}</div><div class="cs">${e(m.zona)} · ${e(m.condado)}</div></div><button class="tick" type="button" id="mclose" aria-label="Fechar" style="flex:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
     <div class="flags" style="margin-top:10px">${m.take?`<span class="tag t-yel mono">${e(m.take)}</span>`:''}${m.seguranca?`<span class="tag t-mut">Segurança ${e(m.seguranca)}</span>`:''}${m.codigo?`<span class="tag t-teal mono">Código ${e(m.codigo)}</span>`:''}</div>
     ${m.valiosos?`<p style="margin:10px 0 0;font-size:14px">${e(m.valiosos)}</p>`:''}${m.notas?`<p style="margin:8px 0 0;font-size:13px;color:#b9a8cf">${e(m.notas)}</p>`:''}
     <p style="margin:8px 0 0;font-size:12px;color:#b9a8cf">Desbloqueia: ${e(m.desbloqueio)}</p>
     <div style="display:flex;gap:8px;margin-top:14px"><button class="btn b2" type="button" id="mdone" aria-pressed="${done}">${done?'Feito':'Marcar feito'}</button><a class="btn b1" href="#roubos">Ver na lista</a></div>`;
    document.getElementById('mclose').onclick=()=>{sel=null;box.hidden=true;drawPins()};
    document.getElementById('mdone').onclick=()=>{NC.toggleR(m.id);sheet(id)};drawPins();return}
  const a=m.antesDeComecar,done=!!NC.st.done[m.id],e=NC.esc;
  box.hidden=false;
  box.innerHTML=`<div class="grab" aria-hidden="true"></div>
   <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start">
    <div><div class="cs">Cap. ${m.capitulo||1} · ${e((NC.TIPO[m.tipo]||NC.TIPO.historia)[0])}</div><div class="d" style="font-size:26px;margin:2px 0 4px">${e(m.nome)}</div><div class="cs">${e(m.personagem)} · ${e(m.zona)}</div></div>
    <button class="tick" type="button" id="mclose" aria-label="Fechar" style="flex:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
   </div>
   ${(a.semRetorno||a.saveManual)?`<p style="margin:10px 0 0;color:#ff8a3d;font-size:13px;font-weight:700">Faz um save manual antes de começar.</p>`:''}
   ${m.dicas[0]?`<p style="margin:10px 0 0;font-size:14px">${e(m.dicas[0].texto)}</p>`:''}
   <div style="display:flex;gap:8px;margin-top:14px"><button class="btn b2" type="button" id="mdone" aria-pressed="${done}">${done?'Feita':'Marcar feita'}</button><a class="btn b1" href="#missao-${e(m.id)}">Ver ficha</a></div>
   ${edit?`<p style="margin:10px 0 0;font-size:12px;color:#b9a8cf">Modo editar: arrasta o pin para a posição certa. <button type="button" id="mreset" style="background:none;border:0;color:#ff2e88;font-weight:800;cursor:pointer;padding:6px 0">Repor posição</button></p>`:''}`;
  document.getElementById('mclose').onclick=()=>{sel=null;box.hidden=true;drawPins()};
  document.getElementById('mdone').onclick=()=>{NC.toggleDone(m.id);sheet(id)};
  const rs=document.getElementById('mreset');if(rs)rs.onclick=()=>{if(NC.st.pos)delete NC.st.pos[m.id];NC.save();drawPins()};
  drawPins();
}
function toWorld(cx,cy){const r=svg.getBoundingClientRect();return[(cx-r.left-tx)/k,(cy-r.top-ty)/k]}

function bind(){
  const pts=new Map();let drag=null,moved=false,startD=0,startK=1,pinDrag=null,downPin=null;
  svg.addEventListener('pointerdown',e=>{
    svg.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=false;
    const pg=e.target.closest('g[data-id],g[data-cl]');downPin=pg;
    if(pts.size===1){drag=[e.clientX,e.clientY,tx,ty];pinDrag=(edit&&pg&&pg.dataset.id)?pg:null}
    if(pts.size===2){const [a,b]=[...pts.values()];startD=Math.hypot(a[0]-b[0],a[1]-b[1]);startK=k;pinDrag=null}
  });
  svg.addEventListener('pointermove',e=>{
    if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoomAt((startK*d/startD)/k,(a[0]+b[0])/2,(a[1]+b[1])/2);moved=true;return}
    if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
    if(pinDrag&&moved){const [x,y]=toWorld(e.clientX,e.clientY);pinDrag.dataset.x=x;pinDrag.dataset.y=y;apply();return}
    if(moved){tx=drag[2]+dx;ty=drag[3]+dy;apply()}
  });
  const up=e=>{
    if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
    if(pinDrag&&moved){(NC.st.pos=NC.st.pos||{})[pinDrag.dataset.id]=[+(+pinDrag.dataset.x).toFixed(1),+(+pinDrag.dataset.y).toFixed(1)];NC.save();sheet(pinDrag.dataset.id)}
    else if(!moved&&pts.size===0&&downPin){downPin.dataset.cl?openCluster(downPin):sheet(downPin.dataset.id)}
    if(pts.size===0){drag=null;pinDrag=null;downPin=null}
  };
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.18:1/1.18,e.clientX,e.clientY)},{passive:false});
  svg.addEventListener('keydown',e=>{const pg=e.target.closest&&e.target.closest('g[data-id],g[data-cl]');if(pg&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pg.dataset.cl?openCluster(pg):sheet(pg.dataset.id)}});
  const r=()=>svg.getBoundingClientRect(),c=f=>{const b=r();zoomAt(f,b.left+b.width/2,b.top+b.height/2)};
  document.getElementById('zin').onclick=()=>c(1.5);document.getElementById('zout').onclick=()=>c(1/1.5);document.getElementById('zfit').onclick=fit;
  document.getElementById('zvc').onclick=()=>focusOn(845,925,7);
  document.getElementById('medit').onclick=e=>{edit=!edit;e.currentTarget.setAttribute('aria-pressed',edit);svg.classList.toggle('editing',edit);if(sel)sheet(sel);else drawPins()};
  document.getElementById('mfilters').addEventListener('click',e=>{
    const b=e.target.closest('[data-mc],[data-mt],[data-ml]');if(!b)return;
    if(b.dataset.ml){filt.layer=b.dataset.ml;document.querySelectorAll('[data-ml]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.ml===filt.layer));document.getElementById('mfilters').dataset.layer=filt.layer;legend();sel=null;document.getElementById('msheet').hidden=true;drawPins();return}
    if(b.dataset.mc){filt.cap=b.dataset.mc;document.querySelectorAll('[data-mc]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mc===filt.cap))}
    else{filt.todo=!filt.todo;b.setAttribute('aria-pressed',filt.todo)}
    drawPins();
  });
  new ResizeObserver(()=>{if(ready&&!document.getElementById('mapView').hidden&&!svg.dataset.fitted){fit();svg.dataset.fitted=1}}).observe(svg);
}

function legend(){const L=document.getElementById('mlegend');if(!L)return;const it=filt.layer==='r'?[['#ff2e88','Bancos'],['#ff5c5c','Cofres'],['#ffd23f','Joalharias'],['#ff8a3d','Penhores'],['#19e3c9','Payday'],['#b98cff','Gangs']]:[['#ff2e88','História'],['#19e3c9','Opcional'],['#ffd23f','Tarefa'],['#ff5c5c','Sem retorno']];L.innerHTML=it.map(i=>`<span><i style="background:${i[0]}"></i>${i[1]}</span>`).join('')+'<span>Posições aproximadas</span>'}
window.NCMap={
  show(){
    if(!svg){svg=document.getElementById('msvg');drawBase(svg);
      world=el('g',{id:'world'});while(svg.firstChild&&svg.firstChild!==world){const n=svg.firstChild;if(n.nodeName==='defs'){svg.removeChild(n);svg.dataset.d=1;world._defs=n;continue}world.appendChild(n)}
      svg.appendChild(world._defs);svg.appendChild(world);pinsG=world.querySelector('#pins');routeG=el('g',{id:'route'});world.insertBefore(routeG,pinsG);bind();ready=true}
    requestAnimationFrame(()=>{if(!svg.dataset.fitted){fit();svg.dataset.fitted=1}drawPins()});
  },
  refresh(){if(ready)drawPins()},
  pos(m){return posOf(m)},
  route(ids){route=ids&&ids.length?ids:null;this.show();const go=()=>{this.layer('r');if(route){const ps=route.map(id=>posOf(find(id)));const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]);const r=svg.getBoundingClientRect();const span=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),20);const min=Math.min(r.width/W,r.height/H);k=Math.min(r.height*0.5/span,r.width*0.7/span,min*12);tx=r.width/2-(Math.min(...xs)+Math.max(...xs))/2*k;ty=r.height*0.48-(Math.min(...ys)+Math.max(...ys))/2*k;drawPins()}};setTimeout(go,80)},
  layer(l){filt.layer=l;const b=document.querySelector(`[data-ml="${l}"]`);if(b)b.click()}
};
})();
