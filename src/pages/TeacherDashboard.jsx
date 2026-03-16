import { useState } from "react";
import { Layout, PageHeader, Card, Badge, Modal, StatCard } from "../components/Layout";

const INITIAL_SESSIONS = [
  { id: 1, student: "Ana García", subject: "Matemáticas", date: "2024-12-18", time: "10:00", status: "confirmed", notes: "Repaso de integrales" },
  { id: 2, student: "Carlos López", subject: "Matemáticas", date: "2024-12-19", time: "14:00", status: "pending", notes: "Derivadas parciales" },
  { id: 3, student: "Lucía Martínez", subject: "Matemáticas", date: "2024-12-15", time: "16:00", status: "completed", notes: "Álgebra lineal" },
  { id: 4, student: "Roberto Díaz", subject: "Matemáticas", date: "2024-12-21", time: "09:00", status: "pending", notes: "Probabilidades" },
  { id: 5, student: "Valentina Cruz", subject: "Matemáticas", date: "2024-12-14", time: "11:00", status: "completed", notes: "Estadística básica" },
];

const AVAILABILITY = [
  { day: "Lunes", slots: ["10:00", "14:00"] },
  { day: "Martes", slots: ["09:00", "16:00"] },
  { day: "Miércoles", slots: ["11:00"] },
  { day: "Jueves", slots: ["10:00"] },
  { day: "Viernes", slots: ["15:00"] },
];

const tabs = [
  { id: "dashboard", icon: "🏠", label: "Inicio" },
  { id: "sessions", icon: "📅", label: "Mis Sesiones" },
  { id: "availability", icon: "🕐", label: "Disponibilidad" },
  { id: "students", icon: "👥", label: "Estudiantes" },
  { id: "profile", icon: "👤", label: "Mi Perfil" },
];

export default function TeacherDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [availability, setAvailability] = useState(AVAILABILITY);
  const [newSlotModal, setNewSlotModal] = useState(false);
  const [newSlot, setNewSlot] = useState({ day: "", time: "" });
  const [sessionDetailModal, setSessionDetailModal] = useState(null);

  const pending = sessions.filter(s => s.status === "pending");
  const confirmed = sessions.filter(s => s.status === "confirmed");
  const completed = sessions.filter(s => s.status === "completed");

  const confirmSession = (id) => setSessions(p => p.map(s => s.id === id ? { ...s, status: "confirmed" } : s));
  const rejectSession = (id) => setSessions(p => p.map(s => s.id === id ? { ...s, status: "cancelled" } : s));
  const completeSession = (id) => setSessions(p => p.map(s => s.id === id ? { ...s, status: "completed" } : s));

  const addSlot = () => {
    if (!newSlot.day || !newSlot.time) return;
    setAvailability(prev => {
      const exists = prev.find(a => a.day === newSlot.day);
      if (exists) return prev.map(a => a.day === newSlot.day ? { ...a, slots: [...a.slots, newSlot.time].sort() } : a);
      return [...prev, { day: newSlot.day, slots: [newSlot.time] }];
    });
    setNewSlot({ day: "", time: "" });
    setNewSlotModal(false);
  };

  const removeSlot = (day, time) => {
    setAvailability(prev => prev.map(a => a.day === day ? { ...a, slots: a.slots.filter(s => s !== time) } : a).filter(a => a.slots.length > 0));
  };

  const renderDashboard = () => (
    <div>
      <PageHeader title={`Hola, ${user.name.split(" ")[0]} 👋`} subtitle="Panel de control de tus tutorías." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
        <StatCard icon="⏳" value={pending.length} label="Pendientes" color="#f59e0b" />
        <StatCard icon="✅" value={confirmed.length} label="Confirmadas" color="#4F8EF7" />
        <StatCard icon="🎓" value={completed.length} label="Completadas" color="#22c55e" />
        <StatCard icon="👥" value={[...new Set(sessions.map(s=>s.student))].length} label="Estudiantes" color="#a855f7" />
      </div>

      {pending.length > 0 && (
        <Card style={{ marginBottom: "20px" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628", display: "flex", alignItems: "center", gap: "8px" }}>
            ⏳ Solicitudes Pendientes
            <span style={{ background: "#fee2e2", color: "#dc2626", borderRadius: "50%", width: "22px", height: "22px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "800" }}>{pending.length}</span>
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {pending.map(s => (
              <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fffbeb", borderRadius: "12px", padding: "14px 16px", border: "1px solid #fef08a" }}>
                <div>
                  <p style={{ margin: "0 0 3px", fontWeight: "700", fontSize: "14px", color: "#0a1628" }}>{s.student}</p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{s.date} a las {s.time} · {s.notes}</p>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => confirmSession(s.id)} style={{ background: "#22c55e", color: "white", border: "none", borderRadius: "8px", padding: "7px 14px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>✓ Aceptar</button>
                  <button onClick={() => rejectSession(s.id)} style={{ background: "#ef4444", color: "white", border: "none", borderRadius: "8px", padding: "7px 14px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>✗ Rechazar</button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>📅 Sesiones Confirmadas</h3>
          {confirmed.length === 0 ? <p style={{ color: "#94a3b8", fontSize: "14px" }}>Sin sesiones confirmadas.</p> :
            confirmed.map(s => (
              <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div>
                  <p style={{ margin: "0 0 2px", fontWeight: "600", fontSize: "13px", color: "#0a1628" }}>{s.student}</p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{s.date} · {s.time}</p>
                </div>
                <button onClick={() => completeSession(s.id)} style={{ background: "#4F8EF718", color: "#4F8EF7", border: "none", borderRadius: "8px", padding: "5px 10px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>
                  Completar
                </button>
              </div>
            ))}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>🕐 Horarios Activos</h3>
          {availability.slice(0, 4).map(a => (
            <div key={a.day} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>{a.day}</span>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {a.slots.map(s => (
                  <span key={s} style={{ background: "#dbeafe", color: "#1d4ed8", borderRadius: "6px", padding: "3px 8px", fontSize: "12px", fontWeight: "600" }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );

  const renderSessions = () => (
    <div>
      <PageHeader title="Mis Sesiones" subtitle="Gestiona todas tus tutorías." />
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {[["Todas", sessions.length, "gray"], ["Pendientes", pending.length, "yellow"], ["Confirmadas", confirmed.length, "blue"], ["Completadas", completed.length, "green"]].map(([l, n, c]) => (
          <span key={l} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 14px", background: "white", borderRadius: "8px", fontSize: "13px", fontWeight: "600", color: "#374151", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", cursor: "pointer" }}>
            <Badge label={String(n)} color={c} /> {l}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {sessions.filter(s => s.status !== "cancelled").map(s => (
          <Card key={s.id} style={{ cursor: "pointer" }} onClick={() => setSessionDetailModal(s)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: s.status==="completed"?"#dcfce7":s.status==="confirmed"?"#dbeafe":"#fef9c3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                  {s.status==="completed"?"✅":s.status==="confirmed"?"📅":"⏳"}
                </div>
                <div>
                  <p style={{ margin: "0 0 3px", fontWeight: "700", fontSize: "14px", color: "#0a1628" }}>{s.student}</p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{s.subject} · {s.date} a las {s.time}</p>
                  {s.notes && <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#94a3b8", fontStyle: "italic" }}>"{s.notes}"</p>}
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Badge label={s.status==="confirmed"?"Confirmada":s.status==="pending"?"Pendiente":"Completada"} color={s.status==="confirmed"?"blue":s.status==="pending"?"yellow":"green"} />
                {s.status === "pending" && (
                  <>
                    <button onClick={e => { e.stopPropagation(); confirmSession(s.id); }} style={{ background: "#22c55e", color: "white", border: "none", borderRadius: "6px", padding: "5px 10px", fontSize: "12px", cursor: "pointer", fontWeight: "600" }}>✓</button>
                    <button onClick={e => { e.stopPropagation(); rejectSession(s.id); }} style={{ background: "#ef4444", color: "white", border: "none", borderRadius: "6px", padding: "5px 10px", fontSize: "12px", cursor: "pointer", fontWeight: "600" }}>✗</button>
                  </>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAvailability = () => (
    <div>
      <PageHeader
        title="Mi Disponibilidad"
        subtitle="Configura tus horarios disponibles para tutorías."
        action={
          <button onClick={() => setNewSlotModal(true)} style={{ background: "#22c55e", color: "white", border: "none", borderRadius: "10px", padding: "10px 20px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>
            + Agregar Horario
          </button>
        }
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
        {availability.map(a => (
          <Card key={a.day}>
            <h4 style={{ margin: "0 0 14px", fontSize: "15px", fontWeight: "700", color: "#0a1628" }}>📅 {a.day}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {a.slots.map(slot => (
                <div key={slot} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8faff", borderRadius: "8px", padding: "8px 12px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "600", color: "#1d4ed8" }}>🕐 {slot}</span>
                  <button onClick={() => removeSlot(a.day, slot)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "16px", lineHeight: 1 }}>×</button>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Modal open={newSlotModal} onClose={() => setNewSlotModal(false)} title="Agregar Horario Disponible">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "14px" }}>Día de la semana</label>
            <select value={newSlot.day} onChange={e => setNewSlot(p => ({ ...p, day: e.target.value }))}
              style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none" }}>
              <option value="">-- Seleccionar día --</option>
              {["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "14px" }}>Hora</label>
            <select value={newSlot.time} onChange={e => setNewSlot(p => ({ ...p, time: e.target.value }))}
              style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none" }}>
              <option value="">-- Seleccionar hora --</option>
              {["08:00","09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00"].map(h => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => setNewSlotModal(false)} style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", background: "white", cursor: "pointer", fontWeight: "600" }}>Cancelar</button>
            <button onClick={addSlot} style={{ flex: 2, padding: "12px", borderRadius: "10px", border: "none", background: "#22c55e", color: "white", fontWeight: "700", cursor: "pointer" }}>Agregar</button>
          </div>
        </div>
      </Modal>
    </div>
  );

  const renderStudents = () => {
    const uniqueStudents = [...new Set(sessions.map(s => s.student))].map(name => ({
      name, sessions: sessions.filter(s => s.student === name),
      completed: sessions.filter(s => s.student === name && s.status === "completed").length,
    }));
    return (
      <div>
        <PageHeader title="Mis Estudiantes" subtitle={`${uniqueStudents.length} estudiantes activos`} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {uniqueStudents.map(s => (
            <Card key={s.name}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "14px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#4F8EF718", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", color: "#4F8EF7", fontSize: "15px" }}>
                  {s.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p style={{ margin: "0 0 3px", fontWeight: "700", fontSize: "14px", color: "#0a1628" }}>{s.name}</p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{s.sessions.length} sesiones · {s.completed} completadas</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <Badge label={`${s.sessions.length} sesiones`} color="blue" />
                {s.sessions.some(x => x.status === "pending") && <Badge label="Pendiente" color="yellow" />}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const renderProfile = () => (
    <div>
      <PageHeader title="Mi Perfil Docente" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "20px" }}>
        <Card style={{ textAlign: "center" }}>
          <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: "700", color: "white", margin: "0 auto 16px" }}>
            {user.avatar}
          </div>
          <h3 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: "700" }}>{user.name}</h3>
          <Badge label="Docente" color="green" />
          <p style={{ margin: "12px 0 0", fontSize: "13px", color: "#64748b" }}>{user.email}</p>
          <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#64748b" }}>Materia: {user.subject}</p>
        </Card>
        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: "17px", fontWeight: "700" }}>Estadísticas</h3>
          {[["Total sesiones", sessions.length], ["Sesiones completadas", completed.length], ["Estudiantes únicos", [...new Set(sessions.map(s=>s.student))].length], ["Calificación promedio", "4.9 ⭐"]].map(([l,v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: "14px", color: "#64748b" }}>{l}</span>
              <span style={{ fontSize: "14px", fontWeight: "700", color: "#0a1628" }}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );

  const content = { dashboard: renderDashboard, sessions: renderSessions, availability: renderAvailability, students: renderStudents, profile: renderProfile };

  return (
    <Layout user={user} onLogout={onLogout} activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs}>
      {(content[activeTab] || renderDashboard)()}
      <Modal open={!!sessionDetailModal} onClose={() => setSessionDetailModal(null)} title="Detalle de Sesión">
        {sessionDetailModal && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[["Estudiante", sessionDetailModal.student], ["Materia", sessionDetailModal.subject], ["Fecha", sessionDetailModal.date], ["Hora", sessionDetailModal.time], ["Estado", sessionDetailModal.status], ["Notas", sessionDetailModal.notes || "—"]].map(([l,v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>{l}</span>
                <span style={{ fontSize: "14px", fontWeight: "600", color: "#0a1628" }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </Layout>
  );
}
