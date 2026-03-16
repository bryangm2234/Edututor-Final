import { useState } from "react";

export function Layout({ user, onLogout, children, activeTab, setActiveTab, tabs }) {
  const [sideOpen, setSideOpen] = useState(true);

  const roleColors = {
    student: { bg: "#1a3a6b", accent: "#4F8EF7", badge: "#dbeafe", badgeText: "#1d4ed8" },
    teacher: { bg: "#1a3b1a", accent: "#22c55e", badge: "#dcfce7", badgeText: "#15803d" },
    admin: { bg: "#2d1a4b", accent: "#a855f7", badge: "#f3e8ff", badgeText: "#7e22ce" },
  };
  const colors = roleColors[user.role];
  const roleLabel = { student: "Estudiante", teacher: "Docente", admin: "Administrador" }[user.role];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f1f5f9" }}>
      {/* Sidebar */}
      <aside style={{
        width: sideOpen ? "260px" : "72px", transition: "width 0.3s cubic-bezier(.4,0,.2,1)",
        background: `linear-gradient(180deg, ${colors.bg} 0%, #0a1628 100%)`,
        display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, height: "100vh",
        zIndex: 100, boxShadow: "4px 0 24px rgba(0,0,0,0.2)",
      }}>
        <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: colors.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 36 36" fill="none">
              <path d="M10 14h16M10 18h10M10 22h13" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div>
          {sideOpen && <span style={{ color: "white", fontWeight: "800", fontSize: "18px", letterSpacing: "-0.5px", whiteSpace: "nowrap" }}>EduTutor</span>}
          <button onClick={() => setSideOpen(!sideOpen)} style={{
            marginLeft: "auto", background: "rgba(255,255,255,0.1)", border: "none", color: "white",
            borderRadius: "8px", width: "28px", height: "28px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            {sideOpen ? "◀" : "▶"}
          </button>
        </div>

        {/* User info */}
        <div style={{ padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: "50%", background: colors.accent,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "14px", fontWeight: "700", color: "white", flexShrink: 0,
          }}>
            {user.avatar}
          </div>
          {sideOpen && (
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "white", fontWeight: "600", fontSize: "14px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>{roleLabel}</div>
            </div>
          )}
        </div>

        {/* Nav tabs */}
        <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "11px 12px", borderRadius: "10px", border: "none", cursor: "pointer",
              background: activeTab === tab.id ? `${colors.accent}22` : "transparent",
              borderLeft: activeTab === tab.id ? `3px solid ${colors.accent}` : "3px solid transparent",
              transition: "all 0.2s", textAlign: "left",
            }}>
              <span style={{ fontSize: "18px", flexShrink: 0 }}>{tab.icon}</span>
              {sideOpen && (
                <span style={{
                  color: activeTab === tab.id ? "white" : "rgba(255,255,255,0.55)",
                  fontWeight: activeTab === tab.id ? "600" : "400",
                  fontSize: "14px", whiteSpace: "nowrap",
                }}>{tab.label}</span>
              )}
            </button>
          ))}
        </nav>

        <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button onClick={onLogout} style={{
            display: "flex", alignItems: "center", gap: "12px", padding: "11px 12px",
            borderRadius: "10px", border: "none", cursor: "pointer", background: "transparent",
            width: "100%", transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background="rgba(239,68,68,0.15)"}
          onMouseLeave={e => e.currentTarget.style.background="transparent"}>
            <span style={{ fontSize: "18px" }}>🚪</span>
            {sideOpen && <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px" }}>Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: sideOpen ? "260px" : "72px", transition: "margin-left 0.3s cubic-bezier(.4,0,.2,1)", minHeight: "100vh" }}>
        <div style={{ padding: "32px", maxWidth: "1200px" }}>
          {children}
        </div>
      </main>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
      <div>
        <h1 style={{ fontSize: "28px", fontWeight: "800", color: "#0a1628", margin: "0 0 6px", letterSpacing: "-0.8px" }}>{title}</h1>
        {subtitle && <p style={{ color: "#64748b", margin: 0, fontSize: "15px" }}>{subtitle}</p>}
      </div>
      {action && action}
    </div>
  );
}

export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "white", borderRadius: "16px", padding: "24px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9",
      ...style,
    }}>
      {children}
    </div>
  );
}

export function Badge({ label, color = "blue" }) {
  const colors = {
    blue: { bg: "#dbeafe", text: "#1d4ed8" },
    green: { bg: "#dcfce7", text: "#15803d" },
    yellow: { bg: "#fef9c3", text: "#a16207" },
    red: { bg: "#fee2e2", text: "#dc2626" },
    purple: { bg: "#f3e8ff", text: "#7e22ce" },
    gray: { bg: "#f1f5f9", text: "#475569" },
  };
  const c = colors[color] || colors.blue;
  return (
    <span style={{
      background: c.bg, color: c.text, borderRadius: "6px", padding: "3px 10px",
      fontSize: "12px", fontWeight: "600", letterSpacing: "0.2px",
    }}>{label}</span>
  );
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(10,22,40,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "white", borderRadius: "20px", padding: "32px", width: "100%", maxWidth: "520px", boxShadow: "0 24px 64px rgba(0,0,0,0.2)", margin: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "800", color: "#0a1628" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "#f1f5f9", border: "none", borderRadius: "8px", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function StatCard({ icon, value, label, color = "#4F8EF7", trend }) {
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: "13px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</p>
          <p style={{ margin: 0, fontSize: "32px", fontWeight: "800", color: "#0a1628", letterSpacing: "-1px" }}>{value}</p>
          {trend && <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#22c55e" }}>↑ {trend}</p>}
        </div>
        <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
