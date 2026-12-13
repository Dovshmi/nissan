/* V21 — Nissan training portal: local, fictional data; reference-driven role workflows. */
let trToken=0,trRole='agent',trView='home',trCourse='IPVPN',trFilter='pending',trSelected='vpn',trKnowledgeFilter='open',trTeam=-1,trEmployeeQuery='',trWeekOffset=0,trNotice='',trManual=false;
const trRoles={agent:{name:'נציג הכשרה',initial:'נ',icon:'user',label:'מסלול למידה אישי'},knowledge:{name:'מתמיע ידע',initial:'מ',icon:'book',label:'בקשות, הדרכות ותכנים'},scheduler:{name:'מתאם משמרות',initial:'ת',icon:'calendar',label:'שיבוץ ותיאום מול הסידור'},manager:{name:'אחמ״ש',initial:'א',icon:'chart',label:'בקרה וניהול הכשרות'}};
const trProducts=[['גיבוי סלולרי','phone'],['קמעונאי','cart'],['IPVPN','network'],['BIZNET','globe'],['תמסורת מטרו','layers']];
const trStages=['מוצרי ליבה','ומצלמות WiFi','ניטור ונתב שיחות','הרשאות','תקשוב'];
const trTeams=[{name:'צוות א׳',size:10,progress:64,stages:[3,3,2,1,1]},{name:'צוות ב׳',size:9,progress:48,stages:[4,2,2,1,0]},{name:'צוות ג׳',size:12,progress:72,stages:[2,3,3,2,2]},{name:'צוות ד׳',size:9,progress:38,stages:[5,2,1,1,0]}];
const trBasePeople=[{name:'רוני',team:0,role:'נציג הכשרה',start:'24/11/2026',progress:20},{name:'דנה',team:0,role:'נציג הכשרה',start:'01/11/2026',progress:60},{name:'איתי',team:1,role:'נציג הכשרה',start:'10/10/2026',progress:80},{name:'נועה',team:2,role:'נציג הכשרה',start:'15/11/2026',progress:40},{name:'עדי',team:3,role:'מתמיע ידע',start:'01/09/2026',progress:100}];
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
 trState={read:{},requests:[{id:'vpn',name:'הדרכת IPVPN',person:'רוני',type:'הדרכה',team:'צוות א׳',status:'draft',duration:45,trainer:'לא נבחר',day:'17/12',time:'14:30',note:'',already:false},{id:'umb',name:'הדרכת UMBRELLA',person:'דנה',type:'הדרכה',team:'צוות ב׳',status:'pending',duration:45,trainer:'לא נבחר',day:'17/12',time:'11:00',note:'',already:false},{id:'monitor',name:'הדרכת ניטור',person:'איתי',type:'הדרכה',team:'צוות ג׳',status:'pending',duration:60,trainer:'מדריך א׳',day:'16/12',time:'10:00',note:'',already:true},{id:'ai',name:'AI ניטור',person:'רוני',type:'הדרכה',team:'צוות א׳',status:'scheduled',duration:60,trainer:'מדריך ב׳',day:'17/12',time:'14:30',note:'',already:false}],people:trBasePeople.map(p=>({...p})),shifts:false,checked:false,published:false,history:false,lesson:false,requestModal:false,employeeAdded:false,exam:false};
 trRole='agent';trView='home';trCourse='IPVPN';trFilter='pending';trSelected='vpn';trKnowledgeFilter='open';trTeam=-1;trEmployeeQuery='';trWeekOffset=0;trNotice='';trManual=false;
}
function trFind(id){return trState.requests.find(r=>r.id===id)}
function trCount(status){return trState.requests.filter(r=>r.status===status).length}
function trCourseProgress(name){return trState.read[name]?100:0}
function trLearner(){
 const total=Math.round(Object.keys(trState.read).filter(k=>trState.read[k]).length/5*100);
 if(trView==='course'){
  const done=trCourseProgress(trCourse),title=trEsc(trCourse);
  return trHeader(title,'שלב 1 · מוצרי ליבה',trBtn('חזרה לציר הזמן','nav','home','','arrow'))
   +'<div class="tr-course-overview"><span>התקדמות בקורס</span><b dir="ltr">'+done+'%</b>'+trBar(done)+'</div>'
   +'<div class="tr-columns tr-course-cols">'+trPanel('נושאים בקורס','<div class="tr-topic selected">'+trIcon('book')+'<div><b>מבוא והיכרות</b><small>1 פריט לימוד</small></div>'+(done?trIcon('check'):'')+'</div><div class="tr-topic locked">'+trIcon('lock')+'<div><b>נושאים נוספים</b><small>בהתאם לתוכנית הקורס</small></div></div>')+trPanel('חומרי הלימוד','<div class="tr-pdf"><span class="tr-pdf-icon">PDF</span><div><b>'+title+' – חוברת לימוד</b><small>חומר לימוד לדוגמה</small></div>'+trBtn('פתיחת חומר','material','','','file')+'</div>'+(trState.lesson?'<div class="tr-document"><b>חוברת לימוד · '+title+'</b><p>המחשת תצוגת מסמך, תוכן לימוד ומעקב אחר קריאה. אין כאן חומר בזק פנימי.</p></div>':'')+'<div class="tr-read-row"><span>'+(done?'1 מתוך 1 פריטים הושלמו':'0 מתוך 1 פריטים הושלמו')+'</span>'+trBtn(done?'קראתי ✓':'קראתי','read',trCourse,done?'success':'primary','check')+'</div>')+'</div>';
 }
 if(trView==='mytraining'){
  const req=trState.requests.filter(r=>r.person==='רוני'&&!['complete','draft'].includes(r.status));
  return trHeader('ההדרכות שלי','בקשות ומועדים אישיים',trBtn('חזרה למסלול','nav','home','','arrow'))+trPanel('בקשות והדרכות · '+req.length,req.map(r=>'<div class="tr-item"><span class="tr-courseicon">'+trIcon('calendar')+'</span><div class="tr-item-copy"><b>'+r.name+'</b><small>'+(r.status==='scheduled'?r.day+' · '+r.time+' · נקבע מועד':'משך '+r.duration+' דק׳ · בקשת הדרכה')+'</small></div>'+trStatus(r)+'</div>').join(''));
 }
 let cards=trProducts.map(([name,ic])=>'<div class="tr-course-card"><div class="tr-course-top"><span class="tr-courseicon">'+trIcon(ic)+'</span><div><b>'+name+'</b><small>פריטי לימוד · '+trCourseProgress(name)+'%</small></div></div>'+trBar(trCourseProgress(name))+'<div class="tr-course-actions">'+trBtn('פתח','course',name,'primary')+trBtn('הדרכה','request',name,'','calendar')+'</div></div>').join('');
 return trHeader('רוני, צהריים טובים','נציג הכשרה · מסלול 12 חודשים',trPill('שלב 1 מתוך 5'))
  +'<div class="tr-stage-strip">'+trStages.map((s,i)=>'<div class="'+(i===0?'active':'')+'"><i></i><span>'+(i?trIcon('lock'):'')+s+'</span></div>').join('')+'</div>'
  +'<div class="tr-stage-head"><div><b>מוצרי ליבה</b><small>שלב 1 · חודשים 1–3 · '+total+'% הושלם</small></div><div class="tr-actions">'+trPill('5 קורסים')+trBtn(trState.exam?'בקשה למבחן נשלחה':total===100?'מוכן למבחן':'מוכן למבחן · '+total+'%','exam','',''+(total===100?'primary':'muted'))+'</div></div>'
  +'<div class="tr-course-grid">'+cards+'</div>'
  +'<div class="tr-learner-foot">'+trPanel('ההדרכות שלי', '<div class="tr-mini-event"><span class="tr-courseicon">'+trIcon('calendar')+'</span><div><b>AI ניטור</b><small>ה׳ 17/12 · 14:30</small></div>'+trPill('נקבע מועד','purple')+'</div>',trBtn('כל ההדרכות','nav','mytraining','tiny'))+'<div class="tr-overall"><div class="tr-ring" style="--p:'+total+'%"><b>'+total+'%</b></div><div><strong>התקדמות בשלב</strong><small>עדכון עם השלמת חומר לימוד</small></div></div></div>'
  +(trState.requestModal?'<div class="tr-modal"><div class="tr-modal-card"><span class="tr-courseicon">'+trIcon('calendar')+'</span><h3>בקשת הדרכה · '+trEsc(trCourse)+'</h3><p>הבקשה תועבר למתמיע ידע לטיפול ותיאום.</p><label>הערה לבקשה</label><input class="tr-input" id="trRequestNote" placeholder="הערה אופציונלית" maxlength="100"><div class="tr-actions">'+trBtn('שליחת בקשה','sendRequest','','primary','check')+trBtn('ביטול','closeRequest')+'</div></div></div>':'');
}
function trWeek(){
 const days=['א׳','ב׳','ג׳','ד׳','ה׳'];const names=[['אלון · 08:00','דור · 11:00'],['דנה · 08:00','עדי · 10:00'],['נועה · 08:00'],['איתי · 10:00','רון · 14:00'],['AI ניטור · 14:30']];
 return '<div class="tr-week">'+days.map((d,i)=>'<div class="tr-day '+(i===0?'today':'')+'"><b>'+d+' '+(13+i+7*trWeekOffset)+'/12</b>'+(trWeekOffset===0?names[i].map((n,j)=>'<button class="tr-event '+(i===4?'amber':'')+'" data-tr-act="selectReq" data-tr-val="'+(i===4?'ai':'monitor')+'">'+n+'</button>').join(''):'')+(i===4&&trFind('vpn')?.status==='scheduled'&&trWeekOffset===0?'<button class="tr-event teal" data-tr-act="selectReq" data-tr-val="vpn">IPVPN · '+trFind('vpn').time+'</button>':'')+'</div>').join('')+'</div>';
}
function trHeatmap(){
 const topics=['BWIFI','BCAM','ניטור','נתב שיחות','SMS','WhatsApp','תקשוב','רדיו','SDWAN'];
 return '<div class="tr-heat"><table><thead><tr><th>צוות</th>'+topics.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+trTeams.map((t,i)=>'<tr><th>'+t.name+'</th>'+topics.map((_,j)=>{let n=Math.max(0,Math.min(100,t.progress+((j*17+i*13)%45)-26));return '<td style="--h:'+n+'">'+n+'%</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
function trKnowledge(){
 let rows=trState.requests.filter(r=>r.status!=='draft'&&(trKnowledgeFilter==='all'||!['complete','rejected'].includes(r.status))),req=rows.find(r=>r.id===trSelected)||rows[0];
 if(trView==='history')return trHeader('היסטוריית הדרכות','מתמיע ידע · תיעוד בקשות ומועדים',trBtn('חזרה למרחב','nav','work','','arrow'))+trPanel('בקשות שנקבעו או הסתיימו',trState.requests.filter(r=>['scheduled','complete','rejected'].includes(r.status)).map(r=>'<div class="tr-item"><span class="tr-courseicon">'+trIcon('clock')+'</span><div class="tr-item-copy"><b>'+r.name+'</b><small>'+r.person+' · '+r.day+' · '+r.time+'</small></div>'+trStatus(r)+'</div>').join('')||'<div class="tr-empty">אין רשומות</div>');
 let actions=trBtn('היסטוריית הדרכות','nav','history','','clock')+trBtn('בקשה חדשה','newReq','','primary','plus');
 return trHeader('הדרכות והכשרות','מתמיע ידע · בקשות, יומן וכיסוי הכשרות',actions)
  +'<div class="tr-metrics four">'+trMetric('בקשות חדשות',trCount('new'))+trMetric('בטיפול · אצל המתאם',trCount('processing')+' · '+trCount('pending'),'amber')+trMetric('הדרכות בשבוע המוצג',trCount('scheduled'),'purple')+trMetric('מבחנים · הזנת ציון',trState.exam?1:0,'teal')+'</div>'
  +'<div class="tr-columns tr-knowledge-grid"><div>'+trPanel('השבוע · 13–17/12',trWeek(),'<div class="tr-actions">'+trBtn('‹','week','-1','tiny')+trBtn('היום','week','0','tiny')+trBtn('›','week','1','tiny')+'</div>')+trPanel('דורש פעולה · '+rows.length,'<div class="tr-queue">'+rows.map(r=>'<button class="tr-queue-row '+(r.id===req.id?'selected':'')+'" data-tr-act="selectReq" data-tr-val="'+r.id+'"><span class="tr-status-dot '+r.status+'"></span><div><b>'+r.name+'</b><small>'+r.person+' · '+r.team+'</small></div>'+trStatus(r)+'</button>').join('')+'</div>','<div class="tr-actions">'+trBtn('פתוחות','knowledgeFilter','open','tiny '+(trKnowledgeFilter==='open'?'active':''))+trBtn('הכל','knowledgeFilter','all','tiny '+(trKnowledgeFilter==='all'?'active':''))+'</div>')+'</div>'
  +'<div>'+trPanel('פרטי בקשה','<div class="tr-detail"><div class="tr-detail-head"><span class="tr-courseicon">'+trIcon('book')+'</span><div><b>'+req.name+'</b><small>'+req.person+' · '+req.team+' · '+req.duration+' דק׳</small></div>'+trStatus(req)+'</div><div class="tr-fields"><label>סוג בקשה<b>'+req.type+'</b></label><label>מדריך<b>'+req.trainer+'</b></label></div>'+(req.status==='new'?trBtn('התחל טיפול','process',req.id,'primary','check'):req.status==='processing'?trBtn('העבר הדרכה למתאם','forward',req.id,'primary','arrow'):'<div class="tr-inline-note">'+(req.status==='scheduled'?'מועד נקבע · '+req.day+' '+req.time:'הבקשה מתועדת במערכת')+'</div>')+'</div>')+trPanel('כיסוי הכשרות לפי צוות',trHeatmap())+'</div></div>'
  +(trState.requestModal?'<div class="tr-modal"><div class="tr-modal-card"><h3>בקשה חדשה להדרכה</h3><label>נושא</label><input id="trRequestNote" class="tr-input" placeholder="שם הדרכה לדוגמה" value="רענון מקצועי"><div class="tr-actions">'+trBtn('יצירת בקשה','createReq','','primary')+trBtn('ביטול','closeRequest')+'</div></div></div>':'');
}
function trScheduler(){
 let rows=trState.requests.filter(r=>r.status===trFilter),req=rows.find(r=>r.id===trSelected)||rows[0];
 const head=trHeader('שיבוץ הדרכות','מתאם משמרות · ניהול תיאום מול סידור העבודה',trBtn('יבוא משמרות','importShifts','','','calendar')+trBtn('יבוא סידור לפרסום','publish','','primary','file'));
 return head+'<div class="tr-metrics four">'+trMetric('ממתינות לשיבוץ',trCount('pending'))+trMetric('נציגים ממתינים',trCount('pending'))+trMetric('שובצו השבוע',trCount('scheduled'),'teal')+trMetric('לא שובצו',trCount('rejected'),'red')+'</div>'
  +'<div class="tr-filterbar">'+[['pending','ממתינים לשיבוץ'],['scheduled','שובצו'],['rejected','לא שובצו']].map(([k,n])=>trBtn(n+' · '+trCount(k),'filter',k,trFilter===k?'active':'')).join('')+(trState.shifts?trPill('סידור דוגמה נטען','ok'):'')+(trState.published?trPill('סידור דוגמה פורסם','ok'):'')+'</div>'
  +'<div class="tr-columns tr-sched-cols">'+trPanel('בקשות הדרכה',rows.map(r=>'<button class="tr-queue-row '+(req&&r.id===req.id?'selected':'')+'" data-tr-act="selectReq" data-tr-val="'+r.id+'"><div><b>'+r.name+'</b><small>'+r.person+' · '+r.trainer+' · '+r.duration+' דק׳</small>'+(r.already?trPill('כבר עבר הדרכה','amber'):'')+'</div>'+trStatus(r)+'</button>').join('')||'<div class="tr-empty">אין בקשות בקטגוריה זו</div>')
  +trPanel(req?req.name:'פרטי שיבוץ',req?'<div class="tr-detail"><div class="tr-detail-head"><span class="tr-courseicon">'+trIcon('calendar')+'</span><div><b>'+req.person+'</b><small>'+req.team+' · '+req.duration+' דק׳ · '+req.trainer+'</small></div>'+trStatus(req)+'</div>'
  +(req.status==='pending'?'<div class="tr-checkline">'+trIcon('clock')+'<span>מתי אפשר לשבץ?</span>'+trBtn('בדיקה','checkSlot',req.id,'tiny '+(trState.checked?'success':''))+'</div>'+(trState.checked?'<div class="tr-slot"><b>חלון זמין בסידור לדוגמה</b><div class="tr-fields"><label>יום<select id="trDay"><option>17/12</option><option>16/12</option><option>14/12</option></select></label><label>שעה<select id="trTime"><option>14:30</option><option>11:00</option><option>10:00</option></select></label></div></div>':'')+'<div class="tr-inline-note">משתתפים · 1 · '+req.person+'</div><input id="trSchedNote" class="tr-input" placeholder="הערה למתמיע (לא חובה)"><div class="tr-actions">'+trBtn('שובץ','schedule',req.id,'success','check')+trBtn('לא שובץ','reject',req.id,'danger')+'</div>':'<div class="tr-inline-note">'+(req.status==='scheduled'?'נקבע מועד: '+req.day+' · '+req.time:'לא שובץ · ניתן לצפות בפרטי הבקשה')+'</div>')+'</div>':'<div class="tr-empty">בחר בקשה מהרשימה</div>')+'</div>';
}
function trManager(){
 if(trView==='people'){
  let matches=trState.people.filter(p=>p.name.includes(trEmployeeQuery));
  return trHeader('ניהול נציגים ומנהלים','אחמ״ש · תצוגת ניהול מוקד להמחשה',trBtn('חזרה לתמונת מצב','nav','overview','','arrow'))
  +'<div class="tr-columns tr-admin-cols">'+trPanel('שיוך עובד והגדרת תפקיד','<div class="tr-detail"><label>1. חפש עובד בארגון</label><div class="tr-actions"><input id="trEmployeeSearch" class="tr-input" placeholder="שם עובד לדוגמה" value="'+trEsc(trEmployeeQuery)+'">'+trBtn('חפש','searchPerson','','','search')+'</div><div class="tr-directory">'+(trState.employeeAdded?'✓ עובד דוגמה נוסף בהצלחה':trEmployeeQuery?'תוצאת דוגמה: '+trEsc(trEmployeeQuery):'הקלד שם כדי לדמות בחירה מספר הכתובות')+'</div><label>2. שיוך מנהל / צוות<select id="trEmployeeTeam"><option value="0">צוות א׳</option><option value="1">צוות ב׳</option><option value="2">צוות ג׳</option><option value="3">צוות ד׳</option></select></label><label>3. תאריך התחלת הכשרה<input type="date" id="trEmployeeDate" value="2026-12-13"></label><div class="tr-admin-buttons">'+trBtn('הוסף כנציג','addPerson','נציג הכשרה','primary')+trBtn('הוסף כמנהל צוות','addPerson','מנהל צוות')+trBtn('הוסף כמדריך','addPerson','מדריך')+trBtn('הגדר כמתמיע ידע','addPerson','מתמיע ידע')+'</div></div>')+trPanel('נציגים במערכת · '+trState.people.length,'<div class="tr-admin-list"><table class="tr-table"><thead><tr><th>נציג</th><th>צוות</th><th>תפקיד</th><th>סטטוס</th></tr></thead><tbody>'+matches.map(p=>'<tr><td><b>'+trEsc(p.name)+'</b><small>'+p.start+'</small></td><td>'+trTeams[p.team].name+'</td><td>'+trEsc(p.role)+'</td><td>'+trPill('פעיל','ok')+'</td></tr>').join('')+'</tbody></table></div>')+'</div>';
 }
 if(trView==='team'&&trTeam>=0){const team=trTeams[trTeam];return trHeader(team.name+' · תמונת מצב','מעקב הכשרה לפי נציג',trBtn('חזרה לכל הצוותים','nav','overview','','arrow'))+trPanel('התקדמות נציגים',trState.people.filter(p=>p.team===trTeam).map(p=>'<div class="tr-item"><span class="tr-courseicon">'+trIcon('user')+'</span><div class="tr-item-copy"><b>'+trEsc(p.name)+'</b><small>'+p.role+' · '+p.start+'</small>'+trBar(p.name==='רוני'&&trState.read.IPVPN?Math.max(40,p.progress):p.progress)+'</div>'+trPill((p.name==='רוני'&&trState.read.IPVPN?Math.max(40,p.progress):p.progress)+'%')+'</div>').join('')||'<div class="tr-empty">אין נציגי דוגמה בצוות זה</div>');}
 return trHeader('תמונת מצב הכשרה','אחמ״ש · בקרה רוחבית על המוקד',trBtn('ניהול נציגים','nav','people','','user')+trBtn('זימוני הדרכה','appointments','','primary','calendar'))
 +'<div class="tr-metrics four">'+trMetric('קצב המוקד','56%','teal','צפי 60%')+trMetric('עברו מבחן החודש','4','ok')+trMetric('ממתינים למבחן',trState.exam?'3':'2','blue')+trMetric('באיחור מציר הזמן','3','amber')+'</div>'
 +'<div class="tr-columns tr-manager-cols"><div>'+trPanel('צוותים · 4','<div class="tr-team-grid">'+trTeams.map((t,i)=>'<button class="tr-team-card" data-tr-act="team" data-tr-val="'+i+'"><div><b>'+t.name+'</b><strong>'+t.size+'</strong></div><div class="tr-team-stages">'+t.stages.map((n,j)=>'<span style="--t:'+j+'">'+n+'</span>').join('')+'</div>'+trBar(t.progress)+'<small>התקדמות '+t.progress+'% · לפתיחת דשבורד '+trIcon('arrow')+'</small></button>').join('')+'</div>')+'</div><div>'+trPanel('משפך שלבים','<div class="tr-funnel">'+trStages.map((t,i)=>'<div><span>'+t+'</span>'+trBar([100,65,45,30,20][i])+'<b>'+[22,14,10,7,4][i]+'</b></div>').join('')+'</div>')+trPanel('דורש תשומת לב · 3','<div class="tr-alert-row">'+trIcon('alert')+'<div><b>רוני</b><small>מוצרי ליבה · מעקב מול ציר זמן</small></div>'+trBtn('לצוות','team','0','tiny')+'</div>')+'</div></div>';
}
const trNavigation={agent:[['home','ציר זמן','home'],['course','מוצרי למידה','book'],['mytraining','ההדרכות שלי','calendar']],knowledge:[['work','הדרכות והכשרות','book'],['history','היסטוריה','clock']],scheduler:[['assign','שיבוץ הדרכות','calendar'],['import','יבוא משמרות','file'],['published','סידור לפרסום','check']],manager:[['overview','תמונת מצב','chart'],['people','ניהול נציגים','user']]};
function trRender(role=trRole,view=trView){
 trRole=role;trView=view;const info=trRoles[role];
 document.querySelectorAll('[data-tr-role]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trRole===role)));
 tr$('trName').textContent=info.name;tr$('trInitial').textContent=info.initial;
 tr$('trNavItems').innerHTML=trNavigation[role].map(([v,n,i])=>'<button class="tr-nav-item '+(v===view?'selected':'')+'" data-tr-act="nav" data-tr-val="'+v+'">'+trIcon(i)+'<span>'+n+'</span></button>').join('');
 tr$('trContent').scrollTop=0;tr$('trContent').innerHTML='<div class="tr-screen tr-fade">'+(role==='agent'?trLearner():role==='knowledge'?trKnowledge():role==='scheduler'?trScheduler():trManager())+'</div>';
 tr$('trNotice').textContent=trNotice||info.label;
 tr$('trainApp').dataset.role=role;
}
function trSwitch(role){trState.requestModal=false;trNotice='';trRole=role;trView={agent:'home',knowledge:'work',scheduler:'assign',manager:'overview'}[role];if(role==='scheduler')trFilter='pending';trRender()}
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
 case 'sendRequest':{let req=trFind('vpn');if(trCourse!=='IPVPN'){req={...trFind('vpn'),id:'req'+trState.requests.length,name:'הדרכת '+trCourse};trState.requests.push(req)}req.status='new';req.note=tr$('trRequestNote')?.value||'';trSelected=req.id;trState.requestModal=false;trNotice='בקשה נשלחה למתמיע ידע ✓';break}
 case 'exam':if(trProducts.every(([n])=>trState.read[n])){trState.exam=true;trNotice='בקשת מבחן נשלחה בהדגמה'}else trNotice='בקשת מבחן נפתחת לאחר השלמת כל מוצרי הליבה';break;
 case 'newReq':trState.requestModal=true;break;
 case 'createReq':{const n=tr$('trRequestNote')?.value?.trim()||'רענון מקצועי';const req={...trFind('vpn'),id:'req'+trState.requests.length,name:trEsc(n),status:'new',person:'נציג דוגמה'};trState.requests.push(req);trSelected=req.id;trState.requestModal=false;trNotice='בקשה נוספה לתור';break}
 case 'selectReq':trSelected=v;trState.checked=false;break;
 case 'knowledgeFilter':trKnowledgeFilter=v;break;
 case 'week':trWeekOffset=v==='0'?0:Math.max(-1,Math.min(1,trWeekOffset+Number(v)));break;
 case 'process':if(r){r.status='processing';trSelected=r.id;trNotice='הבקשה בטיפול מתמיע הידע'}break;
 case 'forward':if(r){r.status='pending';trSelected=r.id;trNotice='ההדרכה הועברה למתאם המשמרות ✓'}break;
 case 'filter':trFilter=v;trState.checked=false;break;
 case 'importShifts':trState.shifts=true;trNotice='סידור משמרות לדוגמה נטען · אין יבוא אמיתי';break;
 case 'checkSlot':trState.checked=true;trNotice='נמצא חלון זמין בסידור הדוגמה';break;
 case 'schedule':if(r){if(!trState.checked){trNotice='בצע בדיקת זמינות לפני שיבוץ';break}r.status='scheduled';r.day=tr$('trDay')?.value||'17/12';r.time=tr$('trTime')?.value||'14:30';r.note=tr$('trSchedNote')?.value||'';trFilter='scheduled';trState.checked=false;trNotice='מועד נקבע · '+r.day+' '+r.time+' ✓'}break;
 case 'reject':if(r){r.status='rejected';trFilter='rejected';trNotice='הבקשה סומנה כלא שובצה'}break;
 case 'publish':trState.published=true;trNotice='סידור דוגמה הוכן לפרסום · לא נשלח דבר';break;
 case 'team':trTeam=Number(v);trView='team';break;
 case 'appointments':trSwitch('scheduler');trFilter='scheduled';trNotice='תצוגת זימונים ששובצו';break;
 case 'searchPerson':trEmployeeQuery=tr$('trEmployeeSearch')?.value.trim()||'';break;
 case 'addPerson':{const name=trEmployeeQuery||tr$('trEmployeeSearch')?.value.trim();if(!name){trNotice='חפש עובד דוגמה לפני הוספה';break}if(trState.people.some(p=>p.name===name)){trNotice='העובד כבר קיים ברשימת הדוגמה';break}const date=tr$('trEmployeeDate')?.value||'2026-12-13';trState.people.push({name,team:Number(tr$('trEmployeeTeam')?.value||0),role:v,start:date.split('-').reverse().join('/'),progress:0});trState.employeeAdded=true;trEmployeeQuery='';trNotice='עובד הדוגמה נוסף עם תפקיד ושיוך ✓';break}
 }
 trRender();
}
function cancelTrain(){trToken++;hidePointer('tpointer');if(tr$('tplay'))tr$('tplay').textContent='▷ הפעל הדגמה'}
function trReset(){trResetData();trRender();line('ttimeline',0);tr$('tstep').textContent='מסלול הכשרה אחד · ארבעה תפקידים';}
function trTarget(a,v){return Array.from(document.querySelectorAll('#trainApp [data-tr-act]')).find(e=>e.dataset.trAct===a&&(v===undefined||e.dataset.trVal===v))}
async function runTraining(){
 cancelTrain();trReset();let token=trToken;const ok=()=>token===trToken&&current===2;const wait=async(ms)=>{await sleep(ms);return ok()};
 const stage=(n,msg)=>{line('ttimeline',n);tr$('tstep').textContent=msg};
 const click=async(a,v)=>{const el=trTarget(a,v);if(!el){console.warn('Missing training demo control',a,v);return false}const area=tr$('trContent');if(area.contains(el)&&area.scrollHeight>area.clientHeight){const r=area.getBoundingClientRect(),t=el.getBoundingClientRect();if(t.bottom>r.bottom-8)area.scrollTop+=t.bottom-r.bottom+15;else if(t.top<r.top+8)area.scrollTop-=r.top-t.top+15}if(!await point('tpointer',el,ok))return false;trAct(a,v||'');return ok()};
 const role=async(name)=>{if(!await point('tpointer',document.querySelector('[data-tr-role="'+name+'"]'),ok))return false;trSwitch(name);return wait(850)};
 tr$('tplay').textContent='■ עצור הדגמה';
 stage(1,'01 · נציג הכשרה | מסלול אישי לפי שלבים ומוצרי ליבה');if(!await wait(2400))return;
 stage(2,'02 · פתיחת קורס IPVPN וחומרי לימוד');if(!await click('course','IPVPN'))return;if(!await wait(950))return;
 if(!await click('material',''))return;if(!await wait(950))return;
 stage(3,'03 · סימון קראתי ועדכון ההתקדמות');if(!await click('read','IPVPN'))return;if(!await wait(1200))return;
 if(!await click('nav','home'))return;if(!await wait(950))return;
 stage(4,'04 · בקשת הדרכה מתוך מוצר הלמידה');if(!await click('request','IPVPN'))return;if(!await wait(900))return;
 if(!await click('sendRequest',''))return;if(!await wait(1100))return;
 stage(5,'05 · מתמיע ידע | יומן, תור בקשות וכיסוי הכשרות');if(!await role('knowledge'))return;if(!await wait(2100))return;
 if(!await click('selectReq','vpn'))return;if(!await wait(650))return;
 stage(6,'06 · טיפול בבקשה והעברתה למתאם המשמרות');if(!await click('process','vpn'))return;if(!await wait(950))return;
 if(!await click('forward','vpn'))return;if(!await wait(1300))return;
 stage(7,'07 · מתאם משמרות | בקשות ממתינות ושיבוץ מול הסידור');if(!await role('scheduler'))return;if(!await wait(1600))return;
 if(!await click('importShifts',''))return;if(!await wait(750))return;
 if(!await click('selectReq','vpn'))return;
 stage(8,'08 · בדיקת זמינות וקביעת מועד להדרכה');if(!await click('checkSlot','vpn'))return;if(!await wait(1350))return;
 if(!await click('schedule','vpn'))return;if(!await wait(1250))return;
 if(!await click('publish',''))return;if(!await wait(850))return;
 stage(9,'09 · אחמ״ש | תמונת מצב, מדדים ומשפך הכשרה');if(!await role('manager'))return;if(!await wait(2000))return;
 stage(10,'10 · מעבר מתמונת המוקד לדשבורד צוות ונציג');if(!await click('team','0'))return;if(!await wait(1350))return;
 if(!await click('nav','overview'))return;if(!await wait(550))return;
 stage(11,'11 · ניהול נציגים, שיוך והגדרת בעלי תפקידים');if(!await click('nav','people'))return;if(!await wait(1650))return;
 const input=tr$('trEmployeeSearch');if(input){if(!await point('tpointer',input,ok))return;input.value='';for(const ch of 'עובד הדגמה'){if(!ok())return;input.value+=ch;await sleep(75)}}
 if(!await click('searchPerson',''))return;if(!await wait(800))return;
 if(!await click('addPerson','נציג הכשרה'))return;if(!await wait(1400))return;
 stage(12,'12 · בחזרה לנציג | ההדרכה מופיעה עם מועד שנקבע');if(!await role('agent'))return;if(!await click('nav','mytraining'))return;if(!await wait(2200))return;
 hidePointer('tpointer');tr$('tstep').textContent='✓ ארבעה תפקידים · תהליך אחד · מידע משותף';tr$('tplay').textContent='▷ הפעל שוב';
}
function startTraining(){return runTraining().catch(e=>{console.error('Training demo:',e);cancelTrain();tr$('tstep').textContent='ניתן להפעיל מחדש או להמשיך ידנית'})}
function initTraining(){
 tr$('trainApp').addEventListener('click',e=>{const role=e.target.closest('[data-tr-role]'),action=e.target.closest('[data-tr-act]');if(!role&&!action)return;cancelTrain();tr$('tstep').textContent='שליטה ידנית · תצוגת '+trRoles[role?role.dataset.trRole:trRole].name;if(role)trSwitch(role.dataset.trRole);if(action)trAct(action.dataset.trAct,action.dataset.trVal||'')});
 tr$('trainApp').addEventListener('input',e=>{if(e.target.matches('input,select'))cancelTrain()});
 tr$('tplay').addEventListener('click',()=>{if(tr$('tplay').textContent.includes('עצור')){cancelTrain();tr$('tstep').textContent='הדגמה נעצרה · אפשר להמשיך ידנית'}else startTraining()});
 trReset();
}
