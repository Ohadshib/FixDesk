import {useEffect,useRef,useState} from 'react';
import ServiceIcon from './ServiceIcon';
import './smart-assist.css';
const options=[
{icon:'speed',label:'המחשב איטי',sub:'ביצועים ותקיעות',category:'Windows',question:'מתי המחשב נעשה איטי?',answers:['מרגע ההפעלה','כשפותחים תוכנות','כל הזמן','לא בטוח']},
{icon:'mail',label:'מייל ו-Office',sub:'Outlook, Teams ועוד',category:'Microsoft 365',question:'מה בדיוק לא עובד?',answers:['התוכנה לא נפתחת','שליחה או קבלת מייל','התחברות לחשבון','בעיה אחרת']},
{icon:'network',label:'אין אינטרנט',sub:'Wi-Fi וקישוריות',category:'רשת ואינטרנט',question:'איפה מורגשת התקלה?',answers:['רק במחשב הזה','בכל המכשירים','החיבור מתנתק לסירוגין','לא בטוח']},
{icon:'alert',label:'הודעת שגיאה',sub:'Windows ותוכנות',category:'Windows',question:'מתי מופיעה השגיאה?',answers:['בהפעלת המחשב','בפתיחת תוכנה','באמצע העבודה','לא בטוח']},
{icon:'cloud',label:'קבצים וענן',sub:'OneDrive וסנכרון',category:'OneDrive',question:'מה קרה לקבצים?',answers:['לא מסתנכרנים','לא מוצא קבצים','הודעת שגיאה','בעיה אחרת']},
{icon:'tools',label:'משהו אחר',sub:'בואו נבין ביחד',category:'אחר',question:'מה הכי מתאר את הבעיה?',answers:['התקנה או הגדרה','מדפסת או ציוד','חשש לאבטחה','משהו אחר']}
];
const firstScreen=[{index:0,title:'המחשב איטי'},{index:1,title:'Outlook או Office לא עובדים'},{index:4,title:'הקבצים לא מסתנכרנים'},{index:2,title:'אין אינטרנט'},{index:3,title:'יש הודעת שגיאה'},{index:5,title:'משהו אחר'}];
const access=['המחשב עולה ויש אינטרנט','המחשב עולה אבל אין אינטרנט','המחשב לא מגיע לשולחן העבודה','לא בטוח'];
export default function SmartAssist({onContinue}:{onContinue:(category:string,description:string)=>void}){
const [choice,setChoice]=useState<number|null>(null),[detail,setDetail]=useState(''),[connection,setConnection]=useState('');
const selected=choice===null?null:options[choice];
const step=!selected?1:!detail?2:!connection?3:4;
const stepHeading=useRef<HTMLHeadingElement>(null);
const previousStep=useRef(step);
useEffect(()=>{if(previousStep.current!==step){previousStep.current=step;stepHeading.current?.focus()}},[step]);
const canRemote=connection===access[0];
function back(){if(step===4)setConnection('');else if(step===3)setDetail('');else if(step===2)setChoice(null)}
function reset(){setChoice(null);setDetail('');setConnection('')}
return <div className="sa-experience"><div className="sa-header"><div className="sa-identity"><img src="/brand.svg" alt="" width="36" height="36"/><div><b>Smart Assist</b><small>מבית FixDesk</small></div></div><span className="sa-counter" dir="ltr">0{step} <i>/ 04</i></span></div><div className="sa-progress" role="progressbar" aria-label="התקדמות באשף" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step}>{[1,2,3,4].map(n=><span key={n} className={n<=step?'done':''}/>)}</div>
<div className="sa-stage" key={step}>
{step===1?<><div className="sa-heading"><h2 ref={stepHeading} tabIndex={-1}>מה לא עובד?</h2><p>בחרו תקלה כדי להתחיל. לא צריך ידע טכני.</p></div><div className="sa-tiles">{firstScreen.map(({index,title})=>{const o=options[index];return <button type="button" className={'sa-tile sa-tone-'+index} key={index} onClick={()=>setChoice(index)}><span className="sa-object" aria-hidden="true"><ServiceIcon name={o.icon}/></span><span className="sa-tile-copy"><strong>{title}</strong></span><span className="sa-chevron" aria-hidden="true"><ServiceIcon name="arrow"/></span></button>})}</div></>:step===2&&selected?<><div className="sa-heading"><span>02 — קצת יותר פרטים</span><div className={'sa-orb sa-tone-'+choice}><ServiceIcon name={selected.icon}/></div><h3 ref={stepHeading} tabIndex={-1}>{selected.question}</h3><p>{selected.label}</p></div><div className="sa-answers">{selected.answers.map(a=><button key={a} onClick={()=>setDetail(a)}>{a}<ServiceIcon name="arrow"/></button>)}</div></>:step===3?<><div className="sa-heading"><span>03 — בדיקת התאמה</span><div className="sa-orb sa-tone-2"><ServiceIcon name="connect"/></div><h3 ref={stepHeading} tabIndex={-1}>אפשר להתחבר למחשב?</h3><p>בחרו את מצב המחשב כרגע.</p></div><div className="sa-answers">{access.map(a=><button key={a} onClick={()=>setConnection(a)}>{a}<ServiceIcon name="arrow"/></button>)}</div></>:<><div className="sa-heading"><span>04 — סיכום הפנייה</span><div className={'sa-orb '+(canRemote?'sa-success':'sa-neutral')}><ServiceIcon name={canRemote?'check':'review'}/></div><h3 ref={stepHeading} tabIndex={-1}>{canRemote?'אפשר להתקדם.':'בואו נבדוק את זה.'}</h3><p>{canRemote?'לפי התשובות, ייתכן שטיפול מרחוק מתאים.':'ייתכן שיידרש ייעוץ בצ׳אט, חיבור חלופי או טיפול פיזי.'}</p></div><div className="sa-summary">{[['סוג התקלה',selected?.label],['מה קורה בפועל',detail],['מצב המחשב',connection]].map(([k,v])=><div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div><button className="sa-submit" onClick={()=>selected&&onContinue(selected.category,[selected.label,selected.question+' '+detail,'מצב המחשב: '+connection].join('\n'))}>המשך לפתיחת קריאה <ServiceIcon name="arrow"/></button><p className="sa-note">אבדוק את הפנייה בעצמי לפני הצעת מחיר. אין כאן אבחון אוטומטי.</p></>}
</div><div className="sa-footer">{step>1?<button className="sa-back" onClick={back}><ServiceIcon name="back"/> חזרה</button>:<span>ללא סריקה או גישה למחשב</span>}{step>1?<button className="sa-back" onClick={reset}>התחלה מחדש</button>:<span>בדיקת התאמה בלבד</span>}</div></div>
}