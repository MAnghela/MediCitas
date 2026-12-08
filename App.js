// ARCHIVO PRINCIPAL: controla la navegación y el estado de la interfaz.
// Puedes modificar aquí el flujo general de pantallas.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SafeAreaView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { BottomNav } from './src/components/UI';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import SpecialtiesScreen from './src/screens/SpecialtiesScreen';
import DoctorsScreen from './src/screens/DoctorsScreen';
import DoctorDetailScreen from './src/screens/DoctorDetailScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import BookingConfirmScreen from './src/screens/BookingConfirmScreen';
import SuccessScreen from './src/screens/SuccessScreen';
import AppointmentsScreen from './src/screens/AppointmentsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import DoctorScreen from './src/screens/DoctorScreen';
import AdminScreen from './src/screens/AdminScreen';
import AdminAppointmentsScreen from './src/screens/AdminAppointmentsScreen';
import AdminDoctorScheduleScreen from './src/screens/AdminDoctorScheduleScreen';
import { isAppointmentTime } from './src/data/appointmentTimes';
import styles from './src/styles/App.styles';
import { api } from './src/services/api';

export default function App() {
  const [screen, setScreen] = useState('Login');
  const [patient, setPatient] = useState('Paciente');
  const [patientId, setPatientId] = useState(null);
  const [role, setRole] = useState('Paciente');
  const [loggedDoctor, setLoggedDoctor] = useState(null);
  const [specialty, setSpecialty] = useState('');
  const [doctor, setDoctor] = useState(null);
  const [scheduleDoctorId, setScheduleDoctorId] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [lastAppointment, setLastAppointment] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [scheduleSlots, setScheduleSlots] = useState([]);
  const [scheduleDates, setScheduleDates] = useState([]);
  const activitySequence = useRef(0);

  const refreshData = useCallback(async () => {
    const [
      ,
      doctorsFromDatabase,
      specialtiesFromDatabase,
      appointmentsFromDatabase,
      slotsFromDatabase
    ] = await Promise.all([
      api.health(),
      api.getDoctors(),
      api.getSpecialties(),
      api.getAppointments(),
      api.getScheduleSlots()
    ]);
    setDoctors(doctorsFromDatabase);
    setSpecialties(specialtiesFromDatabase);
    setAppointments(appointmentsFromDatabase);
    setScheduleSlots(slotsFromDatabase);
    const datesByDoctor = new Map();
    slotsFromDatabase.forEach(item => {
      datesByDoctor.set(`${item.doctorId}-${item.date}`, {
        doctorId: item.doctorId,
        date: item.date
      });
    });
    setScheduleDates(Array.from(datesByDoctor.values()));
  }, []);

  useEffect(() => {
    refreshData().catch(error => {
      console.warn('No se pudo conectar con PostgreSQL:', error);
      Alert.alert(
        'No se pudieron cargar los datos',
        'Verifica la conexión con la API y PostgreSQL e inténtalo de nuevo.'
      );
    });
  }, [refreshData]);

  const go = (name) => setScreen(name);
  const recordActivity = (type, title, detail) => {
    const createdAt = Date.now();
    const activity = {
      id: `${createdAt}-${activitySequence.current++}`,
      type,
      title,
      detail,
      createdAt
    };
    setRecentActivity(current => [activity, ...current].slice(0, 50));
  };
  const openDoctorSchedule = (id) => {
    setScheduleDoctorId(id);
    go('Horarios del médico');
  };
  const registerPatient = (account) => {
    return api.registerPatient(account)
      .then(savedPatient => {
        recordActivity('user', 'Nuevo usuario registrado', `${account.name} ${account.surname}`);
        return savedPatient;
      })
      .catch(error => {
        Alert.alert('No se pudo crear la cuenta', error.message);
        throw error;
      });
  };

  // Valida la disponibilidad y persiste la cita mediante la API.
  const confirmBooking = () => {
    if (!doctor || !selectedSlot || !selectedDate) {
      Alert.alert('Falta información', 'Selecciona un médico, una fecha y un horario.');
      return;
    }
    if (!patientId) {
      Alert.alert('Sesión no válida', 'Inicia sesión con tu cuenta de paciente para reservar una cita.');
      go('Login');
      return;
    }
    if (!isAppointmentTime(selectedSlot)) {
      Alert.alert('Horario no disponible', 'Selecciona un horario de 30 minutos entre las 8:00 a. m. y las 4:30 p. m.');
      go('Seleccionar horario');
      return;
    }
    const selectedSchedule = scheduleSlots.find(item =>
      String(item.doctorId) === String(doctor.id) &&
      item.date === selectedDate &&
      item.time === selectedSlot &&
      isAppointmentTime(item.time)
    );
    if (!selectedSchedule) {
      Alert.alert('Horario no disponible', 'El administrador ya no ofrece ese horario para este médico.', [
        { text: 'Elegir horario', onPress: () => go('Seleccionar horario') }
      ]);
      return;
    }
    const slotAlreadyBooked = appointments.some(item =>
      item.status !== 'CANCELADA' &&
      String(item.scheduleId) === String(selectedSchedule.id)
    );
    if (slotAlreadyBooked) {
      Alert.alert('Horario no disponible', 'Este horario ya está ocupado para el médico o tienes otra cita a esa hora.', [
        { text: 'Elegir horario', onPress: () => go('Seleccionar horario') }
      ]);
      return;
    }
    api.createAppointment({
      patientId,
      doctorId: doctor.id,
      scheduleId: selectedSchedule.id,
      reason: 'Consulta médica'
    })
      .then(savedAppointment => {
        setAppointments(current => [savedAppointment, ...current]);
        setLastAppointment(savedAppointment);
        recordActivity('appointment', 'Nueva cita agendada', `${patient} · ${doctor.name}`);
        go('Cita exitosa');
      })
      .catch(error => {
        Alert.alert('No se pudo guardar la cita', error.message);
      });
  };

  const cancelAppointment = (id) => {
    Alert.alert('Cancelar cita', '¿Deseas cancelar esta cita?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Sí, cancelar',
        style: 'destructive',
        onPress: () => {
          const appointment = appointments.find(item => item.id === id);
          api.updateAppointment(id, 'CANCELADA')
            .then(updated => {
              setAppointments(current => current.map(item => item.id === id ? updated : item));
              setLastAppointment(current => current?.id === id ? updated : current);
              if (appointment) {
                recordActivity('appointment', 'Cita cancelada', `${appointment.patient} · ${appointment.doctor}`);
              }
              Alert.alert('Cita cancelada', 'La cita se actualizó automáticamente.');
            })
            .catch(error => Alert.alert('No se pudo cancelar', error.message));
        }
      }
    ]);
  };

  const updateAppointmentStatus = (id, status) => {
    const appointment = appointments.find(item => item.id === id);
    api.updateAppointment(id, status)
      .then(updated => {
        setAppointments(current => current.map(item => item.id === id ? updated : item));
        setLastAppointment(current => current?.id === id ? updated : current);
        if (appointment) {
          recordActivity(
            'appointment',
            status === 'CONFIRMADA' ? 'Cita confirmada' : 'Cita actualizada',
            `${appointment.patient} · ${appointment.doctor}`
          );
        }
      })
      .catch(error => Alert.alert('No se pudo actualizar', error.message));
  };

  const addDoctor = (doctorData) => {
    api.createDoctor(doctorData)
      .then(savedDoctor => {
        setDoctors(current => [...current, savedDoctor]);
        recordActivity('doctor', 'Nuevo médico registrado', doctorData.name);
      })
      .catch(error => Alert.alert('No se pudo agregar el médico', error.message));
  };

  const removeDoctor = (id) => {
    const doctorToRemove = doctors.find(item => item.id === id);
    api.deleteDoctor(id)
      .then(() => {
        setDoctors(current => current.filter(item => item.id !== id));
        setScheduleSlots(current => current.filter(item => String(item.doctorId) !== String(id)));
        setScheduleDates(current => current.filter(item => String(item.doctorId) !== String(id)));
        if (doctorToRemove) recordActivity('doctor', 'Médico eliminado', doctorToRemove.name);
      })
      .catch(error => Alert.alert('No se pudo eliminar el médico', error.message));
  };

  const updateDoctor = (id, changes) => {
    const previousDoctor = doctors.find(item => item.id === id);
    api.updateDoctor(id, changes)
      .then(updatedDoctor => {
        setDoctors(current => current.map(item => item.id === id ? updatedDoctor : item));
        if (previousDoctor && previousDoctor.name !== changes.name) {
          setAppointments(current => current.map(item =>
            item.doctor === previousDoctor.name ? { ...item, doctor: changes.name } : item
          ));
        }
        if (previousDoctor) recordActivity('doctor', 'Datos del médico actualizados', changes.name);
      })
      .catch(error => Alert.alert('No se pudo actualizar el médico', error.message));
  };

  const addSpecialty = (specialtyData) => {
    api.createSpecialty(specialtyData)
      .then(savedSpecialty => {
        setSpecialties(current => [...current, savedSpecialty]);
        recordActivity('specialty', 'Nueva especialidad agregada', specialtyData.name);
      })
      .catch(error => Alert.alert('No se pudo agregar la especialidad', error.message));
  };

  const removeSpecialty = (id) => {
    const specialtyToRemove = specialties.find(item => item.id === id);
    api.deleteSpecialty(id)
      .then(() => {
        setSpecialties(current => current.filter(item => item.id !== id));
        if (specialtyToRemove) recordActivity('specialty', 'Especialidad eliminada', specialtyToRemove.name);
      })
      .catch(error => Alert.alert('No se pudo eliminar la especialidad', error.message));
  };
  const updateSpecialty = (id, changes) => {
    const previousSpecialty = specialties.find(item => item.id === id);
    api.updateSpecialty(id, changes)
      .then(updatedSpecialty => {
        setSpecialties(current => current.map(item => item.id === id ? updatedSpecialty : item));
        if (previousSpecialty && previousSpecialty.name !== changes.name) {
          setDoctors(current => current.map(item =>
            item.specialty === previousSpecialty.name ? { ...item, specialty: changes.name } : item
          ));
          setAppointments(current => current.map(item =>
            item.specialty === previousSpecialty.name ? { ...item, specialty: changes.name } : item
          ));
        }
        if (previousSpecialty) recordActivity('specialty', 'Especialidad actualizada', changes.name);
      })
      .catch(error => Alert.alert('No se pudo actualizar la especialidad', error.message));
  };
  const addSlots = (slots) => {
    Promise.all(slots.map(slot => api.createScheduleSlot(slot)))
      .then(savedSlots => {
        setScheduleSlots(current => [...current, ...savedSlots]);
        if (slots.length > 0) {
          recordActivity('schedule', 'Horarios agregados', `${slots.length} horarios · ${slots[0].date}`);
        }
      })
      .catch(error => Alert.alert('No se pudieron guardar los horarios', error.message));
  };
  const removeSlot = (index) => {
    const slot = scheduleSlots[index];
    if (!slot) return;
    api.deleteScheduleSlot(slot)
      .then(() => setScheduleSlots(current =>
        current.filter((_, currentIndex) => currentIndex !== index)
      ))
      .catch(error => Alert.alert('No se pudo eliminar el horario', error.message));
  };
  const addScheduleDate = (scheduleDate) => {
    setScheduleDates(current => [...current, scheduleDate]);
    recordActivity('schedule', 'Fecha de atención agregada', scheduleDate.date);
  };
  const removeScheduleDate = (doctorId, date) => {
    const slots = scheduleSlots.filter(item =>
      String(item.doctorId) === String(doctorId) && item.date === date
    );
    Promise.all(slots.map(slot => api.deleteScheduleSlot(slot)))
      .then(() => {
        setScheduleDates(current => current.filter(item =>
          String(item.doctorId) !== String(doctorId) || item.date !== date
        ));
        setScheduleSlots(current => current.filter(item =>
          String(item.doctorId) !== String(doctorId) || item.date !== date
        ));
        recordActivity('schedule', 'Fecha de atención eliminada', date);
      })
      .catch(error => Alert.alert('No se pudo eliminar la fecha', error.message));
  };
  const resetSession = () => {
    setRole('Paciente');
    setPatient('Paciente');
    setPatientId(null);
    setLoggedDoctor(null);
  };

  const mainTabsByRole = {
    Paciente: ['Inicio', 'Especialidades', 'Mis citas', 'Perfil'],
    Medico: ['Agenda médica', 'Perfil'],
    Administrador: [
      'Administración',
      'Médicos administrados',
      'Especialidades administradas',
      'Horarios administrados',
      'Citas registradas',
      'Perfil'
    ]
  };
  const mainTabs = mainTabsByRole[role] || mainTabsByRole.Paciente;
  const loggedDoctorData = doctors.find(item => item.id === loggedDoctor);
  const loggedDoctorName = loggedDoctorData?.name || '';
  const adminPanelProps = {
    doctors,
    specialties,
    appointments,
    recentActivity,
    addDoctor,
    updateDoctor,
    removeDoctor,
    addSpecialty,
    updateSpecialty,
    removeSpecialty,
    openDoctorSchedule,
    go
  };
  const scheduleDoctor = doctors.find(item => item.id === scheduleDoctorId);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      {screen === 'Login' && (
        <LoginScreen
          go={go}
          setPatient={setPatient}
          setPatientId={setPatientId}
          setRole={setRole}
          setLoggedDoctor={setLoggedDoctor}
          refreshData={refreshData}
        />
      )}
      {screen === 'Registro' && <RegisterScreen go={go} registerPatient={registerPatient} />}
      {screen === 'Inicio' && <HomeScreen patient={patient} go={go} />}
      {screen === 'Especialidades' && <SpecialtiesScreen go={go} setSpecialty={setSpecialty} specialties={specialties} />}
      {screen === 'Médicos' && <DoctorsScreen go={go} specialty={specialty} setDoctor={setDoctor} doctors={doctors} />}
      {screen === 'Detalle médico' && <DoctorDetailScreen doctor={doctor} go={go} />}
      {screen === 'Seleccionar horario' && <ScheduleScreen doctor={doctor} patientId={patientId} go={go} setSelectedSlot={setSelectedSlot} setSelectedDate={setSelectedDate} scheduleSlots={scheduleSlots} appointments={appointments} />}
      {screen === 'Confirmar cita' && <BookingConfirmScreen doctor={doctor} selectedSlot={selectedSlot} selectedDate={selectedDate} go={go} confirmBooking={confirmBooking} />}
      {screen === 'Cita exitosa' && <SuccessScreen appointment={lastAppointment} go={go} />}
      {screen === 'Mis citas' && <AppointmentsScreen appointments={appointments.filter(item => String(item.patientId) === String(patientId))} go={go} cancelAppointment={cancelAppointment} />}
      {screen === 'Agenda médica' && (
        <DoctorScreen
          appointments={appointments}
          loggedDoctorId={loggedDoctor}
          loggedDoctorName={loggedDoctorName}
          loggedDoctorSpecialty={loggedDoctorData?.specialty || ''}
          updateAppointmentStatus={updateAppointmentStatus}
        />
      )}
      {screen === 'Administración' && (
        <AdminScreen key="admin-management" {...adminPanelProps} view="Administración" />
      )}
      {['Médicos administrados', 'Especialidades administradas', 'Horarios administrados', 'Actividad reciente'].includes(screen) && role === 'Administrador' && (
        <AdminScreen key={screen} {...adminPanelProps} view={screen} />
      )}
      {screen === 'Horarios del médico' && role === 'Administrador' && scheduleDoctor && (
        <AdminDoctorScheduleScreen
          doctor={scheduleDoctor}
          scheduleSlots={scheduleSlots}
          scheduleDates={scheduleDates}
          appointments={appointments}
          addSlots={addSlots}
          removeSlot={removeSlot}
          addScheduleDate={addScheduleDate}
          removeScheduleDate={removeScheduleDate}
          go={go}
        />
      )}
      {screen === 'Citas registradas' && (
        <AdminAppointmentsScreen
          key="admin-appointments"
          appointments={appointments}
          updateAppointmentStatus={updateAppointmentStatus}
        />
      )}
      {screen === 'Perfil' && <ProfileScreen patient={patient} role={role} go={go} resetSession={resetSession} />}
      {mainTabs.includes(screen) && <BottomNav current={screen} go={go} role={role} />}
    </SafeAreaView>
  );
}
