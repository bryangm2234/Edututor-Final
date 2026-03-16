-- ============================================================
--  TutorLink — MySQL Schema para CleverCloud
-- ============================================================
CREATE DATABASE IF NOT EXISTS tutorlink CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tutorlink;

CREATE TABLE IF NOT EXISTS users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(120) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  role        ENUM('student','teacher','admin') NOT NULL DEFAULT 'student',
  avatar      VARCHAR(10),
  career      VARCHAR(120),
  subject     VARCHAR(120),
  department  VARCHAR(120),
  active      TINYINT(1) NOT NULL DEFAULT 1,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subjects (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,
  teacher_id INT NOT NULL,
  color      VARCHAR(20) DEFAULT '#6366f1',
  active     TINYINT(1) NOT NULL DEFAULT 1,
  FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS availability_slots (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  teacher_id  INT NOT NULL,
  day         ENUM('Lunes','Martes','Miércoles','Jueves','Viernes','Sábado') NOT NULL,
  time        TIME NOT NULL,
  duration    INT NOT NULL DEFAULT 60,
  available   TINYINT(1) NOT NULL DEFAULT 1,
  FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reservations (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  student_id  INT NOT NULL,
  teacher_id  INT NOT NULL,
  subject_id  INT NOT NULL,
  slot_id     INT NOT NULL,
  date        DATE NOT NULL,
  status      ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  notes       TEXT,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (teacher_id) REFERENCES users(id),
  FOREIGN KEY (subject_id) REFERENCES subjects(id),
  FOREIGN KEY (slot_id)    REFERENCES availability_slots(id)
);

-- Datos de prueba
INSERT INTO users (name,email,password,role,avatar,career,subject,department) VALUES
('Ana García','ana@uni.edu','$2b$10$hash','student','AG','Ingeniería de Sistemas',NULL,NULL),
('Carlos López','carlos@uni.edu','$2b$10$hash','student','CL','Matemáticas',NULL,NULL),
('Dr. Martínez','martinez@uni.edu','$2b$10$hash','teacher','DM',NULL,'Cálculo','Ciencias Exactas'),
('Dra. Rodríguez','rodriguez@uni.edu','$2b$10$hash','teacher','DR',NULL,'Programación','Ingeniería'),
('Admin Sistema','admin@uni.edu','$2b$10$hash','admin','AS',NULL,NULL,NULL);

INSERT INTO subjects (name,teacher_id,color) VALUES
('Cálculo I',3,'#3b82f6'),('Cálculo II',3,'#6366f1'),
('Programación Básica',4,'#10b981'),('Estructuras de Datos',4,'#f59e0b');

INSERT INTO availability_slots (teacher_id,day,time,duration) VALUES
(3,'Lunes','09:00:00',60),(3,'Lunes','10:00:00',60),(3,'Miércoles','14:00:00',60),
(4,'Martes','08:00:00',60),(4,'Jueves','15:00:00',60),(4,'Viernes','11:00:00',60);
