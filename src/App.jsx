import React, { useEffect, useMemo, useState } from 'react';
import chicagoWallpaper from './ny wallpaper.jpg';
import nightCityWallpaper from './triston-dunn-rfj_wOYQkus-unsplash.jpg';
import { createClient } from '@supabase/supabase-js';
import { jsPDF } from 'jspdf';
import {
  Activity, CalendarDays, Clock3, Flame, Pencil, Plus, Trash2,
  BookOpen, ChevronDown, ChevronUp, RefreshCw, AlertTriangle,
  Check, X, Users, NotebookPen, KeyRound, Eye, EyeOff, ArrowUpRight, LockKeyhole,
  MessageCircle, Send, Code2, Copy, Image as ImageIcon
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from 'recharts';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const DSA_QUOTES = [
  "The problem that takes you three hours today might take you three minutes tomorrow.",
  "Every wrong submission teaches you something the accepted one never could.",
  "Behind every efficient algorithm is a thousand inefficient attempts.",
  "You aren't just solving problems. You're training your mind to think differently.",
  "The goal isn't to solve more problems. It's to become someone who can solve harder ones.",
  "Progress is quiet: one concept understood, one bug fixed, one attempt improved.",
  "An hour of focused practice beats an evening of distracted studying.",
  "Your future skill is built by the problems you refuse to give up on.",
  "Don't fear the blank editor. It's where every solution begins.",
  "Understanding why code fails is part of learning how to make it work.",
  "One more problem today is one less unknown tomorrow.",
  "Consistency turns difficult topics into familiar territory.",
  "Debugging isn't a detour; it's part of the route.",
  "Every edge case you discover makes your thinking sharper.",
  "Slow progress is still progress, as long as you keep moving.",
  "Learn the pattern, not just the answer.",
  "Your first solution doesn't need to be optimal. It needs to teach you something.",
  "Every time you trace an algorithm, you train your reasoning.",
  "Hard problems become manageable when you break them into smaller ones.",
  "Don't compare your chapter one to someone else's chapter twenty.",
  "The code you write today is practice for the code you'll understand tomorrow.",
  "An accepted submission is a checkpoint, not the finish line.",
  "Master the basics until they become tools you can trust.",
  "Keep showing up, especially when motivation doesn't.",
  "One clear thought is worth more than ten rushed lines of code.",
  "Every bug has something to teach if you investigate it patiently.",
  "Build your logic one small step at a time.",
  "Struggle isn't proof you can't do it; it's evidence you're learning.",
  "Today's confusion can become tomorrow's intuition.",
  "Read the problem twice. Think once. Then start coding.",
  "Train yourself to explain the solution before you type it.",
  "Strong problem solvers are made through deliberate practice.",
  "Your pace matters less than your direction.",
  "Don't memorize complexity; understand what makes an algorithm expensive.",
  "A failed test case is useful information, not a personal failure.",
  "Keep asking what happens at the boundaries.",
  "Every revision makes your fundamentals more reliable.",
  "Patience is a technical skill too.",
  "Make your next attempt more informed than your last.",
  "Small daily wins compound into serious ability.",
  "Think clearly, code carefully, test thoroughly.",
  "Learn to enjoy the process of finding the mistake.",
  "One data structure understood deeply beats five memorized vaguely.",
  "Your logic improves every time you challenge an assumption.",
  "Don't rush past the fundamentals; they support everything ahead.",
  "Practice until the pattern feels familiar, then until you can explain it.",
  "Every problem is a chance to improve how you think.",
  "Stay curious when a solution surprises you.",
  "Efficiency comes after correctness and understanding.",
  "Be consistent enough that progress has no choice but to accumulate.",
  "Some days you solve the problem; some days the problem teaches you.",
  "Make your reasoning stronger with every submission.",
  "Focus on the next step, not the entire mountain.",
  "Great solutions begin with patient problem analysis.",
  "Learn from editorials, then rebuild the idea yourself.",
  "Your ability grows when you work just beyond your comfort zone.",
  "Don't let one difficult question define your ability.",
  "Every concept clicks when you give it focused attention.",
  "Keep a note of mistakes; don't keep repeating them.",
  "Think in examples before you think in code.",
  "Clarity first. Optimization next.",
  "One focused session can change how you see a topic.",
  "Build habits that keep working after motivation fades.",
  "Treat each constraint as a clue.",
  "Practice makes your first instinct more accurate.",
  "Don't chase shortcuts around concepts you haven't understood.",
  "Strengthen a weak topic before it becomes a bigger gap.",
  "Every solved problem adds another tool to your toolkit.",
  "Be proud of the reasoning, not just the green tick.",
  "Learn when a simple solution is enough.",
  "Good code comes from clear thinking.",
  "Every attempt is useful when you review it honestly.",
  "Keep your curiosity bigger than your frustration.",
  "Make time to revisit what you learned.",
  "Your future self will thank you for today's discipline.",
  "Don't stop at “it works”; ask why it works.",
  "Learn the trade-offs behind every approach.",
  "Turn mistakes into test cases for your understanding.",
  "Stay deliberate: understand, implement, test, reflect.",
  "Even ten focused minutes can keep a learning streak alive.",
  "Complexity is less intimidating when you calculate it step by step.",
  "Strong fundamentals make unfamiliar problems less frightening.",
  "Don't wait to feel ready; start with what you know.",
  "Every problem you revisit becomes less intimidating.",
  "Let curiosity lead when the answer isn't obvious.",
  "Practice recognizing patterns across different problems.",
  "Your solution improves when your questions improve.",
  "Be methodical when the output doesn't match your expectation.",
  "One concept at a time is a powerful way forward.",
  "Don't confuse being stuck with standing still.",
  "Make deliberate practice part of your daily routine.",
  "Every clean explanation is proof of deeper understanding.",
  "Learn to spot the simplest correct approach.",
  "Keep going until the idea makes sense, not just until code compiles.",
  "Today's effort is building tomorrow's confidence.",
  "Reviewing an old problem can reveal how much you've grown.",
  "Take breaks, reset, and return with a clearer mind.",
  "Your consistency is an advantage that grows with time.",
  "Think independently before looking for a hint.",
  "Measure progress by understanding, not only problem counts."
];

const PRACTICE_TOPICS = ['Arrays','Strings','Linked Lists','Binary Search','Trees'];
const PRACTICE_PROBLEMS = [
  {title:'Two Sum',topic:'Arrays',difficulty:'Easy',slug:'two-sum'},
  {title:'Best Time to Buy and Sell Stock',topic:'Arrays',difficulty:'Easy',slug:'best-time-to-buy-and-sell-stock'},
  {title:'Contains Duplicate',topic:'Arrays',difficulty:'Easy',slug:'contains-duplicate'},
  {title:'Product of Array Except Self',topic:'Arrays',difficulty:'Medium',slug:'product-of-array-except-self'},
  {title:'3Sum',topic:'Arrays',difficulty:'Medium',slug:'3sum'},
  {title:'Container With Most Water',topic:'Arrays',difficulty:'Medium',slug:'container-with-most-water'},
  {title:'Valid Anagram',topic:'Strings',difficulty:'Easy',slug:'valid-anagram'},
  {title:'Longest Substring Without Repeating Characters',topic:'Strings',difficulty:'Medium',slug:'longest-substring-without-repeating-characters'},
  {title:'Group Anagrams',topic:'Strings',difficulty:'Medium',slug:'group-anagrams'},
  {title:'Reverse Linked List',topic:'Linked Lists',difficulty:'Easy',slug:'reverse-linked-list'},
  {title:'Merge Two Sorted Lists',topic:'Linked Lists',difficulty:'Easy',slug:'merge-two-sorted-lists'},
  {title:'Linked List Cycle',topic:'Linked Lists',difficulty:'Easy',slug:'linked-list-cycle'},
  {title:'Binary Search',topic:'Binary Search',difficulty:'Easy',slug:'binary-search'},
  {title:'Search in Rotated Sorted Array',topic:'Binary Search',difficulty:'Medium',slug:'search-in-rotated-sorted-array'},
  {title:'Maximum Depth of Binary Tree',topic:'Trees',difficulty:'Easy',slug:'maximum-depth-of-binary-tree'},
  {title:'Invert Binary Tree',topic:'Trees',difficulty:'Easy',slug:'invert-binary-tree'},
  {title:'Validate Binary Search Tree',topic:'Trees',difficulty:'Medium',slug:'validate-binary-search-tree'}
];

const PEOPLE = ['Samarth', 'Ankita'];
const MORNING = ['M1', 'M2', 'M3'];
const EVENING = ['E1', 'E2', 'E3', 'E4'];
const SLOT_TIMES = {
  M1: '9:00 AM – 11:00 AM',
  M2: '10:00 AM – 12:00 PM',
  M3: '11:00 AM – 1:00 PM',
  E1: '5:00 PM – 7:00 PM',
  E2: '7:00 PM – 9:00 PM',
  E3: '9:00 PM – 11:00 PM',
  E4: '3:00 PM – 5:00 PM'
};
const ROADMAP = [
  ['Week 1', 'Flowcharts, variables, conditionals, loops, patterns, functions'],
  ['Week 2', 'Arrays, 2D arrays'],
  ['Week 3', 'Sorting, time and space complexity, binary search'],
  ['Week 4', 'Strings, Java Collections'],
  ['Week 5', 'Bit manipulation, recursion basics'],
  ['Week 6', 'Backtracking'],
  ['Week 7', 'Divide and conquer, OOP'],
  ['Week 8', 'Linked lists'],
  ['Week 9', 'Stacks, queues'],
  ['Week 10', 'Binary trees, BST (part 1)'],
  ['Week 11', 'Binary trees, BST (part 2)'],
  ['Week 12', 'Heaps, hashing'],
  ['Week 13', 'Tries, graphs (BFS/DFS)'],
  ['Week 14', 'Graphs (topological sort, union find, shortest paths)'],
  ['Week 15', 'Greedy'],
  ['Week 16', 'Dynamic programming (part 1)'],
  ['Week 17', 'Dynamic programming (part 2), segment trees if time remains']
];
const pad = n => String(n).padStart(2, '0');
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseDate = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y,m-1,d); };
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const startOfWeek = d => { const x = new Date(d); x.setHours(0,0,0,0); x.setDate(x.getDate()-((x.getDay()+6)%7)); return x; };
const prettyDate = s => parseDate(s).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
const hoursFor = row => (row.slots || []).reduce((total,slot)=>total+(slot==='C1'?1:2),0);

function getStats(rows, person, today) {
  const mine = rows.filter(r => r.person === person);
  const monday = dateKey(startOfWeek(today));
  const sunday = dateKey(addDays(startOfWeek(today),6));
  const weekRows = mine.filter(r => r.study_date >= monday && r.study_date <= sunday);
  const days = new Set(weekRows.map(r => r.study_date));
  let streak = 0;
  let cursor = new Date(today);
  const todayKey = dateKey(today);
  if (!mine.some(r => r.study_date === todayKey)) cursor = addDays(cursor,-1);
  const loggedDates = new Set(mine.map(r => r.study_date));
  while (loggedDates.has(dateKey(cursor))) { streak++; cursor = addDays(cursor,-1); }
  return {
    week: weekRows.reduce((s,r)=>s+hoursFor(r),0),
    all: mine.reduce((s,r)=>s+hoursFor(r),0),
    days: days.size,
    streak
  };
}
function makeChartData(rows, days, today) {
  return Array.from({length:days},(_,i)=>{
    const d = addDays(today, i-(days-1));
    const key = dateKey(d);
    const dayRows = rows.filter(r=>r.study_date===key);
    return {
      date: d.toLocaleDateString(undefined,{month:'short',day:'numeric'}),
      Samarth: dayRows.filter(r=>r.person==='Samarth').reduce((s,r)=>s+hoursFor(r),0),
      Ankita: dayRows.filter(r=>r.person==='Ankita').reduce((s,r)=>s+hoursFor(r),0)
    };
  });
}
function makeWeekChartData(rows, today) {
  const monday = startOfWeek(today);
  return Array.from({length:7},(_,i)=>{
    const d = addDays(monday,i);
    const key = dateKey(d);
    const dayRows = rows.filter(r=>r.study_date===key);
    return {
      date: d.toLocaleDateString(undefined,{weekday:'short'}),
      Samarth: dayRows.filter(r=>r.person==='Samarth').reduce((s,r)=>s+hoursFor(r),0),
      Ankita: dayRows.filter(r=>r.person==='Ankita').reduce((s,r)=>s+hoursFor(r),0)
    };
  });
}
function downloadMonthlyReport(rows, today, person) {
  if (!person) return;
  const ownRows = rows.filter(r => r.person === person);
  const year=today.getFullYear(), month=today.getMonth(), days=today.getDate();
  const monthStart=new Date(year,month,1), monthDays=new Date(year,month+1,0).getDate();
  const monthRows=ownRows.filter(r=>{const d=parseDate(r.study_date);return d.getFullYear()===year&&d.getMonth()===month&&d<=today;});
  const active=new Set(monthRows.map(r=>r.study_date)).size;
  const hours=monthRows.reduce((n,r)=>n+hoursFor(r),0), stats=getStats(ownRows,person,today);
  const topics={};
  monthRows.forEach(r=>{const k=r.topic||'Unspecified';if(!topics[k])topics[k]={sessions:0,hours:0,last:r.study_date};topics[k].sessions++;topics[k].hours+=hoursFor(r);if(r.study_date>topics[k].last)topics[k].last=r.study_date;});
  const topicRows=Object.entries(topics).sort((a,b)=>b[1].hours-a[1].hours);
  const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'}), W=pdf.internal.pageSize.getWidth(), H=pdf.internal.pageSize.getHeight();
  const bg=[15,23,42], card=[30,41,59], line=[57,72,91], white=[239,245,250], muted=[157,173,190], cyan=[65,190,230], green=[24,183,139];
  const paint=()=>{pdf.setFillColor(...bg);pdf.rect(0,0,W,H,'F');};
  const box=(x,y,w,h)=>{pdf.setFillColor(...card);pdf.setDrawColor(...line);pdf.roundedRect(x,y,w,h,3,3,'FD');};
  const txt=(s,x,y,size=8,color=white,bold=false)=>{pdf.setFont('helvetica',bold?'bold':'normal');pdf.setFontSize(size);pdf.setTextColor(...color);pdf.text(Array.isArray(s)?s:String(s),x,y);};
  const foot=()=>{pdf.setDrawColor(...line);pdf.line(10,H-12,W-10,H-12);txt('PERSONAL REPORT  •  '+person.toUpperCase()+'  •  DAILY DSA TRACKER',10,H-7,6,muted);};
  const monthName=today.toLocaleDateString(undefined,{month:'long',year:'numeric'}).toUpperCase();
  paint();
  txt('DAILY DSA TRACKER: MONTHLY REPORT',10,18,16,white,true);
  txt(monthName+'  •  PERSONAL PROGRESS & CONSISTENCY OVERVIEW',10,25,8,muted);
  pdf.setFillColor(42,62,82);pdf.roundedRect(10,30,W-20,8,2,2,'F');
  txt(person.toUpperCase()+'  •  PERSONAL REPORT',W/2,35.3,7,white,true);
  const cw=(W-29)/2;
  const metric=(x,y,k,v,d)=>{box(x,y,cw,27);txt(k.toUpperCase(),x+4,y+7,6,muted,true);txt(v,x+4,y+18,17,cyan,true);txt(d,x+4,y+23,6,muted);};
  metric(10,44,'Consistency',Math.round(active/Math.max(days,1)*100)+'%',active+'/'+days+' days active');
  metric(19+cw,44,'Study hours',hours+' hrs',(active?(hours/active).toFixed(1):'0.0')+' hrs per active day');
  metric(10,75,'Sessions',monthRows.length,'Sessions logged this month');
  metric(19+cw,75,'Current streak',stats.streak+' days','Consecutive logged days');
  box(10,109,W-20,76);txt('MONTHLY ACTIVITY HEATMAP  •  '+monthName,14,117,9,white,true);
  const gx=14,gy=127,gap=1.5,cellW=(W-28-gap*6)/7,cellH=7.2;
  ['MON','TUE','WED','THU','FRI','SAT','SUN'].forEach((d,i)=>txt(d,gx+i*(cellW+gap)+cellW/2,124,5.5,muted));
  const offset=(monthStart.getDay()+6)%7;
  for(let day=1;day<=monthDays;day++){
    const idx=offset+day-1,col=idx%7,row=Math.floor(idx/7),key=dateKey(new Date(year,month,day));
    const h=monthRows.filter(r=>r.study_date===key).reduce((n,r)=>n+hoursFor(r),0);
    const color=h===0?[38,52,70]:h<=2?[29,104,101]:h<=4?[20,151,125]:green;
    const x=gx+col*(cellW+gap),y=gy+row*(cellH+1.1);
    pdf.setFillColor(...color);pdf.roundedRect(x,y,cellW,cellH,1,1,'F');txt(day,x+cellW/2,y+4.8,6.5,white,false);
  }
  txt('Cell intensity represents your logged study hours per day.',14,181,5.7,muted);
  const tableY=192, tableH=Math.max(43,18+topicRows.length*8);
  box(10,tableY,W-20,tableH);txt('TOPIC BREAKDOWN & STUDY DISTRIBUTION',14,tableY+8,9,white,true);
  txt('TOPIC',14,tableY+16,5.8,muted,true);txt('SESSIONS',105,tableY+16,5.8,muted,true);txt('HOURS',137,tableY+16,5.8,muted,true);txt('LAST STUDIED',164,tableY+16,5.8,muted,true);
  pdf.setDrawColor(...line);pdf.line(14,tableY+18,W-14,tableY+18);
  let ty=tableY+25;
  if(!topicRows.length)txt('No study sessions logged this month.',14,ty,7,muted);
  topicRows.forEach(([name,v])=>{
    if(ty>H-18){foot();pdf.addPage();paint();ty=18;txt('TOPIC BREAKDOWN  •  CONTINUED',14,ty,10,white,true);ty+=10;}
    const lines=pdf.splitTextToSize(name,86);txt(lines.slice(0,2),14,ty,7,white);txt(v.sessions,105,ty,7,muted);txt(v.hours+' hrs',137,ty,7,cyan);txt(parseDate(v.last).toLocaleDateString(undefined,{day:'2-digit',month:'short'}),164,ty,6.5,muted);ty+=Math.max(8,lines.slice(0,2).length*3.5);
  });
  foot();
  pdf.addPage();paint();txt('STUDY LOG & PERSONAL NOTES',10,18,15,white,true);txt(monthName+'  •  '+person+'  •  '+monthRows.length+' sessions',10,25,8,muted);
  let y=36;
  [...monthRows].sort((a,b)=>b.study_date.localeCompare(a.study_date)).forEach(r=>{
    const note=(r.notes||'').trim(), lines=note?pdf.splitTextToSize(note,W-40):[], h=note?Math.max(25,19+Math.min(lines.length,5)*3.5):21;
    if(y+h>H-18){foot();pdf.addPage();paint();y=18;txt('STUDY LOG  •  CONTINUED',10,y,12,white,true);y+=12;}
    box(10,y,W-20,h);txt(parseDate(r.study_date).toLocaleDateString(undefined,{day:'2-digit',month:'short'})+'  •  '+(r.topic||'Unspecified topic'),14,y+8,8,white,true);
    txt(hoursFor(r)+' hrs  •  '+(r.slots||[]).join(', '),14,y+14,6.5,cyan);
    if(lines.length)txt(lines.slice(0,5),14,y+20,6.5,muted);
    y+=h+3;
  });
  foot();
  pdf.save('DSA-monthly-report-'+person.toLowerCase()+'-'+dateKey(today)+'.pdf');
}
function overlapMessage(slots) {
  if (slots.includes('M1') && slots.includes('M2')) return 'M1 and M2 overlap from 10:00–11:00 AM.';
  if (slots.includes('M2') && slots.includes('M3')) return 'M2 and M3 overlap from 11:00 AM–12:00 PM.';
  return '';
}
function StatCard({name,stats,accent}) {
  return <section className="stat-card">
    <div className="stat-head"><span className={`avatar ${accent}`}>{name[0]}</span><strong>{name}</strong><span className="muted tiny">Personal stats</span></div>
    <div className="week-hours"><strong>{stats.week}</strong><span>hrs this week</span></div>
    <div className="stat-grid">
      <div><Clock3/><strong>{stats.all}h</strong><span>All time</span></div>
      <div><CalendarDays/><strong>{stats.days}</strong><span>Days logged this week</span></div>
      <div><span className="streak-emoji" role="img" aria-label="fire">🔥</span><strong>{stats.streak}</strong><span>Current streak</span></div>
    </div>
  </section>;
}

function LoginScreen({ onUnlock }) {
  const [profile,setProfile] = useState('Samarth');
  const [password,setPassword] = useState('');
  const [visible,setVisible] = useState(false);
  const [error,setError] = useState('');
  const passphrases = { Samarth:'samlovesankita', Ankita:'ankitalovessam' };
  function submit(e) {
    e.preventDefault();
    if (password !== passphrases[profile]) { setError('That passphrase doesn’t match this profile. Try again.'); return; }
    setError('');
    onUnlock(profile);
  }
  return <main className="login-screen">
    <header className="login-topbar"><div className="login-brand-mark"><Activity size={20}/></div><span>DSA STUDY TRACKER</span></header>
    <section className="login-card">
      <div className="login-profile">
        <span className={`login-avatar ${profile==='Samarth'?'samarth':'ankita'}`}>{profile[0]}</span>
        <strong>{profile}</strong>
        <button type="button" onClick={()=>{setProfile(profile==='Samarth'?'Ankita':'Samarth');setPassword('');setError('');}}>Switch profile <ArrowUpRight size={15}/></button>
      </div>
      <div className="login-heading"><h1>Welcome back, {profile}</h1><p>Enter your workspace passphrase to unlock</p></div>
      <form onSubmit={submit}>
        <label className="login-label" htmlFor="workspace-passphrase">WORKSPACE PASSphrase</label>
        <div className={`login-input-wrap ${error?'invalid':''}`}>
          <KeyRound size={18}/>
          <input id="workspace-passphrase" type={visible?'text':'password'} value={password} onChange={e=>{setPassword(e.target.value);setError('');}} placeholder="Enter passphrase" autoComplete="current-password" autoFocus/>
          <button type="button" aria-label={visible?'Hide passphrase':'Show passphrase'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button>
        </div>
        {error&&<p className="login-error">{error}</p>}
        <div className="login-options"><span className="login-private">Private shared workspace</span></div>
        <button className="login-submit" type="submit"><LockKeyhole size={16}/> Unlock dashboard</button>
      </form>
      <div className="login-footnote">Shared workspace · Frontend passphrase lock</div>
    </section>
  </main>;
}

export default function App() {
  const [quoteIndex,setQuoteIndex] = useState(0);
  const [practiceOpen,setPracticeOpen] = useState(false);
  const [practiceTopic,setPracticeTopic] = useState('Arrays');
  const [practiceDifficulty,setPracticeDifficulty] = useState('All');
  const [wallpaper,setWallpaper] = useState(()=>localStorage.getItem('dsa_tracker_wallpaper') === 'triston' ? 'triston' : 'chicago');
  const [wallpaperReady,setWallpaperReady] = useState(false);
  useEffect(()=>{
    const wallpapers = [chicagoWallpaper,nightCityWallpaper];
    const wallpaperIds = ['chicago','triston'];
    const selectedIndex = wallpaperIds.indexOf(wallpaper);
    const selectedImage = wallpapers[selectedIndex < 0 ? 0 : selectedIndex];
    const nextImage = wallpapers[((selectedIndex < 0 ? 0 : selectedIndex) + 1) % wallpapers.length];
    const selectedUrl = `url("${selectedImage}")`;
    document.body.style.setProperty('--wallpaper-next',selectedUrl);
    localStorage.setItem('dsa_tracker_wallpaper',wallpaper);
    const preload = new window.Image();
    preload.src = nextImage;
    if (!wallpaperReady) {
      document.body.style.backgroundImage = selectedUrl;
      setWallpaperReady(true);
      return;
    }
    let frame = window.requestAnimationFrame(()=>document.body.classList.add('wallpaper-crossfading'));
    const timer = window.setTimeout(()=>{
      document.body.style.backgroundImage = selectedUrl;
      document.body.classList.remove('wallpaper-crossfading');
    },600);
    return ()=>{window.cancelAnimationFrame(frame);window.clearTimeout(timer);document.body.classList.remove('wallpaper-crossfading');};
  },[wallpaper,wallpaperReady]);
  function toggleWallpaper(){setWallpaper(current=>current==='chicago'?'triston':'chicago');}
  useEffect(()=>{
    const timer=setInterval(()=>setQuoteIndex(index=>(index+1)%DSA_QUOTES.length),5000);
    return ()=>clearInterval(timer);
  },[]);
  const [loginPerson,setLoginPerson] = useState(()=>sessionStorage.getItem('dsa_tracker_unlocked') || '');
  const [unlocked,setUnlocked] = useState(()=>Boolean(sessionStorage.getItem('dsa_tracker_unlocked')));
  useEffect(() => {
  document.body.classList.toggle('is-auth-locked', !unlocked);
  return () => document.body.classList.remove('is-auth-locked');
}, [unlocked]);

  function unlockDashboard(profile) {
    sessionStorage.setItem('dsa_tracker_unlocked',profile);
    setLoginPerson(profile);
    setPerson(profile);
    setUnlocked(true);
  }
  function lockDashboard() {
    sessionStorage.removeItem('dsa_tracker_unlocked');
    setLoginPerson('');
    setUnlocked(false);
  }
  const today = useMemo(()=>new Date(),[]);
  const [person,setPerson] = useState(()=>sessionStorage.getItem('dsa_tracker_unlocked') || 'Samarth');
  const [date,setDate] = useState(dateKey(today));
  const [slots,setSlots] = useState([]);
  const [topic,setTopic] = useState('');
  const [notes,setNotes] = useState('');
  const [customTopic,setCustomTopic] = useState('');
  const [rows,setRows] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [editing,setEditing] = useState(null);
  const [showSettings,setShowSettings] = useState(false);
  const [saving,setSaving] = useState(false);
  const [messages,setMessages] = useState([]);
  const [messageDraft,setMessageDraft] = useState('');
  const [codeMode,setCodeMode] = useState(false);
  const [codeLanguage,setCodeLanguage] = useState('Python');
  const [chatLoading,setChatLoading] = useState(false);
  const [chatSending,setChatSending] = useState(false);
  const [chatError,setChatError] = useState('');
  const [chatOpen,setChatOpen] = useState(false);
  const [lastReadAt,setLastReadAt] = useState(()=>localStorage.getItem(`dsa_chat_last_read_${sessionStorage.getItem('dsa_tracker_unlocked') || 'Samarth'}`) || '');
  const otherPerson = loginPerson === 'Samarth' ? 'Ankita' : 'Samarth';
  const unreadMessages = messages.filter(message => message.sender !== loginPerson && (!lastReadAt || new Date(message.created_at).getTime() > new Date(lastReadAt).getTime()));
  function openChat() {
    setChatOpen(true);
    const readTime = new Date().toISOString();
    localStorage.setItem(`dsa_chat_last_read_${loginPerson}`, readTime);
    setLastReadAt(readTime);
  }

  async function loadRows() {
    if (!supabase) { setLoading(false); return; }
    setLoading(true);
    const {data,error} = await supabase.from('study_logs').select('*').order('study_date',{ascending:false}).order('created_at',{ascending:false});
    if (error) setError(error.message); else { setRows(data || []); setError(''); }
    setLoading(false);
  }
  async function loadMessages() {
    if (!supabase || !loginPerson) return;
    setChatLoading(true);
    const {data,error} = await supabase.from('dsa_messages').select('*')
      .or(`and(sender.eq.${loginPerson},recipient.eq.${otherPerson}),and(sender.eq.${otherPerson},recipient.eq.${loginPerson})`)
      .order('created_at',{ascending:true});
    if (error) setChatError('Chat is not available yet. Check that the messaging SQL setup has been run.');
    else { setMessages(data || []); setChatError(''); }
    setChatLoading(false);
  }
  async function sendMessage(e) {
    e.preventDefault();
    const body = messageDraft.trim();
    if (!supabase || !body || chatSending) return;
    setChatSending(true);
    setChatError('');
    const {error} = await supabase.from('dsa_messages').insert({
      sender: loginPerson,
      recipient: otherPerson,
      body,
      message_type: codeMode ? 'code' : 'text',
      code_language: codeMode ? codeLanguage : null
    });
    if (error) setChatError('Message could not be sent. Make sure the messaging SQL setup has been run.');
    else { setMessageDraft(''); await loadMessages(); }
    setChatSending(false);
  }
  useEffect(()=>{ if (unlocked) loadMessages(); },[unlocked,loginPerson]);
  useEffect(()=>{ setLastReadAt(localStorage.getItem(`dsa_chat_last_read_${loginPerson}`) || ''); setChatOpen(false); },[loginPerson]);
  useEffect(()=>{
    if (!chatOpen || !messages.length) return;
    const latestIncoming = messages.filter(message=>message.sender!==loginPerson).reduce((latest,message)=>!latest || new Date(message.created_at)>new Date(latest)?message.created_at:latest,'');
    if (latestIncoming && new Date(latestIncoming)>new Date(lastReadAt || 0)) {
      const readTime = new Date().toISOString();
      localStorage.setItem(`dsa_chat_last_read_${loginPerson}`,readTime);
      setLastReadAt(readTime);
    }
  },[chatOpen,messages,loginPerson]);
  useEffect(()=>{ loadRows(); },[]);
  useEffect(()=>{
    if (!supabase) return;
    const channel = supabase.channel('study-logs-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'study_logs'},()=>loadRows())
      .subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  },[]);
  useEffect(()=>{
    if (!supabase || !unlocked) return;
    const channel = supabase.channel('dsa-messages-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'dsa_messages'},()=>loadMessages())
      .subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  },[unlocked,loginPerson]);
  const chosenTopic = customTopic.trim() || topic.trim();
  const conflict = overlapMessage(slots);
  const stats = useMemo(()=>Object.fromEntries(PEOPLE.map(p=>[p,getStats(rows,p,today)])),[rows,today]);
  const weekChart = useMemo(()=>makeWeekChartData(rows,today),[rows,today]);
  const fortnightChart = useMemo(()=>makeChartData(rows,14,today),[rows,today]);
  const topics = ROADMAP.map(([week,name])=>({label:`${week} · ${name}`,value:name}));

  function toggleSlot(slot) { setSlots(old=>old.includes(slot)?old.filter(s=>s!==slot):[...old,slot]); }
  function resetForm() { setSlots([]); setTopic(''); setCustomTopic(''); setNotes(''); setEditing(null); }
  function startEdit(row) {
    if (!loginPerson || row.person !== loginPerson) return;
    setEditing(row.id); setPerson(loginPerson); setDate(row.study_date);
    setSlots(row.slots || []); setTopic(row.topic); setCustomTopic(''); setNotes(row.notes || '');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  async function saveEntry(e) {
    e.preventDefault();
    if (!supabase) return;
    if (!slots.length || !chosenTopic || conflict) return;
    setSaving(true); setNotice(''); setError('');
    const payload = {person:loginPerson,study_date:date,slots:[...slots].sort(),topic:chosenTopic,notes};
    const result = editing
      ? await supabase.from('study_logs').update({...payload,updated_at:new Date().toISOString()}).eq('id',editing).eq('person',loginPerson)
      : await supabase.from('study_logs').insert(payload);
    if (result.error) setError(result.error.message);
    else { setNotice(editing?'Entry updated.':'Study session saved.'); resetForm(); await loadRows(); }
    setSaving(false);
  }
  async function deleteEntry(id) {
    if (!supabase || !window.confirm('Delete this study entry?')) return;
    const {error} = await supabase.from('study_logs').delete().eq('id',id).eq('person',loginPerson);
    if (error) setError(error.message); else { setNotice('Entry deleted.'); await loadRows(); }
  }
  const grouped = rows.reduce((acc,row)=>{ (acc[row.study_date] ||= []).push(row); return acc; },{});

  if (!unlocked) return <LoginScreen onUnlock={unlockDashboard}/>;

  if (!supabase) return <main className="page"><div className="setup-card">
    <div className="brand-mark"><Activity/></div><h1>Connect your Supabase project</h1>
    <p className="muted">The app is ready. Add your Supabase Project URL and publishable/anon key as environment variables to connect the shared database.</p>
    <ol><li>Copy <code>.env.example</code> to <code>.env</code>.</li><li>Fill in <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.</li><li>Restart the dev server, or add the same variables in Vercel before deploying.</li></ol>
  </div></main>;

  return <main className="page">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Activity/></div><div><div className="eyebrow">SAMARTH × ANKITA</div><h1>DSA Study Tracker</h1></div></div>
      <div className="topbar-actions"><button className="wallpaper-toggle" onClick={toggleWallpaper} title="Switch wallpaper" aria-label="Switch wallpaper"><ImageIcon size={14}/><span>{wallpaper === 'chicago' ? 'Chicago' : 'New York City'}</span></button><button className="lock-btn" onClick={lockDashboard}><LockKeyhole size={14}/> Lock</button></div>
    </header>

    <section className="intro">
      <div><div className="eyebrow">CONSISTENCY OVER INTENSITY</div><h2>Your progress, <em>in hours.</em></h2><p className="rotating-quote" key={quoteIndex} aria-live="polite">{DSA_QUOTES[quoteIndex]}</p></div>
    </section>

    {error && <div className="alert error"><AlertTriangle size={17}/>{error}</div>}
    {notice && <div className="session-toast" role="status" aria-live="polite"><span className="session-toast-icon"><Check size={16}/></span><span className="session-toast-message">{notice}</span><button className="session-toast-close" aria-label="Dismiss notification" onClick={()=>setNotice('')}><X size={15}/></button></div>}

    <section className="section-head"><div><div className="eyebrow">OVERVIEW</div><h3>Your stats</h3></div><div className="overview-actions"><button className="ghost-btn" onClick={()=>downloadMonthlyReport(rows,today,loginPerson)} disabled={loading}><NotebookPen size={15}/> Download monthly report PDF</button><button className="ghost-btn" onClick={loadRows}><RefreshCw size={15}/> Refresh</button></div></section>
    <div className="stats-row">
      <StatCard name="Samarth" stats={stats.Samarth} accent="samarth"/>
      <StatCard name="Ankita" stats={stats.Ankita} accent="ankita"/>
    </div>

    <section className="weekly-target panel">
      <div className="weekly-target-heading">
        <div><div className="eyebrow">WEEKLY GOAL</div><h3>16-hour target</h3></div>
      </div>
      {PEOPLE.map(person=>{
        const completed=stats[person].week;
        const percent=Math.round(completed/16*100);
        return <div className="target-person" key={person}>
          <div className="target-person-meta"><strong>{person}</strong><span>{completed} / 16 hrs <b>{percent}%</b></span></div>
          <div className="target-track" role="progressbar" aria-label={person+' weekly target'} aria-valuemin={0} aria-valuemax={16} aria-valuenow={Math.min(completed,16)}>
            <div className={'target-fill '+(person==='Ankita'?'ankita':'samarth')} style={{width:Math.min(percent,100)+'%'}}/>
          </div>
        </div>;
      })}
    </section>

    <section className="charts-grid">
      <div className="panel chart-panel">
        <div className="panel-title"><div><div className="eyebrow">THIS WEEK</div><h3>Daily study hours</h3></div><span className="chart-tag">Mon – Sun</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={weekChart} barGap={5} margin={{top:10,right:8,left:-18,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><Tooltip/><Legend/><Bar dataKey="Samarth" fill="#C99A4E" radius={[4,4,0,0]}/><Bar dataKey="Ankita" fill="#8DA9C4" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
      </div>
      <div className="panel chart-panel">
        <div className="panel-title"><div><div className="eyebrow">LAST 14 DAYS</div><h3>Study consistency</h3></div><span className="chart-tag">Hours / day</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={fortnightChart} barGap={3} margin={{top:10,right:8,left:-18,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" interval={1} tick={{fontSize:10,fill:'#7b8492'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><Tooltip/><Legend/><Bar dataKey="Samarth" fill="#C99A4E" radius={[3,3,0,0]}/><Bar dataKey="Ankita" fill="#8DA9C4" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></div>
      </div>
    </section>

    <section className={`practice-arena-section ${practiceOpen?'is-open':''}`}>
      <div className="practice-arena-top">
        <div className="practice-arena-main">
          <div className="practice-arena-icon"><Code2 size={24}/></div>
          <div className="practice-arena-copy">
            <div className="eyebrow">DSA PRACTICE</div>
            <h3>Practice Arena</h3>
            <p>Choose a topic, filter by difficulty, and find your next problem.</p>
          </div>
        </div>
        <button type="button" className="practice-arena-toggle" onClick={()=>setPracticeOpen(open=>!open)}>
          {practiceOpen?'Close arena':'Browse problems'} <ChevronDown size={15} className={practiceOpen?'is-rotated':''}/>
        </button>
      </div>
      {practiceOpen && <div className="practice-arena-browser">
        <div className="practice-filter-label">TOPIC</div>
        <div className="practice-topic-chips">
          {PRACTICE_TOPICS.map(item=><button type="button" key={item} className={practiceTopic===item?'active':''} onClick={()=>setPracticeTopic(item)}>{item}</button>)}
        </div>
        <div className="practice-filter-row">
          <span className="practice-filter-label">DIFFICULTY</span>
          <div className="practice-difficulty-filters">
            {['All','Easy','Medium','Hard'].map(level=><button type="button" key={level} className={practiceDifficulty===level?'active':''} onClick={()=>setPracticeDifficulty(level)}>{level}</button>)}
          </div>
        </div>
        <div className="practice-problem-heading"><strong>{practiceTopic}</strong><span>{PRACTICE_PROBLEMS.filter(problem=>problem.topic===practiceTopic && (practiceDifficulty==='All'||problem.difficulty===practiceDifficulty)).length} problems</span></div>
        <div className="practice-problem-list">
          {PRACTICE_PROBLEMS.filter(problem=>problem.topic===practiceTopic && (practiceDifficulty==='All'||problem.difficulty===practiceDifficulty)).map(problem=><a className="practice-problem-row" key={problem.slug} href={`https://leetcode.com/problems/${problem.slug}/`} target="_blank" rel="noreferrer">
            <span className="practice-problem-name">{problem.title}</span>
            <span className={`practice-difficulty ${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
            <ArrowUpRight size={15}/>
          </a>)}
          {PRACTICE_PROBLEMS.filter(problem=>problem.topic===practiceTopic && (practiceDifficulty==='All'||problem.difficulty===practiceDifficulty)).length===0 && <p className="practice-empty">No {practiceDifficulty} problems in this topic yet.</p>}
        </div>
        <p className="practice-arena-footnote">Problems open on LeetCode. In-portal coding and submissions will be a later upgrade.</p>
      </div>}
    </section>

    <div className="chat-section-wrap">
      <section className="section-head chat-heading">
        <div><div className="eyebrow">YOUR CONVERSATION</div><h3><MessageCircle size={19}/> Direct messages</h3><p>Open a conversation or exchange code snippets.</p></div>
      </section>
      <button type="button" className="chat-contact" onClick={openChat} aria-expanded={chatOpen}>
        <span className={`chat-contact-avatar ${otherPerson==='Ankita'?'ankita':'samarth'}`}>{otherPerson[0]}</span>
        <span className="chat-contact-details"><strong>{otherPerson}</strong><small>{chatOpen?'Conversation open':'Open conversation'}</small></span>
        {unreadMessages.length>0 && <span className="chat-unread-dot" aria-label={`${unreadMessages.length} unread messages`} title={`${unreadMessages.length} unread messages`}/>}
        <span className="chat-contact-arrow">{chatOpen?'Open':'View chat'} <ArrowUpRight size={14}/></span>
      </button>
      {chatOpen && <section className="panel chat-panel">
        <div className="chat-panel-top"><strong>Chat with {otherPerson}</strong><button type="button" className="ghost-btn" onClick={()=>setChatOpen(false)}><X size={14}/> Close</button></div>
        <div className="chat-thread" aria-live="polite">
          {chatLoading ? <div className="empty-state">Loading conversation…</div> :
            messages.length === 0 ? <div className="empty-state"><MessageCircle size={24}/><strong>No messages yet</strong><span>Start your conversation with {otherPerson}.</span></div> :
            messages.map(message=><article className={`chat-message ${message.sender===loginPerson?'mine':'theirs'}`} key={message.id}>
              <div className="chat-message-meta"><strong>{message.sender}</strong><time>{new Date(message.created_at).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</time></div>
              {message.message_type==='code' ? <div className="code-message">
                <div className="code-message-head"><span><Code2 size={14}/> {message.code_language || 'Code'}</span><button type="button" className="icon-btn" title="Copy code" onClick={()=>navigator.clipboard?.writeText(message.body)}><Copy size={14}/></button></div>
                <pre><code>{message.body}</code></pre>
              </div> : <p className="chat-message-body">{message.body}</p>}
            </article>)
          }
        </div>
        {chatError && <div className="alert error compact">{chatError}</div>}
        <form className="chat-composer" onSubmit={sendMessage}>
          <div className="chat-composer-tools">
            <button type="button" className={`ghost-btn ${codeMode?'active-tool':''}`} onClick={()=>setCodeMode(value=>!value)}><Code2 size={15}/>{codeMode?'Code message':'Add code'}</button>
            {codeMode && <label className="language-select">Language
              <select value={codeLanguage} onChange={e=>setCodeLanguage(e.target.value)}>
                <option>Python</option><option>C++</option><option>Java</option><option>JavaScript</option><option>C</option><option>SQL</option><option>Other</option>
              </select>
            </label>}
          </div>
          <textarea className={codeMode?'chat-input code-input':'chat-input'} rows={codeMode?9:3} value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} placeholder={codeMode?'Write or paste your code here…':'Write a message…'} />
          <div className="chat-send-row"><span>{codeMode?'Code is sent as text; no execution takes place.':'Messages are shared with '+otherPerson+'.'}</span><button className="primary-btn" type="submit" disabled={!messageDraft.trim()||chatSending}><Send size={15}/>{chatSending?'Sending…':'Send'}</button></div>
        </form>
      </section>}
    </div>

    <section className="section-head log-heading"><div><div className="eyebrow">DAILY CHECK-IN</div><h3>{editing?'Edit your entry':'Log a study session'}</h3><p>Each selected slot counts for the hours shown.</p></div></section>
    <form className="panel form-panel" onSubmit={saveEntry}>
      <div className="field-label">I'M LOGGING AS</div>
      <div className="person-switch"><button type="button" className="selected" disabled><span className={`avatar small ${loginPerson==='Samarth'?'samarth':'ankita'}`}>{loginPerson[0]}</span>{loginPerson}</button></div>
      <div className="field"><label htmlFor="study-date">Study date</label><input id="study-date" type="date" value={date} onChange={e=>setDate(e.target.value)} required/></div>
      <div className="slot-columns">
        <div><div className="field-label">MORNING SLOTS</div><div className="slot-grid morning">{MORNING.map(s=><button type="button" key={s} className={`slot ${slots.includes(s)?'active':''}`} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{SLOT_TIMES[s]}</small><small>2 study hours</small></button>)}<button type="button" className={`slot custom-slot ${slots.includes('C1')?'active':''}`} onClick={()=>toggleSlot('C1')}><strong>C1 <span className="custom-slot-name">(Custom)</span></strong><small className="slot-time">Flexible study block</small><small>1 study hour</small></button><button type="button" className={`slot custom-slot ${slots.includes('C2')?'active':''}`} onClick={()=>toggleSlot('C2')}><strong>C2 <span className="custom-slot-name">(Custom)</span></strong><small className="slot-time">Flexible study block</small><small>2 study hours</small></button></div></div>
        <div><div className="field-label">EVENING / NIGHT SLOTS</div><div className="slot-grid evening">{EVENING.map(s=><button type="button" key={s} className={`slot ${slots.includes(s)?'active':''}`} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{SLOT_TIMES[s]}</small><small>2 study hours</small></button>)}</div></div>
      </div>
      {conflict && <div className="alert error compact"><AlertTriangle size={16}/>{conflict} Remove one of the overlapping slots to continue.</div>}
      <div className="hours-summary"><div><span className="muted">Selected slots</span><strong>{slots.length} <small>/ 9</small></strong></div><div className="hours-total"><span className="muted">Total study time</span><strong>{slots.reduce((total,slot)=>total+(slot==='C1'?1:2),0)}<small> hrs</small></strong></div></div>
      <div className="field"><label htmlFor="topic">Topic studied</label><select id="topic" value={topic} onChange={e=>{setTopic(e.target.value);setCustomTopic('');}}><option value="">Choose a SigmaX roadmap topic…</option>{topics.map(t=><option key={t.label} value={t.value}>{t.label}</option>)}</select></div>
      <div className="field"><label htmlFor="custom-topic">Or enter a custom topic</label><input id="custom-topic" value={customTopic} onChange={e=>setCustomTopic(e.target.value)} placeholder="e.g. Two pointers, recursion practice"/></div>
      <div className="field"><label htmlFor="notes">Additional details / comments <span className="muted">(optional)</span></label><textarea id="notes" rows="4" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="What did you cover? What was difficult? Add any notes for later…"/></div>
      <div className="form-actions"><button className="primary-btn" type="submit" disabled={saving||!slots.length||!chosenTopic||!!conflict}>{saving?'Saving…':<><Plus size={17}/> {editing?'Save changes':'Add study entry'}</>}</button>{editing&&<button className="ghost-btn" type="button" onClick={resetForm}>Cancel edit</button>}</div>
    </form>

    <details className="settings panel" open={showSettings} onToggle={e=>setShowSettings(e.currentTarget.open)}>
      <summary><span><Users size={17}/> Names & preferences</span><ChevronDown size={17}/></summary>
      <div className="settings-content"><p>Default names used by the tracker.</p><div className="name-pills"><span>Samarth</span><span>Ankita</span></div><small>Names are currently fixed in this version. No PIN or account is required.</small></div>
    </details>

    <section className="section-head activity-heading"><div><div className="eyebrow">SHARED HISTORY</div><h3>Study log</h3><p>All entries, grouped by date. Switch your name above to edit your own entries.</p></div></section>
    <div className="shared-log">
      {loading?<div className="empty-state">Loading study history…</div>:Object.keys(grouped).length===0?<div className="empty-state"><NotebookPen size={25}/><strong>No sessions logged yet</strong><span>Your first study entry will appear here.</span></div>:
      Object.keys(grouped).sort((a,b)=>b.localeCompare(a)).map(day=><section className="day-group" key={day}>
        <div className="day-heading"><CalendarDays size={16}/><strong>{prettyDate(day)}</strong><span>{grouped[day].reduce((s,r)=>s+hoursFor(r),0)} total hrs logged</span></div>
        {grouped[day].map(row=><article className="log-entry" key={row.id}>
          <div className={`avatar ${row.person==='Samarth'?'samarth':'ankita'}`}>{row.person[0]}</div>
          <div className="entry-main"><div className="entry-top"><strong>{row.person}</strong><span className="entry-hours">{hoursFor(row)} hrs</span></div><div className="entry-topic">{row.topic}</div><div className="entry-slots">{(row.slots||[]).map(s=><span key={s}>{s}</span>)}</div>{row.notes&&<p className="entry-notes">{row.notes}</p>}</div>
          {row.person===person&&<div className="entry-actions"><button className="icon-btn" title="Edit your entry" onClick={()=>startEdit(row)}><Pencil size={15}/></button><button className="icon-btn danger-icon" title="Delete entry" onClick={()=>deleteEntry(row.id)}><Trash2 size={15}/></button></div>}
        </article>)}
      </section>)}
    </div>
    <footer><span>DSA STUDY TRACKER</span><span>Built for consistency · 17-week SigmaX roadmap</span></footer>
  </main>;
}
