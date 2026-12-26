import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0a0e1a",
  surface: "#111827",
  card: "#1a2235",
  border: "#1e3a5f",
  accent: "#f97316",
  accentSoft: "#fb923c",
  danger: "#ef4444",
  safe: "#22c55e",
  warn: "#eab308",
  info: "#3b82f6",
  text: "#e2e8f0",
  muted: "#64748b",
  highlight: "#0ea5e9",
};

const modules = [
  {
    id: 1, title: "Earthquake Safety", icon: "🌋", color: "#ef4444",
    region: "Pan-India", difficulty: "Beginner", duration: "15 min",
    points: 100, completed: false,
    lessons: [
      { title: "Drop, Cover, Hold On", desc: "Learn the three core actions during an earthquake.", xp: 20 },
      { title: "Identifying Safe Spots", desc: "Tables, inner walls — where to position yourself.", xp: 20 },
      { title: "After the Shaking Stops", desc: "Evacuate safely, check for injuries, avoid elevators.", xp: 30 },
      { title: "Building Vulnerabilities", desc: "Understanding structural risks in Indian construction.", xp: 30 },
    ]
  },
  {
    id: 2, title: "Flood Response", icon: "🌊", color: "#3b82f6",
    region: "Coastal & River Zones", difficulty: "Intermediate", duration: "20 min",
    points: 150, completed: false,
    lessons: [
      { title: "Flood Warning Systems", desc: "Reading NDMA alerts and local warnings.", xp: 30 },
      { title: "Evacuation Routes", desc: "Planning and practicing escape from flooded areas.", xp: 40 },
      { title: "Waterborne Disease Prevention", desc: "Post-flood hygiene and safe water practices.", xp: 40 },
      { title: "Rescue Signals", desc: "How to signal for help from rooftops and high ground.", xp: 40 },
    ]
  },
  {
    id: 3, title: "Fire Safety & Evacuation", icon: "🔥", color: "#f97316",
    region: "Pan-India", difficulty: "Beginner", duration: "12 min",
    points: 120, completed: true,
    lessons: [
      { title: "RACE Protocol", desc: "Rescue, Alarm, Contain, Evacuate — the fire response framework.", xp: 25 },
      { title: "Fire Extinguisher Basics", desc: "PASS technique: Pull, Aim, Squeeze, Sweep.", xp: 25 },
      { title: "Smoke Navigation", desc: "Staying low, checking doors, finding exits in smoke.", xp: 35 },
      { title: "Assembly Point Drills", desc: "Role of marshals, counting heads, reporting to wardens.", xp: 35 },
    ]
  },
  {
    id: 4, title: "Cyclone Preparedness", icon: "🌀", color: "#8b5cf6",
    region: "Coastal India", difficulty: "Advanced", duration: "25 min",
    points: 200, completed: false,
    lessons: [
      { title: "Cyclone Categories", desc: "Understanding the 1-5 scale and what each means.", xp: 40 },
      { title: "Securing the Campus", desc: "Windows, loose items, generator safety before landfall.", xp: 50 },
      { title: "Eye of the Storm", desc: "Why the calm doesn't mean it's over — staying sheltered.", xp: 50 },
      { title: "Post-Cyclone Recovery", desc: "Power lines, structural assessment, communication trees.", xp: 60 },
    ]
  },
  {
    id: 5, title: "First Aid Essentials", icon: "🩺", color: "#22c55e",
    region: "Pan-India", difficulty: "Intermediate", duration: "30 min",
    points: 180, completed: false,
    lessons: [
      { title: "CPR Basics", desc: "30 compressions, 2 breaths — the rhythm that saves lives.", xp: 50 },
      { title: "Bleeding Control", desc: "Direct pressure, tourniquets, wound cleaning.", xp: 40 },
      { title: "Fracture & Sprain Care", desc: "Immobilization using available materials.", xp: 40 },
      { title: "Shock Recognition", desc: "Signs, positioning, and keeping victims calm.", xp: 50 },
    ]
  },
  {
    id: 6, title: "Heat Wave & Drought", icon: "☀️", color: "#eab308",
    region: "Central & Northern India", difficulty: "Beginner", duration: "10 min",
    points: 90, completed: false,
    lessons: [
      { title: "Heat Stroke vs. Heat Exhaustion", desc: "Symptoms and immediate response differences.", xp: 20 },
      { title: "Hydration Protocols", desc: "How much water, ORS, and signs of dehydration.", xp: 20 },
      { title: "Campus Cooling Strategies", desc: "Scheduling, shading, and reducing heat exposure.", xp: 25 },
      { title: "Vulnerable Populations", desc: "Identifying and supporting at-risk students.", xp: 25 },
    ]
  },
];

const quizData = {
  1: [
    { q: "During an earthquake, what should you do FIRST?", options: ["Run outside", "Drop, Cover & Hold On", "Call emergency services", "Open windows"], answer: 1, explanation: "Drop to hands/knees, take cover under a sturdy table, and hold on until shaking stops." },
    { q: "Which location is SAFEST during an earthquake indoors?", options: ["Near windows", "In doorways", "Under a sturdy table", "On a staircase"], answer: 2, explanation: "Under a sturdy table protects from falling debris. Doorways are no safer than any other part of the building." },
    { q: "After an earthquake, you should avoid:", options: ["Using stairs", "Checking for injuries", "Using elevators", "Going to assembly point"], answer: 2, explanation: "Elevators may be damaged and could fail. Always use stairs after an earthquake." },
  ],
  2: [
    { q: "The first sign of impending flood from NDMA is:", options: ["Red Alert", "Yellow Warning", "Orange Watch", "Green Advisory"], answer: 1, explanation: "Yellow Warning is the first level — it means be aware. Red Alert means take immediate action." },
    { q: "During a flood, you should:", options: ["Walk through floodwater", "Move to higher ground", "Use electrical equipment", "Open ground floor doors"], answer: 1, explanation: "Even 15cm of fast-moving water can knock you down. Move to higher ground immediately." },
    { q: "After a flood, water is unsafe to drink until:", options: ["It looks clear", "Boiled or purified", "Government says so", "24 hours pass"], answer: 1, explanation: "Floodwater contaminates sources. Always boil water or use purification tablets until officially declared safe." },
  ],
  3: [
    { q: "What does RACE stand for in fire emergencies?", options: ["Run, Alert, Call, Escape", "Rescue, Alarm, Contain, Evacuate", "React, Alert, Control, Exit", "Remove, Activate, Combat, Evacuate"], answer: 1, explanation: "RACE: Rescue anyone in immediate danger, Alarm (activate fire alarm), Contain the fire, Evacuate." },
    { q: "The PASS technique is used for:", options: ["Calling fire services", "Using a fire extinguisher", "Evacuating buildings", "First aid burns"], answer: 1, explanation: "PASS: Pull the pin, Aim at the base, Squeeze the handle, Sweep side to side." },
    { q: "If smoke is filling a corridor, you should:", options: ["Run upright through it", "Stay low and crawl", "Open all windows", "Go to top floor"], answer: 1, explanation: "Smoke rises — cleaner air is near the floor. Crawl to exits keeping nose and mouth covered." },
  ],
};

const drillScenarios = [
  {
    id: 1, name: "Earthquake Drill — Classroom", icon: "🌋", duration: 180,
    steps: [
      { time: 0, action: "🔔 ALARM SOUNDS — earthquake simulation begins", type: "alert" },
      { time: 5, action: "📢 Teacher announces: 'EARTHQUAKE! DROP, COVER, HOLD ON!'", type: "instruction" },
      { time: 8, action: "⬇️ All students DROP to hands and knees immediately", type: "action" },
      { time: 12, action: "🛡️ COVER head and neck under desk or against inner wall", type: "action" },
      { time: 15, action: "✋ HOLD ON to shelter — do not move until shaking stops", type: "action" },
      { time: 60, action: "✅ Shaking stops — teacher checks for injuries, counts students", type: "check" },
      { time: 90, action: "📋 Orderly evacuation — single file, away from windows & walls", type: "action" },
      { time: 150, action: "🏁 Assembly point reached — roll call completed", type: "success" },
    ]
  },
  {
    id: 2, name: "Fire Evacuation Drill", icon: "🔥", duration: 120,
    steps: [
      { time: 0, action: "🚨 FIRE ALARM activated — continuous ringing", type: "alert" },
      { time: 3, action: "🚪 Check door with back of hand — if cool, exit", type: "action" },
      { time: 10, action: "📢 Marshal shouts: 'EVACUATE NOW — use nearest stairwell!'", type: "instruction" },
      { time: 20, action: "🚶 Walk briskly — no running. Leave belongings behind", type: "action" },
      { time: 45, action: "🏃 All students exit via designated escape routes", type: "action" },
      { time: 75, action: "📋 Assembly point: Warden begins head count", type: "check" },
      { time: 100, action: "✅ All accounted for — drill complete. Debrief begins", type: "success" },
    ]
  },
  {
    id: 3, name: "Flood Evacuation Protocol", icon: "🌊", duration: 240,
    steps: [
      { time: 0, action: "📻 NDMA Orange Alert received — administration notified", type: "alert" },
      { time: 15, action: "📢 Principal activates flood emergency plan", type: "instruction" },
      { time: 30, action: "🎒 Students pack emergency kits, secure electronics", type: "action" },
      { time: 60, action: "🗺️ Evacuation route confirmed — avoid low-lying exits", type: "action" },
      { time: 90, action: "🚌 Students move to upper floors or evacuation vehicles", type: "action" },
      { time: 180, action: "📞 Parents notified via mass SMS system", type: "check" },
      { time: 210, action: "✅ Safe zone reached — NDRF contact established", type: "success" },
    ]
  },
];

const emergencyContacts = [
  { name: "National Disaster Response Force", short: "NDRF", number: "011-24363260", icon: "🛡️", color: "#ef4444" },
  { name: "National Emergency Number", short: "Emergency", number: "112", icon: "🚨", color: "#f97316" },
  { name: "Fire & Rescue Services", short: "Fire", number: "101", icon: "🔥", color: "#ef4444" },
  { name: "Ambulance / Medical Emergency", short: "Ambulance", number: "108", icon: "🚑", color: "#22c55e" },
  { name: "Police Emergency", short: "Police", number: "100", icon: "👮", color: "#3b82f6" },
  { name: "Child Helpline", short: "Child Help", number: "1098", icon: "👧", color: "#8b5cf6" },
  { name: "Disaster Management Helpline", short: "NDMA", number: "1078", icon: "🏛️", color: "#0ea5e9" },
  { name: "Indian Coast Guard", short: "Coast Guard", number: "1554", icon: "⚓", color: "#06b6d4" },
];

const adminData = {
  totalStudents: 1247,
  drillsCompleted: 8,
  avgPreparednessScore: 73,
  moduleCompletionRate: 61,
  departments: [
    { name: "Science Block", students: 312, score: 84, drills: 3 },
    { name: "Commerce Block", students: 289, score: 71, drills: 2 },
    { name: "Arts Block", students: 201, score: 68, drills: 2 },
    { name: "Junior Wing", students: 445, score: 69, drills: 1 },
  ],
  recentActivity: [
    { event: "Fire Drill — Science Block", time: "2 days ago", status: "success" },
    { event: "Earthquake Module — Class 10B", time: "3 days ago", status: "success" },
    { event: "First Aid Quiz — Commerce", time: "5 days ago", status: "warn" },
    { event: "Cyclone Module — Incomplete", time: "1 week ago", status: "danger" },
  ]
};

export default function DisasterEduSystem() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeModule, setActiveModule] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [quizActive, setQuizActive] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [drillActive, setDrillActive] = useState(null);
  const [drillTime, setDrillTime] = useState(0);
  const [drillRunning, setDrillRunning] = useState(false);
  const [userXP, setUserXP] = useState(340);
  const [userName] = useState("Arjun Sharma");
  const [userGrade] = useState("Class 11 | Science");
  const [alertBanner, setAlertBanner] = useState(true);
  const drillRef = useRef(null);

  useEffect(() => {
    if (drillRunning && drillActive) {
      drillRef.current = setInterval(() => {
        setDrillTime(t => {
          if (t >= drillActive.duration) {
            clearInterval(drillRef.current);
            setDrillRunning(false);
            return t;
          }
          return t + 1;
        });
      }, 100);
    }
    return () => clearInterval(drillRef.current);
  }, [drillRunning, drillActive]);

  const startDrill = (drill) => {
    setDrillActive(drill);
    setDrillTime(0);
    setDrillRunning(false);
  };

  const handleAnswer = (idx) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowResult(true);
    const q = quizData[activeModule?.id]?.[quizStep];
    if (q && idx === q.answer) setQuizScore(s => s + 1);
  };

  const nextQuestion = () => {
    const qs = quizData[activeModule?.id] || [];
    if (quizStep + 1 >= qs.length) {
      const bonus = Math.round((quizScore / qs.length) * 50);
      setUserXP(x => x + bonus);
      setQuizActive(false);
      setQuizStep(0);
      setQuizScore(0);
    } else {
      setQuizStep(s => s + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const getDrillStepsVisible = () => {
    if (!drillActive) return [];
    return drillActive.steps.filter(s => s.time <= drillTime);
  };

  const level = Math.floor(userXP / 200) + 1;
  const xpToNext = 200 - (userXP % 200);
  const xpPercent = ((userXP % 200) / 200) * 100;

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "modules", label: "Learn", icon: "📚" },
    { id: "drills", label: "Virtual Drills", icon: "🎯" },
    { id: "quiz", label: "Quiz", icon: "🧠" },
    { id: "contacts", label: "Emergency", icon: "📞" },
    { id: "admin", label: "Admin Panel", icon: "🏫" },
  ];

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0e1a; color: #e2e8f0; font-family: 'Inter', sans-serif; }
    ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111827; } ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 2px; }
    .app { min-height: 100vh; background: #0a0e1a; }
    .header { background: linear-gradient(135deg, #0f172a 0%, #111827 100%); border-bottom: 1px solid #1e3a5f; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 64px; position: sticky; top: 0; z-index: 50; }
    .logo { font-family: 'Rajdhani', sans-serif; font-size: 22px; font-weight: 700; letter-spacing: 0.5px; }
    .logo span { color: #f97316; }
    .xp-badge { display: flex; align-items: center; gap: 10px; background: #1a2235; border: 1px solid #1e3a5f; border-radius: 12px; padding: 8px 14px; }
    .xp-ring { width: 36px; height: 36px; border-radius: 50%; background: conic-gradient(#f97316 ${xpPercent * 3.6}deg, #1e3a5f 0deg); display: flex; align-items: center; justify-content: center; }
    .xp-inner { width: 28px; height: 28px; border-radius: 50%; background: #1a2235; display: flex; align-items: center; justify-content: center; font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 12px; color: #f97316; }
    .nav { background: #111827; border-bottom: 1px solid #1e3a5f; display: flex; overflow-x: auto; padding: 0 16px; gap: 4px; }
    .nav::-webkit-scrollbar { height: 0; }
    .nav-btn { display: flex; align-items: center; gap: 6px; padding: 14px 16px; font-size: 13px; font-weight: 500; color: #64748b; border: none; background: none; cursor: pointer; white-space: nowrap; border-bottom: 2px solid transparent; transition: all 0.2s; }
    .nav-btn.active { color: #f97316; border-bottom-color: #f97316; }
    .nav-btn:hover { color: #e2e8f0; }
    .content { padding: 24px; max-width: 1200px; margin: 0 auto; }
    .alert-banner { background: linear-gradient(135deg, #7c2d12, #9a3412); border: 1px solid #f97316; border-radius: 12px; padding: 12px 20px; margin-bottom: 20px; display: flex; align-items: center; gap: 12px; font-size: 13px; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100% { border-color: #f97316; } 50% { border-color: #fbbf24; } }
    .close-btn { margin-left: auto; background: none; border: none; color: #fdba74; cursor: pointer; font-size: 18px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    @media (max-width: 768px) { .grid-2,.grid-3,.grid-4 { grid-template-columns: 1fr; } }
    .card { background: #1a2235; border: 1px solid #1e3a5f; border-radius: 16px; padding: 20px; }
    .card-sm { background: #1a2235; border: 1px solid #1e3a5f; border-radius: 12px; padding: 16px; }
    .stat-card { background: linear-gradient(135deg, #1a2235, #1e2d4a); border: 1px solid #1e3a5f; border-radius: 16px; padding: 20px; position: relative; overflow: hidden; }
    .stat-card::before { content: ''; position: absolute; top: -20px; right: -20px; width: 80px; height: 80px; border-radius: 50%; opacity: 0.1; }
    .stat-num { font-family: 'Rajdhani', sans-serif; font-size: 36px; font-weight: 700; }
    .stat-label { font-size: 12px; color: #64748b; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
    .section-title { font-family: 'Rajdhani', sans-serif; font-size: 22px; font-weight: 700; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
    .module-card { background: #1a2235; border: 1px solid #1e3a5f; border-radius: 16px; padding: 20px; cursor: pointer; transition: all 0.2s; position: relative; overflow: hidden; }
    .module-card:hover { transform: translateY(-2px); border-color: #334d6e; background: #1e2d4a; }
    .module-icon { font-size: 40px; margin-bottom: 12px; }
    .module-title { font-family: 'Rajdhani', sans-serif; font-size: 20px; font-weight: 700; margin-bottom: 6px; }
    .tag { display: inline-flex; align-items: center; font-size: 11px; font-weight: 500; padding: 3px 8px; border-radius: 20px; }
    .badge-bar { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
    .progress-bar { background: #111827; border-radius: 4px; height: 6px; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 4px; transition: width 0.5s; }
    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 10px; font-weight: 600; font-size: 14px; cursor: pointer; border: none; transition: all 0.2s; }
    .btn-primary { background: linear-gradient(135deg, #f97316, #ea580c); color: white; }
    .btn-primary:hover { background: linear-gradient(135deg, #fb923c, #f97316); transform: translateY(-1px); }
    .btn-outline { background: transparent; color: #f97316; border: 1px solid #f97316; }
    .btn-outline:hover { background: #f9731620; }
    .btn-danger { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; }
    .btn-safe { background: linear-gradient(135deg, #22c55e, #16a34a); color: white; }
    .btn-info { background: linear-gradient(135deg, #3b82f6, #2563eb); color: white; }
    .lesson-item { display: flex; align-items: center; gap: 14px; padding: 14px; background: #111827; border: 1px solid #1e3a5f; border-radius: 12px; cursor: pointer; transition: all 0.2s; }
    .lesson-item:hover { border-color: #f97316; background: #1a2235; }
    .drill-step { display: flex; align-items: flex-start; gap: 12px; padding: 12px 16px; border-radius: 10px; font-size: 14px; animation: slideIn 0.3s ease; }
    @keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
    .step-alert { background: #7f1d1d30; border-left: 3px solid #ef4444; }
    .step-instruction { background: #1e3a5f30; border-left: 3px solid #3b82f6; }
    .step-action { background: #14532d30; border-left: 3px solid #22c55e; }
    .step-check { background: #78350f30; border-left: 3px solid #eab308; }
    .step-success { background: #14532d50; border-left: 3px solid #22c55e; }
    .quiz-option { padding: 14px 18px; background: #111827; border: 2px solid #1e3a5f; border-radius: 12px; cursor: pointer; font-size: 14px; transition: all 0.2s; margin-bottom: 10px; }
    .quiz-option:hover { border-color: #3b82f6; background: #1a2235; }
    .quiz-option.correct { border-color: #22c55e; background: #14532d30; color: #86efac; }
    .quiz-option.wrong { border-color: #ef4444; background: #7f1d1d30; color: #fca5a5; }
    .quiz-option.selected { border-color: #3b82f6; }
    .contact-card { display: flex; align-items: center; gap: 14px; padding: 16px; background: #1a2235; border: 1px solid #1e3a5f; border-radius: 14px; transition: all 0.2s; }
    .contact-card:hover { border-color: #334d6e; transform: translateY(-1px); }
    .contact-num { font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 500; color: #f97316; }
    .timer-display { font-family: 'JetBrains Mono', monospace; font-size: 48px; font-weight: 500; color: #f97316; text-align: center; }
    .drill-progress { background: #111827; border-radius: 8px; height: 10px; overflow: hidden; margin: 16px 0; }
    .admin-bar { background: #111827; border-radius: 8px; height: 8px; overflow: hidden; }
    .activity-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
    .sep { width: 100%; height: 1px; background: #1e3a5f; margin: 20px 0; }
  `;

  const renderDashboard = () => (
    <div>
      {alertBanner && (
        <div className="alert-banner">
          <span style={{ fontSize: 18 }}>🚨</span>
          <div>
            <strong>NDMA Alert:</strong> IMD has issued an Orange Warning for heavy rainfall in coastal districts.
            <span style={{ marginLeft: 8, color: "#fdba74", fontSize: 12 }}>Check flood response module →</span>
          </div>
          <button className="close-btn" onClick={() => setAlertBanner(false)}>×</button>
        </div>
      )}

      {/* Welcome */}
      <div className="card" style={{ marginBottom: 20, background: "linear-gradient(135deg, #1a2235, #1e3a5f30)", borderColor: "#1e3a5f" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Welcome back</div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700 }}>{userName}</div>
            <div style={{ color: "#64748b", fontSize: 14 }}>{userGrade} · SafeShield Academy</div>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, color: "#f97316" }}>{userXP}</div>
              <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase" }}>Total XP</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, color: "#22c55e" }}>Lv. {level}</div>
              <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase" }}>Level</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700, color: "#3b82f6" }}>1</div>
              <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase" }}>Completed</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginBottom: 6 }}>
            <span>Level Progress</span><span>{xpToNext} XP to Level {level + 1}</span>
          </div>
          <div className="progress-bar" style={{ height: 8 }}>
            <div className="progress-fill" style={{ width: `${xpPercent}%`, background: "linear-gradient(90deg, #f97316, #eab308)" }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        {[
          { label: "Modules Available", val: modules.length, icon: "📚", color: "#3b82f6" },
          { label: "Drills Practiced", val: "2", icon: "🎯", color: "#f97316" },
          { label: "Quiz Accuracy", val: "78%", icon: "🧠", color: "#22c55e" },
          { label: "Campus Rank", val: "#34", icon: "🏆", color: "#eab308" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div className="stat-num" style={{ color: s.color }}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Continue learning + Recent */}
      <div className="grid-2">
        <div>
          <div className="section-title">📖 Continue Learning</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {modules.filter(m => !m.completed).slice(0, 3).map(m => (
              <div key={m.id} className="lesson-item" onClick={() => { setActiveModule(m); setActiveTab("modules"); }}>
                <span style={{ fontSize: 28 }}>{m.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{m.title}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{m.duration} · {m.points} pts</div>
                </div>
                <div style={{ color: m.color, fontWeight: 700, fontSize: 13 }}>START →</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="section-title">🔥 Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button className="btn btn-danger" style={{ width: "100%", justifyContent: "center", padding: 16 }} onClick={() => setActiveTab("drills")}>
              🎯 Start Virtual Drill
            </button>
            <button className="btn btn-info" style={{ width: "100%", justifyContent: "center", padding: 16 }} onClick={() => setActiveTab("quiz")}>
              🧠 Take a Safety Quiz
            </button>
            <button className="btn btn-outline" style={{ width: "100%", justifyContent: "center", padding: 16 }} onClick={() => setActiveTab("contacts")}>
              📞 Emergency Contacts
            </button>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, color: "#64748b", marginBottom: 8 }}>🏅 Badges Earned</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["🔥 Fire Ready", "⚡ Quick Responder", "📚 Learner"].map(b => (
                <span key={b} className="tag" style={{ background: "#f9731615", color: "#f97316", border: "1px solid #f9731640", fontSize: 12 }}>{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModules = () => {
    if (activeModule && activeLesson) {
      return (
        <div>
          <button className="btn btn-outline" style={{ marginBottom: 16 }} onClick={() => setActiveLesson(null)}>← Back to {activeModule.title}</button>
          <div className="card">
            <div style={{ fontSize: 40, marginBottom: 12 }}>{activeModule.icon}</div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 8 }}>{activeLesson.title}</div>
            <div className="sep" />
            <div style={{ lineHeight: 1.8, color: "#94a3b8", marginBottom: 20 }}>{activeLesson.desc}</div>
            <div style={{ background: "#111827", borderRadius: 12, padding: 20, border: "1px solid #1e3a5f", marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Key Takeaways</div>
              {["Remain calm — panic causes more harm than the disaster itself", "Follow the designated escape route known to all staff and students", "Account for every person — no one left behind", "Alert authorities only after reaching safety"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, fontSize: 14 }}>
                  <span style={{ color: "#22c55e", flexShrink: 0 }}>✓</span><span style={{ color: "#cbd5e1" }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: "#22c55e", fontWeight: 600 }}>+{activeLesson.xp} XP on completion</span>
              <button className="btn btn-primary" onClick={() => { setUserXP(x => x + activeLesson.xp); setActiveLesson(null); }}>
                ✅ Mark Complete & Earn XP
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeModule) {
      return (
        <div>
          <button className="btn btn-outline" style={{ marginBottom: 16 }} onClick={() => setActiveModule(null)}>← All Modules</button>
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <span style={{ fontSize: 52 }}>{activeModule.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 28, fontWeight: 700 }}>{activeModule.title}</div>
                <div className="badge-bar">
                  <span className="tag" style={{ background: "#1e3a5f", color: "#94a3b8" }}>📍 {activeModule.region}</span>
                  <span className="tag" style={{ background: "#1e3a5f", color: "#94a3b8" }}>⏱ {activeModule.duration}</span>
                  <span className="tag" style={{ background: "#1e3a5f", color: "#94a3b8" }}>⭐ {activeModule.difficulty}</span>
                  <span className="tag" style={{ background: `${activeModule.color}20`, color: activeModule.color, border: `1px solid ${activeModule.color}40` }}>🏆 {activeModule.points} pts</span>
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => { setActiveModule(activeModule); setActiveTab("quiz"); setQuizActive(true); }}>
                🧠 Take Quiz
              </button>
            </div>
          </div>
          <div className="section-title">📋 Lessons</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {activeModule.lessons.map((lesson, i) => (
              <div key={i} className="lesson-item" onClick={() => setActiveLesson(lesson)}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${activeModule.color}20`, border: `2px solid ${activeModule.color}40`, display: "flex", alignItems: "center", justifyContent: "center", color: activeModule.color, fontWeight: 700, fontFamily: "'Rajdhani', sans-serif" }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{lesson.title}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{lesson.desc}</div>
                </div>
                <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 600 }}>+{lesson.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div className="section-title" style={{ margin: 0 }}>📚 Learning Modules</div>
          <span style={{ fontSize: 13, color: "#64748b" }}>{modules.filter(m => m.completed).length}/{modules.length} completed</span>
        </div>
        <div className="grid-3">
          {modules.map(m => (
            <div key={m.id} className="module-card" onClick={() => setActiveModule(m)} style={{ borderColor: m.completed ? "#22c55e40" : "#1e3a5f" }}>
              {m.completed && <div style={{ position: "absolute", top: 12, right: 12, background: "#22c55e20", border: "1px solid #22c55e40", borderRadius: 20, padding: "2px 10px", fontSize: 11, color: "#22c55e" }}>✓ Done</div>}
              <div className="module-icon">{m.icon}</div>
              <div className="module-title">{m.title}</div>
              <div className="badge-bar">
                <span className="tag" style={{ background: "#1e3a5f", color: "#94a3b8", fontSize: 10 }}>📍 {m.region}</span>
                <span className="tag" style={{ background: "#1e3a5f", color: "#94a3b8", fontSize: 10 }}>⭐ {m.difficulty}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginTop: 8 }}>
                <span>⏱ {m.duration}</span>
                <span style={{ color: m.color, fontWeight: 600 }}>🏆 {m.points} pts</span>
              </div>
              <div className="progress-bar" style={{ marginTop: 12 }}>
                <div className="progress-fill" style={{ width: m.completed ? "100%" : "0%", background: `linear-gradient(90deg, ${m.color}, ${m.color}aa)` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDrills = () => {
    if (drillActive) {
      const pct = (drillTime / drillActive.duration) * 100;
      const visSteps = getDrillStepsVisible();
      return (
        <div>
          <button className="btn btn-outline" style={{ marginBottom: 16 }} onClick={() => { setDrillActive(null); setDrillRunning(false); clearInterval(drillRef.current); }}>← Back to Drills</button>
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
              <div>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 24, fontWeight: 700 }}>{drillActive.icon} {drillActive.name}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Virtual simulation — follow each step as it appears</div>
              </div>
              <div className="timer-display">{String(Math.floor(drillTime / 60)).padStart(2, "0")}:{String(drillTime % 60).padStart(2, "0")}</div>
            </div>
            <div className="drill-progress">
              <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg, #f97316, #eab308)", borderRadius: 8, transition: "width 0.1s" }} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {!drillRunning && drillTime === 0 && (
                <button className="btn btn-danger" onClick={() => setDrillRunning(true)}>🚨 BEGIN DRILL</button>
              )}
              {drillRunning && (
                <button className="btn btn-outline" onClick={() => { setDrillRunning(false); clearInterval(drillRef.current); }}>⏸ Pause</button>
              )}
              {!drillRunning && drillTime > 0 && drillTime < drillActive.duration && (
                <button className="btn btn-primary" onClick={() => setDrillRunning(true)}>▶ Resume</button>
              )}
              {drillTime >= drillActive.duration && (
                <span style={{ color: "#22c55e", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>✅ Drill Completed! +50 XP earned</span>
              )}
            </div>
          </div>
          <div className="section-title">📋 Drill Feed</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 400, overflowY: "auto" }}>
            {visSteps.length === 0 && (
              <div style={{ color: "#64748b", textAlign: "center", padding: 32, fontSize: 14 }}>Press BEGIN DRILL to start the simulation</div>
            )}
            {visSteps.map((step, i) => (
              <div key={i} className={`drill-step step-${step.type}`}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#64748b", minWidth: 36 }}>
                  T+{step.time}s
                </span>
                <span style={{ fontSize: 14 }}>{step.action}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div>
        <div className="section-title">🎯 Virtual Disaster Drills</div>
        <div style={{ background: "#1a2235", border: "1px solid #f9731640", borderRadius: 14, padding: 16, marginBottom: 24, fontSize: 14, color: "#94a3b8" }}>
          ⚡ Virtual drills simulate real emergency scenarios step-by-step. Each drill tracks your timing and completion rate. Press BEGIN to start a real-time simulation.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {drillScenarios.map(drill => (
            <div key={drill.id} className="card" style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
              <span style={{ fontSize: 44 }}>{drill.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{drill.name}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Duration: ~{Math.ceil(drill.duration / 60)} min · {drill.steps.length} steps</div>
              </div>
              <button className="btn btn-primary" onClick={() => startDrill(drill)}>▶ Start Drill</button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    const moduleWithQuiz = modules.filter(m => quizData[m.id]);
    if (quizActive && activeModule && quizData[activeModule.id]) {
      const qs = quizData[activeModule.id];
      const q = qs[quizStep];
      const isDone = quizStep >= qs.length;
      if (isDone || !q) {
        return (
          <div className="card" style={{ textAlign: "center", padding: 40 }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>{quizScore === qs.length ? "🏆" : "📊"}</div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 32, fontWeight: 700 }}>Quiz Complete!</div>
            <div style={{ color: "#64748b", marginBottom: 20 }}>Score: {quizScore}/{qs.length}</div>
            <div style={{ color: "#22c55e", fontSize: 18, marginBottom: 24 }}>+{Math.round((quizScore / qs.length) * 50)} XP Earned</div>
            <button className="btn btn-primary" onClick={() => { setQuizActive(false); setQuizStep(0); setQuizScore(0); setSelectedAnswer(null); setShowResult(false); }}>← Back to Quiz Selection</button>
          </div>
        );
      }
      return (
        <div>
          <button className="btn btn-outline" style={{ marginBottom: 16 }} onClick={() => { setQuizActive(false); setQuizStep(0); setSelectedAnswer(null); setShowResult(false); }}>← Exit Quiz</button>
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: "#64748b" }}>Question {quizStep + 1} of {qs.length}</span>
              <span style={{ color: "#f97316", fontWeight: 600 }}>Score: {quizScore}</span>
            </div>
            <div className="progress-bar" style={{ marginBottom: 24 }}>
              <div className="progress-fill" style={{ width: `${((quizStep) / qs.length) * 100}%`, background: "linear-gradient(90deg, #f97316, #eab308)" }} />
            </div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 22, fontWeight: 600, marginBottom: 24, lineHeight: 1.4 }}>{q.q}</div>
            {q.options.map((opt, idx) => (
              <div key={idx} className={`quiz-option ${selectedAnswer === idx ? (idx === q.answer ? "correct" : "wrong") : (showResult && idx === q.answer ? "correct" : "")}`} onClick={() => handleAnswer(idx)}>
                <span style={{ color: "#64748b", marginRight: 10 }}>{String.fromCharCode(65 + idx)}.</span> {opt}
              </div>
            ))}
            {showResult && (
              <div style={{ background: "#1e3a5f30", border: "1px solid #1e3a5f", borderRadius: 12, padding: 16, marginTop: 16 }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{selectedAnswer === q.answer ? "✅ Correct!" : "❌ Incorrect"}</div>
                <div style={{ fontSize: 13, color: "#94a3b8" }}>{q.explanation}</div>
                <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={nextQuestion}>
                  {quizStep + 1 >= qs.length ? "See Results" : "Next Question →"}
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div>
        <div className="section-title">🧠 Safety Quiz Bank</div>
        <div className="grid-3">
          {moduleWithQuiz.map(m => (
            <div key={m.id} className="module-card" onClick={() => { setActiveModule(m); setQuizActive(true); setQuizStep(0); setQuizScore(0); setSelectedAnswer(null); setShowResult(false); }}>
              <div className="module-icon">{m.icon}</div>
              <div className="module-title">{m.title}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>{quizData[m.id].length} questions · Up to 50 XP</div>
              <button className="btn btn-primary" style={{ marginTop: 14, width: "100%", justifyContent: "center" }}>Start Quiz →</button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderContacts = () => (
    <div>
      <div className="section-title">📞 Emergency Contacts — India</div>
      <div style={{ background: "#7f1d1d20", border: "1px solid #ef444440", borderRadius: 14, padding: 14, marginBottom: 24, fontSize: 13, color: "#fca5a5" }}>
        🚨 These numbers are active 24/7. In a real emergency, call first — then follow your institution's evacuation plan.
      </div>
      <div className="grid-2">
        {emergencyContacts.map((c, i) => (
          <div key={i} className="contact-card">
            <div style={{ width: 48, height: 48, borderRadius: 12, background: `${c.color}20`, border: `1px solid ${c.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{c.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
              <div className="contact-num">{c.number}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="sep" />
      <div className="section-title">🗺 Region-Specific Resources</div>
      <div className="grid-3">
        {[
          { region: "Coastal Zones", risks: "Cyclone, Flood, Tsunami", authority: "NCRMP / State SDMA", color: "#3b82f6" },
          { region: "Himalayan Region", risks: "Earthquake, Landslide", authority: "NDMA / GSI Alert", color: "#8b5cf6" },
          { region: "Central India", risks: "Heat Wave, Drought", authority: "IMD Heat Action Plan", color: "#f97316" },
        ].map((r, i) => (
          <div key={i} className="card-sm" style={{ borderColor: `${r.color}40` }}>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: r.color }}>{r.region}</div>
            <div style={{ fontSize: 12, color: "#64748b", margin: "6px 0" }}>⚠️ {r.risks}</div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>📋 {r.authority}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAdmin = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div className="section-title" style={{ margin: 0 }}>🏫 Admin Dashboard</div>
        <span className="tag" style={{ background: "#f9731620", color: "#f97316", border: "1px solid #f9731640" }}>🏛 Principal View</span>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: "Total Students", val: adminData.totalStudents, color: "#3b82f6", icon: "👥" },
          { label: "Drills Completed", val: adminData.drillsCompleted, color: "#f97316", icon: "🎯" },
          { label: "Avg. Preparedness", val: `${adminData.avgPreparednessScore}%`, color: "#22c55e", icon: "📊" },
          { label: "Module Completion", val: `${adminData.moduleCompletionRate}%`, color: "#eab308", icon: "✅" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
            <div className="stat-num" style={{ color: s.color }}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div>
          <div className="section-title">🏢 Department Scores</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {adminData.departments.map((d, i) => (
              <div key={i} className="card-sm">
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{d.students} students · {d.drills} drills</div>
                  </div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 22, fontWeight: 700, color: d.score >= 80 ? "#22c55e" : d.score >= 70 ? "#eab308" : "#ef4444" }}>{d.score}%</div>
                </div>
                <div className="admin-bar">
                  <div style={{ width: `${d.score}%`, height: "100%", borderRadius: 8, background: d.score >= 80 ? "#22c55e" : d.score >= 70 ? "#eab308" : "#ef4444", transition: "width 1s" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="section-title">📋 Recent Activity</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {adminData.recentActivity.map((a, i) => (
              <div key={i} className="card-sm" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="activity-dot" style={{ background: a.status === "success" ? "#22c55e" : a.status === "warn" ? "#eab308" : "#ef4444" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{a.event}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <div className="section-title" style={{ fontSize: 16 }}>📅 Schedule Drill</div>
            <button className="btn btn-danger" style={{ width: "100%", justifyContent: "center", padding: 14 }}>+ Schedule Campus-Wide Drill</button>
            <button className="btn btn-outline" style={{ width: "100%", justifyContent: "center", padding: 14, marginTop: 8 }}>📤 Export Preparedness Report</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return renderDashboard();
      case "modules": return renderModules();
      case "drills": return renderDrills();
      case "quiz": return renderQuiz();
      case "contacts": return renderContacts();
      case "admin": return renderAdmin();
      default: return renderDashboard();
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <header className="header">
          <div className="logo">
            🛡️ Safe<span>Shield</span> <span style={{ color: "#64748b", fontSize: 14, fontWeight: 400 }}>— Disaster Education Platform</span>
          </div>
          <div className="xp-badge">
            <div className="xp-ring"><div className="xp-inner">{level}</div></div>
            <div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15 }}>{userName}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>{userXP} XP · {xpToNext} to next level</div>
            </div>
          </div>
        </header>

        <nav className="nav">
          {tabs.map(t => (
            <button key={t.id} className={`nav-btn ${activeTab === t.id ? "active" : ""}`} onClick={() => { setActiveTab(t.id); if (t.id !== "modules") setActiveModule(null); }}>
              {t.icon} {t.label}
            </button>
          ))}
        </nav>

        <main className="content">
          {renderContent()}
        </main>
      </div>
    </>
  );
}
