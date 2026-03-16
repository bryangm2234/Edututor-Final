import { useState, useEffect } from "react";

const DEMO_USERS = [
  { id: 1, name: "Ana García",        email: "ana@student.com",   password: "123",   role: "student", avatar: "AG" },
  { id: 2, name: "Carlos López",      email: "carlos@student.com",password: "123",   role: "student", avatar: "CL" },
  { id: 3, name: "Dra. María Torres", email: "maria@teacher.com", password: "123",   role: "teacher", avatar: "MT", subject: "Matemáticas" },
  { id: 4, name: "Prof. Juan Ruiz",   email: "juan@teacher.com",  password: "123",   role: "teacher", avatar: "JR", subject: "Física" },
  { id: 5, name: "Admin Sistema",     email: "admin@edu.com",     password: "admin", role: "admin",   avatar: "AD" },
];

const MATERIAS = [
  "Matemáticas","Física","Química","Biología","Programación",
  "Inglés","Historia","Geografía","Filosofía","Estadística",
  "Cálculo","Álgebra","Literatura","Economía","Contabilidad",
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

export default function Login({ onLogin }) {
  const isMobile = useIsMobile();
  const [view, setView]         = useState("login");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  const [regName,     setRegName]     = useState("");
  const [regEmail,    setRegEmail]    = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regRole,     setRegRole]     = useState("student");
  const [regSubject,  setRegSubject]  = useState("");
  const [regSuccess,  setRegSuccess]  = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    setTimeout(() => {
      const user = DEMO_USERS.find(u => u.email === email && u.password === password);
      if (user) { onLogin(user); }
      else { setError("Credenciales incorrectas. Verifica tu correo y contraseña."); }
      setLoading(false);
    }, 800);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (regRole === "teacher" && !regSubject) {
      setError("Por favor selecciona tu materia de especialidad.");
      return;
    }
    setLoading(true); setError("");
    setTimeout(() => {
      const initials = regName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
      DEMO_USERS.push({ id: Date.now(), name: regName, email: regEmail, password: regPassword, role: regRole, avatar: initials, subject: regSubject || null });
      setRegSuccess(true);
      setLoading(false);
      setTimeout(() => {
        setView("login"); setEmail(regEmail); setPassword(regPassword);
        setRegSuccess(false); setRegName(""); setRegEmail(""); setRegPassword(""); setRegSubject("");
      }, 1800);
    }, 800);
  };

  // ── REGISTER ──────────────────────────────────────────────
  if (view === "register") return (
    <div style={{ ...s.page, flexDirection: isMobile ? "column" : "row" }}>
      {/* Header móvil */}
      {isMobile && (
        <div style={s.mobileHeader}>
          <Logo />
          <p style={{ color:"rgba(255,255,255,0.7)", fontSize:"14px", margin:"8px 0 0" }}>Crea tu cuenta gratis</p>
        </div>
      )}
      {/* Panel izquierdo — solo desktop */}
      {!isMobile && (
        <div style={s.left}>
          <Logo />
          <div style={s.heroBlock}>
            <h1 style={s.heroTitle}>Únete a la<br/><span style={s.accent}>comunidad.</span></h1>
            <p style={s.heroSub}>Crea tu cuenta y empieza a aprender con los mejores tutores del país.</p>
          </div>
          <Ilustracion />
          <Stats />
        </div>
      )}
      {/* Formulario */}
      <div style={{ ...s.right, padding: isMobile ? "20px 16px 40px" : "40px 32px" }}>
        <div style={{ ...s.card, padding: isMobile ? "28px 20px" : "44px 40px" }}>
          {regSuccess ? (
            <div style={{ textAlign:"center", padding:"30px 0" }}>
              <div style={{ fontSize:"64px", marginBottom:"20px" }}>🎉</div>
              <h2 style={{ fontSize:"24px", fontWeight:"800", color:"#0a1628", margin:"0 0 12px" }}>¡Cuenta creada!</h2>
              <p style={{ color:"#64748b" }}>Iniciando sesión automáticamente...</p>
            </div>
          ) : (
            <>
              <div style={{ marginBottom:"24px" }}>
                <h2 style={{ ...s.cardTitle, fontSize: isMobile?"24px":"30px" }}>Crear Cuenta</h2>
                <p style={s.cardSub}>Completa los datos para registrarte</p>
              </div>
              {error && <div style={{ ...s.errorBox, marginBottom:"16px" }}>⚠️ {error}</div>}
              <form onSubmit={handleRegister} style={s.form}>
                <Field label="Nombre completo" icon="👤">
                  <input value={regName} onChange={e => setRegName(e.target.value)} placeholder="Ej: Juan Pérez" required style={s.input} />
                </Field>
                <Field label="Correo electrónico" icon="✉️">
                  <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="correo@ejemplo.com" required style={s.input} />
                </Field>
                <Field label="Contraseña" icon="🔒">
                  <input type="password" value={regPassword} onChange={e => setRegPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required minLength={6} style={s.input} />
                </Field>
                <div>
                  <label style={s.label}>Soy...</label>
                  <div style={{ display:"flex", gap:"10px", marginTop:"8px" }}>
                    {[["student","🎓 Estudiante"],["teacher","👨‍🏫 Docente"]].map(([v,l]) => (
                      <button key={v} type="button" onClick={() => { setRegRole(v); setRegSubject(""); }} style={{
                        flex:1, padding:"12px 8px", borderRadius:"12px", cursor:"pointer",
                        border:`2px solid ${regRole===v?"#4F8EF7":"#e2e8f0"}`,
                        background: regRole===v?"#eff6ff":"white",
                        color: regRole===v?"#1d4ed8":"#374151",
                        fontWeight: regRole===v?"700":"500", fontSize: isMobile?"13px":"14px",
                      }}>{l}</button>
                    ))}
                  </div>
                </div>
                {regRole === "teacher" && (
                  <div>
                    <label style={s.label}>Materia de especialidad *</label>
                    <div style={{ position:"relative", marginTop:"8px" }}>
                      <span style={{ position:"absolute", left:"13px", top:"50%", transform:"translateY(-50%)", fontSize:"16px", pointerEvents:"none" }}>📚</span>
                      <select value={regSubject} onChange={e => setRegSubject(e.target.value)} required
                        style={{ width:"100%", padding:"13px 13px 13px 42px", border:"2px solid #e2e8f0", borderRadius:"12px", background:"#fafbfc", fontSize:"15px", color:"#0f172a", outline:"none", appearance:"none", cursor:"pointer", boxSizing:"border-box" }}>
                        <option value="">-- Selecciona tu materia --</option>
                        {MATERIAS.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                      <span style={{ position:"absolute", right:"13px", top:"50%", transform:"translateY(-50%)", pointerEvents:"none", color:"#94a3b8" }}>▾</span>
                    </div>
                  </div>
                )}
                <button type="submit" disabled={loading} style={{ ...s.submitBtn, opacity:loading?0.8:1 }}>
                  {loading ? "Creando cuenta..." : "Crear Cuenta →"}
                </button>
              </form>
              <p style={{ textAlign:"center", marginTop:"20px", fontSize:"14px", color:"#64748b" }}>
                ¿Ya tienes cuenta?{" "}
                <span onClick={() => { setView("login"); setError(""); }} style={s.link}>Inicia sesión</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );

  // ── LOGIN ──────────────────────────────────────────────────
  return (
    <div style={{ ...s.page, flexDirection: isMobile ? "column" : "row" }}>
      {/* Header móvil */}
      {isMobile && (
        <div style={s.mobileHeader}>
          <Logo />
          <div style={{ display:"flex", gap:"24px", marginTop:"16px" }}>
            {[["1,200+","Estudiantes"],["85","Docentes"],["4,800+","Tutorías"]].map(([n,l]) => (
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontSize:"18px", fontWeight:"800", color:"#FFD166" }}>{n}</div>
                <div style={{ fontSize:"11px", color:"rgba(255,255,255,0.5)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Panel izquierdo — solo desktop */}
      {!isMobile && (
        <div style={s.left}>
          <Logo />
          <div style={s.heroBlock}>
            <h1 style={s.heroTitle}>Aprende sin<br/><span style={s.accent}>límites.</span></h1>
            <p style={s.heroSub}>Conectamos estudiantes con los mejores docentes para alcanzar tus metas académicas.</p>
          </div>
          <Ilustracion />
          <Stats />
        </div>
      )}

      {/* Formulario */}
      <div style={{ ...s.right, padding: isMobile ? "20px 16px 40px" : "40px 32px" }}>
        <div style={{ ...s.card, padding: isMobile ? "28px 20px" : "44px 40px" }}>
          <div style={{ marginBottom:"28px" }}>
            <h2 style={{ ...s.cardTitle, fontSize: isMobile?"24px":"30px" }}>Bienvenido</h2>
            <p style={s.cardSub}>Inicia sesión en tu cuenta</p>
          </div>
          <form onSubmit={handleLogin} style={s.form}>
            <Field label="Correo electrónico" icon="✉️">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="correo@ejemplo.com" required style={s.input} />
            </Field>
            <Field label="Contraseña" icon="🔒">
              <input type={showPass?"text":"password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={{ ...s.input, paddingRight:"44px" }} />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:"16px" }}>
                {showPass?"🙈":"👁️"}
              </button>
            </Field>
            {error && <div style={s.errorBox}>⚠️ {error}</div>}
            <button type="submit" disabled={loading} style={{ ...s.submitBtn, opacity:loading?0.8:1 }}>
              {loading ? "⟳ Verificando..." : "Iniciar Sesión →"}
            </button>
          </form>
          <div style={{ marginTop:"20px", textAlign:"center", display:"flex", flexDirection:"column", gap:"10px" }}>
            <p style={{ fontSize:"14px", color:"#64748b", margin:0 }}>
              ¿No tienes cuenta?{" "}
              <span onClick={() => { setView("register"); setError(""); }} style={s.link}>Regístrate aquí</span>
            </p>
            <p style={{ fontSize:"14px", color:"#64748b", margin:0 }}>
              <span style={s.link}>¿Olvidaste tu contraseña?</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
      <div style={{ width:"42px", height:"42px", borderRadius:"12px", background:"#4F8EF7", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <svg width="22" height="22" viewBox="0 0 36 36" fill="none">
          <path d="M10 14h16M10 18h10M10 22h13" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </div>
      <span style={{ fontSize:"22px", fontWeight:"800", color:"white", letterSpacing:"-0.5px" }}>EduTutor</span>
    </div>
  );
}

function Stats() {
  return (
    <div style={{ display:"flex", gap:"32px", padding:"20px 0", borderTop:"1px solid rgba(255,255,255,0.1)" }}>
      {[["1,200+","Estudiantes"],["85","Docentes"],["4,800+","Tutorías"]].map(([n,l]) => (
        <div key={l} style={{ display:"flex", flexDirection:"column", gap:"4px" }}>
          <span style={{ fontSize:"24px", fontWeight:"800", color:"#FFD166" }}>{n}</span>
          <span style={{ fontSize:"12px", color:"rgba(255,255,255,0.5)", letterSpacing:"0.5px" }}>{l}</span>
        </div>
      ))}
    </div>
  );
}

function Ilustracion() {
  return (
    <div style={{ display:"flex", justifyContent:"center", margin:"8px 0" }}>
      <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width:"100%", maxWidth:"380px" }}>
        <ellipse cx="210" cy="230" rx="180" ry="22" fill="rgba(79,142,247,0.08)"/>
        <rect x="60" y="185" width="300" height="12" rx="6" fill="#1e3a5f"/>
        <rect x="90" y="197" width="14" height="35" rx="4" fill="#1e3a5f"/>
        <rect x="316" y="197" width="14" height="35" rx="4" fill="#1e3a5f"/>
        <rect x="130" y="130" width="160" height="100" rx="8" fill="#0f2a52" stroke="#4F8EF7" strokeWidth="2"/>
        <rect x="138" y="138" width="144" height="84" rx="4" fill="#0a1628"/>
        <rect x="148" y="148" width="60" height="8" rx="3" fill="#4F8EF7" opacity="0.8"/>
        <rect x="148" y="162" width="100" height="5" rx="2" fill="rgba(255,255,255,0.2)"/>
        <rect x="148" y="172" width="80" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
        <rect x="148" y="182" width="90" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
        <rect x="220" y="158" width="8" height="30" rx="2" fill="#FFD166" opacity="0.7"/>
        <rect x="232" y="165" width="8" height="23" rx="2" fill="#4F8EF7" opacity="0.7"/>
        <rect x="244" y="152" width="8" height="36" rx="2" fill="#22c55e" opacity="0.7"/>
        <rect x="110" y="228" width="200" height="8" rx="4" fill="#1e3a5f"/>
        <circle cx="95" cy="128" r="22" fill="#1e3a5f" stroke="#4F8EF7" strokeWidth="2"/>
        <circle cx="95" cy="122" r="10" fill="#fbbf24"/>
        <path d="M73 155 Q95 142 117 155" stroke="#4F8EF7" strokeWidth="2" fill="none"/>
        <rect x="60" y="165" width="24" height="6" rx="2" fill="#4F8EF7" opacity="0.8"/>
        <rect x="62" y="159" width="20" height="6" rx="2" fill="#a855f7" opacity="0.8"/>
        <rect x="64" y="153" width="16" height="6" rx="2" fill="#22c55e" opacity="0.8"/>
        <circle cx="325" cy="128" r="22" fill="#1e3a5f" stroke="#22c55e" strokeWidth="2"/>
        <circle cx="325" cy="122" r="10" fill="#fbbf24"/>
        <path d="M303 155 Q325 142 347 155" stroke="#22c55e" strokeWidth="2" fill="none"/>
        <line x1="118" y1="128" x2="303" y2="128" stroke="rgba(79,142,247,0.3)" strokeWidth="1.5" strokeDasharray="6 4"/>
        <circle cx="165" cy="128" r="3" fill="#4F8EF7" opacity="0.6"/>
        <circle cx="210" cy="128" r="3" fill="#4F8EF7" opacity="0.6"/>
        <circle cx="255" cy="128" r="3" fill="#4F8EF7" opacity="0.6"/>
        <rect x="178" y="88" width="64" height="28" rx="14" fill="#FFD166" opacity="0.95"/>
        <text x="210" y="107" textAnchor="middle" fill="#0a1628" fontSize="12" fontWeight="bold">⭐ 4.9</text>
        <rect x="30" y="90" width="72" height="28" rx="10" fill="rgba(79,142,247,0.2)" stroke="#4F8EF7" strokeWidth="1"/>
        <text x="66" y="109" textAnchor="middle" fill="white" fontSize="10">¡Hola! 👋</text>
        <rect x="318" y="90" width="80" height="28" rx="10" fill="rgba(34,197,94,0.2)" stroke="#22c55e" strokeWidth="1"/>
        <text x="358" y="109" textAnchor="middle" fill="white" fontSize="10">¡Bienvenido!</text>
        <circle cx="40" cy="50" r="4" fill="#FFD166" opacity="0.5"/>
        <circle cx="380" cy="60" r="3" fill="#4F8EF7" opacity="0.5"/>
        <circle cx="200" cy="30" r="5" fill="#a855f7" opacity="0.4"/>
      </svg>
    </div>
  );
}

function Field({ label, icon, children }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
      <label style={s.label}>{label}</label>
      <div style={{ position:"relative", display:"flex", alignItems:"center", border:"2px solid #e2e8f0", borderRadius:"12px", background:"#fafbfc", transition:"border-color 0.2s" }}
        onFocusCapture={e => e.currentTarget.style.borderColor="#4F8EF7"}
        onBlurCapture={e  => e.currentTarget.style.borderColor="#e2e8f0"}>
        <span style={{ position:"absolute", left:"13px", fontSize:"16px", pointerEvents:"none" }}>{icon}</span>
        {children}
      </div>
    </div>
  );
}

const s = {
  page:{ display:"flex", width:"100vw", minHeight:"100vh", fontFamily:"'Segoe UI', system-ui, sans-serif", overflow:"hidden" },
  mobileHeader:{ background:"linear-gradient(135deg,#0a1628,#0f2a52)", padding:"24px 20px", display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center" },
  left:{ width:"48%", minWidth:"48%", background:"linear-gradient(145deg,#0a1628 0%,#0f2a52 55%,#1a1060 100%)", padding:"36px 44px", display:"flex", flexDirection:"column", justifyContent:"space-between" },
  right:{ flex:1, background:"#f1f5f9", display:"flex", alignItems:"center", justifyContent:"center" },
  card:{ width:"100%", maxWidth:"420px", background:"white", borderRadius:"24px", boxShadow:"0 20px 60px rgba(79,142,247,0.13)", border:"1px solid rgba(79,142,247,0.08)" },
  heroBlock:{ display:"flex", flexDirection:"column", justifyContent:"center" },
  heroTitle:{ fontSize:"46px", fontWeight:"800", color:"white", lineHeight:1.1, margin:"16px 0 12px", letterSpacing:"-2px" },
  accent:{ color:"#FFD166" },
  heroSub:{ fontSize:"15px", color:"rgba(255,255,255,0.6)", lineHeight:1.7, maxWidth:"380px", margin:0 },
  cardTitle:{ fontWeight:"800", color:"#0a1628", margin:"0 0 8px", letterSpacing:"-1px" },
  cardSub:{ fontSize:"15px", color:"#64748b", margin:0 },
  form:{ display:"flex", flexDirection:"column", gap:"18px" },
  label:{ fontSize:"14px", fontWeight:"600", color:"#374151" },
  input:{ flex:1, padding:"13px 13px 13px 42px", border:"none", background:"transparent", fontSize:"15px", color:"#0f172a", outline:"none", borderRadius:"10px" },
  submitBtn:{ background:"linear-gradient(135deg,#4F8EF7,#2563eb)", color:"white", border:"none", borderRadius:"12px", padding:"15px", fontSize:"16px", fontWeight:"700", cursor:"pointer" },
  errorBox:{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:"10px", padding:"12px 16px", fontSize:"14px", color:"#dc2626" },
  link:{ color:"#4F8EF7", fontWeight:"700", cursor:"pointer" },
};