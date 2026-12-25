(()=>{const $=i=>document.getElementById(i),T=$('tuval'),c=T.getContext('2d',{alpha:false}),S=$('sahne'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;c.fillStyle='#16355f';c.fillRect(0,0,300,150);
const O=1536/2752,K={yatak:[.33903,.125,.32376,.43294],somine:[.32376,.52865,.14244,.30924],jakuzi:[.10174,.60221,.24273,.35807],havuz:[.69004,.43815,.30996,.56185],veranda:[0,0,1,1]};
const D=[['somine','Şömine','Taş şömine. Odunu at, karşısına geç.'],['yatak','Yatak','Yatak çatı katında, pencerenin dibinde.'],['jakuzi','Jakuzi','Jakuzi ısındı bile.'],['havuz','Havuz','Havuz yalnız senin evine ait.'],['veranda','Veranda','Verandada çay içilir, kar izlenir.']];
let w,h,dar,G,tb,tc,sk,q=1,kirli=1,yaz=0,uy=1,son=0,pw=0;const I={},a={},hd={};for(const d of D)a[d[0]]=hd[d[0]]=0;
const kucuk=innerWidth<900?'k-':'',yukle=n=>new Promise((o,r)=>{const i=new Image;i.onload=()=>{I[n]=i;o()};i.onerror=r;i.src='img/'+kucuk+n+'.webp'});
// sahne ölçüsü: genişte ev ortada, dar ekranda gökyüzü yukarı uzar
function olc(){const k=Math.min(devicePixelRatio||1,kucuk?2:1.25)*q;w=S.clientWidth;h=S.clientHeight;T.width=Math.round(w*k);T.height=Math.round(h*k);c.setTransform(k,0,0,k,0,0);dar=w/h<.95||w<901;
 if(dar){const W=Math.min(w/.57,h*1.05);G={w:W,h:W*O,x:Math.min(0,w/2-W*.468),y:h*.27}}else{const t=h/O,W=Math.min(Math.max(w,t),t*1.05),e=Math.min(1.07,w/W);G={w:W*e,h:W*O,x:(w-W*e)/2,y:0}}
 tb=document.createElement('canvas');tb.width=T.width;tb.height=T.height;tc=tb.getContext('2d',{alpha:false});tc.setTransform(k,0,0,k,0,0);sk=k;
 K2={};for(const n of['sonuk','yaz',...Object.keys(K)]){const b=K[n]||[0,0,1,1],e=document.createElement('canvas');e.width=Math.ceil(b[2]*G.w*k);e.height=Math.ceil(b[3]*G.h*k);const x=e.getContext('2d',{alpha:false});x.imageSmoothingQuality='high';x.drawImage(I[n],0,0,e.width,e.height);K2[n]=[e,G.x+b[0]*G.w,G.y+b[1]*G.h,b[2]*G.w,b[3]*G.h]}
 kar.length=0;for(let i=0;i<(dar?46:90);i++)kar.push([Math.random()*w,Math.random()*h,.7+Math.random()**2*2.4,Math.random()*6.3]);kirli=1;uyan()}
let K2,oy=0;const kar=[],koy=(x,n)=>{const e=K2[n];x.drawImage(e[0],e[1],e[2]+oy,e[3],e[4])};
function kenar(x,y){if(!dar)return;const u=y?['#cfe2f3','#b7d3ec']:['#16355f','#3873ab'],y0=G.y,y1=G.y+G.h;let g=x.createLinearGradient(0,0,0,y0+G.h*.2);g.addColorStop(0,u[0]);g.addColorStop(y0/(y0+G.h*.2),u[1]);g.addColorStop(1,u[1]+'00');x.fillStyle=g;x.fillRect(0,0,w,y0+G.h*.2);
 const r=y?'#1a2a16':'#0a1730';g=x.createLinearGradient(0,y1-G.h*.16,0,y1);g.addColorStop(0,r+'00');g.addColorStop(1,r);x.fillStyle=g;x.fillRect(0,y1-G.h*.16,w,G.h*.16+1);x.fillStyle=r;x.fillRect(0,y1,w,h-y1)}
function yanlar(){const b=G.x;if(dar||b<1)return;const K=tb.width,H=tb.height,e=Math.ceil(b*sk)+1;tc.setTransform(1,0,0,1,0,0);tc.save();tc.scale(-1,1);tc.drawImage(tb,e,0,e,H,-e,0,e,H);tc.drawImage(tb,K-2*e,0,e,H,-K,0,e,H);tc.restore();tc.setTransform(sk,0,0,sk,0,0);const r=yaz>.5?'12,29,14':'7,18,39';for(const[a,z]of[[0,b*1.5],[w,w-b*1.5]]){const g=tc.createLinearGradient(a,0,z,0);g.addColorStop(0,'rgba('+r+',.8)');g.addColorStop(1,'rgba('+r+',0)');tc.fillStyle=g;tc.fillRect(Math.min(a,z),0,b*1.5,h)}}
function kur(){oy=dar?0:(h-G.h)*yaz;koy(tc,'sonuk');if(dar){tc.fillStyle='#0a1730';tc.fillRect(0,G.y+G.h-1,w,h)}tc.globalCompositeOperation='lighter';for(const n in a)if(a[n]>.004){tc.globalAlpha=a[n]*(n==='somine'?.78:1);koy(tc,n)}tc.globalAlpha=1;tc.globalCompositeOperation='source-over';kenar(tc,0);
 if(yaz>0){tc.globalAlpha=yaz;koy(tc,'yaz');tc.globalAlpha=1;if(dar){tc.globalAlpha=yaz;kenar(tc,1);tc.globalAlpha=1}}
 yanlar();if(!dar){const g=tc.createLinearGradient(0,0,0,h*.3);g.addColorStop(0,'rgba(7,18,39,'+.38*(1-yaz)+')');g.addColorStop(1,'rgba(7,18,39,0)');tc.fillStyle=g;tc.fillRect(0,0,w,h*.3)}}
let ort=16,sy=0;function kare(t){const f=Math.min(60,t-son||16),dt=f/16.7;son=t;ort+=(f-ort)*.04;if(++sy>90&&ort>24&&q>.6){q*=.8;sy=0;ort=16;olc()}
 for(const n in a){const d=hd[n]-a[n];if(Math.abs(d)>.004){a[n]+=d*(1-Math.pow(n==='somine'?.93:.86,dt));if(az)a[n]=hd[n];kirli=1}else if(d){a[n]=hd[n];kirli=1}}
 const r=$('ev').getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-h))),e=Math.min(1,Math.max(0,(p-.34)/.3)),y=e*e*(3-2*e);if(Math.abs(y-yaz)>.002||(y!==yaz&&(y===0||y===1))){yaz=y;kirli=1}S.classList.toggle('yaz',p>.46);
 if(kirli){kur();kirli=0}c.drawImage(tb,0,0,w,h);
 if(a.somine>.01&&yaz<1&&!az){c.globalCompositeOperation='lighter';c.globalAlpha=a.somine*(1-yaz)*(.17+.1*Math.sin(t/90)+.08*Math.sin(t/37+1)+.05*Math.sin(t/211));koy(c,'somine');c.globalCompositeOperation='source-over';c.globalAlpha=1}
 if(!az&&yaz<1){c.fillStyle='rgba(235,243,255,'+.8*(1-yaz)+')';c.beginPath();for(const k of kar){k[1]+=k[2]*.42*dt;k[0]+=Math.sin(t/1400+k[3])*.35*dt;if(k[1]>h){k[1]=-6;k[0]=Math.random()*w}c.moveTo(k[0]+k[2],k[1]);c.arc(k[0],k[1],k[2],0,6.29)}c.fill()}
 const gor=r.bottom>0,isi=!az&&yaz<1;if(!gor||document.hidden||(!isi&&!kirli&&Object.keys(a).every(n=>a[n]===hd[n]))){uy=1;return}requestAnimationFrame(kare)}
function uyan(){if(uy&&K2){uy=0;son=performance.now();requestAnimationFrame(kare)}}
const P=$('priz');for(const[n,ad,s]of D){const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML='<i></i>'+ad;b.onclick=()=>{hd[n]=hd[n]?0:1;b.setAttribute('aria-pressed',!!hd[n]);yaziYaz(hd[n]?s:ad+' kapalı.');uyan()};P.append(b)}
function yaziYaz(s){const n=Object.values(hd).reduce((a,b)=>a+b);$('not').textContent=n===5?'Ev hazır. Giriş 14.00’te.':n?s:'Ev karanlık. Bir düğmeye bas.';$('hepsi').textContent=n===5?'Söndür':'Hepsini yak'}
$('hepsi').onclick=()=>{const v=Object.values(hd).every(x=>x)?0:1;D.forEach(([n],i)=>setTimeout(()=>{hd[n]=v;P.children[i].setAttribute('aria-pressed',!!v);yaziYaz(D[i][2]);uyan()},az?0:i*170))};
// takvim
const bir=864e5,AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],GN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'],b0=new Date;b0.setHours(12,0,0,0);
const Y=$('gunler');Y.innerHTML=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(g=>'<b>'+g+'</b>').join('');for(let i=0;i<(b0.getDay()+6)%7;i++)Y.append(document.createElement('span'));
const L=[];for(let i=0;i<35;i++){const d=new Date(+b0+i*bir),b=document.createElement('button');b.type='button';b.innerHTML=d.getDate()+(i===0||d.getDate()===1?'<small>'+(i?AY[d.getMonth()]:'Bugün')+'</small>':'');if([5,6].includes(d.getDay()))b.className='hs';b.setAttribute('aria-label',d.getDate()+' '+AY[d.getMonth()]+' '+GN[d.getDay()]);b.onclick=()=>{if(v==null||z!=null||i<=v){v=i;z=null}else z=i;yenile()};L.push([b,d]);Y.append(b)}
let v=null,z=null,ks=2;const cu=L.findIndex(l=>l[1].getDay()===5);v=cu;z=cu+2;
const g=i=>L[i][1].getDate()+' '+AY[L[i][1].getMonth()]+' '+GN[L[i][1].getDay()];
function yenile(){L.forEach(([b],i)=>{b.setAttribute('aria-pressed',i===v||i===z);b.classList.toggle('ara',z!=null&&i>v&&i<z)});$('kisi').textContent=ks;$('ipucu').textContent=z==null?'Şimdi döneceğin günü seç.':'Önce geleceğin günü, sonra döneceğin günü seç.';
 $('cumle').textContent='Merhaba, '+g(v)+' günü '+(z!=null?'gelip '+(z-v)+' gece kalmak':'gelmek')+' istiyoruz. '+ks+' kişiyiz'+($('pati').checked?', yanımızda evcil hayvanımız da var':'')+'. Boş eviniz var mı?'}
$('az').onclick=()=>{ks=Math.max(1,ks-1);yenile()};$('cok').onclick=()=>{ks=Math.min(8,ks+1);yenile()};$('pati').onchange=yenile;yenile();
$('kopya').onclick=async()=>{const m=$('cumle').textContent;try{await navigator.clipboard.writeText(m)}catch{const t=document.createElement('textarea');t.value=m;document.body.append(t);t.select();document.execCommand('copy');t.remove()}$('kopya').textContent='Kopyalandı';setTimeout(()=>$('kopya').textContent='Mesajı kopyala',1800)};
addEventListener('scroll',uyan,{passive:true});document.addEventListener('visibilitychange',uyan);addEventListener('resize',()=>{if(K2&&(innerWidth!==pw||!dar)){pw=innerWidth;olc()}});
Promise.all(['sonuk','yaz',...Object.keys(K)].map(yukle)).then(()=>{pw=innerWidth;olc();window.__e={hd,a};window.__ok=window.__tam=1});
})();
