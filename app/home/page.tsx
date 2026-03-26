"use client";

import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN TOKENS
// ============================================================
const tokens = {
  colors: {
    primary: { 50:"#f0f4ff",100:"#e0e9ff",200:"#c7d7fe",300:"#a5b4fc",400:"#818cf8",500:"#6366f1",600:"#4f46e5",700:"#4338ca",800:"#3730a3",900:"#312e81" },
    accent: { 400:"#fb923c",500:"#f97316",600:"#ea580c" },
    success: { 100:"#dcfce7",500:"#22c55e",700:"#15803d" },
    warning: { 100:"#fef9c3",500:"#eab308",700:"#a16207" },
    error: { 100:"#fee2e2",500:"#ef4444",700:"#b91c1c" },
    neutral: { 0:"#ffffff",50:"#f8fafc",100:"#f1f5f9",200:"#e2e8f0",300:"#cbd5e1",400:"#94a3b8",500:"#64748b",600:"#475569",700:"#334155",800:"#1e293b",900:"#0f172a",950:"#020617" }
  }
};

// ============================================================
// ICONS (inline SVG)
// ============================================================
const Icon = ({ name, size = 16, className = "" }) => {
  const icons = {
    home: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>,
    book: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/>,
    chart: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/>,
    users: <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/>,
    cog: <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"/>,
    bell: <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"/>,
    play: <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"/>,
    star: <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"/>,
    check: <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/>,
    x: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>,
    menu: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>,
    search: <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z"/>,
    certificate: <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"/>,
    arrow: <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>,
    plus: <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>,
    upload: <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/>,
    dollar: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>,
    shield: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>,
    eye: <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/>,
    heart: <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>,
    logout: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"/>,
    grid: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      {icons[name]}
    </svg>
  );
};

// ============================================================
// SHARED COMPONENTS
// ============================================================
const Avatar = ({ name, size = 36, src, online }) => {
  const initials = name?.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase();
  const colors = ["#6366f1","#f97316","#22c55e","#ef4444","#eab308","#8b5cf6"];
  const color = colors[name?.charCodeAt(0) % colors.length] || "#6366f1";
  return (
    <div style={{ position:"relative", display:"inline-block" }}>
      <div style={{ width:size, height:size, borderRadius:"50%", background:src?"transparent":color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.36, fontWeight:700, color:"#fff", overflow:"hidden", flexShrink:0 }}>
        {src ? <img src={src} style={{width:"100%",height:"100%",objectFit:"cover"}} alt={name}/> : initials}
      </div>
      {online && <div style={{ position:"absolute", bottom:1, right:1, width:size*0.28, height:size*0.28, borderRadius:"50%", background:"#22c55e", border:"2px solid white" }}/>}
    </div>
  );
};

const Badge = ({ label, color = "primary", size = "sm" }) => {
  const colorMap = {
    primary: { bg:"#e0e9ff", text:"#4338ca" },
    accent: { bg:"#ffedd5", text:"#c2410c" },
    success: { bg:"#dcfce7", text:"#15803d" },
    warning: { bg:"#fef9c3", text:"#92400e" },
    error: { bg:"#fee2e2", text:"#b91c1c" },
    neutral: { bg:"#f1f5f9", text:"#475569" },
  };
  const c = colorMap[color] || colorMap.primary;
  return <span style={{ display:"inline-flex", alignItems:"center", padding: size==="sm" ? "2px 8px" : "4px 12px", borderRadius:999, background:c.bg, color:c.text, fontSize: size==="sm"?11:12, fontWeight:600, letterSpacing:"0.02em" }}>{label}</span>;
};

const ProgressBar = ({ value, color = "#6366f1", height = 6, label }) => (
  <div>
    {label && <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}><span style={{fontSize:12,color:"#64748b"}}>{label}</span><span style={{fontSize:12,fontWeight:600,color:"#334155"}}>{value}%</span></div>}
    <div style={{ height, borderRadius:999, background:"#e2e8f0", overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${value}%`, borderRadius:999, background:color, transition:"width 0.6s ease" }}/>
    </div>
  </div>
);

const Card = ({ children, style = {}, hover = true }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{ background:"#fff", borderRadius:12, border:"1px solid #e2e8f0", padding:20, boxShadow: hovered ? "0 8px 30px rgba(99,102,241,0.12)" : "0 1px 4px rgba(0,0,0,0.04)", transition:"all 0.2s ease", ...style }}
    >
      {children}
    </div>
  );
};

const StatCard = ({ icon, label, value, delta, color = "#6366f1" }) => (
  <Card style={{ flex:1, minWidth:160 }}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
      <div style={{ width:40, height:40, borderRadius:10, background:`${color}18`, display:"flex", alignItems:"center", justifyContent:"center", color }}>
        <Icon name={icon} size={20}/>
      </div>
      {delta && <Badge label={delta} color={delta.startsWith("+") ? "success" : "error"} />}
    </div>
    <div style={{ fontSize:26, fontWeight:800, color:"#0f172a", letterSpacing:"-0.03em", marginBottom:4 }}>{value}</div>
    <div style={{ fontSize:13, color:"#64748b" }}>{label}</div>
  </Card>
);

const Button = ({ children, variant = "primary", size = "md", icon, onClick, full, disabled }) => {
  const [hov, setHov] = useState(false);
  const base = { display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6, borderRadius:8, fontWeight:600, cursor: disabled ? "not-allowed" : "pointer", transition:"all 0.15s", border:"none", outline:"none", width: full ? "100%" : "auto", opacity: disabled ? 0.5 : 1 };
  const sizes = { sm:{ padding:"6px 14px", fontSize:12 }, md:{ padding:"9px 18px", fontSize:14 }, lg:{ padding:"12px 24px", fontSize:15 } };
  const variants = {
    primary: { background: hov ? "#4338ca" : "#4f46e5", color:"#fff" },
    secondary: { background: hov ? "#e0e9ff" : "#f0f4ff", color:"#4338ca" },
    outline: { background:"transparent", color: hov ? "#4f46e5" : "#475569", border:"1.5px solid #cbd5e1" },
    ghost: { background: hov ? "#f1f5f9" : "transparent", color:"#475569" },
    accent: { background: hov ? "#ea580c" : "#f97316", color:"#fff" },
    destructive: { background: hov ? "#b91c1c" : "#ef4444", color:"#fff" },
    success: { background: hov ? "#15803d" : "#22c55e", color:"#fff" },
  };
  return (
    <button disabled={disabled} onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ ...base, ...sizes[size], ...variants[variant] }}>
      {icon && <Icon name={icon} size={size==="sm"?12:14}/>}
      {children}
    </button>
  );
};

const Input = ({ placeholder, type = "text", label, error, icon, value, onChange }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: error ? 4 : 0 }}>
      {label && <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#334155", marginBottom:6 }}>{label}</label>}
      <div style={{ position:"relative" }}>
        {icon && <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#94a3b8" }}><Icon name={icon} size={16}/></div>}
        <input type={type} placeholder={placeholder} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{ width:"100%", padding: icon ? "10px 14px 10px 38px" : "10px 14px", borderRadius:8, border: `1.5px solid ${error ? "#ef4444" : focused ? "#6366f1" : "#e2e8f0"}`, outline:"none", fontSize:14, color:"#1e293b", background:"#fff", boxSizing:"border-box", transition:"border 0.15s", boxShadow: focused ? "0 0 0 3px rgba(99,102,241,0.12)" : "none" }}/>
      </div>
      {error && <p style={{ fontSize:12, color:"#ef4444", marginTop:4 }}>{error}</p>}
    </div>
  );
};

// ============================================================
// SIDEBAR
// ============================================================
const Sidebar = ({ role, active, setActive, collapsed, setCollapsed, darkMode }) => {
  const navs = {
    student: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"courses", label:"My Courses", icon:"book" },
      { id:"browse", label:"Browse", icon:"search" },
      { id:"certificates", label:"Certificates", icon:"certificate" },
      { id:"wishlist", label:"Wishlist", icon:"heart" },
    ],
    instructor: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"courses", label:"My Courses", icon:"book" },
      { id:"analytics", label:"Analytics", icon:"chart" },
      { id:"students", label:"Students", icon:"users" },
      { id:"earnings", label:"Earnings", icon:"dollar" },
    ],
    admin: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"users", label:"Users", icon:"users" },
      { id:"courses", label:"Courses", icon:"book" },
      { id:"approvals", label:"Approvals", icon:"shield" },
      { id:"analytics", label:"Analytics", icon:"chart" },
    ],
  };

  const bg = darkMode ? "#0f172a" : "#fff";
  const border = darkMode ? "#1e293b" : "#f1f5f9";
  const textActive = "#6366f1";
  const textInactive = darkMode ? "#94a3b8" : "#64748b";

  return (
    <div style={{ width: collapsed ? 64 : 220, height:"100vh", background:bg, borderRight:`1px solid ${border}`, display:"flex", flexDirection:"column", transition:"width 0.25s ease", flexShrink:0, position:"sticky", top:0 }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? "20px 16px" : "20px 20px", display:"flex", alignItems:"center", gap:10, height:64, borderBottom:`1px solid ${border}` }}>
        <div style={{ width:32, height:32, borderRadius:8, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <Icon name="play" size={14} className="" style={{ color:"#fff" }}/>
        </div>
        {!collapsed && <span style={{ fontSize:16, fontWeight:800, color: darkMode?"#f1f5f9":"#0f172a", letterSpacing:"-0.02em" }}>LearnHub</span>}
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div style={{ padding:"12px 20px" }}>
          <Badge label={role.charAt(0).toUpperCase()+role.slice(1)} color={role==="admin"?"error":role==="instructor"?"accent":"primary"}/>
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex:1, padding:"8px 10px", display:"flex", flexDirection:"column", gap:2 }}>
        {(navs[role] || []).map(item => (
          <button key={item.id} onClick={() => setActive(item.id)}
            style={{ display:"flex", alignItems:"center", gap:10, padding: collapsed ? "10px 10px" : "10px 12px", borderRadius:8, border:"none", cursor:"pointer", background: active===item.id ? (darkMode?"rgba(99,102,241,0.15)":"#eef2ff") : "transparent", color: active===item.id ? textActive : textInactive, width:"100%", textAlign:"left", transition:"all 0.15s", justifyContent: collapsed ? "center" : "flex-start", fontWeight: active===item.id ? 600 : 400, fontSize:14 }}>
            <Icon name={item.icon} size={18}/>
            {!collapsed && item.label}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ padding:"12px 10px", borderTop:`1px solid ${border}`, display:"flex", flexDirection:"column", gap:2 }}>
        <button onClick={() => setActive("settings")} style={{ display:"flex", alignItems:"center", gap:10, padding: collapsed ? "10px 10px" : "10px 12px", borderRadius:8, border:"none", cursor:"pointer", background:"transparent", color:textInactive, width:"100%", fontSize:14, justifyContent: collapsed ? "center" : "flex-start" }}>
          <Icon name="cog" size={18}/>{!collapsed && "Settings"}
        </button>
        <button style={{ display:"flex", alignItems:"center", gap:10, padding: collapsed ? "10px 10px" : "10px 12px", borderRadius:8, border:"none", cursor:"pointer", background:"transparent", color:"#ef4444", width:"100%", fontSize:14, justifyContent: collapsed ? "center" : "flex-start" }}>
          <Icon name="logout" size={18}/>{!collapsed && "Logout"}
        </button>
        <button onClick={() => setCollapsed(!collapsed)} style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"8px", borderRadius:8, border:"none", cursor:"pointer", background:"transparent", color:textInactive, marginTop:4 }}>
          <Icon name={collapsed ? "arrow" : "arrow"} size={16} style={{ transform: collapsed ? "rotate(0)" : "rotate(180deg)" }}/>
        </button>
      </div>
    </div>
  );
};

// ============================================================
// TOPBAR
// ============================================================
const Topbar = ({ title, user, darkMode, setDarkMode, notifications }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const bg = darkMode ? "#0f172a" : "#fff";
  const border = darkMode ? "#1e293b" : "#f1f5f9";
  return (
    <div style={{ height:64, background:bg, borderBottom:`1px solid ${border}`, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 24px", position:"sticky", top:0, zIndex:10 }}>
      <h1 style={{ fontSize:18, fontWeight:700, color: darkMode?"#f1f5f9":"#0f172a", margin:0, letterSpacing:"-0.02em" }}>{title}</h1>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ position:"relative" }}>
          <button onClick={() => setNotifOpen(!notifOpen)} style={{ width:36, height:36, borderRadius:8, border:"1px solid", borderColor: darkMode?"#1e293b":"#e2e8f0", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color: darkMode?"#94a3b8":"#64748b", position:"relative" }}>
            <Icon name="bell" size={18}/>
            {notifications > 0 && <div style={{ position:"absolute", top:6, right:6, width:8, height:8, borderRadius:999, background:"#ef4444", border:"2px solid white" }}/>}
          </button>
          {notifOpen && (
            <div style={{ position:"absolute", right:0, top:44, width:300, background: darkMode?"#1e293b":"#fff", borderRadius:12, border:`1px solid ${border}`, boxShadow:"0 12px 40px rgba(0,0,0,0.12)", zIndex:50, overflow:"hidden" }}>
              <div style={{ padding:"12px 16px", borderBottom:`1px solid ${border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:700, fontSize:14, color: darkMode?"#f1f5f9":"#0f172a" }}>Notifications</span>
                <Badge label={`${notifications} new`} color="primary"/>
              </div>
              {[
                { text:"New lesson available in React Mastery", time:"2m ago" },
                { text:"Your quiz results are ready", time:"1h ago" },
                { text:"Certificate issued: Python Advanced", time:"2h ago" },
              ].map((n,i) => (
                <div key={i} style={{ padding:"12px 16px", borderBottom:i<2?`1px solid ${border}`:"none", cursor:"pointer", background:"transparent" }}>
                  <p style={{ fontSize:13, color: darkMode?"#e2e8f0":"#334155", margin:"0 0 4px 0" }}>{n.text}</p>
                  <span style={{ fontSize:11, color:"#94a3b8" }}>{n.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <button onClick={() => setDarkMode(!darkMode)} style={{ width:36, height:36, borderRadius:8, border:"1px solid", borderColor: darkMode?"#1e293b":"#e2e8f0", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color: darkMode?"#94a3b8":"#64748b" }}>
          {darkMode ? "☀️" : "🌙"}
        </button>
        <Avatar name={user} online={true} size={36}/>
      </div>
    </div>
  );
};

// ============================================================
// PAGE: AUTH
// ============================================================
const AuthPage = ({ setPage, darkMode }) => {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError] = useState(mode==="login" && email.length>0 && !email.includes("@") ? "Enter a valid email" : "");

  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSecondary = darkMode ? "#94a3b8" : "#64748b";

  return (
    <div style={{ minHeight:"100vh", background:bg, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ display:"flex", gap:60, alignItems:"center", maxWidth:960, width:"100%" }}>
        {/* Left branding */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name="play" size={20}/>
            </div>
            <span style={{ fontSize:22, fontWeight:800, color:textPrimary, letterSpacing:"-0.03em" }}>LearnHub</span>
          </div>
          <h2 style={{ fontSize:32, fontWeight:800, color:textPrimary, lineHeight:1.2, letterSpacing:"-0.03em", margin:0 }}>
            Unlock your <span style={{ color:"#6366f1" }}>potential</span> with world-class courses
          </h2>
          <p style={{ color:textSecondary, fontSize:15, lineHeight:1.6, margin:0 }}>
            Join 500,000+ learners mastering skills with expert-led courses, interactive quizzes, and globally recognized certificates.
          </p>
          {["10,000+ Courses across 200+ categories","Certificate programs from top universities","Learn at your own pace, on any device"].map((f,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:20, height:20, borderRadius:999, background:"#dcfce7", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Icon name="check" size={12} style={{ color:"#22c55e" }}/>
              </div>
              <span style={{ fontSize:14, color:textSecondary }}>{f}</span>
            </div>
          ))}
          {/* Avatars social proof */}
          <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:8 }}>
            <div style={{ display:"flex" }}>
              {["Alex K","Maria L","James R","Priya S"].map((n,i) => (
                <div key={i} style={{ marginLeft: i>0 ? -10 : 0, border:"2px solid white", borderRadius:"50%" }}>
                  <Avatar name={n} size={30}/>
                </div>
              ))}
            </div>
            <span style={{ fontSize:13, color:textSecondary }}><strong style={{color:textPrimary}}>4.9★</strong> from 50k+ reviews</span>
          </div>
        </div>

        {/* Auth Form */}
        <div style={{ width:380, background:cardBg, borderRadius:16, border:`1px solid ${darkMode?"#1e293b":"#e2e8f0"}`, padding:32, boxShadow:"0 8px 40px rgba(0,0,0,0.08)" }}>
          <div style={{ display:"flex", gap:0, marginBottom:28, background: darkMode?"#0f172a":"#f1f5f9", borderRadius:8, padding:3 }}>
            {["login","register"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex:1, padding:"8px 0", borderRadius:6, border:"none", cursor:"pointer", fontSize:14, fontWeight:600, transition:"all 0.2s", background: mode===m ? (darkMode?"#1e293b":"#fff") : "transparent", color: mode===m ? "#6366f1" : textSecondary, boxShadow: mode===m ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}>
                {m.charAt(0).toUpperCase()+m.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {mode === "register" && (
              <div>
                <label style={{ display:"block", fontSize:13, fontWeight:600, color:textPrimary, marginBottom:8 }}>I want to join as</label>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
                  {["student","instructor","admin"].map(r => (
                    <button key={r} onClick={() => setRole(r)} style={{ padding:"10px 8px", borderRadius:8, border:`1.5px solid ${role===r?"#6366f1":"#e2e8f0"}`, background: role===r ? "#eef2ff" : "transparent", color: role===r ? "#4f46e5" : textSecondary, fontSize:12, fontWeight:600, cursor:"pointer", transition:"all 0.15s" }}>
                      {r.charAt(0).toUpperCase()+r.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {mode === "register" && <Input label="Full Name" placeholder="John Doe" icon="users"/>}
            <Input label="Email Address" placeholder="you@example.com" type="email" icon="search" value={email} onChange={e => setEmail(e.target.value)} error={emailError}/>
            <Input label="Password" placeholder="••••••••" type="password" icon="eye"/>
            {mode === "login" && (
              <div style={{ textAlign:"right", marginTop:-8 }}>
                <span style={{ fontSize:13, color:"#6366f1", cursor:"pointer", fontWeight:600 }}>Forgot password?</span>
              </div>
            )}
            <Button full onClick={() => setPage(mode==="register" ? role : "student")} size="lg">
              {mode === "login" ? "Sign In" : "Create Account"}
            </Button>
            <div style={{ textAlign:"center", position:"relative" }}>
              <div style={{ height:1, background: darkMode?"#1e293b":"#e2e8f0", position:"absolute", top:"50%", width:"100%" }}/>
              <span style={{ background:cardBg, padding:"0 12px", fontSize:12, color:textSecondary, position:"relative" }}>or continue with</span>
            </div>
            <div style={{ display:"flex", gap:10 }}>
              {["Google","GitHub"].map(p => (
                <Button key={p} variant="outline" full size="md">{p}</Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PAGE: STUDENT DASHBOARD
// ============================================================
const StudentDashboard = ({ darkMode }) => {
  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const borderCol = darkMode ? "#1e293b" : "#e2e8f0";

  const courses = [
    { title:"React Mastery 2024", cat:"Web Dev", prog:72, img:"", instructor:"Sarah Chen", rating:4.9 },
    { title:"Python for ML Engineers", cat:"AI/ML", prog:45, img:"", instructor:"Alex Kumar", rating:4.8 },
    { title:"UI/UX Design System", cat:"Design", prog:88, img:"", instructor:"Maria Lopez", rating:4.7 },
  ];

  return (
    <div style={{ padding:28, display:"flex", flexDirection:"column", gap:24, background:bg, minHeight:"100%" }}>
      {/* Welcome */}
      <div style={{ background:"linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)", borderRadius:16, padding:28, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <p style={{ color:"rgba(255,255,255,0.7)", fontSize:14, margin:"0 0 6px 0" }}>Good morning 🌤</p>
          <h2 style={{ color:"#fff", fontSize:22, fontWeight:800, margin:"0 0 8px 0", letterSpacing:"-0.03em" }}>Welcome back, Jordan!</h2>
          <p style={{ color:"rgba(255,255,255,0.7)", fontSize:14, margin:"0 0 16px 0" }}>You have 3 lessons to complete today</p>
          <Button variant="accent" size="sm">Continue Learning →</Button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8, alignItems:"flex-end" }}>
          {[
            { label:"Day Streak 🔥", value:"14" },
            { label:"XP Points ⚡", value:"2,840" },
          ].map(s => (
            <div key={s.label} style={{ background:"rgba(255,255,255,0.15)", borderRadius:10, padding:"8px 16px", textAlign:"center" }}>
              <div style={{ color:"#fff", fontWeight:800, fontSize:20 }}>{s.value}</div>
              <div style={{ color:"rgba(255,255,255,0.7)", fontSize:11 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:16 }}>
        <StatCard icon="book" label="Enrolled Courses" value="12" delta="+2 this month"/>
        <StatCard icon="certificate" label="Certificates" value="4" color="#22c55e"/>
        <StatCard icon="check" label="Lessons Done" value="187" delta="+8 today" color="#f97316"/>
        <StatCard icon="star" label="Avg. Quiz Score" value="91%" color="#eab308"/>
      </div>

      {/* My Courses */}
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h3 style={{ fontSize:16, fontWeight:700, color:textPrimary, margin:0 }}>Continue Learning</h3>
          <Button variant="ghost" size="sm">View all</Button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:16 }}>
          {courses.map((c,i) => (
            <div key={i} style={{ background:cardBg, borderRadius:12, border:`1px solid ${borderCol}`, overflow:"hidden", cursor:"pointer", transition:"all 0.2s" }}>
              <div style={{ height:120, background:`linear-gradient(135deg, ${["#4f46e5","#0891b2","#7c3aed"][i]}33, ${["#6366f1","#06b6d4","#8b5cf6"][i]}44)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                <div style={{ width:40, height:40, borderRadius:999, background:"rgba(255,255,255,0.9)", display:"flex", alignItems:"center", justifyContent:"center", color:["#4f46e5","#0891b2","#7c3aed"][i] }}>
                  <Icon name="play" size={18}/>
                </div>
                <div style={{ position:"absolute", top:10, right:10 }}><Badge label={c.cat} color="primary"/></div>
              </div>
              <div style={{ padding:16 }}>
                <h4 style={{ fontSize:14, fontWeight:700, color:textPrimary, margin:"0 0 4px 0", lineHeight:1.4 }}>{c.title}</h4>
                <p style={{ fontSize:12, color:textSec, margin:"0 0 12px 0" }}>by {c.instructor} · ⭐ {c.rating}</p>
                <ProgressBar value={c.prog} label="Progress"/>
                <div style={{ marginTop:12 }}>
                  <Button variant="primary" size="sm" full icon="play">Resume</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations + Upcoming */}
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16 }}>
        <Card style={{ background:cardBg }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Recommended For You</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {["Node.js Microservices","Advanced TypeScript","Docker & Kubernetes","System Design Interview"].map((c,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom: i<3 ? `1px solid ${borderCol}` : "none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:36, height:36, borderRadius:8, background:`${["#4f46e5","#0891b2","#7c3aed","#f97316"][i]}18`, display:"flex", alignItems:"center", justifyContent:"center", color:["#4f46e5","#0891b2","#7c3aed","#f97316"][i] }}>
                    <Icon name="book" size={16}/>
                  </div>
                  <div>
                    <p style={{ fontSize:13, fontWeight:600, color:textPrimary, margin:0 }}>{c}</p>
                    <p style={{ fontSize:12, color:textSec, margin:0 }}>{[4,6,5,8][i]} hrs · {[4.9,4.8,4.9,4.7][i]}★</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Enroll</Button>
              </div>
            ))}
          </div>
        </Card>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card style={{ background:cardBg }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Upcoming Quizzes</h3>
            {[{ title:"React Hooks Quiz", date:"Today 3PM", color:"#ef4444" },{ title:"Python Lists Test", date:"Tomorrow", color:"#f97316" },{ title:"CSS Grid Challenge", date:"Mar 5", color:"#6366f1" }].map((q,i) => (
              <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom: i<2 ? 12 : 0 }}>
                <div style={{ width:4, borderRadius:999, background:q.color, alignSelf:"stretch", minHeight:36, flexShrink:0 }}/>
                <div>
                  <p style={{ fontSize:13, fontWeight:600, color:textPrimary, margin:0 }}>{q.title}</p>
                  <p style={{ fontSize:12, color:textSec, margin:0 }}>{q.date}</p>
                </div>
              </div>
            ))}
          </Card>
          <Card style={{ background:cardBg }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 12px 0" }}>Achievements 🏆</h3>
            {[{ label:"Fast Learner", icon:"⚡" },{ label:"Quiz Master", icon:"🧠" },{ label:"Streak 14", icon:"🔥" }].map((b,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom: i<2 ? 10 : 0 }}>
                <div style={{ fontSize:20 }}>{b.icon}</div>
                <span style={{ fontSize:13, fontWeight:600, color:textPrimary }}>{b.label}</span>
                <Badge label="Earned" color="success" size="sm"/>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PAGE: COURSE BROWSER
// ============================================================
const CourseBrowser = ({ darkMode }) => {
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";
  const borderCol = darkMode ? "#1e293b" : "#e2e8f0";

  const allCourses = [
    { title:"React Mastery 2024", cat:"Web Dev", price:49, rating:4.9, students:12400, level:"Intermediate", instructor:"Sarah Chen", hrs:24 },
    { title:"Python for ML Engineers", cat:"AI/ML", price:79, rating:4.8, students:8200, level:"Advanced", instructor:"Alex Kumar", hrs:32 },
    { title:"UI/UX Design System", cat:"Design", price:59, rating:4.7, students:6800, level:"Beginner", instructor:"Maria Lopez", hrs:18 },
    { title:"Node.js Microservices", cat:"Backend", price:69, rating:4.9, students:5100, level:"Advanced", instructor:"James Park", hrs:28 },
    { title:"Docker & Kubernetes", cat:"DevOps", price:89, rating:4.8, students:4300, level:"Advanced", instructor:"Priya Singh", hrs:20 },
    { title:"Advanced TypeScript", cat:"Web Dev", price:45, rating:4.7, students:7600, level:"Intermediate", instructor:"Leo Müller", hrs:16 },
  ];

  const colors = ["#4f46e5","#0891b2","#7c3aed","#f97316","#0d9488","#dc2626"];

  return (
    <div style={{ padding:28, background:bg, minHeight:"100%" }}>
      {/* Search + filters */}
      <div style={{ background:cardBg, borderRadius:12, border:`1px solid ${borderCol}`, padding:20, marginBottom:24 }}>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ flex:1, minWidth:220, position:"relative" }}>
            <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#94a3b8" }}><Icon name="search" size={16}/></div>
            <input placeholder="Search 10,000+ courses..." value={search} onChange={e => setSearch(e.target.value)} style={{ width:"100%", padding:"10px 14px 10px 38px", borderRadius:8, border:"1.5px solid #e2e8f0", outline:"none", fontSize:14, boxSizing:"border-box" }}/>
          </div>
          {["Category","Level","Price","Rating"].map(f => (
            <select key={f} style={{ padding:"10px 14px", borderRadius:8, border:"1.5px solid #e2e8f0", fontSize:13, color:"#475569", cursor:"pointer", background:cardBg }}>
              <option>{f}</option>
            </select>
          ))}
          <div style={{ display:"flex", gap:4, background: darkMode?"#0f172a":"#f1f5f9", borderRadius:8, padding:3 }}>
            {["grid","list"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{ padding:"6px 10px", borderRadius:6, border:"none", cursor:"pointer", background: view===v ? (darkMode?"#1e293b":"#fff") : "transparent", color: view===v ? "#6366f1" : "#94a3b8" }}>
                <Icon name={v==="grid" ? "grid" : "menu"} size={16}/>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <p style={{ fontSize:14, color:textSec, margin:0 }}>Showing <strong style={{color:textPrimary}}>{allCourses.length} courses</strong></p>
        <select style={{ padding:"8px 12px", borderRadius:8, border:`1px solid ${borderCol}`, fontSize:13, background:cardBg, color:textSec }}>
          <option>Most Popular</option><option>Newest</option><option>Highest Rated</option>
        </select>
      </div>

      <div style={{ display: view==="grid" ? "grid" : "flex", gridTemplateColumns: view==="grid" ? "repeat(3,1fr)" : undefined, flexDirection: view==="list" ? "column" : undefined, gap:16 }}>
        {allCourses.map((c,i) => (
          <div key={i} style={{ background:cardBg, borderRadius:12, border:`1px solid ${borderCol}`, overflow:"hidden", cursor:"pointer", display: view==="list" ? "flex" : "block", transition:"box-shadow 0.2s" }}>
            <div style={{ height: view==="grid" ? 130 : "auto", width: view==="list" ? 180 : "100%", minHeight: view==="list" ? 110 : undefined, background:`linear-gradient(135deg,${colors[i]}33,${colors[i]}55)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, position:"relative" }}>
              <div style={{ width:44, height:44, borderRadius:999, background:"rgba(255,255,255,0.9)", display:"flex", alignItems:"center", justifyContent:"center", color:colors[i] }}>
                <Icon name="play" size={20}/>
              </div>
              <div style={{ position:"absolute", top:8, right:8 }}><Badge label={c.cat}/></div>
            </div>
            <div style={{ padding:16, flex:1 }}>
              <h4 style={{ fontSize:14, fontWeight:700, color:textPrimary, margin:"0 0 4px 0" }}>{c.title}</h4>
              <p style={{ fontSize:12, color:textSec, margin:"0 0 8px 0" }}>{c.instructor} · {c.hrs} hours · {c.level}</p>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <span style={{ fontSize:12, fontWeight:700, color:"#f59e0b" }}>{"★".repeat(5)}</span>
                <span style={{ fontSize:12, fontWeight:600, color:textPrimary }}>{c.rating}</span>
                <span style={{ fontSize:12, color:textSec }}>({(c.students/1000).toFixed(1)}k)</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:17, fontWeight:800, color:"#4f46e5" }}>${c.price}</span>
                <div style={{ display:"flex", gap:6 }}>
                  <Button variant="ghost" size="sm" icon="heart"/>
                  <Button variant="primary" size="sm">Enroll</Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:8, marginTop:24 }}>
        {[1,2,3,"...",10].map((p,i) => (
          <button key={i} style={{ width:36, height:36, borderRadius:8, border:"1.5px solid", borderColor: p===1?"#6366f1":"#e2e8f0", background: p===1?"#6366f1":"transparent", color: p===1?"#fff":"#64748b", fontSize:14, fontWeight: p===1?700:400, cursor:"pointer" }}>{p}</button>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// PAGE: LEARNING PAGE (VIDEO PLAYER)
// ============================================================
const LearningPage = ({ darkMode }) => {
  const [activeLesson, setActiveLesson] = useState(2);
  const [activeTab, setActiveTab] = useState("notes");
  const bg = darkMode ? "#0f172a" : "#f0f4ff";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const borderCol = darkMode ? "#334155" : "#e2e8f0";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";

  const sections = [
    { title:"Getting Started", lessons:[
      { id:0, title:"Welcome & Course Overview", dur:"5:20", done:true },
      { id:1, title:"Setup & Installation", dur:"12:45", done:true },
    ]},
    { title:"Core Concepts", lessons:[
      { id:2, title:"React Components Deep Dive", dur:"18:30", done:false, active:true },
      { id:3, title:"Hooks & State Management", dur:"22:10", done:false },
      { id:4, title:"Context API", dur:"15:20", done:false },
    ]},
    { title:"Advanced Topics", lessons:[
      { id:5, title:"Performance Optimization", dur:"20:00", done:false },
      { id:6, title:"Testing with Jest", dur:"25:15", done:false },
    ]},
  ];

  return (
    <div style={{ display:"flex", height:"100vh", background:bg, overflow:"hidden" }}>
      {/* Main Content */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"auto" }}>
        {/* Video Player */}
        <div style={{ background:"#000", aspectRatio:"16/9", maxHeight:460, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", flexShrink:0 }}>
          <div style={{ width:64, height:64, borderRadius:999, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", backdropFilter:"blur(4px)" }}>
            <Icon name="play" size={28} style={{ color:"#fff" }}/>
          </div>
          <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"12px 16px", background:"linear-gradient(transparent, rgba(0,0,0,0.8))" }}>
            <div style={{ height:4, background:"rgba(255,255,255,0.2)", borderRadius:999, marginBottom:8, cursor:"pointer" }}>
              <div style={{ width:"38%", height:"100%", background:"#6366f1", borderRadius:999 }}/>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                <button style={{ color:"#fff", background:"transparent", border:"none", cursor:"pointer" }}><Icon name="play" size={16}/></button>
                <span style={{ color:"rgba(255,255,255,0.8)", fontSize:13 }}>7:02 / 18:30</span>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <Badge label="HD"/>
                <Badge label="1.5×" color="neutral"/>
              </div>
            </div>
          </div>
        </div>

        {/* Below video */}
        <div style={{ padding:24, flex:1 }}>
          <h2 style={{ fontSize:19, fontWeight:800, color:textPrimary, margin:"0 0 4px 0", letterSpacing:"-0.02em" }}>React Components Deep Dive</h2>
          <p style={{ fontSize:13, color:textSec, margin:"0 0 20px 0" }}>Section 2 · Lesson 3 of 7 · 18:30</p>

          {/* Tabs */}
          <div style={{ display:"flex", gap:0, borderBottom:`1px solid ${borderCol}`, marginBottom:20 }}>
            {["notes","qa","resources","transcript"].map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{ padding:"10px 20px", border:"none", cursor:"pointer", background:"transparent", fontSize:14, fontWeight: activeTab===t ? 700 : 400, color: activeTab===t ? "#6366f1" : textSec, borderBottom: activeTab===t ? "2px solid #6366f1" : "2px solid transparent", marginBottom:-1, textTransform:"capitalize" }}>
                {t==="qa"?"Q&A":t.charAt(0).toUpperCase()+t.slice(1)}
              </button>
            ))}
          </div>

          {activeTab==="notes" && (
            <div>
              <textarea placeholder="Take notes while you watch..." style={{ width:"100%", minHeight:140, padding:14, borderRadius:8, border:`1.5px solid ${borderCol}`, fontSize:14, resize:"vertical", outline:"none", background:cardBg, color:textPrimary, boxSizing:"border-box", lineHeight:1.6 }}/>
              <div style={{ marginTop:12 }}><Button variant="primary" size="sm" icon="check">Save Notes</Button></div>
            </div>
          )}
          {activeTab==="qa" && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {[
                { author:"Alex M.", q:"How does useMemo differ from useCallback?", ans:"Great question! useMemo memoizes a value while useCallback memoizes a function reference.", votes:12, time:"2h ago" },
                { author:"Priya K.", q:"Can functional components completely replace class components?", ans:"Yes! Since React 16.8, hooks provide all functionality. Class components still work but aren't recommended.", votes:8, time:"1d ago" },
              ].map((q,i) => (
                <div key={i} style={{ background:cardBg, borderRadius:12, border:`1px solid ${borderCol}`, padding:16 }}>
                  <div style={{ display:"flex", gap:10, marginBottom:12 }}>
                    <Avatar name={q.author} size={32}/>
                    <div>
                      <p style={{ fontWeight:600, fontSize:13, color:textPrimary, margin:0 }}>{q.author}</p>
                      <p style={{ fontSize:12, color:textSec, margin:0 }}>{q.time}</p>
                    </div>
                  </div>
                  <p style={{ fontSize:14, color:textPrimary, margin:"0 0 10px 0", fontWeight:600 }}>{q.q}</p>
                  <p style={{ fontSize:13, color:textSec, margin:"0 0 12px 0", lineHeight:1.6 }}>{q.ans}</p>
                  <div style={{ display:"flex", gap:8 }}>
                    <Button variant="ghost" size="sm">👍 {q.votes}</Button>
                    <Button variant="ghost" size="sm">Reply</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sidebar Curriculum */}
      <div style={{ width:300, background:cardBg, borderLeft:`1px solid ${borderCol}`, overflowY:"auto", flexShrink:0 }}>
        <div style={{ padding:"16px 20px", borderBottom:`1px solid ${borderCol}` }}>
          <h3 style={{ fontSize:14, fontWeight:700, color:textPrimary, margin:"0 0 8px 0" }}>Course Curriculum</h3>
          <ProgressBar value={38} label="Progress"/>
        </div>
        {sections.map((sec,si) => (
          <div key={si}>
            <div style={{ padding:"12px 20px", background: darkMode?"rgba(255,255,255,0.03)":"#f8fafc", borderBottom:`1px solid ${borderCol}` }}>
              <p style={{ fontSize:12, fontWeight:700, color:textSec, margin:0, textTransform:"uppercase", letterSpacing:"0.05em" }}>Section {si+1}: {sec.title}</p>
            </div>
            {sec.lessons.map(l => (
              <button key={l.id} onClick={() => setActiveLesson(l.id)} style={{ width:"100%", padding:"12px 20px", display:"flex", alignItems:"center", gap:10, border:"none", cursor:"pointer", background: activeLesson===l.id ? (darkMode?"rgba(99,102,241,0.15)":"#eef2ff") : "transparent", borderLeft: activeLesson===l.id ? "3px solid #6366f1" : "3px solid transparent", textAlign:"left", borderBottom:`1px solid ${borderCol}` }}>
                <div style={{ width:22, height:22, borderRadius:999, background: l.done ? "#dcfce7" : (activeLesson===l.id ? "#6366f1" : "#e2e8f0"), display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  {l.done ? <Icon name="check" size={12} style={{ color:"#15803d" }}/> : <Icon name="play" size={10} style={{ color: activeLesson===l.id ? "#fff" : "#94a3b8" }}/>}
                </div>
                <div style={{ flex:1 }}>
                  <p style={{ fontSize:12, fontWeight: activeLesson===l.id ? 700 : 400, color: activeLesson===l.id ? "#6366f1" : textPrimary, margin:0, lineHeight:1.4 }}>{l.title}</p>
                </div>
                <span style={{ fontSize:11, color:textSec, flexShrink:0 }}>{l.dur}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// PAGE: INSTRUCTOR DASHBOARD
// ============================================================
const InstructorDashboard = ({ darkMode }) => {
  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const borderCol = darkMode ? "#1e293b" : "#e2e8f0";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";

  const barData = [65,80,45,90,70,85,95,60,75,88,72,80];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <div style={{ padding:28, background:bg, minHeight:"100%", display:"flex", flexDirection:"column", gap:24 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <h2 style={{ fontSize:20, fontWeight:800, color:textPrimary, margin:"0 0 4px 0", letterSpacing:"-0.02em" }}>Instructor Dashboard</h2>
          <p style={{ fontSize:13, color:textSec, margin:0 }}>Welcome back, Prof. Sarah! Here's your overview.</p>
        </div>
        <Button variant="primary" icon="plus">Create New Course</Button>
      </div>

      <div style={{ display:"flex", gap:16 }}>
        <StatCard icon="dollar" label="Total Revenue" value="$24,830" delta="+18%"/>
        <StatCard icon="users" label="Total Students" value="3,240" delta="+12%" color="#0891b2"/>
        <StatCard icon="book" label="Active Courses" value="8" color="#7c3aed"/>
        <StatCard icon="star" label="Avg. Rating" value="4.82" color="#f59e0b"/>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16 }}>
        {/* Revenue Chart */}
        <Card style={{ background:cardBg }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:0 }}>Monthly Revenue</h3>
            <select style={{ padding:"6px 12px", borderRadius:8, border:`1px solid ${borderCol}`, fontSize:12, background:cardBg, color:textSec }}>
              <option>2025</option>
            </select>
          </div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:140 }}>
            {barData.map((v,i) => (
              <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={{ width:"100%", height: v/100*120, borderRadius:"4px 4px 0 0", background: i===10 ? "#6366f1" : `${darkMode?"#6366f133":"#e0e9ff"}`, transition:"height 0.4s", cursor:"pointer" }} title={`$${(v*200).toLocaleString()}`}/>
                <span style={{ fontSize:9, color:textSec }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Course Performance */}
        <Card style={{ background:cardBg }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Course Performance</h3>
          {[
            { name:"React Mastery", students:1240, rating:4.9, revenue:"$8,400" },
            { name:"Node.js Pro", students:820, rating:4.8, revenue:"$5,200" },
            { name:"TypeScript Adv", students:560, rating:4.7, revenue:"$3,100" },
          ].map((c,i) => (
            <div key={i} style={{ marginBottom: i<2 ? 14 : 0, paddingBottom: i<2 ? 14 : 0, borderBottom: i<2 ? `1px solid ${borderCol}` : "none" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:13, fontWeight:600, color:textPrimary }}>{c.name}</span>
                <span style={{ fontSize:13, fontWeight:700, color:"#22c55e" }}>{c.revenue}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:12, color:textSec }}>{c.students} students · ⭐ {c.rating}</span>
              </div>
              <ProgressBar value={[84,62,42][i]}/>
            </div>
          ))}
        </Card>
      </div>

      {/* Students Table */}
      <Card style={{ background:cardBg }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:0 }}>Recent Enrollments</h3>
          <Button variant="ghost" size="sm">View All Students</Button>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:`1px solid ${borderCol}` }}>
                {["Student","Course","Progress","Status","Enrolled","Action"].map(h => (
                  <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontWeight:600, color:textSec, whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name:"Jordan Lee", course:"React Mastery", prog:72, status:"active", date:"Feb 28" },
                { name:"Priya Shah", course:"Node.js Pro", prog:34, status:"active", date:"Feb 25" },
                { name:"Alex Chen", course:"TypeScript Adv", prog:90, status:"completed", date:"Feb 20" },
                { name:"Maria Kim", course:"React Mastery", prog:15, status:"active", date:"Mar 1" },
              ].map((s,i) => (
                <tr key={i} style={{ borderBottom:`1px solid ${borderCol}` }}>
                  <td style={{ padding:"12px 12px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <Avatar name={s.name} size={28}/>
                      <span style={{ fontWeight:600, color:textPrimary }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding:"12px 12px", color:textSec }}>{s.course}</td>
                  <td style={{ padding:"12px 12px", minWidth:100 }}><ProgressBar value={s.prog}/></td>
                  <td style={{ padding:"12px 12px" }}>
                    <Badge label={s.status} color={s.status==="completed"?"success":"primary"}/>
                  </td>
                  <td style={{ padding:"12px 12px", color:textSec }}>{s.date}</td>
                  <td style={{ padding:"12px 12px" }}><Button variant="ghost" size="sm">Message</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// ============================================================
// PAGE: ADMIN DASHBOARD
// ============================================================
const AdminDashboard = ({ darkMode, setView }) => {
  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const borderCol = darkMode ? "#1e293b" : "#e2e8f0";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";

  const [approvalModal, setApprovalModal] = useState(null);

  return (
    <div style={{ padding:28, background:bg, minHeight:"100%", display:"flex", flexDirection:"column", gap:24 }}>
      <div>
        <h2 style={{ fontSize:20, fontWeight:800, color:textPrimary, margin:"0 0 4px 0", letterSpacing:"-0.02em" }}>Admin Dashboard</h2>
        <p style={{ fontSize:13, color:textSec, margin:0 }}>Platform overview · March 3, 2026</p>
      </div>

      <div style={{ display:"flex", gap:16 }}>
        <StatCard icon="users" label="Total Users" value="52,840" delta="+5.2%"/>
        <StatCard icon="dollar" label="Total Revenue" value="$412K" delta="+18%" color="#22c55e"/>
        <StatCard icon="book" label="Active Courses" value="1,240" delta="+24" color="#f97316"/>
        <StatCard icon="shield" label="Pending Approvals" value="14" color="#ef4444"/>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {/* User Growth */}
        <Card style={{ background:cardBg }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 20px 0" }}>User Growth</h3>
          <div style={{ display:"flex", gap:2, alignItems:"flex-end", height:120 }}>
            {[40,55,48,70,62,80,75,90,85,95,88,100].map((v,i) => (
              <div key={i} style={{ flex:1, height: v/100*110, borderRadius:"3px 3px 0 0", background:`linear-gradient(180deg,#6366f1,#818cf8)`, opacity: i===11 ? 1 : 0.4+i*0.05 }}/>
            ))}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
            <span style={{ fontSize:11, color:textSec }}>Jan 2025</span>
            <span style={{ fontSize:11, color:textSec }}>Dec 2025</span>
          </div>
        </Card>

        {/* Revenue breakdown */}
        <Card style={{ background:cardBg }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Revenue Breakdown</h3>
          {[
            { cat:"Web Development", pct:42, amount:"$172K" },
            { cat:"AI & Machine Learning", pct:28, amount:"$115K" },
            { cat:"Design", pct:18, amount:"$74K" },
            { cat:"Other", pct:12, amount:"$51K" },
          ].map((r,i) => (
            <div key={i} style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontSize:12, fontWeight:600, color:textPrimary }}>{r.cat}</span>
                <span style={{ fontSize:12, color:textSec }}>{r.amount} ({r.pct}%)</span>
              </div>
              <ProgressBar value={r.pct} color={["#6366f1","#0891b2","#7c3aed","#f97316"][i]}/>
            </div>
          ))}
        </Card>
      </div>

      {/* Pending Approvals */}
      <Card style={{ background:cardBg }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:0 }}>Pending Course Approvals</h3>
            <Badge label="14 pending" color="warning"/>
          </div>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:`1px solid ${borderCol}` }}>
                {["Course","Instructor","Category","Submitted","Price","Action"].map(h => (
                  <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontWeight:600, color:textSec }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { course:"Advanced React Patterns", inst:"Sarah Chen", cat:"Web Dev", date:"Mar 1", price:"$79" },
                { course:"Python Data Visualization", inst:"Alex Kumar", cat:"AI/ML", date:"Mar 2", price:"$59" },
                { course:"AWS Certified Solutions", inst:"James Park", cat:"Cloud", date:"Mar 2", price:"$99" },
              ].map((c,i) => (
                <tr key={i} style={{ borderBottom:`1px solid ${borderCol}` }}>
                  <td style={{ padding:"12px 12px", fontWeight:600, color:textPrimary }}>{c.course}</td>
                  <td style={{ padding:"12px 12px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <Avatar name={c.inst} size={24}/>
                      <span style={{ color:textSec }}>{c.inst}</span>
                    </div>
                  </td>
                  <td style={{ padding:"12px 12px" }}><Badge label={c.cat}/></td>
                  <td style={{ padding:"12px 12px", color:textSec }}>{c.date}</td>
                  <td style={{ padding:"12px 12px", fontWeight:700, color:"#4f46e5" }}>{c.price}</td>
                  <td style={{ padding:"12px 12px" }}>
                    <div style={{ display:"flex", gap:8 }}>
                      <Button variant="success" size="sm" icon="check" onClick={() => setApprovalModal(c)}>Approve</Button>
                      <Button variant="destructive" size="sm" icon="x">Reject</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Users table */}
      <Card style={{ background:cardBg }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:0 }}>User Management</h3>
          <div style={{ display:"flex", gap:8 }}>
            <select style={{ padding:"7px 12px", borderRadius:8, border:`1px solid ${borderCol}`, fontSize:12, background:cardBg, color:textSec }}>
              <option>All Roles</option><option>Student</option><option>Instructor</option>
            </select>
            <Button variant="primary" size="sm" icon="plus">Add User</Button>
          </div>
        </div>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead>
            <tr style={{ borderBottom:`1px solid ${borderCol}` }}>
              {["User","Role","Status","Joined","Courses","Actions"].map(h => (
                <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontWeight:600, color:textSec }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { name:"Jordan Lee", email:"jordan@example.com", role:"student", status:"active", joined:"Jan 10", courses:8 },
              { name:"Sarah Chen", email:"sarah@example.com", role:"instructor", status:"active", joined:"Mar 5", courses:6 },
              { name:"Mike Torres", email:"mike@example.com", role:"student", status:"suspended", joined:"Feb 1", courses:2 },
            ].map((u,i) => (
              <tr key={i} style={{ borderBottom:`1px solid ${borderCol}` }}>
                <td style={{ padding:"12px 12px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <Avatar name={u.name} size={32} online={u.status==="active"}/>
                    <div>
                      <p style={{ fontWeight:600, color:textPrimary, margin:0, fontSize:13 }}>{u.name}</p>
                      <p style={{ color:textSec, margin:0, fontSize:11 }}>{u.email}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding:"12px 12px" }}>
                  <Badge label={u.role} color={u.role==="instructor"?"accent":"primary"}/>
                </td>
                <td style={{ padding:"12px 12px" }}>
                  <Badge label={u.status} color={u.status==="active"?"success":"error"}/>
                </td>
                <td style={{ padding:"12px 12px", color:textSec }}>{u.joined}</td>
                <td style={{ padding:"12px 12px", color:textPrimary, fontWeight:600 }}>{u.courses}</td>
                <td style={{ padding:"12px 12px" }}>
                  <div style={{ display:"flex", gap:6 }}>
                    <Button variant="ghost" size="sm" icon="eye">View</Button>
                    <Button variant={u.status==="active"?"destructive":"success"} size="sm">
                      {u.status==="active"?"Suspend":"Activate"}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Approval Modal */}
      {approvalModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100 }}>
          <div style={{ background:cardBg, borderRadius:16, padding:28, width:440, boxShadow:"0 24px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
              <h3 style={{ fontSize:16, fontWeight:700, color:textPrimary, margin:0 }}>Approve Course</h3>
              <button onClick={() => setApprovalModal(null)} style={{ background:"transparent", border:"none", cursor:"pointer", color:textSec }}><Icon name="x" size={20}/></button>
            </div>
            <div style={{ background: darkMode?"#0f172a":"#f8fafc", borderRadius:8, padding:16, marginBottom:20 }}>
              <p style={{ fontWeight:700, color:textPrimary, fontSize:14, margin:"0 0 4px 0" }}>{approvalModal.course}</p>
              <p style={{ fontSize:13, color:textSec, margin:0 }}>by {approvalModal.inst} · {approvalModal.price}</p>
            </div>
            <textarea placeholder="Add feedback (optional)..." style={{ width:"100%", padding:12, borderRadius:8, border:`1px solid ${borderCol}`, fontSize:13, resize:"none", height:80, background:cardBg, color:textPrimary, boxSizing:"border-box" }}/>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <Button variant="success" full icon="check" onClick={() => setApprovalModal(null)}>Approve Course</Button>
              <Button variant="outline" onClick={() => setApprovalModal(null)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// PAGE: CHECKOUT / PAYMENT
// ============================================================
const CheckoutPage = ({ darkMode }) => {
  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const borderCol = darkMode ? "#1e293b" : "#e2e8f0";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";
  const [paid, setPaid] = useState(false);

  if (paid) return (
    <div style={{ minHeight:"100%", background:bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ textAlign:"center", padding:40 }}>
        <div style={{ width:80, height:80, borderRadius:999, background:"#dcfce7", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
          <Icon name="check" size={36} style={{ color:"#22c55e" }}/>
        </div>
        <h2 style={{ fontSize:24, fontWeight:800, color:textPrimary, margin:"0 0 8px 0" }}>Payment Successful! 🎉</h2>
        <p style={{ color:textSec, margin:"0 0 24px 0" }}>You're now enrolled in <strong>React Mastery 2024</strong></p>
        <Button variant="primary" size="lg" icon="play">Start Learning Now</Button>
      </div>
    </div>
  );

  return (
    <div style={{ padding:28, background:bg, minHeight:"100%" }}>
      <h2 style={{ fontSize:20, fontWeight:800, color:textPrimary, margin:"0 0 24px 0", letterSpacing:"-0.02em" }}>Checkout</h2>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:24 }}>
        {/* Payment form */}
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
          <Card style={{ background:cardBg }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 20px 0" }}>Payment Details</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <Input label="Cardholder Name" placeholder="John Doe"/>
              <Input label="Card Number" placeholder="1234 5678 9012 3456" icon="dollar"/>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <Input label="Expiry Date" placeholder="MM / YY"/>
                <Input label="CVC" placeholder="•••"/>
              </div>
            </div>
            <div style={{ marginTop:8, padding:"10px 14px", background:"#f0fdf4", borderRadius:8, display:"flex", gap:8, alignItems:"center" }}>
              <Icon name="shield" size={14} style={{ color:"#22c55e" }}/>
              <span style={{ fontSize:12, color:"#15803d" }}>Secured with 256-bit SSL encryption</span>
            </div>
          </Card>
          <Card style={{ background:cardBg }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Billing Address</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <Input label="First Name" placeholder="John"/>
                <Input label="Last Name" placeholder="Doe"/>
              </div>
              <Input label="Email" placeholder="john@example.com"/>
              <Input label="Country" placeholder="United States"/>
            </div>
          </Card>
        </div>
        {/* Order summary */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card style={{ background:cardBg }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Order Summary</h3>
            <div style={{ display:"flex", gap:12, marginBottom:16 }}>
              <div style={{ width:60, height:60, borderRadius:8, background:"linear-gradient(135deg,#4f46e533,#6366f155)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Icon name="play" size={22} style={{ color:"#4f46e5" }}/>
              </div>
              <div>
                <p style={{ fontWeight:700, fontSize:14, color:textPrimary, margin:"0 0 4px 0" }}>React Mastery 2024</p>
                <p style={{ fontSize:12, color:textSec, margin:0 }}>by Sarah Chen · 24 hrs</p>
                <Badge label="Bestseller" color="accent" size="sm"/>
              </div>
            </div>
            <div style={{ borderTop:`1px solid ${borderCol}`, paddingTop:16, display:"flex", flexDirection:"column", gap:10 }}>
              {[["Original Price","$99.00"],["Discount (50%)","−$50.00"],["Coupon","−$5.00"]].map(([l,v]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:textSec }}>
                  <span>{l}</span><span style={{ color: v.includes("−") ? "#22c55e" : textPrimary }}>{v}</span>
                </div>
              ))}
              <div style={{ borderTop:`1px solid ${borderCol}`, paddingTop:10, display:"flex", justifyContent:"space-between" }}>
                <span style={{ fontWeight:700, color:textPrimary }}>Total</span>
                <span style={{ fontWeight:800, fontSize:18, color:"#4f46e5" }}>$44.00</span>
              </div>
            </div>
            <div style={{ marginTop:16 }}>
              <Input placeholder="Coupon code" icon="dollar"/>
            </div>
            <div style={{ marginTop:16 }}>
              <Button variant="primary" full size="lg" onClick={() => setPaid(true)}>Complete Purchase</Button>
            </div>
            <p style={{ fontSize:11, color:textSec, textAlign:"center", margin:"12px 0 0 0" }}>30-day money-back guarantee · No questions asked</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// DESIGN SYSTEM PAGE
// ============================================================
const DesignSystem = ({ darkMode }) => {
  const bg = darkMode ? "#0f172a" : "#f8fafc";
  const cardBg = darkMode ? "#1e293b" : "#fff";
  const borderCol = darkMode ? "#1e293b" : "#e2e8f0";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textSec = darkMode ? "#94a3b8" : "#64748b";
  const Section = ({ title, children }) => (
    <div style={{ marginBottom:40 }}>
      <h3 style={{ fontSize:13, fontWeight:700, color:textSec, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:16 }}>{title}</h3>
      {children}
    </div>
  );
  return (
    <div style={{ padding:28, background:bg, minHeight:"100%" }}>
      <div style={{ marginBottom:32 }}>
        <h2 style={{ fontSize:24, fontWeight:800, color:textPrimary, margin:"0 0 4px 0", letterSpacing:"-0.03em" }}>Design System</h2>
        <p style={{ color:textSec }}>Tokens, components, and patterns for LearnHub</p>
      </div>
      <Section title="Color Palette">
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {[
            { label:"Primary (Indigo)", shades:["#eef2ff","#e0e9ff","#c7d7fe","#a5b4fc","#818cf8","#6366f1","#4f46e5","#4338ca","#3730a3","#312e81"] },
            { label:"Neutral", shades:["#f8fafc","#f1f5f9","#e2e8f0","#cbd5e1","#94a3b8","#64748b","#475569","#334155","#1e293b","#0f172a"] },
            { label:"Semantic", shades:["#22c55e","#ef4444","#f97316","#eab308","#0891b2","#8b5cf6","#ec4899","#14b8a6","#f43f5e","#84cc16"] },
          ].map(p => (
            <div key={p.label}>
              <p style={{ fontSize:12, fontWeight:600, color:textSec, marginBottom:6 }}>{p.label}</p>
              <div style={{ display:"flex", gap:4 }}>
                {p.shades.map((c,i) => (
                  <div key={i} style={{ flex:1, height:40, borderRadius:6, background:c, title:c }} title={c}/>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Typography">
        <Card style={{ background:cardBg }}>
          {[
            { label:"Display", size:36, weight:800, text:"The Future of Learning" },
            { label:"H1", size:28, weight:800, text:"Master Any Skill" },
            { label:"H2", size:22, weight:700, text:"Course Dashboard Overview" },
            { label:"H3", size:18, weight:700, text:"Recent Enrollments" },
            { label:"H4", size:15, weight:600, text:"React Mastery 2024" },
            { label:"Body Large", size:16, weight:400, text:"Explore thousands of courses taught by expert instructors." },
            { label:"Body", size:14, weight:400, text:"Track your progress and earn certificates." },
            { label:"Caption", size:12, weight:400, text:"Last updated: March 2026" },
          ].map(t => (
            <div key={t.label} style={{ display:"flex", alignItems:"baseline", gap:20, padding:"10px 0", borderBottom:`1px solid ${borderCol}` }}>
              <span style={{ fontSize:11, fontWeight:600, color:textSec, width:80, flexShrink:0 }}>{t.label}</span>
              <span style={{ fontSize:t.size, fontWeight:t.weight, color:textPrimary, letterSpacing: t.size > 20 ? "-0.03em" : "0", lineHeight:1.2 }}>{t.text}</span>
            </div>
          ))}
        </Card>
      </Section>
      <Section title="Buttons">
        <Card style={{ background:cardBg }}>
          <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="success">Success</Button>
            <Button disabled>Disabled</Button>
            <Button variant="primary" icon="play">With Icon</Button>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="lg">Large</Button>
          </div>
        </Card>
      </Section>
      <Section title="Badges">
        <Card style={{ background:cardBg }}>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {["primary","accent","success","warning","error","neutral"].map(c => (
              <Badge key={c} label={c.charAt(0).toUpperCase()+c.slice(1)} color={c}/>
            ))}
          </div>
        </Card>
      </Section>
      <Section title="Components">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <Card style={{ background:cardBg }}>
            <h4 style={{ fontSize:14, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Form Inputs</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <Input label="Default" placeholder="Enter text..."/>
              <Input label="With Icon" placeholder="Search..." icon="search"/>
              <Input label="Error State" placeholder="email@example.com" error="Please enter a valid email"/>
            </div>
          </Card>
          <Card style={{ background:cardBg }}>
            <h4 style={{ fontSize:14, fontWeight:700, color:textPrimary, margin:"0 0 16px 0" }}>Progress Bars</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <ProgressBar value={72} label="React Mastery" color="#6366f1"/>
              <ProgressBar value={45} label="Python ML" color="#0891b2"/>
              <ProgressBar value={88} label="UI/UX Design" color="#22c55e"/>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function MainApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState("auth");
  const [role, setRole] = useState("student");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const bg = darkMode ? "#020617" : "#f8fafc";

  if (page === "auth") {
    return <AuthPage setPage={(r) => { if(["student","instructor","admin"].includes(r)) { setRole(r); } setPage(r === "student" || r === "instructor" || r === "admin" ? "app" : "app"); }} darkMode={darkMode}/>;
  }

  const getTitle = () => {
    const map = { dashboard:"Dashboard", courses: role==="admin" ? "Course Management" : "My Courses", browse:"Browse Courses", analytics:"Analytics", students:"Students", users:"User Management", approvals:"Course Approvals", certificates:"Certificates", wishlist:"Wishlist", earnings:"Earnings", settings:"Settings" };
    return map[activeNav] || "Dashboard";
  };

  const renderContent = () => {
    if (activeNav === "dashboard") {
      if (role === "student") return <StudentDashboard darkMode={darkMode}/>;
      if (role === "instructor") return <InstructorDashboard darkMode={darkMode}/>;
      if (role === "admin") return <AdminDashboard darkMode={darkMode}/>;
    }
    if (activeNav === "browse" || (activeNav === "courses" && role !== "admin")) return <CourseBrowser darkMode={darkMode}/>;
    if (activeNav === "learn") return <LearningPage darkMode={darkMode}/>;
    if (activeNav === "checkout") return <CheckoutPage darkMode={darkMode}/>;
    if (activeNav === "design") return <DesignSystem darkMode={darkMode}/>;

    // Default fallback
    const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
    const textSec = darkMode ? "#64748b" : "#94a3b8";
    return (
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"60vh", gap:16, padding:40, background: darkMode?"#0f172a":"#f8fafc" }}>
        <div style={{ fontSize:56 }}>📚</div>
        <h3 style={{ fontSize:18, fontWeight:700, color:textPrimary, margin:0 }}>Nothing here yet</h3>
        <p style={{ color:textSec, margin:0, fontSize:14 }}>This section is coming soon</p>
      </div>
    );
  };

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:bg, fontFamily:"'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius:3px; }
        button { font-family: inherit; }
        input, select, textarea { font-family: inherit; }
      `}</style>

      <Sidebar role={role} active={activeNav} setActive={setActiveNav} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} darkMode={darkMode}/>

      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
        <Topbar title={getTitle()} user="Jordan Lee" darkMode={darkMode} setDarkMode={setDarkMode} notifications={3}/>

        {/* Quick nav pills */}
        <div style={{ padding:"8px 24px", background: darkMode?"#0f172a":"#fff", borderBottom:`1px solid ${darkMode?"#1e293b":"#f1f5f9"}`, display:"flex", gap:6, flexWrap:"wrap" }}>
          {[
            { id:"dashboard", label:"Dashboard" },
            { id:"browse", label:"Browse Courses" },
            { id:"learn", label:"Learning Page" },
            { id:"checkout", label:"Checkout" },
            { id:"design", label:"Design System" },
            { id:"__role_student", label:"👤 Student View" },
            { id:"__role_instructor", label:"👨‍🏫 Instructor View" },
            { id:"__role_admin", label:"🛡 Admin View" },
            { id:"__auth", label:"🔐 Auth Screens" },
          ].map(item => (
            <button key={item.id} onClick={() => {
              if (item.id === "__auth") setPage("auth");
              else if (item.id.startsWith("__role_")) { setRole(item.id.replace("__role_","")); setActiveNav("dashboard"); }
              else setActiveNav(item.id);
            }}
              style={{ padding:"5px 12px", borderRadius:20, border:`1px solid ${darkMode?"#1e293b":"#e2e8f0"}`, background: activeNav===item.id ? "#6366f1" : "transparent", color: activeNav===item.id ? "#fff" : (darkMode?"#94a3b8":"#64748b"), fontSize:12, fontWeight:500, cursor:"pointer", whiteSpace:"nowrap" }}>
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ flex:1, overflowY:"auto" }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
