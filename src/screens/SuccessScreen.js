// PANTALLA 09: RESULTADO DE RESERVA.
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import styles from '../styles/SuccessScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { PrimaryButton, C } from '../components/UI';
import { APPOINTMENT_DURATION_MINUTES } from '../data/appointmentTimes';

export default function SuccessScreen({ appointment, go }) {
  const canceled = appointment?.status === 'CANCELADA';

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.successIcon}>
        <FontAwesome name={canceled ? 'calendar-times-o' : 'check'} size={31} color={canceled ? '#B45309' : C.green} />
      </View>
      <Text style={styles.title}>{canceled ? 'Cita actualizada' : '¡Cita confirmada!'}</Text>
      <Text style={styles.subtitle}>
        {canceled ? 'El estado de tu cita fue actualizado.' : 'Tu reserva se registró correctamente.'}
      </Text>

      <View style={styles.appointmentCard}>
        <View style={styles.cardHeading}>
          <View style={styles.doctorIcon}>
            <FontAwesome name="user-md" size={19} color={C.primary} />
          </View>
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{appointment?.doctor || 'Médico'}</Text>
            <Text style={styles.specialty}>{appointment?.specialty || 'Especialidad'}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <FontAwesome name="calendar" size={14} color={C.primary} />
          <Text style={styles.detailText}>{appointment?.date || 'Fecha pendiente'}</Text>
        </View>
        <View style={styles.detailRow}>
          <FontAwesome name="clock-o" size={15} color={C.primary} />
          <Text style={styles.detailText}>{appointment?.time || 'Hora pendiente'}</Text>
        </View>
        <View style={styles.detailRow}>
          <FontAwesome name="hourglass-half" size={14} color={C.primary} />
          <Text style={styles.detailText}>
            {appointment?.durationMinutes || APPOINTMENT_DURATION_MINUTES} minutos
          </Text>
        </View>
        <View style={[styles.statusBadge, canceled && styles.canceledBadge]}>
          <View style={[styles.statusDot, canceled && styles.canceledDot]} />
          <Text style={[styles.statusText, canceled && styles.canceledText]}>
            {appointment?.status || 'CONFIRMADA'}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <PrimaryButton title="Ver mis citas" onPress={() => go('Mis citas')} />
        <PrimaryButton title="Volver al inicio" secondary onPress={() => go('Inicio')} />
      </View>
    </ScrollView>
  );
}


