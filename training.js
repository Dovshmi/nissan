/* V21 — Nissan training portal: local, fictional data; reference-driven role workflows. */
let trToken=0,trRole='agent',trView='home',trCourse='IPVPN',trFilter='pending',trSelected='vpn',trKnowledgeFilter='open',trTeam=-1,trEmployeeQuery='',trWeekOffset=0,trNotice='',trManual=false;
const trRoles={agent:{name:'נציג הכשרה',initial:'נ',icon:'user',label:'מסלול למידה אישי'},knowledge:{name:'מתמיע ידע',initial:'מ',icon:'book',label:'בקשות, הדרכות ותכנים'},scheduler:{name:'מתאם משמרות',initial:'ת',icon:'calendar',label:'שיבוץ ותיאום מול הסידור'},manager:{name:'אחמ״ש',initial:'א',icon:'chart',label:'בקרה וניהול הכשרות'}};
const trProducts=[['גיבוי סלולרי','phone'],['קמעונאי','cart'],['IPVPN','network'],['BIZNET','globe'],['תמסורת מטרו','layers']];
const trStages=['מוצרי ליבה','ומצלמות WiFi','ניטור ונתב שיחות','הרשאות','תקשוב'];
const trTeams=[{name:'צוות א׳'},{name:'צוות ב׳'},{name:'צוות ג׳'},{name:'צוות ד׳'}];
const trBasePeople=[
{name:'רוני',team:0,stage:0,progress:40,expected:60,exam:'none'},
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
const trSlots=[{day:'16/12',time:'11:00',end:'11:45',agent:true,trainer:true},{day:'17/12',time:'14:30',end:'15:15',agent:false,trainer:true},{day:'17/12',time:'10:00',end:'10:45',agent:true,trainer:false}];
let trState;
const tr$=id=>document.getElementById(id);
const trIcons={user:'<circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',book:'<path d="M4 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-4-3H4zM20 5h-4a3 3 0 0 0-3 3v12a4 4 0 0 1 4-3h3z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',chart:'<path d="M3 20h18M6 16v-5m6 5V7m6 9V3"/>',network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10.5 8-4 7m7-7 4 7M8 18h8"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',cart:'<path d="M2 3h3l3 12h11l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18"/>',layers:'<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',check:'<path d="m5 12 4 4L19 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',arrow:'<path d="M20 12H4m6-6-6 6 6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',alert:'<path d="m12 3 10 17H2zM12 9v4m0 3v1"/>',home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>'};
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
 trState={read:{'גיבוי סלולרי':true,'קמעונאי':true},requests:[{id:'vpn',name:'הדרכת IPVPN',person:'רוני',type:'הדרכה',team:'צוות א׳',status:'draft',duration:45,trainer:'מדריך א׳',day:'',time:'',note:'',already:false},{id:'umb',name:'הדרכת UMBRELLA',person:'דנה',type:'הדרכה',team:'צוות ב׳',status:'pending',duration:45,trainer:'לא נבחר',day:'',time:'',note:'',already:false},{id:'monitor',name:'הדרכת ניטור',person:'איתי',type:'הדרכה',team:'צוות ג׳',status:'pending',duration:60,trainer:'מדריך א׳',day:'',time:'',note:'',already:true},{id:'ai',name:'AI ניטור',person:'רוני',type:'הדרכה',team:'צוות א׳',status:'scheduled',duration:60,trainer:'מדריך ב׳',day:'17/12',time:'14:30',note:'',already:false}],people:trBasePeople.map(p=>({...p})),shifts:false,checked:false,slot:0,published:false,history:false,lesson:false,requestModal:false,employeeAdded:false,exam:false};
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
function trCourseProgress(name){return trState.read[name]?100:0}
function trDone(){return trProducts.filter(([n])=>trState.read[n]).length}
function trPercent(){return trDone()*20}
function trPeople(){return trState.people.filter(p=>p.role==='נציג הכשרה').map(p=>p.name==='רוני'?{...p,progress:trPercent(),exam:trState.exam?'waiting':p.exam}:p)}
function trAverage(a,fn){return a.length?Math.round(a.reduce((s,p)=>s+fn(p),0)/a.length*10)/10:0}
function trOverall(p){return (p.stage*100+p.progress)/5}
function trSummary(){let people=trPeople(),teams=trTeams.map((t,i)=>{let list=people.filter(p=>p.team===i);return {...t,list,size:list.length,progress:trAverage(list,trOverall),stages:trStages.map((_,j)=>list.filter(p=>p.stage===j).length)}});return {people,teams,progress:trAverage(people,trOverall),waiting:people.filter(p=>p.exam==='waiting'),passed:people.filter(p=>p.exam==='passed'),late:people.filter(p=>p.progress<p.expected),stageCounts:trStages.map((_,i)=>people.filter(p=>p.stage===i).length)}}
function trFocus(title,description,icon='check',extra=''){return '<div class="tr-focus"><span class="tr-focus-icon">'+trIcon(icon)+'</span><div><strong>'+title+'</strong><small>'+description+'</small></div>'+extra+'</div>'}
function trJourney(r){let steps=[['new','נשלחה'],['processing','בטיפול'],['pending','אצל המתאם'],['scheduled','נקבע מועד']],at=steps.findIndex(x=>x[0]===r.status);return '<div class="tr-journey">'+steps.map(([s,n],i)=>'<div class="'+(i===at?'current':i<at?'done':'')+'"><i>'+(i<at?trIcon('check'):i+1)+'</i><span>'+n+'</span></div>').join('')+'</div>'}
function trRow(r,selected=false){return '<button class="tr-queue-row '+(selected?'selected':'')+'" data-tr-act="selectReq" data-tr-val="'+r.id+'"><span class="tr-courseicon">'+trIcon('book')+'</span><div><b>'+trEsc(r.name)+'</b><small>'+trEsc(r.person)+' · '+r.team+' · '+r.duration+' דק׳</small></div>'+trStatus(r)+'</button>'}
function trLearner(){
 let total=trPercent(),count=trDone(),vpn=trFind('vpn');
 if(trView==='course'){
  const done=trCourseProgress(trCourse),title=trEsc(trCourse);
  return trHeader(title,'מוצרי ליבה / חומר לימוד',trBtn('חזרה לציר הזמן','nav','home','','arrow'))
   +'<div class="tr-course-overview"><span>התקדמות בקורס</span><b dir="ltr">'+done+'%</b>'+trBar(done)+'</div>'
   +'<div class="tr-columns tr-course-cols">'+trPanel('נושאים בקורס','<div class="tr-topic selected">'+trIcon('book')+'<div><b>מבוא והיכרות</b><small>1 פריט לימוד</small></div>'+(done?trIcon('check'):'')+'</div><div class="tr-topic locked">'+trIcon('lock')+'<div><b>יתר הנושאים</b><small>לפי תוכנית ההכשרה</small></div></div>')+trPanel('חוברת הלימוד','<div class="tr-pdf"><span class="tr-pdf-icon">PDF</span><div><b>'+title+' – חוברת לימוד</b><small>חומר לימוד לדוגמה · פריט 1 מתוך 1</small></div>'+trBtn('פתח חוברת','material','','','file')+'</div>'+(trState.lesson?'<div class="tr-document tr-reveal"><b>'+title+' · דוגמת חומר לימוד</b><div class="tr-doc-lines"><i></i><i></i><i></i></div><small>המחשת מסמך בלבד, ללא חומר פנימי</small></div>':'')+'<div class="tr-read-row"><span>'+(done?'1 מתוך 1 פריטים הושלמו':'0 מתוך 1 פריטים הושלמו')+'</span>'+trBtn(done?'קראתי ✓':'קראתי','read',trCourse,done?'success':'primary','check')+'</div>')+'</div>'
   +trFocus(done?'הקריאה נרשמה בכרטיס ההכשרה':'למידה עצמאית עם תיעוד','שלב מוצרי הליבה: '+count+' מתוך 5 מוצרים הושלמו · '+total+'%','book');
 }
 if(trView==='mytraining'){
  let req=trState.requests.filter(r=>r.person==='רוני'&&r.status!=='draft'),scheduled=req.filter(r=>r.status==='scheduled');
  return trHeader('ההדרכות שלי','מעקב אישי אחר בקשות ומועדים',trBtn('חזרה למסלול','nav','home','','arrow'))+
   (vpn.status==='scheduled'?'<div class="tr-success-hero tr-reveal"><div class="tr-success-icon">'+trIcon('check')+'</div><div><small>הבקשה שלך שובצה בהצלחה</small><h3>הדרכת IPVPN</h3><div class="tr-event-meta">'+trIcon('calendar')+' '+vpn.day+' · '+vpn.time+' · '+vpn.duration+' דקות</div></div>'+trPill('נקבע מועד','ok')+'</div>'+trJourney(vpn):'')
   +trPanel('ההדרכות והבקשות שלי · '+req.length,req.map(r=>'<div class="tr-item"><span class="tr-courseicon">'+trIcon('calendar')+'</span><div class="tr-item-copy"><b>'+trEsc(r.name)+'</b><small>'+(r.status==='scheduled'?r.day+' · '+r.time+' · '+r.duration+' דקות':'בקשה לטיפול · '+r.duration+' דקות')+'</small></div>'+trStatus(r)+'</div>').join('')||'<div class="tr-empty">אין עדיין בקשות</div>')
   +trFocus('ריכוז כל המועדים במקום אחד',scheduled.length+' הדרכות עם מועד · '+(req.length-scheduled.length)+' בקשות שטרם נקבע להן מועד','calendar');
 }
 const cards=trProducts.map(([name,ic])=>{let p=trCourseProgress(name);return '<div class="tr-course-card '+(name==='IPVPN'?'featured':'')+'"><div class="tr-course-top"><span class="tr-courseicon">'+trIcon(ic)+'</span><div><b>'+name+'</b><small>'+(p?'הושלם':'טרם הושלם')+'</small></div><strong class="tr-course-percent">'+p+'%</strong></div>'+trBar(p)+'<div class="tr-course-actions">'+trBtn('פתח','course',name,name==='IPVPN'?'primary':'')+trBtn('הדרכה','request',name,'','calendar')+'</div></div>'}).join('');
 return trHeader('רוני, צהריים טובים','נציג הכשרה · מסלול 12 חודשים',trBtn('ההדרכות שלי','nav','mytraining','','calendar'))
 +'<div class="tr-stage-strip">'+trStages.map((s,i)=>'<div class="'+(i===0?'active':'')+'"><i></i><span>'+(i?trIcon('lock'):'')+s+'</span></div>').join('')+'</div>'
 +'<div class="tr-learning-hero"><div class="tr-ring" style="--p:'+total+'%"><b>'+total+'%</b></div><div><small>שלב 1 מתוך 5 · חודשים 1–3</small><h3>מוצרי ליבה</h3><p>'+count+' מתוך 5 קורסים הושלמו</p></div>'+trBtn(trState.exam?'בקשה למבחן נשלחה':total===100?'מוכן למבחן':'מבחן לאחר 5/5 קורסים','exam','',total===100?'primary':'muted','lock')+'</div>'
 +'<div class="tr-course-grid">'+cards+'</div>'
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
function trManager(){
 let m=trSummary();
 if(trView==='people'){
  let matches=trState.people.filter(p=>!trEmployeeQuery||p.name.includes(trEmployeeQuery));
  return trHeader('ניהול נציגים ומנהלים','אחמ״ש · שיוך והרשאות להמחשה',trBtn('חזרה לתמונת מצב','nav','overview','','arrow'))
  +'<div class="tr-columns tr-admin-cols">'+trPanel('שיוך עובד והגדרת תפקיד','<div class="tr-detail"><label>1. חפש עובד בארגון</label><div class="tr-search-row"><input id="trEmployeeSearch" class="tr-input" placeholder="שם עובד לדוגמה" value="'+trEsc(trEmployeeQuery)+'">'+trBtn('חפש','searchPerson','','','search')+'</div><div class="tr-directory">'+(trState.employeeAdded?'✓ עובד דוגמה נוסף בהצלחה':trEmployeeQuery?'תוצאת דוגמה: '+trEsc(trEmployeeQuery):'חיפוש לדוגמה בספר הכתובות')+'</div><div class="tr-fields"><label>2. צוות<select id="trEmployeeTeam">'+trTeams.map((t,i)=>'<option value="'+i+'">'+t.name+'</option>').join('')+'</select></label><label>3. תחילת הכשרה<input type="date" id="trEmployeeDate" value="2026-12-13"></label></div><div class="tr-admin-buttons">'+trBtn('הוסף כנציג','addPerson','נציג הכשרה','primary','user')+trBtn('הוסף כמנהל צוות','addPerson','מנהל צוות')+trBtn('הוסף כמדריך','addPerson','מדריך')+trBtn('הגדר כמתמיע ידע','addPerson','מתמיע ידע')+'</div></div>')+trPanel('עובדים במערכת · '+trState.people.length,'<div class="tr-admin-list"><table class="tr-table"><thead><tr><th>עובד</th><th>צוות</th><th>תפקיד</th></tr></thead><tbody>'+matches.map(p=>'<tr><td><b>'+trEsc(p.name)+'</b></td><td>'+trTeams[p.team].name+'</td><td>'+trEsc(p.role)+'</td></tr>').join('')+'</tbody></table></div>')+'</div>';
 }
 if(trView==='team'&&trTeam>=0){const team=m.teams[trTeam];return trHeader(team.name+' · תמונת מצב','מעקב אחרי נציגים והפער מהצפי',trBtn('חזרה לכל הצוותים','nav','overview','','arrow'))+trPanel('התקדמות בשלב הנוכחי · '+team.size+' נציגים',team.list.map(p=>'<div class="tr-team-person"><span class="tr-courseicon">'+trIcon('user')+'</span><div><b>'+p.name+'</b><small>'+trStages[p.stage]+' · צפי '+p.expected+'%</small></div><div class="tr-person-progress">'+trBar(p.progress)+'<small>'+p.progress+'% בפועל</small></div>'+trPill(p.progress<p.expected?'באיחור':p.progress===p.expected?'בקצב':'מעל הצפי',p.progress<p.expected?'amber':'ok')+'</div>').join('')||'<div class="tr-empty">אין נציגים בצוות</div>')+trFocus('בקרה לפי ציר זמן',trTeam===0?'רוני השלים '+trDone()+' מתוך 5 מוצרי ליבה: '+trPercent()+'% מול צפי 60%.':team.list.filter(p=>p.progress<p.expected).length+' מתוך '+team.size+' נציגים מתחת לצפי בשלב הנוכחי.','chart');}
 if(trView==='funnel')return trHeader('התפלגות שלבי הכשרה','אחמ״ש · כל נציג נספר בשלב הנוכחי שלו',trBtn('חזרה לתמונת מצב','nav','overview','','arrow'))+trPanel('משפך שלבים · '+m.people.length+' נציגים','<div class="tr-funnel">'+trStages.map((t,i)=>'<div><span>'+t+'</span>'+trBar(m.people.length?m.stageCounts[i]/m.people.length*100:0)+'<b>'+m.stageCounts[i]+'</b></div>').join('')+'</div>')+trFocus('נתון מחושב מהנציגים','סכום כל השלבים שווה למספר הנציגים הפעילים במסלול.','chart');
 return trHeader('תמונת מצב הכשרה','אחמ״ש · בקרה רוחבית על המוקד',trBtn('ניהול נציגים','nav','people','','user')+trBtn('משפך שלבים','nav','funnel','','chart'))
 +'<div class="tr-metrics four">'+trMetric('התקדמות במסלול',m.progress+'%','blue','ממוצע כלל הנציגים')+trMetric('עברו מבחן החודש',m.passed.length,'ok')+trMetric('ממתינים למבחן',m.waiting.length,'purple')+trMetric('באיחור מול הצפי',m.late.length,'amber')+'</div>'
 +'<div class="tr-columns tr-manager-cols">'+trPanel('צוותים · '+m.teams.length,'<div class="tr-team-grid">'+m.teams.map((t,i)=>'<button class="tr-team-card" data-tr-act="team" data-tr-val="'+i+'"><div><b>'+t.name+'</b><strong>'+t.size+' <small>נציגים</small></strong></div>'+trBar(t.progress)+'<small>התקדמות במסלול · '+t.progress+'% '+trIcon('arrow')+'</small></button>').join('')+'</div>')+trPanel('דורש תשומת לב · '+m.late.length,m.late.map(p=>'<div class="tr-alert-row">'+trIcon('alert')+'<div><b>'+p.name+'</b><small>'+trStages[p.stage]+' · בפועל '+p.progress+'%, צפי '+p.expected+'%</small></div>'+trBtn('לצוות','team',String(p.team),'tiny')+'</div>').join('')||'<div class="tr-empty">כל הנציגים בקצב או מעל הצפי</div>')+'</div>'
 +trFocus('תמונת מצב אחת למוקד',m.people.length+' נציגים · '+m.teams.length+' צוותים · '+m.late.length+' נציגים מתחת לצפי בשלב הנוכחי','chart');
}
const trNavigation={agent:[['home','ציר זמן','home'],['course','מוצרי למידה','book'],['mytraining','ההדרכות שלי','calendar']],knowledge:[['work','בקשות הדרכה','book'],['calendar','יומן שבועי','calendar'],['coverage','כיסוי הכשרות','chart'],['history','היסטוריה','clock']],scheduler:[['assign','שיבוץ הדרכות','calendar'],['import','יבוא משמרות','file'],['published','סידור לפרסום','check']],manager:[['overview','תמונת מצב','chart'],['funnel','משפך שלבים','layers'],['people','ניהול נציגים','user']]};
function trRender(role=trRole,view=trView){
 trRole=role;trView=view;const info=trRoles[role];
 document.querySelectorAll('[data-tr-role]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trRole===role)));
 tr$('trName').textContent=info.name;tr$('trInitial').textContent=info.initial;
 tr$('trNavItems').innerHTML=trNavigation[role].map(([v,n,i])=>'<button class="tr-nav-item '+(v===view?'selected':'')+'" data-tr-act="nav" data-tr-val="'+v+'">'+trIcon(i)+'<span>'+n+'</span></button>').join('');
 tr$('trContent').scrollTop=0;tr$('trContent').innerHTML='<div class="tr-screen tr-fade">'+(role==='agent'?trLearner():role==='knowledge'?trKnowledge():role==='scheduler'?trScheduler():trManager())+'</div>';
 tr$('trNotice').textContent=trNotice||info.label;
 tr$('trainApp').dataset.role=role;
}
function trSwitch(role){trState.requestModal=false;trNotice='';trState.checked=false;trRole=role;trView={agent:'home',knowledge:'work',scheduler:'assign',manager:'overview'}[role];if(role==='scheduler')trFilter='pending';trRender()}
function trAct(a,v=''){
 const r=trFind(v);trNotice='';
 switch(a){
 case 'nav':
  if(trRole==='scheduler'&&v==='import'){trAct('importShifts');return}
  if(trRole==='scheduler'&&v==='published'){trAct('publish');return}
  if(trRole==='agent'&&v==='course'){trCourse='IPVPN';trState.lesson=false;}
  trView=v;break;
 case 'course':trCourse=v;trView='course';trState.lesson=false;break;
 case 'material':trState.lesson=!trState.lesson;break;
 case 'read':trState.read[v]=!trState.read[v];trNotice=trState.read[v]?'התקדמות נשמרה בהדגמה ✓':'סימון הקריאה בוטל';break;
 case 'request':trCourse=v;trState.requestModal=true;break;
 case 'closeRequest':trState.requestModal=false;break;
 case 'sendRequest':{let req=trFind('vpn');if(trCourse!=='IPVPN'||req.status!=='draft'){req={...trFind('vpn'),id:'req'+trState.requests.length,name:'הדרכת '+trCourse};trState.requests.push(req)}req.status='new';req.duration=trCourse==='IPVPN'?45:60;req.note=tr$('trRequestNote')?.value||'';trSelected=req.id;trState.requestModal=false;trNotice='בקשה נשלחה למתמיע ידע ✓';break}
 case 'exam':if(trProducts.every(([n])=>trState.read[n])){trState.exam=true;trNotice='בקשת מבחן נשלחה בהדגמה'}else trNotice='בקשת מבחן נפתחת לאחר השלמת כל מוצרי הליבה';break;
 case 'newReq':trState.requestModal=true;break;
 case 'createReq':{const n=tr$('trRequestNote')?.value?.trim()||'רענון מקצועי';const req={...trFind('vpn'),id:'req'+trState.requests.length,name:n,status:'new',person:'נציג דוגמה'};trState.requests.push(req);trSelected=req.id;trState.requestModal=false;trNotice='בקשה נוספה לתור';break}
 case 'selectReq':trSelected=v;trState.checked=false;if(trRole==='knowledge'&&trView==='calendar'){trView='work';trKnowledgeFilter='all'}break;
 case 'knowledgeFilter':trKnowledgeFilter=v;break;
 case 'week':trWeekOffset=v==='0'?0:Math.max(-1,Math.min(1,trWeekOffset+Number(v)));break;
 case 'process':if(r){if(r.status!=='new')break;r.status='processing';trSelected=r.id;trNotice='הבקשה בטיפול מתמיע הידע'}break;
 case 'forward':if(r){if(r.status!=='processing')break;r.status='pending';trSelected=r.id;trNotice='ההדרכה הועברה למתאם המשמרות ✓'}break;
 case 'filter':trFilter=v;trState.checked=false;break;
 case 'importShifts':trState.shifts=true;trNotice='סידור משמרות לדוגמה נטען · אין יבוא אמיתי';break;
 case 'checkSlot':if(!trState.shifts){trNotice='טען סידור משמרות לפני בדיקת זמינות';break}trState.checked=true;trState.slot=trAvailableSlots(r).findIndex(s=>s.agent&&s.trainer);trNotice=trState.slot>=0?'נמצא חלון משותף מתאים':'לא נמצא חלון זמין';break;
 case 'slot':if(trAvailableSlots(trFind(trSelected))[Number(v)]?.agent&&trAvailableSlots(trFind(trSelected))[Number(v)]?.trainer)trState.slot=Number(v);break;
 case 'schedule':if(r&&r.status==='pending'){if(!trState.checked){trNotice='בצע בדיקת זמינות לפני שיבוץ';break}r.status='scheduled';const slot=trAvailableSlots(r)[trState.slot];if(!slot||!slot.agent||!slot.trainer){r.status='pending';trNotice='אין חלון מתאים לשיבוץ';break}r.day=slot.day;r.time=slot.time;r.schedulingNote=tr$('trSchedNote')?.value||'';trFilter='scheduled';trState.checked=false;trNotice='מועד נקבע · '+r.day+' '+r.time+' ✓'}break;
 case 'reject':if(r&&r.status==='pending'){r.status='rejected';trFilter='rejected';trNotice='הבקשה סומנה כלא שובצה'}break;
 case 'publish':trState.published=true;trNotice='סידור דוגמה הוכן לפרסום · לא נשלח דבר';break;
 case 'team':trTeam=Number(v);trView='team';break;
 case 'appointments':trSwitch('scheduler');trFilter='scheduled';trNotice='תצוגת זימונים ששובצו';break;
 case 'searchPerson':trEmployeeQuery=tr$('trEmployeeSearch')?.value.trim()||'';break;
 case 'addPerson':{const name=trEmployeeQuery||tr$('trEmployeeSearch')?.value.trim();if(!name){trNotice='חפש עובד דוגמה לפני הוספה';break}if(trState.people.some(p=>p.name===name)){trNotice='העובד כבר קיים ברשימת הדוגמה';break}const date=tr$('trEmployeeDate')?.value||'2026-12-13';trState.people.push({name,team:Number(tr$('trEmployeeTeam')?.value||0),role:v,start:date.split('-').reverse().join('/'),progress:0,stage:0,expected:0,exam:'none'});trState.employeeAdded=true;trEmployeeQuery='';trNotice='עובד הדוגמה נוסף עם תפקיד ושיוך ✓'+(v==='נציג הכשרה'?' · מספר הנציגים במוקד: '+trPeople().length:'');break}
 }
 trRender();
}
function cancelTrain(){trToken++;hidePointer('tpointer');if(tr$('tplay'))tr$('tplay').textContent='▷ הפעל הדגמה'}
function trReset(){trResetData();tr$('trainApp').dataset.chapter='0';trRender();line('ttimeline',0);tr$('tstep').textContent='מסלול הכשרה אחד · ארבעה תפקידים';}
function trTarget(a,v){return Array.from(document.querySelectorAll('#trainApp [data-tr-act]')).find(e=>e.dataset.trAct===a&&(v===undefined||e.dataset.trVal===v))}
async function runTraining(){
 cancelTrain();trReset();let token=trToken;const ok=()=>token===trToken&&current===2;const wait=async ms=>{await sleep(ms);return ok()};
 const stage=(n,msg)=>{line('ttimeline',n);tr$('tstep').textContent=msg;tr$('trainApp').dataset.chapter=String(n)};
 const click=async(a,v)=>{const el=trTarget(a,v);if(!el)throw Error('Missing demo control: '+a+' '+v);const area=tr$('trContent');if(area.contains(el)&&area.scrollHeight>area.clientHeight){let r=area.getBoundingClientRect(),t=el.getBoundingClientRect();if(t.bottom>r.bottom-8)area.scrollTop+=t.bottom-r.bottom+15;else if(t.top<r.top+8)area.scrollTop-=r.top-t.top+15}if(!await point('tpointer',el,ok))return false;trAct(a,v||'');return ok()};
 const role=async(name)=>{if(!await point('tpointer',document.querySelector('[data-tr-role="'+name+'"]'),ok))return false;trSwitch(name);return wait(850)};
 tr$('tplay').textContent='■ עצור הדגמה';
 stage(1,'נציג הכשרה · רוני השלים 2 מתוך 5 מוצרי ליבה');if(!await wait(2300))return;
 if(!await click('course','IPVPN')||!await wait(800)||!await click('material','')||!await wait(950))return;
 stage(2,'למידה · סימון קריאה מעדכן את השלב מ־40% ל־60%');if(!await click('read','IPVPN')||!await wait(1800)||!await click('nav','home')||!await wait(1200))return;
 stage(3,'בקשת הדרכה · רוני מבקש תרגול מקצועי ב־IPVPN');if(!await click('request','IPVPN')||!await wait(900))return;
 const note=tr$('trRequestNote');if(note)note.value='תרגול מעשי לאחר קריאת החוברת';
 if(!await click('sendRequest','')||!await wait(1000))return;
 stage(4,'מתמיע ידע · הבקשה מופיעה בתור החדש');if(!await role('knowledge')||!await wait(1700)||!await click('selectReq','vpn')||!await wait(500))return;
 if(!await click('process','vpn')||!await wait(950))return;
 stage(5,'מתמיע ידע · העברת בקשה למתאם + תמונת כיסוי');if(!await click('forward','vpn')||!await wait(1300)||!await click('nav','coverage')||!await wait(1600))return;
 if(!await click('nav','work')||!await wait(450))return;
 stage(6,'מתאם משמרות · 3 בקשות ממתינות, כולל IPVPN');if(!await role('scheduler')||!await wait(1200)||!await click('importShifts','')||!await wait(650)||!await click('selectReq','vpn'))return;
 stage(7,'בדיקת זמינות · חלון אחד מתוך שלושה מתאים לשני הצדדים');if(!await click('checkSlot','vpn')||!await wait(2300)||!await click('schedule','vpn')||!await wait(1500))return;
 stage(8,'שיבוץ · נקבע מועד 16/12 בשעה 11:00, והבקשה יצאה מהתור');if(!await click('publish','')||!await wait(1200))return;
 stage(9,'אחמ״ש · 12 נציגים, 4 צוותים, 2 נציגים מתחת לצפי');if(!await role('manager')||!await wait(2100)||!await click('nav','funnel')||!await wait(1500)||!await click('nav','overview')||!await wait(450))return;
 stage(10,'בקרה · רוני הגיע לצפי 60% והסיר פער אחד מהדוח');if(!await click('team','0')||!await wait(2200)||!await click('nav','overview')||!await wait(500))return;
 stage(11,'ניהול עובדים · שיוך נציג חדש לצוות והגדרת תפקיד');if(!await click('nav','people')||!await wait(1500))return;
 const input=tr$('trEmployeeSearch');if(input){if(!await point('tpointer',input,ok))return;input.value='';for(const ch of 'עובד הדגמה'){if(!ok())return;input.value+=ch;await sleep(65)}}
 if(!await click('searchPerson','')||!await wait(700)||!await click('addPerson','נציג הכשרה')||!await wait(1600))return;
 stage(12,'סגירת מעגל · המועד מופיע ביומן מתמיע הידע ואצל רוני');if(!await role('knowledge')||!await click('nav','calendar')||!await wait(1800)||!await role('agent')||!await click('nav','mytraining')||!await wait(2600))return;
 hidePointer('tpointer');tr$('tstep').textContent='✓ תהליך אחד · ארבעה תפקידים · אותה בקשה ואותם נתונים';tr$('tplay').textContent='▷ הפעל שוב';
}
function startTraining(){return runTraining().catch(e=>{console.error('Training demo:',e);cancelTrain();tr$('tstep').textContent='ניתן להפעיל מחדש או להמשיך ידנית'})}
function initTraining(){
 tr$('trainApp').addEventListener('click',e=>{const role=e.target.closest('[data-tr-role]'),action=e.target.closest('[data-tr-act]');if(!role&&!action)return;cancelTrain();tr$('tstep').textContent='שליטה ידנית · תצוגת '+trRoles[role?role.dataset.trRole:trRole].name;if(role)trSwitch(role.dataset.trRole);if(action)trAct(action.dataset.trAct,action.dataset.trVal||'')});
 tr$('trainApp').addEventListener('input',e=>{if(e.target.matches('input,select'))cancelTrain()});
 tr$('tplay').addEventListener('click',()=>{if(tr$('tplay').textContent.includes('עצור')){cancelTrain();tr$('tstep').textContent='הדגמה נעצרה · אפשר להמשיך ידנית'}else startTraining()});
 trReset();
}
