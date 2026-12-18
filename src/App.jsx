import React, { useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Activity, CalendarDays, Clock3, Flame, Pencil, Plus, Trash2,
  BookOpen, ChevronDown, ChevronUp, RefreshCw, AlertTriangle,
  Check, X, Users, NotebookPen
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from 'recharts';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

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
const hoursFor = row => row.is_custom ? Number(row.duration_hours || 0) : (row.slots?.length || 0) * 2;
const formatHours = value => Number.isInteger(value) ? String(value) : Number(value.toFixed(2)).toString();
const getDurationHours = (start, end) => {
  if (!start || !end) return 0;
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  let minutes = (eh * 60 + em) - (sh * 60 + sm);
  if (minutes === 0) return 0;
  if (minutes < 0) minutes += 24 * 60;
  return minutes / 60;
};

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
function overlapMessage(slots) {
  if (slots.includes('M1') && slots.includes('M2')) return 'M1 and M2 overlap from 10:00–11:00 AM.';
  if (slots.includes('M2') && slots.includes('M3')) return 'M2 and M3 overlap from 11:00 AM–12:00 PM.';
  return '';
}
function StatCard({name,stats,accent}) {
  return <section className="stat-card">
    <div className="stat-head"><span className={`avatar ${accent}`}>{name[0]}</span><strong>{name}</strong><span className="muted tiny">Personal stats</span></div>
    <div className="week-hours"><strong>{formatHours(stats.week)}</strong><span>hrs this week</span></div>
    <div className="stat-grid">
      <div><Clock3/><strong>{formatHours(stats.all)}h</strong><span>All time</span></div>
      <div><CalendarDays/><strong>{stats.days}</strong><span>Days logged this week</span></div>
      <div><Flame/><strong>{stats.streak}</strong><span>Current streak</span></div>
    </div>
  </section>;
}

export default function App() {
  const today = useMemo(()=>new Date(),[]);
  const [person,setPerson] = useState('Samarth');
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
  const [customSession,setCustomSession] = useState(false);
  const [startTime,setStartTime] = useState('');
  const [endTime,setEndTime] = useState('');

  async function loadRows() {
    if (!supabase) { setLoading(false); return; }
    setLoading(true);
    const {data,error} = await supabase.from('study_logs').select('*').order('study_date',{ascending:false}).order('created_at',{ascending:false});
    if (error) setError(error.message); else { setRows(data || []); setError(''); }
    setLoading(false);
  }
  useEffect(()=>{ loadRows(); },[]);
  useEffect(()=>{
    if (!supabase) return;
    const channel = supabase.channel('study-logs-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'study_logs'},()=>loadRows())
      .subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  },[]);
  const chosenTopic = customTopic.trim() || topic.trim();
  const conflict = overlapMessage(slots);
  const customDuration = getDurationHours(startTime,endTime);
  const customTimeValid = customSession && !!startTime && !!endTime && customDuration >= 1;
  const stats = useMemo(()=>Object.fromEntries(PEOPLE.map(p=>[p,getStats(rows,p,today)])),[rows,today]);
  const weekChart = useMemo(()=>makeWeekChartData(rows,today),[rows,today]);
  const fortnightChart = useMemo(()=>makeChartData(rows,14,today),[rows,today]);
  const topics = ROADMAP.map(([week,name])=>({label:`${week} · ${name}`,value:name}));

  function toggleSlot(slot) { setSlots(old=>old.includes(slot)?old.filter(s=>s!==slot):[...old,slot]); }
  function resetForm() { setSlots([]); setTopic(''); setCustomTopic(''); setNotes(''); setEditing(null); setCustomSession(false); setStartTime(''); setEndTime(''); }
  function startEdit(row) {
    setEditing(row.id); setPerson(row.person); setDate(row.study_date);
    setSlots(row.slots || []); setTopic(row.topic); setCustomTopic(''); setNotes(row.notes || '');
    setCustomSession(!!row.is_custom); setStartTime(row.start_time || ''); setEndTime(row.end_time || '');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  async function saveEntry(e) {
    e.preventDefault();
    if (!supabase) return;
    if ((!customSession && !slots.length) || (customSession && !customTimeValid) || !chosenTopic || (!customSession && conflict)) return;
    setSaving(true); setNotice(''); setError('');
    const payload = customSession
      ? {person,study_date:date,slots:[],topic:chosenTopic,notes,is_custom:true,start_time:startTime,end_time:endTime,duration_hours:Number(customDuration.toFixed(2))}
      : {person,study_date:date,slots:[...slots].sort(),topic:chosenTopic,notes,is_custom:false,start_time:null,end_time:null,duration_hours:null};
    const result = editing
      ? await supabase.from('study_logs').update({...payload,updated_at:new Date().toISOString()}).eq('id',editing)
      : await supabase.from('study_logs').insert(payload);
    if (result.error) setError(result.error.message);
    else { setNotice(editing?'Entry updated.':'Study session saved.'); resetForm(); await loadRows(); }
    setSaving(false);
  }
  async function deleteEntry(id) {
    if (!supabase || !window.confirm('Delete this study entry?')) return;
    const {error} = await supabase.from('study_logs').delete().eq('id',id);
    if (error) setError(error.message); else { setNotice('Entry deleted.'); await loadRows(); }
  }
  const grouped = rows.reduce((acc,row)=>{ (acc[row.study_date] ||= []).push(row); return acc; },{});

  if (!supabase) return <main className="page"><div className="setup-card">
    <div className="brand-mark"><Activity/></div><h1>Connect your Supabase project</h1>
    <p className="muted">The app is ready. Add your Supabase Project URL and publishable/anon key as environment variables to connect the shared database.</p>
    <ol><li>Copy <code>.env.example</code> to <code>.env</code>.</li><li>Fill in <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.</li><li>Restart the dev server, or add the same variables in Vercel before deploying.</li></ol>
  </div></main>;

  return <main className="page">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Activity/></div><div><div className="eyebrow">SAMARTH × ANKITA</div><h1>DSA Study Tracker</h1></div></div>
      <div className="live-pill"><span/> Shared workspace</div>
    </header>

    <section className="intro">
      <div><div className="eyebrow">CONSISTENCY OVER INTENSITY</div><h2>Your progress, <em>in hours.</em></h2><p>Log your sessions. Keep each other accountable.</p></div>
      <div className="intro-icon"><BookOpen size={30}/></div>
    </section>

    {error && <div className="alert error"><AlertTriangle size={17}/>{error}</div>}
    {notice && <div className="alert success"><Check size={17}/>{notice}<button className="icon-btn" onClick={()=>setNotice('')}><X size={15}/></button></div>}

    <section className="section-head"><div><div className="eyebrow">OVERVIEW</div><h3>Your stats</h3></div><button className="ghost-btn" onClick={loadRows}><RefreshCw size={15}/> Refresh</button></section>
    <div className="stats-row">
      <StatCard name="Samarth" stats={stats.Samarth} accent="green"/>
      <StatCard name="Ankita" stats={stats.Ankita} accent="blue"/>
    </div>

    <section className="charts-grid">
      <div className="panel chart-panel">
        <div className="panel-title"><div><div className="eyebrow">THIS WEEK</div><h3>Daily study hours</h3></div><span className="chart-tag">Mon – Sun</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={weekChart} barGap={5} margin={{top:10,right:8,left:-18,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><Tooltip/><Legend/><Bar dataKey="Samarth" fill="#269b73" radius={[4,4,0,0]}/><Bar dataKey="Ankita" fill="#6289d8" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
      </div>
      <div className="panel chart-panel">
        <div className="panel-title"><div><div className="eyebrow">LAST 14 DAYS</div><h3>Study consistency</h3></div><span className="chart-tag">Hours / day</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={fortnightChart} barGap={3} margin={{top:10,right:8,left:-18,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" interval={1} tick={{fontSize:10,fill:'#7b8492'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><Tooltip/><Legend/><Bar dataKey="Samarth" fill="#269b73" radius={[3,3,0,0]}/><Bar dataKey="Ankita" fill="#6289d8" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></div>
      </div>
    </section>

    <section className="section-head log-heading"><div><div className="eyebrow">DAILY CHECK-IN</div><h3>{editing?'Edit your entry':'Log a study session'}</h3><p>Each selected slot counts as 2 study hours.</p></div></section>
    <form className="panel form-panel" onSubmit={saveEntry}>
      <div className="field-label">I'M LOGGING AS</div>
      <div className="person-switch">{PEOPLE.map(p=><button type="button" key={p} className={person===p?'selected':''} onClick={()=>setPerson(p)}><span className={`avatar small ${p==='Samarth'?'green':'blue'}`}>{p[0]}</span>{p}</button>)}</div>
      <div className="field"><label htmlFor="study-date">Study date</label><input id="study-date" type="date" value={date} onChange={e=>setDate(e.target.value)} required/></div>
      <div className="slot-columns">
        <div><div className="field-label">MORNING SLOTS</div><div className="slot-grid morning">{MORNING.map(s=><button type="button" key={s} className={`slot ${slots.includes(s)?'active':''}`} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{SLOT_TIMES[s]}</small><small>2 study hours</small></button>)}</div></div>
        <div><div className="field-label">EVENING / NIGHT SLOTS</div><div className="slot-grid evening">{EVENING.map(s=><button type="button" key={s} className={`slot ${slots.includes(s)?'active':''}`} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{SLOT_TIMES[s]}</small><small>2 study hours</small></button>)}</div></div>
      </div>
      <div className="custom-session panel">
        <label className="custom-toggle"><input type="checkbox" checked={customSession} onChange={e=>setCustomSession(e.target.checked)}/> Log a custom time session instead</label>
        {customSession && <div className="custom-time-fields">
          <div className="field"><label htmlFor="custom-start">Start time</label><input id="custom-start" type="time" value={startTime} onChange={e=>setStartTime(e.target.value)} required/></div>
          <div className="field"><label htmlFor="custom-end">End time</label><input id="custom-end" type="time" value={endTime} onChange={e=>setEndTime(e.target.value)} required/></div>
          <div className="custom-duration"><span className="muted">Calculated duration</span><strong>{customTimeValid ? `${formatHours(customDuration)} hours` : 'Minimum 1 hour'}</strong></div>
        </div>}
      </div>
      {conflict && !customSession && <div className="alert error compact"><AlertTriangle size={16}/>{conflict} Remove one of the overlapping slots to continue.</div>}
      <div className="hours-summary"><div><span className="muted">Selected slots</span><strong>{customSession ? 'Custom' : <>{slots.length} <small>/ 7</small></>}</strong></div><div className="hours-total"><span className="muted">Total study time</span><strong>{customSession && customTimeValid ? formatHours(customDuration) : customSession ? '—' : slots.length*2}<small> hrs</small></strong></div></div>
      <div className="field"><label htmlFor="topic">Topic studied</label><select id="topic" value={topic} onChange={e=>{setTopic(e.target.value);setCustomTopic('');}}><option value="">Choose a SigmaX roadmap topic…</option>{topics.map(t=><option key={t.label} value={t.value}>{t.label}</option>)}</select></div>
      <div className="field"><label htmlFor="custom-topic">Or enter a custom topic</label><input id="custom-topic" value={customTopic} onChange={e=>setCustomTopic(e.target.value)} placeholder="e.g. Two pointers, recursion practice"/></div>
      <div className="field"><label htmlFor="notes">Additional details / comments <span className="muted">(optional)</span></label><textarea id="notes" rows="4" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="What did you cover? What was difficult? Add any notes for later…"/></div>
      <div className="form-actions"><button className="primary-btn" type="submit" disabled={saving||(!customSession&&!slots.length)||(customSession&&!customTimeValid)||!chosenTopic||(!customSession&&!!conflict)}>{saving?'Saving…':<><Plus size={17}/> {editing?'Save changes':'Add study entry'}</>}</button>{editing&&<button className="ghost-btn" type="button" onClick={resetForm}>Cancel edit</button>}</div>
    </form>

    <details className="settings panel" open={showSettings} onToggle={e=>setShowSettings(e.currentTarget.open)}>
      <summary><span><Users size={17}/> Names & preferences</span><ChevronDown size={17}/></summary>
      <div className="settings-content"><p>Default names used by the tracker.</p><div className="name-pills"><span>Samarth</span><span>Ankita</span></div><small>Names are currently fixed in this version. No PIN or account is required.</small></div>
    </details>

    <section className="section-head activity-heading"><div><div className="eyebrow">SHARED HISTORY</div><h3>Study log</h3><p>All entries, grouped by date. Switch your name above to edit your own entries.</p></div></section>
    <div className="shared-log">
      {loading?<div className="empty-state">Loading study history…</div>:Object.keys(grouped).length===0?<div className="empty-state"><NotebookPen size={25}/><strong>No sessions logged yet</strong><span>Your first study entry will appear here.</span></div>:
      Object.keys(grouped).sort((a,b)=>b.localeCompare(a)).map(day=><section className="day-group" key={day}>
        <div className="day-heading"><CalendarDays size={16}/><strong>{prettyDate(day)}</strong><span>{formatHours(grouped[day].reduce((s,r)=>s+hoursFor(r),0))} total hrs logged</span></div>
        {grouped[day].map(row=><article className="log-entry" key={row.id}>
          <div className={`avatar ${row.person==='Samarth'?'green':'blue'}`}>{row.person[0]}</div>
          <div className="entry-main"><div className="entry-top"><strong>{row.person}</strong><span className="entry-hours">{formatHours(hoursFor(row))} hrs</span></div><div className="entry-topic">{row.topic}</div>{row.is_custom ? <div className="entry-slots"><span>{row.start_time} – {row.end_time}</span><span>{formatHours(hoursFor(row))} hrs</span></div> : <div className="entry-slots">{(row.slots||[]).map(s=><span key={s}>{s}</span>)}</div>}{row.notes&&<p className="entry-notes">{row.notes}</p>}</div>
          {row.person===person&&<div className="entry-actions"><button className="icon-btn" title="Edit your entry" onClick={()=>startEdit(row)}><Pencil size={15}/></button><button className="icon-btn danger-icon" title="Delete entry" onClick={()=>deleteEntry(row.id)}><Trash2 size={15}/></button></div>}
        </article>)}
      </section>)}
    </div>
    <footer><span>DSA STUDY TRACKER</span><span>Built for consistency · 17-week SigmaX roadmap</span></footer>
  </main>;
}
