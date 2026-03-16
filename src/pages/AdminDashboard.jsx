import { useState } from "react";
import { Layout, PageHeader, Card, Badge, Modal, StatCard } from "../components/Layout";

const ALL_USERS = [
  { id: 1, name: "Ana García", email: "ana@student.com", role: "student", status: "active", joined: "2024-09-01", sessions: 8 },
  { id: 2, name: "Carlos López", email: "carlos@student.com", role: "student", status: "active", joined: "2024-09-15", sessions: 5 },
  { id: 3, name: "Lucía Martínez", email: "lucia@student.com", role: "student", status: "active", joined: "2024-10-01", sessions: 12 },
  { id: 4, name: "Roberto Díaz", email: "roberto@student.com", role: "student", status: "inactive", joined: "2024-08-20", sessions: 2 },
  { id: 5, name: "Dra. María Torres", email: "maria@teacher.com", role: "teacher", status: "active", joined: "2024-01-10", sessions: 320 },
  { id: 6, name: "Prof. Juan Ruiz", email: "juan@teacher.com", role: "teacher", status: "active", joined: "2024-02-01", sessions: 215 },
  { id: 7, name: "Lic. Sofía Medina", email: "sofia@teacher.com", role: "teacher", status: "active", joined: "2024-03-15", sessions: 178 },
  { id: 8, name: "Dr. Pedro Castro", email: "pedro@teacher.com", role: "teacher", status: "active", joined: "2024-01-20", sessions: 410 },
];

const ALL_SESSIONS = [
  { id: 1, student: "Ana García", teacher: "Dra. María Torres", subject: "Matemáticas", date: "2024-12-18", time: "10:00", status: "confirmed" },
  { id: 2, student: "Carlos López", teacher: "Dra. María Torres", subject: "Matemáticas", date: "2024-12-19", time: "14:00", status: "pending" },
  { id: 3, student: "Lucía Martínez", teacher: "Prof. Juan Ruiz", subject: "Física", date: "2024-12-15", time: "16:00", status: "completed" },
  { id: 4, student: "Roberto Díaz", teacher: "Dr. Pedro Castro", subject: "Programación", date: "2024-12-21", time: "09:00", status: "pending" },
  { id: 5, student: "Ana García", teacher: "Lic. Sofía Medina", subject: "Química", date: "2024-12-20", time: "11:00", status: "confirmed" },
  { id: 6, student: "Carlos López", teacher: "Dr. Pedro Castro", subject: "Programación", date: "2024-12-14", time: "15:00", status: "completed" },
];

const tabs = [
  { id: "dashboard", icon: "🏠", label: "Panel General" },
  { id: "users", icon: "👥", label: "Usuarios" },
  { id: "sessions", icon: "📅", label: "Todas las Sesiones" },
  { id: "reports", icon: "📊", label: "Reportes" },
  { id: "settings", icon: "⚙️", label: "Configuración" },
];

export default function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [users, setUsers] = useState(ALL_USERS);
  const [sessions, setSessions] = useState(ALL_SESSIONS);
  const [addUserModal, setAddUserModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "student" });
  const [filterRole, setFilterRole] = useState("all");
  const [searchUser, setSearchUser] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const students = users.filter(u => u.role === "student");
  const teachers = users.filter(u => u.role === "teacher");
  const activeUsers = users.filter(u => u.status === "active");

  const toggleUserStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u));
  };

  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    setUsers(prev => [...prev, { ...newUser, id: Date.now(), status: "active", joined: new Date().toISOString().split("T")[0], sessions: 0 }]);
    setNewUser({ name: "", email: "", role: "student" });
    setAddUserModal(false);
    setSuccessMsg(`✅ Usuario "${newUser.name}" agregado exitosamente.`);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const filteredUsers = users.filter(u => {
    const matchRole = filterRole === "all" || u.role === filterRole;
    const matchSearch = u.name.toLowerCase().includes(searchUser.toLowerCase()) || u.email.toLowerCase().includes(searchUser.toLowerCase());
    return matchRole && matchSearch;
  });

  const renderDashboard = () => (
    <div>
      <PageHeader title="Panel Administrativo" subtitle="Vista general del sistema de tutorías." />
      {successMsg && (
        <div style={{ background: "#dcfce7", border: "1px solid #86efac", borderRadius: "12px", padding: "14px 18px", marginBottom: "24px", color: "#15803d", fontWeight: "600" }}>{successMsg}</div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
        <StatCard icon="👥" value={users.length} label="Total Usuarios" color="#4F8EF7" trend="+12% este mes" />
        <StatCard icon="🎓" value={students.length} label="Estudiantes" color="#22c55e" />
        <StatCard icon="👨‍🏫" value={teachers.length} label="Docentes" color="#a855f7" />
        <StatCard icon="📅" value={sessions.length} label="Total Sesiones" color="#f59e0b" trend="+8% este mes" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>📊 Estado de Sesiones</h3>
          {[
            ["Completadas", sessions.filter(s=>s.status==="completed").length, "#22c55e"],
            ["Confirmadas", sessions.filter(s=>s.status==="confirmed").length, "#4F8EF7"],
            ["Pendientes", sessions.filter(s=>s.status==="pending").length, "#f59e0b"],
          ].map(([l, n, c]) => (
            <div key={l} style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>{l}</span>
                <span style={{ fontSize: "13px", fontWeight: "700", color: "#0a1628" }}>{n}</span>
              </div>
              <div style={{ height: "8px", background: "#f1f5f9", borderRadius: "4px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(n/sessions.length)*100}%`, background: c, borderRadius: "4px", transition: "width 0.5s" }}></div>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>🏆 Docentes más Activos</h3>
          {teachers.sort((a,b) => b.sessions - a.sessions).slice(0, 4).map((t, i) => (
            <div key={t.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: i===0?"#FFD166":i===1?"#C0C0C0":i===2?"#CD7F32":"#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800", color: i<3?"white":"#374151", flexShrink: 0 }}>
                {i+1}
              </span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: "0 0 2px", fontWeight: "600", fontSize: "13px", color: "#0a1628" }}>{t.name}</p>
                <p style={{ margin: 0, fontSize: "11px", color: "#64748b" }}>{t.sessions} sesiones</p>
              </div>
              <Badge label="Activo" color="green" />
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>🕐 Actividad Reciente</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {sessions.slice(0, 5).map((s, i) => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", borderBottom: i<4?"1px solid #f1f5f9":"none" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: s.status==="completed"?"#dcfce7":s.status==="confirmed"?"#dbeafe":"#fef9c3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>
                {s.status==="completed"?"✅":s.status==="confirmed"?"📅":"⏳"}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: "0 0 2px", fontSize: "13px", fontWeight: "600", color: "#0a1628" }}>
                  <strong>{s.student}</strong> reservó con <strong>{s.teacher}</strong>
                </p>
                <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{s.subject} · {s.date} {s.time}</p>
              </div>
              <Badge label={s.status==="completed"?"Completada":s.status==="confirmed"?"Confirmada":"Pendiente"} color={s.status==="completed"?"green":s.status==="confirmed"?"blue":"yellow"} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderUsers = () => (
    <div>
      <PageHeader
        title="Gestión de Usuarios"
        subtitle={`${filteredUsers.length} usuarios encontrados`}
        action={
          <button onClick={() => setAddUserModal(true)} style={{ background: "#a855f7", color: "white", border: "none", borderRadius: "10px", padding: "10px 20px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>
            + Agregar Usuario
          </button>
        }
      />
      <Card style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <input value={searchUser} onChange={e => setSearchUser(e.target.value)} placeholder="🔍 Buscar usuario..."
            style={{ flex: 1, minWidth: "200px", padding: "10px 14px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none" }} />
          <div style={{ display: "flex", gap: "6px" }}>
            {[["all","Todos"],["student","Estudiantes"],["teacher","Docentes"]].map(([v,l]) => (
              <button key={v} onClick={() => setFilterRole(v)} style={{
                padding: "10px 16px", borderRadius: "10px", border: "2px solid", fontSize: "13px", fontWeight: "600", cursor: "pointer",
                background: filterRole===v?"#0a1628":"white", color: filterRole===v?"white":"#374151",
                borderColor: filterRole===v?"#0a1628":"#e2e8f0",
              }}>{l}</button>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8faff" }}>
              {["Usuario","Correo","Rol","Sesiones","Estado","Acciones"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "12px", fontWeight: "700", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u, i) => (
              <tr key={u.id} style={{ borderTop: "1px solid #f1f5f9", background: i%2===0?"white":"#fafbff" }}>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: u.role==="teacher"?"#22c55e18":"#4F8EF718", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", color: u.role==="teacher"?"#15803d":"#1d4ed8" }}>
                      {u.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                    </div>
                    <span style={{ fontSize: "14px", fontWeight: "600", color: "#0a1628" }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 16px", fontSize: "13px", color: "#64748b" }}>{u.email}</td>
                <td style={{ padding: "14px 16px" }}><Badge label={u.role==="student"?"Estudiante":"Docente"} color={u.role==="student"?"blue":"green"} /></td>
                <td style={{ padding: "14px 16px", fontSize: "14px", fontWeight: "700", color: "#0a1628" }}>{u.sessions}</td>
                <td style={{ padding: "14px 16px" }}><Badge label={u.status==="active"?"Activo":"Inactivo"} color={u.status==="active"?"green":"gray"} /></td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button onClick={() => toggleUserStatus(u.id)} style={{ background: u.status==="active"?"#fef9c3":"#dcfce7", color: u.status==="active"?"#a16207":"#15803d", border: "none", borderRadius: "6px", padding: "5px 10px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>
                      {u.status==="active"?"Desactivar":"Activar"}
                    </button>
                    <button onClick={() => deleteUser(u.id)} style={{ background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "6px", padding: "5px 10px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal open={addUserModal} onClose={() => setAddUserModal(false)} title="Agregar Nuevo Usuario">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[["Nombre completo","text","name","Ej: Juan Pérez"],["Correo electrónico","email","email","correo@ejemplo.com"]].map(([l,t,k,p]) => (
            <div key={k}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "14px" }}>{l}</label>
              <input type={t} value={newUser[k]} onChange={e => setNewUser(prev => ({ ...prev, [k]: e.target.value }))}
                placeholder={p} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
            </div>
          ))}
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "14px" }}>Rol</label>
            <select value={newUser.role} onChange={e => setNewUser(p => ({ ...p, role: e.target.value }))}
              style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none" }}>
              <option value="student">Estudiante</option>
              <option value="teacher">Docente</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => setAddUserModal(false)} style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", background: "white", cursor: "pointer", fontWeight: "600" }}>Cancelar</button>
            <button onClick={handleAddUser} style={{ flex: 2, padding: "12px", borderRadius: "10px", border: "none", background: "#a855f7", color: "white", fontWeight: "700", cursor: "pointer" }}>Crear Usuario</button>
          </div>
        </div>
      </Modal>
    </div>
  );

  const renderSessions = () => (
    <div>
      <PageHeader title="Todas las Sesiones" subtitle={`${sessions.length} sesiones registradas en el sistema.`} />
      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8faff" }}>
              {["Estudiante","Docente","Materia","Fecha","Hora","Estado"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "12px", fontWeight: "700", color: "#64748b", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.map((s, i) => (
              <tr key={s.id} style={{ borderTop: "1px solid #f1f5f9", background: i%2===0?"white":"#fafbff" }}>
                <td style={{ padding: "13px 16px", fontSize: "13px", fontWeight: "600", color: "#0a1628" }}>{s.student}</td>
                <td style={{ padding: "13px 16px", fontSize: "13px", color: "#374151" }}>{s.teacher}</td>
                <td style={{ padding: "13px 16px" }}><Badge label={s.subject} color="purple" /></td>
                <td style={{ padding: "13px 16px", fontSize: "13px", color: "#64748b" }}>{s.date}</td>
                <td style={{ padding: "13px 16px", fontSize: "13px", color: "#64748b" }}>{s.time}</td>
                <td style={{ padding: "13px 16px" }}>
                  <Badge label={s.status==="completed"?"Completada":s.status==="confirmed"?"Confirmada":"Pendiente"} color={s.status==="completed"?"green":s.status==="confirmed"?"blue":"yellow"} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div>
      <PageHeader title="Reportes y Estadísticas" subtitle="Análisis del rendimiento del sistema." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
        <StatCard icon="📈" value="94%" label="Tasa de Asistencia" color="#22c55e" trend="+2% vs mes anterior" />
        <StatCard icon="⭐" value="4.8" label="Satisfacción Promedio" color="#f59e0b" />
        <StatCard icon="🔄" value="87%" label="Tasa de Retención" color="#4F8EF7" trend="+5% este trimestre" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>📚 Materias más Solicitadas</h3>
          {[["Programación", 28, "#4F8EF7"], ["Matemáticas", 24, "#a855f7"], ["Física", 18, "#22c55e"], ["Química", 15, "#f59e0b"], ["Inglés", 15, "#ef4444"]].map(([m, p, c]) => (
            <div key={m} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>{m}</span>
                <span style={{ fontSize: "13px", fontWeight: "700", color: "#0a1628" }}>{p}%</span>
              </div>
              <div style={{ height: "8px", background: "#f1f5f9", borderRadius: "4px" }}>
                <div style={{ height: "100%", width: `${p}%`, background: c, borderRadius: "4px" }}></div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>🕐 Horarios Pico</h3>
          {[["08:00 - 10:00", "12%"], ["10:00 - 12:00", "28%"], ["14:00 - 16:00", "35%"], ["16:00 - 18:00", "25%"]].map(([h, p]) => (
            <div key={h} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>🕐 {h}</span>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#0a1628" }}>{p} de reservas</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div>
      <PageHeader title="Configuración del Sistema" />
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {[
          { title: "Notificaciones por correo", desc: "Enviar confirmaciones y recordatorios automáticos", enabled: true },
          { title: "Registro de nuevos usuarios", desc: "Permitir que nuevos usuarios se registren", enabled: true },
          { title: "Modo mantenimiento", desc: "Deshabilitar temporalmente el acceso al sistema", enabled: false },
          { title: "Confirmación automática", desc: "Confirmar reservas automáticamente sin aprobación del docente", enabled: false },
        ].map(item => (
          <Card key={item.title}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h4 style={{ margin: "0 0 4px", fontSize: "15px", fontWeight: "700", color: "#0a1628" }}>{item.title}</h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>{item.desc}</p>
              </div>
              <div style={{ width: "52px", height: "28px", borderRadius: "14px", background: item.enabled ? "#22c55e" : "#e2e8f0", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "white", position: "absolute", top: "3px", left: item.enabled ? "27px" : "3px", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }}></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const content = { dashboard: renderDashboard, users: renderUsers, sessions: renderSessions, reports: renderReports, settings: renderSettings };

  return (
    <Layout user={user} onLogout={onLogout} activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs}>
      {(content[activeTab] || renderDashboard)()}
    </Layout>
  );
}
