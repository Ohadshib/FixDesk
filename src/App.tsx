import {useState} from 'react';
import {services,plans} from './data';
import SmartAssist from './components/SmartAssist';
import ServiceIcon from './components/ServiceIcon';
import GuestIntake from './components/GuestIntake';
import Pro from './components/Pro';
import './components/account.css';

import Brand from './components/Brand';

const steps=[{n:'01',icon:'chat',t:'ספרו לי מה קרה.',d:'תיאור קצר של התקלה, בלי להסתבך במונחים טכניים.'},{n:'02',icon:'review',t:'אני בודק ומציע פתרון.',d:'אם אוכל לעזור מרחוק, אשלח מחיר ומועד לטיפול.'},{n:'03',icon:'connect',t:'חוזרים לשגרה.',d:'לאחר אישור ותשלום, מתחברים בהסכמתכם ומטפלים בתקלה.'}];
const faq=[{q:'איך נקבע מחיר הטיפול?',a:'לפי מורכבות התקלה והיקף העבודה, ולא לפי חבילת דקות. לאחר בדיקת הפנייה אשלח הצעת מחיר אישית לאישור לפני הטיפול.'},{q:'אפשר להתקשר בכל שעה?',a:'הפנייה הראשונית בכתב. שיחה או טיפול מרחוק מתואמים לפי הזמינות שלי.'},{q:'אתה מגיע לבית הלקוח?',a:'לא. השירות מתמקד בתקלות שניתן לטפל בהן מרחוק.'},{q:'מה אם התקלה לא מתאימה לטיפול מרחוק?',a:'אבדוק את הפנייה לפני התשלום ואעדכן אם איני יכול לסייע.'},{q:'האם אתה מתחבר למחשב בלי אישור?',a:'לא. חיבור מרחוק יתבצע רק בהסכמתכם ובזמן שתואם מראש.'}];
export default function App(){
 const [category,setCategory]=useState('');const [prefill,setPrefill]=useState('');const [intakeKey,setIntakeKey]=useState(0);const [admin,setAdmin]=useState(()=>new URLSearchParams(window.location.search).get('reset')==='1'||new URLSearchParams(window.location.hash.slice(1)).get('type')==='recovery');
 function start(name='',description=''){setCategory(name);setPrefill(description);setIntakeKey(n=>n+1);setAdmin(false);requestAnimationFrame(()=>document.getElementById('intake')?.scrollIntoView({behavior:'smooth'}));}
 function jump(id:string){setAdmin(false);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}));}
 return <><header className="site-header"><div className="nav-inner"><a className="brand" href="#" onClick={()=>setAdmin(false)} aria-label="FixDesk – דף הבית"><Brand/></a><nav aria-label="ניווט ראשי"><button className="nav-link" onClick={()=>jump('services')}>שירותים</button><button className="nav-link" onClick={()=>jump('about')}>מי אני</button><button className="nav-link" onClick={()=>jump('pricing')}>כמה זה עולה?</button></nav><button className="nav-cta" onClick={()=>jump('assist')}>פתיחת פנייה</button></div></header><main className={admin?'admin-main':'landing-main'}><div className="notice">גרסת בטא · פניות ניסיון עם פרטים פיקטיביים בלבד</div>{admin?<><button className="ghost" onClick={()=>setAdmin(false)}>חזרה לאתר</button><Pro/></>:<>
 <section className="hero hero-assist" aria-labelledby="home-title">
  <div className="hero-assist-inner">
   <div className="hero-copy">
    <div className="hero-kicker"><span className="hero-kicker-dot" aria-hidden="true"/> שירות אישי · לא מוקד</div>
    <h1 id="home-title">תמיכה במחשב מרחוק.<br/><span>ישירות מאוהד.</span></h1>
    <p>ספרו לי מה קרה. אני בודק את התקלה בעצמי ושולח הצעת מחיר לאישור לפני שמתחילים.</p>
    <button className="text-action" onClick={()=>jump('how')}>איך זה עובד <ServiceIcon name="arrow"/></button>
   </div>
   <div className="hero-assist-panel" id="assist"><SmartAssist onContinue={start}/></div>
  </div>
 </section>
 <div className="trust-strip"><span><ServiceIcon name="chat"/> קשר אישי וישיר</span><span><ServiceIcon name="connect"/> תמיכה מרחוק בלבד</span><span><ServiceIcon name="shield"/> מחיר ואישור לפני טיפול</span></div>
 <section id="services" className="section-wrap"><div className="section-heading"><div className="eyebrow">השירותים שלי</div><h2>כל מה שצריך.<br/><span>בלי לצאת מהבית.</span></h2></div><div className="bento">{services.map((s,i)=><button className={'service service-'+i} key={s.name} onClick={()=>jump('assist')}><div className="service-copy"><strong>{s.name}</strong><small>{s.desc}</small></div><span className="bento-art" aria-hidden="true"><ServiceIcon name={s.icon}/></span><span className="service-arrow"><ServiceIcon name="arrow"/></span></button>)}</div></section>
 <section id="how" className="how section-wrap"><div className="section-heading"><div className="eyebrow">איך זה עובד</div><h2>שלושה צעדים.<br/><span>פחות כאב ראש.</span></h2></div><div className="grid process-grid">{steps.map(s=><article key={s.n}><div className="process-top"><span className="icon-tile"><ServiceIcon name={s.icon}/></span><div className="step-number">{s.n}</div></div><h3>{s.t}</h3><p>{s.d}</p></article>)}</div></section>
 <section id="about" className="personal"><div><div className="eyebrow">האדם מאחורי FixDesk</div><h2>היי, אני אוהד.<br/><span>נעים להכיר.</span></h2><p>אני איש IT שעוסק בתמיכה טכנית, Windows, Microsoft 365 ורשתות. הקמתי את FixDesk כדי להציע עזרה מקצועית לאנשים פרטיים ולעסקים קטנים.</p><p>אני בודק כל פנייה בעצמי, ואם התקלה מתאימה לטיפול מרחוק, שולח הצעת מחיר ומתאם זמן שנוח לשנינו.</p></div><aside className="personal-card"><div className="personal-monogram" aria-hidden="true">OS<span>.</span></div><strong>אוהד | FixDesk</strong><small>IT & Technical Support</small><div className="personal-line">שירות אישי. לא מוקד.</div></aside></section>
 <section id="pricing" className="section-wrap"><div className="section-heading"><div className="eyebrow">דוגמאות למחירים</div><h2>מחיר שמתאים<br/><span>לתקלה שלכם.</span></h2></div><div className="grid plans">{plans.map((p,i)=><article className={i===1?'plan-featured':''} key={p.name}><h3>{['תקלה פשוטה','תמיכה מרחוק','תקלה מורכבת'][i]}</h3><small>החל מ־</small><div className="price">₪{p.price}</div><p>{p.desc}</p></article>)}</div><p>אין צורך לבחור חבילה או להעריך את מורכבות התקלה בעצמכם. ספרו לי מה קרה דרך Smart Assist ואבדוק מה מתאים לכם.</p><p><strong>פתיחת פנייה ללא עלות וללא התחייבות.</strong> המחיר הסופי נקבע לאחר בדיקת פרטי התקלה ומאושר על ידיכם לפני הטיפול. אם נדרש טיפול נוסף מחוץ להצעה, מחיר מעודכן ייקבע רק באישורכם.</p><small>מחירי התחלה להמחשה בגרסת הבטא בלבד. אין חיוב בפועל.</small><div className="hero-actions"><button onClick={()=>jump('assist')}>התחילו עם Smart Assist</button></div></section>
 <section className="faq section-wrap"><div className="section-heading"><h2>דברים שכדאי לדעת.</h2></div>{faq.map(x=><details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</section>
 <GuestIntake key={intakeKey} initialDescription={prefill} category={category} setCategory={setCategory}/>
 </>}</main><footer><span>FixDesk © 2026 · שירות IT עצמאי · בטא</span><button className="nav-link" onClick={()=>{setAdmin(!admin);window.scrollTo({top:0,behavior:'smooth'})}}>{admin?'חזרה לאתר':'כניסת מנהל'}</button></footer></>
}