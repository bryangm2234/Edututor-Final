# EduTutor - Sistema de Reserva de Tutorías

Sistema completo para gestionar tutorías académicas con roles de **Estudiante**, **Docente** y **Administrador**.

---

## 🗂️ Estructura del Proyecto

```
tutoring-system/
├── App.jsx                        ← Entrada principal React
├── pages/
│   ├── Login.jsx                  ← Pantalla de inicio de sesión
│   ├── StudentDashboard.jsx       ← Panel del estudiante
│   ├── TeacherDashboard.jsx       ← Panel del docente
│   └── AdminDashboard.jsx         ← Panel del administrador
├── components/
│   └── Layout.jsx                 ← Sidebar, Cards, Modals reutilizables
├── backend/
│   └── server.js                  ← API REST con Express + MySQL
└── database/
    └── schema.sql                 ← Schema completo con datos de prueba
```

---

## ⚡ Inicio Rápido (Frontend React)

```bash
npx create-react-app edututor
cd edututor
# Copia los archivos .jsx a src/
npm start
```

O con Vite (recomendado):

```bash
npm create vite@latest edututor -- --template react
cd edututor
npm install
npm run dev
```

---

## 🗄️ Base de Datos - CleverCloud MySQL

### 1. Crear Add-on en Clever Cloud
1. Ve a tu consola en **console.clever-cloud.com**
2. Crea una aplicación Node.js
3. En **Add-ons**, agrega un **MySQL** add-on
4. Clever Cloud inyectará automáticamente las variables:
   - `MYSQL_ADDON_HOST`
   - `MYSQL_ADDON_PORT`
   - `MYSQL_ADDON_DB`
   - `MYSQL_ADDON_USER`
   - `MYSQL_ADDON_PASSWORD`

### 2. Ejecutar el schema
```bash
mysql -h $MYSQL_ADDON_HOST -u $MYSQL_ADDON_USER -p$MYSQL_ADDON_PASSWORD $MYSQL_ADDON_DB < database/schema.sql
```

---

## 🖥️ Backend (Node.js + Express)

```bash
cd backend
npm init -y
npm install express mysql2 bcryptjs jsonwebtoken cors dotenv
```

Crea un archivo `.env`:
```env
MYSQL_ADDON_HOST=your-host.services.clever-cloud.com
MYSQL_ADDON_PORT=3306
MYSQL_ADDON_DB=edututor
MYSQL_ADDON_USER=your_user
MYSQL_ADDON_PASSWORD=your_password
JWT_SECRET=tu_clave_secreta_muy_larga
PORT=3001
```

Ejecuta:
```bash
node server.js
```

---

## 🔑 Credenciales de Demo

| Usuario             | Correo                  | Contraseña | Rol             |
|---------------------|-------------------------|------------|-----------------|
| Ana García          | ana@student.com         | 123        | Estudiante      |
| Carlos López        | carlos@student.com      | 123        | Estudiante      |
| Dra. María Torres   | maria@teacher.com       | 123        | Docente         |
| Prof. Juan Ruiz     | juan@teacher.com        | 123        | Docente         |
| Admin Sistema       | admin@edu.com           | admin      | Administrador   |

---

## 🌟 Funcionalidades

### Estudiante
- Ver tutores disponibles con calificaciones
- Reservar tutorías con horarios disponibles
- Gestionar y cancelar reservas
- Ver historial de sesiones completadas

### Docente
- Gestionar solicitudes (aceptar / rechazar)
- Configurar disponibilidad semanal
- Ver lista de estudiantes
- Marcar sesiones como completadas

### Administrador
- Gestión completa de usuarios
- Ver todas las sesiones del sistema
- Reportes y estadísticas
- Configuración del sistema

---

## 📡 API Endpoints

| Método | Ruta                              | Rol        | Descripción                  |
|--------|-----------------------------------|------------|------------------------------|
| POST   | /api/auth/login                   | Público    | Iniciar sesión                |
| POST   | /api/auth/register                | Público    | Registrar usuario             |
| GET    | /api/teachers                     | Público    | Listar docentes               |
| GET    | /api/teachers/:id/availability    | Público    | Ver disponibilidad            |
| POST   | /api/sessions                     | Estudiante | Crear reserva                 |
| GET    | /api/sessions                     | Auth       | Mis sesiones                  |
| PUT    | /api/sessions/:id/status          | Docente    | Confirmar/completar           |
| GET    | /api/users                        | Admin      | Listar usuarios               |
| GET    | /api/reports/summary              | Admin      | Resumen estadístico           |

---

## 🚀 Despliegue en Clever Cloud

1. `git init && git add . && git commit -m "inicial"`
2. Instala el CLI: `npm install -g clever-tools`
3. `clever login`
4. `clever create --type node edututor-api`
5. `clever addon create mysql-addon --plan dev`
6. `clever deploy`
