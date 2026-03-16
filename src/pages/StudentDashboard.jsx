import { useState } from "react";
import { Layout, PageHeader, Card, Badge, Modal, StatCard } from "../components/Layout";

const TEACHERS = [
  { id: 1, name: "Dra. María Torres", subject: "Matemáticas", rating: 4.9, sessions: 320, avatar: "MT", bio: "Doctora en Matemáticas con 10 años de experiencia en cálculo y álgebra lineal.", available: ["Lun 10:00","Lun 14:00","Mar 09:00","Mar 16:00","Mié 11:00","Jue 10:00","Vie 15:00"] },
  { id: 2, name: "Prof. Juan Ruiz", subject: "Física", rating: 4.7, sessions: 215, avatar: "JR", bio: "Especialista en mecánica clásica y electromagnetismo. Egresado del MIT.", available: ["Lun 08:00","Lun 16:00","Mar 10:00","Mié 09:00","Jue 14:00","Vie 10:00","Vie 16:00"] },
  { id: 3, name: "Lic. Sofía Medina", subject: "Química", rating: 4.8, sessions: 178, avatar: "SM", bio: "Licenciada en Química Industrial, especialista en química orgánica.", available: ["Mar 11:00","Mar 15:00","Mié 14:00","Jue 09:00","Jue 16:00","Vie 11:00"] },
  { id: 4, name: "Dr. Pedro Castro", subject: "Programación", rating: 4.9, sessions: 410, avatar: "PC", bio: "Doctor en Ciencias Computacionales. Experto en Python, Java y algoritmos.", available: ["Lun 09:00","Lun 15:00","Mar 14:00","Mié 10:00","Mié 16:00","Jue 11:00","Vie 09:00"] },
  { id: 5, name: "Mg. Laura Vega", subject: "Inglés", rating: 4.6, sessions: 290, avatar: "LV", bio: "Magíster en Lingüística Aplicada. Certificada CELTA y DELTA.", available: ["Lun 11:00","Mar 08:00","Mar 16:00","Mié 15:00","Jue 10:00","Jue 15:00","Vie 14:00"] },
];

const INITIAL_BOOKINGS = [
  { id: 1, teacher: "Dra. María Torres", subject: "Matemáticas", date: "2024-12-18", time: "10:00", status: "confirmed", notes: "Repaso de integrales" },
  { id: 2, teacher: "Dr. Pedro Castro", subject: "Programación", date: "2024-12-20", time: "15:00", status: "pending", notes: "Algoritmos de ordenamiento" },
  { id: 3, teacher: "Prof. Juan Ruiz", subject: "Física", date: "2024-12-15", time: "09:00", status: "completed", notes: "Movimiento armónico" },
];

const tabs = [
  { id: "dashboard", icon: "🏠", label: "Inicio" },
  { id: "search", icon: "🔍", label: "Buscar Tutores" },
  { id: "bookings", icon: "📅", label: "Mis Reservas" },
  { id: "history", icon: "📚", label: "Historial" },
  { id: "profile", icon: "👤", label: "Mi Perfil" },
];

export default function StudentDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [bookingModal, setBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({ slot: "", notes: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const upcomingBookings = bookings.filter(b => b.status !== "completed");
  const completedBookings = bookings.filter(b => b.status === "completed");

  const filteredTeachers = TEACHERS.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBook = () => {
    if (!bookingForm.slot) return;
    const [day, time] = bookingForm.slot.split(" ");
    const newBooking = {
      id: Date.now(), teacher: selectedTeacher.name, subject: selectedTeacher.subject,
      date: `2024-12-${Math.floor(Math.random()*10)+18}`, time,
      status: "pending", notes: bookingForm.notes,
    };
    setBookings(prev => [...prev, newBooking]);
    setBookingModal(false);
    setBookingForm({ slot: "", notes: "" });
    setSuccessMsg(`✅ Tutoría con ${selectedTeacher.name} reservada exitosamente!`);
    setTimeout(() => setSuccessMsg(""), 4000);
    setActiveTab("bookings");
  };

  const cancelBooking = (id) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: "cancelled" } : b));
  };

  const renderDashboard = () => (
    <div>
      <PageHeader title={`¡Hola, ${user.name.split(" ")[0]}! 👋`} subtitle="Aquí está un resumen de tu actividad académica." />
      {successMsg && (
        <div style={{ background: "#dcfce7", border: "1px solid #86efac", borderRadius: "12px", padding: "14px 18px", marginBottom: "24px", color: "#15803d", fontWeight: "600" }}>
          {successMsg}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        <StatCard icon="📅" value={upcomingBookings.length} label="Reservas Activas" color="#4F8EF7" />
        <StatCard icon="✅" value={completedBookings.length} label="Tutorías Completadas" color="#22c55e" />
        <StatCard icon="⭐" value="4.8" label="Valoración Promedio" color="#f59e0b" />
        <StatCard icon="🎯" value={TEACHERS.length} label="Tutores Disponibles" color="#a855f7" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>📅 Próximas Tutorías</h3>
          {upcomingBookings.length === 0 ? (
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>No tienes tutorías próximas.</p>
          ) : (
            upcomingBookings.map(b => (
              <div key={b.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div>
                  <p style={{ margin: "0 0 3px", fontWeight: "600", fontSize: "14px", color: "#0a1628" }}>{b.teacher}</p>
                  <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{b.subject} · {b.date} {b.time}</p>
                </div>
                <Badge label={b.status === "confirmed" ? "Confirmada" : "Pendiente"} color={b.status === "confirmed" ? "green" : "yellow"} />
              </div>
            ))
          )}
        </Card>
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>🔥 Tutores Destacados</h3>
          {TEACHERS.slice(0, 4).map(t => (
            <div key={t.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: "1px solid #f1f5f9", cursor: "pointer" }}
              onClick={() => { setSelectedTeacher(t); setActiveTab("search"); }}>
              <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#4F8EF718", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "700", color: "#4F8EF7", flexShrink: 0 }}>
                {t.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: "0 0 2px", fontWeight: "600", fontSize: "13px", color: "#0a1628" }}>{t.name}</p>
                <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{t.subject}</p>
              </div>
              <span style={{ fontSize: "13px", color: "#f59e0b", fontWeight: "700" }}>⭐ {t.rating}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );

  const renderSearch = () => (
    <div>
      <PageHeader title="Buscar Tutores" subtitle="Encuentra al docente ideal para tu área de estudio." />
      <div style={{ position: "relative", marginBottom: "24px" }}>
        <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" }}>🔍</span>
        <input
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Buscar por nombre o materia..."
          style={{ width: "100%", padding: "14px 16px 14px 48px", borderRadius: "12px", border: "2px solid #e2e8f0", fontSize: "15px", outline: "none", boxSizing: "border-box" }}
        />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
        {filteredTeachers.map(t => (
          <Card key={t.id} style={{ cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(79,142,247,0.15)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
            <div style={{ display: "flex", gap: "14px", marginBottom: "16px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "#4F8EF718", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "700", color: "#4F8EF7", flexShrink: 0 }}>
                {t.avatar}
              </div>
              <div>
                <h4 style={{ margin: "0 0 4px", fontSize: "15px", fontWeight: "700", color: "#0a1628" }}>{t.name}</h4>
                <Badge label={t.subject} color="blue" />
              </div>
            </div>
            <p style={{ margin: "0 0 16px", fontSize: "13px", color: "#64748b", lineHeight: 1.6 }}>{t.bio}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "16px" }}>
                <span style={{ fontSize: "13px", color: "#f59e0b", fontWeight: "700" }}>⭐ {t.rating}</span>
                <span style={{ fontSize: "13px", color: "#64748b" }}>📋 {t.sessions} sesiones</span>
              </div>
              <button
                onClick={() => { setSelectedTeacher(t); setBookingModal(true); }}
                style={{ background: "#4F8EF7", color: "white", border: "none", borderRadius: "8px", padding: "8px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                Reservar
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderBookings = () => (
    <div>
      <PageHeader title="Mis Reservas" subtitle="Gestiona tus tutorías programadas." />
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {bookings.filter(b => b.status !== "completed").length === 0 && (
          <Card><p style={{ color: "#94a3b8", textAlign: "center", padding: "20px 0" }}>No tienes reservas activas. <span style={{ color: "#4F8EF7", cursor: "pointer" }} onClick={() => setActiveTab("search")}>Buscar tutores →</span></p></Card>
        )}
        {bookings.filter(b => b.status !== "completed").map(b => (
          <Card key={b.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#4F8EF718", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>📖</div>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: "15px", fontWeight: "700", color: "#0a1628" }}>{b.teacher}</h4>
                  <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#64748b" }}>{b.subject} · {b.date} a las {b.time}</p>
                  {b.notes && <p style={{ margin: 0, fontSize: "12px", color: "#94a3b8", fontStyle: "italic" }}>"{b.notes}"</p>}
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <Badge label={b.status === "confirmed" ? "Confirmada" : b.status === "pending" ? "Pendiente" : "Cancelada"} color={b.status === "confirmed" ? "green" : b.status === "pending" ? "yellow" : "red"} />
                {b.status !== "cancelled" && (
                  <button onClick={() => cancelBooking(b.id)} style={{ background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderHistory = () => (
    <div>
      <PageHeader title="Historial" subtitle="Revisa tus tutorías completadas." />
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {completedBookings.map(b => (
          <Card key={b.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>✅</div>
                <div>
                  <h4 style={{ margin: "0 0 4px", fontSize: "15px", fontWeight: "700", color: "#0a1628" }}>{b.teacher}</h4>
                  <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>{b.subject} · {b.date} a las {b.time}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Badge label="Completada" color="green" />
                <button style={{ background: "#fef9c3", color: "#a16207", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>⭐ Calificar</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div>
      <PageHeader title="Mi Perfil" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "20px" }}>
        <Card style={{ textAlign: "center" }}>
          <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#4F8EF7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: "700", color: "white", margin: "0 auto 16px" }}>
            {user.avatar}
          </div>
          <h3 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: "700", color: "#0a1628" }}>{user.name}</h3>
          <Badge label="Estudiante" color="blue" />
          <p style={{ margin: "12px 0 0", fontSize: "13px", color: "#64748b" }}>{user.email}</p>
        </Card>
        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: "17px", fontWeight: "700", color: "#0a1628" }}>Información Personal</h3>
          {[["Nombre completo", user.name], ["Correo electrónico", user.email], ["Rol", "Estudiante"], ["Estado", "Activo"]].map(([label, value]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>{label}</span>
              <span style={{ fontSize: "14px", color: "#0a1628", fontWeight: "600" }}>{value}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );

  const content = { dashboard: renderDashboard, search: renderSearch, bookings: renderBookings, history: renderHistory, profile: renderProfile };

  return (
    <Layout user={user} onLogout={onLogout} activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs}>
      {(content[activeTab] || renderDashboard)()}

      <Modal open={bookingModal} onClose={() => setBookingModal(false)} title={`Reservar con ${selectedTeacher?.name}`}>
        {selectedTeacher && (
          <div>
            <div style={{ display: "flex", gap: "12px", padding: "16px", background: "#f8faff", borderRadius: "12px", marginBottom: "20px" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#4F8EF718", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", color: "#4F8EF7" }}>
                {selectedTeacher.avatar}
              </div>
              <div>
                <p style={{ margin: "0 0 3px", fontWeight: "700", color: "#0a1628" }}>{selectedTeacher.name}</p>
                <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>{selectedTeacher.subject} · ⭐ {selectedTeacher.rating}</p>
              </div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "14px", color: "#374151" }}>Selecciona un horario disponible *</label>
              <select value={bookingForm.slot} onChange={e => setBookingForm(p => ({ ...p, slot: e.target.value }))}
                style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none" }}>
                <option value="">-- Elige un horario --</option>
                {selectedTeacher.available.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "14px", color: "#374151" }}>Notas o temas a tratar</label>
              <textarea value={bookingForm.notes} onChange={e => setBookingForm(p => ({ ...p, notes: e.target.value }))}
                placeholder="Ej: Quiero repasar integrales por partes..."
                style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", fontSize: "14px", outline: "none", resize: "vertical", minHeight: "80px", boxSizing: "border-box" }} />
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setBookingModal(false)} style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "2px solid #e2e8f0", background: "white", fontSize: "14px", cursor: "pointer", fontWeight: "600" }}>
                Cancelar
              </button>
              <button onClick={handleBook} disabled={!bookingForm.slot} style={{ flex: 2, padding: "12px", borderRadius: "10px", border: "none", background: bookingForm.slot ? "#4F8EF7" : "#e2e8f0", color: bookingForm.slot ? "white" : "#94a3b8", fontSize: "14px", cursor: bookingForm.slot ? "pointer" : "not-allowed", fontWeight: "700" }}>
                ✅ Confirmar Reserva
              </button>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
}
