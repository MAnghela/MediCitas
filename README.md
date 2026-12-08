# MediCitas — versión organizada y editable

## PostgreSQL y API Spring Boot

La API REST de `backend/` usa PostgreSQL como fuente de datos. Se conecta al esquema
existente y no carga cuentas, médicos, especialidades ni horarios de demostración.
El backend tampoco ejecuta scripts SQL de inicialización ni modifica el esquema.

### Configurar la conexión
En PowerShell, configura los datos de tu servidor:
```powershell
$env:DB_URL="jdbc:postgresql://localhost:5432/tu_base"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="tu_contraseña"
```

El backend espera las tablas existentes `roles`, `usuarios`, `pacientes`,
`especialidades`, `medicos`, `horarios` y `citas`. No borres ni recrees esas tablas.

### Ejecutar el backend
Desde la carpeta `MediCitas-Editable`, inicia la API:
```powershell
cd backend
mvn spring-boot:run
```
El estado se verifica en `http://localhost:8080/api/health`.

### Ejecutar Expo
Desde la carpeta `MediCitas-Editable`:
```powershell
npx expo start --lan
```

La app usa automáticamente la IP local anunciada por Expo para conectarse al backend.
Conecta el teléfono y la computadora a la misma red.

Si la API está en otro equipo o puerto, configura `EXPO_PUBLIC_API_URL` antes de iniciar Expo:
- Emulador Android: `http://10.0.2.2:8080/api`
- Dispositivo físico: `http://TU_IP_LOCAL:8080/api`
- Web: `http://localhost:8080/api`

## Cada pantalla está en su propio archivo
- `src/screens/LoginScreen.js` — inicio de sesión
- `src/screens/RegisterScreen.js` — registro
- `src/screens/HomeScreen.js` — inicio del paciente
- `src/screens/SpecialtiesScreen.js` — especialidades
- `src/screens/DoctorsScreen.js` — lista de médicos
- `src/screens/DoctorDetailScreen.js` — perfil del médico
- `src/screens/ScheduleScreen.js` — selección de horario
- `src/screens/BookingConfirmScreen.js` — resumen de reserva
- `src/screens/SuccessScreen.js` — cita confirmada
- `src/screens/AppointmentsScreen.js` — mis citas y cancelación
- `src/screens/ProfileScreen.js` — perfil y cierre de sesión

## Archivos para personalizar
- **Intervalos de atención (30 minutos):** `src/data/appointmentTimes.js`
- **Colores compartidos:** `src/styles/theme.js`
- **Estilos de pantallas y componentes:** `src/styles/` (un archivo `.styles.js` por módulo)
- **Componentes compartidos:** `src/components/UI.js`
- **Navegación y estado de la app:** `App.js`
- **Nombre visible de la app:** `app.json`

## Cómo modificar
1. Descomprime el ZIP.
2. Abre la carpeta `MediCitas-Editable` en Visual Studio Code.
3. En el panel izquierdo abre `src` y luego `screens`.
4. Haz clic en la pantalla que quieras cambiar.
5. Edita el contenido de la pantalla en `src/screens`; para cambiar su apariencia, modifica el archivo correspondiente en `src/styles` y guarda con Ctrl+S.
6. Si Expo está ejecutándose, normalmente actualizará la vista automáticamente.

## Cómo ejecutar
Requiere Node.js LTS.
```bash
npm install
npx expo start
```
Escanea el QR con Expo Go en Android. Si no conecta:
```bash
npx expo start --tunnel
```

## Recorrido de pantallas
Login → Registro (opcional) → Inicio → Especialidades → Médicos → Perfil del médico → Seleccionar horario → Confirmar cita → Cita exitosa → Mis citas → Perfil → Cerrar sesión.

## Panel de administración
Desde `Administración`, las tarjetas del dashboard abren las pantallas de médicos, especialidades, horarios y citas. En `Horarios`, selecciona un médico para gestionar sus fechas y horas; al volver, regresarás a la lista de médicos.

No hay cuentas de demostración. Inicia sesión con cuentas existentes de la base;
los pacientes pueden registrarse desde “Crear cuenta”. El administrador puede
gestionar médicos, especialidades, horarios y citas. Los pacientes solo ven sus
propias citas y cada médico ve la agenda vinculada a su cuenta.

## Importante
La actividad reciente solo se conserva en memoria durante la sesión. Los demás
datos operativos se leen y guardan en PostgreSQL.
