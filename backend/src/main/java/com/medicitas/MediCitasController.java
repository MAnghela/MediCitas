package com.medicitas;

import java.sql.Date;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.format.ResolverStyle;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;

@RestController
@RequestMapping("/api")
public class MediCitasController {
  private final JdbcTemplate db;

  public MediCitasController(JdbcTemplate db) {
    this.db = db;
  }

  @ExceptionHandler(ResponseStatusException.class)
  public ResponseEntity<Map<String, String>> handleResponseStatusException(ResponseStatusException exception) {
    String message = exception.getReason() == null ? "No se pudo completar la solicitud" : exception.getReason();
    return ResponseEntity.status(exception.getStatusCode()).body(Map.of("message", message));
  }

  @GetMapping("/health")
  public Map<String, Object> health() {
    try {
      db.queryForObject("SELECT 1", Integer.class);
    } catch (DataAccessException exception) {
      throw new ResponseStatusException(
          HttpStatus.SERVICE_UNAVAILABLE, "No se pudo conectar con PostgreSQL", exception);
    }
    return Map.of("status", "ok", "database", "connected");
  }

  @GetMapping("/specialties")
  public List<Map<String, Object>> specialties() {
    return db.queryForList("""
        SELECT id_especialidad AS id, nombre AS name, NULL::text AS description
        FROM especialidades
        WHERE estado = 'ACTIVO'
        ORDER BY nombre
        """);
  }

  @PostMapping("/specialties")
  public Map<String, Object> createSpecialty(@RequestBody Map<String, Object> body) {
    String name = stringOr(body, "name", "").trim();
    if (name.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El nombre de la especialidad es obligatorio");
    }
    Integer duplicateCount = db.queryForObject(
        "SELECT COUNT(*) FROM especialidades WHERE LOWER(nombre) = LOWER(?)",
        Integer.class, name);
    if (duplicateCount != null && duplicateCount > 0) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe una especialidad con ese nombre");
    }
    Integer id = db.queryForObject("""
        INSERT INTO especialidades(nombre, estado)
        VALUES (?, 'ACTIVO')
        RETURNING id_especialidad
        """, Integer.class, name);
    return specialtyOrThrow(String.valueOf(id));
  }

  @PutMapping("/specialties/{id}")
  public Map<String, Object> updateSpecialty(@PathVariable String id, @RequestBody Map<String, Object> body) {
    Integer specialtyId = parseId(id);
    String name = stringOr(body, "name", "").trim();
    if (name.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El nombre de la especialidad es obligatorio");
    }
    Integer duplicateCount = db.queryForObject("""
        SELECT COUNT(*) FROM especialidades
        WHERE LOWER(nombre) = LOWER(?) AND id_especialidad <> ?
        """, Integer.class, name, specialtyId);
    if (duplicateCount != null && duplicateCount > 0) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe una especialidad con ese nombre");
    }
    int updated = db.update("""
        UPDATE especialidades SET nombre = ?
        WHERE id_especialidad = ? AND estado = 'ACTIVO'
        """, name, specialtyId);
    if (updated == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Especialidad no encontrada");
    }
    return specialtyOrThrow(id);
  }

  @DeleteMapping("/specialties/{id}")
  public Map<String, Object> deleteSpecialty(@PathVariable String id) {
    Integer specialtyId = parseId(id);
    Integer activeDoctors = db.queryForObject("""
        SELECT COUNT(*) FROM medicos
        WHERE id_especialidad = ? AND estado = 'ACTIVO'
        """, Integer.class, specialtyId);
    if (activeDoctors != null && activeDoctors > 0) {
      throw new ResponseStatusException(
          HttpStatus.CONFLICT, "Reasigna los médicos antes de desactivar esta especialidad");
    }
    int updated = db.update("""
        UPDATE especialidades SET estado = 'INACTIVO'
        WHERE id_especialidad = ? AND estado = 'ACTIVO'
        """, specialtyId);
    if (updated == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Especialidad no encontrada");
    }
    return Map.of("deleted", true);
  }

  @GetMapping("/doctors")
  public List<Map<String, Object>> doctors() {
    return db.queryForList("""
        SELECT m.id_medico AS id,
               u.nombres AS "firstName",
               u.apellidos AS surname,
               CONCAT_WS(' ', u.nombres, u.apellidos) AS name,
               e.nombre AS specialty,
               NULL::text AS experience,
               NULL::text AS about
        FROM medicos m
        JOIN usuarios u ON u.id_usuario = m.id_usuario
        JOIN especialidades e ON e.id_especialidad = m.id_especialidad
        WHERE m.estado = 'ACTIVO' AND e.estado = 'ACTIVO'
        ORDER BY u.apellidos, u.nombres
        """);
  }

  @PostMapping("/doctors")
  @Transactional
  public Map<String, Object> createDoctor(@RequestBody Map<String, Object> body) {
    String firstName = stringOr(body, "firstName", stringOr(body, "name", "")).trim();
    String surname = stringOr(body, "surname", "").trim();
    String document = stringOr(body, "document", "").trim();
    String email = stringOr(body, "email", "").trim().toLowerCase(Locale.ROOT);
    String password = stringOr(body, "password", "");
    if (firstName.isBlank() || surname.isBlank() || document.isBlank()
        || email.isBlank() || password.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
          "Nombres, apellidos, documento, correo y contraseña son obligatorios");
    }

    Integer duplicateCount = db.queryForObject("""
        SELECT
          (SELECT COUNT(*) FROM usuarios WHERE documento = ? OR LOWER(correo) = LOWER(?))
          + (SELECT COUNT(*) FROM pacientes WHERE documento = ? OR LOWER(correo) = LOWER(?))
        """, Integer.class, document, email, document, email);
    if (duplicateCount != null && duplicateCount > 0) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "El documento o correo ya está registrado");
    }
    List<Integer> doctorRoles = db.queryForList(
        "SELECT id_rol FROM roles WHERE UPPER(nombre_rol) IN ('MEDICO', 'MÉDICO') ORDER BY id_rol",
        Integer.class);
    if (doctorRoles.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Primero registra el rol MEDICO en la tabla roles");
    }
    Integer specialtyId = activeSpecialtyId(stringOr(body, "specialty", ""));
    Integer userId = db.queryForObject("""
        INSERT INTO usuarios(id_rol, nombres, apellidos, documento, correo, password, telefono)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        RETURNING id_usuario
        """, Integer.class, doctorRoles.get(0), firstName, surname, document, email, password, body.get("phone"));
    Integer doctorId = db.queryForObject("""
        INSERT INTO medicos(id_usuario, id_especialidad, estado)
        VALUES (?, ?, 'ACTIVO')
        RETURNING id_medico
        """, Integer.class, userId, specialtyId);
    return doctorOrThrow(String.valueOf(doctorId));
  }

  @PutMapping("/doctors/{id}")
  @Transactional
  public Map<String, Object> updateDoctor(@PathVariable String id, @RequestBody Map<String, Object> body) {
    Integer doctorId = parseId(id);
    String firstName = stringOr(body, "firstName", stringOr(body, "name", "")).trim();
    String surname = stringOr(body, "surname", "").trim();
    if (firstName.isBlank() || surname.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Los nombres y apellidos son obligatorios");
    }
    Integer specialtyId = activeSpecialtyId(stringOr(body, "specialty", ""));
    int updated = db.update("""
        UPDATE usuarios
        SET nombres = ?, apellidos = ?
        WHERE id_usuario = (
          SELECT id_usuario FROM medicos
          WHERE id_medico = ? AND estado = 'ACTIVO'
        )
        """, firstName, surname, doctorId);
    if (updated == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Médico no encontrado");
    }
    db.update("UPDATE medicos SET id_especialidad = ? WHERE id_medico = ?", specialtyId, doctorId);
    return doctorOrThrow(id);
  }

  @DeleteMapping("/doctors/{id}")
  @Transactional
  public Map<String, Object> deleteDoctor(@PathVariable String id) {
    Integer doctorId = parseId(id);
    Integer activeAppointments = db.queryForObject("""
        SELECT COUNT(*) FROM citas
        WHERE id_medico = ? AND UPPER(estado) IN ('PENDIENTE', 'CONFIRMADA')
        """, Integer.class, doctorId);
    if (activeAppointments != null && activeAppointments > 0) {
      throw new ResponseStatusException(
          HttpStatus.CONFLICT, "Cancela las citas activas antes de desactivar este médico");
    }
    int deleted = db.update(
        "UPDATE medicos SET estado = 'INACTIVO' WHERE id_medico = ? AND estado = 'ACTIVO'", doctorId);
    if (deleted == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Médico no encontrado");
    }
    db.update("""
        UPDATE horarios SET estado = 'INACTIVO'
        WHERE id_medico = ? AND estado = 'DISPONIBLE'
        """, doctorId);
    return Map.of("deleted", true);
  }

  @GetMapping("/appointments")
  public List<Map<String, Object>> appointments() {
    return db.queryForList("""
        SELECT c.id_cita AS id,
               c.id_paciente AS "patientId",
               c.id_medico AS "doctorId",
               c.id_horario AS "scheduleId",
               CONCAT_WS(' ', du.nombres, du.apellidos) AS doctor,
               e.nombre AS specialty,
               p.nombre_completo AS patient,
               CASE
                 WHEN EXTRACT(HOUR FROM h.hora_inicio) < 12
                   THEN TO_CHAR(h.hora_inicio, 'HH12:MI') || ' a. m.'
                 ELSE TO_CHAR(h.hora_inicio, 'HH12:MI') || ' p. m.'
               END AS time,
               TO_CHAR(h.fecha, 'DD/MM/YYYY') AS date,
               (EXTRACT(EPOCH FROM (h.hora_fin - h.hora_inicio)) / 60)::integer AS "durationMinutes",
               CASE
                 WHEN UPPER(c.estado) = 'PENDIENTE' THEN 'CONFIRMADA'
                 ELSE UPPER(c.estado)
               END AS status
        FROM citas c
        JOIN pacientes p ON p.id_paciente = c.id_paciente
        JOIN medicos m ON m.id_medico = c.id_medico
        JOIN usuarios du ON du.id_usuario = m.id_usuario
        JOIN especialidades e ON e.id_especialidad = m.id_especialidad
        JOIN horarios h ON h.id_horario = c.id_horario
        ORDER BY h.fecha DESC, h.hora_inicio DESC
        """);
  }

  @GetMapping("/schedule-slots")
  public List<Map<String, Object>> scheduleSlots() {
    return db.queryForList("""
        SELECT h.id_horario AS id,
               h.id_medico AS "doctorId",
               TO_CHAR(h.fecha, 'DD/MM/YYYY') AS date,
               CASE
                 WHEN EXTRACT(HOUR FROM h.hora_inicio) < 12
                   THEN TO_CHAR(h.hora_inicio, 'HH12:MI') || ' a. m.'
                 ELSE TO_CHAR(h.hora_inicio, 'HH12:MI') || ' p. m.'
               END AS time
        FROM horarios h
        WHERE h.estado = 'DISPONIBLE'
        ORDER BY h.fecha, h.hora_inicio
        """);
  }

  @PostMapping("/schedule-slots")
  public Map<String, Object> createScheduleSlot(@RequestBody Map<String, Object> body) {
    Integer doctorId = integerOr(body, "doctorId");
    if (doctorId == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selecciona un médico");
    }
    Date date = parseScheduleDate(stringOr(body, "date", ""));
    if (date.toLocalDate().isBefore(LocalDate.now())) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La fecha del horario debe ser hoy o futura");
    }
    LocalTime start = parseScheduleTime(stringOr(body, "time", ""));
    if (start.isBefore(LocalTime.of(8, 0)) || start.isAfter(LocalTime.of(16, 30))
        || start.getMinute() % 30 != 0) {
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST,
          "El horario debe iniciar cada 30 minutos, entre las 8:00 a. m. y las 4:30 p. m.");
    }
    Integer doctorCount = db.queryForObject("""
        SELECT COUNT(*) FROM medicos
        WHERE id_medico = ? AND estado = 'ACTIVO'
        """, Integer.class, doctorId);
    if (doctorCount == null || doctorCount == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Médico no encontrado");
    }
    Integer duplicateCount = db.queryForObject("""
        SELECT COUNT(*) FROM horarios
        WHERE id_medico = ? AND fecha = ? AND hora_inicio = ? AND estado = 'DISPONIBLE'
        """, Integer.class, doctorId, date, start);
    if (duplicateCount != null && duplicateCount > 0) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Ese horario ya está registrado");
    }
    Integer scheduleId = db.queryForObject("""
        INSERT INTO horarios(id_medico, fecha, hora_inicio, hora_fin, estado)
        VALUES (?, ?, ?, ?, 'DISPONIBLE')
        RETURNING id_horario
        """, Integer.class, doctorId, date, start, start.plusMinutes(30));
    return scheduleSlotOrThrow(String.valueOf(scheduleId));
  }

  @DeleteMapping("/schedule-slots")
  @Transactional
  public Map<String, Object> deleteScheduleSlot(@RequestBody Map<String, Object> body) {
    Integer scheduleId = integerOr(body, "id");
    if (scheduleId == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El horario no tiene un identificador válido");
    }
    List<Integer> scheduleIds = db.queryForList("""
        SELECT id_horario FROM horarios
        WHERE id_horario = ? AND estado = 'DISPONIBLE'
        FOR UPDATE
        """, Integer.class, scheduleId);
    if (scheduleIds.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Horario no encontrado");
    }
    Integer activeAppointments = db.queryForObject("""
        SELECT COUNT(*) FROM citas
        WHERE id_horario = ? AND UPPER(estado) IN ('PENDIENTE', 'CONFIRMADA')
        """, Integer.class, scheduleId);
    if (activeAppointments != null && activeAppointments > 0) {
      throw new ResponseStatusException(
          HttpStatus.CONFLICT, "No se puede eliminar un horario con citas activas");
    }
    int updated = db.update("""
        UPDATE horarios SET estado = 'INACTIVO'
        WHERE id_horario = ? AND estado = 'DISPONIBLE'
        """, scheduleId);
    if (updated == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Horario no encontrado");
    }
    return Map.of("deleted", true);
  }

  @PostMapping("/appointments")
  @Transactional
  public Map<String, Object> createAppointment(@RequestBody Map<String, Object> body) {
    Integer patientId = integerOr(body, "patientId");
    Integer doctorId = integerOr(body, "doctorId");
    Integer scheduleId = integerOr(body, "scheduleId");
    if (patientId == null || doctorId == null || scheduleId == null) {
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST, "La cita requiere paciente, médico y horario");
    }
    Integer patientCount = db.queryForObject(
        "SELECT COUNT(*) FROM pacientes WHERE id_paciente = ?", Integer.class, patientId);
    if (patientCount == null || patientCount == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Paciente no encontrado");
    }
    List<Integer> availableSchedules = db.queryForList("""
        SELECT id_horario FROM horarios
        WHERE id_horario = ? AND id_medico = ? AND estado = 'DISPONIBLE'
          AND fecha >= CURRENT_DATE
        FOR UPDATE
        """, Integer.class, scheduleId, doctorId);
    if (availableSchedules.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "El horario ya no está disponible");
    }
    Integer duplicateCount = db.queryForObject("""
        SELECT COUNT(*) FROM citas
        WHERE id_horario = ? AND COALESCE(UPPER(estado), 'PENDIENTE') <> 'CANCELADA'
        """, Integer.class, scheduleId);
    if (duplicateCount != null && duplicateCount > 0) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "El horario ya fue reservado");
    }
    Integer appointmentId = db.queryForObject("""
        INSERT INTO citas(id_paciente, id_medico, id_horario, fecha_reserva, estado, motivo)
        VALUES (?, ?, ?, CURRENT_TIMESTAMP, 'PENDIENTE', ?)
        RETURNING id_cita
        """, Integer.class, patientId, doctorId, scheduleId,
        stringOr(body, "reason", "Consulta médica"));
    return appointmentOrThrow(String.valueOf(appointmentId));
  }

  @PutMapping("/appointments/{id}")
  public Map<String, Object> updateAppointment(@PathVariable String id, @RequestBody Map<String, Object> body) {
    Integer appointmentId = parseId(id);
    String requestedStatus = stringOr(body, "status", "").trim().toUpperCase(Locale.ROOT);
    String databaseStatus = switch (requestedStatus) {
      case "CONFIRMADA", "PENDIENTE" -> "PENDIENTE";
      case "CANCELADA", "ATENDIDA" -> requestedStatus;
      default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Estado de cita no válido");
    };
    int updated = db.update("UPDATE citas SET estado = ? WHERE id_cita = ?", databaseStatus, appointmentId);
    if (updated == 0) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Cita no encontrada");
    }
    return appointmentOrThrow(String.valueOf(appointmentId));
  }

  @PostMapping("/users/register")
  @Transactional
  public Map<String, Object> register(@RequestBody Map<String, Object> body) {
    String document = stringOr(body, "document", "");
    if (document.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El documento es obligatorio");
    }
    String email = stringOr(body, "email", "").trim().toLowerCase(Locale.ROOT);
    if (email.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El correo es obligatorio");
    }
    Integer count = db.queryForObject("""
        SELECT
          (SELECT COUNT(*) FROM usuarios WHERE documento = ? OR correo = ?)
          + (SELECT COUNT(*) FROM pacientes WHERE documento = ? OR correo = ?)
        """, Integer.class, document, email, document, email);
    if (count != null && count > 0) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "El documento o correo ya está registrado");
    }

    List<Integer> patientRoles = db.queryForList(
        "SELECT id_rol FROM roles WHERE UPPER(nombre_rol) = 'PACIENTE'",
        Integer.class);
    if (patientRoles.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Primero registra el rol PACIENTE en la tabla roles");
    }

    String nombres = stringOr(body, "name", "").trim();
    String apellidos = stringOr(body, "surname", stringOr(body, "lastName", "")).trim();
    if (apellidos.isBlank()) {
      String[] nameParts = nombres.split("\\s+", 2);
      if (nameParts.length > 1) {
        nombres = nameParts[0];
        apellidos = nameParts[1];
      }
    }
    if (nombres.isBlank() || apellidos.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Los nombres y apellidos son obligatorios");
    }
    Date birthDate = parseBirthDate(stringOr(body, "birthDate", ""));
    String password = stringOr(body, "password", "");
    if (password.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La contraseña es obligatoria");
    }

    db.update("""
        INSERT INTO usuarios(id_rol, nombres, apellidos, documento, correo, password, telefono)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """, patientRoles.get(0), nombres, apellidos, document, email,
        password, body.get("phone"));
    Integer patientId = db.queryForObject("""
        INSERT INTO pacientes(tipo_documento, documento, nombre_completo, fecha_nacimiento,
                              correo, telefono, password)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        RETURNING id_paciente
        """, Integer.class, stringOr(body, "documentType", ""), document,
        nombres + " " + apellidos, birthDate, email, body.get("phone"), password);

    return db.queryForMap("""
        SELECT p.id_paciente AS "patientId",
               p.documento AS document, p.tipo_documento AS "documentType",
               u.nombres AS "firstName", u.apellidos AS surname,
               CONCAT_WS(' ', u.nombres, u.apellidos) AS name,
               TO_CHAR(p.fecha_nacimiento, 'DD/MM/YYYY') AS "birthDate",
               p.correo AS email, p.telefono AS phone, 'Paciente' AS role
        FROM pacientes p
        JOIN usuarios u ON u.documento = p.documento
        WHERE p.id_paciente = ?
        """, patientId);
  }

  @PostMapping("/users/login")
  public Map<String, Object> login(@RequestBody Map<String, Object> body) {
    String document = stringOr(body, "document", "");
    String password = stringOr(body, "password", "");
    List<Map<String, Object>> users = db.queryForList("""
        SELECT u.documento AS document,
               u.nombres AS "firstName",
               u.apellidos AS surname,
               CONCAT_WS(' ', u.nombres, u.apellidos) AS name,
               r.nombre_rol AS role,
               p.id_paciente AS "patientId",
               m.id_medico AS "doctorId",
               u.password AS password
        FROM usuarios u
        JOIN roles r ON r.id_rol = u.id_rol
        LEFT JOIN pacientes p ON p.documento = u.documento
        LEFT JOIN LATERAL (
          SELECT id_medico
          FROM medicos
          WHERE id_usuario = u.id_usuario AND estado = 'ACTIVO'
          ORDER BY id_medico
          LIMIT 1
        ) m ON TRUE
        WHERE u.documento = ?
        """, document);
    if (!users.isEmpty()) {
      Map<String, Object> user = users.get(0);
      if (!password.equals(user.get("password"))) {
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales inválidas");
      }
      user.remove("password");
      String role = normalizeRole(stringOr(user, "role", ""));
      user.put("role", role);
      if ("Medico".equals(role) && user.get("doctorId") == null) {
        throw new ResponseStatusException(HttpStatus.FORBIDDEN, "La cuenta del médico está inactiva");
      }
      return user;
    }

    throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Documento o contraseña inválidos");
  }

  private Map<String, Object> specialtyOrThrow(String id) {
    Integer specialtyId = parseId(id);
    List<Map<String, Object>> rows = db.queryForList(
        """
        SELECT id_especialidad AS id, nombre AS name, NULL::text AS description
        FROM especialidades
        WHERE id_especialidad = ? AND estado = 'ACTIVO'
        """, specialtyId);
    if (rows.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Especialidad no encontrada");
    return rows.get(0);
  }

  private Map<String, Object> scheduleSlotOrThrow(String id) {
    Integer scheduleId = parseId(id);
    List<Map<String, Object>> rows = db.queryForList("""
        SELECT h.id_horario AS id,
               h.id_medico AS "doctorId",
               TO_CHAR(h.fecha, 'DD/MM/YYYY') AS date,
               CASE
                 WHEN EXTRACT(HOUR FROM h.hora_inicio) < 12
                   THEN TO_CHAR(h.hora_inicio, 'HH12:MI') || ' a. m.'
                 ELSE TO_CHAR(h.hora_inicio, 'HH12:MI') || ' p. m.'
               END AS time
        FROM horarios h
        WHERE h.id_horario = ? AND h.estado = 'DISPONIBLE'
        """, scheduleId);
    if (rows.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Horario no encontrado");
    return rows.get(0);
  }

  private Map<String, Object> appointmentOrThrow(String id) {
    Integer appointmentId = parseId(id);
    List<Map<String, Object>> rows = db.queryForList("""
        SELECT c.id_cita AS id,
               c.id_paciente AS "patientId",
               c.id_medico AS "doctorId",
               c.id_horario AS "scheduleId",
               CONCAT_WS(' ', du.nombres, du.apellidos) AS doctor,
               e.nombre AS specialty,
               p.nombre_completo AS patient,
               CASE
                 WHEN EXTRACT(HOUR FROM h.hora_inicio) < 12
                   THEN TO_CHAR(h.hora_inicio, 'HH12:MI') || ' a. m.'
                 ELSE TO_CHAR(h.hora_inicio, 'HH12:MI') || ' p. m.'
               END AS time,
               TO_CHAR(h.fecha, 'DD/MM/YYYY') AS date,
               (EXTRACT(EPOCH FROM (h.hora_fin - h.hora_inicio)) / 60)::integer AS "durationMinutes",
               CASE
                 WHEN UPPER(c.estado) = 'PENDIENTE' THEN 'CONFIRMADA'
                 ELSE UPPER(c.estado)
               END AS status
        FROM citas c
        JOIN pacientes p ON p.id_paciente = c.id_paciente
        JOIN medicos m ON m.id_medico = c.id_medico
        JOIN usuarios du ON du.id_usuario = m.id_usuario
        JOIN especialidades e ON e.id_especialidad = m.id_especialidad
        JOIN horarios h ON h.id_horario = c.id_horario
        WHERE c.id_cita = ?
        """, appointmentId);
    if (rows.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Cita no encontrada");
    return rows.get(0);
  }

  private Map<String, Object> doctorOrThrow(String id) {
    Integer doctorId = parseId(id);
    List<Map<String, Object>> rows = db.queryForList(
        """
        SELECT m.id_medico AS id,
               u.nombres AS "firstName",
               u.apellidos AS surname,
               CONCAT_WS(' ', u.nombres, u.apellidos) AS name,
               e.nombre AS specialty,
               NULL::text AS experience,
               NULL::text AS about
        FROM medicos m
        JOIN usuarios u ON u.id_usuario = m.id_usuario
        JOIN especialidades e ON e.id_especialidad = m.id_especialidad
        WHERE m.id_medico = ? AND m.estado = 'ACTIVO'
        """, doctorId);
    if (rows.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Médico no encontrado");
    return rows.get(0);
  }

  private Integer activeSpecialtyId(String specialtyName) {
    List<Integer> specialtyIds = db.queryForList("""
        SELECT id_especialidad
        FROM especialidades
        WHERE LOWER(nombre) = LOWER(?) AND estado = 'ACTIVO'
        """, Integer.class, specialtyName.trim());
    if (specialtyIds.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Especialidad no encontrada");
    }
    return specialtyIds.get(0);
  }

  private static String stringOr(Map<String, Object> body, String key, String fallback) {
    Object value = body.get(key);
    return value == null ? fallback : value.toString();
  }

  private static Integer integerOr(Map<String, Object> body, String key) {
    Object value = body.get(key);
    if (value == null) return null;
    if (value instanceof Number number) return number.intValue();
    try {
      return Integer.valueOf(value.toString());
    } catch (NumberFormatException exception) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, key + " no es válido");
    }
  }

  private static Integer parseId(String value) {
    try {
      return Integer.valueOf(value);
    } catch (NumberFormatException exception) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El identificador no es válido");
    }
  }

  private static String normalizeRole(String role) {
    return switch (role.trim().toLowerCase(Locale.ROOT).replace('é', 'e')) {
      case "admin", "administrador" -> "Administrador";
      case "medico", "doctor" -> "Medico";
      case "paciente" -> "Paciente";
      default -> role;
    };
  }

  private static Date parseBirthDate(String value) {
    if (value.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La fecha de nacimiento es obligatoria");
    }
    return parseDate(value, "La fecha de nacimiento debe tener formato DD/MM/AAAA");
  }

  private static Date parseScheduleDate(String value) {
    if (value.isBlank()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La fecha del horario es obligatoria");
    }
    return parseDate(value, "La fecha debe tener formato DD/MM/AAAA");
  }

  private static Date parseDate(String value, String errorMessage) {
    DateTimeFormatter dayMonthYear = DateTimeFormatter.ofPattern("d/M/uuuu")
        .withResolverStyle(ResolverStyle.STRICT);
    try {
      return Date.valueOf(LocalDate.parse(value, dayMonthYear));
    } catch (DateTimeParseException ignored) {
      try {
        return Date.valueOf(LocalDate.parse(value, DateTimeFormatter.ISO_LOCAL_DATE));
      } catch (DateTimeParseException invalidDate) {
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, errorMessage);
      }
    }
  }

  private static LocalTime parseScheduleTime(String value) {
    String normalized = value.trim().toLowerCase(Locale.ROOT)
        .replace(".", "")
        .replaceAll("\\s+", " ");
    Matcher matcher = Pattern.compile("^(\\d{1,2}):(\\d{2})\\s*([ap])\\s*m$")
        .matcher(normalized);
    if (matcher.matches()) {
      int hour = Integer.parseInt(matcher.group(1));
      int minute = Integer.parseInt(matcher.group(2));
      if (hour < 1 || hour > 12 || minute > 59) {
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La hora del horario no es válida");
      }
      if (matcher.group(3).equals("p") && hour < 12) hour += 12;
      if (matcher.group(3).equals("a") && hour == 12) hour = 0;
      return LocalTime.of(hour, minute);
    }
    try {
      return LocalTime.parse(value);
    } catch (DateTimeParseException invalidTime) {
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST, "La hora debe tener formato de 12 horas o HH:mm");
    }
  }
}
