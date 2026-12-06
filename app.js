(()=>{'use strict';const C=window.BD_CONFIG, catalog=window.BD_CATALOG, pages=window.BD_PAGES, defaults=Object.fromEntries(catalog.map(x=>[x.id,x.price]));
const $=id=>document.getElementById(id), cfg=!!(C.firebase&&C.firebase.projectId), preview=!!window.BD_INLINE||['localhost','127.0.0.1'].includes(location.hostname)||location.protocol==='file:', key='bd001-preview-prices-v1';let current={...defaults},draft={...defaults},fb=null,user=null,unsub=null,editing=false,started=false,loaded=false;const safe=v=>Number.isInteger(v)&&v>=1&&v<=99999;const normalize=map=>Object.fromEntries(catalog.map(x=>[x.id,safe(map?.[x.id])?map[x.id]:x.price]));
const loadLocal=()=>{try{return normalize(JSON.parse(localStorage.getItem(key)||'{}'))}catch{return {...current}}};
function status(s,error=false){if($('status')){$('status').textContent=s;$('status').classList.toggle('error',error)}}
function pos(el,r){Object.assign(el.style,{left:r[0]+'%',top:r[1]+'%',width:r[2]+'%',height:r[3]+'%'})}
function asset(p){return window.BD_INLINE?.[p]||p}
function hot(section,label,url,rect,event,external=false){const a=document.createElement('a');a.className='hotspot';a.href=url;a.setAttribute('aria-label',label);if(external){a.target='_blank';a.rel='noopener noreferrer'}pos(a,rect);a.addEventListener('click',()=>track(event,{link_label:label}));section.append(a);return a}
function drawMenu(){const host=$('menu');if(!host||host.children.length)return;for(let p=1;p<=9;p++){const s=document.createElement('section');s.className='page';s.id='sayfa-'+p;s.dataset.page=p;s.setAttribute('aria-label',pages[p-1]);const img=document.createElement('img');img.alt='Baba Döner — '+pages[p-1];img.width=941;img.height=p===4?1671:p===7?1670:1672;img.loading=p<=2?'eager':'lazy';img.fetchPriority=p===1?'high':p===2?'low':'auto';img.decoding='async';s.style.setProperty('--page-ratio',String(img.width/img.height));img.src=asset(`assets/${String(p).padStart(2,'0')}.webp`);s.append(img);const sr=document.createElement('div');sr.className='sr';sr.id='accessible-'+p;s.append(sr);if(p<9){const y=p===1?83:87;const a=hot(s,'Sonraki sayfa','#sayfa-'+(p+1),[16,y,68,12],'menu_next');a.addEventListener('click',e=>{e.preventDefault();document.getElementById('sayfa-'+(p+1)).parentElement.scrollIntoView({behavior:'smooth',block:'start'});});}else{hot(s,'0232 504 50 47 numarasını ara','tel:+902325045047',[5,50,90,5.7],'phone_click');hot(s,'0545 458 65 48 numarasını ara','tel:+905454586548',[5,55.8,90,5.7],'phone_click');hot(s,'Konum ve yol tarifi',C.mapsUrl,[3,68.6,94,9],'maps_click',true);hot(s,'Instagram: babadonerbuca',C.instagramUrl,[3,78.5,46,9],'instagram_click',true);hot(s,'Google yorum yaz',C.reviewUrl,[51,78.5,46,9],'review_click',true)}const slide=document.createElement('div');slide.className='slide';slide.append(s);host.append(slide)}renderPrices();if('IntersectionObserver'in window){const seen=new Set();new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting&&!seen.has(e.target.id)){seen.add(e.target.id);track('menu_category_view',{category:pages[+e.target.dataset.page-1],page_number:+e.target.dataset.page})}}},{threshold:.55}).observe(host.querySelector('.page'));const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting&&!seen.has(e.target.id)){seen.add(e.target.id);track('menu_category_view',{category:pages[+e.target.dataset.page-1],page_number:+e.target.dataset.page})}}},{threshold:.55});[...host.querySelectorAll('.page')].slice(1).forEach(s=>obs.observe(s));}}
// Per-slot digit measurements sampled from approved WebP pages.
const digitGeometry=Object.fromEntries([["p02-01",19,6,102,47,217,59,"#fff4f0","#ffdfa0"],["p02-02",34,6,105,47,218,59,"#fff5f1","#ffdda0"],["p02-03",16,6,105,47,188,59,"#fff4f1","#fee0a3"],["p02-04",23,5,115,48,210,58,"#fff4f1","#fde0a5"],["p02-05",26,5,113,48,212,58,"#fff5f2","#ffe1a5"],["p03-01",23,2,119,50,218,55,"#fff6f3","#fde1a0"],["p03-02",26,2,118,49,218,55,"#fff6f3","#fee0a1"],["p03-03",23,7,123,51,218,60,"#fff8f5","#fee3a8"],["p03-04",22,6,126,52,218,60,"#fff8f5","#fee2a5"],["p04-01",25,5,114,52,219,66,"#fef9f6","#fdeccc"],["p04-02",31,5,110,52,220,66,"#fef8f4","#fdebcc"],["p04-03",18,5,134,54,238,63,"#fef8f4","#fdeccf"],["p04-04",16,5,133,54,230,63,"#fef8f5","#fcedce"],["p05-01",18,5,110,44,194,59,"#fef8f7","#fdf2de"],["p05-02",12,5,108,44,183,59,"#fef7f7","#fdf0db"],["p05-03",18,4,106,43,184,57,"#fef7f6","#fcf1dc"],["p05-04",64,2,84,36,194,44,"#fff6f4","#fbf0de"],["p05-05",100,0,81,36,224,41,"#fff6f4","#fdf1e1"],["p05-06",73,1,81,35,193,44,"#fff4f2","#fef1db"],["p05-07",95,1,81,35,213,41,"#fff4f3","#fff2e0"],["p05-08",78,1,80,35,192,44,"#fef3f0","#fef2e2"],["p05-09",102,0,81,35,224,41,"#fff2f2","#fdf2e4"],["p06-01",12,4,95,37,160,48,"#fef5f3","#fdf4e8"],["p06-02",8,4,94,37,151,48,"#fef5f3","#fcf5ec"],["p06-03",3,4,94,37,153,48,"#fdf6f4","#fcf6ef"],["p06-04",9,4,95,37,156,48,"#fef5f3","#fcf5ed"],["p06-05",9,1,96,36,150,42,"#fdf5f3","#fdf6ee"],["p06-06",6,1,95,36,149,42,"#fdf4f1","#fef5ec"],["p06-07",3,1,95,36,153,42,"#fdf3f2","#fcf4ec"],["p06-08",11,1,95,36,155,42,"#fdf6f4","#fdf6ed"],["p06-09",13,3,103,38,173,48,"#fef6f5","#fcf5ed"],["p06-10",17,3,102,39,175,44,"#fdf7f5","#fdf3e8"],["p07-01",43,2,101,48,222,57,"#fdf8f6","#fbf8f7"],["p07-02",39,2,100,48,219,57,"#fcf7f6","#fbf8f6"],["p07-03",15,3,55,33,128,41,"#fff5f3","#fdf5f5"],["p07-04",15,3,55,33,127,41,"#fff6f3","#fdf5f3"],["p07-05",18,3,55,33,129,41,"#fff4f2","#fdf6f4"],["p07-06",16,2,54,34,127,41,"#fff5f4","#fef5f4"],["p07-07",16,0,58,36,134,40,"#fff2f2","#fcf6f5"],["p07-08",25,1,56,35,134,40,"#fef3f2","#fef6f5"],["p07-09",21,0,59,36,139,40,"#fef4f3","#fdf6f5"],["p08-01",19,5,49,33,119,43,"#fff3f1","#fcf4f2"],["p08-02",24,5,48,33,125,43,"#fef2f1","#fdf3f1"],["p08-03",19,6,49,33,119,44,"#fef4f2","#fdf5f3"],["p08-04",23,6,49,33,125,44,"#fff5f3","#fdf6f5"],["p08-05",19,5,49,33,119,44,"#fdf4f3","#fcf4f2"],["p08-06",22,5,50,33,125,44,"#fff4f2","#fcf5f3"],["p08-07",19,6,49,33,119,44,"#fff4f3","#fcf5f3"],["p08-08",22,6,50,33,125,44,"#fef5f3","#fff6f6"],["p08-09",19,6,49,33,119,43,"#fff3f2","#fdf6f4"],["p08-10",22,6,50,33,125,43,"#fff4f4","#fef6f4"],["p08-11",18,6,50,33,119,44,"#fff4f3","#fcf4f2"],["p08-12",22,6,50,33,125,44,"#fff5f4","#fdf5f3"],["p08-13",20,5,48,34,119,43,"#fff4f3","#fdf4f2"],["p08-14",23,5,49,34,125,43,"#fff4f3","#fdf4f3"],["p08-15",11,6,64,33,119,44,"#fff5f2","#fcf3f1"],["p08-16",14,6,65,33,125,44,"#fff4f2","#fcf3f1"],["p08-17",11,6,65,34,119,44,"#fff3f3","#fef4f2"],["p08-18",14,6,66,34,125,44,"#fff3f1","#fcf4f3"]].map(([id,...g])=>[id,g]));
const pricePageImages=new Map();
function loadPricePage(url){
 if(!pricePageImages.has(url)){
  pricePageImages.set(url,new Promise((resolve,reject)=>{
   const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url;
  }).catch(err=>{pricePageImages.delete(url);throw err;}));
 }
 return pricePageImages.get(url);
}
function paintDigit(el,x,value){
 const [gx,gy,gw,gh,W,H,top,bottom]=digitGeometry[x.id];
 const url=asset('assets/'+String(x.page).padStart(2,'0')+'.webp');
 loadPricePage(url).then(im=>{
  if(el.dataset.value!==String(value)||!el.isConnected)return;
  const X=Math.round(x.rect[0]*im.naturalWidth/100),Y=Math.round(x.rect[1]*im.naturalHeight/100);
  const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
  const tx=tmp.getContext('2d',{willReadFrequently:true});
  tx.drawImage(im,X,Y,W,H,0,0,W,H);
  const source=tx.getImageData(0,0,W,H),blank=tx.createImageData(W,H);
  // Identify the entire old glyph, including the pale gold lower edge.
  const a=Math.max(0,gx-4),b=Math.max(0,gy-3),c=Math.min(W,gx+gw+4),d=Math.min(H,gy+gh+6);
  const inside=new Uint8Array(W*H);
  for(let yy=gy;yy<gy+gh;yy++)for(let xx=gx;xx<gx+gw;xx++){
   const j=4*(yy*W+xx),r=source.data[j],g=source.data[j+1],bl=source.data[j+2];
   if(!(g>125&&r>170&&bl>55&&r-g<115))continue;
   for(let dy=-6;dy<=6;dy++)for(let dx=-6;dx<=6;dx++){
    const px=xx+dx,py=yy+dy;
    if(px>=a&&px<c&&py>=b&&py<d&&dx*dx+dy*dy<36)inside[py*W+px]=1;
   }
  }
  // Reconstruct local red background from the original neighboring pixels.
  // No full rectangular patch; currency and gold border remain untouched.
  const pix=new Float32Array(source.data);
  for(let yy=b;yy<d;yy++){
   let xx=a;
   while(xx<c){
    if(!inside[yy*W+xx]){xx++;continue}
    const st=xx;while(xx<c&&inside[yy*W+xx])xx++;
    const en=xx-1;let L=st-1,R=en+1;if(L<0)L=R;if(R>=W)R=L;
    for(let q=st;q<=en;q++){
     const t=R===L?0:(q-L)/(R-L);
     for(let ch=0;ch<3;ch++)pix[4*(yy*W+q)+ch]=source.data[4*(yy*W+L)+ch]*(1-t)+source.data[4*(yy*W+R)+ch]*t;
    }
   }
  }
  for(let pass=0;pass<35;pass++)for(let yy=b;yy<d;yy++)for(let xx=a;xx<c;xx++){
   const k=yy*W+xx;if(!inside[k])continue;
   const neighbors=[xx>0?k-1:-1,xx<W-1?k+1:-1,yy>0?k-W:-1,yy<H-1?k+W:-1];
   for(let ch=0;ch<3;ch++){let sum=0,n=0;for(const j of neighbors){if(j<0)continue;sum+=pix[4*j+ch];n++}pix[4*k+ch]=sum/n}
  }
  for(let k=0;k<inside.length;k++)if(inside[k]){for(let ch=0;ch<3;ch++)blank.data[4*k+ch]=Math.round(pix[4*k+ch]);blank.data[4*k+3]=255}
  tx.putImageData(blank,0,0);
  const cv=document.createElement('canvas');cv.width=W*3;cv.height=H*3;
  cv.style.cssText='display:block;width:100%;height:100%;position:absolute;inset:0;';
  const ctx=cv.getContext('2d');ctx.scale(3,3);ctx.drawImage(tmp,0,0);
  ctx.font='italic 900 100px Arial, sans-serif';ctx.textAlign='left';ctx.textBaseline='alphabetic';
  const str=String(value),m=ctx.measureText(str);
  const left=m.actualBoundingBoxLeft||0,right=m.actualBoundingBoxRight||m.width,asc=m.actualBoundingBoxAscent||73,desc=m.actualBoundingBoxDescent||0;
  const bw=Math.max(1,left+right),bh=Math.max(1,asc+desc);
  const dw=gw*Math.min(1,str.length/String(x.price).length);
  ctx.save();ctx.translate(gx+(gw-dw)/2,gy);ctx.scale(dw/bw,gh/bh);
  const fill=ctx.createLinearGradient(0,0,0,bh);
  if(x.page===2||x.page===3){fill.addColorStop(0,'#fff7f5');fill.addColorStop(.48,'#fde8c0');fill.addColorStop(1,'#fbd06d')}
  else{fill.addColorStop(0,top);fill.addColorStop(1,bottom)}
  ctx.fillStyle=fill;ctx.strokeStyle=fill;ctx.lineWidth=2;ctx.lineJoin='round';
  ctx.shadowColor='#380800';ctx.shadowBlur=1.4;ctx.shadowOffsetY=1.3;
  ctx.strokeText(str,left,asc);ctx.shadowColor='transparent';ctx.fillText(str,left,asc);
  ctx.restore();
  if(el.dataset.value!==String(value)||!el.isConnected)return;
  el.replaceChildren(cv);el.style.visibility='visible';
 }).catch(err=>{console.error('Price rendering:',x.id,err);if(el.dataset.value===String(value)){el.style.visibility='hidden';delete el.dataset.value}});
}
function renderPrices(){
 for(const x of catalog){
  const s=$('sayfa-'+x.page);if(!s)continue;
  let el=$('price-'+x.id);
  if(current[x.id]===x.price){el?.remove();continue}
  if(!el){el=document.createElement('div');el.className='price';el.id='price-'+x.id;el.setAttribute('aria-hidden','true');pos(el,x.rect);el.style.cssText+=';background:none;overflow:hidden;visibility:hidden;';s.append(el)}
  if(el.dataset.value===String(current[x.id]))continue;
  el.dataset.value=String(current[x.id]);paintDigit(el,x,current[x.id]);
 }
 for(let p=2;p<=8;p++){const s=$('accessible-'+p);if(s)s.textContent=catalog.filter(x=>x.page===p).map(x=>x.name+': '+current[x.id]+' TL').join('; ')}
}
function apply(map){current=normalize(map);renderPrices();if(!editing){draft={...current};renderInputs()}}
function renderInputs(){const host=$('fields');if(!host)return;host.replaceChildren();for(let p=2;p<=8;p++){const det=document.createElement('details');det.open=p===2;const su=document.createElement('summary');su.textContent=pages[p-1];det.append(su);for(const x of catalog.filter(a=>a.page===p)){const row=document.createElement('div');row.className='row price-row';row.dataset.name=x.name.toLocaleLowerCase('tr');const l=document.createElement('label');l.textContent=x.name;l.htmlFor='input-'+x.id;const input=document.createElement('input');input.type='number';input.inputMode='numeric';input.min=1;input.max=99999;input.step=1;input.id=l.htmlFor;input.value=draft[x.id];input.setAttribute('aria-label',x.name+' TL');input.addEventListener('input',()=>{draft[x.id]=input.valueAsNumber;editing=true;count()});row.append(l,input,document.createTextNode('TL'));det.append(row)}host.append(det)}count();filter()}
function count(){if($('changes'))$('changes').textContent=catalog.filter(x=>draft[x.id]!==current[x.id]).length+' değişiklik'}function filter(){const q=$('search')?.value.toLocaleLowerCase('tr').trim()||'';document.querySelectorAll('#fields details').forEach(d=>{let n=0;d.querySelectorAll('.price-row').forEach(r=>{r.hidden=!!q&&!r.dataset.name.includes(q);if(!r.hidden)n++});d.hidden=!n;if(q&&n)d.open=true})}
async function connect(){if(!cfg){if(preview)apply(loadLocal());return}try{const base='https://www.gstatic.com/firebasejs/13.4.0/';const [a,db,auth]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-firestore.js'),import(base+'firebase-auth.js')]);const app=a.initializeApp(C.firebase);fb={db,auth,store:db.getFirestore(app),identity:auth.getAuth(app)};fb.ref=db.doc(fb.store,'menu','current');unsub=db.onSnapshot(fb.ref,{includeMetadataChanges:true},s=>{if(s.metadata.hasPendingWrites)return;if(s.exists())apply(s.data().prices);else apply(defaults);},e=>status('Canlı fiyatlar alınamadı: '+(e.code||'')+' '+e.message,true));if($('admin'))auth.onAuthStateChanged(fb.identity,async u=>{user=u;loaded=false;$('publish').disabled=true;if(u&&u.uid===C.adminUid){$('login').hidden=true;$('editor').hidden=false;status('Canlı fiyatlar sunucudan okunuyor…');try{const snap=await db.getDocFromServer(fb.ref);if(fb.identity.currentUser?.uid!==C.adminUid)return;const prices=snap.exists()?snap.data().prices:defaults;if(!prices||Object.keys(prices).length!==catalog.length||!catalog.every(x=>safe(prices[x.id])))throw Error('Sunucudaki fiyat belgesi geçersiz.');editing=false;apply(prices);loaded=true;$('publish').disabled=false;status(snap.exists()?'Canlı fiyatlar yüklendi.':'İlk kurulum: fiyatlar yayınlanmaya hazır.')}catch(e){status('Sunucudan okuma başarısız: '+(e.code||'')+' '+e.message,true)}}else{$('login').hidden=false;$('editor').hidden=true;if(u){auth.signOut(fb.identity);status('Bu hesap yetkili değil.',true)}}})}catch(e){status('Firebase bağlantısı kurulamadı: '+e.message,true)}}
function setupAdmin(){if(!$('admin'))return;renderInputs();$('search').addEventListener('input',filter);if(cfg){$('login').hidden=false;$('editor').hidden=true}else{$('login').hidden=true;$('editor').hidden=!preview;status(preview?'Yerel deneme: değişiklikler yalnızca bu tarayıcıda görünür.':'Canlı fiyat paneli henüz yapılandırılmadı.',!preview)} $('login').addEventListener('submit',async e=>{e.preventDefault();if(!fb)return status('Bağlantı kurulmadı.',true);try{await fb.auth.setPersistence(fb.identity,fb.auth.browserLocalPersistence);await fb.auth.signInWithEmailAndPassword(fb.identity,$('email').value,$('password').value);$('password').value=''}catch(e){status('Giriş başarısız. E-posta ve şifreyi kontrol edin.',true)}});$('logout').hidden=!cfg;$('logout').onclick=()=>fb?.auth.signOut(fb.identity);$('reset').onclick=()=>{editing=false;draft={...current};renderInputs();status('Taslak geri alındı.')};$('publish').onclick=async()=>{if(!cfg&&!preview)return status('Canlı bağlantı gerekli.',true);if(cfg&&!loaded)return status('Sunucudan fiyatlar okunmadan yayın yapılamaz.',true);const next=Object.fromEntries(catalog.map(x=>[x.id,$('input-'+x.id).valueAsNumber]));if(!catalog.every(x=>safe(next[x.id])))return status('Tüm fiyatlar 1–99999 arası tam sayı olmalı.',true);const btn=$('publish');btn.disabled=true;status('Firebase kaydı yapılıyor…');try{if(cfg){if(!fb||!user||user.uid!==C.adminUid)throw Error('Yetkili giriş gerekli');await fb.db.setDoc(fb.ref,{prices:next,updatedAt:fb.db.serverTimestamp()});const confirmed=await fb.db.getDocFromServer(fb.ref);if(!confirmed.exists()||!catalog.every(x=>confirmed.data().prices?.[x.id]===next[x.id]))throw Error('Sunucuda fiyat doğrulaması başarısız.')}else{try{localStorage.setItem(key,JSON.stringify(next))}catch{} }editing=false;apply(next);status(cfg?'Fiyatlar canlı menüye yayınlandı.':'Yerel deneme fiyatları kaydedildi.')}catch(e){const msg='Kaydedilemedi: '+(e.code?e.code+' — ':'')+e.message;status(msg,true);window.alert(msg)}finally{btn.disabled=cfg&&!loaded}};if($('adminMode'))$('adminMode').textContent=cfg?'Yetkili fiyat yönetimi':'YEREL TEST — canlı yayın değil';}
function track(name,params){if(typeof window.gtag==='function')window.gtag('event',name,params)}function analytics(){if(!/^G-[A-Z0-9]+$/.test(C.gaMeasurementId||''))return;const host=$('consent');if(!host)return;let choice='';try{choice=localStorage.getItem('bd-analytics-consent')||''}catch{}function allow(){if(started)return;started=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',C.gaMeasurementId);const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.gaMeasurementId);document.head.append(s);track('menu_open',{})}function save(v){try{localStorage.setItem('bd-analytics-consent',v)}catch{}host.hidden=true;if(v==='yes')allow()}if(choice==='yes')allow();if(!choice){host.hidden=false;host.querySelector('[data-yes]').onclick=()=>save('yes');host.querySelector('[data-no]').onclick=()=>save('no')}}
window.addEventListener('storage',e=>{if(!cfg&&preview&&e.key===key)apply(loadLocal())});drawMenu();setupAdmin();analytics();connect();window.BD_TEST={get prices(){return {...current}},catalog,apply,renderPrices};})();
