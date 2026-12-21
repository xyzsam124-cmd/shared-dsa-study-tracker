import React, { useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Activity, ArrowRight, BookOpen, CalendarDays, Check, Clock3, Flame, LogOut, Pencil, Plus, RefreshCw, ShieldCheck, Trash2, Users, X } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = url && key ? createClient(url, key) : null;
const MORNING = ['M1','M2','M3'];
const EVENING = ['E1','E2','E3','E4'];
const SLOT_HOURS = {M1:2,M2:2,M3:2,E1:2,E2:2,E3:2,E4:2,C1:1,C2:2};
const TOPICS = ['Arrays and strings','Sorting and searching','Recursion and backtracking','Linked lists','Stacks and queues','Trees and BST','Heaps and hashing','Graphs','Greedy algorithms','Dynamic programming','OOP','Other'];
const pad = n => String(n).padStart(2,'0');
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseDate = s => { const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); };
const hours = r => (r.slots||[]).reduce((n,s)=>n+(SLOT_HOURS[s]||0),0);
const pretty = s => parseDate(s).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const norm = s => s.trim().replace(/\s+/g,' ');
const reserved = name => ['samarth','ankita'].includes(name.toLowerCase().replace(/[^a-z0-9]/g,''));

function Auth({onDone}) {
  const [mode,setMode]=useState('login');
  const [name,setName]=useState('');
  const [password,setPassword]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function submit(e) {
    e.preventDefault(); if(!supabase) return;
    const username=norm(name);
    if(username.length<2) return setError('Enter a name with at least 2 characters.');
    if(mode==='signup' && reserved(username)) return setError('Samarth and Ankita are reserved accounts. Ask the portal owner to set up those profiles.');
    if(password.length<8) return setError('Use a password with at least 8 characters.');
    const email=username.toLowerCase().replace(/[^a-z0-9]/g,'')+'@dsa-friends.com';
    if(email.startsWith('@')) return setError('Use a name containing letters or numbers.');
    setBusy(true); setError('');
    try {
      const result=mode==='signup'
        ? await supabase.auth.signUp({email,password,options:{data:{username}}})
        : await supabase.auth.signInWithPassword({email,password});
      if(result.error) throw result.error;
      if(mode==='signup' && !result.data.session) throw new Error('Email confirmation is enabled in Supabase. Turn off email confirmations for this username-based portal, then register again.');
      const user=result.data.user;
      const existing=await supabase.from('community_profiles').select('id,username').eq('id',user.id).maybeSingle();
      if(existing.error) throw existing.error;
      if(!existing.data) {
        const profile=await supabase.from('community_profiles').insert({id:user.id,username}).select().single();
        if(profile.error) {
          await supabase.auth.signOut();
          throw profile.error;
        }
      }
      onDone(result.data.session);
    } catch(err) { setError(err.message||'Unable to continue.'); }
    finally { setBusy(false); }
  }
  return <main className="auth-page"><div className="auth-glow"/><header className="brand"><span className="brand-icon"><Activity/></span><span>DSA <b>FRIENDS</b></span></header>
    <section className="auth-card"><div className="eyebrow">SHOW UP. LOG IT. LEVEL UP.</div><h1>Progress is better <em>together.</em></h1><p className="muted">A shared space to track study sessions, compare consistency and keep each other moving.</p>
      <div className="tabs"><button className={mode==='login'?'active':''} onClick={()=>{setMode('login');setError('');}}>Log in</button><button className={mode==='signup'?'active':''} onClick={()=>{setMode('signup');setError('');}}>Create profile</button></div>
      <form onSubmit={submit}><label>Your name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Samarth" autoComplete="username" required/><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==='signup'?'Create a password':'Enter your password'} autoComplete={mode==='signup'?'new-password':'current-password'} required minLength={8}/>
        {mode==='signup'&&<p className="hint">Your name becomes your login ID. Choose a password of at least 8 characters.</p>}
        {error&&<div className="alert error">{error}</div>}<button className="primary wide" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create my profile':'Enter community'} <ArrowRight size={17}/></button>
      </form><div className="secure-note"><ShieldCheck size={15}/> You can view everyone's progress; only you can change your own logs.</div>
    </section><p className="auth-foot">DSA FRIENDS COMMUNITY · BUILT FOR CONSISTENCY</p></main>;
}

function App() {
 const [session,setSession]=useState(null),[profile,setProfile]=useState(null);
 const [profiles,setProfiles]=useState([]),[logs,setLogs]=useState([]),[legacy,setLegacy]=useState([]);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const [date,setDate]=useState(dateKey(new Date())),[slots,setSlots]=useState([]),[topic,setTopic]=useState(''),[notes,setNotes]=useState(''),[editing,setEditing]=useState(null);
 useEffect(()=>{ if(!supabase){setLoading(false);return;} supabase.auth.getSession().then(({data})=>setSession(data.session)); const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(s)); return ()=>subscription.unsubscribe(); },[]);
 useEffect(()=>{ if(!session?.user){setProfile(null);setLoading(false);return;} (async()=>{setLoading(true);const {data,error}=await supabase.from('community_profiles').select('*').eq('id',session.user.id).maybeSingle();if(error)setError(error.message);setProfile(data);setLoading(false);})(); },[session]);
 async function refresh() {
  if(!session?.user)return; setLoading(true);setError('');
  const [p,l,old]=await Promise.all([
   supabase.from('community_profiles').select('*').order('username'),
   supabase.from('community_study_logs').select('*').order('study_date',{ascending:false}),
   supabase.from('study_logs').select('*').order('study_date',{ascending:false})
  ]);
  const err=p.error||l.error||old.error;if(err)setError(err.message);
  setProfiles(p.data||[]);setLogs(l.data||[]);setLegacy(old.data||[]);setLoading(false);
 }
 useEffect(()=>{if(!profile)return;refresh();const channel=supabase.channel('friends-live-'+session.user.id).on('postgres_changes',{event:'*',schema:'public',table:'community_study_logs'},refresh).on('postgres_changes',{event:'*',schema:'public',table:'study_logs'},refresh).on('postgres_changes',{event:'*',schema:'public',table:'community_profiles'},refresh).subscribe();return()=>supabase.removeChannel(channel);},[profile?.id]);
 const isLegacy=reserved(profile?.username||'');
 const allLogs=useMemo(()=>[
  ...legacy.map(r=>({...r,source:'legacy',owner:r.person})),
  ...logs.map(r=>({...r,source:'community',owner:r.username}))
 ],[legacy,logs]);
 const members=useMemo(()=>profiles.map(p=>({name:p.username})),[profiles]);
 const totals=useMemo(()=>members.map(m=>{const mine=allLogs.filter(r=>r.owner?.toLowerCase()===m.name.toLowerCase());const today=dateKey(new Date());const weekStart=new Date();weekStart.setHours(0,0,0,0);weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));const week=mine.filter(r=>r.study_date>=dateKey(weekStart));const dates=new Set(mine.map(r=>r.study_date));let streak=0,cursor=new Date();if(!dates.has(today))cursor.setDate(cursor.getDate()-1);while(dates.has(dateKey(cursor))){streak++;cursor.setDate(cursor.getDate()-1);}return {...m,total:mine.reduce((n,r)=>n+hours(r),0),week:week.reduce((n,r)=>n+hours(r),0),sessions:mine.length,streak};}).sort((a,b)=>b.total-a.total),[members,allLogs]);
 const chart=useMemo(()=>Array.from({length:7},(_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7)+i);const key=dateKey(d);const out={day:d.toLocaleDateString(undefined,{weekday:'short'})};members.forEach(m=>out[m.name]=allLogs.filter(r=>r.study_date===key&&r.owner?.toLowerCase()===m.name.toLowerCase()).reduce((n,r)=>n+hours(r),0));return out;}),[members,allLogs]);
 function toggle(s){setSlots(old=>old.includes(s)?old.filter(x=>x!==s):[...old,s]);}
 async function save(e){e.preventDefault();if(!slots.length||!topic)return;setBusy(true);setError('');const payload={study_date:date,slots,topic,notes,updated_at:new Date().toISOString()};let result;if(editing){result=editing.source==='legacy'?await supabase.from('study_logs').update({...payload,person:profile.username}).eq('id',editing.id).eq('person',profile.username):await supabase.from('community_study_logs').update({...payload,username:profile.username}).eq('id',editing.id).eq('user_id',session.user.id);}else if(isLegacy){result=await supabase.from('study_logs').insert({...payload,person:profile.username});}else{result=await supabase.from('community_study_logs').insert({...payload,user_id:session.user.id,username:profile.username});}if(result.error)setError(result.error.message);else{setNotice(editing?'Study session updated.':'Study session added.');setSlots([]);setTopic('');setNotes('');setEditing(null);await refresh();}setBusy(false);}
 function startEdit(row){setEditing({id:row.id,source:row.source});setDate(row.study_date);setSlots(row.slots||[]);setTopic(row.topic);setNotes(row.notes||'');window.scrollTo({top:0,behavior:'smooth'});}
 async function remove(row){if(!window.confirm('Delete this study entry?'))return;const q=row.source==='legacy'?supabase.from('study_logs').delete().eq('id',row.id).eq('person',profile.username):supabase.from('community_study_logs').delete().eq('id',row.id).eq('user_id',session.user.id);const {error}=await q;if(error)setError(error.message);else{setNotice('Entry deleted.');refresh();}}
 async function logout(){await supabase.auth.signOut();setSession(null);setProfile(null);}
 if(!supabase)return <main className="auth-page"><section className="auth-card"><h1>Connect Supabase</h1><p>Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.</p></section></main>;
 if(loading&&!profile)return <main className="auth-page"><div className="loading">Loading your community…</div></main>;
 if(!session||!profile)return <Auth onDone={setSession}/>;
 const ownRows=allLogs.filter(r=>r.owner?.toLowerCase()===profile.username.toLowerCase());
 const max=Math.max(1,...totals.map(t=>t.total));
 return <main className="dashboard"><header className="top"><div className="brand"><span className="brand-icon"><Activity/></span><div><span className="eyebrow">YOUR STUDY CIRCLE</span><h1>DSA Friends</h1></div></div><div className="top-actions"><span className="online"><i/> LIVE COMMUNITY</span><span className="user-pill">{profile.username}</span><button className="icon-button" onClick={refresh} title="Refresh"><RefreshCw size={17}/></button><button className="icon-button" onClick={logout} title="Log out"><LogOut size={17}/></button></div></header>
 <section className="hero"><div><div className="eyebrow">CONSISTENCY OVER INTENSITY</div><h2>Better together.<br/><em>One session at a time.</em></h2><p>Every hour counts. See the effort your friends are putting in and keep your own momentum alive.</p></div><div className="hero-mark"><BookOpen size={42}/><span>LEARN · PRACTICE · REPEAT</span></div></section>
 {error&&<div className="alert error">{error}</div>}{notice&&<div className="alert success">{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
 <section className="section-title"><div><span className="eyebrow">THE COMMUNITY</span><h2>Study leaderboard</h2><p>Everyone can see the group. You can only edit your own sessions.</p></div><span className="member-count"><Users size={17}/>{members.length} members</span></section>
 <section className="leaderboard">{totals.map((m,i)=><article className={'member-card '+(m.name.toLowerCase()===profile.username.toLowerCase()?'mine':'')} key={m.name}><div className="rank">{String(i+1).padStart(2,'0')}</div><div className="avatar">{m.name.slice(0,1).toUpperCase()}</div><div className="member-main"><strong>{m.name}{m.name.toLowerCase()===profile.username.toLowerCase()?' · You':''}</strong><span>{m.sessions} sessions · {m.streak} day streak</span><div className="progress"><i style={{width:(m.total/max*100)+'%'}}/></div></div><div className="hours-total"><strong>{m.total}</strong><span>total hrs</span><small>{m.week}h this week</small></div></article>)}</section>
 <section className="chart-card"><div className="section-title"><div><span className="eyebrow">THIS WEEK</span><h2>Daily study hours</h2></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart} margin={{top:8,right:8,left:-20,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="day"/><YAxis allowDecimals={false}/><Tooltip/><Legend/>{members.map((m,i)=><Bar key={m.name} dataKey={m.name} fill={['#b2d7c2','#a9b9e8','#e9c38c','#d6a9d8','#a8cbd5','#e5a7a7'][i%6]} radius={[4,4,0,0]}/>)}</BarChart></ResponsiveContainer></div></section>
 <div className="content-grid"><section className="panel log-form"><div className="eyebrow">YOUR CONTRIBUTION</div><h2>{editing?'Edit your study session':'Log a study session'}</h2><p className="muted">Your entry will immediately appear for everyone.</p><form onSubmit={save}><label>Study date</label><input type="date" value={date} onChange={e=>setDate(e.target.value)}/><label>Study slots</label><div className="slot-area"><div className="slot-label">MORNING</div><div className="slots">{MORNING.map(s=><button type="button" key={s} className={slots.includes(s)?'chosen':''} onClick={()=>toggle(s)}>{s}<small>2h</small></button>)}{['C1','C2'].map(s=><button type="button" key={s} className={slots.includes(s)?'chosen':''} onClick={()=>toggle(s)}>{s}<small>{SLOT_HOURS[s]}h</small></button>)}</div><div className="slot-label">EVENING / NIGHT</div><div className="slots">{EVENING.map(s=><button type="button" key={s} className={slots.includes(s)?'chosen':''} onClick={()=>toggle(s)}>{s}<small>2h</small></button>)}</div></div><label>Topic studied</label><select value={topic} onChange={e=>setTopic(e.target.value)} required><option value="">Choose a topic</option>{TOPICS.map(t=><option key={t}>{t}</option>)}</select><label>Notes <span className="muted">(optional)</span></label><textarea value={notes} onChange={e=>setNotes(e.target.value)} rows="3" placeholder="What did you learn or struggle with?"/><div className="save-row"><strong>{slots.reduce((n,s)=>n+SLOT_HOURS[s],0)} study hours selected</strong><button className="primary" disabled={busy||!slots.length||!topic}>{busy?'Saving…':<><Plus size={16}/> {editing?'Save changes':'Add session'}</>}</button>{editing&&<button type="button" className="icon-button" onClick={()=>{setEditing(null);setSlots([]);setTopic('');setNotes('');}}><X size={16}/></button>}</div></form></section>
 <section className="panel history"><div className="eyebrow">RECENT ACTIVITY</div><h2>Community study log</h2>{loading?<p>Refreshing…</p>:allLogs.length===0?<p className="empty">No sessions yet. Start the first one.</p>:allLogs.slice().sort((a,b)=>b.study_date.localeCompare(a.study_date)||String(b.created_at).localeCompare(String(a.created_at))).slice(0,80).map(row=><article className="log-row" key={row.source+'-'+row.id}><div className="avatar small-avatar">{row.owner?.slice(0,1).toUpperCase()}</div><div className="log-info"><strong>{row.owner}</strong><span>{row.topic}</span><small>{pretty(row.study_date)} · {(row.slots||[]).join(', ')}</small>{row.notes&&<p>{row.notes}</p>}</div><div className="log-right"><strong>{hours(row)}h</strong>{(row.source==='legacy'?row.owner?.toLowerCase()===profile.username.toLowerCase():row.user_id===session.user.id)&&<><button className="delete" onClick={()=>startEdit(row)} title="Edit your entry"><Pencil size={15}/></button><button className="delete" onClick={()=>remove(row)} title="Delete your entry"><Trash2 size={15}/></button></>}</div></article>)}</section></div>
 <footer>DSA FRIENDS · KEEP SHOWING UP.</footer></main>;
}
export default App;
