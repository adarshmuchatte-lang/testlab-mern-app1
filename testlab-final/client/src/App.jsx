import { useEffect, useState, useRef } from 'react';
import { Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpenCheck, BarChart3, CircleHelp, Clock3, FileCheck2, LayoutDashboard, LogOut, ShieldCheck, Sparkles, UserRound, Menu, X, CheckCircle2, Activity, Fingerprint, Gauge, Code2, Layers3, Timer, Zap, Trophy, Command } from 'lucide-react';
import { api, clearSession, getUser, setSession } from './lib/api.js';

function Protected({ children, admin = false }) { const user = getUser(); if (!user) return <Navigate to="/login" replace />; if (admin && user.role !== 'admin') return <Navigate to="/dashboard" replace />; return children; }
function Shell({ children }) {
 const [user, setUser] = useState(getUser());
 const [menu, setMenu] = useState(false);
 const nav = useNavigate();
 const loc = useLocation();
 useEffect(() => { setUser(getUser()); setMenu(false); }, [loc.pathname]);
 const logout = () => { clearSession(); setUser(null); nav('/'); };
 return <div className="app-shell"><header className="topbar"><Link className="brand" to="/" aria-label="TestLab home"><span className="brand-mark"><Command size={21}/></span><span className="brand-wordmark">test<span className="brand-accent">lab</span><small>ASSESSMENT / ENGINE</small></span></Link><div className="header-status"><span className="status-pulse"/> ASSESSMENT MODE <span className="header-status-version">v3.0</span></div><button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button><nav className={menu ? 'nav-links nav-open' : 'nav-links'}>{user ? <><Link to="/dashboard">Workspace</Link><Link to="/history">My attempts</Link>{user.role === 'admin' && <Link to="/admin">Question bank</Link>}<span className="nav-user"><span className="avatar">{user.name?.[0]?.toUpperCase()}</span>{user.name?.split(' ')[0]}</span><button className="btn btn-quiet btn-small" onClick={logout}><LogOut size={15}/> Sign out</button></> : <><Link to="/#features">Platform</Link><Link to="/login">Sign in</Link><Link className="btn btn-primary btn-small nav-cta" to="/register">Get started <ArrowUpRight size={15}/></Link></>}</nav></header>{children}<footer className="footer"><span>© 2026 TESTLAB <span className="footer-separator">/</span> BUILD YOUR PROOF.</span><span><ShieldCheck size={14}/> SECURE ASSESSMENT FLOW <i className="footer-live-dot"/></span></footer></div>;
}

function Home() {
 const [selectedDemo, setSelectedDemo] = useState('B');
 const demoOptions = [
  { key: 'A', text: 'Store passwords as plain text' },
  { key: 'B', text: 'Hash passwords before storage' },
  { key: 'C', text: 'Expose API secrets in the browser' },
  { key: 'D', text: 'Skip server-side validation' }
 ];
 return <Shell><main className="home-page">
  <section className="hero hero-premium">
   <div className="hero-copy">
    <div className="eyebrow hero-kicker"><span className="live-dot"/> THE NEXT-GEN ASSESSMENT SPACE <span className="kicker-divider"/> 01—04</div>
    <h1>Make your<br/>knowledge <span className="gradient-text">visible.</span></h1>
    <p className="hero-sub">A focused test experience for people who would rather <em>show</em> what they know than talk about it. Ten questions. Ten minutes. Your result, made clear.</p>
    <div className="hero-actions"><Link to="/register" className="btn btn-primary btn-lg">Enter the test lab <ArrowUpRight size={18}/></Link><Link to="/#features" className="btn btn-outline btn-lg"><span className="play-dot">↘</span> Explore the system</Link></div>
    <div className="hero-proof"><span className="proof-icon"><ShieldCheck size={16}/></span><span>Secure by design</span><span className="proof-separator"/><span className="proof-icon proof-icon-lime"><Activity size={16}/></span><span>Built for focus</span><span className="proof-separator"/><span className="proof-live"><span className="live-dot"/> READY</span></div>
    <div className="hero-bottomline"><span>DESIGNED FOR THINKING, NOT DISTRACTION</span><span className="hero-coordinate">BUILD / LEARN / REPEAT</span></div>
   </div>
   <div className="hero-visual" aria-label="Interactive preview of the TestLab assessment interface">
    <div className="scene-grid"/><div className="scene-halo"><div className="scene-orbit scene-orbit-a"/><div className="scene-orbit scene-orbit-b"/><div className="scene-orbit scene-orbit-c"/><div className="scene-core"><div className="core-mark"><Command size={34}/></div><span>TL / 026</span></div><span className="scene-node node-one"/><span className="scene-node node-two"/><span className="scene-node node-three"/></div>
    <div className="hero-window"><div className="window-topbar"><div className="window-brand"><span className="window-brand-mark"><Zap size={13}/></span><span>TESTLAB <small>/ QUICK PREVIEW</small></span></div><span className="window-status"><span className="live-dot"/> ACTIVE</span><span className="window-dots"><i/><i/><i/></span></div><div className="window-content"><div className="window-label-row"><span className="window-kicker">KNOWLEDGE CHECK</span><span className="window-step">04 <i>/</i> 10</span></div><div className="window-progress"><span style={{width:'40%'}}/></div><h3>What is the safest way to store a user's password?</h3><p className="window-caption">Select the single best answer.</p><div className="demo-options">{demoOptions.map((option) => <button type="button" key={option.key} className={`demo-option ${selectedDemo===option.key?'demo-option-selected':''}`} onClick={() => setSelectedDemo(option.key)}><span className="demo-option-letter">{option.key}</span><span>{option.text}</span><span className="demo-option-check">{selectedDemo===option.key?<CheckCircle2 size={16}/>:null}</span></button>)}</div><div className="window-footer"><span className="window-timer"><Timer size={15}/> <span>08:42 <small>REMAINING</small></span></span><span className="window-footer-note"><ShieldCheck size={14}/> Answers protected</span><span className="window-next">NEXT <ArrowRight size={14}/></span></div></div></div>
    <div className="floating-chip chip-top"><span className="chip-symbol chip-symbol-lime"><Gauge size={17}/></span><span><b>10:00</b><small>ONE FOCUSED SESSION</small></span><span className="chip-signal">↗</span></div>
    <div className="floating-chip chip-bottom"><span className="chip-symbol chip-symbol-violet"><Fingerprint size={18}/></span><span><b>Server-scored</b><small>NO ANSWERS EXPOSED</small></span><span className="chip-secure"><ShieldCheck size={14}/></span></div>
    <div className="scene-caption"><span>FIG. 01</span><span>THE ASSESSMENT ENGINE</span><span className="caption-line"/></div>
   </div>
  </section>
  <div className="signal-strip"><div className="signal-track"><span><Fingerprint/> BUILT AROUND TRUST</span><i>✳</i><span><Timer/> TEN-MINUTE FOCUS</span><i>✳</i><span><BarChart3/> RESULTS THAT MAKE SENSE</span><i>✳</i><span><Code2/> FULL-STACK, NOT A MOCKUP</span><i>✳</i><span><Fingerprint/> BUILT AROUND TRUST</span><i>✳</i><span><Timer/> TEN-MINUTE FOCUS</span><i>✳</i><span><BarChart3/> RESULTS THAT MAKE SENSE</span><i>✳</i><span><Code2/> FULL-STACK, NOT A MOCKUP</span><i>✳</i></div></div>
  <section className="stats-strip stats-strip-premium" aria-label="Platform highlights"><div><strong>10<span>×</span></strong><span>Questions per session</span></div><div><strong>10<span> min</span></strong><span>One clean focus window</span></div><div><strong>100<span>%</span></strong><span>Server-side scoring</span></div><div><strong>∞</strong><span>Room to improve</span></div></section>
  <section className="features-section" id="features"><div className="section-heading section-heading-premium"><div className="eyebrow"><span className="section-index">02</span> BUILT FOR THE MOMENT THAT MATTERS</div><h2>Not another boring quiz.<br/><span className="muted-heading">A sharper way to prove it.</span></h2><p>Every part of the experience has one job: keep the focus on what you know.</p></div><div className="feature-grid feature-grid-premium"><Feature icon={<Timer/>} number="01" title="Stay in the zone" text="A persistent 10-minute countdown and one-question-at-a-time flow keep your attention exactly where it belongs."/><Feature icon={<Trophy/>} number="02" title="See the full picture" text="Get a clear score, correct and incorrect answers, and useful explanations as soon as the test is submitted."/><Feature icon={<Layers3/>} number="03" title="Progress you can track" text="Every attempt is recorded with its score, date and duration, so improvement has a paper trail."/><Feature icon={<Fingerprint/>} number="04" title="Fair from the core" text="Correct answers stay on the server. Authenticated sessions and server-side evaluation put integrity first."/></div><div className="feature-footnote"><span className="footnote-star">✳</span><span>LESS NOISE. MORE SIGNAL. BETTER PROOF.</span><span className="footnote-line"/><span className="footnote-count">04 CAPABILITIES / 01 MISSION</span></div></section>
  <section className="bottom-cta bottom-cta-premium"><div className="cta-orbit"/><div className="cta-copy"><div className="eyebrow"><span className="live-dot"/> YOUR MOVE</div><h2>Potential is a theory.<br/><span>Proof is a result.</span></h2><p>Create your account. Take the challenge. See what you can do.</p></div><Link to="/register" className="btn btn-light btn-lg cta-button">Start your first session <ArrowUpRight size={18}/></Link><div className="cta-stamp"><span>TEST</span><b>LAB</b><small>EST. 2026</small></div></section>
 </main></Shell>;
}

function Feature({ icon, number, title, text }) { return <article className={`feature-card feature-card-${number}`}><div className="feature-card-top"><span className="feature-icon">{icon}</span><span className="feature-number">{number}<span> / 04</span></span></div><h3>{title}</h3><p>{text}</p><div className="feature-card-bottom"><span>EXPLORE CAPABILITY</span><ArrowUpRight size={15}/></div></article>; }

function Auth({ mode }) { const [form,setForm]=useState({name:'',email:'',password:''}); const [error,setError]=useState(''); const [busy,setBusy]=useState(false); const nav=useNavigate(); const isRegister=mode==='register'; const change=e=>setForm({...form,[e.target.name]:e.target.value}); async function submit(e){e.preventDefault();setBusy(true);setError('');try{const data=await api(`/auth/${isRegister?'register':'login'}`,{method:'POST',body:JSON.stringify(form)});setSession(data.token,data.user);nav(data.user.role==='admin'?'/admin':'/dashboard');}catch(err){setError(err.message);}finally{setBusy(false);}} return <Shell><main className="auth-layout"><div className="auth-side"><div className="eyebrow"><ShieldCheck size={15}/> A BETTER WAY TO ASSESS</div><h1>{isRegister?'Your next chapter':'Welcome back'}<br/><span className="gradient-text">starts here.</span></h1><p>Take a breath, focus on the question in front of you, and give it your best.</p><div className="auth-points"><span><CheckCircle2/> Simple, secure sign-in</span><span><CheckCircle2/> Clear and focused test flow</span><span><CheckCircle2/> Results and attempt history</span></div></div><div className="auth-card"><div className="auth-card-head"><span className="auth-symbol"><UserRound/></span><h2>{isRegister?'Create your account':'Sign in to TestLab'}</h2><p>{isRegister?'A few details and you’re ready to go.':'Pick up where you left off.'}</p></div><form onSubmit={submit} className="form-stack">{isRegister&&<label>Full name<input name="name" autoComplete="name" value={form.name} onChange={change} placeholder="Your full name" required minLength={2} maxLength={80}/></label>}<label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label><label>Password<input name="password" type="password" autoComplete={isRegister?'new-password':'current-password'} value={form.password} onChange={change} placeholder={isRegister?'At least 8 characters':'Enter your password'} minLength={isRegister?8:1} required/></label>{error&&<div className="alert-error">{error}</div>}<button className="btn btn-primary btn-full btn-lg" disabled={busy}>{busy?'Please wait…':isRegister?'Create account':'Sign in'} <ArrowRight size={17}/></button></form><div className="auth-switch">{isRegister?'Already have an account?':'New to TestLab?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Sign in':'Create an account'}</Link></div><div className="privacy-note"><ShieldCheck size={15}/> Your account details are handled securely.</div></div></main></Shell>; }
function Dashboard() { const user=getUser(); const [history,setHistory]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState(''); const nav=useNavigate(); useEffect(()=>{api('/tests/history').then(d=>setHistory(d.attempts)).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[]); const start=()=>nav('/test'); const best=history.length?Math.max(...history.map(a=>Math.round(a.score/a.total*100))):null; return <Shell><main className="page-wrap"><div className="welcome-row"><div><div className="eyebrow">YOUR LEARNING SPACE</div><h1>Good to see you, {user?.name?.split(' ')[0]||'there'}<span className="wave">.</span></h1><p>Ready to focus and do your best? Your next assessment is one click away.</p></div><span className="welcome-avatar">{user?.name?.[0]?.toUpperCase()}</span></div><section className="dashboard-banner"><div className="banner-copy"><span className="pill pill-soft"><span className="live-dot"/> ASSESSMENT AVAILABLE</span><h2>One test. Ten questions.<br/>A chance to show your skills.</h2><p>You’ll have 10 minutes to complete the test. You can move between questions and review your choices before submitting.</p><button className="btn btn-primary btn-lg" onClick={start}>Start test <ArrowRight size={18}/></button></div><div className="banner-art"><div className="art-circle"><BookOpenCheck size={66}/></div><span className="art-spark spark-a">✳</span><span className="art-spark spark-b">✦</span></div></section><div className="section-title-row"><div><h2>Your overview</h2><p>A quick look at your assessment progress.</p></div><Link to="/history" className="text-link">View history <ArrowRight size={15}/></Link></div><div className="metric-grid"><Metric icon={<FileCheck2/>} label="Total attempts" value={loading?'—':history.length} note="Assessments completed"/><Metric icon={<BarChart3/>} label="Best score" value={best===null?'—':`${best}%`} note="Your highest result"/><Metric icon={<Clock3/>} label="Last attempt" value={loading?'—':history[0]?new Date(history[0].submittedAt).toLocaleDateString(undefined,{day:'numeric',month:'short'}):'—'} note={history.length?'Keep building consistency':'Your first test awaits'}/></div><div className="section-title-row history-heading"><div><h2>Recent attempts</h2><p>Your latest test activity.</p></div></div>{error&&<div className="alert-error">{error}</div>}{loading?<div className="empty-card">Loading your attempts…</div>:history.length?<div className="table-card"><div className="attempt-table-head"><span>ASSESSMENT</span><span>DATE</span><span>SCORE</span><span>STATUS</span></div>{history.slice(0,4).map(a=><div className="attempt-row" key={a._id}><div className="attempt-name"><span className="table-icon"><BookOpenCheck size={17}/></span><span><b>Mini Online Test</b><small>{a.total} questions · {formatDuration(a.durationSeconds)}</small></span></div><span>{new Date(a.submittedAt).toLocaleDateString()}</span><b>{a.score}/{a.total}</b><span className="status-complete">Completed</span></div>)}</div>:<div className="empty-card"><span className="empty-icon"><BookOpenCheck/></span><h3>Your first result starts here</h3><p>You haven’t completed an assessment yet. Take your first test and your results will appear here.</p><button className="btn btn-outline" onClick={start}>Start your first test <ArrowRight size={16}/></button></div>}</main></Shell>; }
function Metric({icon,label,value,note}){return <div className="metric-card"><div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span></div><strong>{value}</strong><small>{note}</small></div>}
function formatDuration(s=0){return `${Math.floor(s/60)}m ${s%60}s`}
function TestPage() {
 const nav = useNavigate();
 const [session, setSessionState] = useState(null);
 const [answers, setAnswers] = useState({});
 const [index, setIndex] = useState(0);
 const [seconds, setSeconds] = useState(600);
 const [error, setError] = useState('');
 const [busy, setBusy] = useState(false);
 const [confirm, setConfirm] = useState(false);
 const [pendingSaves, setPendingSaves] = useState(0);
 const saveQueue = useRef(Promise.resolve());
 const submitRef = useRef(null);
 const busyRef = useRef(false);
 const answersRef = useRef(answers);
 answersRef.current = answers;

 useEffect(() => {
   let cancelled = false;
   api('/tests/start', { method: 'POST', body: JSON.stringify({}) })
     .then((data) => {
       if (cancelled) return;
       if (data.completedResult) {
         nav('/result', { state: data.completedResult, replace: true });
         return;
       }
       if (!data.sessionId || !Array.isArray(data.questions) || !data.questions.length) {
         throw new Error('Your previous session just closed. Return to the dashboard and review your history.');
       }
       setSessionState(data);
       setSeconds(data.remainingSeconds ?? data.durationSeconds ?? 600);
       const restored = {};
       data.questions.forEach((question, questionIndex) => {
         const saved = data.answers?.[questionIndex];
         if (Number.isInteger(saved) && saved >= 0 && saved <= 3) restored[question.id] = saved;
       });
       setAnswers(restored);
     })
     .catch((e) => { if (!cancelled) setError(e.message); });
   return () => { cancelled = true; };
 }, [nav]);

 useEffect(() => {
   if (!session || busy) return;
   const timer = setInterval(() => {
     setSeconds((remaining) => {
       if (remaining <= 1) {
         clearInterval(timer);
         setTimeout(() => submitRef.current?.(true), 0);
         return 0;
       }
       return remaining - 1;
     });
   }, 1000);
   return () => clearInterval(timer);
 }, [session, busy]);

 function chooseAnswer(questionIndex, choice) {
   if (!session || busyRef.current) return;
   const question = session.questions[questionIndex];
   if (!question) return;
   setAnswers((previous) => ({ ...previous, [question.id]: choice }));
   setError('');
   setPendingSaves((count) => count + 1);
   const save = saveQueue.current
     .catch(() => {})
     .then(() => api(`/tests/${session.sessionId}/answer`, {
       method: 'PUT',
       body: JSON.stringify({ index: questionIndex, choice })
     }));
   saveQueue.current = save
     .catch((e) => { setError(e.message); })
     .finally(() => setPendingSaves((count) => Math.max(0, count - 1)));
 }

 async function submit(timedOut = false) {
   if (!session || busyRef.current) return;
   busyRef.current = true;
   setBusy(true);
   setError('');
   try {
     // Flush answer autosaves first. The final payload reconciles the latest visible choices.
     await saveQueue.current;
     const latestAnswers = answersRef.current;
     const data = await api('/tests/submit', {
       method: 'POST',
       body: JSON.stringify({
         sessionId: session.sessionId,
         timedOut,
         answers: session.questions.map((question) => ({
           questionId: question.id,
           selectedIndex: latestAnswers[question.id] ?? null
         }))
       })
     });
     nav('/result', { state: data, replace: true });
   } catch (e) {
     setError(e.message);
     busyRef.current = false;
     setBusy(false);
   }
 }
 submitRef.current = submit;

 const q = session?.questions[index];
 const answered = Object.keys(answers).length;
 if (error && !session) return <Shell><main className="page-wrap"><div className="error-panel"><CircleHelp size={35}/><h2>Unable to start the test</h2><p>{error}</p><button className="btn btn-primary" onClick={() => nav('/dashboard')}>Back to dashboard</button></div></main></Shell>;
 return <Shell><main className="test-wrap">
   {!session ? <div className="empty-card">Preparing your test…</div> : <>
     <div className="test-header"><div><Link to="/dashboard" className="back-link">← Dashboard</Link><h1>Mini Online Test</h1><p>Your answers save as you go. You can return to this session before time expires.</p></div><div className={`timer-box ${seconds < 60 ? 'timer-warning' : ''}`}><Clock3 size={20}/><span><small>TIME REMAINING</small><b>{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</b></span></div></div>
     <div className="test-progress-row"><span>Question <b>{index + 1}</b> of {session.questions.length}</span><span>{answered} answered{pendingSaves > 0 ? ' · Saving…' : ' · Saved'}</span></div>
     <div className="test-progress"><span style={{ width: `${((index + 1) / session.questions.length) * 100}%` }}/></div>
     <div className="test-layout">
       <section className="question-card">
         <div className="question-kicker"><span>QUESTION {String(index + 1).padStart(2, '0')}</span><span className="pill pill-neutral">1 POINT</span></div>
         <h2>{q?.text}</h2><p className="select-hint">Choose one answer from the options below.</p>
         <div className="options-list">{q?.options.map((option, i) => <button key={i} className={`answer-option ${answers[q.id] === i ? 'answer-selected' : ''}`} onClick={() => chooseAnswer(index, i)} disabled={busy}><span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span><span className="option-radio">{answers[q.id] === i && <span/>}</span></button>)}</div>
         <div className="question-footer"><button className="btn btn-outline" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0 || busy}>← Previous</button>{index < session.questions.length - 1 ? <button className="btn btn-primary" onClick={() => setIndex((i) => Math.min(session.questions.length - 1, i + 1))} disabled={busy}>Next question <ArrowRight size={16}/></button> : <button className="btn btn-primary" onClick={() => setConfirm(true)} disabled={busy}>Review & submit <CheckCircle2 size={16}/></button>}</div>
         {error && <div className="alert-error">{error}</div>}
       </section>
       <aside className="question-sidebar"><div className="side-panel"><h3>Question navigator</h3><p>Jump to any question to review your answers.</p><div className="question-grid">{session.questions.map((item, i) => <button key={item.id} onClick={() => setIndex(i)} className={`${index === i ? 'q-current' : ''} ${answers[item.id] !== undefined ? 'q-answered' : ''}`} aria-label={`Question ${i + 1}`} disabled={busy}>{i + 1}</button>)}</div><div className="legend"><span><i className="legend-current"/> Current</span><span><i className="legend-answered"/> Answered</span><span><i className="legend-unanswered"/> Unanswered</span></div><div className="side-divider"/><div className="side-summary"><span>Answered</span><b>{answered}/{session.questions.length}</b></div><div className="side-summary"><span>Remaining</span><b>{session.questions.length - answered}</b></div><button className="btn btn-primary btn-full" onClick={() => setConfirm(true)} disabled={busy}>Submit test</button></div><div className="fairness-note"><ShieldCheck size={17}/><span><b>Fair assessment</b><small>Answers are saved to your session and scored securely on the server.</small></span></div></aside>
     </div>
   </>}
   {confirm && <div className="modal-backdrop"><div className="confirm-modal"><span className="modal-icon"><FileCheck2/></span><h2>Ready to submit?</h2><p>You’ve answered <b>{answered} of {session?.questions.length}</b> questions. Unanswered questions will be marked incorrect.</p><div className="modal-stats"><span>Answered<b>{answered}</b></span><span>Unanswered<b>{(session?.questions.length || 0) - answered}</b></span></div>{error && <div className="alert-error">{error}</div>}<div className="modal-actions"><button className="btn btn-outline" onClick={() => setConfirm(false)} disabled={busy}>Keep reviewing</button><button className="btn btn-primary" onClick={() => submit(false)} disabled={busy}>{busy ? 'Submitting…' : 'Submit test'} <ArrowRight size={16}/></button></div></div></div>}
 </main></Shell>;
}

function ResultPage(){const nav=useNavigate();const loc=useLocation();const [data,setData]=useState(loc.state||null);const [error,setError]=useState('');useEffect(()=>{if(!data)nav('/history',{replace:true});},[data]);if(!data)return <Shell><main className="page-wrap"><div className="empty-card">Loading result…</div></main></Shell>;const {attempt,details}=data;const pct=Math.round(attempt.score/attempt.total*100);return <Shell><main className="page-wrap result-wrap"><div className="result-heading"><span className="eyebrow">ASSESSMENT COMPLETE</span><h1>Your effort, <span className="gradient-text">your result.</span></h1><p>Your test has been submitted. Here’s how you did.</p></div><section className="result-hero"><div className="score-ring" style={{'--score':`${pct}%`}}><div><strong>{pct}<small>%</small></strong><span>YOUR SCORE</span></div></div><div className="result-summary"><span className="pill pill-soft"><CheckCircle2 size={14}/> TEST SUBMITTED</span><h2>{pct>=80?'Excellent work!':pct>=60?'Good progress!':pct>=40?'Keep building!':'Every attempt is a chance to learn.'}</h2><p>You answered <b>{attempt.score} out of {attempt.total}</b> questions correctly in {formatDuration(attempt.durationSeconds)}.</p><div className="result-mini-stats"><div><span>Correct</span><b className="good-text">{attempt.score}</b></div><div><span>Incorrect</span><b className="bad-text">{attempt.total-attempt.score}</b></div><div><span>Time used</span><b>{formatDuration(attempt.durationSeconds)}</b></div></div><div className="hero-actions"><button className="btn btn-primary" onClick={()=>nav('/test')}>Try another test <ArrowRight size={16}/></button><button className="btn btn-outline" onClick={()=>nav('/history')}>View history</button></div></div></section><div className="section-title-row result-review-heading"><div><h2>Answer review</h2><p>See the correct answer and review what to learn next.</p></div><span className="review-count">{details.filter(d=>d.isCorrect).length}/{details.length} correct</span></div><div className="review-list">{details.map((d,i)=><article className="review-card" key={d.questionId||i}><div className="review-top"><span className="review-num">QUESTION {String(i+1).padStart(2,'0')}</span><span className={d.isCorrect?'review-status correct':'review-status incorrect'}>{d.isCorrect?'✓ Correct':'× Incorrect'}</span></div><h3>{d.text}</h3><div className="review-options">{d.options.map((o,j)=><div key={j} className={`review-option ${j===d.correctIndex?'review-correct':''} ${j===d.selectedIndex&&j!==d.correctIndex?'review-wrong':''}`}><span>{String.fromCharCode(65+j)}</span>{o}{j===d.correctIndex&&<b>Correct answer</b>}{j===d.selectedIndex&&j!==d.correctIndex&&<b>Your answer</b>}</div>)}</div>{d.explanation&&<p className="explanation"><Sparkles size={15}/>{d.explanation}</p>}</article>)}</div></main></Shell>}
function HistoryPage() {
 const [items, setItems] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState('');
 const [opening, setOpening] = useState(null);
 const nav = useNavigate();
 useEffect(() => {
   api('/tests/history').then((data) => setItems(data.attempts)).catch((e) => setError(e.message)).finally(() => setLoading(false));
 }, []);
 async function openResult(id) {
   if (opening) return;
   setOpening(id);
   setError('');
   try {
     const data = await api(`/tests/history/${id}`);
     nav('/result', { state: data });
   } catch (e) { setError(e.message); }
   finally { setOpening(null); }
 }
 return <Shell><main className="page-wrap">
   <div className="page-heading"><div className="eyebrow">YOUR PROGRESS</div><h1>Attempt history</h1><p>Every assessment is a step forward. Open any completed attempt to review your answers.</p></div>
   {error && <div className="alert-error">{error}</div>}
   {loading ? <div className="empty-card">Loading history…</div> : items.length ? <div className="table-card">
     <div className="attempt-table-head history-table-head"><span>ASSESSMENT</span><span>DATE & TIME</span><span>SCORE</span><span>TIME TAKEN</span></div>
     {items.map((attempt) => <div className="attempt-row history-row" key={attempt._id} role="button" tabIndex={0} onClick={() => openResult(attempt._id)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openResult(attempt._id); } }} aria-label={`Review attempt scoring ${attempt.score} out of ${attempt.total}`}>
       <div className="attempt-name"><span className="table-icon"><BookOpenCheck size={17}/></span><span><b>Mini Online Test</b><small>{opening === attempt._id ? 'Opening result…' : attempt.status === 'timed_out' ? 'Time expired · review answers' : 'Submitted successfully · review answers'}</small></span></div>
       <span>{new Date(attempt.submittedAt).toLocaleString()}</span>
       <b>{attempt.score}/{attempt.total} <small className="score-percent">({Math.round(attempt.score / attempt.total * 100)}%)</small></b>
       <span>{formatDuration(attempt.durationSeconds)}</span>
     </div>)}
   </div> : <div className="empty-card"><span className="empty-icon"><BarChart3/></span><h3>No attempts yet</h3><p>Complete your first assessment to see your history here.</p><Link className="btn btn-primary" to="/test">Start test <ArrowRight size={16}/></Link></div>}
 </main></Shell>;
}

function AdminPage(){const [questions,setQuestions]=useState([]);const [editing,setEditing]=useState(null);const [form,setForm]=useState({text:'',options:['','','',''],correctIndex:0,explanation:'',active:true});const [error,setError]=useState('');const [notice,setNotice]=useState('');const [loading,setLoading]=useState(true);async function load(){try{const d=await api('/questions/admin');setQuestions(d.questions);}catch(e){setError(e.message);}finally{setLoading(false);}}useEffect(()=>{load();},[]);function fresh(){setEditing(null);setForm({text:'',options:['','','',''],correctIndex:0,explanation:'',active:true});setError('');setNotice('');}function edit(q){setEditing(q._id);setForm({text:q.text,options:[...q.options],correctIndex:q.correctIndex,explanation:q.explanation||'',active:q.active});setError('');setNotice('');window.scrollTo({top:0,behavior:'smooth'});}async function save(e){e.preventDefault();setError('');setNotice('');try{await api(editing?`/questions/${editing}`:'/questions',{method:editing?'PUT':'POST',body:JSON.stringify(form)});setNotice(editing?'Question updated.':'Question added.');fresh();await load();}catch(e){setError(e.message);}}async function remove(id){if(!window.confirm('Delete this question?'))return;try{await api(`/questions/${id}`,{method:'DELETE'});setNotice('Question deleted.');await load();}catch(e){setError(e.message);}}return <Shell><main className="page-wrap"><div className="page-heading admin-heading"><div><div className="eyebrow">CONTROL CENTRE</div><h1>Question management</h1><p>Create and maintain the questions used in the assessment.</p></div><span className="admin-count"><BookOpenCheck size={18}/>{questions.length} questions</span></div><div className="admin-layout"><section className="admin-form-card"><div className="admin-form-title"><span className="feature-icon"><FileCheck2/></span><div><h2>{editing?'Edit question':'Add a question'}</h2><p>Four options, one correct answer.</p></div></div><form onSubmit={save} className="form-stack"><label>Question text<textarea value={form.text} onChange={e=>setForm({...form,text:e.target.value})} placeholder="Enter the question…" required minLength={5} rows={3}/></label><div className="admin-options-title"><b>Answer options</b><small>Select the radio button beside the correct answer.</small></div>{form.options.map((o,i)=><div className="admin-option-field" key={i}><input type="radio" name="correct" checked={form.correctIndex===i} onChange={()=>setForm({...form,correctIndex:i})} aria-label={`Option ${i+1} is correct`}/><span className="option-letter">{String.fromCharCode(65+i)}</span><input value={o} onChange={e=>setForm({...form,options:form.options.map((x,j)=>j===i?e.target.value:x)})} placeholder={`Option ${String.fromCharCode(65+i)}`} required/></div>)}<label>Explanation (optional)<textarea value={form.explanation} onChange={e=>setForm({...form,explanation:e.target.value})} placeholder="Briefly explain the correct answer…" rows={2}/></label><label className="checkbox-label"><input type="checkbox" checked={form.active} onChange={e=>setForm({...form,active:e.target.checked})}/> Include this question in active tests</label>{error&&<div className="alert-error">{error}</div>}{notice&&<div className="alert-success">{notice}</div>}<div className="modal-actions"><button type="button" className="btn btn-outline" onClick={fresh}>Clear</button><button className="btn btn-primary" type="submit">{editing?'Save changes':'Add question'} <ArrowRight size={16}/></button></div></form></section><section className="admin-list-section"><div className="section-title-row"><div><h2>Question bank</h2><p>Manage existing questions.</p></div></div>{loading?<div className="empty-card">Loading questions…</div>:questions.length?questions.map((q,i)=><article className="admin-question" key={q._id}><div className="admin-q-top"><span>QUESTION {String(i+1).padStart(2,'0')}</span><span className={q.active?'active-status':'inactive-status'}>{q.active?'Active':'Inactive'}</span></div><h3>{q.text}</h3><div className="admin-q-answer">Correct: {q.options[q.correctIndex]}</div><div className="admin-q-actions"><button className="btn btn-outline btn-small" onClick={()=>edit(q)}>Edit</button><button className="btn btn-danger btn-small" onClick={()=>remove(q._id)}>Delete</button></div></article>):<div className="empty-card"><h3>No questions found</h3><p>Add questions to begin building your question bank.</p></div>}</section></div></main></Shell>}
export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/><Route path="/test" element={<Protected><TestPage/></Protected>}/><Route path="/result" element={<Protected><ResultPage/></Protected>}/><Route path="/history" element={<Protected><HistoryPage/></Protected>}/><Route path="/admin" element={<Protected admin><AdminPage/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
