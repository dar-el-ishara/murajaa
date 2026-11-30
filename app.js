const $=s=>document.querySelector(s),A=$('#app'),T=$('#tabs');
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TABS=[['train','🏃','التدريب','حصص كل الفئات بالأسبوع','c0'],['terms','📖','المصطلحات','مصطلحات الكورة مجمّعة','c2'],['grow','🌱','النمو والحركة','الطفل بيكبر إزاي وإيه الصح والغلط','c1'],['psy','💬','علم النفس','الطفل اللي بيعيّط، الأولاد، أولياء الأمور','c3'],['tired','😮‍💨','التعب والراحة','إزاي تعرف اللاعب تعبان','c4'],['noeq','🧰','لو الأدوات ناقصة','بدائل الكونات والكور والبوابات','c2'],['lfc','⚽','حصة ليفربول','حصة U7 كاملة','c0']];
const YEARS=['2022','2020','2017','2015','2013'],CLR={2022:0,2020:1,2017:2,2015:3,2013:4};
const PIN='203208',KEY='murajaa-pin';
function gate(){A.innerHTML=`<div class="pin"><img src="icons/logo.png" alt=""><h1>مرجع المدرب</h1><p>اكتب الرقم السري</p><input id="p" type="password" inputmode="numeric" autocomplete="off"><button id="b">دخول</button></div>`;
const go=()=>{if($('#p').value===PIN){try{localStorage.setItem(KEY,'1')}catch(e){}route()}else{$('#p').value='';$('#p').placeholder='غلط'}};$('#b').onclick=go;$('#p').onkeydown=e=>{if(e.key==='Enter')go()}}
const ok=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const li=a=>a&&a.length?'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':'';
function tabs(cur){T.innerHTML=''}
const hdr=(t,s)=>`<div class="top"><img src="icons/logo.png" alt=""><div><h1>${t}</h1><small>${s||''}</small></div></div>`;
function mainHome(){tabs();A.innerHTML=`<div class="hero"><img src="icons/logo.png" alt=""><h1>مرجع المدرب</h1><p>كل اللي محتاجه على أرض الملعب في مكان واحد</p></div><div class="grid tiles">`+TABS.map((t,i)=>`<button class="tile ${t[4]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${t[1]}</span><b>${t[2]}</b><small>${t[3]}</small></button>`).join('')+`</div>`;scrollTo(0,0)}
function home(){tabs('train');A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('التدريب','اختار الفئة ثم الأسبوع')+`<div class="grid">`+YEARS.map(y=>{const Y=DATA[y];return `<button class="yr c${CLR[y]}" onclick="location.hash='#/train/${y}'"><b>${AR(y)}</b><span>${esc(Y.age)}</span><br><span>${AR(Y.weeks.length)} أسبوع</span></button>`}).join('')+`</div><div class="card" style="margin-top:14px"><b class="h">إزاي تستخدمه</b><p>كل أسبوع فيه حصة كاملة: إحماء، تمرين رئيسي برابط فيديو، تمرين تطبيقي، ومباراة صغيرة. الأسابيع من ١ لـ١٠ هي منهج قايتباي، والأسابيع ١١ و١٢ زيادة.</p></div>`}
function year(y){const Y=DATA[y];tabs('train');A.innerHTML=`<button class="back" onclick="location.hash='#/train'">← الفئات</button>`+hdr('مواليد '+AR(y),Y.age)+`<span class="phase">${esc(Y.phase)}</span><div style="height:12px"></div>`+Y.weeks.map(w=>`<button class="wk ${w.n>10?'ex':''}" onclick="location.hash='#/train/${y}/${w.n}'"><i>${AR(w.n)}</i><div><b>${esc(w.drill.theme_ar)}</b><br><small style="color:var(--mute)">${esc(w.drill.title_ar)}</small></div></button>`).join('')}
function step(cls,name,min,title,body){return `<div class="card step ${cls}"><span class="min">${AR(min)} د</span><span class="lab" style="margin:0">${name}</span><div class="h">${esc(title)}</div><div>${body}</div></div>`}
function week(y,n){const Y=DATA[y],w=Y.weeks.find(x=>x.n==n);if(!w)return home();const d=w.drill,s=w.session,st=s.structure;tabs('train');
const m=i=>st[i]?parseInt(String(st[i].minutes).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))):0;
const mins=p=>{const f=st.find(x=>x.part===p);return f?String(f.minutes).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)):'';};
let h=`<button class="back" onclick="location.hash='#/train/${y}'">← أسابيع ${AR(y)}</button>`+hdr('الأسبوع '+AR(n)+' · '+esc(d.theme_ar),esc(d.theme_en)+' · مواليد '+AR(y));
h+=`<div class="card"><b class="h">هدف الأسبوع</b><p style="margin:4px 0">${esc(d.goal)}</p>${s.coach_note?`<div class="warn">ملاحظة المدرب: <b>${esc(s.coach_note.title)}</b><br>${esc(s.coach_note.text)}</div>`:''}</div>`;
h+=step('s-warm','١ · إحماء',mins('إحماء'),s.warm_up.title,esc(s.warm_up.text));
const still=`<img class="still" src="stills/${y}-${n}.png" alt="" onerror="this.remove()">`;
const SK=(window.STILLS||{})[y+'-'+n];const stepsHtml=SK?`<div class="lab">الخطوات بالصور</div><div class="warn" style="font-size:14px">الصور رسومات مولّدة بالذكاء الاصطناعي للتوضيح، والنص هو المرجع.</div>${d.steps.map((x,i)=>`<div class="ps"><div class="pn">${AR(i+1)}</div>${SK[i]?`<img src="stills/${esc(SK[i])}" alt="" loading="lazy">`:''}<p>${esc(x)}</p></div>`).join('')}`:`<div class="lab">الخطوات</div><ol>${d.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
const dBody=`<span class="tag">${esc(d.setup_tag||'')}</span><span class="tag">${esc(d.video_length?'فيديو '+d.video_length:'')}</span><div class="lab">الإعداد</div>${li(d.setup)}${stepsHtml}<a class="yt" href="${esc(d.youtube_url)}" target="_blank" rel="noopener">▶ شاهد التمرين على يوتيوب</a><div class="lab">نقاط التدريب</div>${li(d.coaching_points)}<div class="lab">أخطاء شائعة</div>${li(d.mistakes)}<div class="lab">تصعيب التمرين</div>${li(d.progression)}<p><small style="color:var(--mute)">المصدر: قناة <a href="${esc(d.channel_url||d.youtube_url)}" target="_blank" rel="noopener">${esc(d.channel)}</a> · ${d.verified?'<span class="ok">الرابط اتفتح واتراجع ٣٠ نوفمبر ٢٠٢٦</span>':'غير مراجع'}</small></p>`;
h+=step('s-main','٢ · تمرين رئيسي',mins('رئيسي'),d.title_ar+' ('+d.title_en+')',dBody);
const t=s.tactical_or_scrimmage;
if(s.scrimmage_rule){h+=step('s-tac','٣ · تكتيكي',mins('تكتيكي'),t.title,esc(t.text));h+=step('s-game','٤ · تقسيمة',mins('تقسيمة'),'قاعدة التقسيمة',esc(s.scrimmage_rule.text))}
else{const p3=st[2]?st[2].part:'تطبيقي',p4=st[3];h+=step('s-tac','٣ · '+p3,mins(p3),t.title,esc(t.text));if(p4)h+=step('s-cool','٤ · '+p4.part,p4.minutes.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)),'',s.coach_note?esc(s.coach_note.text):'')}
const nx=Y.weeks.find(x=>x.n==n+1),pv=Y.weeks.find(x=>x.n==n-1);
h+=`<div class="grid">${nx?`<button class="back" onclick="location.hash='#/train/${y}/${n+1}'">الأسبوع التالي →</button>`:'<span></span>'}${pv?`<button class="back" onclick="location.hash='#/train/${y}/${n-1}'">← الأسبوع السابق</button>`:'<span></span>'}</div>`;
A.innerHTML=h;scrollTo(0,0)}

function page(k){const P=PAGES[k],t=TABS.find(x=>x[0]===k);tabs();let h=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr(P.title,P.sub);
h+=`<div class="warn" style="margin-bottom:14px">${esc(P.label)}</div>`;
P.blocks.forEach(b=>{h+=`<div class="card"><h2 class="sec">${esc(b.h)}</h2>`;if(b.p)h+=`<p>${esc(b.p)}</p>`;
if(b.cards)h+=b.cards.map((c,i)=>`<div class="mini m${i%5}"><b>${esc(c[0])}</b><div>${esc(c[1])}</div></div>`).join('');
if(b.steps)h+='<ol>'+b.steps.map(x=>`<li>${esc(x)}</li>`).join('')+'</ol>';
if(b.say)h+=`<div class="say"><b>🗣 قول كده</b>${li(b.say)}</div>`;
if(b.list)h+=li(b.list);
if(b.two)h+=`<div class="two"><div class="good"><b>✅ الصح</b>${li(b.two.good)}</div><div class="bad"><b>❌ الغلط</b>${li(b.two.bad)}</div></div>`;
if(b.note)h+=`<div class="warn">${esc(b.note)}</div>`;h+=`</div>`});A.innerHTML=h;scrollTo(0,0)}

function termsPage(){tabs();const all=TERMS;A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('المصطلحات','مصطلحات الكورة مجمّعة بالعربي والإنجليزي')+`<div class="warn" style="margin-bottom:12px">شرح بسيط من إعداد المساعد، مش من كتاب بعينه.</div><input id="q" class="srch" placeholder="🔍 دوّر عن مصطلح...">`+`<div id="tl"></div>`;
const draw=q=>{q=q.trim().toLowerCase();$('#tl').innerHTML=all.map(g=>{const it=g.t.filter(x=>!q||(x[0]+x[1]+x[2]).toLowerCase().includes(q));return it.length?`<div class="card"><h2 class="sec">${esc(g.g)} <span class="tag">${AR(it.length)}</span></h2>`+it.map(x=>`<div class="term ${g.c}"><b>${esc(x[0])}</b> <span class="en">${esc(x[1])}</span><div>${esc(x[2])}</div></div>`).join('')+`</div>`:''}).join('')||'<div class="card soon">مفيش نتيجة.</div>'};
draw('');$('#q').oninput=e=>draw(e.target.value);scrollTo(0,0)}

function lfcPage(){tabs();const N=18;A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('حصة ليفربول','حصة U7 · ٦٠ دقيقة · دليل المدرب')+`<div class="warn" style="margin-bottom:12px">الجلسة مبنية على دليل أكاديمية ليفربول الدولية، والشرح بالعربي والصور (اللاعب الأصفر) رسومات مولّدة بالذكاء الاصطناعي للتوضيح. اضغط على أي صفحة لتكبيرها.</div><a class="yt" style="background:var(--mint);color:#1d7a5c" href="files-lfc.pdf" target="_blank" rel="noopener">📄 افتح الدليل كملف PDF</a>`+Array.from({length:N},(_,i)=>{const n=String(i+1).padStart(2,'0');return `<a href="lfc/p-${n}.jpg" target="_blank" rel="noopener"><img class="pg" loading="lazy" src="lfc/p-${n}.jpg" alt="صفحة ${i+1}"></a><div class="cap">صفحة ${AR(i+1)} من ${AR(N)}</div>`}).join('');scrollTo(0,0)}
function soon(k){const t=TABS.find(x=>x[0]===k);tabs(k);A.innerHTML=top(t[2],'')+`<div class="card soon"><b>${t[1]} ${t[2]}</b>هذا القسم قيد التجهيز.</div>`}
function route(){if(!ok())return gate();const p=location.hash.replace(/^#\/?/,'').split('/');if(!p[0])return mainHome();if(p[0]==='train'){if(p[1]&&DATA[p[1]]){return p[2]?week(p[1],+p[2]):year(p[1])}return home()}p[0]==='terms'?termsPage():p[0]==='lfc'?lfcPage():PAGES[p[0]]?page(p[0]):soon(p[0])}
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
