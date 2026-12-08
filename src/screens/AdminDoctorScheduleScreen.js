// GESTIÓN DE FECHAS Y HORARIOS DE UN MÉDICO.
import React, { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import styles from '../styles/AdminDoctorScheduleScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, C } from '../components/UI';
import { APPOINTMENT_TIMES, isAppointmentTime } from '../data/appointmentTimes';

const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const weekDays = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

function isValidFutureDate(value) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return false;
  const [, dayText, monthText, yearText] = match;
  const date = new Date(Number(yearText), Number(monthText) - 1, Number(dayText));
  const today = new Date();
  date.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return date.getDate() === Number(dayText) &&
    date.getMonth() === Number(monthText) - 1 &&
    date.getFullYear() === Number(yearText) &&
    date >= today;
}

function getTimeOrder(value) {
  const match = /(\d{1,2}):(\d{2})\s*([ap])?/i.exec(value);
  if (!match) return Number.MAX_SAFE_INTEGER;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  if (match[3]?.toLowerCase() === 'p' && hour < 12) hour += 12;
  if (match[3]?.toLowerCase() === 'a' && hour === 12) hour = 0;
  return hour * 60 + minute;
}

export default function AdminDoctorScheduleScreen({
  doctor,
  scheduleSlots = [],
  scheduleDates,
  appointments,
  addSlots,
  removeSlot,
  addScheduleDate,
  removeScheduleDate,
  go
}) {
  const [modalVisible, setModalVisible] = useState(false);
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [date, setDate] = useState('');
  const [times, setTimes] = useState([]);
  const [expandedDate, setExpandedDate] = useState(null);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
  const monthDayCount = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const calendarCells = [
    ...Array(monthStart.getDay()).fill(null),
    ...Array.from({ length: monthDayCount }, (_, index) => index + 1)
  ];
  const schedules = scheduleSlots
    .map((item, index) => ({ ...item, index }))
    .filter(item => String(item.doctorId) === String(doctor?.id))
    .sort((left, right) => {
      const [leftDay, leftMonth, leftYear] = left.date.split('/').map(Number);
      const [rightDay, rightMonth, rightYear] = right.date.split('/').map(Number);
      return new Date(leftYear, leftMonth - 1, leftDay) - new Date(rightYear, rightMonth - 1, rightDay) ||
        getTimeOrder(left.time) - getTimeOrder(right.time);
    });
  const schedulesByDate = schedules.reduce((groups, item) => {
    if (!groups[item.date]) groups[item.date] = [];
    groups[item.date].push(item);
    return groups;
  }, {});
  const doctorDates = scheduleDates
    .filter(item => String(item.doctorId) === String(doctor?.id))
    .map(item => item.date)
    .sort((left, right) => {
      const [leftDay, leftMonth, leftYear] = left.split('/').map(Number);
      const [rightDay, rightMonth, rightYear] = right.split('/').map(Number);
      return new Date(leftYear, leftMonth - 1, leftDay) - new Date(rightYear, rightMonth - 1, rightDay);
    });

  const openAddForm = (initialDate = '') => {
    setDate(initialDate);
    setTimes([]);
    setModalVisible(true);
  };

  const toggleTime = appointmentTime => {
    setTimes(current => current.includes(appointmentTime)
      ? current.filter(item => item !== appointmentTime)
      : [...current, appointmentTime]
    );
  };

  const selectScheduleDate = dateValue => {
    const dateKey = `${String(dateValue.getDate()).padStart(2, '0')}/${String(dateValue.getMonth() + 1).padStart(2, '0')}/${dateValue.getFullYear()}`;
    if (doctorDates.includes(dateKey)) {
      setExpandedDate(dateKey);
      setDatePickerVisible(false);
      Alert.alert('Fecha existente', 'Esta fecha ya está registrada. Puedes agregarle una hora.');
      return;
    }
    addScheduleDate({ doctorId: doctor.id, date: dateKey });
    setExpandedDate(dateKey);
    setDatePickerVisible(false);
  };

  const saveSchedule = () => {
    const trimmedDate = date.trim();
    if (!isValidFutureDate(trimmedDate)) {
      Alert.alert('Fecha no válida', 'Ingresa una fecha futura válida con el formato DD/MM/AAAA.');
      return;
    }
    if (times.length === 0) {
      Alert.alert('Falta seleccionar horarios', 'Marca uno o varios horarios para guardar en esta fecha.');
      return;
    }
    if (times.some(appointmentTime => !isAppointmentTime(appointmentTime))) {
      Alert.alert('Horario no válido', 'Selecciona horarios de 30 minutos entre las 8:00 a. m. y las 4:30 p. m. La atención termina a las 5:00 p. m.');
      return;
    }

    const duplicateTimes = times.filter(appointmentTime =>
      scheduleSlots.some(item =>
        String(item.doctorId) === String(doctor.id) &&
        item.date === trimmedDate &&
        item.time.toLowerCase() === appointmentTime.toLowerCase()
      )
    );
    if (duplicateTimes.length > 0) {
      Alert.alert('Horario duplicado', `Ya están registrados: ${duplicateTimes.join(', ')}.`);
      return;
    }

    addSlots(times.map(appointmentTime => ({
      doctorId: doctor.id,
      date: trimmedDate,
      time: appointmentTime
    })));
    setExpandedDate(trimmedDate);
    setModalVisible(false);
  };

  const confirmDelete = item => {
    Alert.alert('Eliminar horario', `¿Eliminar el horario del ${item.date} a las ${item.time}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => removeSlot(item.index)
      }
    ]);
  };

  const confirmDeleteDate = dateValue => {
    const hasAppointments = appointments.some(item =>
      String(item.doctorId) === String(doctor.id) &&
      item.date === dateValue &&
      item.status === 'CONFIRMADA'
    );
    if (hasAppointments) {
      Alert.alert('Fecha en uso', 'No se puede eliminar una fecha que tiene citas confirmadas.');
      return;
    }
    Alert.alert('Eliminar fecha', `¿Eliminar la fecha ${dateValue} y sus horarios?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          removeScheduleDate(doctor.id, dateValue);
          setExpandedDate(current => current === dateValue ? null : current);
        }
      }
    ]);
  };

  if (!doctor) return null;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Horarios de atención"
        onBack={() => go('Horarios administrados')}
      />
      <View style={styles.body}>
        <View style={styles.doctorCard}>
          <View style={styles.doctorIcon}>
            <FontAwesome name="user-md" size={22} color={C.primary} />
          </View>
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
          </View>
          <View style={styles.adminBadge}>
            <FontAwesome name="shield" size={12} color={C.primary} />
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <View style={styles.sectionTitleWrap}>
            <Text style={styles.sectionTitle}>Fechas de atención</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{doctorDates.length}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.calendarOnlyButton}
            onPress={() => setDatePickerVisible(true)}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Agregar fecha de atención"
          >
            <FontAwesome name="calendar" size={19} color={C.white} />
          </TouchableOpacity>
        </View>

        {doctorDates.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <FontAwesome name="calendar-o" size={22} color={C.primary} />
            </View>
            <Text style={styles.emptyTitle}>Sin fechas registradas</Text>
            <Text style={styles.emptyText}>Usa el icono del calendario para agregar una fecha de atención.</Text>
          </View>
        ) : doctorDates.map(scheduleDate => {
          const dateSchedules = schedulesByDate[scheduleDate] || [];
          const expanded = expandedDate === scheduleDate;
          return (
            <View key={scheduleDate} style={styles.dateGroup}>
              <View style={styles.dateHeader}>
                <TouchableOpacity
                  style={styles.dateHeaderMain}
                  onPress={() => setExpandedDate(expanded ? null : scheduleDate)}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityState={{ expanded }}
                  accessibilityLabel={`${scheduleDate}, ${dateSchedules.length} horarios`}
                >
                  <View style={styles.scheduleIcon}>
                    <FontAwesome name="calendar" size={17} color={C.primary} />
                  </View>
                  <View style={styles.scheduleInfo}>
                    <Text style={styles.scheduleDate}>{scheduleDate}</Text>
                    <Text style={styles.dateCaption}>Ver horas</Text>
                  </View>
                  <View style={styles.dateCount}>
                    <Text style={styles.dateCountText}>{dateSchedules.length}</Text>
                  </View>
                  <FontAwesome
                    name={expanded ? 'angle-up' : 'angle-down'}
                    size={19}
                    color={C.muted}
                    style={styles.dateChevron}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.addTimeButton}
                  onPress={() => openAddForm(scheduleDate)}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                  accessibilityLabel={`Agregar horarios para ${scheduleDate}`}
                >
                  <FontAwesome name="plus" size={14} color={C.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteDateButton}
                  onPress={() => confirmDeleteDate(scheduleDate)}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={`Eliminar fecha ${scheduleDate}`}
                >
                  <FontAwesome name="trash" size={13} color="#C34747" />
                </TouchableOpacity>
              </View>
              {expanded && (
                dateSchedules.length === 0 ? (
                  <View style={styles.noHoursRow}>
                    <Text style={styles.noHoursText}>Todavía no hay horas para esta fecha.</Text>
                  </View>
                ) : dateSchedules.map(item => (
                  <View key={item.index} style={styles.scheduleTimeRow}>
                    <View style={styles.timeRow}>
                      <FontAwesome name="clock-o" size={14} color={C.primary} />
                      <Text style={styles.scheduleTime}>{item.time}</Text>
                    </View>
                    <View style={styles.actions}>
                      <TouchableOpacity
                        style={[styles.actionButton, styles.deleteButton]}
                        onPress={() => confirmDelete(item)}
                        accessibilityRole="button"
                        accessibilityLabel={`Eliminar horario ${item.date} ${item.time}`}
                      >
                        <FontAwesome name="trash" size={14} color="#C34747" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              )}
            </View>
          );
        })}
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Agregar horarios</Text>
                <Text style={styles.modalSubtitle}>{doctor.name}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Cerrar"
              >
                <FontAwesome name="times" size={19} color={C.muted} />
              </TouchableOpacity>
            </View>

            <Text style={styles.fieldLabel}>Fecha de atención</Text>
            <View style={styles.selectedDate}>
              <FontAwesome name="calendar" size={14} color={C.primary} />
              <Text style={styles.selectedDateText}>{date}</Text>
            </View>
            <Text style={styles.fieldLabel}>Hora de atención</Text>
            {/*<Text style={styles.timeHint}>
              Marca horarios de 30 minutos, hasta las 5:00 p. m. ({times.length} seleccionado{times.length === 1 ? '' : 's'}).
            </Text>*/}
            <ScrollView style={styles.timeOptionsScroll} contentContainerStyle={styles.timeOptions}>
              {APPOINTMENT_TIMES.map(appointmentTime => {
                const selected = times.includes(appointmentTime);
                const alreadyScheduled = scheduleSlots.some(item =>
                  String(item.doctorId) === String(doctor.id) &&
                  item.date === date &&
                  item.time === appointmentTime
                );
                return (
                  <TouchableOpacity
                    key={appointmentTime}
                    style={[
                      styles.timeOption,
                      selected && styles.selectedTimeOption,
                      alreadyScheduled && styles.registeredTimeOption
                    ]}
                    onPress={() => toggleTime(appointmentTime)}
                    disabled={alreadyScheduled}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityState={{ selected, disabled: alreadyScheduled }}
                    accessibilityLabel={`${appointmentTime}${alreadyScheduled ? ', ya registrado' : ''}`}
                  >
                    <Text style={[styles.timeOptionText, selected && styles.selectedTimeOptionText]}>
                      {appointmentTime}
                    </Text>
                    {alreadyScheduled && <FontAwesome name="check-circle" size={11} color={C.muted} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={saveSchedule}>
                <FontAwesome name="check" size={14} color={C.white} />
                <Text style={styles.saveText}>Guardar ({times.length})</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={datePickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDatePickerVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.calendarCard}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Agregar fecha</Text>
                <Text style={styles.modalSubtitle}>{doctor.name}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setDatePickerVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Cerrar calendario"
              >
                <FontAwesome name="times" size={19} color={C.muted} />
              </TouchableOpacity>
            </View>
            <View style={styles.monthNavigation}>
              <TouchableOpacity
                style={styles.monthArrow}
                onPress={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}
                disabled={calendarMonth.getFullYear() === today.getFullYear() && calendarMonth.getMonth() === today.getMonth()}
                accessibilityRole="button"
                accessibilityLabel="Mes anterior"
              >
                <FontAwesome name="angle-left" size={20} color={C.primary} />
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {monthNames[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
              </Text>
              <TouchableOpacity
                style={styles.monthArrow}
                onPress={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}
                accessibilityRole="button"
                accessibilityLabel="Mes siguiente"
              >
                <FontAwesome name="angle-right" size={20} color={C.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.calendarGrid}>
              {weekDays.map((day, index) => (
                <Text key={`weekday-${index}`} style={styles.weekDay}>{day}</Text>
              ))}
              {calendarCells.map((dayNumber, index) => {
                if (dayNumber === null) return <View key={`empty-${index}`} style={styles.calendarCell} />;
                const selectedDate = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), dayNumber);
                const disabled = selectedDate < today;
                return (
                  <TouchableOpacity
                    key={`day-${dayNumber}`}
                    style={[styles.calendarCell, styles.calendarDay, disabled && styles.disabledCalendarDay]}
                    onPress={() => selectScheduleDate(selectedDate)}
                    disabled={disabled}
                    accessibilityRole="button"
                    accessibilityLabel={`Agregar ${dayNumber} de ${monthNames[calendarMonth.getMonth()]}`}
                  >
                    <Text style={[styles.calendarDayText, disabled && styles.disabledCalendarDayText]}>
                      {dayNumber}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* <Text style={styles.calendarHint}>Selecciona un día; después podrás agregar sus horas.</Text> */}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}


