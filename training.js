/* V26 — Nissan training portal: local, fictional data; reference-driven role workflows. */
let trToken=0,trRole='agent',trView='home',trCourse='IPVPN',trFilter='pending',trSelected='vpn',trKnowledgeFilter='open',trTeam=-1,trEmployeeQuery='',trWeekOffset=0,trNotice='',trManual=false;
const trRoles={agent:{name:'נציג הכשרה',initial:'נ',icon:'user',label:'מסלול למידה אישי'},knowledge:{name:'מתמיע ידע',initial:'מ',icon:'book',label:'בקשות, הדרכות ותכנים'},scheduler:{name:'מתאם משמרות',initial:'ת',icon:'calendar',label:'שיבוץ ותיאום מול הסידור'},manager:{name:'אחמ״ש',initial:'א',icon:'chart',label:'בקרה וניהול הכשרות'}};
const trProducts=[['גיבוי סלולרי','phone'],['קמעונאי','cart'],['IPVPN','network'],['BIZNET','globe'],['תמסורת מטרו','layers']];
const trStages=['מוצרי ליבה','מצלמות ו-WiFi','ניטור ונתב שיחות','הרשאות','תקשוב'];
const trCatalog={
 'גיבוי סלולרי':{icon:'phone',minutes:25,level:'בסיסי',stage:0,lessons:[['עקרונות הגיבוי','חוברת','10 דק׳','היכרות עם תפקיד קישור גיבוי.'],['בדיקות קישוריות','תרגול','15 דק׳','בדיקת מעבר לקישור חלופי.']]},
 'קמעונאי':{icon:'cart',minutes:30,level:'בסיסי',stage:0,lessons:[['היכרות עם השירות','חוברת','15 דק׳','מיפוי סביבת שירות עסקית.'],['תרחישי שירות','תרגול','15 דק׳','זיהוי תקלות והמשך טיפול.']]},
 'IPVPN':{icon:'network',minutes:55,level:'מתקדם',stage:0,lessons:[['מבוא ל-IPVPN','חוברת PDF','15 דק׳','VPN ארגוני מאפשר קישור מאובטח לוגית בין אתרים על גבי תשתית ספק.'],['VRF וניתוב','חוברת PDF','20 דק׳','VRF מפריד טבלאות ניתוב. PE ו-CE מחליפים מידע בהתאם לתצורת השירות.'],['איתור תקלות ותרגול','מעבדת תרגול','20 דק׳','בדיקת ממשק, כתובת IP, טבלת ניתוב וקישוריות בין אתרים.']]},
 'BIZNET':{icon:'globe',minutes:35,level:'בסיסי',stage:0,lessons:[['מבוא לשירות','חוברת','15 דק׳','היכרות עם שירות אינטרנט עסקי.'],['בדיקות שירות','תרגול','20 דק׳','בדיקת קישוריות וכתובות.']]},
 'תמסורת מטרו':{icon:'layers',minutes:30,level:'מתקדם',stage:0,lessons:[['עקרונות תמסורת','חוברת PDF','15 דק׳','היכרות עם קישוריות Ethernet בין אתרים.'],['בדיקת ממשק וקישור','תרגול','15 דק׳','בדיקת סטטוס קישור, ממשק ותגיות VLAN.']]},
 'BWIFI':{icon:'wifi',minutes:45,level:'מתקדם',stage:1,lessons:[['רשת אלחוטית עסקית','חוברת PDF','15 דק׳','היכרות עם נקודות גישה, SSID ואבטחת רשת.'],['כיסוי וערוצי שידור','תרגול','15 דק׳','בדיקת עוצמת אות, עומס ערוצים והפרעות.'],['אבחון תקלות WiFi','מעבדה','15 דק׳','בדיקת חיבור לקוח וקישוריות לרשת.']]},
 'BCAM':{icon:'camera',minutes:40,level:'מתקדם',stage:1,lessons:[['מערכות מצלמות IP','חוברת PDF','10 דק׳','היכרות עם מצלמות רשת ותשתית תקשורת.'],['PoE וקישוריות','תרגול','15 דק׳','בדיקת אספקת מתח וקישור רשת.'],['בדיקת וידאו והקלטה','מעבדה','15 דק׳','בדיקת תקינות זרם הווידאו והקלטה.']]}
};
const trTeams=[{name:'צוות א׳'},{name:'צוות ב׳'},{name:'צוות ג׳'},{name:'צוות ד׳'}];
const trBasePeople=[
{name:'רוני',team:0,stage:0,progress:80,expected:100,exam:'none'},
{name:'דנה',team:0,stage:1,progress:60,expected:60,exam:'passed'},
{name:'אלון',team:0,stage:0,progress:100,expected:80,exam:'waiting'},
{name:'איתי',team:1,stage:2,progress:80,expected:80,exam:'passed'},
{name:'יעל',team:1,stage:1,progress:40,expected:60,exam:'none'},
{name:'דור',team:1,stage:0,progress:80,expected:60,exam:'none'},
{name:'נועה',team:2,stage:0,progress:60,expected:60,exam:'none'},
{name:'עומר',team:2,stage:2,progress:100,expected:80,exam:'waiting'},
{name:'ליאור',team:2,stage:3,progress:60,expected:60,exam:'passed'},
{name:'עדי',team:3,stage:1,progress:80,expected:60,exam:'passed'},
{name:'מאיה',team:3,stage:4,progress:40,expected:60,exam:'none'},
{name:'טל',team:3,stage:0,progress:20,expected:20,exam:'none'}
].map(p=>({...p,role:'נציג הכשרה',start:'24/11/2026'}));
const trSlots=[{day:'16/12',time:'11:00',end:'12:00',agent:true,trainer:true},{day:'17/12',time:'14:30',end:'15:30',agent:false,trainer:true},{day:'17/12',time:'10:00',end:'11:00',agent:true,trainer:false}];
let trState;
const tr$=id=>document.getElementById(id);
const trIcons={user:'<circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',book:'<path d="M4 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-4-3H4zM20 5h-4a3 3 0 0 0-3 3v12a4 4 0 0 1 4-3h3z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',chart:'<path d="M3 20h18M6 16v-5m6 5V7m6 9V3"/>',network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10.5 8-4 7m7-7 4 7M8 18h8"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',cart:'<path d="M2 3h3l3 12h11l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18"/>',layers:'<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',check:'<path d="m5 12 4 4L19 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',arrow:'<path d="M20 12H4m6-6-6 6 6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',alert:'<path d="m12 3 10 17H2zM12 9v4m0 3v1"/>',home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>'};
Object.assign(trIcons,{wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',camera:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 9 5-3v12l-5-3"/><circle cx="9.5" cy="12" r="3"/>',exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 10l2 2 4-4M8 16h8"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>'});
function trIcon(n){return '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(trIcons[n]||trIcons.file)+'</svg>'}
function trEsc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function trBtn(text,act,val='',cls='',icon=''){return '<button type="button" class="tr-btn '+cls+'" data-tr-act="'+act+'" data-tr-val="'+trEsc(val)+'">'+(icon?trIcon(icon):'')+'<span>'+text+'</span></button>'}
function trPill(text,kind='blue'){return '<span class="tr-pill '+kind+'">'+text+'</span>'}
function trMetric(name,value,kind='',hint=''){return '<div class="tr-metric '+kind+'"><span>'+name+'</span><strong dir="ltr">'+value+'</strong>'+(hint?'<small>'+hint+'</small>':'')+'</div>'}
function trBar(n){return '<span class="tr-progress"><i style="--p:'+Math.max(0,Math.min(100,n))+'%"></i></span>'}
function trPanel(title,body,extra='',cls=''){return '<section class="tr-panel '+cls+'"><div class="tr-panel-title"><strong>'+title+'</strong>'+extra+'</div>'+body+'</section>'}
function trHeader(title,sub,actions=''){return '<div class="tr-main-header"><div><small>'+sub+'</small><h3>'+title+'</h3></div><div class="tr-actions">'+actions+'</div></div>'}
function trStatus(r){const map={draft:['טרם נשלחה','blue'],new:['נשלחה','blue'],processing:['בטיפול','amber'],pending:['הועבר למתאם','teal'],scheduled:['שובץ','ok'],rejected:['לא שובץ','red'],complete:['הושלם','ok']};return trPill(...map[r.status])}
function trResetData(){
 trState={read:{'גיבוי סלולרי':true,'קמעונאי':true,'BIZNET':true,'תמסורת מטרו':true},lessons:{'גיבוי סלולרי':[0,1],'קמעונאי':[0,1],'BIZNET':[0,1],'IPVPN':[0],'תמסורת מטרו':[0,1],'BWIFI':[],'BCAM':[]},lessonIndex:1,feedback:null,feedbackId:0,requests:[{id:'vpn',name:'הדרכת IPVPN',person:'רוני',type:'הדרכה',team:'צוות א׳',status:'draft',duration:45,trainer:'מדריך א׳',day:'',time:'',note:'',already:false},{id:'umb',name:'הדרכת UMBRELLA',person:'דנה',type:'הדרכה',team:'צוות ב׳',status:'pending',duration:45,trainer:'לא נבחר',day:'',time:'',note:'',already:false},{id:'monitor',name:'הדרכת ניטור',person:'איתי',type:'הדרכה',team:'צוות ג׳',status:'pending',duration:60,trainer:'מדריך א׳',day:'',time:'',note:'',already:true},{id:'ai',name:'AI ניטור',person:'רוני',type:'הדרכה',team:'צוות א׳',status:'scheduled',duration:60,trainer:'מדריך ב׳',day:'17/12',time:'14:30',note:'',already:false},{id:'wifi-s',name:'הדרכת BWIFI',person:'דנה',type:'הדרכה',team:'צוות א׳',status:'scheduled',duration:45,trainer:'מדריך ב׳',day:'14/12',time:'09:00',note:'',already:false},{id:'cam-s',name:'הדרכת BCAM',person:'יעל',type:'הדרכה',team:'צוות ב׳',status:'scheduled',duration:40,trainer:'מדריך א׳',day:'15/12',time:'10:00',note:'',already:false},{id:'net-s',name:'תרגול BIZNET',person:'דור',type:'הדרכה',team:'צוות ב׳',status:'scheduled',duration:45,trainer:'מדריך ב׳',day:'13/12',time:'11:00',note:'',already:false}],people:trBasePeople.map(p=>({...p})),shifts:false,checked:false,slot:0,published:false,history:false,lesson:false,requestModal:false,employeeAdded:false,exam:false,examScore:null};
 trRole='agent';trView='home';trCourse='IPVPN';trFilter='pending';trSelected='vpn';trKnowledgeFilter='open';trTeam=-1;trEmployeeQuery='';trWeekOffset=0;trNotice='';trManual=false;
}
function trFind(id){return trState.requests.find(r=>r.id===id)}
function trCount(status){return trState.requests.filter(r=>r.status===status).length}
function trAvailableSlots(req){
 if(!req)return [];
 return trSlots.map(s=>{
  let agent=s.agent,trainer=s.trainer;
  const conflict=trState.requests.filter(r=>r.id!==req.id&&r.status==='scheduled'&&r.day===s.day&&r.time===s.time);
  if(conflict.some(r=>r.person===req.person))agent=false;
  if(conflict.some(r=>r.trainer===req.trainer&&r.trainer!=='לא נבחר'))trainer=false;
  return {...s,agent,trainer};
 });
}
function trCourseProgress(name){const course=trCatalog[name];return course?Math.round((trState.lessons[name]||[]).length/course.lessons.length*100):0}
function trIsComplete(name){return trCourseProgress(name)===100}
function trCourseSelect(name){trCourse=name;trState.lessonIndex=Math.max(0,trCatalog[name].lessons.findIndex((_,i)=>!(trState.lessons[name]||[]).includes(i)));trState.lesson=false;trView='course'}
function trFeedback(title,before,after,detail,kind='ok'){trState.feedback={id:++trState.feedbackId,title,before:String(before),after:String(after),detail,kind}}
function trFeedbackMarkup(f){return f?'<span class="tr-feedback-icon">'+trIcon('check')+'</span><div><b>'+trEsc(f.title)+'</b><small>'+trEsc(f.detail)+'</small></div><span class="tr-feedback-values" dir="ltr">'+trEsc(f.before)+' <i>→</i> <strong>'+trEsc(f.after)+'</strong></span>':''}
function trExamReady(){return trDone()===trProducts.length}
function trCourseCard(name,preview=false){let c=trCatalog[name],p=trCourseProgress(name);return '<div class="tr-course-card '+(name==='IPVPN'?'featured':'')+(preview?' preview':'')+'"><div class="tr-course-top"><span class="tr-courseicon">'+trIcon(c.icon)+'</span><div><b>'+name+'</b><small>'+c.lessons.length+' פריטים · '+c.minutes+' דק׳ · '+c.level+'</small></div><strong class="tr-course-percent">'+(preview?'':p+'%')+'</strong></div>'+ (preview?'<div class="tr-preview-label">'+trIcon('lock')+' שלב 2 · תצוגה מקדימה</div>':trBar(p))+'<div class="tr-course-actions">'+trBtn(preview?'הצג תוכן':'פתח','course',name,name==='IPVPN'?'primary':'')+(preview?'':trBtn('הדרכה','request',name,'','calendar'))+'</div></div>'}
function trExamPanel(){let ready=trExamReady();return '<div class="tr-exam-card"><span class="tr-courseicon">'+trIcon('exam')+'</span><div><strong>מבחן רמה 1</strong><small>'+ (trState.exam?'בקשת מבחן נשלחה':ready?'כל תנאי הלמידה הושלמו':'תנאי למבחן: '+trDone()+' מתוך '+trProducts.length+' מוצרי ליבה')+'</small></div>'+trPill(trState.exam?'ממתין לתיאום':ready?'זמין':'נעול',trState.exam?'purple':ready?'ok':'amber')+trBtn('פרטי מבחן','exam','','','arrow')+'</div>'}

function trDone(){return trProducts.filter(([n])=>trIsComplete(n)).length}
function trPercent(){return Math.round(trDone()/trProducts.length*100)}
function trPeople(){return trState.people.filter(p=>p.role==='נציג הכשרה').map(p=>p.name==='רוני'?{...p,progress:trPercent(),exam:trState.exam?'waiting':p.exam}:p)}
function trAverage(a,fn){return a.length?Math.round(a.reduce((s,p)=>s+fn(p),0)/a.length*10)/10:0}
function trOverall(p){return (p.stage*100+p.progress)/5}
function trSummary(){let people=trPeople(),teams=trTeams.map((t,i)=>{let list=people.filter(p=>p.team===i);return {...t,list,size:list.length,progress:trAverage(list,trOverall),stages:trStages.map((_,j)=>list.filter(p=>p.stage===j).length)}});return {people,teams,progress:trAverage(people,trOverall),waiting:people.filter(p=>p.exam==='waiting'),passed:people.filter(p=>p.exam==='passed'),late:people.filter(p=>p.progress<p.expected),stageCounts:trStages.map((_,i)=>people.filter(p=>p.stage===i).length)}}
function trFocus(title,description,icon='check',extra=''){return '<div class="tr-focus"><span class="tr-focus-icon">'+trIcon(icon)+'</span><div><strong>'+title+'</strong><small>'+description+'</small></div>'+extra+'</div>'}
function trJourney(r){let steps=[['new','נשלחה'],['processing','בטיפול'],['pending','אצל המתאם'],['scheduled','נקבע מועד']],at=steps.findIndex(x=>x[0]===r.status);return '<div class="tr-journey">'+steps.map(([s,n],i)=>'<div class="'+(i===at?'current':i<at?'done':'')+'"><i>'+(i<at?trIcon('check'):i+1)+'</i><span>'+n+'</span></div>').join('')+'</div>'}
function trRow(r,selected=false){return '<button class="tr-queue-row '+(selected?'selected':'')+'" data-tr-act="selectReq" data-tr-val="'+r.id+'"><span class="tr-courseicon">'+trIcon('book')+'</span><div><b>'+trEsc(r.name)+'</b><small>'+trEsc(r.person)+' · '+r.team+' · '+r.duration+' דק׳</small></div>'+trStatus(r)+'</button>'}
function trCatalogRow(name,preview=false){
 const c=trCatalog[name],p=trCourseProgress(name);
 return '<div class="tr-catalog-row '+(name==='IPVPN'?'featured':'')+(preview?' next':'')+'"><span class="tr-catalog-icon">'+trIcon(c.icon)+'</span><div class="tr-catalog-name"><b>'+name+'</b><small>'+(preview?'שלב 2 · '+c.lessons.length+' נושאים':c.lessons.length+' פריטים · '+c.minutes+' דקות')+'</small></div><div class="tr-catalog-progress">'+(preview?'<span class="tr-next-label">'+trIcon('lock')+' בהמשך המסלול</span>':'<span dir="ltr">'+p+'%</span>'+trBar(p))+'</div>'+trBtn(preview?'הצצה':p===100?'סקירה':'המשך','course',name,name==='IPVPN'?'primary':'','arrow')+(!preview?trBtn('הדרכה','request',name,'tr-icon-button','calendar'):'')+'</div>';
}
function trRelatedCourses(){
 return '<div class="tr-related"><span class="tr-related-label">מוצרים נוספים במסלול</span>'+['IPVPN','BCAM','BWIFI'].map(n=>'<button class="tr-related-row '+(n===trCourse?'active':'')+'" data-tr-act="course" data-tr-val="'+n+'"><span class="tr-catalog-icon">'+trIcon(trCatalog[n].icon)+'</span><span><b>'+n+'</b><small>'+(n==='IPVPN'?'מוצרי ליבה':'שלב 2 · תצוגה מקדימה')+'</small></span>'+trIcon(n===trCourse?'check':'arrow')+'</button>').join('')+'</div>';
}
const trLevels=['הכשרה','רמה 1','הרשאות','רמה 2'];
function trQualification(){
 const remaining=trProducts.filter(([name])=>!trIsComplete(name)).map(([name])=>name);
 const exam=trFind('level1');
 return {current:trLevels[0],next:trLevels[1],remaining,exam,examText:exam?.status==='scheduled'?'מבחן נקבע · '+exam.day+' · '+exam.time:exam?.status==='pending'?'ממתין לשיבוץ':exam?.status==='processing'?'בטיפול מתמיע ידע':exam?.status==='new'?'בקשת מבחן נשלחה':remaining.length?'מבחן לאחר השלמת ההסמכות':'מוכן לבקשת מבחן'};
}
function trLevelRoadmap(){
 const q=trQualification();
 return '<div class="tr-level-roadmap" aria-label="מסלול רמות מקצועיות">'+trLevels.map((level,i)=>'<div class="tr-level-step '+(i===0?'is-current':i===1?'is-next':'is-future')+'"><span class="tr-level-icon">'+trIcon(['book','exam','lock','chart'][i])+'</span><div><small>'+(i===0?'הרמה הנוכחית':i===1?'היעד הבא':'בהמשך המסלול')+'</small><b>'+level+'</b></div>'+(i===0?'<i class="tr-level-dot"></i>':i===1?'<span class="tr-level-arrow">'+trIcon('arrow')+'</span>':'')+'</div>').join('')+'</div>';
}
function trLevelCard(){
 const q=trQualification(),n=q.remaining.length;
 return '<div class="tr-level-card"><div class="tr-level-card-kicker">'+trIcon('chart')+' המסלול המקצועי שלי</div><div class="tr-level-pair"><div><small>רמה נוכחית</small><strong>'+q.current+'</strong></div><span class="tr-level-connector">'+trIcon('arrow')+'</span><div><small>הרמה הבאה</small><strong>'+q.next+'</strong></div></div><div class="tr-level-remaining '+(!n?'is-ready':'')+'"><span class="tr-remain-icon">'+trIcon(n?'book':'check')+'</span><div><b>'+ (n===1?'נותרה הסמכה אחת':n===0?'כל ההסמכות הושלמו':'נותרו '+n+' הסמכות')+'</b><small>'+(n?q.remaining.join(' · ')+' · ולאחר מכן מבחן רמה 1':'השלב הבא: מעבר מבחן רמה 1')+'</small></div><strong dir="ltr">'+n+'</strong></div><div class="tr-level-exam-state">'+trIcon(q.exam?.status==='scheduled'?'calendar':q.exam?'clock':n?'lock':'check')+'<span>'+q.examText+'</span></div></div>';
}

/* Topic-specific, self-contained SVG teaching diagrams. Only rendered in an open lesson. */
function trLessonVisual(course,idx){
 const text=(x,y,t,cls='tv-label')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" class="'+cls+'">'+t+'</text>';
 const rect=(x,y,w,h,cls='tv-node',r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" class="'+cls+'"/>';
 const path=(d,cls='tv-wire')=>'<path d="'+d+'" class="'+cls+'" fill="none"/>';
 const svgIcon=(n,x,y,size=25)=>'<svg x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" class="tv-symbol" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(trIcons[n]||trIcons.network)+'</svg>';
 const wrap=(title,body,caption,kind)=>'<figure class="tr-lesson-visual tv-'+kind+'"><div class="tv-heading"><span class="tv-heading-dot"></span>'+title+'</div><svg viewBox="0 0 660 148" role="img" aria-label="'+title+'" xmlns="http://www.w3.org/2000/svg" direction="ltr">'+body+'</svg><figcaption>'+caption+'</figcaption></figure>';
 const device=(x,y,w,h,name,sub,icon='network')=>rect(x,y,w,h)+svgIcon(icon,x+w/2-11,y+8,22)+text(x+w/2,y+44,name)+text(x+w/2,y+57,sub,'tv-small');
 const flow=(d,cls='')=>path(d,'tv-wire '+cls)+path(d,'tv-packet '+cls);
 if(course==='IPVPN'&&idx===1){
  const body=
   text(52,13,'CUSTOMER A','tv-small tv-a-text')+text(608,13,'CUSTOMER A','tv-small tv-a-text')+
   text(52,143,'CUSTOMER B','tv-small tv-b-text')+text(608,143,'CUSTOMER B','tv-small tv-b-text')+
   rect(6,20,92,42,'tv-node tv-a')+rect(6,86,92,42,'tv-node tv-b')+
   rect(562,20,92,42,'tv-node tv-a')+rect(562,86,92,42,'tv-node tv-b')+
   text(52,37,'CE-A')+text(52,51,'10.0.0.0/24','tv-small')+text(52,103,'CE-B')+text(52,117,'10.0.0.0/24','tv-small')+
   text(608,37,'CE-A')+text(608,51,'Site 2','tv-small')+text(608,103,'CE-B')+text(608,117,'Site 2','tv-small')+
   rect(133,8,108,132,'tv-pe')+rect(419,8,108,132,'tv-pe')+
   text(187,22,'PE 1','tv-label')+text(473,22,'PE 2','tv-label')+
   rect(147,31,80,29,'tv-node tv-a',6)+rect(147,88,80,29,'tv-node tv-b',6)+rect(433,31,80,29,'tv-node tv-a',6)+rect(433,88,80,29,'tv-node tv-b',6)+
   text(187,49,'VRF A','tv-label tv-a-text')+text(187,106,'VRF B','tv-label tv-b-text')+text(473,49,'VRF A','tv-label tv-a-text')+text(473,106,'VRF B','tv-label tv-b-text')+
   rect(270,26,120,98,'tv-cloud',19)+text(330,19,'PROVIDER NETWORK','tv-small')+
   flow('M98 42 H147','tv-a')+flow('M98 108 H147','tv-b')+flow('M227 45 H433','tv-a')+flow('M227 103 H433','tv-b')+flow('M513 45 H562','tv-a')+flow('M513 103 H562','tv-b')+
   text(330,78,'MPLS VPN','tv-label')+text(187,132,'Separate tables','tv-small')+text(473,132,'Separate tables','tv-small');
  return wrap('VRF · הפרדה בין רשתות לקוח',body,'אותה כתובת רשת יכולה להופיע אצל לקוחות שונים; כל VRF מחזיק טבלת ניתוב נפרדת.','vrf');
 }
 if(course==='IPVPN'&&idx===2){
  const steps=[['network','Interface','UP / UP'],['globe','IP address','Configured'],['layers','Routing','Route found'],['check','Ping','Reachable']];
  const body=steps.map(([ic,n,sub],i)=>{
   const x=12+i*168;
   return '<g class="tv-check-step" style="--tv-delay:'+i*.55+'s">'+rect(x,23,132,91,'tv-node tv-check-node',11)+svgIcon(ic,x+53,32,26)+text(x+66,77,n)+text(x+66,96,sub,'tv-small tv-ok-text')+'<circle cx="'+(x+116)+'" cy="38" r="9" class="tv-check-badge"/>'+path('M'+(x+112)+' 38 l3 3 5 -6','tv-tick')+'</g>'+(i<3?flow('M'+(x+132)+' 69 H'+(x+168),'tv-a'):'');
  }).join('')+text(330,138,'INTERFACE  →  IP  →  ROUTING  →  CONNECTIVITY','tv-small');
  return wrap('תרחיש אבחון · בדיקות לפי סדר',body,'דוגמה לקישור תקין: בדיקת ממשק, כתובת IP, נתיב מתאים ולבסוף בדיקת קישוריות.','diagnostics');
 }
 if(course==='IPVPN'&&idx===0){
  const body=flow('M116 74 H544','tv-a')+device(8,39,108,73,'SITE A','CE router')+device(544,39,108,73,'SITE B','CE router')+
  rect(208,34,244,80,'tv-cloud',20)+text(330,24,'IPVPN','tv-label tv-a-text')+svgIcon('network',315,48,30)+text(330,99,'Provider network','tv-small');
  return wrap('IPVPN · חיבור בין אתרי הארגון',body,'קישוריות לוגית בין אתרי לקוח באמצעות רשת הספק.','intro');
 }
 if(course==='BWIFI'){
  const body=rect(24,45,104,68,'tv-node')+svgIcon('network',63,52,25)+text(76,95,'Access point')+
   '<g class="tv-radio">'+path('M145 55 Q205 16 265 55','tv-radio-wave')+path('M160 72 Q205 42 250 72','tv-radio-wave')+path('M178 88 Q205 68 232 88','tv-radio-wave')+'<circle cx="205" cy="100" r="4" class="tv-radio-dot"/></g>'+
   flow('M128 80 H145 M265 80 H308','tv-a')+device(308,18,145,108,'Client A','Wi-Fi / SSID','phone')+device(493,18,145,108,'Client B','Wi-Fi / SSID','phone')+flow('M453 70 H493','tv-a')+text(205,131,'WIRELESS COVERAGE','tv-small');
  return wrap('BWIFI · נקודת גישה וכיסוי אלחוטי',body,'המחשה של חיבור לקוחות לרשת אלחוטית עסקית; הכיסוי ואיכות האות משפיעים על הקישוריות.','wifi');
 }
 if(course==='BCAM'){
  const body=flow('M157 66 H251','tv-a')+flow('M407 66 H501','tv-a')+device(9,30,148,75,'IP CAMERA','Video stream','camera')+device(251,30,156,75,'PoE SWITCH','Data + power','network')+device(501,30,148,75,'NVR / VIEWER','Recording','file')+
  path('M251 91 H157','tv-wire tv-b')+text(204,118,'PoE','tv-small tv-b-text')+text(454,55,'Video','tv-small');
  return wrap('BCAM · מסלול הווידאו ברשת',body,'מצלמת IP שולחת וידאו דרך הרשת למערכת צפייה והקלטה; מתג PoE יכול לספק גם מתח למצלמה.','camera');
 }
 return '';
}

function trLearner(){
 let total=trPercent(),count=trDone(),vpn=trFind('level1')||trFind('vpn');
 if(trView==='course'){
  const c=trCatalog[trCourse],idx=trState.lessonIndex,lesson=c.lessons[idx],progress=trCourseProgress(trCourse),done=(trState.lessons[trCourse]||[]).includes(idx),preview=c.stage===1;
  const topics=c.lessons.map(([n,type,time],i)=>'<button class="tr-topic tr-lesson-topic '+(i===idx?'selected':'')+'" data-tr-act="lesson" data-tr-val="'+i+'"><span class="tr-topic-symbol">'+trIcon((trState.lessons[trCourse]||[]).includes(i)?'check':type.includes('PDF')?'file':'book')+'</span><div><b>'+n+'</b><small>'+type+' · '+time+'</small></div>'+trPill((trState.lessons[trCourse]||[]).includes(i)?'הושלם':i===idx?'נבחר':'ללמידה',(trState.lessons[trCourse]||[]).includes(i)?'ok':'blue')+'</button>').join('');
  const progressText=(trState.lessons[trCourse]||[]).length+' מתוך '+c.lessons.length+' פריטים';
  const remaining=trQualification().remaining.length;
  const action=preview?trPill('תצוגה מקדימה','purple'):trBtn(done?'קראתי ✓':'קראתי','read',trCourse,done?'success':'primary','check');
  return '<div class="tr-compact-course-head"><span class="tr-courseicon">'+trIcon(c.icon)+'</span><div class="tr-compact-course-name"><small>'+(preview?'שלב 2 · תצוגה מקדימה':'שלב 1 · מוצרי ליבה')+'</small><h3>'+trCourse+'</h3><span>'+c.minutes+' דקות · '+c.level+'</span></div><div class="tr-compact-progress"><div><strong dir="ltr">'+progress+'%</strong><small>'+progressText+'</small></div>'+trBar(progress)+'</div>'+trBtn('חזרה למסלול','nav','home','','arrow')+'</div>'
   +'<div class="tr-columns tr-course-cols tr-course-fit"><div class="tr-course-side">'+trPanel('תוכנית הקורס',topics)+trRelatedCourses()+'</div>'
   +'<section class="tr-panel tr-material-fit"><div class="tr-panel-title"><div class="tr-material-title"><span class="tr-pdf-icon">'+(lesson[1].includes('PDF')?'PDF':trIcon('book'))+'</span><div><strong>'+lesson[0]+'</strong><small>'+lesson[1]+' · '+lesson[2]+'</small></div></div>'+trBtn(trState.lesson?'סגור תצוגה':'פתח חומר','material','','','file')+'</div>'
   +(trState.lesson?'<div class="tr-document tr-reveal"><p>'+lesson[3]+'</p>'+trLessonVisual(trCourse,idx)+'<small>תוכן מקצועי כללי להמחשה, לא חומר פנימי של בזק.</small></div>':'<div class="tr-document-placeholder">'+trIcon('file')+'<span>פתח את החומר כדי לראות את פריט הלימוד</span></div>')
   +'<div class="tr-read-row"><div class="tr-read-copy"><b>'+(preview?'תצוגה מקדימה של השלב הבא':done?'פריט הלימוד הושלם':'סמן לאחר קריאת החומר')+'</b><small>'+(preview?'ההתקדמות בשלב זה נעולה':remaining?'נותרו '+remaining+' הסמכות עד רמה 1':'כל ההסמכות הושלמו · נותר מבחן רמה 1')+'</small></div>'+action+'</div></section></div>';
 }
 if(trView==='exam'){
  let ready=trExamReady();
  return trHeader('מבחן רמה 1','שער מעבר לאחר מוצרי הליבה · תנאים להמחשה',trBtn('חזרה למסלול','nav','home','','arrow'))
   +'<div class="tr-exam-hero"><span class="tr-exam-emblem">'+trIcon('exam')+'</span><div><small>LEVEL 01 / KNOWLEDGE CHECK</small><h3>'+(trState.exam?trQualification().examText:ready?'מוכן למבחן רמה 1':'נדרש להשלים את מוצרי הליבה')+'</h3><p>המבחן נפרד מהקורסים ואינו נספר במכנה ההתקדמות.</p></div>'+trPill(trFind('level1')?.status==='scheduled'?'נקבע מועד':trState.exam?'בקשה בטיפול':ready?'זמין':'נעול',ready?'ok':'amber')+'</div>'
   +'<div class="tr-columns tr-exam-cols">'+trPanel('תנאי סף · '+count+'/5','<div class="tr-exam-checks">'+trProducts.map(([n])=>'<div>'+trIcon(trIsComplete(n)?'check':'lock')+'<b>'+n+'</b>'+trPill(trIsComplete(n)?'הושלם':'נדרש להשלים',trIsComplete(n)?'ok':'amber')+'</div>').join('')+'</div>')
   +trPanel('תהליך המבחן','<div class="tr-detail"><div class="tr-exam-steps"><div>'+trIcon('book')+' השלמת חומרי לימוד</div><div>'+trIcon('calendar')+' בקשת מבחן ותיאום מועד</div><div>'+trIcon('exam')+' מבחן ותיעוד תוצאה</div><div>'+trIcon('lock')+' מעבר לשלב הבא לאחר עמידה בתנאים</div></div>'+(trState.exam?trFocus(trQualification().examText,'הרמה הנוכחית נשארת הכשרה עד מעבר מבחן רמה 1.','check'):ready?trBtn('שליחת בקשת מבחן','examRequest','','primary','calendar'):trPill('בקשה תיפתח לאחר השלמת 5/5','amber'))+'</div>')+'</div>';
 }
 if(trView==='mytraining'){
  let req=trState.requests.filter(r=>r.person==='רוני'&&r.status!=='draft'),scheduled=req.filter(r=>r.status==='scheduled');
  return trHeader('ההדרכות שלי','בקשות ומועדים אישיים',trBtn('חזרה למסלול','nav','home','','arrow'))+
   (vpn.status==='scheduled'?'<div class="tr-success-hero tr-reveal"><div class="tr-success-icon">'+trIcon('check')+'</div><div><small>הבקשה שלך שובצה בהצלחה</small><h3>'+trEsc(vpn.name)+'</h3><div class="tr-event-meta">'+trIcon('calendar')+' '+vpn.day+' · '+vpn.time+' · '+vpn.duration+' דקות</div></div>'+trPill('נקבע מועד','ok')+'</div>'+trJourney(vpn):'')
   +trPanel('ההדרכות והבקשות שלי · '+req.length,req.map(r=>'<div class="tr-item"><span class="tr-courseicon">'+trIcon(r.type==='מבחן'?'exam':'calendar')+'</span><div class="tr-item-copy"><b>'+trEsc(r.name)+'</b><small>'+(r.status==='scheduled'?r.day+' · '+r.time+' · '+r.duration+' דקות':'בקשה לטיפול · '+r.duration+' דקות')+'</small></div>'+trStatus(r)+'</div>').join('')||'<div class="tr-empty">אין עדיין בקשות</div>')
   +trFocus('ריכוז כל המועדים במקום אחד',scheduled.length+' עם מועד · '+(req.length-scheduled.length)+' בקשות ללא מועד','calendar');
 }
 return trHeader('מסלול ההכשרה שלי','שלום רוני · מסלול 12 חודשים',trBtn('ההדרכות שלי','nav','mytraining','','calendar'))
 +trLevelRoadmap()
 +'<div class="tr-home-grid"><div class="tr-home-courses"><div class="tr-home-section-head"><div><small>שלב 01</small><h3>מוצרי ליבה</h3></div><span class="tr-catalog-remaining">'+(trQualification().remaining.length===1?'נותרה הסמכה אחת':trQualification().remaining.length>1?'נותרו '+trQualification().remaining.length+' הסמכות':'כל ההסמכות הושלמו')+'</span></div><div class="tr-catalog-list">'+['IPVPN','גיבוי סלולרי','קמעונאי','BIZNET','תמסורת מטרו'].map(n=>trCatalogRow(n)).join('')+'</div></div>'
 +'<div class="tr-home-overview">'+trLevelCard()
 +'<div class="tr-home-exam"><div class="tr-home-exam-title"><span class="tr-catalog-icon">'+trIcon('exam')+'</span><div><b>מבחן רמה 1</b><small>'+(trQualification().examText)+'</small></div></div>'+trBtn(trState.exam?'פרטי הבקשה':trExamReady()?'בקשת מבחן':'תנאי מעבר','exam','',trExamReady()?'primary':'','arrow')+'</div>'
 +'<div class="tr-home-next"><div class="tr-home-next-title"><b>בהמשך המסלול</b><small>שלב 02</small></div>'+['BCAM','BWIFI'].map(n=>'<button class="tr-next-product" data-tr-act="course" data-tr-val="'+n+'"><span class="tr-catalog-icon">'+trIcon(trCatalog[n].icon)+'</span><div><b>'+n+'</b><small>תצוגה מקדימה · '+trCatalog[n].lessons.length+' נושאים</small></div>'+trIcon('lock')+'</button>').join('')+'</div></div></div>'
 +(trState.requestModal?'<div class="tr-modal"><div class="tr-modal-card"><span class="tr-courseicon">'+trIcon('calendar')+'</span><h3>בקשת הדרכה · '+trEsc(trCourse)+'</h3><p>רוני · '+(trCourse==='IPVPN'?45:60)+' דקות<br>הבקשה תועבר למתמיע ידע ותתואם מול המשמרת.</p><label>הערה למתמיע הידע</label><input class="tr-input" id="trRequestNote" placeholder="הערה אופציונלית" maxlength="100"><div class="tr-actions">'+trBtn('שליחת בקשה','sendRequest','','primary','check')+trBtn('ביטול','closeRequest')+'</div></div></div>':'');
}
function trWeek(){
 const dates=Array.from({length:5},(_,i)=>new Date(Date.UTC(2026,11,13+7*trWeekOffset+i)));
 return '<div class="tr-week">'+dates.map((d,i)=>{let key=d.getUTCDate()+'/'+(d.getUTCMonth()+1),events=trState.requests.filter(r=>r.status==='scheduled'&&r.day===key);return '<div class="tr-day '+(trWeekOffset===0&&i===0?'today':'')+'"><b>'+['א׳','ב׳','ג׳','ד׳','ה׳'][i]+' '+key+'</b>'+events.map(r=>'<button class="tr-event" data-tr-act="selectReq" data-tr-val="'+r.id+'">'+trEsc(r.name)+'<br>'+r.time+' · '+trEsc(r.person)+'</button>').join('')+(events.length?'':'<span class="tr-day-empty">—</span>')+'</div>'}).join('')+'</div>';
}
function trHeatmap(){
 const m=trSummary();return '<div class="tr-heat"><table><thead><tr><th>צוות</th>'+trStages.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+m.teams.map(t=>'<tr><th>'+t.name+'</th>'+trStages.map((_,j)=>{let count=t.list.filter(p=>p.stage>j||(p.stage===j&&p.progress===100)).length;let n=t.size?Math.round(count/t.size*100):0;return '<td style="--h:'+n+'">'+count+'/'+t.size+'<small>'+n+'%</small></td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
function trKnowledge(){
 let all=trState.requests.filter(r=>r.status!=='draft'),rows=all.filter(r=>trKnowledgeFilter==='all'||['new','processing','pending'].includes(r.status)),req=rows.find(r=>r.id===trSelected)||rows[0];
 if(trView==='history')return trHeader('היסטוריית הדרכות','מתמיע ידע · תיעוד בקשות ומועדים',trBtn('חזרה לבקשות','nav','work','','arrow'))+trPanel('הדרכות שנקבעו',all.filter(r=>['scheduled','complete','rejected'].includes(r.status)).map(r=>'<div class="tr-item"><span class="tr-courseicon">'+trIcon('clock')+'</span><div class="tr-item-copy"><b>'+trEsc(r.name)+'</b><small>'+r.person+' · '+(r.day||'ללא מועד')+' '+r.time+'</small></div>'+trStatus(r)+'</div>').join('')||'<div class="tr-empty">אין רשומות</div>');
 if(trView==='calendar')return trHeader('יומן הדרכות שבועי','מתמיע ידע · מפגשים עם מועד שנקבע',trBtn('חזרה לבקשות','nav','work','','arrow'))+trPanel('לוח שבועי',trWeek(),'<div class="tr-actions">'+trBtn('‹','week','-1','tiny')+trBtn('היום','week','0','tiny')+trBtn('›','week','1','tiny')+'</div>')+trFocus('היומן ניזון מהשיבוצים','רק הדרכות שנקבע להן מועד מוצגות בלוח השבועי','calendar');
 if(trView==='coverage')return trHeader('כיסוי הכשרות לפי צוות','מתמיע ידע · השלמת כל שלב במסלול',trBtn('חזרה לבקשות','nav','work','','arrow'))+trPanel('מפת כיסוי · השלמות מתוך נציגי הצוות',trHeatmap())+trFocus('איתור פערי הכשרה','כל תא מציג נציגים שהשלימו את השלב מתוך כלל נציגי הצוות.','chart');
 return trHeader('הדרכות והכשרות','מתמיע ידע · ניהול תור הבקשות',trBtn('בקשה חדשה','newReq','','','plus')+trBtn('יומן שבועי','nav','calendar','','calendar'))
 +'<div class="tr-metrics four">'+trMetric('בקשות חדשות',trCount('new'),'blue')+trMetric('בטיפול',trCount('processing'),'amber')+trMetric('אצל המתאם',trCount('pending'),'teal')+trMetric('נקבע מועד',trCount('scheduled'),'ok')+'</div>'
 +'<div class="tr-columns tr-workspace-cols">'+trPanel('תור בקשות · '+rows.length,rows.map(r=>trRow(r,req?.id===r.id)).join('')||'<div class="tr-empty">אין בקשות פתוחות</div>','<div class="tr-actions">'+trBtn('פתוחות','knowledgeFilter','open','tiny '+(trKnowledgeFilter==='open'?'active':''))+trBtn('הכל','knowledgeFilter','all','tiny '+(trKnowledgeFilter==='all'?'active':''))+'</div>')
 +trPanel('פרטי בקשה',req?'<div class="tr-detail"><div class="tr-detail-head"><span class="tr-courseicon">'+trIcon('book')+'</span><div><b>'+trEsc(req.name)+'</b><small>'+req.person+' · '+req.team+' · '+req.duration+' דקות</small></div>'+trStatus(req)+'</div>'+trJourney(req)+'<div class="tr-fields"><label>סוג בקשה<b>'+req.type+'</b></label><label>מדריך<b>'+req.trainer+'</b></label></div><div class="tr-inline-note">'+(req.note?trEsc(req.note):'בקשת הדרכה מקצועית · ללא הערה נוספת')+'</div>'+(req.status==='new'?trBtn('התחל טיפול','process',req.id,'primary','check'):req.status==='processing'?trBtn('העבר למתאם המשמרות','forward',req.id,'primary','arrow'):trFocus(req.status==='scheduled'?'נקבע מועד':'הבקשה הועברה',req.status==='scheduled'?req.day+' · '+req.time:'מתאם המשמרות יכול כעת לשבץ אותה','check'))+'</div>':'<div class="tr-empty">בחר בקשה מהרשימה</div>')+'</div>'
 +(trState.requestModal?'<div class="tr-modal"><div class="tr-modal-card"><h3>בקשת הדרכה חדשה</h3><label>נושא</label><input id="trRequestNote" class="tr-input" value="רענון מקצועי"><div class="tr-actions">'+trBtn('יצירת בקשה','createReq','','primary')+trBtn('ביטול','closeRequest')+'</div></div></div>':'');
}
function trScheduler(){
 let rows=trState.requests.filter(r=>r.status===trFilter),req=rows.find(r=>r.id===trSelected)||rows[0];
 return trHeader('שיבוץ הדרכות','מתאם משמרות · התאמת הדרכות לסידור העבודה',trBtn(trState.shifts?'סידור משמרות נטען':'יבוא משמרות','importShifts','',trState.shifts?'success':'','calendar')+trBtn('סידור לפרסום','publish','','','file'))
 +'<div class="tr-metrics">'+trMetric('ממתינות לשיבוץ',trCount('pending'))+trMetric('נקבע מועד',trCount('scheduled'),'ok')+trMetric('לא שובצו',trCount('rejected'),'red')+'</div>'
 +'<div class="tr-columns tr-workspace-cols">'+trPanel('בקשות הדרכה','<div class="tr-filterbar">'+[['pending','ממתינים'],['scheduled','שובצו'],['rejected','לא שובצו']].map(([k,n])=>trBtn(n+' · '+trCount(k),'filter',k,'tiny '+(trFilter===k?'active':''))).join('')+'</div>'+ (rows.map(r=>trRow(r,req?.id===r.id)).join('')||'<div class="tr-empty">אין בקשות בקטגוריה זו</div>'))
 +trPanel(req?trEsc(req.name):'פרטי שיבוץ',req?'<div class="tr-detail"><div class="tr-detail-head"><span class="tr-courseicon">'+trIcon('calendar')+'</span><div><b>'+req.person+' · '+req.team+'</b><small>'+req.duration+' דקות · '+req.trainer+'</small></div>'+trStatus(req)+'</div>'
 +(req.status==='pending'?'<div class="tr-checkline">'+trIcon('clock')+'<span>בדיקת זמינות מול המשמרות</span>'+trBtn('בדיקה','checkSlot',req.id,'tiny '+(trState.checked?'success':''))+'</div>'+(trState.checked?'<div class="tr-slot-list tr-reveal">'+trAvailableSlots(req).map((s,i)=>'<div class="tr-slot-row '+(s.agent&&s.trainer?'available':'unavailable')+'"><div><b>'+s.day+' · '+s.time+'</b><small>'+(!s.agent?'הנציג בהדרכה אחרת':!s.trainer?'המדריך לא זמין':'נציג ומדריך זמינים')+'</small></div>'+(s.agent&&s.trainer?trBtn(trState.slot===i?'נבחר ✓':'בחר','slot',String(i),'success','check'):trPill('לא זמין','amber'))+'</div>').join('')+'</div>':trFocus('לפני קביעת מועד','ייבוא סידור ובדיקת חלון משותף לנציג ולמדריך','calendar'))+(req.already?trPill('הנציג כבר עבר את ההדרכה','amber'):'')+'<div class="tr-actions">'+trBtn('שובץ','schedule',req.id,'success','check')+trBtn('לא שובץ','reject',req.id,'danger')+'</div>':'<div class="tr-success-hero compact"><div class="tr-success-icon">'+trIcon(req.status==='scheduled'?'check':'alert')+'</div><div><h3>'+(req.status==='scheduled'?'מועד נקבע':'לא שובץ')+'</h3><small>'+(req.status==='scheduled'?req.day+' · '+req.time+' · '+req.duration+' דקות':'הבקשה תועדה')+'</small></div></div>'+trJourney(req))+'</div>':'<div class="tr-empty">בחר בקשה מהרשימה</div>')+'</div>'
 +(trState.published?trFocus('סידור הדוגמה מוכן לפרסום','הדרכות ששובצו מוצגות גם ביומן מתמיע הידע ובאזור האישי של הנציג.','check'):'');
}
function trImpact(title,before,after,note){return '<div class="tr-impact"><span>'+title+'</span><div dir="ltr"><b>'+before+'</b><i>→</i><strong>'+after+'</strong></div><small>'+note+' · מתחילת ההדגמה</small></div>'}
function trManager(){
 let m=trSummary();
 if(trView==='people'){
  let matches=trState.people.filter(p=>!trEmployeeQuery||p.name.includes(trEmployeeQuery));
  return trHeader('ניהול נציגים ומנהלים','אחמ״ש · שיוך והרשאות להמחשה',trBtn('חזרה לתמונת מצב','nav','overview','','arrow'))
  +'<div class="tr-columns tr-admin-cols">'+trPanel('שיוך עובד והגדרת תפקיד','<div class="tr-detail"><label>1. חפש עובד בארגון</label><div class="tr-search-row"><input id="trEmployeeSearch" class="tr-input" placeholder="שם עובד לדוגמה" value="'+trEsc(trEmployeeQuery)+'">'+trBtn('חפש','searchPerson','','','search')+'</div><div class="tr-directory">'+(trState.employeeAdded?'✓ עובד דוגמה נוסף בהצלחה':trEmployeeQuery?'תוצאת דוגמה: '+trEsc(trEmployeeQuery):'חיפוש לדוגמה בספר הכתובות')+'</div><div class="tr-fields"><label>2. צוות<select id="trEmployeeTeam">'+trTeams.map((t,i)=>'<option value="'+i+'">'+t.name+'</option>').join('')+'</select></label><label>3. תחילת הכשרה<input type="date" id="trEmployeeDate" value="2026-12-13"></label></div><div class="tr-admin-buttons">'+trBtn('הוסף כנציג','addPerson','נציג הכשרה','primary','user')+trBtn('הוסף כמנהל צוות','addPerson','מנהל צוות')+trBtn('הוסף כמדריך','addPerson','מדריך')+trBtn('הגדר כמתמיע ידע','addPerson','מתמיע ידע')+'</div></div>')+trPanel('עובדים במערכת · '+trState.people.length,'<div class="tr-admin-list"><table class="tr-table"><thead><tr><th>עובד</th><th>צוות</th><th>תפקיד</th></tr></thead><tbody>'+matches.map(p=>'<tr><td><b>'+trEsc(p.name)+'</b></td><td>'+trTeams[p.team].name+'</td><td>'+trEsc(p.role)+'</td></tr>').join('')+'</tbody></table></div>')+'</div>';
 }
 if(trView==='team'&&trTeam>=0){const team=m.teams[trTeam];return trHeader(team.name+' · תמונת מצב','מעקב אחרי נציגים והפער מהצפי',trBtn('חזרה לכל הצוותים','nav','overview','','arrow'))+trPanel('התקדמות בשלב הנוכחי · '+team.size+' נציגים',team.list.map(p=>'<div class="tr-team-person"><span class="tr-courseicon">'+trIcon('user')+'</span><div><b>'+p.name+'</b><small>'+trStages[p.stage]+' · צפי '+p.expected+'%</small></div><div class="tr-person-progress">'+trBar(p.progress)+'<small>'+p.progress+'% בפועל</small></div>'+trPill(p.progress<p.expected?'באיחור':p.progress===p.expected?'בקצב':'מעל הצפי',p.progress<p.expected?'amber':'ok')+'</div>').join('')||'<div class="tr-empty">אין נציגים בצוות</div>')+trFocus('בקרה לפי ציר זמן',trTeam===0?'רוני השלים '+trDone()+' מתוך 5 מוצרי ליבה: '+trPercent()+'% מול צפי 100%.':team.list.filter(p=>p.progress<p.expected).length+' מתוך '+team.size+' נציגים מתחת לצפי בשלב הנוכחי.','chart');}
 if(trView==='funnel')return trHeader('התפלגות שלבי הכשרה','אחמ״ש · כל נציג נספר בשלב הנוכחי שלו',trBtn('חזרה לתמונת מצב','nav','overview','','arrow'))+trPanel('משפך שלבים · '+m.people.length+' נציגים','<div class="tr-funnel">'+trStages.map((t,i)=>'<div><span>'+t+'</span>'+trBar(m.people.length?m.stageCounts[i]/m.people.length*100:0)+'<b>'+m.stageCounts[i]+'</b></div>').join('')+'</div>')+trFocus('נתון מחושב מהנציגים','סכום כל השלבים שווה למספר הנציגים הפעילים במסלול.','chart');
 return trHeader('תמונת מצב הכשרה','אחמ״ש · בקרה רוחבית על המוקד',trBtn('ניהול נציגים','nav','people','','user')+trBtn('משפך שלבים','nav','funnel','','chart'))
 +'<div class="tr-metrics four">'+trMetric('התקדמות במסלול',m.progress+'%','blue','ממוצע כלל הנציגים')+trMetric('עברו מבחן החודש',m.passed.length,'ok')+trMetric('ממתינים למבחן',m.waiting.length,'purple')+trMetric('באיחור מול הצפי',m.late.length,'amber')+'</div>'
 +'<div class="tr-columns tr-manager-cols">'+trPanel('צוותים · '+m.teams.length,'<div class="tr-team-grid">'+m.teams.map((t,i)=>'<button class="tr-team-card" data-tr-act="team" data-tr-val="'+i+'"><div><b>'+t.name+'</b><strong>'+t.size+' <small>נציגים</small></strong></div>'+trBar(t.progress)+'<small>התקדמות במסלול · '+t.progress+'% '+trIcon('arrow')+'</small></button>').join('')+'</div>')+trPanel('דורש תשומת לב · '+m.late.length,m.late.map(p=>'<div class="tr-alert-row">'+trIcon('alert')+'<div><b>'+p.name+'</b><small>'+trStages[p.stage]+' · בפועל '+p.progress+'%, צפי '+p.expected+'%</small></div>'+trBtn('לצוות','team',String(p.team),'tiny')+'</div>').join('')||'<div class="tr-empty">כל הנציגים בקצב או מעל הצפי</div>')+'</div>'
 +'<div class="tr-impact-grid">'+trImpact('נציגים מתחת לצפי',trBasePeople.filter(p=>p.progress<p.expected).length,m.late.length,'פחות פערי הכשרה')+trImpact('ממתינים למבחן',trBasePeople.filter(p=>p.exam==='waiting').length,m.waiting.length,'בקשת מבחן חדשה')+trImpact('התקדמות צוות א׳',trAverage(trBasePeople.filter(p=>p.team===0),trOverall)+'%',m.teams[0].progress+'%','ממוצע מסלול מלא')+'</div>';
}
const trNavigation={agent:[['home','ציר זמן','home'],['course','מוצרי למידה','book'],['exam','מבחן רמה 1','exam'],['mytraining','ההדרכות שלי','calendar']],knowledge:[['work','בקשות הדרכה','book'],['calendar','יומן שבועי','calendar'],['coverage','כיסוי הכשרות','chart'],['history','היסטוריה','clock']],scheduler:[['assign','שיבוץ הדרכות','calendar'],['import','יבוא משמרות','file'],['published','סידור לפרסום','check']],manager:[['overview','תמונת מצב','chart'],['funnel','משפך שלבים','layers'],['people','ניהול נציגים','user']]};

/* V28: fit each rendered desktop screen to its actual available workspace, not the monitor height. */
function trFitScreen(){
 const area=tr$('trContent'),app=tr$('trainApp');
 if(!area||!app||typeof getComputedStyle!=='function'||!area.clientWidth||!area.clientHeight)return;
 const screen=area.firstElementChild;if(!screen)return;
 screen.style.zoom='1';
 if(area.clientWidth<680){area.scrollTop=0;return}
 const style=getComputedStyle(area),available=area.clientHeight-parseFloat(style.paddingTop||0)-parseFloat(style.paddingBottom||0);
 if(available<=0)return;
 // Keep text readable. If the screen is too small, retain normal scrolling.
 const height=screen.scrollHeight;
 if(height>available+1){
  let scale=Math.max(.84,Math.min(1,available/height));
  screen.style.zoom=String(scale);
  // Recheck once after layout because text can wrap differently at the new scale.
  const h=screen.scrollHeight;
  if(h*scale>available+2&&scale>.84)screen.style.zoom=String(Math.max(.84,Math.min(scale,available/h)));
 }
 area.scrollTop=0;
}

function trRender(role=trRole,view=trView){
 trRole=role;trView=view;const info=trRoles[role];
 document.querySelectorAll('[data-tr-role]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trRole===role)));
 tr$('trName').textContent=info.name;tr$('trInitial').textContent=info.initial;
 tr$('trNavItems').innerHTML=trNavigation[role].map(([v,n,i])=>'<button class="tr-nav-item '+(v===view?'selected':'')+'" data-tr-act="nav" data-tr-val="'+v+'">'+trIcon(i)+'<span>'+n+'</span></button>').join('');
 tr$('trContent').scrollTop=0;tr$('trContent').innerHTML='<div class="tr-screen tr-fade">'+(role==='agent'?trLearner():role==='knowledge'?trKnowledge():role==='scheduler'?trScheduler():trManager())+'</div>';
 tr$('trNotice').textContent=trNotice||info.label;
 tr$('trainApp').dataset.role=role;tr$('trainApp').dataset.view=view;
 const feedback=tr$('trFeedback');if(feedback){const f=trState.feedback;if(f&&feedback.dataset.event!==String(f.id)){feedback.dataset.event=String(f.id);feedback.innerHTML=trFeedbackMarkup(f);feedback.hidden=false;feedback.classList.remove('tr-feedback-enter');void feedback.offsetWidth;feedback.classList.add('tr-feedback-enter')}else if(!f){feedback.hidden=true;feedback.dataset.event=''}}
 trFitScreen();
}
function trSwitch(role,view){trState.feedback=null;trState.requestModal=false;trNotice='';trState.checked=false;trRole=role;trView=view||{agent:'home',knowledge:'work',scheduler:'assign',manager:'overview'}[role];if(role==='scheduler')trFilter='pending';trRender()}
function trAct(a,v=''){
 const r=trFind(v);trNotice='';
 if(['nav','course','lesson','material','selectReq','filter','team','exam','knowledgeFilter'].includes(a))trState.feedback=null;
 switch(a){
 case 'nav':
  if(trRole==='scheduler'&&v==='import'){trAct('importShifts');return}
  if(trRole==='scheduler'&&v==='published'){trAct('publish');return}
  if(trRole==='agent'&&v==='course'){trCourseSelect('IPVPN');break;}
  trView=v;break;
 case 'course':if(trCatalog[v])trCourseSelect(v);break;
 case 'lesson':trState.lessonIndex=Number(v);trState.lesson=false;break;
 case 'material':trState.lesson=!trState.lesson;break;
 case 'read':{if(!trCatalog[v]||trCatalog[v].stage!==0)break;let arr=trState.lessons[v],i=trState.lessonIndex,before=trCourseProgress(v),oldTotal=trPercent();if(arr.includes(i)){if(trState.exam){trNotice='לא ניתן לבטל השלמה לאחר שליחת בקשת מבחן';break}trState.lessons[v]=arr.filter(n=>n!==i)}else{if(!trState.lesson){trNotice='פתח את החומר לפני סימון קריאה';break}arr.push(i)}trState.read[v]=trIsComplete(v);trNotice='התקדמות עודכנה · '+v+' · '+trCourseProgress(v)+'%';trFeedback(v+' · פריט לימוד עודכן',before+'%',trCourseProgress(v)+'%',oldTotal!==trPercent()?(trQualification().remaining.length?'נותרו '+trQualification().remaining.length+' הסמכות':'כל ההסמכות הושלמו · מבחן רמה 1 זמין'):'ההתקדמות בקורס נשמרה');break}
 case 'request':trCourse=v;trState.requestModal=true;break;
 case 'closeRequest':trState.requestModal=false;break;
 case 'sendRequest':{let before=trCount('new');let req=trFind('vpn');if(trCourse!=='IPVPN'||req.status!=='draft'){req={...trFind('vpn'),id:'req'+trState.requests.length,name:'הדרכת '+trCourse,day:'',time:''};trState.requests.push(req)}req.status='new';req.duration=trCourse==='IPVPN'?45:60;req.note=tr$('trRequestNote')?.value||'';trSelected=req.id;trState.requestModal=false;trNotice='בקשה נשלחה למתמיע ידע ✓';trFeedback('בקשת '+trCourse+' נשלחה',before,trCount('new'),'בקשות חדשות בתור מתמיע הידע');break}
 case 'exam':trView='exam';break;
 case 'examRequest':if(trExamReady()&&!trState.exam){let before=trCount('new');trState.exam=true;trState.requests.push({id:'level1',name:'מבחן רמה 1',person:'רוני',type:'מבחן',team:'צוות א׳',status:'new',duration:60,trainer:'מדריך א׳',day:'',time:'',note:'כל חמשת מוצרי הליבה הושלמו',already:false});trNotice='בקשת מבחן רמה 1 נשלחה';trFeedback('נפתחה בקשת מבחן',before,trCount('new'),'בקשה חדשה בתור מתמיע הידע');}break;
 case 'newReq':trState.requestModal=true;break;
 case 'createReq':{const n=tr$('trRequestNote')?.value?.trim()||'רענון מקצועי';const req={...trFind('vpn'),id:'req'+trState.requests.length,name:n,status:'new',person:'נציג דוגמה',day:'',time:''};trState.requests.push(req);trSelected=req.id;trState.requestModal=false;trNotice='בקשה נוספה לתור';break}
 case 'selectReq':trSelected=v;trState.checked=false;if(trRole==='knowledge'&&trView==='calendar'){trView='work';trKnowledgeFilter='all'}break;
 case 'knowledgeFilter':trKnowledgeFilter=v;break;
 case 'week':trWeekOffset=v==='0'?0:Math.max(-1,Math.min(1,trWeekOffset+Number(v)));break;
 case 'process':if(r){if(r.status!=='new')break;r.status='processing';trSelected=r.id;trNotice='הבקשה בטיפול מתמיע הידע';trFeedback(r.name,'נשלחה','בטיפול','הבקשה הוקצתה לטיפול')}break;
 case 'forward':if(r){if(r.status!=='processing')break;let before=trCount('pending');r.status='pending';trSelected=r.id;trNotice='הבקשה הועברה למתאם המשמרות ✓';trFeedback('בקשות ממתינות לשיבוץ',before,trCount('pending'),r.name+' · הבקשה נוספה לתור המתאם')}break;
 case 'filter':trFilter=v;trState.checked=false;break;
 case 'importShifts':if(!trState.shifts){trState.shifts=true;trNotice='סידור משמרות לדוגמה נטען';trFeedback('סידור עבודה נטען','0','3','שלושה חלונות מועמדים לבדיקה · סידור מדומה')}break;
 case 'checkSlot':if(!trState.shifts){trNotice='טען סידור משמרות לפני בדיקת זמינות';break}trState.checked=true;trState.slot=trAvailableSlots(r).findIndex(s=>s.agent&&s.trainer);trNotice=trState.slot>=0?'נמצא חלון משותף מתאים':'לא נמצא חלון זמין';trFeedback('בדיקת זמינות הושלמה',trSlots.length,trAvailableSlots(r).filter(s=>s.agent&&s.trainer).length,'חלונות שנבדקו → חלונות מתאימים');break;
 case 'slot':if(trAvailableSlots(trFind(trSelected))[Number(v)]?.agent&&trAvailableSlots(trFind(trSelected))[Number(v)]?.trainer)trState.slot=Number(v);break;
 case 'schedule':if(r&&r.status==='pending'){if(!trState.checked){trNotice='בצע בדיקת זמינות לפני שיבוץ';break}let before=trCount('pending');r.status='scheduled';const slot=trAvailableSlots(r)[trState.slot];if(!slot||!slot.agent||!slot.trainer){r.status='pending';trNotice='אין חלון מתאים לשיבוץ';break}r.day=slot.day;r.time=slot.time;r.schedulingNote=tr$('trSchedNote')?.value||'';trFilter='scheduled';trState.checked=false;trNotice='מועד נקבע · '+r.day+' '+r.time+' ✓';trFeedback('בקשות ממתינות לשיבוץ',before,trCount('pending'),r.name+' · '+r.day+' '+r.time)}break;
 case 'reject':if(r&&r.status==='pending'){r.status='rejected';trFilter='rejected';trNotice='הבקשה סומנה כלא שובצה'}break;
 case 'publish':trState.published=true;trNotice='סידור דוגמה הוכן לפרסום · לא נשלח דבר';break;
 case 'team':trTeam=Number(v);trView='team';break;
 case 'appointments':trSwitch('scheduler');trFilter='scheduled';trNotice='תצוגת זימונים ששובצו';break;
 case 'searchPerson':trEmployeeQuery=tr$('trEmployeeSearch')?.value.trim()||'';break;
 case 'addPerson':{const name=trEmployeeQuery||tr$('trEmployeeSearch')?.value.trim();if(!name){trNotice='חפש עובד דוגמה לפני הוספה';break}if(trState.people.some(p=>p.name===name)){trNotice='העובד כבר קיים ברשימת הדוגמה';break}const date=tr$('trEmployeeDate')?.value||'2026-12-13';let before=trState.people.length;trState.people.push({name,team:Number(tr$('trEmployeeTeam')?.value||0),role:v,start:date.split('-').reverse().join('/'),progress:0,stage:0,expected:0,exam:'none'});trState.employeeAdded=true;trEmployeeQuery='';trFeedback('עובדים במערכת',before,trState.people.length,'עובד חדש שויך לתפקיד '+v);trNotice='עובד הדוגמה נוסף עם תפקיד ושיוך ✓'+(v==='נציג הכשרה'?' · מספר הנציגים במוקד: '+trPeople().length:'');break}
 }
 trRender();
}
function cancelTrain(){trToken++;hidePointer('tpointer');if(tr$('tplay'))tr$('tplay').textContent='▷ הפעל הדגמה'}
function trReset(){trResetData();tr$('trainApp').dataset.chapter='0';trRender();line('ttimeline',0);tr$('tstep').textContent='מסלול הכשרה אחד · ארבעה תפקידים';}
function trTarget(a,v){return Array.from(document.querySelectorAll('#trainApp [data-tr-act]')).find(e=>e.dataset.trAct===a&&(v===undefined||e.dataset.trVal===v))}
async function runTraining(){
 cancelTrain();trReset();let token=trToken;const ok=()=>token===trToken&&current===4;const wait=async ms=>{await sleep(ms);return ok()};
 const stage=(n,msg)=>{line('ttimeline',n);tr$('tstep').textContent=msg;tr$('trainApp').dataset.chapter=String(n)};
 const click=async(a,v)=>{const el=trTarget(a,v);if(!el)throw Error('Missing demo control: '+a+' '+v);const area=tr$('trContent');if(area.contains(el)&&area.scrollHeight>area.clientHeight){let r=area.getBoundingClientRect(),t=el.getBoundingClientRect();if(t.bottom>r.bottom-8)area.scrollTop+=t.bottom-r.bottom+15;else if(t.top<r.top+8)area.scrollTop-=r.top-t.top+15;await sleep(150)}if(!await point('tpointer',el,ok))return false;trAct(a,v||'');return ok()};
 const role=async(name,view)=>{if(!await point('tpointer',document.querySelector('[data-tr-role="'+name+'"]'),ok))return false;trSwitch(name,view);return wait(1150)};
 tr$('tplay').textContent='■ עצור הדגמה';
 stage(1,'נציג בהכשרה · נותרה הסמכת IPVPN אחת ומבחן עד רמה 1');if(!await wait(2300)||!await click('course','IPVPN')||!await wait(550)||!await click('material','')||!await wait(3100)||!await click('read','IPVPN')||!await wait(1000))return;
 stage(2,'השלמת פריט אחרון · הסמכת IPVPN הושלמה · נותר מבחן רמה 1');if(!await click('lesson','2')||!await click('material','')||!await wait(3400)||!await click('read','IPVPN')||!await wait(1200)||!await click('nav','home')||!await wait(650))return;
 stage(3,'כל ההסמכות הושלמו · בקשת מבחן רמה 1, ללא שינוי הרמה הנוכחית');if(!await click('exam','')||!await wait(1100)||!await click('examRequest','')||!await wait(1300))return;
 stage(4,'מתמיע ידע · בקשת המבחן החדשה נכנסת לתור ומועברת לשיבוץ');if(!await role('knowledge')||!await wait(2530)||!await click('selectReq','level1')||!await click('process','level1')||!await wait(1955)||!await click('forward','level1')||!await wait(2760))return;
 stage(5,'מתאם משמרות · בדיקת זמינות הנציג והמדריך למבחן');if(!await role('scheduler')||!await wait(1800)||!await click('importShifts','')||!await wait(1800)||!await click('checkSlot','level1')||!await wait(3910))return;
 stage(6,'תיאום מבחן · 16/12 בשעה 11:00 · חלון משותף של 60 דקות');if(!await click('schedule','level1')||!await wait(2990))return;
 stage(7,'אחמ״ש · תמונת מצב מעודכנת: פחות פערים, נציג נוסף ממתין למבחן');if(!await role('manager')||!await wait(6000)||!await click('team','0')||!await wait(3220))return;
 stage(8,'אחמ״ש · בקרה על השלבים וניהול בעלי תפקידים');if(!await click('nav','funnel')||!await wait(4200)||!await click('nav','people')||!await wait(2300))return;
 const input=tr$('trEmployeeSearch');if(input){if(!await point('tpointer',input,ok))return;input.value='';for(const ch of 'עובד הדגמה'){if(!ok())return;input.value+=ch;await sleep(55)}}
 if(!await click('searchPerson','')||!await wait(1800)||!await click('addPerson','נציג הכשרה')||!await wait(2300))return;
 stage(9,'סגירת מעגל · המבחן מופיע ביומן ובאזור האישי של הנציג');if(!await role('knowledge','calendar')||!await wait(4500)||!await role('agent','mytraining')||!await wait(5290))return;
 hidePointer('tpointer');tr$('tstep').textContent='✓ מלמידה עצמאית ועד זימון למבחן · ארבעה תפקידים, תהליך אחד';tr$('tplay').textContent='▷ הפעל שוב';
}
function startTraining(){return runTraining().catch(e=>{console.error('Training demo:',e);cancelTrain();tr$('tstep').textContent='ניתן להפעיל מחדש או להמשיך ידנית'})}
function initTraining(){
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>trFitScreen());observer.observe(tr$('trContent'));}else if(typeof window!=='undefined'){window.addEventListener('resize',trFitScreen);}
 tr$('trainApp').addEventListener('click',e=>{const role=e.target.closest('[data-tr-role]'),action=e.target.closest('[data-tr-act]');if(!role&&!action)return;cancelTrain();tr$('tstep').textContent='שליטה ידנית · תצוגת '+trRoles[role?role.dataset.trRole:trRole].name;if(role)trSwitch(role.dataset.trRole);if(action)trAct(action.dataset.trAct,action.dataset.trVal||'')});
 tr$('trainApp').addEventListener('input',e=>{if(e.target.matches('input,select'))cancelTrain()});
 tr$('tplay').addEventListener('click',()=>{if(tr$('tplay').textContent.includes('עצור')){cancelTrain();tr$('tstep').textContent='הדגמה נעצרה · אפשר להמשיך ידנית'}else startTraining()});
 trReset();
}
