// PANEL DEL MÉDICO: agenda y actualización del estado de citas.
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/DoctorScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { C } from '../components/UI';

const appointmentStatuses = {
  CONFIRMADA: { label: 'Confirmada', color: C.green, backgroundColor: '#E8F7EF' },
  CANCELADA: { label: 'Cancelada', color: '#B45309', backgroundColor: '#FFF4E5' },
  ATENDIDA: { label: 'Atendida', color: C.primary, backgroundColor: '#EAF3FF' }
};

export default function DoctorScreen({
  appointments,
  loggedDoctorId,
  loggedDoctorName,
  loggedDoctorSpecialty,
  updateAppointmentStatus
}) {
  const agenda = appointments.filter(item =>
    String(item.doctorId) === String(loggedDoctorId)
  );
  const scheduledCount = agenda.filter(item => item.status === 'CONFIRMADA').length;
  const completedCount = agenda.filter(item => item.status === 'ATENDIDA').length;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.heroText}>
            <Text style={styles.eyebrow}>PANEL DEL MÉDICO</Text>
            <Text style={styles.heroTitle}>Agenda médica</Text>
            <Text style={styles.doctorName}>{loggedDoctorName}</Text>
          </View>
          <View style={styles.heroIcon}>
            <FontAwesome name="stethoscope" size={25} color={C.white} />
          </View>
        </View>
        <View style={styles.specialtyBadge}>
          <FontAwesome name="heart" size={12} color={C.white} />
          <Text style={styles.specialtyText}>{loggedDoctorSpecialty}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, styles.scheduledIcon]}>
              <FontAwesome name="calendar" size={15} color={C.primary} />
            </View>
            <Text style={styles.statValue}>{scheduledCount}</Text>
            <Text style={styles.statLabel}>Programadas</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, styles.completedIcon]}>
              <FontAwesome name="check" size={15} color={C.green} />
            </View>
            <Text style={styles.statValue}>{completedCount}</Text>
            <Text style={styles.statLabel}>Atendidas</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Citas de tu agenda</Text>
            <Text style={styles.sectionSubtitle}>Consulta y actualiza cada cita</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{agenda.length}</Text>
          </View>
        </View>

        {agenda.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <FontAwesome name="calendar-o" size={23} color={C.primary} />
            </View>
            <Text style={styles.emptyTitle}>Tu agenda está libre</Text>
            <Text style={styles.emptyText}>Cuando un paciente reserve contigo, la cita aparecerá aquí.</Text>
          </View>
        ) : agenda.map(item => {
          const status = appointmentStatuses[item.status] || {
            label: item.status,
            color: C.muted,
            backgroundColor: C.background
          };

          return (
            <View key={item.id} style={styles.appointmentCard}>
              <View style={styles.appointmentHeader}>
                <View style={styles.patientInfo}>
                  <View style={styles.patientIcon}>
                    <FontAwesome name="user" size={16} color={C.primary} />
                  </View>
                  <View style={styles.patientText}>
                    <Text style={styles.patientName} numberOfLines={1}>
                      {item.patient || 'Paciente'}
                    </Text>
                    <Text style={styles.appointmentSpecialty}>{item.specialty}</Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: status.backgroundColor }]}>
                  <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  <FontAwesome name="calendar" size={14} color={C.muted} />
                  <Text style={styles.detailText}>{item.date}</Text>
                </View>
                <View style={styles.detailItem}>
                  <FontAwesome name="clock-o" size={15} color={C.muted} />
                  <Text style={styles.detailText}>{item.time}</Text>
                </View>
              </View>

              {item.status === 'CONFIRMADA' && (
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.completeButton}
                    onPress={() => updateAppointmentStatus(item.id, 'ATENDIDA')}
                    activeOpacity={0.8}
                  >
                    <FontAwesome name="check" size={14} color={C.white} />
                    <Text style={styles.completeButtonText}>Marcar atendida</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => updateAppointmentStatus(item.id, 'CANCELADA')}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.cancelButtonText}>Cancelar</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}


