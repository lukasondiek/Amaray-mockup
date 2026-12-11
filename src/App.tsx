import { useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, Bell, CalendarDays, CheckCircle2, ChevronDown,
  ChevronRight, ClipboardList, Download, FileText, HeartPulse, LayoutDashboard,
  Menu, Megaphone, MessageSquareText, PhoneCall, Search, ShieldCheck,
  Stethoscope, Target, Trash2, Users, Wallet, X, LogOut, Filter
} from 'lucide-react';

type Row = string[];
type ModuleName =
  | 'Home overview' | 'Goals overview' | 'Patient follow-up' | 'Patient feedback'
  | 'Treatment plan tracker' | 'Claims' | 'Risk register' | 'Waste management'
  | 'Staff performance' | 'Patient experience' | 'Marketing calendar';

const nav: { group: string; items: { name: ModuleName; icon: any }[] }[] = [
  { group: 'OVERVIEW', items: [{ name: 'Home overview', icon: LayoutDashboard }] },
  { group: 'GOALS', items: [{ name: 'Goals overview', icon: Target }] },
  { group: 'PATIENT CARE', items: [
    { name: 'Patient follow-up', icon: PhoneCall },
    { name: 'Patient feedback', icon: MessageSquareText },
    { name: 'Treatment plan tracker', icon: ClipboardList },
    { name: 'Patient experience', icon: HeartPulse }
  ]},
  { group: 'CLAIMS & FINANCE', items: [{ name: 'Claims', icon: Wallet }] },
  { group: 'GOVERNANCE', items: [{ name: 'Risk register', icon: ShieldCheck }] },
  { group: 'OPERATIONS', items: [{ name: 'Waste management', icon: Trash2 }] },
  { group: 'PEOPLE', items: [{ name: 'Staff performance', icon: Users }] },
  { group: 'MARKETING', items: [{ name: 'Marketing calendar', icon: Megaphone }] }
];

const data: Record<string, { columns: string[]; rows: Row[] }> = {
  'Patient follow-up': { columns: ['Reference','Patient','Procedure','Owner','Due date','Status','Outcome'], rows: [
    ['FU-1042','Patient 001','Post-extraction','Dentist A','10/12/2026','Overdue','No answer'],
    ['FU-1041','Patient 002','Crown placement','Dentist B','11/12/2026','Due today','Pending'],
    ['FU-1040','Patient 003','Root canal','Dentist A','11/12/2026','Due today','Reached'],
    ['FU-1039','Patient 004','Cataract review','Dentist C','12/12/2026','Scheduled','Pending'],
    ['FU-1038','Patient 005','Dental implant','Dentist B','09/12/2026','Escalated','Clinical review']
  ]},
  'Patient feedback': { columns: ['Reference','Department','Type','Urgency','Received','Owner','Status'], rows: [
    ['FB-001','Clinical','Complaint','High','10/12/2026','Clinical Lead','Escalated'],
    ['FB-002','Front office','Enquiry','Low','10/12/2026','Front Office Lead','Resolved'],
    ['FB-003','Optical','Compliment','Low','09/12/2026','Optical Lead','Closed'],
    ['FB-004','Claims','Complaint','Medium','08/12/2026','Finance Lead','In progress']
  ]},
  'Treatment plan tracker': { columns: ['Plan','Patient','Dentist','Assistant','Value (KES)','Accepted','Status'], rows: [
    ['TP-301','Patient 011','Dentist A','Assistant A','84,500','05/12/2026','In progress'],
    ['TP-302','Patient 012','Dentist B','Assistant B','126,000','06/12/2026','Accepted'],
    ['TP-303','Patient 013','Dentist C','Assistant A','42,000','—','Awaiting acceptance'],
    ['TP-304','Patient 014','Dentist A','Assistant C','215,000','02/12/2026','Completed']
  ]},
  'Claims': { columns: ['Claim ref','Insurer','Patient','Submitted','Invoiced (KES)','Paid (KES)','Status'], rows: [
    ['CLM-2001','Insurer A','Patient 006','02/12/2026','84,500','84,500','Paid'],
    ['CLM-2002','Insurer B','Patient 007','04/12/2026','126,000','60,000','Part paid'],
    ['CLM-2003','Insurer A','Patient 008','06/12/2026','42,000','0','Submitted'],
    ['CLM-2004','Insurer C','Patient 009','08/12/2026','215,000','0','Query'],
    ['CLM-2005','Insurer B','Patient 010','09/12/2026','63,500','0','Draft']
  ]},
  'Risk register': { columns: ['Risk ID','Category','Description','Branch','Severity','Probability','Residual rating','Owner','Status'], rows: [
    ['RSK-021','Clinical','Infection control variance','Kitale','High','Possible','High','Clinical Lead','In progress'],
    ['RSK-022','Operational','Power interruption','Bungoma','Medium','Likely','Medium','Branch Manager','Mitigating'],
    ['RSK-023','Financial','Claims payment delays','Combined','High','Possible','Medium','Finance Lead','Open'],
    ['RSK-024','Compliance','Waste manifest gaps','Kitale','Low','Unlikely','Low','Compliance Lead','Closed'],
    ['RSK-025','People','Critical role coverage','Bungoma','High','Possible','High','HR Lead','Open']
  ]},
  'Waste management': { columns: ['Record','Category','Weight (kg)','Branch','Collection date','Collector','Compliance'], rows: [
    ['WM-101','Infectious','24.5','Kitale','04/12/2026','Provider A','Compliant'],
    ['WM-102','Sharps','8.2','Bungoma','05/12/2026','Provider B','Compliant'],
    ['WM-103','General','42.0','Kitale','07/12/2026','Provider A','Pending manifest'],
    ['WM-104','Pharmaceutical','3.4','Bungoma','09/12/2026','Provider B','Compliant']
  ]},
  'Staff performance': { columns: ['Staff ref','Role','Branch','Assessment form','Completion','Score','Status'], rows: [
    ['Staff 001','Dentist','Kitale','Clinical quality','100%','92%','Completed'],
    ['Staff 002','Front office','Bungoma','Service standards','75%','—','In progress'],
    ['Staff 003','Claims officer','Kitale','Claims accuracy','100%','88%','Completed'],
    ['Staff 004','Assistant','Bungoma','Safety & hygiene','0%','—','Not started']
  ]},
  'Patient experience': { columns: ['KPI','Current','Previous','Target','Trend','Status'], rows: [
    ['Overall satisfaction','94.1%','93.4%','92%','+0.7%','Good'],
    ['Waiting time satisfaction','87.0%','89.0%','90%','-2.0%','Attention required'],
    ['Communication score','96.2%','94.8%','93%','+1.4%','Good'],
    ['Complaint resolution','91.0%','88.0%','95%','+3.0%','Attention required']
  ]},
  'Marketing calendar': { columns: ['Campaign','Month','Owner','Deliverable','Due date','Status'], rows: [
    ['Oral health awareness','January','Marketing Lead','Social campaign','15/01/2027','Planned'],
    ['Eye screening week','February','Branch Manager','Screening activation','12/02/2027','Planned'],
    ['Patient retention drive','March','Marketing Lead','SMS and email campaign','20/03/2027','In progress'],
    ['Community wellness day','April','Operations Lead','Branch event','18/04/2027','Planned']
  ]}
};

const goals: Row[] = [
  ['Patient retention','92%','95%','Branch Manager','31/12/2026','82%'],
  ['Collection rate','88%','95%','Finance Lead','31/12/2026','74%'],
  ['Cost reduction','7.5%','10%','Operations Lead','31/12/2026','75%'],
  ['Chair utilization','78%','85%','Clinical Lead','31/12/2026','92%'],
  ['Theatre project','Phase 3 / 5','5 milestones','Project Owner','30/11/2026','60%'],
  ['Marketing reach','68%','100%','Marketing Lead','31/12/2026','68%']
];

function tone(value: string) {
  if (/overdue|escalated|critical|query|open|significant/i.test(value)) return 'red';
  if (/attention|part paid|submitted|progress|pending|draft|today|not started/i.test(value)) return 'amber';
  if (/paid|completed|closed|good|reached|resolved|compliant/i.test(value)) return 'green';
  return 'slate';
}
function Badge({ value }: { value: string }) {
  const t = tone(value);
  return <span className={`badge ${t}`}><span aria-hidden="true">{t === 'green' ? '✓' : t === 'red' ? '!' : '•'}</span>{value}</span>;
}
function exportCsv(columns: string[], rows: Row[]) {
  const csv = [columns, ...rows].map(row => row.map(v => `"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'careops-export.csv'; a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [role, setRole] = useState('Leadership');
  const [branch, setBranch] = useState('Combined');
  const [period, setPeriod] = useState('December 2026');
  const [page, setPage] = useState<ModuleName>('Home overview');
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const current = data[page];
  const visibleRows = useMemo(() => current?.rows.filter(r => r.join(' ').toLowerCase().includes(query.toLowerCase())) ?? [], [current, query]);
  const go = (name: ModuleName) => { setPage(name); setQuery(''); setMobileOpen(false); };

  if (!signedIn) return <div className="login">
    <section className="login-art">
      <div className="brand"><span className="brand-icon"><Stethoscope /></span><span>Care<strong>Ops</strong><small>GROUP OPERATIONS</small></span></div>
      <div><p className="eyebrow">ONE CONNECTED PRACTICE</p><h1>Better visibility.<br/><em>Better care.</em></h1><p className="login-copy">A unified operations workspace for clinical, financial and patient experience teams.</p>
        <div className="login-stats"><div><b>02</b><span>Branches</span></div><div><b>10</b><span>Workspaces</span></div><div><b>360°</b><span>Visibility</span></div></div>
      </div><small className="login-foot">KITALE · BUNGOMA <span>DEMO ENVIRONMENT</span></small>
    </section>
    <section className="login-panel"><div className="login-box">
      <p className="eyebrow">WELCOME BACK</p><h2>Sign in to your workspace</h2><p className="muted">Choose a demo role to explore the operations console.</p>
      <label>Work email<input value="demo@careops.example" readOnly /></label>
      <label>Password<input type="password" value="careops-demo" readOnly /></label>
      <label>Demo role<select value={role} onChange={e => setRole(e.target.value)}><option>Leadership</option><option>Branch manager</option><option>Department lead</option><option>Staff</option></select></label>
      <button className="primary wide" onClick={() => setSignedIn(true)}>Enter workspace <ChevronRight size={17}/></button>
      <p className="demo-note">ⓘ Demo sign-in only. No real authentication or patient data is connected.</p>
    </div><small className="copyright">© 2026 CareOps Group · Prototype environment</small></section>
  </div>;

  const summary = [
    ['Patient follow-ups due','48','7 overdue','Patient follow-up'],
    ['Unresolved feedback','12','3 urgent','Patient feedback'],
    ['Treatment plans active','186','72% accepted','Treatment plan tracker'],
    ['Claims outstanding','KES 2.84M','KES 410K queried','Claims'],
    ['Open high risks','4','2 require action','Risk register'],
    ['Waste compliance','96%','2 records pending','Waste management']
  ] as const;

  const pageTitle = page === 'Home overview' ? 'Overview' : page;
  const roleModules = role === 'Staff'
    ? ['Home overview','Patient follow-up','Patient feedback','Staff performance']
    : nav.flatMap(g => g.items.map(i => i.name));
  const renderTable = (columns: string[], rows: Row[]) => <div className="table-card">
    <div className="table-tools"><div className="searchbox"><Search size={15}/><input placeholder="Search records…" value={query} onChange={e => setQuery(e.target.value)}/></div>
      <button className="secondary" onClick={() => exportCsv(columns, rows)}><Download size={15}/> Export CSV</button></div>
    <div className="table-scroll"><table><thead><tr>{columns.map(c => <th key={c}>{c}</th>)}</tr></thead><tbody>
      {rows.map((row,i) => <tr key={i}>{row.map((cell,j) => <td key={j}>{j === row.length - 1 || /status|urgency|severity|rating|compliance/i.test(columns[j]) ? <Badge value={cell}/> : cell}</td>)}</tr>)}
    </tbody></table>{rows.length === 0 && <div className="empty">No records match this search.</div>}</div>
    <div className="table-foot">Showing {rows.length} records <span>Fictional demo data · Reporting period: {period}</span></div>
  </div>;

  const renderHome = () => <>
    <div className="section-head"><div><p className="eyebrow">GROUP PERFORMANCE · {period.toUpperCase()}</p><h1>Good afternoon, team</h1><p className="muted">Here is your operational snapshot for {branch === 'Combined' ? 'all branches' : branch + ' branch'}.</p></div><button className="secondary" onClick={() => exportCsv(['Metric','Current','Signal','Module'], summary.map(x => [...x]))}><Download size={15}/> Export overview</button></div>
    <div className="status-banner"><CheckCircle2/><div><b>Overall status: Good</b><span>Core operations are on track. Three items need attention across the group.</span></div><button onClick={() => go('Risk register')}>Review alerts <ChevronRight size={15}/></button></div>
    <div className="kpis">
      <Kpi label="Patient retention" value="92.4%" target="95%" previous="90.8%" trend="+1.6%" icon={<Users/>} onClick={() => go('Patient experience')}/>
      <Kpi label="Collection rate" value="88.2%" target="95%" previous="86.1%" trend="+2.1%" icon={<Wallet/>} onClick={() => go('Claims')}/>
      <Kpi label="Chair utilization" value="78.6%" target="85%" previous="76.2%" trend="+2.4%" icon={<Stethoscope/>} onClick={() => go('Treatment plan tracker')}/>
      <Kpi label="Patient experience" value="94.1%" target="92%" previous="93.4%" trend="+0.7%" icon={<HeartPulse/>} onClick={() => go('Patient experience')}/>
    </div>
    <div className="home-grid"><section className="panel"><div className="panel-head"><div><h3>Operational pulse</h3><p>Key measures across connected workspaces</p></div></div>
      {summary.map(([label,value,signal,module]) => <button className="pulse" key={label} onClick={() => go(module as ModuleName)}><span>{label}</span><b>{value}</b><small>{signal}</small><ChevronRight size={15}/></button>)}
    </section><section className="panel"><div className="panel-head"><div><h3>2026 goal progress</h3><p>Strategic targets and accountable owners</p></div><button className="link" onClick={() => go('Goals overview')}>View all</button></div>
      {goals.slice(0,4).map(g => <div className="goal-mini" key={g[0]}><div><span>{g[0]}</span><b>{g[5]}</b></div><div className="progress"><i style={{width:g[5]}}/></div></div>)}
    </section></div>
    <section className="panel"><div className="panel-head"><div><h3>Priority alerts</h3><p>Items requiring follow-up</p></div></div>
      <div className="alert-row"><AlertTriangle/><span><b>7 overdue patient follow-ups</b><small>Patient care · Review overdue contact attempts</small></span><Badge value="Overdue"/></div>
      <div className="alert-row"><ShieldCheck/><span><b>2 high residual risks open</b><small>Governance · Assigned owners need updates</small></span><Badge value="Open"/></div>
      <div className="alert-row"><Wallet/><span><b>Unpaid claims require reconciliation</b><small>Finance · Outstanding balance KES 2.84M</small></span><Badge value="Attention required"/></div>
    </section>
  </>;

  const renderGoals = () => <><div className="section-head"><div><p className="eyebrow">STRATEGY & ACCOUNTABILITY</p><h1>2026 goals overview</h1><p className="muted">Progress against annual objectives, accountable owners and due dates.</p></div><button className="secondary" onClick={() => exportCsv(['Goal','Current','Target','Owner','Due date','Progress'], goals)}><Download size={15}/> Export goals</button></div>
    <div className="kpis three"><Kpi label="Goals on track" value="4 / 6" target="6" previous="3 / 6" trend="+1" icon={<Target/>}/><Kpi label="Average progress" value="75%" target="100%" previous="69%" trend="+6%" icon={<Activity/>}/><Kpi label="Overdue milestones" value="1" target="0" previous="0" trend="+1" icon={<CalendarDays/>}/></div>
    <section className="panel"><div className="panel-head"><div><h3>Strategic objectives</h3><p>2026 targets and ownership</p></div></div>
      <div className="goal-table">{goals.map((g,i)=><div className="goal-row" key={g[0]}><b className="goal-index">0{i+1}</b><div><b>{g[0]}</b><small>Annual objective</small></div><div><b>{g[1]}</b><small>Current</small></div><div><b>{g[2]}</b><small>Target</small></div><div><b>{g[3]}</b><small>Owner</small></div><div><b>{g[4]}</b><small>Due date</small></div><div className="goal-bar"><b>{g[5]}</b><div className="progress"><i style={{width:g[5]}}/></div></div></div>)}</div>
    </section><section className="panel"><div className="panel-head"><div><h3>Action-points log</h3><p>Illustrative actions linked to annual objectives</p></div></div>{renderTable(['Action','Owner','Due date','Priority','Status'],[['Confirm retention outreach plan','Branch Manager','18/12/2026','High','In progress'],['Review insurer collection gaps','Finance Lead','16/12/2026','High','Open'],['Complete theatre phase 4 readiness','Project Owner','22/12/2026','Medium','Planned']])}</section></>;

  const renderModule = () => {
    if (page === 'Goals overview') return renderGoals();
    const record = data[page];
    const descriptions: Record<string,string> = {
      'Patient follow-up':'Post-procedure calls, contact outcomes, escalations and patient education.',
      'Patient feedback':'Compliments, complaints and enquiries by department, urgency and resolution.',
      'Treatment plan tracker':'Track treatment plans from acceptance through clinical completion.',
      'Claims':'Monitor submissions, invoiced values, paid amounts and insurer reconciliation gaps.',
      'Risk register':'Review branch risks, severity, probability, residual ratings and ownership.',
      'Waste management':'Monthly waste totals, disposal events, compliance and collection records.',
      'Staff performance':'Assessment completion and evaluation results by role.',
      'Patient experience':'Daily, weekly and monthly patient experience measures and trends.',
      'Marketing calendar':'Campaign schedule, owners, milestones and deliverables.'
    };
    return <><div className="section-head"><div><p className="eyebrow">CAREOPS WORKSPACE · {period.toUpperCase()}</p><h1>{page}</h1><p className="muted">{descriptions[page]}</p></div><button className="secondary" onClick={() => setShowFilters(!showFilters)}><Filter size={15}/> Filters</button></div>
      {showFilters && <div className="filter-strip"><label>Branch<select value={branch} onChange={e => setBranch(e.target.value)}><option>Combined</option><option>Kitale</option><option>Bungoma</option></select></label><label>Reporting period<select value={period} onChange={e => setPeriod(e.target.value)}><option>December 2026</option><option>November 2026</option><option>October 2026</option></select></label><label>Department<select><option>All departments</option><option>Clinical</option><option>Claims</option><option>Front office</option><option>Optical</option></select></label></div>}
      {page === 'Patient follow-up' && <div className="kpis three"><Kpi label="Due this week" value="48" target="0 overdue" previous="42" trend="+6" icon={<PhoneCall/>}/><Kpi label="Overdue" value="7" target="0" previous="5" trend="+2" icon={<AlertTriangle/>}/><Kpi label="Contact success" value="86%" target="90%" previous="82%" trend="+4%" icon={<Activity/>}/></div>}
      {page === 'Claims' && <div className="kpis three"><Kpi label="Invoiced" value="KES 531K" target="—" previous="KES 488K" trend="+8.8%" icon={<FileText/>}/><Kpi label="Paid" value="KES 144.5K" target="KES 500K" previous="KES 132K" trend="+9.5%" icon={<Wallet/>}/><Kpi label="Outstanding" value="KES 386.5K" target="KES 0" previous="KES 356K" trend="-8.6%" icon={<AlertTriangle/>}/></div>}
      {page === 'Risk register' && <section className="panel"><div className="panel-head"><div><h3>Risk heat map</h3><p>Illustrative inherent risk distribution · probability by impact</p></div></div><div className="heatmap"><span/><b>LOW</b><b>MEDIUM</b><b>HIGH</b><b>LIKELY</b><i className="h3">2</i><i className="h4">3</i><i className="h5">4</i><b>POSSIBLE</b><i className="h2">1</i><i className="h3">2</i><i className="h4">3</i><b>UNLIKELY</b><i className="h1">1</i><i className="h2">1</i><i className="h3">2</i></div></section>}
      {page === 'Waste management' && <div className="kpis three"><Kpi label="Monthly total" value="78.1 kg" target="—" previous="72.4 kg" trend="+7.8%" icon={<Trash2/>}/><Kpi label="Compliance score" value="96%" target="100%" previous="94%" trend="+2%" icon={<CheckCircle2/>}/><Kpi label="Pending manifests" value="2" target="0" previous="1" trend="+1" icon={<AlertTriangle/>}/></div>}
      {page === 'Staff performance' && <div className="kpis three"><Kpi label="Assessments complete" value="84%" target="100%" previous="78%" trend="+6%" icon={<Users/>}/><Kpi label="Average score" value="89%" target="90%" previous="87%" trend="+2%" icon={<Activity/>}/><Kpi label="Forms outstanding" value="6" target="0" previous="9" trend="-3" icon={<ClipboardList/>}/></div>}
      {page === 'Marketing calendar' && <div className="campaign-grid">{[['JAN','Oral health awareness','Marketing Lead','Social campaign'],['FEB','Eye screening week','Branch Manager','Screening activation'],['MAR','Patient retention drive','Marketing Lead','SMS and email campaign'],['APR','Community wellness day','Operations Lead','Branch event']].map(x=><article className="campaign" key={x[0]}><b>{x[0]}</b><div><h3>{x[1]}</h3><p>{x[2]} · {x[3]}</p><Badge value="Planned"/></div></article>)}</div>}
      <section className="panel"><div className="panel-head"><div><h3>{page} register</h3><p>Fictional placeholder records · {branch} branch context</p></div></div>{renderTable(record.columns, visibleRows)}</section>
    </>;
  };

  return <div className="shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}><div className="brand"><span className="brand-icon"><Stethoscope/></span><span>Care<strong>Ops</strong><small>GROUP OPERATIONS</small></span><button className="close-menu" onClick={() => setMobileOpen(false)}><X/></button></div>
      <div className="workspace-label">WORKSPACE</div><nav>{nav.map(group => { const items = group.items.filter(i => roleModules.includes(i.name)); return items.length ? <div className="nav-group" key={group.group}><p>{group.group}</p>{items.map(item => {const Icon=item.icon;return <button key={item.name} className={`nav-item ${page===item.name?'active':''}`} onClick={() => go(item.name)}><Icon size={17}/>{item.name}</button>})}</div> : null; })}</nav>
      <div className="sidebar-bottom"><div className="help-box"><b>Need a hand?</b><p>Explore the demo workspaces and reporting views.</p><span>Help centre <ChevronRight size={13}/></span></div><div className="user-mini"><span className="avatar">DU</span><span><b>Demo User</b><small>{role}</small></span><button title="Sign out" onClick={() => setSignedIn(false)}><LogOut size={16}/></button></div></div>
    </aside>
    <main className="main"><header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu/></button><div className="crumb">CareOps <ChevronRight size={14}/> <b>{pageTitle}</b></div>
      <div className="top-controls"><label className="top-select">Branch<select value={branch} onChange={e => setBranch(e.target.value)}><option>Combined</option><option>Kitale</option><option>Bungoma</option></select><ChevronDown size={13}/></label><label className="top-select period-select">Period<select value={period} onChange={e => setPeriod(e.target.value)}><option>December 2026</option><option>November 2026</option><option>October 2026</option></select><ChevronDown size={13}/></label><div className="global-search"><Search size={15}/><input placeholder="Search workspace…" value={query} onChange={e => setQuery(e.target.value)}/></div><button className="icon-btn" title="Notifications"><Bell size={18}/><i/></button><span className="avatar">DU</span></div>
    </header><div className="page-content">{page === 'Home overview' ? renderHome() : renderModule()}</div><footer className="footer"><span>CareOps Group · Prototype environment · Fictional data only</span><span><i/> Demo workspace</span></footer></main>
  </div>;
}

function Kpi({label,value,target,previous,trend,icon,onClick}:{label:string;value:string;target:string;previous:string;trend:string;icon:any;onClick?:()=>void}) {
  return <button className="kpi" onClick={onClick}><div className="kpi-top"><span>{label}</span><i>{icon}</i></div><b>{value}</b><div className="kpi-meta"><span>Target <strong>{target}</strong></span><span>Prev. <strong>{previous}</strong></span></div><div className="trend"><span>{trend.startsWith('-')?'↘':'↗'} {trend}</span><small>vs previous period</small></div></button>;
}
