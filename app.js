const ICONS={"calendar-check-2":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><path d=\"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8\"/><path d=\"M3 10h18\"/><path d=\"m16 20 2 2 4-4\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","door-open":"<path d=\"M11 20H2\"/><path d=\"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z\"/><path d=\"M11 4H8a2 2 0 0 0-2 2v14\"/><path d=\"M14 12h.01\"/><path d=\"M22 20h-3\"/>","calendar-days":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","list-checks":"<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>","clipboard-check":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","calendar-x":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m14 14-4 4\"/><path d=\"m10 14 4 4\"/>","boxes":"<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z\"/><path d=\"m7 16.5-4.74-2.85\"/><path d=\"m7 16.5 5-3\"/><path d=\"M7 16.5v5.17\"/><path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z\"/><path d=\"m17 16.5-5-3\"/><path d=\"m17 16.5 4.74-2.85\"/><path d=\"M17 16.5v5.17\"/><path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z\"/><path d=\"M12 8 7.26 5.15\"/><path d=\"m12 8 4.74-2.85\"/><path d=\"M12 13.5V8\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","briefcase-business":"<path d=\"M12 12h.01\"/><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"/><path d=\"M22 13a18.15 18.15 0 0 1-20 0\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","arrow-up-right":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","clock-3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>","projector":"<path d=\"M5 7 3 5\"/><path d=\"M9 6V3\"/><path d=\"m13 7 2-2\"/><circle cx=\"9\" cy=\"13\" r=\"3\"/><path d=\"M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17\"/><path d=\"M16 16h2\"/>","search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","list-filter":"<path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>"};
Object.assign(ICONS,{
 history:'<path d="M3 11a9 9 0 1 1 2.6 7M3 4v7h7"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
});
const $ = (selector) => document.querySelector(selector);
const icon = (name) => '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key = (x) => new Date(x.getTime() - x.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const date = (x) => new Date(x + 'T12:00:00');
const addDays = (x,n) => {const d = date(x); d.setDate(d.getDate()+n); return key(d);};
const campusClock = () => Object.fromEntries(new Intl.DateTimeFormat('sv-SE',{
 timeZone:'Europe/Bratislava',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
}).formatToParts(new Date()).map(({type,value})=>[type,value]));
const stamp=campusClock();
const today=stamp.year+'-'+stamp.month+'-'+stamp.day;
const campusTime=()=>{const {hour,minute}=campusClock();return hour+':'+minute;};
const monthName = d => new Intl.DateTimeFormat('sk-SK',{month:'long',year:'numeric'}).format(d);
const fmt = (d, opts={day:'numeric',month:'short'}) => new Intl.DateTimeFormat('sk-SK',opts).format(date(d));
const plural=(n,one,few,many)=>n+' '+(n===1?one:n>=2&&n<=4?few:many);
const daysLabel=n=>plural(n,'deň','dni','dní');
const capacityLabel=n=>plural(n,'osoba','osoby','osôb');
const cap = s => s[0].toLocaleUpperCase('sk') + s.slice(1);
const sameWeek = d => addDays(d, -((date(d).getDay()+6)%7));
const times = r => r.start+' – '+r.end;
const active = s => ['confirmed','approved','pending'].includes(s);
const bookSort = (a,b) => (a.date+a.start).localeCompare(b.date+b.start);
const builder = (id,name,kind,type,code,building,capacity,tags,approval,restricted=false,status='available',manager='manager') => ({id,name,kind,type,code,building,capacity,tags,approval,restricted,status,manager});
const initialResources = [
 builder('a1','Seminárna miestnosť','room','Učebňa','A101','Blok A',24,['Projektor','Tabuľa'],false),
 builder('b2','Počítačové laboratórium','room','Laboratórium','B204','Blok B',18,['18 počítačov','Projektor'],true),
 builder('a3','Tímová študovňa','room','Študovňa','A302','Blok A',8,['Tabuľa','Wi-Fi'],false),
 builder('a2','Prednášková miestnosť','room','Učebňa','A220','Blok A',42,['Projektor','Ozvučenie'],false),
 builder('b3','Sieťové laboratórium','room','Laboratórium','B305','Blok B',16,['Sieťové prvky'],true,true,'available','manager2'),
 builder('c1','Projektová miestnosť','room','Študovňa','C112','Blok C',12,['Displej','Wi-Fi'],false),
 builder('e1','Prenosný projektor','equipment','Prezentačná technika','E-01','Výdajňa A',0,['HDMI','Prenosné'],false),
 builder('e2','Súprava na videokonferencie','equipment','Audiovizuálna technika','E-02','Výdajňa A',0,['Kamera','Mikrofón'],true),
 builder('e3','Záznamová kamera','equipment','Audiovizuálna technika','E-03','Výdajňa B',0,['USB-C'],true,false,'broken','manager2')
];
const peopleSeed = [
 {id:'student',name:'Alex Novák',role:'student'},
 {id:'employee',name:'Eva Horváthová',role:'employee'},
 {id:'manager',name:'Martin Kováč',role:'manager'},
 {id:'admin',name:'Lucia Bieliková',role:'admin'},
 {id:'manager2',name:'Peter Malík',role:'manager'}
];
const b = (id,res,user,offset,start,end,status,purpose) => ({id,res,user,date:addDays(today,offset),start,end,status,purpose});
const initialBookings = [
 b('URS-1041','a3','student',-1,'14:00','15:00','confirmed','Tímová konzultácia'),
 b('URS-1042','a1','student',0,'16:00','17:30','confirmed','Príprava semestrálneho projektu'),
 b('URS-1043','b2','student',1,'13:00','15:00','pending','Práca v laboratóriu'),
 b('URS-1044','e1','student',2,'09:00','10:00','approved','Projektová prezentácia'),
 b('URS-1045','c1','student',5,'12:00','13:00','confirmed','Stretnutie projektového tímu'),
 b('URS-1046','e2','employee',2,'14:30','16:00','pending','Pracovné stretnutie'),
 b('URS-1047','b3','employee',1,'11:00','12:00','pending','Test sieťových zariadení'),
 b('URS-1048','a1','employee',0,'14:00','15:30','confirmed','Konzultácie')
];
const defaults = {resources:initialResources, bookings:initialBookings, people:peopleSeed, blocks:[], notes:[
 {user:'student',title:'Rezervácia bola schválená',body:'Prenosný projektor · URS-1044',at:today,ref:'URS-1044',read:false},
 {user:'manager',title:'Nové žiadosti o rezerváciu',body:'Počítačové laboratórium · Súprava na videokonferencie',at:today,read:false},
 {user:'manager2',title:'Nová žiadosť o rezerváciu',body:'Sieťové laboratórium · URS-1047',at:today,ref:'URS-1047',read:false}
],rules:{notice:true,days:60},serial:1048};
const faculties={
 fri:{short:'FRI',name:'Fakulta riadenia a informatiky',icon:'boxes',store:'urs-fri-demo-v2'},
 feit:{short:'FEIT',name:'Fakulta elektrotechniky a informačných technológií',icon:'circuit',store:'urs-feit-demo-v2'}
};
ICONS.circuit='<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".5"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>';
const feitSeed={
 people:[
  {id:'student',name:'Nina Benková',role:'student'},
  {id:'employee',name:'Adam Urban',role:'employee'},
  {id:'manager',name:'Zuzana Horská',role:'manager'},
  {id:'manager2',name:'Juraj Danko',role:'manager'},
  {id:'admin',name:'Daniel Kmeť',role:'admin'}
 ],
 resources:[
  builder('f-sem','Seminárna miestnosť','room','Učebňa','EL101','Pavilón E',22,['Displej','Tabuľa'],false),
  builder('f-lab','Elektrotechnické laboratórium','room','Laboratórium','EL202','Pavilón E',14,['Meracie stanice','Napájacie zdroje'],true),
  builder('f-auto','Laboratórium automatizácie','room','Laboratórium','AT301','Pavilón T',12,['Riadiace jednotky','Robotické rameno'],true,true,'available','manager2'),
  builder('f-study','Tímová študovňa','room','Študovňa','ET104','Pavilón T',8,['Tabuľa','Wi-Fi'],false),
  builder('f-scope','Digitálny osciloskop','equipment','Merací prístroj','OS-04','Výdajňa E',0,['4 kanály','Sondy'],true),
  builder('f-meter','Meracia súprava','equipment','Meracia technika','MS-02','Výdajňa T',0,['Multimeter','Meracie káble'],false,false,'broken'),
  builder('f-projector','Prenosný projektor','equipment','Prezentačná technika','PR-03','Výdajňa E',0,['HDMI','USB-C'],false)
 ],
 bookings:[
  b('FEIT-2001','f-study','student',1,'14:00','15:00','confirmed','Príprava tímového projektu'),
  b('FEIT-2002','f-lab','employee',2,'10:00','12:00','pending','Meranie elektrických obvodov'),
  b('FEIT-2003','f-scope','student',3,'13:00','14:00','pending','Meranie priebehu signálu')
 ],
 blocks:[{id:'FB-01',res:'f-lab',date:addDays(today,1),start:'11:00',end:'12:00',purpose:'Kalibrácia meracích staníc'}],
 notes:[{user:'manager',title:'Žiadosť o meraciu techniku',body:'Digitálny osciloskop · FEIT-2003',ref:'FEIT-2003',at:today,read:false}],
 rules:{days:60,notice:true},serial:2003
};
// A faculty owns its entire dataset, including people, decisions and rules.
// Reusing the original FRI key preserves reservations from the first prototype.
const seeds={fri:defaults,feit:feitSeed};
const selectionKey='urs-selected-faculty';
const sessions={};
let faculty='';
const sessionKey='urs-workspace-session';
const protectedRoles={student:'student',employee:'employee',manager:'manager',manager2:'manager',admin:'admin'};
const protectedAccount=id=>Object.hasOwn(protectedRoles,id);
const extraNames={fri:['Ivana Belová','Lukáš Breza'],feit:['Klára Dubová','Tomáš Hron']};
let savedSession;
try{savedSession=JSON.parse(sessionStorage.getItem(sessionKey));}catch{}
if(savedSession&&Object.hasOwn(faculties,savedSession.faculty))faculty=savedSession.faculty;
function facultyData(id){
 if(!sessions[id]){
  let stored;
  try{stored=JSON.parse(localStorage.getItem(faculties[id].store));}catch{}
  const records=stored || structuredClone(seeds[id]);
  for(const p of records.people)if(protectedAccount(p.id))p.role=protectedRoles[p.id];
  extraNames[id].forEach((name,index)=>{
   const key=id+'-guest-'+index;
   if(!records.people.some(p=>p.id===key))records.people.push({id:key,name,role:index?'employee':'student'});
  });
  for(const r of records.resources){
   if(!records.people.some(p=>p.id===r.manager&&p.role==='manager')){
    r.manager=seeds[id].resources.find(seed=>seed.id===r.id)?.manager || 'manager';
   }
  }
  sessions[id]=records;
 }
 return sessions[id];
}
function chooseFaculty(id){
 const previousRole=userRole();
 faculty=id;
 data=facultyData(id);
 if(!person(role)||userRole()!==previousRole)role=data.people.find(p=>p.role===previousRole)?.id || 'student';
 filtersExpanded=false;
 tab='all';bookingFilter='upcoming';inventoryQuery='';resId='';resetFilters();
 navigate(page==='detail'?'catalog':page);
}
function clearFaculty(){
 faculty='';resId='';filtersExpanded=false;
 try{sessionStorage.removeItem(sessionKey);localStorage.removeItem(selectionKey);}catch{}
 navigate('welcome');
}
let inventoryQuery='';
let data=facultyData(faculty || 'fri'), role='student', page='welcome', selected=today, month=today.slice(0,7), week=sameWeek(today), resId='', modal=null, menu=false, sidebar=false, tab='all', bookingFilter='upcoming';
let filters={q:'',type:'',date:'',start:'',end:'',capacity:'',tag:'',free:false};
let theme='light', toastTimer;
try{theme=localStorage.getItem('urs-fri-theme') || 'light';}catch{}
const roles={student:'Študent',employee:'Zamestnanec',manager:'Správca',admin:'Administrátor'};
const statuses={confirmed:'Potvrdená',approved:'Schválená',pending:'Čaká na schválenie',rejected:'Zamietnutá',cancelled:'Zrušená',available:'Dostupné',busy:'Obsadené',broken:'Mimo prevádzky',retired:'Vyradené',restricted:'Obmedzený prístup'};
const names={home:'Prehľad',catalog:'Miestnosti a vybavenie',calendar:'Kalendár',bookings:'Moje rezervácie',requests:'Žiadosti o rezerváciu',availability:'Správa dostupnosti',adminResources:'Správa zdrojov',users:'Používatelia a roly',settings:'Nastavenia',notifications:'Upozornenia',detail:'Detail zdroja'};
const navIcons={home:'layout-dashboard',catalog:'door-open',calendar:'calendar-days',bookings:'list-checks',requests:'clipboard-check',availability:'calendar-x',adminResources:'boxes',users:'users',settings:'settings',notifications:'bell'};
const user = () => data.people.find(p=>p.id===role) || peopleSeed[0];
const resource = id => data.resources.find(r=>r.id===id);
const booking = id => data.bookings.find(r=>r.id===id);
const person = id => data.people.find(p=>p.id===id);
const own = () => data.bookings.filter(r=>r.user===role);
const assigned = r => resource(r.res)?.manager===role;
const pendingFor = uid => data.bookings.filter(r=>resource(r.res)?.manager===uid && r.status==='pending');
const pending = () => pendingFor(role);
const mineNotes = () => data.notes.filter(n=>n.user===role);
const userRole = () => user().role;
const canBook = r => r.status!=='retired' && (!r.restricted || userRole()!=='student');
const isUpcoming = r => r.date>today || r.date===today && r.end>campusTime();
const canChange = r => r.user===role && active(r.status) && r.date >= today && (r.date>today || r.start>campusTime());
const detailFig = r => ({a1:'detail',b2:'approvalDetail',a3:'studyDetail',e1:'equipmentDetail'}[r.id] || '');
const kindIcon = r => r?.kind==='equipment'?'projector':'door-open';
const pill = s => '<span class="pill '+esc(s)+'">'+esc(statuses[s] || s)+'</span>';
const tile = (name,color='') => '<span class="tile '+color+'">'+icon(name)+'</span>';
function button(label,act,opt={}){
 const {id='',i='',css='',disabled=false,link='',title=''}=opt;
 return '<button type="button" class="'+(css||'btn')+'" data-action="'+esc(act)+'"'+(id?' data-id="'+esc(id)+'"':'')+(link?' data-fig="'+esc(link)+'"':'')+(disabled?' disabled':'')+(title?' aria-label="'+esc(title)+'" title="'+esc(title)+'"':'')+'>'+(i?icon(i):'')+(label?esc(label):'')+'</button>';
}
const ib = (i,title,act,id='',link='') => button('',act,{i,title,id,link,css:'icon-btn'});
const go = (label,id,i='',css='btn') => button(label,'page',{id,i,css,link:id});
const empty = text => '<div class="empty">'+esc(text)+'</div>';
function persist(){try{localStorage.setItem(faculties[faculty].store,JSON.stringify(data));}catch{}}
function notify(target,title,body,ref){if(data.rules.notice) data.notes.unshift({user:target,title,body,ref,at:today,read:false});}
function toast(text){const node=$('#toast');node.textContent=text;node.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{node.hidden=true;},3000);}
function conflict(rid,d,start,end,except=''){
 return [...data.bookings.filter(x=>x.id!==except && x.res===rid && active(x.status)),...data.blocks.filter(x=>x.res===rid)]
   .some(x=>x.date===d && start<x.end && end>x.start);
}
function available(r,d,start,end){
 return r.status==='available' && (!d || !conflict(r.id,d,start||'00:00',end||'23:59'));
}
function navigate(id){page=id;menu=false;sidebar=false;modal=null;window.scrollTo(0,0);render();}
function navButton(id){const count=id==='requests'?pending().length:0;return '<button class="nav-row '+(page===id?'active':'')+'"'+(page===id?' aria-current="page"':'')+' data-action="page" data-id="'+id+'" data-fig="'+id+'">'+icon(navIcons[id])+esc(names[id])+(count?'<span class="nav-count">'+count+'</span>':'')+'</button>';}
const roleIcons = {student:'graduation-cap', employee:'briefcase-business', manager:'clipboard-check', admin:'shield'};
const roleDescriptions = {
 student:'Vyhľadajte voľnú miestnosť alebo techniku a rezervujte si termín.',
 employee:'Naplánujte výučbu či poradu a rezervujte si odborné pracovisko.',
 manager:'Posúďte žiadosti a spravujte dostupnosť zverených zdrojov.',
 admin:'Spravujte zdroje, používateľské roly a pravidlá rezervovania.'
};
const brandMark = '<span class="urs-mark" aria-hidden="true"><i></i><i></i><i></i></span>';
const brandLockup = brandMark+'<span class="wordmark">URS</span><span class="brand-divider"></span><span class="faculty">UNIZA</span>';
function accountLabel(id){
 const p=person(id);
 return p.role===id ? roles[id] : p.name+' · '+roles[p.role];
}
function welcome(){
 return `<div class="entry">
  <header class="entry-header"><div class="brand-lockup" aria-label="URS UNIZA">${brandLockup}</div>
   <div class="entry-tools">${ib(theme==='dark'?'sun':'moon','Prepnúť vzhľad','theme')}
   ${button('Obnoviť demo','reset',{i:'history',css:'btn reset-btn'})}</div></header>
  <main class="entry-main">
   <section class="campus-banner">
    <div class="campus-photo" role="img" aria-label="Žilinská univerzita v Žiline"></div>
    <div class="campus-intro"><span class="eyebrow"><i></i> Žilinská univerzita v Žiline</span>
     <h1>Univerzitný<br>rezervačný systém<span>.</span></h1>
     <p>Vyberte fakultu a rolu, v ktorej si chcete vyskúšať rezervačný systém.</p></div>

   </section>
   <section class="choose"><div class="step-line"><span>Krok ${faculty?'2':'1'} z 2</span>${faculty?button('Zmeniť fakultu','clearFaculty',{css:'link'}):''}</div>
   <h2>${faculty?'Vyberte rolu':'Vyberte fakultu'}</h2><p>${faculty?faculties[faculty].short+' · '+faculties[faculty].name:'Vstúpte do pracovného priestoru svojej fakulty.'}</p>
   ${faculty?`
    <div class="role-grid">${Object.keys(roles).map(id=>`<button class="role-card" data-action="role" data-id="${id}">
     <span class="role-icon">${icon(roleIcons[id])}</span><strong>${esc(accountLabel(id))}</strong><span class="role-desc">${esc(roleDescriptions[person(id).role])}</span>
     <span class="role-enter">Vstúpiť ${icon('chevron-right')}</span></button>`).join('')}</div>`:`<div class="faculty-grid">${Object.entries(faculties).map(([id,f])=>`<button class="faculty-card" data-action="faculty" data-id="${id}"><span class="faculty-emblem">${icon(f.icon)}</span><span><strong>${f.short}</strong><small>${f.name}</small></span>${icon('chevron-right')}</button>`).join('')}</div>`}
   </section>
  </main><footer class="entry-footer"><span><i></i> Interaktívny prototyp s ukážkovými údajmi.</span><span>Semestrálny projekt · Žilinská univerzita v Žiline</span></footer>
 </div>`;
}
const feitPhotos={'f-sem':'a1','f-lab':'feit-lab','f-auto':'feit-auto','f-study':'a3','f-scope':'feit-scope','f-meter':'feit-meter','f-projector':'e1'};
const illustratedIds = new Set(initialResources.map(r=>r.id));
function photo(r){
 return 'assets/photos/'+(feitPhotos[r.id] || (illustratedIds.has(r.id)?r.id:r.kind==='room'?'a1':'e1'))+'.jpg';
}
function cover(r,large=false){
 return `<figure class="resource-photo ${large?'large':''}"><img src="${photo(r)}" alt="Ilustračná fotografia" ${large?'':'loading="lazy"'}><span class="photo-code">${esc(r.code)}</span><figcaption>Ilustračná fotografia</figcaption></figure>`;
}

function nav(){
 const manager=userRole()==='manager', admin=userRole()==='admin';
 return '<aside class="side '+(sidebar?'open':'')+'"><button class="brand" data-action="page" data-id="home" data-fig="home">'+brandLockup+'</button><span class="nav-label">PRACOVNÝ PRIESTOR</span>'+['home','catalog','calendar','bookings'].map(navButton).join('')+
 (manager?'<span class="nav-label">SPRÁVA REZERVÁCIÍ</span>'+['requests','availability'].map(navButton).join(''):'')+
 (admin?'<span class="nav-label">ADMINISTRÁCIA</span>'+['adminResources','users'].map(navButton).join(''):'')+
 '<div class="side-footer">'+navButton('settings')+button('Obnoviť demo','reset',{i:'history',css:'nav-row'})+'<div class="side-logo"><i></i><div class="project"><b>'+faculties[faculty].short+' · UNIZA</b><small>'+faculties[faculty].name+'</small></div></div></div></aside><button aria-label="Zavrieť menu" class="side-mask '+(sidebar?'open':'')+'" data-action="sidebar"></button>';
}
function accountOption(p,count=0){
 const r=p.role;
 return '<button type="button" class="nav-row'+(role===p.id?' active':'')+'" data-action="role" data-id="'+esc(p.id)+'">'+icon(roleIcons[r])+'<span class="account-text">'+esc(p.name+' · '+roles[r])+'</span>'+(count?'<span class="nav-count">'+count+'</span>':'')+'</button>';
}
function header(){
 const u=user(), unread=mineNotes().some(n=>!n.read), managers=data.people.filter(p=>p.role==='manager');
 return '<header class="topbar"><div class="crumb">'+button('','sidebar',{i:'menu',title:'Otvoriť menu',css:'icon-btn mobile-toggle'})+'<label class="faculty-switch" title="'+faculties[faculty].name+'"><span class="sr-only">Prepnúť fakultu</span><select name="faculty" aria-label="Prepnúť fakultu">'+Object.entries(faculties).map(([id,f])=>'<option value="'+id+'" '+(faculty===id?'selected':'')+'>'+f.short+'</option>').join('')+'</select></label>'+icon('chevron-right')+'<strong>'+esc(names[page])+'</strong></div><div class="top-actions">'+ib(theme==='dark'?'sun':'moon','Prepnúť vzhľad','theme','','dark')+'<button class="icon-btn" data-action="page" data-id="notifications" data-fig="notifications" aria-label="Upozornenia">'+icon('bell')+(unread?'<span class="notify-dot"></span>':'')+'</button><button class="profile" data-action="menu" aria-label="Prepnúť účet, '+esc(u.name)+', '+roles[u.role]+'" data-fig="roles" aria-expanded="'+menu+'"><span class="avatar">'+u.name.split(' ').map(s=>esc(s[0])).slice(0,2).join('')+'</span><span class="profile-copy"><strong>'+esc(u.name)+'</strong><small>'+roles[u.role]+'</small></span>'+icon('chevron-down')+'</button></div></header>'+
 (menu?'<div class="popover"><p>Prepnúť účet v prototype</p>'+['student','employee'].map(id=>accountOption(person(id))).join('')+'<p class="account-group">Správca</p>'+managers.map(m=>accountOption(m,pendingFor(m.id).length)).join('')+'<div class="divider"></div>'+accountOption(person('admin'))+button('Úvodná obrazovka','welcome',{i:'layout-dashboard',css:'nav-row entry-return'})+'</div>':'');
}
function head(title,subtitle='',action=''){return '<div class="page-head"><div><h1>'+esc(title)+'</h1>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</div>'+action+'</div>';}
function stat(label,value,detail,ic,color,id){
 return '<button class="stat" data-action="page" data-id="'+id+'" data-fig="'+id+'"><span class="stat-copy"><small>'+label+'</small><strong>'+value+'</strong><small class="stat-detail">'+detail+'</small></span>'+tile(ic,color)+'</button>';
}
function panelHead(title,sub='',action=''){return '<div class="panel-head"><div><h2>'+esc(title)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'+action+'</div>';}
function labelResource(r){return '<div class="row-title">'+tile(kindIcon(r),r?.kind==='equipment'?'blue':'gold')+'<span><strong>'+esc(r?.name || 'Vyradený zdroj')+'</strong><small>'+esc(r?.code)+' · '+esc(r?.building)+'</small></span></div>';}
function table(rows,manager=false){
 if(!rows.length)return empty('V tomto zobrazení nie sú žiadne rezervácie.');
 return '<div class="table-wrap"><table><thead><tr><th>Zdroj</th>'+(manager?'<th>Žiadateľ</th>':'')+'<th>Termín</th><th>Stav</th><th><span class="sr-only">Detail</span></th></tr></thead><tbody>'+
 rows.map(r=>'<tr><td>'+labelResource(resource(r.res))+'</td>'+(manager?'<td>'+esc(person(r.user)?.name)+'</td>':'')+'<td><strong>'+esc(fmt(r.date))+'</strong><span class="secondary">'+times(r)+'</span></td><td>'+pill(r.status)+'</td><td>'+button('','booking',{i:'chevron-right',id:r.id,title:'Detail rezervácie '+r.id,css:'icon-btn mini-action',link:manager?(r.id==='URS-1043'&&r.status==='pending'?'review':''):(r.id==='URS-1042'?'bookingConfirmed':r.id==='URS-1043'?'myBooking':r.id==='URS-1044'?'bookingEquipment':'')})+'</td></tr>').join('')+
 '</tbody></table></div>';
}
function monthPanel(){
 const first=month+'-01', start=sameWeek(first), last=new Date(date(first).getFullYear(),date(first).getMonth()+1,0).getDate();
 const total=Math.ceil((last+(date(first).getDay()+6)%7)/7)*7;
 const planned=own().filter(r=>active(r.status));
 const days=Array.from({length:total},(_,idx)=>addDays(start,idx));
 const agenda=planned.filter(r=>r.date===selected).sort(bookSort);
 return '<section class="panel calendar-panel">'+panelHead('Kalendár','',go('Otvoriť','calendar','arrow-up-right','link'))+
 '<div class="month-box"><div class="month-top"><strong>'+esc(cap(monthName(date(first))))+'</strong><div class="date-actions">'+ib('chevron-left','Predchádzajúci mesiac','month','-1')+ib('chevron-right','Nasledujúci mesiac','month','1')+'</div></div><div class="month-grid">'+['Po','Ut','St','Št','Pi','So','Ne'].map(d=>'<span>'+d+'</span>').join('')+
 days.map(d=>'<button class="day '+(d===selected?' selected':'')+(d===today?' current':'')+(d.slice(0,7)!==month?' off':'')+'" aria-label="'+esc(fmt(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'" data-action="day" data-id="'+d+'">'+date(d).getDate()+(planned.some(r=>r.date===d)?'<i class="event-dot"></i>':'')+'</button>').join('')+
 '</div></div><div class="agenda"><small>'+esc(cap(fmt(selected,{weekday:'long',day:'numeric',month:'long'})))+'</small>'+
 (agenda.length?agenda.map(r=>'<div class="agenda-item"><i class="agenda-bar"></i><div><strong>'+esc(resource(r.res)?.name)+'</strong><small>'+times(r)+'</small></div></div>').join(''):'<p class="agenda-item">Na tento deň nemáte rezerváciu.</p>')+'</div></section>';
}
function assetChip(r){return '<button class="next-chip" data-action="detail" data-id="'+r.id+'" data-fig="'+detailFig(r)+'">'+'<img class="quick-img" src="'+photo(r)+'" alt=""><span><strong>'+esc(r.name)+'</strong><small>'+esc(r.code)+' · '+esc(r.building)+'</small></span>'+icon('chevron-right')+'</button>';}
function home(){
 const next=own().filter(r=>isUpcoming(r) && active(r.status)).sort(bookSort);
 const resources=data.resources.filter(r=>r.status!=='retired');
 const ready=resources.filter(r=>r.kind==='room'&&r.status==='available').length, kit=resources.filter(r=>r.kind==='equipment').length;
 const greeting='Vitajte, '+user().name.split(' ')[0];
 return `<section class="dash-hero"><div><span class="eyebrow"><i></i> ${esc(cap(fmt(today,{weekday:'long',day:'numeric',month:'long'})))}</span><h1>${esc(greeting)}.</h1><p>Vaše rezervácie a dostupné zdroje na jednom mieste.</p>${go('Nová rezervácia','catalog','plus','btn primary')}</div><div class="dash-image" aria-hidden="true"></div></section>`+
 '<div class="cards">'+stat('Moje rezervácie',next.length,'Nadchádzajúce','calendar-days','gold','bookings')+(userRole()==='manager'?stat('Žiadosti na posúdenie',pending().length,'Zverené zdroje','clipboard-check','gold','requests'):userRole()==='admin'?stat('Používatelia fakulty',data.people.length,'Ukážkové účty','users','gold','users'):stat('Čakajú na schválenie',next.filter(r=>r.status==='pending').length,'Moje žiadosti','clock-3','gold','bookings'))+stat('Miestnosti v prevádzke',ready,'Učebne, študovne a laboratóriá','door-open','green','catalog')+stat('Vybavenie v evidencii',kit,'Zdieľaná technika','projector','blue','equipment')+'</div>'+
 '<div class="dashboard-grid"><div class="left-column"><section class="panel">'+panelHead('Nadchádzajúce rezervácie','Vaše najbližšie termíny',go('Zobraziť všetky','bookings','arrow-right','link'))+table(next.slice(0,3))+'</section><section class="panel">'+panelHead('Rýchly prístup','',go('Zobraziť zdroje','catalog','arrow-right','link'))+'<div class="next-wrap"><div class="next-strip">'+
 (faculty==='fri'?['a3','e1']:['f-study','f-scope']).map(resource).filter(r=>r && r.status!=='retired').map(assetChip).join('')+'</div></div></section></div>'+monthPanel()+'</div>';
}
function field(name,title,type,value='',extras=''){return '<label class="field"><span>'+esc(title)+'</span><input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extras+'></label>';}
function select(name,title,entries,value=''){return '<label class="field"><span>'+esc(title)+'</span><select name="'+name+'">'+entries.map(([v,t])=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>';}
function area(name,title,value='',extras=''){return '<label class="field full"><span>'+esc(title)+'</span><textarea name="'+name+'" '+extras+'>'+esc(value)+'</textarea></label>';}
function tabs(entries,current,action){
 return '<div class="tabs">'+entries.map(([v,n])=>button(n,action,{id:v,css:'btn'+(v===current?' active':''),link:action==='catalogTab'?(v==='equipment'?'equipment':'catalog'):''})).join('')+'</div>';
}
let filtersExpanded=false;
function catalog(){
 const all=data.resources.filter(r=>r.status!=='retired');
 const types=[...new Set(all.filter(r=>tab==='all'||r.kind===tab).map(r=>r.type))];
 return head('Miestnosti a vybavenie','Nájdite priestor alebo techniku podľa zvoleného termínu.')+
 tabs([['all','Všetko'],['room','Miestnosti'],['equipment','Vybavenie']],tab,'catalogTab')+
 '<form class="panel filters" data-form="filters"><label class="field grow"><span>Vyhľadávanie</span><span class="searchbox">'+icon('search')+'<input name="q" value="'+esc(filters.q)+'" placeholder="Názov, kód alebo umiestnenie"></span></label>'+
 field('date','Dátum','date',filters.date,'min="'+today+'"')+
 '<button class="btn filter-toggle" type="button" data-action="moreFilters" aria-controls="extra-filters" aria-expanded="'+filtersExpanded+'">'+icon('list-filter')+'Ďalšie filtre</button>'+
 '<label class="checks"><input name="free" type="checkbox" '+(filters.free?'checked':'')+'> Len dostupné</label><button class="btn primary" type="submit">'+icon('list-filter')+'Filtrovať</button>'+
 '<div class="extra-filters" id="extra-filters" '+(filtersExpanded?'':'hidden')+'>'+
 select('type','Typ zdroja',[['','Všetky typy'],...types.map(t=>[t,t])],filters.type)+field('start','Od','time',filters.start)+field('end','Do','time',filters.end)+
 field('capacity','Min. kapacita','number',filters.capacity,'min="1" max="1000"')+field('tag','Vybavenie','search',filters.tag)+'</div></form><div id="catalog-results">'+catalogResults()+'</div>';
}
function catalogResults(showTimeError=false){
 const all=data.resources.filter(r=>r.status!=='retired');
 const search=filters.q.trim().toLocaleLowerCase('sk');
 const hasInterval=Boolean(filters.start&&filters.end);
 const badTime=hasInterval&&filters.start>=filters.end;
 const checkAvail=Boolean(filters.free||filters.date||hasInterval);
 const checkDate=filters.date||(hasInterval?today:'');
 const rows=badTime?[]:all.filter(r=>(tab==='all'||r.kind===tab)&&(!search||[r.name,r.code,r.building,r.type,r.tags.join(' ')].join(' ').toLocaleLowerCase('sk').includes(search))&&
 (!filters.type||r.type===filters.type)&&(!filters.capacity||r.capacity>=Number(filters.capacity))&&(!filters.tag||r.tags.join(' ').toLocaleLowerCase('sk').includes(filters.tag.trim().toLocaleLowerCase('sk')))&&
 (!checkAvail||available(r,checkDate,filters.start,filters.end)&&canBook(r)));
 return (badTime&&(showTimeError||hasInterval)?'<div class="notice error">Čas konca musí byť po čase začiatku.</div>':'')+'<div class="filter-summary"><small>Počet výsledkov: '+rows.length+'</small>'+button('Vymazať filtre','resetFilters',{css:'link'})+'</div>'+
 (rows.length?'<div class="resource-grid">'+rows.map(r=>{
 const status=!canBook(r)?'restricted':available(r,checkDate,filters.start,filters.end)?'available':r.status==='broken'?'broken':'busy';
 return `<article class="panel resource catalog-card">${cover(r)}<div class="resource-body"><div class="resource-meta">${icon('pin')} ${esc(r.building)}<span>·</span>${esc(r.type)}</div><h3>${esc(r.name)}</h3>
   <div class="spec-row">${r.capacity?icon('users')+' '+capacityLabel(r.capacity)+' · ':icon('projector')+' '}${esc(r.tags.join(', '))}</div>
   <div class="policy-line">${icon(r.approval?'clipboard-check':'calendar-check-2')}${r.approval?'Vyžaduje schválenie':'Automatické potvrdenie'}</div>
   <div class="resource-foot">${pill(status)}${button('Detail zdroja','detail',{id:r.id,link:detailFig(r)})}</div></div></article>`;
 }).join('')+'</div>':'<section class="panel">'+empty('Nenašli sa žiadne zdroje. Upravte alebo vymažte filtre.')+'</section>');
}
function summary(items){return '<div class="detail-list">'+items.map(([l,v])=>'<div><small>'+esc(l)+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div>';}
function detail(){
 const r=resource(resId);if(!r) return head('Zdroj sa nenašiel','',go('Späť na zdroje','catalog'));
 const access=canBook(r), ok=r.status==='available'&&access;
 const related=[...data.bookings.filter(x=>x.res===r.id&&active(x.status)),...data.blocks.filter(x=>x.res===r.id)].filter(x=>x.date>=today).sort(bookSort).slice(0,5);
 return '<div style="margin-bottom:9px">'+go('Miestnosti a vybavenie','catalog','arrow-left','link left')+'</div>'+
 head(r.name,r.code+' · '+r.building,button('Vytvoriť rezerváciu','new',{i:'plus',id:r.id,disabled:!ok,css:'btn primary',link:r.id==='a1'?'reserve':r.id==='b2'?'pendingForm':r.id==='a3'?'studyForm':r.id==='e1'?'equipmentForm':''}))+
 '<div class="split"><section class="panel resource">'+cover(r,true)+'<div class="detail-card"><h2>Informácie o zdroji</h2>'+
 summary([['Typ',r.type],['Umiestnenie',r.building],['Kapacita',r.capacity?capacityLabel(r.capacity):'Samostatné zariadenie'],['Vybavenie',r.tags.join(', ') || 'Bez evidovaného vybavenia'],['Podmienky',r.restricted?'Len zamestnanci a oprávnené roly':'Pre študentov aj zamestnancov'],['Správca',person(r.manager)?.name || 'Nepridelený']])+
 '<div class="notice'+(!ok?' error':'')+'">'+esc(!access?'Na rezervovanie tohto zdroja nemáte oprávnenie.':!ok?'Zdroj je momentálne mimo prevádzky.':r.approval?'Rezerváciu musí schváliť správca.':'Voľný termín sa potvrdí automaticky.')+'</div></div></section>'+
 '<section class="panel">'+panelHead('Najbližšie obsadené termíny')+(related.length?related.map(x=>'<div class="settings-item"><span><strong>'+esc(cap(fmt(x.date,{weekday:'short',day:'numeric',month:'short'})))+'</strong><small>'+times(x)+'</small></span>'+pill('busy')+'</div>').join(''):empty('Žiadne obsadené termíny.'))+'</section></div>';
}
function calendar(){
 const rows=[...data.bookings.filter(r=>active(r.status)),...data.blocks];
 const days=Array.from({length:7},(_,i)=>addDays(week,i));
 const controls=ib('chevron-left','Predchádzajúci týždeň','week','-7')+button('Dnes','week',{id:'today'})+ib('chevron-right','Nasledujúci týždeň','week','7');
 return head('Kalendár','Obsadenosť miestností a techniky na '+faculties[faculty].short+'.',go('Nová rezervácia','catalog','plus','btn primary'))+
 `<section class="panel schedule"><div class="schedule-head"><div><small>Týždenný prehľad</small><h2>${fmt(week)} – ${fmt(days[6],{day:'numeric',month:'long',year:'numeric'})}</h2></div><div class="date-actions">${controls}</div></div>
 <div class="week-grid">${days.map(d=>{
  const events=rows.filter(r=>r.date===d).sort(bookSort);
  return `<section class="schedule-day ${d===today?'is-today':''}"><header><span>${cap(fmt(d,{weekday:'short'}))}</span><strong>${date(d).getDate()}</strong></header>
   <div class="events">${events.length?events.map(r=>{
    const mine=r.user===role, a=resource(r.res);
    const label=mine?statuses[r.status]:r.user?'Obsadené':'Blokovaný termín';
    return `<button class="event ${mine?r.status:'occupied'}" data-action="${mine?'booking':'detail'}" data-id="${esc(mine?r.id:r.res)}"><strong>${times(r)}</strong><span>${esc(a.code)}</span><b>${esc(a.name)}</b><small>${label}</small></button>`;
   }).join(''):'<small class="day-empty">Bez termínov</small>'}</div></section>`;
 }).join('')}</div><footer class="schedule-footer">${icon('clock-3')} Miestny čas v Žiline</footer></section>`;
}
function bookings(){
 const rows=own().filter(r=>bookingFilter==='all'||isUpcoming(r)&&active(r.status)).sort(bookSort);
 return head('Moje rezervácie','Termíny, úpravy a aktuálne stavy vašich rezervácií.',go('Nová rezervácia','catalog','plus','btn primary'))+
 tabs([['upcoming','Nadchádzajúce'],['all','Všetky rezervácie']],bookingFilter,'bookingTab')+'<section class="panel">'+table(rows)+'</section>';
}
function initials(p){
 return esc(p.name.split(' ').map(part=>part[0]).slice(0,2).join(''));
}
function requests(){
 const rows=data.bookings.filter(assigned).sort(bookSort);
 const queue=rows.filter(r=>r.status==='pending');
 const history=rows.filter(r=>r.status!=='pending');
 return head('Žiadosti o rezerváciu','Termíny zverených miestností a vybavenia · '+faculties[faculty].short)+
 `<section class="panel queue"><div class="queue-head"><div>${icon('clipboard-check')}<h2>Na posúdenie</h2></div><span class="queue-count">${queue.length}</span></div>
 ${queue.length?queue.map(r=>{
  const p=person(r.user), a=resource(r.res);
  return `<article class="request-row"><div>${labelResource(a)}</div><div class="applicant"><span class="avatar">${initials(p)}</span><span>${esc(p.name)}<small>${roles[p.role]}</small></span></div><div class="request-time"><strong>${fmt(r.date)}</strong><small>${times(r)}</small></div>${button(r.date<today?'Detail':'Posúdiť','booking',{id:r.id,link:'review'})}</article>`;
 }).join(''):empty('Všetky žiadosti sú vybavené. Nové žiadosti sa zobrazia tu.')}</section>
 <section class="panel section-gap">${panelHead('Ostatné rezervácie','Prehľad termínov na zverených zdrojoch')}${table(history,true)}</section>`;
}
function availability(){
 const rows=data.resources.filter(r=>r.manager===role&&r.status!=='retired');
 const blocks=data.blocks.filter(assigned).sort(bookSort);
 return head('Správa dostupnosti','Údržba, servis a vyhradené termíny · '+faculties[faculty].short,button('Zablokovať termín','block',{i:'plus',css:'btn primary',disabled:!rows.length,link:'block'}))+
 `<div class="ops-split"><section class="panel"><div class="queue-head"><div>${icon('calendar-x')}<h2>Blokované termíny</h2></div><span class="queue-count">${blocks.length}</span></div>
 ${blocks.length?blocks.map(r=>`<article class="block-row"><span class="date-tile"><strong>${date(r.date).getDate()}</strong>${fmt(r.date,{month:'short'})}</span><div><h3>${esc(resource(r.res).name)}</h3><strong>${times(r)}</strong><p>${esc(r.purpose)}</p></div>${button('Uvoľniť','unblock',{id:r.id})}</article>`).join(''):empty('Žiadne blokované termíny. Pri plánovanej údržbe použite tlačidlo Zablokovať termín.')}</section>
 <section class="panel">${panelHead('Zverené zdroje',faculties[faculty].name)}${rows.map(r=>`<div class="settings-item">${labelResource(r)}${pill(r.status)}</div>`).join('')}</section></div>`;
}
function adminResources(){
 const q=inventoryQuery.trim().toLocaleLowerCase('sk');
 const rows=data.resources.filter(r=>(tab==='all'||r.kind===tab)&&[r.name,r.code,r.building,r.type,person(r.manager)?.name,statuses[r.status]].join(' ').toLocaleLowerCase('sk').includes(q));
 return head('Správa zdrojov','Inventár · '+faculties[faculty].name,button(tab==='equipment'?'Pridať vybavenie':'Pridať miestnosť','asset',{id:tab==='equipment'?'equipment':'room',i:'plus',css:'btn primary'}))+
 tabs([['all','Všetky zdroje'],['room','Miestnosti'],['equipment','Vybavenie']],tab,'adminTab')+
 `<section class="panel inventory"><form class="inventory-tools" data-form="inventory"><label class="searchbox">${icon('search')}<input type="search" name="query" aria-label="Hľadať v inventári" placeholder="Názov, kód alebo správca" value="${esc(inventoryQuery)}"></label><button class="btn">Vyhľadať</button>${q?button('Zrušiť filter','clearInventory',{css:'link'}):''}<small>Počet zdrojov: ${rows.length}</small></form>
 ${rows.length?`<div class="table-wrap"><table><thead><tr><th>Zdroj</th><th>Správca</th><th>Stav</th><th>Akcia</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${labelResource(r)}</td><td>${esc(person(r.manager)?.name||'Nepridelený')}</td><td>${pill(r.status)}</td><td>${button('Upraviť','asset',{id:r.id,i:'pencil'})}</td></tr>`).join('')}</tbody></table></div>`:empty('Vyhľadávaniu nezodpovedá žiadny zdroj.')}</section>`;
}
function users(){
 return head('Používatelia a roly','Ukážkové účty · '+faculties[faculty].name)+
 `<section class="panel directory">${panelHead('Používatelia fakulty','Rolu predvoleného ukážkového účtu nie je možné zmeniť.')}${data.people.map(p=>`<div class="directory-row"><span class="avatar">${initials(p)}</span><div><strong>${esc(p.name)}</strong><small>${roles[p.role]} · ${faculties[faculty].short}${protectedAccount(p.id)?' · Predvolený ukážkový účet':''}</small></div>${button('Upraviť rolu','user',{id:p.id,disabled:protectedAccount(p.id)||p.id===role,title:protectedAccount(p.id)?'Rolu predvoleného ukážkového účtu nie je možné zmeniť.':p.id===role?'Vlastnú rolu nemôžete zmeniť.':'Upraviť rolu používateľa '+p.name})}</div>`).join('')}</section>`;
}
function settings(){
 const admin=userRole()==='admin';
 const item=(title,desc,control)=>`<section class="pref-row"><div><h2>${title}</h2><p>${desc}</p></div><div class="pref-control">${control}</div></section>`;
 return head('Nastavenia',faculties[faculty].name)+
 `<div class="panel preferences">
 ${item('Vzhľad','Farebný režim rozhrania v tomto prehliadači.',button(theme==='dark'?'Zapnúť svetlý režim':'Zapnúť tmavý režim','theme',{i:theme==='dark'?'sun':'moon'}))}
 <form data-form="rules">${item('Pravidlá rezervácií','Ako ďaleko vopred možno rezervovať zdroje fakulty.',admin?field('days','Počet dní vopred','number',data.rules.days,'min="1" max="365" required'):`<strong>${daysLabel(data.rules.days)}</strong>`)}
 ${item('Upozornenia','Správy o žiadostiach a zmenách rezervácií.',admin?`<label class="checks"><input name="notice" type="checkbox" ${data.rules.notice?'checked':''}>Povoliť upozornenia</label>`:'<strong>'+(data.rules.notice?'Zapnuté':'Vypnuté')+'</strong>')}
 ${admin?'<div class="pref-save"><button class="btn primary">Uložiť nastavenia</button></div>':''}</form>
 ${item('Demo režim','Obnovením vrátite údaje oboch fakúlt do pôvodného stavu.',button('Obnoviť demo','reset',{i:'history'}))}</div>`;
}
function notifications(){
 const rows=mineNotes();
 return head('Upozornenia','Zmeny stavov rezervácií a nové požiadavky.',button('Označiť ako prečítané','read',{disabled:!rows.some(r=>!r.read)}))+
 '<section class="panel notice-list">'+(rows.length?rows.map(r=>'<article>'+tile('bell',r.read?'':'gold')+'<div><h3>'+esc(r.title)+'</h3><p>'+esc(r.body.replaceAll(' • ',' · ')+(r.ref&&booking(r.ref)?.status==='rejected'&&!r.body.includes(r.ref)?' · '+r.ref:''))+'</p><small>'+esc(fmt(r.at))+'</small>'+(r.ref?button('Detail rezervácie','booking',{id:r.ref,css:'link left',link:userRole()==='manager'?'review':'myBooking'}):'')+'</div></article>').join(''):empty('Zatiaľ nemáte žiadne upozornenia.'))+'</section>';
}
const timeFields = (d,s,e) => field('date','Dátum','date',d,'required min="'+today+'"')+field('start','Začiatok','time',s,'required')+field('end','Koniec','time',e,'required');
const errorBox = '<div id="form-error" class="notice error" role="alert" hidden></div>';
const closeBtn = (label='Späť',link='') => button(label,'close',{link});
const actions = (...buttons) => '<div class="form-actions">'+buttons.join('')+'</div>';
const submit = (label,link='',css='btn primary') => '<button class="'+css+'" type="submit"'+(link?' data-fig="'+link+'"':'')+'>'+label+'</button>';
function modalWrap(title,desc,body,back=''){
 return '<div class="overlay"><section class="modal" aria-modal="true" role="dialog" aria-labelledby="modal-heading" tabindex="-1"><div class="modal-head"><div><h2 id="modal-heading">'+esc(title)+'</h2>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</div>'+ib('x','Zavrieť okno','close','',back)+'</div><div class="modal-body">'+body+'</div></section></div>';
}
function dialog(){
 if(!modal)return '';
 const {type,id}=modal, r=booking(id), a=resource(r?.res || id);
 const past=r&&r.date<today;
 if(type==='reset')return modalWrap('Obnoviť demo?','Obnovia sa pôvodné fiktívne údaje pre dnešný deň.','<p>Rezervácie a zmeny vytvorené v tomto prehliadači sa odstránia.</p>'+actions(closeBtn('Ponechať údaje'),button('Obnoviť demo','confirmReset',{css:'btn danger'})));
 if(type==='reserve'||type==='edit'){
  if(!a)return '';
  const d=r?.date || filters.date || (filters.start&&filters.end?today:addDays(today,1));
  const title=r?'Upraviť rezerváciu':a.approval?'Požiadať o rezerváciu':'Vytvoriť rezerváciu';
  const back=r?'myBooking':detailFig(a);
  return modalWrap(title,'','<form data-form="reserve"><div class="booking-preview"><img src="'+photo(a)+'" alt=""><div><small>'+esc(a.type)+'</small><strong>'+esc(a.name)+'</strong><span>'+esc(a.code)+' · '+esc(a.building)+'</span></div></div><div class="form-grid">'+timeFields(d,r?.start||filters.start||'09:00',r?.end||filters.end||'10:00')+area('purpose','Účel rezervácie',r?.purpose || '','placeholder="Napríklad príprava projektovej prezentácie" maxlength="160"')+'</div>'+
   '<div class="notice">'+(a.approval?'Po odoslaní termín obsadíte. O žiadosti rozhodne správca.':'Voľný termín sa po odoslaní potvrdí automaticky.')+'</div>'+errorBox+
   actions(closeBtn('Zrušiť',back),submit(r?'Uložiť zmeny':a.approval?'Odoslať žiadosť':'Potvrdiť rezerváciu',r?'myBooking':a.id==='b2'?'pendingSuccess':a.id==='a3'?'studySuccess':a.id==='e1'?'equipmentSuccess':'success'))+'</form>',back);
 }
 if(type==='success'){
  if(!r)return '';
  return modalWrap(r.status==='pending'?'Žiadosť bola odoslaná':'Rezervácia potvrdená',r.id,'<span class="result-icon '+(r.status==='pending'?'pending':'done')+'">'+icon(r.status==='pending'?'clock-3':'calendar-check-2')+'</span><div class="notice '+(r.status==='pending'?'':'success')+'">'+
   (r.status==='pending'?'Termín je pre vás vyhradený. O žiadosti rozhodne správca.':'Termín bol potvrdený.')+'</div>'+
   summary([['Zdroj',a?.name],['Termín',fmt(r.date)+' · '+times(r)],['Stav',statuses[r.status]]])+actions(go('Moje rezervácie','bookings','','btn primary')),'bookings');
 }
 if(type==='booking'){
  if(!r || !(r.user===role||userRole()==='manager'&&assigned(r)))return '';
  const review=r.status==='pending'&&userRole()==='manager'&&assigned(r)&&!past;
  const edit=canChange(r), back=userRole()==='manager'&&assigned(r)?'requests':'bookings';
  return modalWrap(review?'Posúdiť žiadosť':'Detail rezervácie',r.id+' · '+a?.name,pill(r.status)+summary([['Zdroj',a?.name],['Žiadateľ',person(r.user)?.name],['Dátum',fmt(r.date,{day:'numeric',month:'long',year:'numeric'})],['Čas',times(r)],['Účel',r.purpose||'Neuvedený']])+
   (r.reason?'<div class="notice error"><strong>Dôvod zamietnutia</strong><br>'+esc(r.reason)+'</div>':'')+
   actions(review?button('Zamietnuť','reject',{id:r.id,css:'btn danger',link:'reject'}):edit?button('Zrušiť rezerváciu','cancel',{id:r.id,css:'btn danger',link:r.id==='URS-1043'?'cancel':''}):closeBtn('Zavrieť',back),
   review?button('Schváliť rezerváciu','approve',{id:r.id,i:'check',css:'btn primary',link:'approved'}):edit?button('Upraviť termín','edit',{id:r.id,i:'pencil',css:'btn primary',link:r.id==='URS-1043'?'editBooking':''}):''),back);
 }
 if(type==='reject'){
  return modalWrap('Zamietnuť rezerváciu',r.id+' · '+a?.name,pill(r.status)+summary([['Žiadateľ',person(r.user)?.name],['Termín',fmt(r.date)+' · '+times(r)],['Účel',r.purpose||'Neuvedený']])+'<form data-form="reject">'+area('reason','Dôvod zamietnutia','','required maxlength="250" placeholder="Uveďte dôvod pre žiadateľa"')+
   '<div class="notice">Po zamietnutí sa termín uvoľní a žiadateľ dostane dôvod.</div>'+errorBox+
   actions(button('Späť','booking',{id:r.id,link:'review'}),submit('Zamietnuť rezerváciu','rejected','btn danger'))+'</form>','review');
 }
 if(type==='cancel'){
  return modalWrap('Zrušiť rezerváciu',r.id+' · '+a?.name,'<p>Termín '+esc(fmt(r.date))+' o '+r.start+' sa uvoľní pre ostatných používateľov.</p>'+
   actions(button('Ponechať rezerváciu','booking',{id:r.id,link:'myBooking'}),button('Zrušiť rezerváciu','cancelYes',{id:r.id,css:'btn danger',link:'bookings'})),'myBooking');
 }
 if(type==='block'){
  const assets=data.resources.filter(x=>x.manager===role&&x.status!=='retired');
  return modalWrap('Zablokovať termín','Termín sa prestane zobrazovať ako voľný.','<form data-form="block"><div class="form-grid">'+select('res','Zdroj',assets.map(x=>[x.id,x.code+' · '+x.name]))+timeFields(addDays(today,1),'09:00','10:00')+area('purpose','Dôvod blokovania','','required maxlength="160"')+'</div>'+errorBox+actions(closeBtn('Zrušiť','availability'),submit('Zablokovať termín','availability'))+'</form>','availability');
 }
 if(type==='asset'){
  const editing=resource(id), kind=editing?.kind||id, room=kind==='room';
  const managers=data.people.filter(p=>p.role==='manager');
  const label=room?'miestnosť':'vybavenie';
  return modalWrap((editing?'Upraviť ':'Pridať ')+label,faculties[faculty].short+' · '+(editing?.code||'Nový zdroj'),'<form data-form="asset"><h3 class="form-section">Údaje o zdroji</h3><div class="form-grid">'+
   field('name','Názov','text',editing?.name,'required maxlength="64"')+field('code','Kód / označenie','text',editing?.code,'required maxlength="18"')+
   field('building','Budova / umiestnenie','text',editing?.building,'required maxlength="45"')+field('type','Typ zdroja','text',editing?.type,'required maxlength="45"')+
   (room?field('capacity','Kapacita osôb','number',editing?.capacity,'required min="1" max="1000"'):'')+field('tags','Vybavenie / vlastnosti (oddelené čiarkou)','text',editing?.tags.join(', '),'maxlength="160"')+
   '</div><h3 class="form-section">Správa a dostupnosť</h3><div class="form-grid">'+select('manager','Správca',[['','Vyberte správcu'],...managers.map(p=>[p.id,p.name])],editing?.manager)+select('status','Prevádzkový stav',[['available','Dostupné'],['broken','Mimo prevádzky'],...(editing?[['retired','Vyradené']]:[])],editing?.status||'available')+
   '<label class="checks"><input name="approval" type="checkbox" '+(editing?.approval?'checked':'')+'> Vyžaduje schválenie</label><label class="checks"><input name="restricted" type="checkbox" '+(editing?.restricted?'checked':'')+'> Obmedziť pre študentov</label></div>'+errorBox+
   actions(closeBtn('Zrušiť','adminResources'),submit('Uložiť '+label,'adminResources'))+'</form>','adminResources');
 }
 if(type==='user'){
  const p=person(id);
  return modalWrap('Upraviť rolu',p.name+' · '+faculties[faculty].short,'<form data-form="user">'+select('role','Používateľská rola',Object.entries(roles),p.role)+errorBox+
   actions(closeBtn('Zrušiť','users'),submit('Uložiť rolu','users'))+'</form>','users');
 }
 return '';
}
const pages={home,catalog,detail,calendar,bookings,requests,availability,adminResources,users,settings,notifications};
function saveSession(){
 try{
  if(faculty)sessionStorage.setItem(sessionKey,JSON.stringify({faculty,role,page,resId,tab,bookingFilter}));
  else sessionStorage.removeItem(sessionKey);
 }catch{}
}
function render(){
 document.documentElement.dataset.theme=theme;
 const landing=userRole()==='manager'?'requests':userRole()==='admin'?'adminResources':'home';
 if(!faculty)page='welcome';
 if(page==='welcome'){saveSession();$('#app').innerHTML=welcome()+dialog();return;}
 if(!Object.hasOwn(pages,page))page=landing;
 if(['requests','availability'].includes(page)&&userRole()!=='manager')page=landing;
 if(['adminResources','users'].includes(page)&&userRole()!=='admin')page=landing;
 if(page==='detail'&&(!resource(resId)||resource(resId).status==='retired'))page='catalog';
 saveSession();
 $('#app').innerHTML='<div class="layout">'+nav()+'<main class="main">'+header()+'<div class="content">'+pages[page]()+'</div></main></div>'+dialog();
}
let modalTrigger='';
function showModal(type,id=''){
 if(!modal){
  const origin=document.activeElement?.closest('[data-action]');
  modalTrigger=origin?'[data-action="'+CSS.escape(origin.dataset.action)+'"]'+(origin.dataset.id?'[data-id="'+CSS.escape(origin.dataset.id)+'"]':''):'';
 }
 modal={type,id};
 render();
 $('.modal')?.focus();
}
function dismissModal(){
 const closing=modal;
 const overlay=$('.overlay');
 function close(){
  if(modal!==closing)return;
  modal=null;
  render();
  if(modalTrigger) [...document.querySelectorAll(modalTrigger)].find(el=>el.getClientRects().length)?.focus();
  modalTrigger='';
 }
 if(!overlay?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches){close();return;}
 if(overlay.inert)return;
 overlay.inert=true;
 overlay.animate([{opacity:1},{opacity:0}],{duration:100,easing:'ease-out'}).finished.then(close,close);
}
function finish(text,destination=''){modal=null;if(destination)page=destination;persist();render();toast(text);}
function error(text){const e=$('#form-error');e.textContent=text;e.hidden=false;e.scrollIntoView({block:'nearest'});}
function resetFilters(){filters={q:'',type:'',date:'',start:'',end:'',capacity:'',tag:'',free:false};}
function intervalProblem(d,start,end,horizon=0){
 if(!d||!start||!end||start>=end)return 'Zadajte platný termín. Koniec musí byť po začiatku.';
 if(d<today||d===today&&start<=campusTime())return 'Začiatok musí byť v budúcnosti.';
 if(horizon&&d>addDays(today,horizon))return 'Rezervácie je možné vytvoriť najviac '+daysLabel(horizon)+' vopred.';
 return '';
}
document.addEventListener('click',event=>{
 let el=event.target.closest('button[data-action]');
 if(!el){
  const rowBtn=!event.target.closest('a,input,select,textarea,label')&&event.target.closest('tr')?.querySelector('button[data-action="booking"]');
  if(rowBtn)el=rowBtn;
 }
 if(!el){if(event.target.classList.contains('overlay')){dismissModal();}else if(menu&&!event.target.closest('.popover')){menu=false;render();}return;}
 const {action,id}=el.dataset;
 if(action==='faculty'&&Object.hasOwn(faculties,id)){chooseFaculty(id);document.querySelector('.role-card')?.focus({preventScroll:true});return;}
 if(action==='clearInventory'){inventoryQuery='';render();return;}
 if(action==='clearFaculty'){clearFaculty();return;}
 if(action==='reset'){showModal('reset');return;}
 if(action==='confirmReset'&&modal?.type==='reset'){
  for(const id of Object.keys(faculties)){
   delete sessions[id];
   try{localStorage.removeItem(faculties[id].store);}catch{}
  }
  data=facultyData('fri');resetFilters();role='student';tab='all';bookingFilter='upcoming';inventoryQuery='';
  selected=today;month=today.slice(0,7);week=sameWeek(today);clearFaculty();toast('Demo bolo obnovené.');return;
 }
 if(action==='welcome'){navigate('welcome');return;}
 if(action==='page'){
  if(id==='equipment'){tab='equipment';filtersExpanded=false;resetFilters();navigate('catalog');return;}
  if(id==='catalog'||id==='adminResources'){tab='all';filtersExpanded=false;resetFilters();}
  navigate(id);return;
 }
 if(action==='detail'){resId=id;navigate('detail');return;}
 if(action==='menu'){menu=!menu;render();return;}
 if(action==='sidebar'){sidebar=!sidebar;render();return;}
 if(action==='role'){if(faculty&&person(id)){role=id;tab='all';resetFilters();navigate(userRole()==='manager'?'requests':userRole()==='admin'?'adminResources':'home');}return;}
 if(action==='theme'){theme=theme==='dark'?'light':'dark';try{localStorage.setItem('urs-fri-theme',theme);}catch{}render();return;}
 if(action==='day'){selected=id;month=id.slice(0,7);render();return;}
 if(action==='month'){const d=date(month+'-01');d.setMonth(d.getMonth()+Number(id));month=key(d).slice(0,7);render();return;}
 if(action==='week'){week=id==='today'?sameWeek(today):addDays(week,Number(id));render();return;}
 if(action==='catalogTab'||action==='adminTab'){tab=id;resetFilters();render();return;}
 if(action==='bookingTab'){bookingFilter=id;render();return;}
 if(action==='moreFilters'){
  filtersExpanded=!filtersExpanded;el.setAttribute('aria-expanded',String(filtersExpanded));$('#extra-filters').hidden=!filtersExpanded;return;
 }
 if(action==='resetFilters'){resetFilters();render();return;}
 if(action==='close'){dismissModal();return;}
 if(action==='read'){mineNotes().forEach(n=>n.read=true);persist();render();return;}
 const r=booking(id), a=resource(id);
 if(action==='new'&&a&&a.status==='available'&&canBook(a)){showModal('reserve',id);return;}
 if(action==='booking'&&r&&(r.user===role||userRole()==='manager'&&assigned(r))){showModal('booking',id);return;}
 if(['edit','cancel','cancelYes'].includes(action)&&r&&canChange(r)){
  if(action==='cancelYes'){
   r.status='cancelled';notify(role,'Rezervácia bola zrušená',resource(r.res).name+' · '+r.id,r.id);
   if(resource(r.res).approval)notify(resource(r.res).manager,'Žiadosť bola zrušená',resource(r.res).name+' · '+r.id,r.id);
   finish('Rezervácia bola zrušená. Termín je opäť voľný.','bookings');
  }else showModal(action,id);
  return;
 }
 if(['approve','reject'].includes(action)&&r&&r.status==='pending'&&userRole()==='manager'&&assigned(r)&&r.date>=today){
  if(action==='reject'){showModal('reject',id);return;}
  r.status='approved';r.decidedBy=role;
  notify(r.user,'Rezervácia bola schválená',resource(r.res).name+' · '+r.id,r.id);
  finish('Rezervácia bola schválená.','requests');return;
 }
 if(action==='block'&&userRole()==='manager'){showModal('block');return;}
 if(action==='unblock'&&userRole()==='manager'){
  const slot=data.blocks.find(x=>x.id===id);
  if(slot&&assigned(slot)){data.blocks=data.blocks.filter(x=>x.id!==id);finish('Termín bol uvoľnený.');}
  return;
 }
 if(action==='user'&&protectedAccount(id))return;
 if((action==='asset'||action==='user')&&userRole()==='admin'){showModal(action,id);return;}
});
function applyFilters(form,explicit=false){
 if(!explicit&&!form.matches(':valid'))return;
 const draft=Object.fromEntries(new FormData(form));
 if(!explicit){
  if(draft.date&&(!/^\d{4}-\d{2}-\d{2}$/.test(draft.date)||draft.date<today))return;
  if(Boolean(draft.start)!==Boolean(draft.end))return;
  if(draft.start&&draft.end&&draft.start>=draft.end)return;
  if(draft.capacity&&(Number(draft.capacity)<1||!Number.isFinite(Number(draft.capacity))))return;
 }
 filters={q:draft.q||'',type:draft.type||'',date:draft.date||'',start:draft.start||'',end:draft.end||'',capacity:draft.capacity||'',tag:draft.tag||'',free:draft.free==='on'};
 const box=$('#catalog-results');
 if(box)box.innerHTML=catalogResults(explicit);
}
document.addEventListener('input',event=>{
 const form=event.target.closest('[data-form="filters"]');
 if(form&&['q','capacity','tag'].includes(event.target.name))applyFilters(form);
});
document.addEventListener('change',event=>{
 const form=event.target.closest('[data-form="filters"]');
 if(form)applyFilters(form);
 if(event.target.matches('select[name="faculty"]')&&Object.hasOwn(faculties,event.target.value))chooseFaculty(event.target.value);
});
document.addEventListener('submit',event=>{
 const form=event.target;
 if(!form.dataset.form)return;
 event.preventDefault();
 const f=Object.fromEntries(new FormData(form)), type=form.dataset.form;
 if(type==='inventory'&&userRole()==='admin'){inventoryQuery=f.query;render();return;}
 if(type==='filters'){applyFilters(form,true);return;}
 if(type==='rules'&&userRole()==='admin'){data.rules={notice:f.notice==='on',days:Number(f.days)};finish('Nastavenia boli uložené.');return;}
 if(!modal)return;
 const r=booking(modal.id);
 if(type==='reserve'){
  const a=resource(r?.res||modal.id);
  if(r&&!canChange(r))return error('Túto rezerváciu už nie je možné zmeniť.');
  if(!a||!canBook(a))return error('Na rezervovanie tohto zdroja nemáte oprávnenie.');
  const issue=intervalProblem(f.date,f.start,f.end,data.rules.days);
  if(issue)return error(issue);
  if(a.status!=='available'||conflict(a.id,f.date,f.start,f.end,r?.id))return error('Tento termín je obsadený alebo nedostupný. Vyberte iný čas.');
  const status=a.approval?'pending':'confirmed', id=r?.id || (faculty==='fri'?'URS-':'FEIT-')+(++data.serial);
  const replacement={id,res:a.id,user:role,date:f.date,start:f.start,end:f.end,status,purpose:f.purpose.trim()};
  if(r){Object.assign(r,replacement);delete r.decidedBy;}else data.bookings.push(replacement);
  if(a.approval)notify(a.manager,r?'Žiadosť zmenila termín':'Nová žiadosť o rezerváciu',a.name+' · '+id,id);
  if(r){notify(role,'Termín rezervácie bol upravený',a.name+' · '+id,id);finish('Rezervácia bola upravená.','bookings');}
  else {persist();showModal('success',id);}
  return;
 }
 if(type==='reject'&&userRole()==='manager'&&r?.status==='pending'&&assigned(r)&&r.date>=today){
  const reason=f.reason.trim();
  if(!reason)return error('Zadajte dôvod zamietnutia.');
  r.status='rejected';r.reason=reason;r.decidedBy=role;
  notify(r.user,'Rezervácia bola zamietnutá',resource(r.res).name+' · '+r.id+' · '+reason,r.id);
  finish('Rezervácia bola zamietnutá a termín sa uvoľnil.','requests');return;
 }
 if(type==='block'&&userRole()==='manager'){
  const a=resource(f.res);
  if(a?.manager!==role||a.status==='retired')return error('Vyberte zdroj, ktorý spravujete.');
  const issue=intervalProblem(f.date,f.start,f.end);
  if(issue)return error(issue);
  if(conflict(a.id,f.date,f.start,f.end))return error('Termín sa prekrýva s existujúcou rezerváciou alebo blokovaním.');
  if(!f.purpose.trim())return error('Zadajte dôvod blokovania.');
  data.blocks.push({id:'B-'+(++data.serial),res:a.id,date:f.date,start:f.start,end:f.end,purpose:f.purpose.trim()});
  finish('Termín bol zablokovaný.','availability');return;
 }
 if(type==='asset'&&userRole()==='admin'){
  const old=resource(modal.id), kind=old?.kind||modal.id;
  const name=f.name.trim(), code=f.code.trim().toLocaleUpperCase('sk'), building=f.building.trim(), kindName=f.type.trim();
  if(!name||!code||!building||!kindName||person(f.manager)?.role!=='manager')return error('Vyplňte všetky povinné údaje vrátane správcu.');
  if(data.resources.some(x=>x.id!==old?.id&&x.code.toLocaleUpperCase('sk')===code&&x.building.toLocaleLowerCase('sk')===building.toLocaleLowerCase('sk')))return error('Zdroj s týmto označením v budove už existuje.');
  const updated=builder(old?.id||'R-'+(++data.serial),name,kind,kindName,code,building,Number(f.capacity||0),f.tags.split(',').map(t=>t.trim()).filter(Boolean),f.approval==='on',f.restricted==='on',f.status,f.manager);
  if(old)Object.assign(old,updated);else data.resources.push(updated);
  finish('Zdroj bol uložený.','adminResources');return;
 }
 if(type==='user'&&userRole()==='admin'){
  const p=person(modal.id);
  if(!p||protectedAccount(p.id)||p.id===role||!roles[f.role])return;
  if(f.role!=='manager'&&data.resources.some(r=>r.manager===p.id&&r.status!=='retired'))return error('Najprv priraďte jeho zdroje inému správcovi.');
  p.role=f.role;
  finish('Rola používateľa bola uložená.','users');
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&modal){dismissModal();return;}
 if(e.key==='Escape'&&(menu||sidebar)){
  const trigger=menu?'menu':'sidebar';
  menu=false;sidebar=false;render();document.querySelector('[data-action="'+trigger+'"]:not(.side-mask)')?.focus();return;
 }
 if(e.key==='Tab'&&modal){
  const list=[...$('.modal').querySelectorAll('button:not([disabled]),input,select,textarea')];
  if(e.shiftKey&&(document.activeElement===list[0]||document.activeElement===$('.modal'))){e.preventDefault();list.at(-1)?.focus();}
  else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0]?.focus();}
 }
});
if(faculty&&person(savedSession?.role)){
 role=savedSession.role;
 if(['all','room','equipment'].includes(savedSession.tab))tab=savedSession.tab;
 if(['upcoming','all'].includes(savedSession.bookingFilter))bookingFilter=savedSession.bookingFilter;
 const landing=userRole()==='manager'?'requests':userRole()==='admin'?'adminResources':'home';
 page=savedSession.page==='welcome'||Object.hasOwn(pages,savedSession.page)?savedSession.page:landing;
 resId=savedSession.resId||'';
 if(page==='detail'&&(!resource(resId)||resource(resId).status==='retired'))page='catalog';
 else if(['requests','availability'].includes(page)&&userRole()!=='manager'||
    ['users','adminResources'].includes(page)&&userRole()!=='admin')page=landing;
}
render();
