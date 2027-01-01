function cake(D){document.querySelectorAll('.cake').forEach(e=>e.remove());
const names=(a,d)=>a?a.map(x=>x.title).filter(Boolean):d;
const br=D.branches||[{name:'فرع كوم حمادة',from:'16:00',to:'23:59',off:''},{name:'فرع بريجات',from:'16:00',to:'23:59',off:''}];
const st=document.createElement('style');st.className='cake';st.textContent='#cakeform label{display:block;margin-bottom:.7rem;font-weight:700}#cakeform input,#cakeform select,#cakeform textarea{display:block;width:100%;font:inherit;padding:.5rem;border-radius:.6rem}';document.head.append(st);
const h=el('h2','اطلب تورتتك بالمواصفات','cake'),f=el('form','','info cake');h.id='cake';f.id='cakeform';f.setAttribute('aria-label','طلب تورتة');
const add=(label,tag,list,req=true)=>{const l=el('label',label),i=document.createElement(tag);if(list){i.add(new Option('اختار',''));list.forEach(v=>i.add(new Option(v)))}i.required=req;l.append(i);f.append(l);return i};
const size=add('الحجم أو عدد الأشخاص','select',names(D.sizes,['6–8 أشخاص', '10–12 شخص', '15–20 شخص', '25 شخص أو أكتر'])),flav=add('النكهة','select',names(D.flavors,['شوكولاتة', 'فانيليا', 'كراميل', 'ريد فيلفت'])),deco=add('لون وتزيين التورتة','input'),word=add('الاسم أو العبارة عليها','input',0,false),pic=add('صورة التصميم (اختياري)','input',0,false),img=el('img'),br_=add('فرع الاستلام','select',br.map(b=>b.name)),date=add('يوم الاستلام','input'),time=add('ساعة الاستلام','input'),note=add('ملاحظات إضافية','textarea',0,false),who=add('اسمك','input'),tel=add('رقم الموبايل','input');
pic.type='file';pic.accept='image/*';img.hidden=true;img.style.maxWidth='12rem';pic.parentElement.after(img);pic.onchange=()=>{img.hidden=!pic.files[0];if(pic.files[0])img.src=URL.createObjectURL(pic.files[0])};
date.type='date';date.min=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date());time.type='time';tel.type='tel';tel.pattern='01[0-9]{9}';
const check=()=>{const b=br.find(x=>x.name==br_.value)||{};time.min=b.from||'';time.max=b.to>b.from?b.to:'23:59';date.setCustomValidity(date.value&&String(new Date(date.value+'T12:00').getDay())==String(b.off)?'الفرع إجازة في اليوم ده':'')};br_.onchange=date.onchange=check;
f.append(el('p','السعر بيتحدد بعد تأكيد المحل.'),el('button','اعرض ملخص الطلب'));
f.onsubmit=e=>{e.preventDefault();const m=['طلب تورتة بالمواصفات','الحجم: '+size.value,'النكهة: '+flav.value,'التزيين: '+deco.value,'الكتابة: '+(word.value||'من غير'),'الفرع: '+br_.value,'الاستلام: '+date.value+' الساعة '+time.value,'ملاحظات: '+(note.value||'مفيش'),'الاسم: '+who.value,'الموبايل: '+tel.value,'السعر: يتحدد بعد تأكيد المحل'];if(pic.files[0])m.push('هرفق صورة التصميم هنا');
const d=$('sum'),go=el('a','إرسال الطلب على واتساب','btn'),back=el('button','تعديل الطلب');go.href='https://wa.me/2'+(window.SHOP||'01008364171')+'?text='+encodeURIComponent(m.join('\n'));go.target='_blank';go.rel='noopener';go.onclick=()=>d.close();back.onclick=()=>d.close();
d.replaceChildren(el('h2','ملخص طلب التورتة'),...m.slice(1).map(t=>el('p',t)));if(pic.files[0])d.append(el('p','📎 بعد ما واتساب يفتح، ارفق صورة التصميم بنفسك في الشات.'));d.append(go,' ',back);d.showModal()};
$('order').before(h,f);
if(!document.querySelector('nav a[href="#cake"]')){const a=el('a','تورتتك');a.href='#cake';document.querySelector('nav').append(a)}}
(async()=>{const preview=location.search.includes('preview');let D;
try{D=preview?JSON.parse(localStorage.abuDraft):await (await fetch('data.json?'+Date.now())).json()}catch(e){cake({});return}
const q=s=>document.querySelector(s),txt=(s,v)=>{const e=q(s);if(e&&v)e.textContent=v};
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date()),day=new Date(today+'T12:00').getDay();
let items=D.items;
if(D.v!=2){items=P.concat(D._new||[]).map(p=>({...p,...D[p.n]}))}
const offers=(D.offers||[]).filter(o=>+o.pct>0&&+o.pct<100&&(!o.from||o.from<=today)&&(!o.to||o.to>=today));
items=items.map(p=>{const x={...p,pr:+p.pr||0,w:{...p.w}},o=offers.find(o=>!o.item||o.item==x.n);if(o){const f=v=>Math.round(v*(100-o.pct))/100;x.pr=f(x.pr);for(const k in x.w)x.w[k]=f(x.w[k]);x.d=(x.d||'')+' — 🏷️ '+(o.title||'عرض')+' خصم '+o.pct+'%'}return x});
P.splice(0,P.length,...items);
const tabs=$('tabs');tabs.replaceChildren(...['الكل',...new Set(P.map(p=>p.c))].map(c=>{const b=el('button',c);b.setAttribute('aria-pressed',c=='الكل');b.onclick=()=>{[...tabs.children].forEach(y=>y.setAttribute('aria-pressed',y==b));show(c)};return b}));
new MutationObserver(()=>document.querySelectorAll('#grid article:not(.gone)').forEach(a=>{const p=P.find(x=>x.n==a.querySelector('h3').textContent);if(!p||!p.off)return;a.classList.add('gone');a.children[1].querySelectorAll('select,button:not(.flip),a').forEach(e=>e.remove());a.children[1].append(el('p','خلص دلوقتي','price'))})).observe($('grid'),{childList:true});
show('الكل');
const h=D.home||{};
txt('header h1',h.title);txt('#splash b',h.title);txt('header p:not(.since)',h.sub);txt('.since',h.since);txt('section.info h2',h.aboutTitle);txt('section.info p',h.about);txt('.slogan',h.slogan);
if(h.about){const e=q('section.info p+p');if(e)e.remove()}
if(h.tape)document.querySelectorAll('.tape span').forEach(s=>s.textContent=(h.tape+' ✦ ').repeat(10));
if(h.logo)document.querySelectorAll('header img,#splash img').forEach(i=>i.src=h.logo);
const css=document.documentElement.style;if(h.bg)css.setProperty('--bg',h.bg);if(h.gold){css.setProperty('--gold',h.gold);css.setProperty('--red',h.gold)}
if(D.gallery)q('.gallery').replaceChildren(...D.gallery.map(g=>{const f=el('figure'),i=el('img');i.src=g.img;i.alt=g.title||'';f.append(i,el('figcaption',g.title));return f}));
if(D.banners)q('.posters').replaceChildren(...D.banners.filter(b=>b.on).map(b=>{const d=el('div','', 'poster'+(b.green?' eid':''));if(b.img){const i=el('img');i.src=b.img;i.alt='';i.style.width='100%';d.append(i)}d.append(el('i',b.icon),el('b',b.title),el('span',b.text));return d}));
if(D.branches){const days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],hm=t=>t?new Date('2000-01-01T'+t).toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'}):'';
q('.branches').replaceChildren(...D.branches.map(b=>{const d=el('div','','branch');d.append(el('h3',b.name),el('p',b.addr),el('p','من '+hm(b.from)+' لـ '+hm(b.to)));if(b.off!==''&&b.off!=null)d.append(el('p','الإجازة: '+days[b.off]));if(b.holiday)d.append(el('p','إجازات: '+b.holiday));
const link=(t,u)=>{const a=el('a',t,'btn');a.href=u;a.target='_blank';d.append(a,' ')};if(b.phone)link('📞 '+b.phone,'tel:'+b.phone);if(/^https:\/\//.test(b.map))link('📍 الخريطة',b.map);return d}));
const tile=q('#open');if(tile)tile.parentElement.remove();
const f=document.querySelector('#of:not(.cake)').elements;f.b.replaceChildren(new Option('اختار الفرع',''),...D.branches.map(b=>{const o=new Option(b.name+(String(b.off)==String(day)?' (إجازة النهاردة)':''),b.name);o.disabled=String(b.off)==String(day);return o}));
f.h.parentElement.firstChild.textContent='ميعاد الاستلام';f.b.onchange=()=>{const b=D.branches.find(x=>x.name==f.b.value)||{};f.h.min=b.from||'';f.h.max=b.to>b.from?b.to:'23:59'};f.h.min='';f.h.max=''}
if(h.phone){window.SHOP=h.phone;document.querySelectorAll('a[href^="tel:01008364171"]').forEach(a=>{a.href='tel:'+h.phone;const b=a.querySelector('b');if(b)b.textContent=h.phone});document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>a.href='https://wa.me/2'+h.phone);
for(const k in PAY)PAY[k]=h.phone}
cake(D);
if(preview)document.body.prepend(el('p','👁️ دي معاينة، لسه متنشرتش','info'))})();
