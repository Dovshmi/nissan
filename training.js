/* V20 — interactive training storyboard. All data and actions are local illustrative state. */
let trToken=0,trRole='head';
const trState={created:false,assigned:false,done:false,report:false};
const tr$=id=>document.getElementById(id);
function cancelTrain(){trToken++;hidePointer('tpointer');if(tr$('tplay'))tr$('tplay').textContent='▷ הפעל הדגמה'}
function trPill(text,kind=''){return '<span class="tr-pill '+kind+'">'+text+'</span>'}
function trMetric(name,value,hint=''){return '<div class="tr-metric"><span>'+name+'</span><strong>'+value+'</strong><small>'+hint+'</small></div>'}
function trItem(symbol,title,caption,status,kind=''){return '<div class="tr-item tr-fade"><span class="tr-courseicon">'+symbol+'</span><div class="tr-item-copy"><b>'+title+'</b><small>'+caption+'</small></div>'+trPill(status,kind)+'</div>'}
function trRender(role=trRole){
 trRole=role;
 document.querySelectorAll('[data-tr-role]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trRole===role)));
 const names={head:['ראש הדרכות','ה'],manager:['מנהל צוות','מ'],agent:['משתתף','נ']};
 tr$('trName').textContent=names[role][0];tr$('trInitial').textContent=names[role][1];
 let html='';
 if(role==='head'){
  html='<div class="tr-main-header tr-fade"><div><small>ראש מערך הדרכות / סקירה</small><h3>מפת ההדרכות הארגונית</h3></div><button class="tr-btn" data-tr-act="create">＋ יצירת הדרכה</button></div>'
   +'<div class="tr-metrics tr-fade">'+trMetric('הדרכות בתכנון',trState.created?'09':'08','דוגמה')+trMetric('ממתינות לשיבוץ',trState.assigned?'02':'03','דוגמה')+trMetric('משתתפים השבוע','24','דוגמה')+'</div>'
   +'<div class="tr-panel tr-fade"><div class="tr-panel-title"><strong>'+(trState.report?'דוח מעקב והשתתפות':'הדרכות קרובות')+'</strong><small>'+(trState.report?'תצוגה ניהולית':'לוח הדרכות לדוגמה')+'</small></div>';
  if(trState.report){
   html+='<div class="tr-reports"><div><span>משתתפים ששובצו</span><b>'+(trState.assigned?'18':'17')+'</b></div><div><span>אישרו השתתפות</span><b>'+(trState.done?'15':'14')+'</b></div></div>'
    +trItem('✓','אבטחת רשת ושירות עסקי',trState.done?'השתתפות עודכנה לדוח':'הדרכה בהכנה',trState.done?'הושלמה':'במעקב',trState.done?'ok':'blue');
  }else{
   html+=trItem('⌘','תקלות תקשורת נפוצות','יום ב׳ · 09:00 · הדרכה מקוונת','מתוכנן','blue')
   +trItem('◈','כלי אבחון מתקדמים','יום ד׳ · 11:00 · קבוצת תרגול','לשיבוץ')
   +(trState.created?trItem('◆','אבטחת רשת ושירות עסקי','הדרכה חדשה · מוגדרת לשיבוץ',trState.assigned?'שובצו משתתפים':'חדש',trState.assigned?'ok':'blue'):'');
  }
  html+='</div><div class="tr-note"><span>◉ הרשאות ניהול ותכנון · קונספט</span><button class="tr-btn" data-tr-act="report">'+(trState.report?'חזרה ללוח':'דוח השתתפות ←')+'</button></div>';
 }else if(role==='manager'){
  html='<div class="tr-main-header tr-fade"><div><small>מנהל צוות / צוות לדוגמה</small><h3>מעקב ושיבוץ עובדים</h3></div>'+trPill(trState.assigned?'שיבוץ עודכן':'ממתין לשיבוץ',trState.assigned?'ok':'blue')+'</div>'
   +'<div class="tr-metrics tr-fade">'+trMetric('נציגים בצוות','12')+trMetric('שובצו השבוע',trState.assigned?'08':'07')+trMetric('השלימו',trState.done?'06':'05')+'</div>'
   +'<div class="tr-panel tr-fade"><div class="tr-panel-title"><strong>שיבוץ להדרכות</strong><small>תמונת מצב צוותית</small></div><table class="tr-table"><thead><tr><th>נציג</th><th>הדרכה</th><th>סטטוס</th></tr></thead><tbody>'
   +'<tr><td><div class="tr-user"><span class="tr-initial">ר</span>רוני</div></td><td>אבטחת רשת</td><td>'+(trState.assigned?trPill('שובץ','ok'):'<button class="tr-btn primary" data-tr-act="assign">＋ שבץ</button>')+'</td></tr>'
   +'<tr><td><div class="tr-user"><span class="tr-initial">ד</span>דנה</div></td><td>כלי אבחון</td><td>'+trPill('שובצה','ok')+'</td></tr>'
   +'<tr><td><div class="tr-user"><span class="tr-initial">א</span>איתי</div></td><td>תקלות תקשורת</td><td>'+trPill('בתכנון','blue')+'</td></tr></tbody></table></div>'
   +'<div class="tr-note">◉ גישה לצוות המשויך בלבד · הרשאות להמחשה</div>';
 }else{
  html='<div class="tr-main-header tr-fade"><div><small>משתתף / האזור האישי</small><h3>ההדרכות שלי</h3></div>'+trPill('תצוגה אישית','blue')+'</div>'
   +'<div class="tr-metrics tr-fade">'+trMetric('הדרכות קרובות',trState.assigned?'02':'01')+trMetric('הושלמו',trState.done?'04':'03')+trMetric('אישור השתתפות',trState.done?'✓':'—')+'</div>'
   +'<div class="tr-agent-course tr-fade"><span class="tr-courseicon">◆</span><h4>אבטחת רשת ושירות עסקי</h4><p>'+(trState.assigned?'שובצת על ידי מנהל הצוות · סדנה מקצועית לדוגמה':'הדרכה מתוכננת · טרם שובצת')+'</p>'
   +(trState.done?trPill('השתתפות אושרה','ok'):'<button class="tr-btn primary" data-tr-act="done" '+(trState.assigned?'':'disabled')+'>✓ אישור השתתפות</button>')+'</div>'
   +'<div class="tr-note">◉ זהו רישום הדגמה בלבד · לא נשלח דיווח נוכחות</div>';
 }
 tr$('trContent').innerHTML=html;
}
function trAct(action){
 if(action==='create'){trState.created=true;trState.report=false;trRender('head')}
 else if(action==='assign'){trState.assigned=true;trRender('manager')}
 else if(action==='done'&&trState.assigned){trState.done=true;trRender('agent')}
 else if(action==='report'){trState.report=!trState.report;trRender('head')}
}
function trReset(){trState.created=false;trState.assigned=false;trState.done=false;trState.report=false;trRender('head');line('ttimeline',0);tr$('tstep').textContent='תכנון הדרכה ← שיבוץ ← השתתפות ← בקרה'}
async function runTraining(){
 cancelTrain();trReset();
 const token=trToken,ok=()=>trToken===token&&current===2,wait=async ms=>{await sleep(ms);return ok()};
 tr$('tplay').textContent='■ עצור הדגמה';
 if(!await wait(1300))return;
 tr$('tstep').textContent='01 / ראש הדרכות · תכנון מרכזי';line('ttimeline',1);
 if(!await point('tpointer',document.querySelector('[data-tr-act="create"]'),ok))return;trAct('create');
 if(!await wait(1900))return;
 tr$('tstep').textContent='02 / מעבר למנהל הצוות';line('ttimeline',2);
 if(!await point('tpointer',document.querySelector('[data-tr-role="manager"]'),ok))return;trRender('manager');
 if(!await wait(1700))return;
 tr$('tstep').textContent='03 / שיבוץ עובד להדרכה';line('ttimeline',3);
 if(!await point('tpointer',document.querySelector('[data-tr-act="assign"]'),ok))return;trAct('assign');
 if(!await wait(1700))return;
 tr$('tstep').textContent='04 / הצגת האזור האישי של העובד';line('ttimeline',4);
 if(!await point('tpointer',document.querySelector('[data-tr-role="agent"]'),ok))return;trRender('agent');
 if(!await wait(1900))return;
 tr$('tstep').textContent='05 / אישור השתתפות';line('ttimeline',5);
 if(!await point('tpointer',document.querySelector('[data-tr-act="done"]'),ok))return;trAct('done');
 if(!await wait(1900))return;
 tr$('tstep').textContent='06 / מעקב ניהולי אחר ההשלמה';line('ttimeline',6);
 if(!await point('tpointer',document.querySelector('[data-tr-role="head"]'),ok))return;trRender('head');
 if(!await wait(650))return;
 if(!await point('tpointer',document.querySelector('[data-tr-act="report"]'),ok))return;trAct('report');
 if(!await wait(2100))return;
 hidePointer('tpointer');tr$('tstep').textContent='✓ כל התהליך במקום אחד · אפשר להתנסות בתפקידים';tr$('tplay').textContent='▷ הפעל שוב';
}
function startTraining(){return runTraining().catch(e=>{console.error('Training demo:',e);cancelTrain();tr$('tstep').textContent='ההדגמה נעצרה · ניתן להפעיל מחדש'})}
function initTraining(){
 tr$('trainApp').addEventListener('click',e=>{
  const role=e.target.closest('[data-tr-role]'),action=e.target.closest('[data-tr-act]');
  if(!role&&!action)return;
  cancelTrain();
  if(role)trRender(role.dataset.trRole);
  if(action)trAct(action.dataset.trAct);
 });
 tr$('tplay').addEventListener('click',()=>{if(tr$('tplay').textContent.includes('עצור')){cancelTrain();tr$('tstep').textContent='ההדגמה נעצרה · בחר תפקיד כדי להמשיך ידנית'}else startTraining()});
 trReset();
}
