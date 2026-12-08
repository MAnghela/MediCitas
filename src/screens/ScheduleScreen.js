// PANTALLA 07: SELECCIÓN DE HORARIO.
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/ScheduleScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, PrimaryButton, C } from '../components/UI';
import { APPOINTMENT_DURATION_MINUTES, isAppointmentTime } from '../data/appointmentTimes';

const weekdayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const weekDays = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

function getDateKey(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}/${date.getFullYear()}`;
}

function parseDateKey(value) {
  const [day, month, year] = value.split('/').map(Number);
  return new Date(year, month - 1, day);
}

function getLongDate(date) {
  return `${weekdayNames[date.getDay()]} ${date.getDate()} de ${monthNames[date.getMonth()]} de ${date.getFullYear()}`;
}

export default function ScheduleScreen({
  doctor,
  go,
  setSelectedSlot,
  setSelectedDate,
  scheduleSlots = [],
  patientId,
  appointments = []
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const doctorSlots = scheduleSlots.filter(schedule =>
    String(schedule.doctorId) === String(doctor?.id) && isAppointmentTime(schedule.time)
  );
  const scheduleDates = [...new Set(doctorSlots.map(schedule => schedule.date))].sort((left, right) =>
    parseDateKey(left) - parseDateKey(right)
  );
  const firstFutureSchedule = scheduleDates
    .map(parseDateKey)
    .find(date => date >= today);
  const initialDate = firstFutureSchedule || today;
  const [slot, setSlot] = useState('');
  const [selectedDate, setDate] = useState(initialDate);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    return new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);
  });
  const [calendarVisible, setCalendarVisible] = useState(false);
  const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
  const monthDayCount = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const calendarCells = [
    ...Array(monthStart.getDay()).fill(null),
    ...Array.from({ length: monthDayCount }, (_, index) => index + 1)
  ];
  const dateSlots = doctorSlots.filter(schedule => schedule.date === getDateKey(selectedDate));
  const isSlotUnavailable = schedule => appointments.some(appointment =>
    appointment.status !== 'CANCELADA' &&
    String(appointment.scheduleId) === String(schedule.id)
  );
  const availableSlots = dateSlots.filter(schedule => !isSlotUnavailable(schedule));

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Seleccionar horario"
        subtitle={doctor ? doctor.name : 'Elige una hora'}
        onBack={() => go('Detalle médico')}
      />
      <View style={styles.body}>
        <TouchableOpacity
          style={styles.dateCard}
          onPress={() => setCalendarVisible(true)}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Abrir calendario para elegir la fecha"
        >
          <View style={styles.dateIcon}>
            <FontAwesome name="calendar" size={18} color={C.primary} />
          </View>
          <View style={styles.dateText}>
            <Text style={styles.dateLabel}>Fecha de atención</Text>
            <Text style={styles.dateValue}>{getLongDate(selectedDate)}</Text>
          </View>
          <View style={styles.changeDate}>
            <Text style={styles.changeDateText}>Cambiar</Text>
            <FontAwesome name="angle-right" size={17} color={C.primary} />
          </View>
        </TouchableOpacity>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Horarios disponibles</Text>
            <Text style={styles.sectionSubtitle}>
              Citas de {APPOINTMENT_DURATION_MINUTES} min, de 8:00 a. m. a 5:00 p. m.; ocupados desactivados.
            </Text>
          </View>
          <FontAwesome name="clock-o" size={19} color={C.primary} />
        </View>

        <View style={styles.slotList}>
          {dateSlots.map(schedule => {
            const unavailable = isSlotUnavailable(schedule);
            const selected = slot === schedule.time;
            return (
              <TouchableOpacity
                key={`${schedule.date}-${schedule.time}`}
                disabled={unavailable}
                onPress={() => setSlot(schedule.time)}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityState={{ disabled: unavailable, selected }}
                style={[
                  styles.slot,
                  selected && styles.selectedSlot,
                  unavailable && styles.unavailableSlot
                ]}
              >
                <View style={[styles.slotIcon, selected && styles.selectedSlotIcon, unavailable && styles.unavailableSlotIcon]}>
                  <FontAwesome
                    name={unavailable ? 'times' : selected ? 'check' : 'clock-o'}
                    size={14}
                    color={unavailable ? C.muted : selected ? C.white : C.primary}
                  />
                </View>
                <Text style={[styles.slotText, selected && styles.selectedSlotText, unavailable && styles.unavailableText]}>
                  {schedule.time}
                </Text>
                {unavailable && <Text style={styles.unavailableLabel}>No disponible</Text>}
                {selected && <FontAwesome name="check-circle" size={17} color={C.primary} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {availableSlots.length === 0 && (
          <View style={styles.emptyCard}>
            <FontAwesome name="calendar-times-o" size={20} color={C.muted} />
            <Text style={styles.emptyText}>
              {doctorSlots.length === 0
                ? 'Este médico aún no tiene fechas ni horarios de atención registrados.'
                : dateSlots.length === 0
                  ? 'Selecciona en el calendario una fecha con horarios de atención.'
                  : 'No hay horarios disponibles para este médico en esta fecha.'}
            </Text>
          </View>
        )}

        {availableSlots.length > 0 && (
          <PrimaryButton
            title="Continuar con la reserva"
            onPress={() => {
              const selectedSchedule = dateSlots.find(schedule => schedule.time === slot);
              if (!patientId) {
                Alert.alert('Sesión no válida', 'Inicia sesión con tu cuenta de paciente para reservar una cita.');
                go('Login');
              } else if (selectedSchedule && !isSlotUnavailable(selectedSchedule)) {
                setSelectedSlot(slot);
                setSelectedDate(getDateKey(selectedDate));
                go('Confirmar cita');
              }
            }}
          />
        )}
        <PrimaryButton title="Volver al inicio" secondary onPress={() => go('Inicio')} />
      </View>
      <Modal
        visible={calendarVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCalendarVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.calendarModal}>
            <View style={styles.modalHeading}>
              <View>
                <Text style={styles.modalTitle}>Selecciona una fecha</Text>
                <Text style={styles.modalSubtitle}>Solo aparecen fechas con horarios de este médico</Text>
              </View>
              <TouchableOpacity
                onPress={() => setCalendarVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Cerrar calendario"
              >
                <FontAwesome name="times" size={18} color={C.muted} />
              </TouchableOpacity>
            </View>

            <View style={styles.monthNavigation}>
              <TouchableOpacity
                disabled={calendarMonth.getTime() <= new Date(today.getFullYear(), today.getMonth(), 1).getTime()}
                onPress={() => setCalendarMonth(current => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
                style={styles.monthArrow}
                accessibilityRole="button"
                accessibilityLabel="Mes anterior"
              >
                <FontAwesome name="angle-left" size={22} color={calendarMonth.getTime() <= new Date(today.getFullYear(), today.getMonth(), 1).getTime() ? C.border : C.primary} />
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {monthNames[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
              </Text>
              <TouchableOpacity
                onPress={() => setCalendarMonth(current => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
                style={styles.monthArrow}
                accessibilityRole="button"
                accessibilityLabel="Mes siguiente"
              >
                <FontAwesome name="angle-right" size={22} color={C.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.weekRow}>
              {weekDays.map((day, index) => (
                <Text key={`${day}-${index}`} style={styles.weekDay}>{day}</Text>
              ))}
            </View>
            <View style={styles.calendarGrid}>
              {calendarCells.map((day, index) => {
                if (!day) return <View key={`empty-${index}`} style={styles.dayCell} />;
                const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
                const isPast = date < today;
                const hasSchedule = scheduleDates.includes(getDateKey(date));
                const unavailable = isPast || !hasSchedule;
                const isSelected = getDateKey(date) === getDateKey(selectedDate);
                return (
                  <TouchableOpacity
                    key={getDateKey(date)}
                    disabled={unavailable}
                    onPress={() => {
                      setDate(date);
                      setSlot('');
                      setCalendarVisible(false);
                    }}
                    style={styles.dayCell}
                    accessibilityRole="button"
                    accessibilityLabel={`${day} de ${monthNames[calendarMonth.getMonth()]}`}
                    accessibilityState={{ disabled: unavailable, selected: isSelected }}
                  >
                    <View style={[styles.dayCircle, isSelected && styles.selectedDayCircle, unavailable && styles.pastDayCircle]}>
                      <Text style={[styles.dayText, isSelected && styles.selectedDayText, unavailable && styles.pastDayText]}>
                        {day}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
            <PrimaryButton title="Cerrar calendario" secondary onPress={() => setCalendarVisible(false)} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}


