(function(){
'use strict';
var D=document,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var root=D.documentElement,WA='60165513067',lang='en',DAY=864e5;
var T={
en:{open:'Open now, until 7 PM',opens:'Closed now, opens at 10 AM today',shut:'Closed now, opens at 10 AM tomorrow',today:'Today',tomorrow:'Tomorrow',thing:'thing',things:'things',show:'My list',each:'each',ask:'Ask price at the counter',less:'One less',more:'One more',hot:'Hot',cold:'Cold',added:'added to your list',mac:'macaron',addmac:'Add to my list',inmac:'On your list',
nm:'Please add a name so Woody knows who is asking.',nowalk:'',msg:function(o){return 'Hi Woody Cafe! I would like to ask for a table.\n\nDay: '+o.d+'\nTime: '+o.t+'\nPeople: '+o.p+'\nName: '+o.n+'\n\nIs there space for us?'},yourname:'(your name)',menu:'Menu',close:'Close',
days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],am:'AM',pm:'PM'},
bm:{open:'Buka sekarang, hingga 7 malam',opens:'Tutup sekarang, buka 10 pagi hari ini',shut:'Tutup sekarang, buka 10 pagi esok',today:'Hari ini',tomorrow:'Esok',thing:'pilihan',things:'pilihan',show:'Senarai saya',each:'setiap satu',ask:'Tanya harga di kaunter',less:'Kurang satu',more:'Tambah satu',hot:'Panas',cold:'Sejuk',added:'ditambah ke senarai',mac:'makaron',addmac:'Tambah ke senarai',inmac:'Dalam senarai',
nm:'Sila isi nama supaya Woody tahu siapa yang bertanya.',msg:function(o){return 'Hai Woody Cafe! Saya ingin bertanya tentang meja.\n\nHari: '+o.d+'\nMasa: '+o.t+'\nBilangan: '+o.p+' orang\nNama: '+o.n+'\n\nAda tempat untuk kami?'},yourname:'(nama anda)',menu:'Menu',close:'Tutup',
days:['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],mon:['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'],am:'pagi',pm:'petang'}};
function t(k){return T[lang][k]}
function get(k){try{var v=JSON.parse(localStorage.getItem('woody-'+k));return v&&v.until>Date.now()?v.v:null}catch(e){return null}}
function put(k,v,days){try{localStorage.setItem('woody-'+k,JSON.stringify({v:v,until:Date.now()+days*DAY}))}catch(e){}}

/* Penang clock, whatever the visitor's phone is set to */
function pen(){return new Date(Date.now()+8*36e5)}
function hour(){var d=pen();return d.getUTCHours()+d.getUTCMinutes()/60}
function clock(h){var m=Math.round((h%1)*60),H=Math.floor(h),x=H%12||12,s=H<12?t('am'):t('pm');if(lang==='bm'&&H>=12&&H<14)s='tengah hari';return x+(m?':'+('0'+m).slice(-2):'')+' '+s}
function status(){var h=hour(),on=h>=10&&h<19;$$('[data-status]').forEach(function(e){e.textContent=on?t('open'):h<10?t('opens'):t('shut')});$$('.dot').forEach(function(e){e.classList.toggle('on',on)})}

/* list */
var list=get('list')||{},items={};
$$('[data-add]').forEach(function(b){items[b.dataset.add]={n:b.dataset.name,p:+b.dataset.price||0,k:b.dataset.kind||''}});
var macs=$$('.pick');macs.forEach(function(b){items['m-'+b.dataset.mac]={mac:b}});
Object.keys(list).forEach(function(k){if(!items[k]||!(list[k]>0))delete list[k]});
function label(k){var i=items[k];if(i.mac)return{n:macName(i.mac),s:txt(i.mac,'flav')+'. '+t('ask')};return{n:i.n,s:(i.k?t(i.k)+', ':'')+'RM'+i.p+(list[k]>1?' '+t('each'):'')}}
function macName(b){var n=txt(b,'name');return lang==='bm'?'Makaron '+n.toLowerCase().replace('tiffany','Tiffany'):n+' macaron'}
function txt(b,w){return b.dataset[w+(lang==='bm'?'Bm':'')]}
function draw(){
 var n=0,sum=0,mac=false,ul=$('#items');ul.textContent='';
 Object.keys(list).forEach(function(k){var q=list[k],l=label(k),i=items[k];n+=q;sum+=q*(i.p||0);if(i.mac)mac=true;
  var li=D.createElement('li'),d=D.createElement('div'),b=D.createElement('b'),s=D.createElement('small'),c=D.createElement('div');
  b.textContent=l.n;s.textContent=l.s;d.append(b,s);c.className='qty';
  [['−',-1,'less'],['+',1,'more']].forEach(function(x,j){var e=D.createElement('button');e.type='button';e.textContent=x[0];e.dataset.k=k;e.dataset.by=x[1];e.setAttribute('aria-label',t(x[2])+': '+l.n);if(j){var o=D.createElement('span');o.textContent=q;c.append(o)}c.append(e)});
  li.append(d,c);ul.append(li)});
 $('#total').textContent='RM'+sum;$('#macnote').hidden=!mac;$('#empty').hidden=n>0;$('#sumrow').hidden=!n||(!sum&&mac);$('#clear').hidden=!n;
 $('#bar').classList.toggle('on',n>0);$('#count').textContent=n+' '+t(n===1?'thing':'things')+(sum?', RM'+sum:'');
 $$('[data-add]').forEach(function(b){b.classList.toggle('got',!!list[b.dataset.add])});
 macBtn();put('list',list,1)}
function change(k,by){list[k]=Math.min(20,(list[k]||0)+by);if(list[k]<=0)delete list[k];draw()}
function say(m){$('#live').textContent=m}
function openD(d){d.showModal?d.showModal():d.setAttribute('open','')}
function closeD(d){d.close?d.close():d.removeAttribute('open')}
D.addEventListener('click',function(e){
 var b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.add){change(b.dataset.add,1);say(label(b.dataset.add).n+' '+t('added'))}
 else if(b.dataset.by){var k=b.dataset.k,by=b.dataset.by;change(k,+by);var f=$('#items [data-k="'+k+'"][data-by="'+by+'"]')||$('#sheet .btn');f.focus()}
 else if(b.id==='bar'){draw();openD($('#sheet'))}
 else if(b.id==='clear'){list={};draw()}
 else if(b.hasAttribute('data-close'))closeD(b.closest('dialog'));
 else if(b.dataset.l)setLang(b.dataset.l);
 else if(b.dataset.mac)pick(macs.indexOf(b));
 else if(b.id==='macadd'){change('m-'+macs[cur].dataset.mac,1);say(label('m-'+macs[cur].dataset.mac).n+' '+t('added'))}
 else if(b.id==='prev')pick(cur-1);else if(b.id==='next')pick(cur+1);
 else if(b.dataset.tab)tab(b);
 else if(b.dataset.pic){var i=$('img',b),g=$('#pic img');g.src=i.getAttribute('src');g.alt=i.alt;g.width=i.getAttribute('width');g.height=i.getAttribute('height');$('#pic p').textContent=i.alt;openD($('#pic'))}
 else if(b.id==='burger')nav(!$('.nav').classList.contains('open'));
 else if(b.id==='walkin'&&walk){e.preventDefault();scrollTo({top:hero.offsetTop+hero.offsetHeight-innerHeight-4,behavior:'smooth'})}
 if(b.closest('.nav')&&b.tagName==='A')nav(false)});
$$('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)closeD(d)})});
function nav(o){$('.nav').classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o);$('#burger').textContent=o?t('close'):t('menu')}
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('.nav').classList.contains('open')){nav(false);$('#burger').focus()}});

/* macarons */
var cur=0;
function pick(i,quiet){cur=(i+macs.length)%macs.length;var b=macs[cur],p=$('.plate');macs.forEach(function(m){m.setAttribute('aria-pressed',m===b)});
 var im=$('#big');im.src=$('img',b).getAttribute('src');im.alt=macName(b);p.style.setProperty('--tint',b.dataset.tint);
 $('#mname').textContent=txt(b,'name');$('#mflav').textContent=txt(b,'flav');if(!quiet){p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop')}macBtn()}
function macBtn(){var n=list['m-'+macs[cur].dataset.mac];$('#macadd').textContent=n?t('inmac')+' ('+n+')':t('addmac')}
var sx=null;$('.plate').addEventListener('pointerdown',function(e){sx=e.target.closest('button')?null:e.clientX});
$('.plate').addEventListener('pointerup',function(e){if(sx===null)return;var d=e.clientX-sx;sx=null;if(Math.abs(d)>40)pick(cur+(d<0?1:-1))});

/* tabs */
function tab(b){$$('[data-tab]').forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#p-'+x.dataset.tab).hidden=!on})}
$('.tabs').addEventListener('keydown',function(e){var a=$$('[data-tab]'),i=a.indexOf(D.activeElement),n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?a.length-1:null;if(i<0||n===null)return;e.preventDefault();n=(n+a.length)%a.length;tab(a[n]);a[n].focus()});

/* table request: a question on WhatsApp, never a confirmed table */
var fd=$('#day'),ft=$('#time'),fn=$('#name'),people=2;
function dayName(i){var d=new Date(pen().getTime()+i*DAY),s=t('days')[d.getUTCDay()]+', '+d.getUTCDate()+' '+t('mon')[d.getUTCMonth()];return i===0?t('today')+' ('+s+')':i===1?t('tomorrow')+' ('+s+')':s}
function days(){var v=fd.value,first=hour()>=17.5?1:0;fd.textContent='';for(var i=first;i<first+14;i++)fd.add(new Option(dayName(i),i));if(v&&+v>=first)fd.value=v;times()}
function times(){var v=ft.value,from=10;if(fd.value==='0')from=Math.max(10,Math.ceil((hour()+.5)*2)/2);ft.textContent='';for(var h=from;h<=18;h+=.5)ft.add(new Option(clock(h),h));if(v&&+v>=from)ft.value=v;pre()}
function full(){var i=+fd.value,d=new Date(pen().getTime()+i*DAY);return t('days')[d.getUTCDay()]+', '+d.getUTCDate()+' '+t('mon')[d.getUTCMonth()]}
function pre(){var n=fn.value.trim().replace(/\s+/g,' '),m=t('msg')({d:full(),t:clock(+ft.value),p:people,n:n||t('yourname')});$('#pre').textContent=m;$('#send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(m)}
fd.addEventListener('change',times);ft.addEventListener('change',pre);fn.addEventListener('input',function(){$('#err').hidden=true;fn.removeAttribute('aria-invalid');pre()});
$$('.step button').forEach(function(b){b.addEventListener('click',function(){people=Math.max(1,Math.min(12,people+(+b.dataset.n)));$('#ppl').textContent=people;pre()})});
$('#send').addEventListener('click',function(e){if(!fn.value.trim()){e.preventDefault();$('#err').textContent=t('nm');$('#err').hidden=false;fn.setAttribute('aria-invalid','true');fn.focus()}else{days()}});

/* language */
$$('[data-bm]').forEach(function(e){e.dataset.en=e.innerHTML});
$$('[data-alt-bm]').forEach(function(e){e.dataset.altEn=e.alt});
function setLang(l){lang=l==='bm'?'bm':'en';root.lang=lang==='bm'?'ms':'en';
 $$('[data-bm]').forEach(function(e){e.innerHTML=lang==='bm'?e.dataset.bm:e.dataset.en});$$('[data-alt-bm]').forEach(function(e){e.alt=lang==='bm'?e.dataset.altBm:e.dataset.altEn});
 $$('[data-l]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lang)});
 nav($('.nav').classList.contains('open'));status();days();pick(cur,true);draw();nameLogs();put('lang',lang,365)}

/* the macarons outside: tap one and the next hops down */
var Q=new URLSearchParams(location.search),pic=Q.has('pic'),calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,ver='1',bubT=0;
var onLog=$$('.mc').map(function(b){return b.dataset.k}),last=null;
function macOf(k){return macs.filter(function(m){return m.dataset.mac===k})[0]}
function nameLogs(){$$('.mc').forEach(function(b){$('img',b).alt=macName(macOf(b.dataset.k))});$$('.wa').forEach(function(x){x.href='https://wa.me/'+WA+'?text='+encodeURIComponent(lang==='bm'?'Hai Woody! Saya ada soalan.':'Hi Woody! I have a question.')});if(last&&!$('#bub').hidden)bubble(last)}
function bubble(b){last=b;var u=$('#bub'),m=macOf(b.dataset.k),s=$('.scene').getBoundingClientRect(),r=b.getBoundingClientRect(),x=r.left+r.width/2-s.left;u.textContent='';var n=D.createElement('b');n.textContent=txt(m,'name');u.append(n,(lang==='bm'?'Inti ':'')+txt(m,'flav')+(lang==='bm'?'':' inside'));u.hidden=false;
 var w=u.offsetWidth/2+8,cx=Math.max(w,Math.min(s.width-w,x));u.style.left=cx+'px';u.style.top=(b.parentNode.getBoundingClientRect().top-s.top-8)+'px';u.style.setProperty('--a',(x-cx)+'px');clearTimeout(bubT);bubT=setTimeout(function(){u.hidden=true},4200)}
$$('.mc').forEach(function(b){b.addEventListener('click',function(){if(b.classList.contains('out'))return;if(last!==b||$('#bub').hidden){bubble(b);return}
 var all=macs.map(function(m){return m.dataset.mac}),i=all.indexOf(b.dataset.k);do{i=(i+1)%all.length}while(onLog.indexOf(all[i])>=0);onLog[+b.dataset.i]=all[i];
 var swap=function(){b.dataset.k=all[i];var im=$('img',b);im.src='img/m-'+all[i]+'.webp';nameLogs();b.classList.remove('out');b.style.setProperty('--t','0s');if(!calm)b.classList.add('in');bubble(b)};
 $('#bub').hidden=true;root.classList.remove('play');b.classList.remove('in');if(calm)swap();else{void b.offsetWidth;b.classList.add('out');setTimeout(swap,330)}})});
function enter(){if(calm||pic){root.className='js';return}root.className='js pre';var go=function(){if(root.classList.contains('pre')){root.className='js play'}};
 Promise.all($$('.bg img,.mc img').map(function(i){return i.decode?i.decode().catch(function(){}):0})).then(function(){setTimeout(go,120)});setTimeout(go,1700)}
function setVer(v){ver=v;D.body.dataset.v=v;$$('button[data-v]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v)})}
$$('button[data-v]').forEach(function(b){b.addEventListener('click',function(){setVer(b.dataset.v);scrollTo(0,0);setup();enter()})});

/* walk in through the window */
var hero=$('.hero'),shop=$('.shop'),pane=$('.pane'),inside=$('.inside'),sayBox=$('.say'),wall=$('.wall'),walk=false,tick=false;
function cl(x,a,b){return Math.max(0,Math.min(1,(x-a)/(b-a)))}
function ez(x){return x*x*(3-2*x)}
function frame(){tick=false;D.body.classList.toggle('attop',scrollY<innerHeight*.6);if(!walk)return;var p=cl(scrollY-hero.offsetTop,0,hero.offsetHeight-$('.stage').offsetHeight),z=Math.pow(cl(p,.02,.72),1.7);
 shop.style.transform='scale('+(1+z*8)+')';shop.style.opacity=1-cl(p,.62,.74);shop.style.visibility=p>.75?'hidden':'visible';pane.style.opacity=1-ez(cl(p,.04,.26));
 inside.style.transform='scale('+(1.14-.14*ez(cl(p,0,.8)))+')';sayBox.style.opacity=1-cl(p,.05,.24);sayBox.style.visibility=p>.24?'hidden':'visible';
 var w=ez(cl(p,.74,.9));wall.style.opacity=w;wall.style.transform='translateY('+(1-w)*26+'px)'}
function setup(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;walk=ver==='2'&&!rm&&innerHeight>=480;hero.classList.toggle('walk',walk);hero.classList.toggle('no-walk',!walk);
 if(!walk)[shop,pane,inside,sayBox,wall].forEach(function(e){e.removeAttribute('style')});frame()}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',setup);
if(pic)D.body.classList.add('pic');setVer(Q.get('v')==='2'?'2':'1');setup();setLang(Q.get('lang')||get('lang')||'en');enter();setInterval(status,6e4);
D.addEventListener('visibilitychange',function(){if(!D.hidden){status();days()}});
})();
