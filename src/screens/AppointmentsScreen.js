// PANTALLA 10: LISTA DE CITAS Y CANCELACIÓN.
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/AppointmentsScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { Header, PrimaryButton, C } from '../components/UI';

function AppointmentCard({ item, onCancel, history = false }) {
  const canceled = item.status === 'CANCELADA';
  const completed = item.status === 'ATENDIDA';
  const statusColor = canceled ? '#B45309' : completed ? C.primary : C.green;
  const statusBackground = canceled ? '#FFF4E5' : completed ? C.pale : '#E8F7EF';

  return (
    <View style={styles.appointmentCard}>
      <View style={styles.cardHeader}>
        <View style={styles.doctorIcon}>
          <FontAwesome name="user-md" size={18} color={C.primary} />
        </View>
        <View style={styles.doctorInfo}>
          <Text style={styles.doctorName}>{item.doctor}</Text>
          <Text style={styles.specialty}>{item.specialty}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusBackground }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {canceled ? 'Cancelada' : completed ? 'Atendida' : 'Confirmada'}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <FontAwesome name="calendar" size={14} color={C.muted} />
          <Text style={styles.detailText}>{item.date}</Text>
        </View>
        <View style={styles.detailItem}>
          <FontAwesome name="clock-o" size={15} color={C.muted} />
          <Text style={styles.detailText}>{item.time}</Text>
        </View>
      </View>

      {!history && onCancel && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => onCancel(item.id)}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`Cancelar cita con ${item.doctor}`}
        >
          <FontAwesome name="times-circle" size={15} color="#B54747" />
          <Text style={styles.cancelButtonText}>Cancelar cita</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function AppointmentsScreen({ appointments, go, cancelAppointment }) {
  const [historyVisible, setHistoryVisible] = useState(false);
  const reservedAppointments = appointments.filter(item => item.status === 'CONFIRMADA');
  const appointmentHistory = appointments.filter(item => item.status !== 'CONFIRMADA');

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header
        title="Mis citas"
        subtitle="Consulta tus reservas e historial"
        onBack={() => go('Inicio')}
      />
      <View style={styles.body}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <FontAwesome name="calendar-check-o" size={20} color={C.white} />
          </View>
          <View style={styles.summaryText}>
            <Text style={styles.summaryTitle}>Tus próximas atenciones</Text>
            <Text style={styles.summarySubtitle}>Mantén tus citas bajo control</Text>
          </View>
          <View style={styles.summaryCount}>
            <Text style={styles.summaryCountText}>{reservedAppointments.length}</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Citas reservadas</Text>
          <Text style={styles.sectionCount}>{reservedAppointments.length}</Text>
        </View>

        {reservedAppointments.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <FontAwesome name="calendar-o" size={23} color={C.primary} />
            </View>
            <Text style={styles.emptyTitle}>Aún no tienes citas</Text>
            <Text style={styles.emptyText}>Reserva con un especialista y tus citas aparecerán aquí.</Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => go('Especialidades')}
              activeOpacity={0.85}
            >
              <Text style={styles.emptyButtonText}>Buscar especialista</Text>
              <FontAwesome name="arrow-right" size={13} color={C.white} />
            </TouchableOpacity>
          </View>
        ) : reservedAppointments.map(item => (
          <AppointmentCard key={item.id} item={item} onCancel={cancelAppointment} />
        ))}

        {appointmentHistory.length > 0 && (
          <View style={styles.historySection}>
            <TouchableOpacity
              style={styles.historyToggle}
              onPress={() => setHistoryVisible(current => !current)}
              activeOpacity={0.8}
            >
              <View style={styles.historyIcon}>
                <FontAwesome name="history" size={15} color={C.primary} />
              </View>
              <Text style={styles.historyToggleText}>
                {historyVisible ? 'Ocultar historial' : 'Ver historial'}
              </Text>
              <View style={styles.historyCount}>
                <Text style={styles.historyCountText}>{appointmentHistory.length}</Text>
              </View>
              <FontAwesome name={historyVisible ? 'angle-up' : 'angle-down'} size={18} color={C.muted} />
            </TouchableOpacity>
            {historyVisible && appointmentHistory.map(item => (
              <AppointmentCard key={item.id} item={item} history />
            ))}
          </View>
        )}

        <PrimaryButton title="Reservar otra cita" onPress={() => go('Especialidades')} />
      </View>
    </ScrollView>
  );
}


