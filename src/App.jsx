import { useEffect, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    sparkles: <><path d="M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3z"/><path d="M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    arrow: <path d="M5 12h14M14 7l5 5-5 5"/>,
    play: <path d="M9 7l8 5-8 5V7z"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    chart: <><path d="M3 3v18h18"/><path d="M7 16l4-4 3 2 5-7"/></>,
    check: <path d="M20 6L9 17l-5-5"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    logout: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Logo() {
  return <div className="logo"><span className="logo-mark"><Icon name="sparkles" size={20}/></span><strong>SkillSync<span>.</span></strong></div>
}

function Landing({ openAuth }) {
  const [menu,setMenu]=useState(false)
  return <div className="landing"><header className="nav"><Logo/><button className="nav-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu"><Icon name="menu" size={22}/></button><nav className={menu?'open':''}><a href="#features" onClick={()=>setMenu(false)}>Features</a><a href="#how" onClick={()=>setMenu(false)}>How it works</a><button className="login-link" onClick={()=>openAuth('login')}>Log in</button><button className="nav-signup" onClick={()=>openAuth('signup')}>Get started</button></nav></header>
    <main><section className="hero-section"><div className="hero-badge"><Icon name="sparkles" size={14}/> Built by students, for students</div><h1>Study smarter.<br/><span>Grow together.</span></h1><div className="underline"/><p className="hero-copy">Your intelligent academic companion that turns complex syllabi into clear plans,<br/> connects you with the right peers, and keeps every goal in sight.</p><div className="hero-actions"><button className="primary" onClick={()=>openAuth('signup')}>Start learning free <Icon name="arrow" size={18}/></button><button className="secondary" onClick={()=>document.querySelector('#how')?.scrollIntoView({behavior:'smooth'})}><Icon name="play" size={17}/> Watch demo</button></div><div className="social-proof"><div className="avatars"><i/><i/><i/><i/></div><strong>2,500+</strong><span>learners already focused</span></div></section>
      <section className="preview"><aside className="preview-sidebar"><button className="side-active"><Icon name="sparkles" size={18}/></button>{[1,2,3,4].map(n=><button key={n}/>)}</aside><div className="preview-main"><div className="preview-head"><div><small>WEDNESDAY, OCT 18</small><h3>Good morning, Arjun.</h3></div><span className="sun"/></div><div className="week"><span>MON<br/><b>16</b></span><span>TUE<br/><b>17</b></span><span className="selected">WED<br/><b>18</b></span><span>THU<br/><b>19</b></span><span>FRI<br/><b>20</b></span></div><div className="preview-grid"><div className="focus-card"><div className="focus-title"><strong>Today's focus</strong><small>3 tasks</small></div><div className="task done"><span><Icon name="check" size={13}/></span><div><strong>Data Structures</strong><small>Graph algorithms</small></div><b>45 min</b></div><div className="task"><span/><div><strong>Operating Systems</strong><small>Deadlock & sync</small></div><b>35 min</b></div><div className="task"><span/><div><strong>DBMS</strong><small>Normalization</small></div><b>25 min</b></div></div><div className="goal-card"><strong>Weekly goal</strong><div className="ring"><div><b>72%</b><small>completed</small></div></div><small>8.6 of 12 hours</small></div></div></div></section>
      <section className="features" id="features"><p className="eyebrow">EVERYTHING YOU NEED</p><h2>Built for the way<br/>students actually learn.</h2><p className="section-copy">Less time planning and searching. More time understanding, building,<br/>and making consistent progress.</p><div className="feature-grid"><article><span className="feature-icon purple"><Icon name="calendar" size={24}/></span><h3>AI Study Planner</h3><p>Generates a realistic weekly plan based on your syllabus, goals, and available hours.</p><button onClick={()=>openAuth('signup')}>Explore feature <Icon name="arrow" size={15}/></button></article><article><span className="feature-icon blue"><Icon name="users" size={24}/></span><h3>Peer Collaboration</h3><p>Create focused study rooms, share resources, and solve challenging topics together.</p><button onClick={()=>openAuth('signup')}>Explore feature <Icon name="arrow" size={15}/></button></article><article><span className="feature-icon orange"><Icon name="chart" size={24}/></span><h3>Progress Analytics</h3><p>Visualize consistency, topic mastery, and upcoming milestones in one clear dashboard.</p><button onClick={()=>openAuth('signup')}>Explore feature <Icon name="arrow" size={15}/></button></article></div></section>
      <section className="how" id="how"><div><p className="eyebrow">HOW IT WORKS</p><h2>A clear path from<br/>goal to growth.</h2><p className="section-copy">Tell SkillSync what you're learning and when you're free. The platform does the organizing, so you can focus on making progress.</p></div><div className="steps">{[['01','Set your subjects and goals'],['02','Get a personalized study roadmap'],['03','Learn, collaborate, and track progress']].map(([n,t])=><div className="step" key={n}><span>{n}</span><h3>{t}</h3></div>)}</div></section><section className="cta"><h2>Ready to make every study session count?</h2><p>Join a community of focused learners and build the habits that move you toward your goals.</p><button className="primary" onClick={()=>openAuth('signup')}>Create your free plan <Icon name="arrow" size={18}/></button></section></main><footer><Logo/><div><a href="#features">Features</a><a href="#how">How it works</a></div></footer></div>
}

function AuthModal({mode,setMode,close,onLogin}) {
  const [showPassword,setShowPassword]=useState(false)
  const [error,setError]=useState('')
  const handleSubmit=(e)=>{
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const name=data.get('name')?.trim()
    const email=data.get('email')?.trim()
    const password=data.get('password')
    if(mode==='signup'){
      if(!name||name.length<2){setError('Please enter your full name');return}
      if(password.length<6){setError('Password must be at least 6 characters');return}
      const users=JSON.parse(localStorage.getItem('skillsync-users')||'[]')
      if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())){setError('An account with this email already exists');return}
      users.push({name,email,password});localStorage.setItem('skillsync-users',JSON.stringify(users));localStorage.setItem('skillsync-user',JSON.stringify({name,email}));onLogin({name,email})
    }else{
      const users=JSON.parse(localStorage.getItem('skillsync-users')||'[]')
      const user=users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password)
      if(!user){setError('Invalid email or password');return}
      localStorage.setItem('skillsync-user',JSON.stringify({name:user.name,email:user.email}));onLogin({name:user.name,email:user.email})
    }
  }
  return <div className="modal-backdrop" onMouseDown={(e)=>e.target===e.currentTarget&&close()}><div className="auth-modal"><button className="modal-close" onClick={close}>×</button><Logo/><h2>{mode==='signup'?'Create your account':'Welcome back'}</h2><p>{mode==='signup'?'Start building better learning habits today.':'Continue your learning journey.'}</p><form onSubmit={handleSubmit}>{mode==='signup'&&<label><span>Full name</span><div className="input-wrap"><Icon name="user" size={18}/><input name="name" placeholder="Arjun Sharma" required/></div></label>}<label><span>Email address</span><div className="input-wrap"><Icon name="mail" size={18}/><input name="email" type="email" placeholder="you@college.edu" required/></div></label><label><span>Password</span><div className="input-wrap"><Icon name="lock" size={18}/><input name="password" type={showPassword?'text':'password'} placeholder="At least 6 characters" required/><button type="button" onClick={()=>setShowPassword(!showPassword)}>{showPassword?'Hide':'Show'}</button></div></label>{error&&<div className="form-error">{error}</div>}<button className="auth-submit" type="submit">{mode==='signup'?'Create free account':'Log in'} <Icon name="arrow" size={18}/></button></form><div className="auth-switch">{mode==='signup'?'Already have an account?':'New to SkillSync?'} <button onClick={()=>{setError('');setMode(mode==='signup'?'login':'signup')}}>{mode==='signup'?'Log in':'Create an account'}</button></div></div></div>
}

function Dashboard({user,logout}) {
  const [view,setView]=useState('dashboard')
  const [tasks,setTasks]=useState([{title:'Data Structures',sub:'Graph algorithms',time:'45 min',done:true},{title:'Operating Systems',sub:'Deadlock & synchronization',time:'35 min',done:false},{title:'DBMS',sub:'Normalization',time:'25 min',done:false}])
  const toggleTask=(i)=>setTasks(tasks.map((t,n)=>n===i?{...t,done:!t.done}:t))
  const navItems=[['dashboard','sparkles','Overview'],['planner','calendar','Study planner'],['rooms','users','Study rooms'],['analytics','chart','Analytics']]
  return <div className="app-shell"><aside className="app-sidebar"><Logo/><nav>{navItems.map(([id,icon,label])=><button key={id} className={view===id?'active':''} onClick={()=>setView(id)}><Icon name={icon}/><span>{label}</span></button>)}</nav><div className="sidebar-user"><div className="avatar">{user.name.charAt(0)}</div><div><strong>{user.name}</strong><small>{user.email}</small></div><button onClick={logout} title="Log out"><Icon name="logout" size={17}/></button></div></aside><main className="app-main"><header className="app-header"><button className="mobile-brand"><Logo/></button><div className="header-actions"><button><Icon name="bell" size={19}/></button><div className="avatar">{user.name.charAt(0)}</div></div></header>{view==='dashboard'&&<DashboardHome user={user} tasks={tasks} toggleTask={toggleTask} setView={setView}/>} {view==='planner'&&<Planner tasks={tasks} toggleTask={toggleTask}/>} {view==='rooms'&&<Rooms/>} {view==='analytics'&&<Analytics/>}</main></div>
}

function DashboardHome({user,tasks,toggleTask,setView}) {
  const first=user.name.split(' ')[0]
  return <div className="dashboard-page"><div className="page-title"><div><small>WEDNESDAY, OCT 18</small><h1>Good morning, {first}.</h1></div><button className="primary" onClick={()=>setView('planner')}><span>+</span> Add study task</button></div><div className="dashboard-grid"><section className="today-card"><div className="card-heading"><div><small>YOUR SCHEDULE</small><h2>Today's focus</h2></div><span>3 tasks</span></div><div className="task-list">{tasks.map((task,i)=><button className={`dash-task ${task.done?'done':''}`} key={task.title} onClick={()=>toggleTask(i)}><span className="task-check">{task.done&&<Icon name="check" size={14}/>}</span><div><strong>{task.title}</strong><small>{task.sub}</small></div><b><Icon name="clock" size={15}/>{task.time}</b></button>)}</div></section><section className="goal-card dashboard-goal"><div className="card-heading"><div><small>WEEKLY PROGRESS</small><h2>Weekly goal</h2></div><button><Icon name="chart" size={18}/></button></div><div className="ring large"><div><b>72%</b><small>completed</small></div></div><p>8.6 of 12 hours</p></section><section className="week-card"><div className="card-heading"><div><small>THIS WEEK</small><h2>Study activity</h2></div><button>View report</button></div><div className="bars">{[54,72,45,88,68,38,20].map((h,i)=><div key={i}><span style={{height:`${h}%`}}/><small>{['M','T','W','T','F','S','S'][i]}</small></div>)}</div></section><section className="upcoming-card"><div className="card-heading"><div><small>UPCOMING</small><h2>Next session</h2></div></div><div className="upcoming"><span>12</span><div><strong>Mock interview prep</strong><small>Today · 6:30 PM</small></div><button>Join</button></div></section></div></div>
}

function Planner({tasks,toggleTask}) {
  const [subject,setSubject]=useState('')
  const [list,setList]=useState(tasks)
  const addTask=()=>{if(!subject.trim())return;setList([...list,{title:subject,sub:'Personal study goal',time:'30 min',done:false}]);setSubject('')}
  return <div className="inner-page"><div className="page-title"><div><small>PERSONALIZED ROADMAP</small><h1>Study planner</h1></div></div><div className="planner-layout"><section className="today-card planner-card"><div className="card-heading"><div><small>MONDAY, OCT 16</small><h2>This week's plan</h2></div></div><div className="task-list">{list.map((task,i)=><button className={`dash-task ${task.done?'done':''}`} key={i} onClick={()=>toggleTask(i)}><span className="task-check">{task.done&&<Icon name="check" size={14}/>}</span><div><strong>{task.title}</strong><small>{task.sub}</small></div><b>{task.time}</b></button>)}</div></section><section className="add-task-card"><h2>Add a study task</h2><label>Subject or topic<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. Computer Networks"/></label><button className="primary" onClick={addTask}>Add to plan <Icon name="arrow" size={16}/></button></section></div></div>
}

function Rooms(){
  const rooms=[['DSA Problem Solvers','Data Structures','8 / 12 active'],['Operating Systems Lab','OS & Linux','5 / 10 active'],['DBMS Revision','Database Systems','12 / 15 active']]
  return <div className="inner-page"><div className="page-title"><div><small>COLLABORATE</small><h1>Study rooms</h1></div><button className="primary">+ Create room</button></div><div className="rooms-grid">{rooms.map(([title,subject,people])=><article key={title}><div className="room-icon"><Icon name="users" size={23}/></div><span>{subject}</span><h2>{title}</h2><p><Icon name="users" size={15}/> {people}</p><button>Join room <Icon name="arrow" size={16}/></button></article>)}</div></div>
}

function Analytics(){
  return <div className="inner-page"><div className="page-title"><div><small>YOUR PERFORMANCE</small><h1>Progress analytics</h1></div></div><div className="analytics-grid"><section><small>STUDY HOURS</small><h2>18.6 hours</h2><div className="line-chart"><svg viewBox="0 0 600 180"><path d="M0 145 C80 120 120 150 180 105 S280 80 340 95 S430 35 500 55 S560 20 600 35" fill="none" stroke="#6c63ff" strokeWidth="5"/><path d="M0 145 C80 120 120 150 180 105 S280 80 340 95 S430 35 500 55 S560 20 600 35 L600 180 L0 180Z" fill="rgba(108,99,255,.08)"/></svg></div></section><section><small>TOPIC MASTERY</small><h2>Strong progress</h2>{[['Data Structures',86],['Operating Systems',72],['DBMS',64]].map(([n,v])=><div className="mastery" key={n}><div><strong>{n}</strong><b>{v}%</b></div><span><i style={{width:`${v}%`}}/></span></div>)}</section></div></div>
}

function App(){
  const [authMode,setAuthMode]=useState(null)
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('skillsync-user'))||null}catch{return null}})
  useEffect(()=>{document.title='SkillSync — Study smarter, grow together'},[])
  const login=(nextUser)=>{setUser(nextUser);setAuthMode(null)}
  const logout=()=>{localStorage.removeItem('skillsync-user');setUser(null)}
  return user ? (
    <Dashboard user={user} logout={logout}/>
  ) : (
    <>
      <Landing openAuth={setAuthMode}/>
      {authMode && <AuthModal mode={authMode} setMode={setAuthMode} close={()=>setAuthMode(null)} onLogin={login}/>}
    </>
  )
}

export default App
