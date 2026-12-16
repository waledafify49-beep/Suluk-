'use strict';
{
const im=(n,a='')=>`<img src="${IMG[n]}" alt="" ${a}>`;
const ui=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const U={home:ui('<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>'),map:ui('<path d="M9 5l7 7-7 7"/>'),spk:ui('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>'),ok:ui('<path d="M5 13l4.500 4.500L19 7.500"/>'),again:ui('<path d="M5 12a7 7 0 107-7H7"/><path d="M10 2L7 5l3 3"/>'),next:ui('<path d="M19 12H5M11 5l-7 7 7 7"/>')};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ar=n=>Number(n).toLocaleString('ar-EG'),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},seq=n=>Array.from({length:n},(_,i)=>i);

/* ---------- الألعاب: [الصورة، الصاحب، اسم اللعبة، لون فوق، لون تحت، لون الجزيرة، ضلها] ---------- */
const W={say:['parrot','كوكو','قول ورايا','#2FA8F5','#A5E7FF','#FF6B6B','#C93446'],cmd:['panda','بندق','نفّذ الأمر','#FF8A3C','#FFDD9E','#FFB04F','#E0701B'],
feel:['cat','مشمش','حاسس بإيه؟','#FF6FA5','#FFD0DE','#FF8FBB','#D9467F'],choose:['koala','كوكي','أعمل إيه؟','#22A865','#C9F5B8','#4FD08A','#16834C'],pop:['lion','زيزو','فرقع البالونة','#8A63F2','#E0C8FF','#A583FF','#6B42D6'],day:['rabbit','أرنوب','رتّب يومي','#4F7BFF','#BFD6FF','#7CA0FF','#3A5BD9'],
mem:['elephant','فيلو','فين أخوه؟','#12B5A6','#B4F3E0','#2FD6C4','#0B8F86'],count:['penguin','سكّر','عدّ معايا','#1E8FE0','#BDEBFF','#5CC4FF','#1B73BD'],shadow:['fox','ثعلوب','فين ضلّه؟','#F2683C','#FFE0A8','#FF9A5C','#CF4A1C'],odd:['frog','ضفدوع','مين الغريب؟','#2FB344','#D8F7A0','#86DB4C','#3F9A27'],pattern:['turtle','سلحوف','كمّل الصف','#0FA3B1','#C6F6E6','#37CFC0','#0B7C86'],simon:['monkey','ميمون','اعمل زيي','#C9548F','#FFD6B8','#F58AB5','#B23C76'],
trace:['snail','حلزون','امشي على الخط','#F4A300','#FFF0A8','#FFCB3D','#D68A00'],color:['octopus','فطوط','لوّن','#EF5DA8','#FFE0C2','#FF94C6','#CF3E86']};
const ZONES=[['جزيرة الكلام',['say','cmd'],['#B9EE85','#86D968','#55BF5B'],['tree','tulip','bee','sunflower']],['جزيرة المشاعر والسلوك',['feel','choose','pop','day'],['#FFC9DC','#FFA6C6','#F583AE'],['blossom','butterfly','flower','cake']],['جزيرة التفكير',['mem','count','shadow','odd','pattern','simon'],['#9BE7F5','#63CDEB','#37AEDC'],['tfish','crab','sail','dolphin']],['جزيرة الفنون',['trace','color'],['#FFE9A0','#FFD565','#F7BC36'],['palm','crayon','palette','star']]];
const ORD=ZONES.flatMap(z=>z[1]),NL=10;
const STK=['dino','rocket','whale','crown','turtle','train','planet','giraffe','cupcake','penguin','robot','plane','strawberry','fox','trophy','dolphin','koala','icecream','medal','frog','watermelon','butterfly','horse','zebra','heli','tractor','fire','sail','crab','tfish','cake','duck','chick','hedgehog','squirrel','kangaroo','cactus','snow','grapes','cow'];

/* ---------- المحتوى ---------- */
const WORDS=[['سمكة','fish',['سَ','مَـ','كة'],{س:0,ك:1}],['ساعة','clock',['سا','عة'],{س:0}],['مسطرة','ruler',['مَسـ','طَـ','رة'],{س:1}],['عسل','honey',['عَـ','سَل'],{س:1,ل:2}],['شمس','sun',['شَمس'],{س:2,ش:0}],['جرس','bell',['جَـ','رَس'],{س:2,ر:1}],['رز','rice',['رُز'],{ر:0}],['ريشة','feather',['ريـ','شة'],{ر:0,ش:1}],['قرد','monkey',['قِرد'],{ر:1}],['قمر','fullmoon',['قَـ','مَر'],{ر:2}],['نمر','tiger',['نِـ','مِر'],{ر:2}],['كتاب','bookg',['كِـ','تاب'],{ك:0}],['كورة','ball',['كو','رة'],{ك:0,ر:1}],['شباك','window',['شِبـ','باك'],{ك:2,ش:0}],['ديك','rooster',['ديك'],{ك:2}],['شجرة','tree',['شَـ','جَـ','رة'],{ش:0}],['فراشة','butterfly',['فَـ','را','شة'],{ش:1,ف:0,ر:1}],['عش','nest',['عِش'],{ش:2}],['فيل','elephant',['فيل'],{ف:0,ل:2}],['تفاحة','apple',['تُفـ','فا','حة'],{ف:1}],['مفتاح','key',['مُفـ','تاح'],{ف:1}],['خروف','sheep',['خَـ','روف'],{ف:2,ر:1}],['لمونة','lemon',['لَـ','مو','نة'],{ل:0}],['قلب','heart',['قَلب'],{ل:1}],['جمل','camel',['جَـ','مَل'],{ل:2}]];
const EN=[['sun','sun',['sun'],{s:0}],['spoon','spoon',['spoon'],{s:0}],['basket','basket',['bas','ket'],{s:1,k:1}],['bus','bus',['bus'],{s:2}],['rabbit','rabbit',['rab','bit'],{r:0}],['rocket','rocket',['rock','et'],{r:0,k:1}],['carrot','carrot',['car','rot'],{r:1}],['parrot','parrot',['par','rot'],{r:1}],['car','car',['car'],{r:2}],['star','star',['star'],{r:2,s:0}],['tiger','tiger',['ti','ger'],{r:2}],['key','key',['key'],{k:0}],['kite','kite',['kite'],{k:0}],['monkey','monkey',['mon','key'],{k:1}],['book','bookg',['book'],{k:2}],['milk','milk',['milk'],{k:2}],['sheep','sheep',['sheep'],{sh:0}],['ship','ship',['ship'],{sh:0}],['shirt','shirt',['shirt'],{sh:0}],['fish','fish',['fish'],{sh:2,f:0}],['flower','flower',['flow','er'],{f:0}],['frog','frog',['frog'],{f:0}],['leaf','leaf',['leaf'],{f:2,l:0}],['lemon','lemon',['lem','on'],{l:0}],['lion','lion',['li','on'],{l:0}],['balloon','balloon',['bal','loon'],{l:1}],['camel','camel',['cam','el'],{l:2}]];
const LET=['س','ر','ك','ش','ف','ل'],LEN=['s','r','k','sh','f','l'],POS=['أول الكلمة','وسط الكلمة','آخر الكلمة'];
const ITEMS=[['الكورة','ball'],['التفاحة','apple'],['الموزة','banana'],['الكتاب','bookg'],['العربية','car'],['الدبدوب','teddy'],['المفتاح','key'],['الجزرة','carrot']],TG=[['الصندوق','box'],['السبت','basket'],['الشنطة','bag']];
const FE={happy:['فرحان','فرحانة','happy'],sad:['زعلان','زعلانة','sad'],angry:['متعصب','متعصبة','angry'],scared:['خايف','خايفة','scared']};
const ST=[['أحمد لعبته اتكسرت.','sad',0],['سارة تيتة جابت لها هدية.','happy',1],['يوسف سمع رعد عالي بالليل.','scared',0],['مريم حد خد لعبتها من غير استئذان.','angry',1],['عمر رتّب أوضته وبابا حضنه.','happy',0],['ليلى صاحبتها روّحت.','sad',1],['حمزة أول يوم ليه في المدرسة.','scared',0],['نور أخوها وقّع البرج اللي عملته.','angry',1],['كريم رايح الملاهي مع بابا.','happy',0],['هنا قطة نطت قدامها فجأة.','scared',1],['علي المطرة وقّفت اللعب.','sad',0],['جنى أختها قطعت رسمتها.','angry',1]];
const CH=[['حد جاب لك هدية.',['أقول شكرًا','gift'],['آخدها وأمشي','run']],['نفسك في مية.',['أقول من فضلك','cup'],['أزعق','shout']],['العصير اتكب.',['أنضف مع ماما','broom'],['أستخبى','door']],['صاحبك وقع وبيعيط.',['أساعده يقوم','shake'],['أضحك عليه','laugh']],['نفسك في لعبة أخوك.',['أستأذن الأول','hand'],['أشدها منه','angry']],['خلصنا لعب.',['ألم لعبي','box'],['أسيبها على الأرض','teddy']],['ماما بتتكلم في التليفون.',['أستنى شوية','clock'],['أشد هدومها','shout']],['لقيت فلوس مش بتاعتك.',['أدور على صاحبها','coin'],['أحطها في جيبي','jeans']],['حد ضايقك.',['آخد نفس كبير','breath'],['أضرب','angry']],['فيه ورقة على الأرض.',['أرميها في الزبالة','trash'],['أسيبها وأمشي','run']],['هنعدي الشارع.',['أمسك إيد الكبير','shake'],['أجري لوحدي','run']],['حد غريب قالك تعالى معايا.',['أقول لأ وأروح لماما','no'],['أروح معاه','door']],['كسرت كوباية من غير قصد.',['أقول الحقيقة','chat'],['أقول مش أنا','think']],['معاك كيكة وصاحبك جنبك.',['نقسمها سوا','cake'],['آكلها لوحدي','cupcake']]];
const A=(t,...s)=>[t,s],DAYS=[A('قبل الأكل',['أغسل إيدي','soap'],['آكل','soup']),A('بعد اللعب',['ألعب','teddy'],['ألم لعبي','box']),A('قبل النوم',['أغسل سناني','tooth'],['أنام','bed']),A('وقت الصلاة',['أسمع الأذان','mosque'],['أتوضى','drop'],['أصلّي وأدعي','pray']),A('الصبح',['أصحى','clock'],['أفطر','egg'],['أروح المدرسة','school']),A('قبل الخروج',['ألبس هدومي','shirt'],['ألبس الجزمة','shoe'],['أركب العربية','car']),A('الصبح',['أصحى','clock'],['أغسل سناني','tooth'],['أفطر','egg'],['أروح المدرسة','school']),A('وقت الأكل',['أغسل إيدي','soap'],['أقول بسم الله','pray'],['آكل','soup'],['أقول الحمد لله','smile']),A('بعد المدرسة',['أرجع البيت','house'],['أغسل إيدي','soap'],['أتغدى','soup'],['ألعب','teddy']),A('قبل النوم',['أتعشى','bowl'],['أغسل سناني','tooth'],['أقرا قصة','book'],['أنام','bed'])];
const COL=[['الحمرا','#FF4B4B','#B80F22'],['الصفرا','#FFD23B','#DB8E00'],['الزرقا','#3FA9FF','#1259C2'],['الخضرا','#3ED07F','#0C8A4A']];
const NUM=['صفر','واحد','اتنين','تلاتة','أربعة','خمسة','ستة','سبعة','تمانية','تسعة','عشرة'];
const CAT={animal:['cow','horse','duck','zebra','giraffe','sheep','camel','frog','rooster'],food:['apple','banana','grapes','orange','cherry','corn','bread','cheese','carrot'],ride:['car','bus','taxi','fire','train','plane','tractor','heli'],wear:['shirt','shoe','socks','cap','gloves','jeans'],plant:['tree','tulip','sunflower','cactus','palm','blossom']};
const SH=[...CAT.animal,...CAT.food,...CAT.ride,'key','teddy','umbrella','rocket','butterfly','house'];
/* امشي على الخط: [المسار، الصاحب، الهدف، النقط] */
const TR=[['M290 180H30','car','house'],['M290 250Q160 20 30 250','bee','flower'],['M290 180Q245 60 200 180T115 180 30 180','ship','palm'],['M290 250L225 110 160 250 95 110 30 250','rabbit','carrot'],['M160 60A115 115 0 1 0 161 60','plane','star'],['M165 180C165 150 205 150 205 185 205 235 125 235 125 180 125 110 245 110 245 190 245 285 75 290 70 180','snail','leaf'],['M160 45V310','rocket','planet'],['M215 50V225Q215 290 150 290T85 225','monkey','banana'],['M285 130Q285 225 160 225T35 130','train','school',[[160,285]]],['M255 110Q275 270 160 270T65 110','duck','tfish',[[160,130]]]];
/* لوّن: رسومات بأجزاء بتتلوّن بلمسة. r = جزء بيتلوّن */
const P=(d,x='')=>`<path class="r" d="${d}" ${x}/>`,C=(x,y,r,q=r)=>`<ellipse class="r" cx="${x}" cy="${y}" rx="${r}" ry="${q}"/>`,K=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#17352A" stroke="none"/>`,LN=d=>`<path d="${d}" fill="none"/>`;
const PIC=[['سمكة',P('M145 100L190 60V140Z')+C(90,100,66,46)+P('M75 58Q95 25 122 64Z')+P('M80 143Q95 170 115 138Z')+P('M62 66Q84 100 62 134Q24 124 24 100T62 66Z')+K(46,90,5)+LN('M100 80q12 20 0 40M122 84q10 16 0 32')],['وردة',P('M96 120H104V195H96Z')+P('M98 170Q60 170 52 138 90 136 98 170Z')+P('M102 180Q140 180 148 148 110 146 102 180Z')+[0,60,120,180,240,300].map(a=>`<ellipse class="r" cx="100" cy="42" rx="19" ry="27" transform="rotate(${a} 100 78)"/>`).join('')+C(100,78,19)],['بيت',P('M40 95H160V185H40Z')+P('M25 97L100 30 175 97Z')+P('M84 130H116V185H84Z')+P('M52 110H76V134H52Z')+P('M124 110H148V134H124Z')+P('M130 40H148V72L130 56Z')+C(172,28,17)],['عربية',P('M50 100Q62 60 90 60H120Q142 60 154 100Z')+P('M16 100H184Q190 145 180 146H20Q10 145 16 100Z')+P('M66 96Q74 72 94 72V96Z')+P('M102 72H118Q132 74 140 96H102Z')+C(56,146,23)+C(146,146,23)+C(56,146,9)+C(146,146,9)+P('M172 108H186V122H174Z')],['آيس كريم',P('M62 100H138L100 192Z')+C(74,86,30)+C(126,86,30)+C(100,52,32)+C(100,16,10)+LN('M76 116l34 40M124 116l-34 40')],['مركب',P('M22 138H178Q164 178 136 178H62Q34 178 22 138Z')+P('M96 20H104V138H96Z')+P('M108 30Q168 80 160 126H108Z')+P('M92 44Q44 90 48 126H92Z')+P('M104 10L132 20 104 30Z')+C(64,157,8)+C(100,157,8)+C(136,157,8)],['فراشة',C(60,66,38,34)+C(140,66,38,34)+C(66,134,30,28)+C(134,134,30,28)+C(60,66,16)+C(140,66,16)+C(66,134,12)+C(134,134,12)+P('M92 50H108V160Q100 176 92 160Z')+C(100,42,15)+K(95,40,2.5)+K(105,40,2.5)+LN('M94 28Q86 10 74 12M106 28Q114 10 126 12')],['صاروخ',P('M72 80Q72 30 100 8 128 30 128 80V142H72Z')+P('M74 62Q80 26 100 8 120 26 126 62Z')+C(100,90,17)+P('M72 104L42 146V164L72 144Z')+P('M128 104L158 146V164L128 144Z')+P('M82 142H118V156H82Z')+P('M84 158H116L100 196Z')],['مسجد',P('M40 110H160V188H40Z')+P('M58 110Q54 70 100 48 146 70 142 110Z')+P('M86 188V150Q100 128 114 150V188Z')+P('M14 70H34V188H14Z')+P('M10 70L24 38 38 70Z')+P('M166 70H186V188H166Z')+P('M162 70L176 38 190 70Z')+P('M104 12A15 15 0 1 0 112 36 13 13 0 1 1 104 12Z')+P('M54 130H74V156H54Z')+P('M126 130H146V156H126Z')],['قطر',P('M112 50H180V144H112Z')+P('M30 84H112V144H30Z')+P('M44 50H64V84H44Z')+P('M38 38H70V52H38Z')+P('M104 36H188V52H104Z')+P('M126 66H166V98H126Z')+C(54,152,21)+C(104,152,21)+C(156,152,21)+P('M10 144L30 122V144Z')+C(26,20,12)+C(54,16,9)]];
const INK=['#FF4B4B','#FF9A3D','#FFD23B','#3ED07F','#3FA9FF','#8A63F2','#FF7EB6','#A9714B','#FFFFFF'];

/* ---------- الحفظ ---------- */
const KEY='suluk-proto-1',day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={seen:false,girl:false,lang:'ar',games:{},letters:['س','ر'],len:['s','r'],pr:{},open:{},mins:10,sound:true,voice:true,motion:true,note:'',log:{},sec:0,stk:[],date:day()};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S={...S,...o}}catch(e){}
const tidy=()=>{for(const k of ORD){S.games[k]??=true;S.pr[k]??=[];S.open[k]??=1}S.stk=S.stk.filter(s=>STK.includes(s));};tidy();
const CAP=window.Capacitor,NAT=!!CAP?.isNativePlatform?.(),REG=n=>NAT?window.capacitorExports.registerPlugin(n):null,PL={Preferences:REG('Preferences'),App:REG('App'),KidLock:NAT&&CAP.getPlatform()==='android'?REG('KidLock'):null};
const save=()=>{const v=JSON.stringify(S);try{localStorage.setItem(KEY,v)}catch(e){}if(NAT)PL.Preferences?.set({key:KEY,value:v}).catch(()=>{})};
const roll=()=>{if(S.date!==day()){S.date=day();S.sec=0}};
const g=(m,f)=>S.girl?f:m;
const doneN=k=>{let i=0;while(S.pr[k][i])i++;return i},maxL=k=>Math.min(NL,Math.max(doneN(k)+1,S.open[k])),stars=k=>S.pr[k].reduce((a,b)=>a+(b||0),0);
const note=(k,ok)=>{const r=(S.log[day()]??={})[k]??=[0,0];r[0]++;if(ok)r[1]++;save()};
const calm=()=>document.body.classList.toggle('still',!S.motion);

/* ---------- الصوت ----------
 voice.js فيه التسجيلات المصري: {نص الجملة: ملف mp3}. الجملة الطويلة بتتجمع من أكتر من تسجيل، واللي مالوش تسجيل بينطقه الصوت الآلي. */
let tok=0,ac=null;
const player=new Audio(),norm=t=>t.replace(/[ً-ْـ.,،؟?!:«»"…]/g,' ').replace(/\s+/g,' ').trim().toLowerCase(),VC={};
for(const k in window.VOICE||{})VC[norm(k)]=VOICE[k];
const url=k=>{if(VC[k].length>200)VC[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(VC[k]),c=>c.charCodeAt(0))],{type:'audio/mpeg'}));return VC[k]};
const cover=t=>{const w=norm(t).split(' '),o=[];for(let i=0;i<w.length;){let j=w.length;while(j>i&&!VC[w.slice(i,j).join(' ')])j--;if(j===i)return null;o.push(w.slice(i,j).join(' '));i=j}return o};
const voice=en=>{try{const v=speechSynthesis.getVoices();return en?v.find(x=>/en.US/i.test(x.lang)&&/samantha|ava|allison|google/i.test(x.name))||v.find(x=>/en.US/i.test(x.lang)):v.find(x=>/ar.EG/i.test(x.lang))||v.find(x=>/^ar/i.test(x.lang))}catch(e){return null}};
const local=(t,slow,en)=>{try{const v=voice(en),u=new SpeechSynthesisUtterance(t);speechSynthesis.cancel();u.lang=v?v.lang:en?'en-US':'ar-EG';if(v)u.voice=v;u.rate=slow?.5:.85;speechSynthesis.speak(u)}catch(e){}};
const hush=()=>{tok++;try{player.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}};
const speak=async(t,slow,en)=>{window.onSpeak?.(t,en);hush();const my=tok;if(!S.voice||!t)return;
 const c=cover(t);
 if(c){for(const k of c){if(my!==tok)return;player.src=url(k);player.playbackRate=slow?.7:1;try{await player.play();await new Promise(r=>{player.onended=player.onerror=player.onpause=r})}catch(e){return}}return}
 local(t,slow,en)};
const tone=(fs,gap=.12,type='sine',v=.09,len=.45)=>{if(!S.sound)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume();fs.forEach((f,i)=>{const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+i*gap;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.02);a.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+len+.05)})}catch(e){}};
const chime=()=>tone([523,659,784]),popS=()=>tone([420,180],.04,'triangle',.16,.12),tick=()=>tone([660],0,'sine',.06,.15),fan=()=>tone([523,659,784,1046],.13);

/* ---------- هيكل الشاشات ---------- */
const V=$('#v'),app=$('#app');let view='home';
const show=(h,a='#2FA8F5',b='#A5E7FF')=>{$$('.conf').forEach(e=>e.remove());V.innerHTML=h;app.style.background=`linear-gradient(${a},${b})`;document.body.style.background=a;scrollTo(0,0)};
const on=(s,f)=>$$(s).forEach(e=>e.addEventListener('click',f));
const hills=`<svg class="hills" viewBox="0 0 400 190" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90Q90 30 200 78T400 56V190H0Z" fill="#8FDD6B"/><path d="M0 132Q120 84 240 124T400 108V190H0Z" fill="#57C05A"/></svg>`;
const confetti=n=>{if(!S.motion)return;const c=['#FF4B4B','#FDC319','#3FA9FF','#3ED07F','#FF6FA5','#8A63F2'];for(let i=0;i<n;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`left:${rnd(100)}%;background:${pick(c)};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.6}s`;app.append(e);setTimeout(()=>e.remove(),5000)}};
let G=null,timer=0,loop=0,homeY=0;
const later=(f,ms)=>{clearTimeout(timer);timer=setTimeout(f,ms)},stop=()=>{clearTimeout(timer);clearInterval(loop)};
const boing=e=>{e.classList.remove('boing');void e.offsetWidth;e.classList.add('boing')};
const isle=(a,b)=>`<svg viewBox="0 0 200 96" aria-hidden="true"><ellipse cx="100" cy="82" rx="82" ry="12" fill="#0B3A4A" opacity=".2"/><path d="M8 38C8 62 48 82 100 82S192 62 192 38Z" fill="${b}"/><ellipse cx="100" cy="38" rx="92" ry="27" fill="${a}"/><ellipse cx="100" cy="33" rx="76" ry="18" fill="#fff" opacity=".22"/></svg>`;
const ground=(c,n)=>{const h=n*200;return `<svg viewBox="0 0 400 ${h}" preserveAspectRatio="none" aria-hidden="true">${seq(n*2).map(i=>{const y=i*100,t=c[i%3];return `<path d="M0 ${y+30}Q110 ${y-30} 220 ${y+24}T400 ${y+8}V${h}H0Z" fill="${t}"/>`}).join('')}<path d="M290 60${seq(n).map(i=>{const y=i*200;return `C310 ${y+150} 100 ${y+90} 110 ${y+170}`+(i<n-1?`S300 ${y+190} 290 ${y+260}`:'')}).join('')}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="20" stroke-linecap="round" stroke-dasharray="2 30"/></svg>`};

const home=()=>{view='home';hush();stop();G=null;roll();if(S.sec>=S.mins*60)return sleep();let n=0;
 const D=(i,x,y,w,t='')=>`<button class="deco" data-toy tabindex="-1" aria-hidden="true" style="left:${x}%;top:${y}px;width:${w}px">${im(i,t)}</button>`;
 show(`<div class="top"><button class="ico" id="par" aria-label="للأهل والأخصائي">${im('lock')}</button><h1 class="logo" aria-label="سلوك">${im('logo')}${im('logoRays','class="rays"')}</h1><button class="ico" id="alb" aria-label="ألبوم الستيكرز">${im('trophy')}</button></div>
 <div class="clouds">${D('cloud',3,4,86,'style="animation:drift 14s ease-in-out infinite"')}${D('sunface',41,0,70,'style="animation:bob 6s infinite"')}${D('cloud',73,2,74,'style="animation:drift 18s ease-in-out infinite reverse"')}</div>
 ${ZONES.map(([t,ks,c,dc])=>{const L=ks.filter(k=>S.games[k]);if(!L.length)return '';const R=Math.ceil(L.length/2);return `<section class="zone">${ground(c,R)}<h2 class="sign">${t}</h2>${seq(R).map(r=>D(dc[r*2%4],44,96+r*200,44)+D(dc[(r*2+1)%4],r%2?2:87,40+r*200+(r%2?110:0),38)).join('')}<div class="sts">${L.map(k=>`<button class="st" data-g="${k}">${im(W[k][0],`class="ch" style="animation-delay:-${(n++%5)*.7}s"`)}<span class="isle">${isle(W[k][5],W[k][6])}</span><span class="tag">${W[k][2]}</span><span class="lv">${im('star')}${ar(stars(k))}</span></button>`).join('')}</div></section>`}).join('')||'<section class="screen"><p class="mission">مفيش ألعاب مفتوحة. افتحوها من القفل.</p></section>'}`,'#2FA8F5','#C9F1FF');
 scrollTo(0,homeY);on('.st',e=>{homeY=scrollY;tick();levels(e.currentTarget.dataset.g)});on('#par',()=>gate(plan));on('#alb',album);on('[data-toy]',e=>{boing(e.currentTarget);tick()})};

const levels=k=>{view='levels';hush();stop();G=null;if(S.sec>=S.mins*60)return sleep();const w=W[k],m=maxL(k),cur=Math.min(doneN(k)+1,NL);
 show(`<div class="top"><button class="ico" id="hm" aria-label="الرئيسية">${U.home}</button><h1 style="font-size:30px;color:#fff;text-shadow:0 3px 0 #0003">${w[2]}</h1><span class="ico b" style="font-size:19px;display:flex;justify-content:center;align-items:center;gap:1px">${ar(stars(k))}${im('star','style="width:20px;height:20px"')}</span></div>${hills}
 <section class="screen"><div class="host">${im(w[0])}<div class="bub">أنا ${w[1]}!<small>يلا نختار مستوى</small></div></div><div class="lvs">${seq(NL).map(i=>{const o=i<m,s=S.pr[k][i]||0;return `<button class="lvb ${o?'':'no'} ${i+1===cur&&o?'cur':''}" data-l="${i+1}" style="--a:${w[5]};--b:${w[6]}" aria-label="مستوى ${ar(i+1)}${o?'':' مقفول'}">${o?`<b>${ar(i+1)}</b>`:im('lock')}${i===9?im('crown','class="cr"'):''}<span>${seq(3).map(q=>im('star',q<s?'':'class="off"')).join('')}</span></button>`}).join('')}</div></section>`,w[3],w[4]);
 on('#hm',home);on('.lvb',e=>{const l=+e.currentTarget.dataset.l;boing(e.currentTarget);if(l>m){tick();return speak('نخلص اللي قبله الأول')}tick();start(k,l)});speak('يلا نلعب')};

const hello=()=>{view='hello';show(`${hills}<section class="screen end"><div class="logo">${im('logo')}${im('logoRays','class="rays"')}</div><div style="display:flex">${['parrot','lion','panda','rabbit'].map((n,i)=>im(n,`style="width:78px;animation:bob 3s infinite;animation-delay:-${i*.6}s"`)).join('')}</div><h1 style="font-size:34px;color:#fff;text-shadow:0 3px 0 #0003">مين هيلعب؟</h1><div class="row" style="width:100%"><button class="btn" data-w="0" style="min-height:84px;font-size:28px">ولد</button><button class="btn y" data-w="1" style="min-height:84px;font-size:28px">بنت</button></div><div class="mission"><h2>للأهل</h2><p>من القفل اللي فوق تختاروا الألعاب والحروف ومدة اللعب.</p></div></section>`,'#2FA8F5','#C9F1FF');on('[data-w]',e=>{S.girl=e.currentTarget.dataset.w==='1';S.seen=true;save();chime();speak('يلا نلعب');home()})};
const sleep=()=>{view='sleep';hush();stop();G=null;show(`<section class="screen end" style="color:#fff">${im('logoW','style="width:150px;margin-bottom:8px"')}${im('moon','style="width:150px;animation:bob 5s infinite"')}<div style="display:flex">${['pandaz','lionz','rabbitz'].map(n=>`<div style="position:relative">${im(n,'style="width:84px"')}${im('zzz','style="width:34px;position:absolute;top:-20px;left:0"')}</div>`).join('')}</div><h1 style="font-size:36px">أصحابنا ناموا</h1><p style="font-size:20px">نكمل بكرة إن شاء الله</p><button class="btn w" id="par">للأهل</button></section>`,'#1B2A6B','#5A4FB0');speak('أصحابنا ناموا. نكمل بكرة إن شاء الله');on('#par',()=>gate(plan))};
const album=()=>{view='album';hush();homeY=scrollY;show(`<div class="top"><button class="ico" id="hm" aria-label="الرئيسية">${U.home}</button><h1 style="font-size:30px;color:#fff">ستيكراتي</h1><span class="ico b" style="font-size:20px">${ar(S.stk.length)}</span></div>${hills}<section class="screen"><div class="album">${STK.map(s=>`<button class="${S.stk.includes(s)?'':'no'}" data-s aria-label="ستيكر">${im(s)}</button>`).join('')}</div><p class="adult pill">مع كل مستوى جديد ستيكر جديد</p></section>`,'#FF8A3C','#FFE08A');on('#hm',home);on('[data-s]',e=>{boing(e.currentTarget);tick()})};

const frame=(q,h,small='')=>{const w=W[G.k];show(`<div class="top"><button class="ico" id="hm" aria-label="المستويات">${U.map}</button><div class="dots" role="img" aria-label="${ar(G.i)} من ${ar(G.n)}"><b>${ar(G.L)}</b>${seq(G.n).map(k=>im('star',k<G.i?'class="on"':'')).join('')}</div><button class="ico" id="rp" aria-label="اسمع تاني">${U.spk}</button></div>${hills}<section class="screen"><div class="host">${im(w[0])}<div class="bub">${small?`<small>${small}</small>`:''}<span class="ask" ${G.en?'dir="ltr" style="display:block"':''}>${q}</span></div></div>${h}</section>`,w[3],w[4]);const k=G.k;on('#hm',()=>levels(k));on('#rp',()=>speak(G.line,false,G.en))};
const RN={pop:2,mem:2,day:2,trace:2,color:1,simon:3,choose:2,count:4,shadow:4,odd:4,pattern:4,feel:4,cmd:4,say:5};
const start=(k,L)=>{view='game';lastK=k;stop();G={k,L,i:0,n:RN[k],miss:0,ok:0};if(k==='mem'&&L>4)G.n=1;if(k==='say')prepSay();next()};
const next=()=>{clearInterval(loop);if(G.i>=G.n)return done();G.miss=0;G.over=false;GAME[G.k](G.L)};
const step=ms=>{G.i++;later(next,ms)};
const YES=()=>pick(['برافو!','الله عليك يا بطل!','أيوه كده!','هايل!']);
const praise=()=>S.girl?pick(['برافو!','أيوه كده!','هايل!']):YES();
const win=t=>{chime();confetti(22);const h=$('.host>img');if(h)boing(h);speak(t)};
/* نهاية كل محاولة: ok = من أول مرة */
const right=(ok,t=praise(),ms=1900,key)=>{G.over=true;if(ok)G.ok++;note(key||`${G.k}:${G.L}`,ok);win(t);step(ms)};
const retry=(t='')=>{G.miss++;speak('نجرب تاني. '+t)};
const choices=(cls,arr,ans,o={})=>{on(cls,e=>{const c=e.currentTarget;if(G.over)return;if(c.dataset.v===String(ans)){c.classList.add('good');right(G.miss===0,o.say||praise(),o.ms)}else{boing(c);retry(o.retry??G.line);if(G.miss>=2)$(`${cls}[data-v="${ans}"]`).classList.add('hint')}})};

const GAME={};
/* ١ قول ورايا: أول، آخر، وسط، خليط، جملة، كلمتين ورا بعض */
const NJ='اأإآدذرزوؤةىء',Z='‍';
const mark=(w,l,p)=>{const i=p===2?w.lastIndexOf(l):p===1?w.indexOf(l,1):w.indexOf(l),e=i+l.length;if(G.en)return `${w.slice(0,i)}<b>${l}</b>${w.slice(e)}`;const a=i>0&&!NJ.includes(w[i-1]),b=e<w.length&&!NJ.includes(l);return `${w.slice(0,i)}${a?Z:''}<b>${a?Z:''}${l}${b?Z:''}</b>${b?Z:''}${w.slice(e)}`};
const prepSay=()=>{const en=G.en=S.lang==='en',all=en?EN:WORDS,Ls=en?S.len:S.letters,L=G.L,pos=L===1?[0]:L===2?[2]:L===3?[1]:[0,1,2];
 let q=[];for(const l of Ls)for(const w of all)if(l in w[3]&&pos.includes(w[3][l]))q.push([w,l]);
 if(q.length<3)for(const l of Ls)for(const w of all)if(l in w[3]&&!q.some(x=>x[0]===w))q.push([w,l]);
 const seen=new Set();G.q=mix(q).filter(([w])=>!seen.has(w[0])&&seen.add(w[0]));G.n=Math.min(5,G.q.length)};
GAME.say=L=>{const en=G.en,[w,l]=G.q[G.i],pos=w[3][l],two=L>=8,w2=two?G.q[(G.i+1)%G.q.length][0]:null,sent=L>=5&&L<8;
 const pre=sent?(en?(L>6?'Look! I see the ':'I see the '):(S.girl?'أنا شايفة ':'أنا شايف ')):'';G.line=pre+w[0]+(two?(en?' ... ':'، ')+w2[0]:'');
 frame(en?'Listen and say it!':two?'نقول الكلمتين ورا بعض!':sent?'نقول الجملة كلها!':'نسمع ونقول زي كوكو!',`<div class="say"><div style="display:flex"><button id="pc" aria-label="${w[0]}">${im(w[1],`class="pic ${two?'sm':''}"`)}</button>${two?im(w2[1],'class="pic sm"'):''}</div><div class="b word ${sent||two?'sm':''}" ${en?'dir="ltr"':''} aria-label="${G.line}">${pre}${mark(w[0],l,pos)}${two?(en?' · ':'، ')+w2[0]:''}</div>${sent||two?'':`<div class="syl b" ${en?'dir="ltr"':''}>${w[2].map(s=>`<span>${s}</span>`).join('')}</div>`}</div>
 <div class="row"><button class="btn w" id="a">${U.spk} اسمع</button><button class="btn w" id="b">${im('turtle','style="width:40px"')} بالراحة</button></div>
 <div><p class="adult pill">الكبير اللي جنبه يختار:</p><div class="row"><button class="btn" id="ok">${U.ok} ${g('قالها','قالتها')}</button><button class="btn y" id="no">${U.again} نقولها تاني</button></div></div>`);
 speak(G.line,false,en);on('#a',()=>speak(G.line,false,en));on('#pc',e=>{boing(e.currentTarget);speak(w[0],false,en)});
 on('#b',()=>{speak(G.line,true,en);$$('.syl span').forEach((e,k)=>setTimeout(()=>{$$('.syl .on').forEach(x=>x.classList.remove('on'));e.classList.add('on')},k*600))});
 const key=`say:${l}:${pos}`;
 on('#ok',()=>{if(G.over)return;right(G.miss===0,en?'':praise(),1500,key);if(en)speak(pick(['Great job!','Awesome!','You did it!']),false,true)});
 on('#no',()=>{if(G.over)return;G.miss++;if(G.miss>=3){G.over=true;note(key,false);speak('محاولة حلوة');step(1900)}else speak(G.line,true,en)})};

/* ٢ نفّذ الأمر */
GAME.cmd=L=>{const find=L<=3,ni=find?L+1:[2,3,4,3,4,5,5][L-4],nt=L<6?2:3,ns=L<7?1:L<9?2:3,its=mix(ITEMS).slice(0,ni),tg=mix(TG).slice(0,nt);
 const Pl=find?[[its[0]]]:its.slice(0,ns).map((x,i)=>[x,ns===1?pick(tg):tg[i%nt]]),say1=p=>p[1]?`نحط ${p[0][0]} في ${p[1][0]}`:`فين ${p[0][0]}؟`;
 G.line=Pl.map(say1).join('، وبعدين ');let at=0,sel=null;
 frame(G.line,find?`<div class="cards ${ni===2?'two':''}">${mix(its).map(x=>`<button class="card" data-v="${x[0]}" aria-label="${x[0]}">${im(x[1])}</button>`).join('')}</div>`:`<div class="room"><div ${nt>2?'class="t3"':''}>${tg.map(t=>`<button class="tgt" data-t="${t[0]}">${im(t[1])}${t[0]}<span class="in"></span></button>`).join('')}</div><div>${mix(its).map(x=>`<button class="it" data-n="${x[0]}" aria-label="${x[0]}">${im(x[1])}</button>`).join('')}</div></div>`);
 speak(G.line);if(find)return choices('.card',its,its[0][0]);
 const clear=()=>$$('.hint').forEach(e=>e.classList.remove('hint')),hint=()=>{clear();if(G.miss<2)return;const p=Pl[at];$(`.it[data-n="${p[0][0]}"]`)?.classList.add('hint');$(`[data-t="${p[1][0]}"]`)?.classList.add('hint')};
 const drop=(n,t)=>{if(G.over||!n)return;const p=Pl[at],el=$(`.it[data-n="${n}"]`);el.classList.remove('sel');sel=null;if(p[0][0]===n&&p[1][0]===t){el.classList.add('gone');const T=$(`[data-t="${t}"]`);T.querySelector('.in').innerHTML+=im(p[0][1]);boing(T);clear();at++;if(at===Pl.length)right(G.miss===0);else tick()}else{retry(say1(p));hint()}};
 $$('.it').forEach(el=>{let s=null,mv=false;
  el.onpointerdown=e=>{if(G.over)return;s=[e.clientX,e.clientY];mv=false;try{el.setPointerCapture(e.pointerId)}catch(_){}};
  el.onpointermove=e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];if(mv||Math.hypot(x,y)>10){mv=true;el.classList.add('drag');el.style.transform=`translate(${x}px,${y}px) scale(1.15)`}};
  el.onpointerup=e=>{if(!s)return;s=null;el.classList.remove('drag');el.style.transform='';if(!mv)return;const t=$$('.tgt').find(b=>{const r=b.getBoundingClientRect();return e.clientX>r.left-10&&e.clientX<r.right+10&&e.clientY>r.top-14&&e.clientY<r.bottom+14});if(t)drop(el.dataset.n,t.dataset.t)};
  el.onpointercancel=()=>{s=null;mv=false;el.classList.remove('drag');el.style.transform=''};
  el.onclick=()=>{if(mv){mv=false;return}if(G.over)return;tick();sel=sel===el.dataset.n?null:el.dataset.n;$$('.it').forEach(x=>x.classList.toggle('sel',x.dataset.n===sel))}});
 on('.tgt',e=>{const t=e.currentTarget.dataset.t;sel?drop(sel,t):speak(t)})};

/* ٣ حاسس بإيه */
GAME.feel=L=>{const ks=Object.keys(FE),story=L>3,no=L<=3?L+1:L<6?2:L<8?3:4;let t,st=null,f=0;
 if(story){G.q??=mix(ST);st=G.q[G.i];t=st[1];f=st[2]}else{do t=pick(ks);while(t===G.last);G.last=t}
 const op=mix([t,...mix(ks.filter(k=>k!==t)).slice(0,no-1)]),Q=st?(f?'هي حاسة بإيه؟':'هو حاسس بإيه؟'):`فين الوش ال${FE[t][0]}؟`;G.line=st?`${st[0]} ${Q}`:Q;
 frame(Q,`<div class="cards ${no===2?'two':''}">${op.map(k=>`<button class="card" data-v="${k}" aria-label="${FE[k][f]}">${im(FE[k][2])}${L===1?'':`<span>${FE[k][f]}</span>`}</button>`).join('')}</div>`,st?st[0]:'');speak(G.line);
 choices('.card',op,t,{say:`أيوه كده! ${FE[t][f]}`,ms:2500,retry:Q})};

/* ٤ أعمل إيه؟ */
GAME.choose=L=>{G.q??=L<=7?CH.slice((L-1)*2,L*2):mix(CH).slice(0,RN.choose);if(L>7&&G.n===2){G.n=4;G.q=mix(CH).slice(0,4)}
 const [q,a,b]=G.q[G.i],extra=L>8?pick(CH.filter(x=>x[0]!==q))[2]:null,op=mix([a,b,...(extra&&extra[0]!==b[0]?[extra]:[])]);G.line=`${q} نعمل إيه؟`;
 frame('نعمل إيه؟',`<div class="cards ${op.length===2?'two':''}">${op.map(x=>`<button class="card" data-v="${x[0]}">${im(x[1])}<span>${x[0]}</span></button>`).join('')}</div>`,q);speak(G.line);
 choices('.card',op,a[0],{say:`${a[0]}. ده سلوك جميل!`,ms:3600,retry:q})};

/* ٥ فرقع البالونة */
let gid=0;
const balloon=c=>{const i='b'+gid++;return `<svg viewBox="0 0 92 132" aria-hidden="true"><defs><radialGradient id="${i}" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".2" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient></defs><path d="M46 104Q58 116 46 131" stroke="#fff" stroke-width="3" fill="none"/><path d="M46 4C20 4 5 24 5 49 5 75 28 96 46 99 64 96 87 75 87 49 87 24 72 4 46 4Z" fill="url(#${i})"/><path d="M38 106L46 96 54 106Z" fill="${c[2]}"/></svg>`};
GAME.pop=L=>{const mode=L<3?'any':L<6?'one':L<8?'wait':L===8?'both':'not',need=5+(L>4),c=pick(COL),dur=[12,9,12,11,9,11,9,11,11,9][L-1],wait=mode==='wait'||mode==='both';let got=0,awake=true,last=0,n=0,t=0;
 const okC=k=>mode==='one'||mode==='both'?k===c:mode==='not'?k!==c:true,set=`البالونة ${c[0]}`;
 G.line={any:'نفرقع كل البالونات!',one:`نفرقع ${set} بس!`,wait:'نستنى زيزو يصحى، وبعدين نفرقع!',both:`نستنى زيزو يصحى، وبعدين نفرقع ${set} بس!`,not:`نفرقع كل البالونات، ونسيب ${set}!`}[mode];
 frame(G.line,`<div class="sky" id="sky"></div>`);speak(G.line);const sky=$('#sky'),H=$('.host>img'),cols=mix([0,1,2,3]);
 const face=a=>{awake=a;H.src=IMG[a?'lion':'lionz'];$('.ask').textContent=a?(mode==='both'?`صحي! ${set} بس`:'صحي! نفرقع!'):'ششش... زيزو نايم'};
 const spawn=()=>{if(G?.over||$$('.bal:not(.pop)').length>5)return;const k=mode==='one'||mode==='both'?(n%2?pick(COL.filter(x=>x!==c)):c):mode==='not'&&n%3===1?c:pick(COL),b=document.createElement('button'),col=cols[n%4];n++;
  b.className='bal';b.dataset.ok=okC(k)?1:0;b.setAttribute('aria-label','بالونة');b.innerHTML=balloon(k);b.style.left=`${3+col*24}%`;
  if(S.motion&&!matchMedia('(prefers-reduced-motion:reduce)').matches)b.style.animationDuration=`${dur+Math.random()*2}s`;else{b.style.bottom='auto';b.style.top=`${rnd(60)}%`;setTimeout(()=>b.remove(),7000)}
  b.onanimationend=()=>b.remove();
  b.onpointerdown=()=>{if(!G||G.over||b.classList.contains('pop'))return;if(wait&&!awake){if(Date.now()-last>900){G.miss++;last=Date.now();speak('ششش، نستنى شوية')}return}if(!okC(k)){G.miss++;tick();speak(mode==='not'?`نسيب ${set}`:`عايزين ${set}`);return}
   popS();b.classList.add('pop');setTimeout(()=>b.remove(),200);got++;if(got>=need){clearInterval(loop);right(G.miss<=1)}};sky.append(b)};
 if(wait)face(false);for(let i=0;i<3;i++)setTimeout(()=>sky.isConnected&&spawn(),i*350);
 clearInterval(loop);loop=setInterval(()=>{if(document.hidden)return;t++;spawn();if(wait&&t%(L===7?3:4)===0)face(!awake)},1000)};

/* ٦ رتّب يومي */
GAME.day=L=>{const len=DAYS[L-1][1].length,d=G.i?pick(DAYS.filter((x,i)=>i!==L-1&&x[1].length===len)):DAYS[L-1],a=d[1],o=mix(a);let at=0;const Q='إيه الأول؟';G.line=`${d[0]}. ${Q}`;
 frame(Q,`<div class="slots" style="${len===2?'padding-inline:18%':''}">${a.map((_,i)=>`<div class="slot">${ar(i+1)}</div>`).join('')}</div><div class="cards">${o.map(x=>`<button class="card" data-n="${x[0]}">${im(x[1])}<span>${x[0]}</span></button>`).join('')}</div>`,d[0]);speak(G.line);
 on('.card',e=>{const c=e.currentTarget;if(G.over||c.style.visibility)return;if(c.dataset.n===a[at][0]){$$('.slot')[at].innerHTML=im(a[at][1]);c.style.visibility='hidden';$$('.hint').forEach(x=>x.classList.remove('hint'));speak(a[at][0]);at++;if(at===len){G.over=true;later(()=>right(G.miss===0),1100)}else{tick();$('.ask').textContent='وبعدين؟'}}
  else{boing(c);retry(at?'وبعدين؟':Q);if(G.miss>=2)$(`[data-n="${a[at][0]}"]`).classList.add('hint')}})};

/* ٧ فين أخوه؟ */
GAME.mem=L=>{const p=1+Math.ceil(L/2),a=mix(WORDS).slice(0,p),D=mix([...a,...a]);let open=[],found=0,wait=false,tries=0;G.line='ندوّر على أخوه!';
 const back=im('mark','style="width:38%;height:auto"');frame(G.line,`<div class="mem ${p===2?'big':p>4?'sm':''}">${D.map((w,i)=>`<button class="mc" data-i="${i}" aria-label="كارت ${ar(i+1)}">${back}</button>`).join('')}</div>`);speak(G.line);
 const shut=i=>{const e=$(`.mc[data-i="${i}"]`);if(!e)return;e.classList.remove('up');e.innerHTML=back};
 on('.mc',e=>{const c=e.currentTarget,i=+c.dataset.i;if(wait||open.includes(i)||c.classList.contains('ok'))return;tick();c.classList.add('up');c.innerHTML=im(D[i][1]);speak(D[i][0]);open.push(i);if(open.length<2)return;tries++;const [x,y]=open;
  if(D[x]===D[y]){open=[];found++;[x,y].forEach(v=>$(`.mc[data-i="${v}"]`).classList.add('ok'));if(found===p){wait=true;G.over=true;later(()=>right(tries<=p*2.2),800)}else chime()}
  else{wait=true;later(()=>{shut(x);shut(y);open=[];wait=false},1300)}})};

/* ٨ عدّ معايا: عدّ، الأكتر والأقل، جمع */
GAME.count=L=>{const o=pick(['apple','star','fish','flower','ball','strawberry','butterfly','duck']);
 if(L===7||L===8){const a=1+rnd(L===7?4:7);let b;do b=1+rnd(L===7?6:9);while(Math.abs(a-b)<(L===7?2:1));const more=L===7||G.i%2===0,ans=(more?a>b:a<b)?0:1;G.line=more?'فين الأكتر؟':'فين الأقل؟';
  frame(G.line,`<div class="cards" style="grid-template-columns:1fr">${[a,b].map((v,i)=>`<button class="card heap" data-v="${i}" aria-label="${ar(v)}">${seq(v).map(()=>im(o)).join('')}</button>`).join('')}</div>`);speak(G.line);return choices('.card',0,ans)}
 const add=L>8,top=[3,5,5,7,10,10,0,0,5,10][L-1];let x=0,y=0,n;if(add){x=1+rnd(top-2);y=1+rnd(Math.min(5,top-x));n=x+y}else do n=1+rnd(top);while(n===G.last&&top>1);G.last=n;
 const no=L<3?2:3,s=new Set([n]);while(s.size<no){const v=n+pick([-2,-1,1,2]);if(v>0&&v<=10)s.add(v)}let c=0;
 G.line=add?'دول ودول يبقوا كام؟':'نعد سوا. فيه كام؟';frame(add?'دول ودول يبقوا كام؟':'فيه كام؟',`<div class="heap box">${seq(n).map(i=>(add&&i===x?'<b class="plus">+</b>':'')+`<button class="cnt" aria-label="${ar(i+1)}">${im(o)}<i></i></button>`).join('')}</div><div class="nums">${mix([...s]).map(v=>`<button class="card num" data-v="${v}">${ar(v)}</button>`).join('')}</div>`);speak(G.line);
 on('.cnt',e=>{const b=e.currentTarget;if(G.over||b.classList.contains('on'))return;b.classList.add('on');c++;b.lastChild.textContent=ar(c);boing(b);tick();speak(NUM[c])});
 choices('.num',0,n,{say:`${NUM[n]}. برافو!`,ms:2300,retry:'نعد سوا'})};

/* ٩ فين ضلّه؟ وبعدها حتة من إيه؟ */
GAME.shadow=L=>{const no=L<3?2:L<6?3:4,zoom=L>7,a=mix(SH).slice(0,no),t=a[0],rev=L>4&&!zoom,o=mix(a);G.line=zoom?'دي حتة من إيه؟':rev?'ده ضل مين؟':'فين ضلّه؟';const px=20+rnd(60),py=25+rnd(50);
 frame(G.line,`<div class="big1">${zoom?`<div class="zoom" style="background-image:url(${IMG[t]});background-position:${px}% ${py}%;background-size:${L===8?190:L===9?240:300}%"></div>`:im(t,rev?'class="shd"':'')}</div><div class="cards ${no===2?'':'tight'}">${o.map(k=>`<button class="card" data-v="${k}" aria-label="اختيار">${im(k,zoom||rev?'':'class="shd"')}</button>`).join('')}</div>`);speak(G.line);choices('.card',0,t)};

/* ١٠ مين الغريب؟ */
GAME.odd=L=>{const same=L<4,n=same?[3,4,6][L-1]:L<7?4:6,cs=mix(Object.keys(CAT)),A1=mix(CAT[cs[0]]),t=pick(same?CAT[cs[L===3?0:1]].filter(x=>x!==A1[0]):CAT[cs[1]]),o=mix([t,...(same?Array(n-1).fill(A1[0]):A1.slice(0,n-1))]);G.line='مين الغريب؟';
 frame(G.line,`<div class="cards ${n>4?'three':''}">${o.map(k=>`<button class="card" data-v="${k}" aria-label="اختيار">${im(k)}</button>`).join('')}</div>`);speak(G.line);choices('.card',0,t)};

/* ١١ كمّل الصف */
GAME.pattern=L=>{const T=['AB','AB','AAB','ABB','AABB','ABC','ABC','ABCB','AABC','ABCD'][L-1],u=mix([...new Set(T)].map((c,i)=>i)),im0=mix(SH),len=L<3?5:L<6?6:L<9?7:8,full=seq(len+1).map(i=>im0[T.charCodeAt(i%T.length)-65]),hole=L===2||L>6?len-rnd(3):len,t=full[hole],ds=[...new Set(full)],op=mix([t,...mix([...ds.filter(x=>x!==t),...im0.slice(6,8)]).slice(0,L<3?1:L<7?2:3)]);G.line='مين ييجي هنا؟';
 frame(G.line,`<div class="patt">${full.map((k,i)=>i===hole?'<span class="q">؟</span>':`<span>${im(k)}</span>`).join('')}</div><div class="cards ${op.length===3?'three':''}">${op.map(k=>`<button class="card" data-v="${k}" aria-label="اختيار">${im(k)}</button>`).join('')}</div>`);speak(G.line);
 choices('.card',0,t);on('.card',e=>{if(e.currentTarget.dataset.v===t)$('.q').innerHTML=im(t)})};

/* ١٢ اعمل زيي */
GAME.simon=L=>{const np=L<3?2:L<5?3:4,len=[2,2,2,3,3,4,4,5,5,6][L-1],pd=[['lion','#FFB02E',392],['frog','#3ED07F',494],['fox','#FF6B4A',587],['penguin','#3FA9FF',698]].slice(0,np),q=[];while(q.length<len){const v=rnd(np);if(q.length>1&&q.at(-1)===v&&q.at(-2)===v)continue;q.push(v)}let at=0,play=true;G.line='نبص كويس، ونعمل زيه!';
 frame(G.line,`<div class="pads">${pd.map((p,i)=>`<button class="pad" data-p="${i}" style="--c:${p[1]}" aria-label="${ar(i+1)}">${im(p[0])}</button>`).join('')}</div>`);speak(G.line);
 const lit=i=>{const e=$(`.pad[data-p="${i}"]`);if(!e)return;e.classList.add('lit');tone([pd[i][2]],0,'triangle',.14,.4);setTimeout(()=>e.classList.remove('lit'),420)};
 const run=()=>{play=true;at=0;$('.pads').classList.add('busy');let i=0;const go=()=>{if(i<q.length){lit(q[i++]);later(go,L>7?620:800)}else{play=false;$('.pads').classList.remove('busy');$('.ask').textContent='دورنا!'}};later(go,600)};
 later(run,2300);on('.pad',e=>{if(play||G.over)return;const i=+e.currentTarget.dataset.p;lit(i);if(i===q[at]){at++;if(at===q.length){G.over=true;later(()=>right(G.miss===0),600)}}else{G.miss++;play=true;speak('نبص تاني');$('.ask').textContent='نبص تاني!';later(run,1300)}})};

/* ١٣ امشي على الخط */
GAME.trace=L=>{const [d,m,goal,dots]=TR[L-1],mv=G.i?pick(['car','bee','rabbit','snail','duck','turtle']):m,w=[60,56,50,46,46,42,46,44,44,42][L-1];G.line='نمشي على الخط لحد الآخر!';
 frame(G.line,`<div class="tr"><svg id="ts" viewBox="0 0 320 350"><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path id="tp" d="${d}" fill="none" stroke="#F3C64A" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 15"/><path id="tg" d="${d}" fill="none" stroke="#2D9E48" stroke-width="${w-14}" stroke-linecap="round" stroke-linejoin="round"/>${(dots||[]).map(p=>`<circle class="dt" cx="${p[0]}" cy="${p[1]}" r="17" fill="#fff" stroke="#2D9E48" stroke-width="5"/>`).join('')}<image id="te" href="${IMG[goal]}" width="62" height="62"/><image id="tm" href="${IMG[mv]}" width="76" height="76"/></svg></div>`);speak(G.line);
 const s=$('#ts'),p=$('#tp'),tl=p.getTotalLength(),N=60,pt=seq(N+1).map(i=>p.getPointAtLength(tl*i/N)),put=(e,q,r)=>{e.setAttribute('x',q.x-r);e.setAttribute('y',q.y-r)};let at=0,down=false,line=false,left=(dots||[]).length;
 const gr=$('#tg');gr.setAttribute('stroke-dasharray',`0 ${tl+50}`);const closed=Math.hypot(pt[0].x-pt[N].x,pt[0].y-pt[N].y)<20;put($('#te'),closed?{x:160,y:175}:pt[N],31);put($('#tm'),pt[0],38);
 const fin=()=>{if(line&&!left&&!G.over)right(true)};
 const mvTo=e=>{if(!down||line||G.over)return;const r=s.getBoundingClientRect(),k=Math.min(r.width/320,r.height/350),x=(e.clientX-r.left-(r.width-320*k)/2)/k,y=(e.clientY-r.top-(r.height-350*k)/2)/k;let b=at;for(let i=at;i<=Math.min(N,at+5);i++)if(Math.hypot(pt[i].x-x,pt[i].y-y)<34)b=i;if(b!==at){at=b;gr.setAttribute('stroke-dasharray',`${tl*at/N} ${tl+50}`);put($('#tm'),pt[at],38);if(at===N){line=true;chime();if(left){$('.ask').textContent='والنقطة!';$$('.dt').forEach(x=>x.setAttribute('stroke','#E0352B'))}fin()}}};
 s.onpointerdown=e=>{down=true;try{s.setPointerCapture(e.pointerId)}catch(_){}if(line&&left){const r=s.getBoundingClientRect(),k=Math.min(r.width/320,r.height/350),x=(e.clientX-r.left-(r.width-320*k)/2)/k,y=(e.clientY-r.top-(r.height-350*k)/2)/k;$$('.dt').forEach(c=>{if(!c.dataset.on&&Math.hypot(c.cx.baseVal.value-x,c.cy.baseVal.value-y)<46){c.dataset.on=1;c.setAttribute('fill','#2D9E48');c.setAttribute('stroke','#2D9E48');left--;popS()}});fin()}mvTo(e)};s.onpointermove=mvTo;s.onpointerup=s.onpointercancel=()=>down=false};

/* ١٤ لوّن */
GAME.color=L=>{const [t,d]=PIC[L-1];let c=INK[0];const un=[];G.line='نلوّن الرسمة!';
 frame(`نلوّن: ${t}`,`<div class="paper"><svg viewBox="0 0 200 200" fill="#fff" stroke="#17352A" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round">${d}</svg></div><div class="inks">${INK.map((x,i)=>`<button class="ink ${i?'':'on'}" data-c="${x}" style="background:${x}" aria-label="لون ${ar(i+1)}"></button>`).join('')}</div><div class="row"><button class="btn w" id="un">${U.again} رجوع</button><button class="btn" id="ok">${U.ok} خلصت</button></div>`);speak(G.line);
 on('.ink',e=>{c=e.currentTarget.dataset.c;$$('.ink').forEach(x=>x.classList.toggle('on',x===e.currentTarget));tick()});
 on('.paper .r',e=>{const r=e.currentTarget;un.push([r,r.style.fill]);r.style.fill=c;popS()});on('#un',()=>{const u=un.pop();if(u){u[0].style.fill=u[1];tick()}});
 on('#ok',()=>{if(G.over)return;if(un.length<3)return speak('نلوّن كمان شوية');right(true)})};

/* ---------- آخر المستوى ---------- */
const MIS={say:()=>G?.en?'دوروا في البيت على حاجة اسمها بالإنجليزي فيه نفس الحرف.':'دوروا في البيت على حاجتين فيهم حرف من حروف النهارده.',cmd:'اطلبوا منه يجيب حاجة من أوضة تانية.',feel:'كل واحد يحكي عن حاجة فرّحته النهارده.',choose:'مثّلوا الموقف ده سوا: واحد يطلب وواحد يرد.',pop:'العبوا «ثابت!»: نتحرك، ولما حد يقول ثابت نقف كلنا.',day:'نرتب لعبنا في مكانها سوا.',mem:'حطوا ٣ لعب، غمضوا، وشيلوا واحدة. مين عارف إيه اللي راح؟',count:'نعد السلم وإحنا طالعين.',shadow:'اعملوا بإيديكم ضل أرنب على الحيطة.',odd:'نفصل الشرابات: كل لون لوحده.',pattern:'نرص معالق وشوك: معلقة، شوكة، معلقة، شوكة.',simon:'واحد يعمل ٣ حركات، والتاني يعمل زيه.',trace:'نرسم خط طويل على ورقة، ونمشي عليه بصباعنا.',color:'نلوّن صفحة على ورق بجد.'};
const done=()=>{const {k,L,n,ok}=G,w=W[k],q=ok/n,s=q>=.75?3:q>=.4?2:1,first=!S.pr[k][L-1],mi=MIS[k],m=typeof mi==='function'?mi():mi;S.pr[k][L-1]=Math.max(S.pr[k][L-1]||0,s);for(let i=0;i<L;i++)S.pr[k][i]??=0;save();
 const left=first?mix(STK.filter(x=>!S.stk.includes(x))).slice(0,3):[];G=null;
 show(`${hills}<section class="screen end">${im(w[0],'style="width:128px;animation:bob 1.2s ease-in-out infinite"')}<div class="st3">${seq(3).map(i=>im('star',`class="${i<s?'':'off'}" style="animation-delay:${i*.25}s"`)).join('')}</div><h1 style="font-size:34px;color:#fff;text-shadow:0 3px 0 #0003">${L===NL?'وصلنا للقمة!':g('برافو يا بطل!','برافو يا بطلة!')}</h1>${left.length?`<h2 id="ph" style="font-size:22px">نختار ستيكر للألبوم</h2><div class="pick3">${left.map(x=>`<button class="card" data-s="${x}" aria-label="ستيكر">${im(x)}</button>`).join('')}</div>`:''}<div class="mission"><h2>مهمة من غير موبايل</h2><p>${m}</p></div>${L<NL?`<button class="btn" id="nx" style="width:100%">المستوى ${ar(L+1)} ${U.next}</button>`:''}<div class="row" style="width:100%"><button class="btn w" id="hm">${U.home} الألعاب</button><button class="btn w" id="ag">${U.again} تاني</button></div></section>`,w[3],w[4]);
 fan();confetti(60);speak(left.length?'برافو! نختار ستيكر للألبوم':'برافو!');let took=false;
 on('[data-s]',e=>{if(took)return;took=true;const c=e.currentTarget;S.stk.push(c.dataset.s);save();c.classList.add('good');boing(c);chime();$('#ph').textContent='اتحط في الألبوم!';$$('[data-s]').forEach(x=>{if(x!==c)x.style.opacity=.35})});
 const go=l=>S.sec>=S.mins*60?sleep():start(k,l);on('#hm',home);on('#ag',()=>go(L));on('#nx',()=>go(L+1))};

/* ---------- قفل الأهل ---------- */
$('#gl').src=IMG.mark;let ans=0,then=null;
const ask=()=>{const a=6+rnd(4),b=3+rnd(6);ans=a*b;$('#gq').textContent=`${ar(a)} × ${ar(b)}`;$('#ga').value=''};
const gate=f=>{hush();then=f;ask();$('#gm').textContent='اكتب ناتج الضرب';$('#gate').classList.remove('hide');$('#ga').focus()};
$('#gx').onclick=()=>$('#gate').classList.add('hide');
$('#gate form').onsubmit=e=>{e.preventDefault();const v=$('#ga').value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();if(v!==''&&Number(v)===ans){$('#ga').blur();$('#gate').classList.add('hide');then()}else{ask();$('#gm').textContent='مش مظبوط، جرب دي'}};

/* ---------- خطة الأهل والأخصائي ---------- */
const label=k=>{const [a,b,c]=k.split(':');return a==='say'&&c!==undefined?`«${b}» ${POS[c].split(' ')[0]}`:W[a]?`${W[a][2].replace('؟','')} ${ar(b)}`:k};
const stats=()=>{const d=new Date();d.setDate(d.getDate()-6);const f=day(d),o={};for(const d in S.log)if(d>=f)for(const k in S.log[d]){const r=o[k]??=[0,0];r[0]+=S.log[d][k][0];r[1]+=S.log[d][k][1]}return Object.entries(o).sort((a,b)=>a[0].localeCompare(b[0],'ar',{numeric:true}))};
const IOS=/iPhone|iPad|Mac/.test(navigator.userAgent);
const LOCK=()=>NAT&&PL.KidLock&&CAP.getPlatform()==='android'?'<p>الطفل مايقدرش يخرج من التطبيق لحد ما تفكوا القفل من هنا.</p><div class="row" style="margin-top:10px"><button class="btn" id="lk">اقفل</button><button class="btn w" id="ul">فك القفل</button></div>':IOS?'<p>الآيفون فيه «الوصول الموجّه»، وبيمنع الطفل يخرج من التطبيق:</p><ol><li>الإعدادات، تسهيلات الاستخدام، الوصول الموجّه، وشغّلوه.</li><li>اختاروا رمز دخول مايعرفوش الطفل.</li><li>افتحوا سلوك ودوسوا الزرار الجانبي ٣ مرات، وبعدها «بدء».</li></ol>':'<p>الأندرويد فيه «تثبيت الشاشة»، وبيمنع الطفل يخرج من التطبيق. شغّلوه من إعدادات الأمان.</p>';
const privacy=()=>{view='privacy';show(`<div class="top"><button class="ico" id="hm" aria-label="رجوع">${U.map}</button></div><section class="doc"><h1 style="color:var(--g);font-size:30px">سياسة الخصوصية</h1><p>تطبيق سلوك للأطفال مجاني، ومفيهوش إعلانات ولا شراء ولا حسابات ولا روابط للطفل.</p><h2>البيانات</h2><p>التطبيق مابيجمعش أي بيانات شخصية ومابيبعتش أي حاجة لأي جهة. تقدم الطفل والإعدادات وملاحظات الأخصائي محفوظين على الموبايل ده بس، وتقدروا تمسحوهم من خطة الأهل.</p><h2>الأذونات</h2><p>التطبيق مابيطلبش الميكروفون ولا الكاميرا ولا المكان ولا الصور.</p><h2>نسخ الملخص</h2><p>ملخص التقدم بيتنسخ لما الأهل يدوسوا الزرار بنفسهم، وهم اللي بيقرروا يبعتوه لمين.</p><h2>تنبيه</h2><p>التطبيق تعليمي، ومابيشخصش ومش بديل عن الطبيب أو الأخصائي.</p></section>`,'#FFFBEF','#FFFBEF');on('#hm',plan)};
const plan=()=>{view='plan';stop();G=null;homeY=0;const st=stats(),en=S.lang==='en',chip=(c,v,t,p)=>`<button data-c="${c}" data-v="${v}" aria-pressed="${!!p}">${t}</button>`;
 show(`<div class="top"><button class="ico" id="hm" aria-label="رجوع للألعاب">${U.home}</button></div><section class="plan"><div>${im('mark','style="width:58px;margin-bottom:10px"')}<h1>خطة الأهل والأخصائي</h1><small>اختاروا مع الأخصائي اللي الطفل محتاجه، والباقي يتقفل.</small></div>
 <div><h2>تقدم آخر ٧ أيام</h2>${st.length?st.map(([k,r])=>`<div class="bar"><span>${label(k)}</span><div><i style="width:${Math.round(r[1]/r[0]*100)}%"></i></div><b>${ar(r[1])} من ${ar(r[0])}</b></div>`).join('')+'<small>الرقم هو اللي طلع صح من أول مرة، وجنب كل لعبة رقم المستوى.</small>':'<p>لسه مفيش تمارين. بعد أول لعبة هيظهر هنا كل حرف وكل مستوى.</p>'}<button class="btn w" id="cp" style="width:100%;margin-top:12px">نسخ الملخص للأخصائي</button></div>
 <div><h2>الألعاب المفتوحة</h2>${ZONES.map(z=>`<div class="line"><span>${z[0]}</span><div class="chips">${z[1].map(k=>chip('games',k,W[k][2],S.games[k])).join('')}</div></div>`).join('')}</div>
 <div><h2>قول ورايا</h2><div class="line"><span>لغة الكلمات</span><div class="chips">${chip('lang','ar','عربي مصري',!en)}${chip('lang','en','English (American)',en)}</div></div><div class="line"><span>الحروف</span><div class="chips">${(en?LEN:LET).map(l=>chip(en?'len':'letters',l,l,S[en?'len':'letters'].includes(l))).join('')}</div></div><small>المستوى ١ الحرف في أول الكلمة، ٢ في آخرها، ٣ في وسطها، ٤ خليط، ومن ٥ جملة، ومن ٨ كلمتين ورا بعض.</small></div>
 <div><h2>المستويات</h2><small>كل مستوى بيفتح اللي بعده. لو الطفل محتاج يبدأ من مستوى أعلى، افتحوا المستويات من هنا.</small>${ORD.filter(k=>S.games[k]).map(k=>`<div class="line"><span>${W[k][2]}: وصل للمستوى ${ar(maxL(k))}</span><div class="chips">${[[1,'بالترتيب'],[4,'لحد ٤'],[7,'لحد ٧'],[10,'الكل']].map(([v,t])=>chip('open.'+k,v,t,S.open[k]===v)).join('')}</div></div>`).join('')}</div>
 <div><h2>مدة اللعب في اليوم</h2><div class="chips">${[5,10,15,20].map(m=>chip('mins',m,`${ar(m)} ${m>10?'دقيقة':'دقايق'}`,S.mins===m)).join('')}</div><div class="line" style="margin-top:12px"><span>اتلعب النهارده ${ar(Math.floor(S.sec/60))} من ${ar(S.mins)}</span><button class="btn w" id="rs">ابدأ وقت جديد</button></div></div>
 <div><h2>راحة الطفل</h2><div class="chips">${chip('girl','0','ولد',!S.girl)}${chip('girl','1','بنت',S.girl)}${chip('t','voice','صوت الكلام',S.voice)}${chip('t','sound','المؤثرات',S.sound)}${chip('t','motion','الحركة',S.motion)}</div><small style="margin-top:8px">لو الطفل بيتوتر من الحركة أو الأصوات، اقفلوهم من هنا.</small></div>
 <div><h2>ملاحظات الأخصائي</h2><textarea id="nt" rows="4" aria-label="ملاحظات الأخصائي" placeholder="المطلوب لحد الجلسة الجاية"></textarea></div>
 <div><h2>قفل الموبايل على التطبيق</h2><div class="how">${LOCK()}</div></div>
 <div><h2>الخصوصية</h2><div class="how"><p>من غير إعلانات ولا حسابات ولا جمع بيانات. التطبيق شغال من غير نت.</p><button class="btn w" id="pv" style="width:100%;margin-top:10px">سياسة الخصوصية</button></div></div>
 <div><button class="btn w" id="cl" style="width:100%">مسح كل التقدم</button><small style="margin-top:10px">التقدم والملاحظات بيتحفظوا على الموبايل ده بس، ومابيتبعتوش لحد. التطبيق بيساعد مع الجلسات ومش بديل عن الأخصائي.</small></div></section>`,'#FFFBEF','#FFFBEF');
 const y=()=>{const p=scrollY;plan();scrollTo(0,p)};$('#nt').value=S.note;$('#nt').oninput=e=>{S.note=e.target.value;save()};on('#hm',home);on('#pv',privacy);on('#lk',async()=>{try{await PL.KidLock.start()}catch(e){}});on('#ul',async()=>{try{await PL.KidLock.stop()}catch(e){}});on('#rs',()=>{S.sec=0;save();y()});
 on('[data-c]',e=>{const {c,v}=e.currentTarget.dataset;if(c==='games')S.games[v]=!S.games[v];else if(['letters','len'].includes(c)){const a=S[c];if(a.includes(v)){if(a.length>1)S[c]=a.filter(q=>q!==v)}else S[c]=[...a,v]}else if(c.startsWith('open.'))S.open[c.slice(5)]=+v;else if(c==='mins')S.mins=+v;else if(c==='lang')S.lang=v;else if(c==='girl')S.girl=v==='1';else S[v]=!S[v];calm();save();y()});
 on('#cp',async e=>{const b=e.currentTarget,t=`ملخص سلوك، آخر ٧ أيام\n${st.map(([k,r])=>`${label(k)}: ${ar(r[1])} من ${ar(r[0])} من أول مرة`).join('\n')||'لسه مفيش تمارين'}${S.note?`\nملاحظات: ${S.note}`:''}`;try{await navigator.clipboard.writeText(t);b.textContent='اتنسخ'}catch(_){b.textContent='النسخ مش متاح هنا'}});
 let sure=false;on('#cl',e=>{if(!sure){sure=true;e.currentTarget.textContent='متأكد؟ دوس تاني للمسح';return}S.log={};S.stk=[];for(const k of ORD)S.pr[k]=[];save();y()})};

setInterval(()=>{if(!G||document.hidden)return;S.sec++;if(S.sec%10===0)save()},1000);
try{speechSynthesis.getVoices()}catch(e){}
/* زرار الرجوع: بيرجع خطوة جوه التطبيق، ومن الرئيسية مابيخرجش */
const back=()=>{if(!$('#gate').classList.contains('hide'))return $('#gate').classList.add('hide');if(view==='game')levels(G?.k||lastK);else if(view==='privacy')plan();else if(['levels','album','plan'].includes(view))home()};
let lastK='say';window.sulukBack=back;
if(NAT)PL.App?.addListener('backButton',back);
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();save()}});
document.addEventListener('contextmenu',e=>e.preventDefault());
const boot=()=>{roll();calm();S.seen||ORD.some(k=>S.pr[k].length)?home():hello();const i=$('#intro');setTimeout(()=>{i.style.opacity=0;setTimeout(()=>i.remove(),420)},S.motion?1500:500)};
for(const [n,c] of [['logo',''],['logoRays','rays']]){const e=document.createElement('img');e.src=IMG[n];e.alt='';e.className=c;$('#intro div').append(e)}
(async()=>{if(NAT&&!localStorage.getItem(KEY))try{const r=await PL.Preferences.get({key:KEY});if(r?.value){S={...S,...JSON.parse(r.value)};tidy()}}catch(e){}boot()})();
if(!NAT&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
