// PANEL DEL ADMINISTRADOR: gestión persistida mediante la API.
import React, { useState } from 'react';
import {
  Alert,
  Keyboard,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import styles from '../styles/AdminScreen.styles';
import { FontAwesome } from '@expo/vector-icons';
import { C } from '../components/UI';
import SpecialtyIcon from '../components/SpecialtyIcon';

const EMPTY_FORM = {
  name: '',
  surname: '',
  document: '',
  email: '',
  password: '',
  specialty: ''
};

export default function AdminScreen({
  doctors,
  specialties,
  appointments,
  recentActivity = [],
  view = 'Administración',
  addDoctor,
  updateDoctor,
  removeDoctor,
  addSpecialty,
  updateSpecialty,
  removeSpecialty,
  openDoctorSchedule,
  go
}) {
  const [modalVisible, setModalVisible] = useState(false);
  const [specialtyPickerVisible, setSpecialtyPickerVisible] = useState(false);
  const [doctorFilterVisible, setDoctorFilterVisible] = useState(false);
  const [doctorSearch, setDoctorSearch] = useState('');
  const [doctorSpecialtyFilter, setDoctorSpecialtyFilter] = useState('');
  const [formType, setFormType] = useState('doctor');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const isDashboard = view === 'Administración';
  const viewingActivity = view === 'Actividad reciente';
  const viewingDoctors = view === 'Médicos administrados';
  const viewingSpecialties = view === 'Especialidades administradas';
  const viewingSchedules = view === 'Horarios administrados';
  const doctorSpecialties = Array.from(new Set(doctors.map(item => item.specialty).filter(Boolean)));
  const searchTerm = doctorSearch.trim().toLowerCase();
  const filteredDoctors = doctors.filter(item =>
    (!searchTerm || `${item.name} ${item.specialty}`.toLowerCase().includes(searchTerm)) &&
    (!doctorSpecialtyFilter || item.specialty === doctorSpecialtyFilter)
  );

  const openForm = (type, item) => {
    setFormType(type);
    setEditingId(item?.index ?? item?.id ?? null);
    setSpecialtyPickerVisible(false);
    setForm(item ? {
      ...EMPTY_FORM,
      ...item,
      name: item.firstName ?? item.name,
      surname: item.surname ?? ''
    } : { ...EMPTY_FORM });
    setModalVisible(true);
  };

  const saveForm = () => {
    const name = form.name.trim();
    if (!name) {
      Alert.alert('Falta el nombre', 'Escribe un nombre antes de guardar.');
      return;
    }

    if (formType === 'doctor') {
      const surname = form.surname.trim();
      if (!surname) {
        Alert.alert('Falta el apellido', 'Escribe los apellidos del médico antes de guardar.');
        return;
      }
      if (!specialties.some(item => item.name === form.specialty.trim())) {
        Alert.alert('Falta la especialidad', 'Selecciona una especialidad de la lista.');
        return;
      }
      if (editingId === null && (!form.document.trim() || !form.email.trim() || !form.password)) {
        Alert.alert('Datos incompletos', 'Para registrar al médico, completa su documento, correo y contraseña inicial.');
        return;
      }
      const doctorData = {
        name: `${name} ${surname}`,
        firstName: name,
        surname,
        document: form.document.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        specialty: form.specialty.trim()
      };
      if (editingId !== null) updateDoctor(editingId, doctorData);
      else addDoctor(doctorData);
    } else {
      const specialtyData = { name };
      if (editingId !== null) updateSpecialty(editingId, specialtyData);
      else addSpecialty(specialtyData);
    }
    setModalVisible(false);
  };

  const confirmDelete = (type, item) => {
    const isDoctor = type === 'doctor';
    const label = item.name;
    Alert.alert(
      isDoctor ? 'Eliminar médico' : 'Eliminar especialidad',
      `¿Deseas eliminar "${label}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            if (isDoctor) removeDoctor(item.id);
            else removeSpecialty(item.id);
          }
        }
      ]
    );
  };

  const renderActions = (type, item) => {
    const label = item.name || item.slot;
    return (
      <View style={styles.actions}>
        <TouchableOpacity
          accessibilityLabel={`Editar ${label}`}
          style={[styles.iconButton, styles.editButton]}
          onPress={() => openForm(type, item)}
        >
          <FontAwesome name="pencil" size={16} color="#1769C2" />
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityLabel={`Eliminar ${label}`}
          style={[styles.iconButton, styles.deleteButton]}
          onPress={() => confirmDelete(type, item)}
        >
          <FontAwesome name="trash" size={16} color="#C34747" />
        </TouchableOpacity>
      </View>
    );
  };

  const renderField = (key, label, placeholder, icon, multiline = false, secureTextEntry = false) => (
    <View style={styles.formField} key={key}>
      <View style={styles.formLabelRow}>
        <FontAwesome name={icon} size={14} color="#1769C2" />
        <Text style={styles.formLabel}>{label}</Text>
      </View>
      <TextInput
        value={form[key]}
        onChangeText={value => setForm(current => ({ ...current, [key]: value }))}
        placeholder={placeholder}
        placeholderTextColor="#8A99A8"
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        style={[styles.formInput, multiline && styles.multilineInput]}
      />
    </View>
  );

  const renderSpecialtyPicker = () => (
    <View style={styles.formField}>
      <View style={styles.formLabelRow}>
        <FontAwesome name="stethoscope" size={14} color="#1769C2" />
        <Text style={styles.formLabel}>Especialidad</Text>
      </View>
      <TouchableOpacity
        style={styles.specialtySelector}
        onPress={() => {
          Keyboard.dismiss();
          setSpecialtyPickerVisible(current => !current);
        }}
        disabled={specialties.length === 0}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Seleccionar especialidad"
        accessibilityState={{ expanded: specialtyPickerVisible, disabled: specialties.length === 0 }}
      >
        <Text style={[
          styles.specialtySelectorText,
          !form.specialty && styles.specialtySelectorPlaceholder
        ]}>
          {form.specialty || (specialties.length ? 'Selecciona una especialidad' : 'No hay especialidades')}
        </Text>
        <FontAwesome
          name={specialtyPickerVisible ? 'angle-up' : 'angle-down'}
          size={18}
          color="#63758A"
        />
      </TouchableOpacity>
      {specialtyPickerVisible && (
        <View style={styles.specialtyOptions}>
          {specialties.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.specialtyOption,
                form.specialty === item.name && styles.selectedSpecialtyOption
              ]}
              onPress={() => {
                setForm(current => ({ ...current, specialty: item.name }));
                setSpecialtyPickerVisible(false);
              }}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{ selected: form.specialty === item.name }}
            >
              <Text style={styles.specialtyOptionText}>{item.name}</Text>
              {form.specialty === item.name && <FontAwesome name="check" size={14} color="#1769C2" />}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        {!isDashboard && (
          <TouchableOpacity
            style={styles.backToDashboard}
            onPress={() => go('Administración')}
            accessibilityRole="button"
            accessibilityLabel="Volver al panel de administración"
          >
            <FontAwesome name="arrow-left" size={15} color="#FFFFFF" />
            <Text style={styles.backToDashboardText}>Panel principal</Text>
          </TouchableOpacity>
        )}
        <View style={styles.heroIcon}>
          <FontAwesome
            name={isDashboard ? 'dashboard' : viewingActivity ? 'clock-o' : viewingDoctors ? 'user-md' : viewingSpecialties ? 'stethoscope' : 'calendar'}
            size={23}
            color="#FFFFFF"
          />
        </View>
        <Text style={styles.heroTitle}>
          {isDashboard
            ? '¡Hola, Administrador!'
            : viewingActivity
              ? 'Actividad reciente'
              : viewingDoctors
              ? 'Médicos registrados'
              : viewingSpecialties
                ? 'Especialidades'
                : 'Horarios por médico'}
        </Text>
        <Text style={styles.heroSubtitle}>
          {isDashboard
            ? 'Gestiona fácilmente MediCitas'
            : viewingActivity
              ? 'Movimientos registrados en esta sesión'
              : viewingDoctors
              ? 'Consulta y administra los médicos del sistema'
              : viewingSpecialties
                ? 'Administra las especialidades disponibles'
                : 'Elige un médico para gestionar su agenda'}
        </Text>
      </View>

      {isDashboard && (
        <View style={styles.statsRow}>
          <StatCard icon="user-md" label="Médicos" value={doctors.length} />
          <StatCard icon="stethoscope" label="Especialidades" value={specialties.length} />
          <StatCard
            icon="calendar-check-o"
            label="Citas activas"
            value={appointments.filter(item => item.status === 'CONFIRMADA').length}
          />
        </View>
      )}

      {isDashboard && (
        <View style={styles.actionsSection}>
          <Text style={styles.dashboardSectionTitle}>Acciones principales</Text>
          <View style={styles.actionsGrid}>
            <ActionCard
              icon="user-md"
              title="Médicos"
              onPress={() => go('Médicos administrados')}
            />
            <ActionCard
              icon="stethoscope"
              title="Especialidades"
              onPress={() => go('Especialidades administradas')}
            />
            <ActionCard
              icon="calendar"
              title="Horarios"
              onPress={() => go('Horarios administrados')}
            />
            <ActionCard
              icon="calendar-check-o"
              title="Administrar citas"
              onPress={() => go('Citas registradas')}
            />
          </View>
        </View>
      )}

      {isDashboard && (
        <ActivityPanel
          activities={recentActivity.slice(0, 3)}
          onViewMore={() => go('Actividad reciente')}
        />
      )}

      {viewingActivity && (
        <Section title="Movimientos recientes" icon="clock-o">
          {recentActivity.length > 0
            ? recentActivity.map(item => <ActivityRow key={item.id} activity={item} />)
            : <EmptyMessage text="Todavía no hay actividad registrada." />}
        </Section>
      )}

      {viewingDoctors && (
        <Section
          title="Médicos registrados"
          icon="user-md"
          actionLabel="Agregar"
          onAction={() => openForm('doctor')}
        >
          <View style={styles.doctorTools}>
            <View style={styles.doctorSearch}>
              <FontAwesome name="search" size={15} color="#718196" />
              <TextInput
                value={doctorSearch}
                onChangeText={setDoctorSearch}
                placeholder="Buscar médico..."
                placeholderTextColor="#8A99A8"
                style={styles.doctorSearchInput}
                accessibilityLabel="Buscar médico"
              />
              {!!doctorSearch && (
                <TouchableOpacity
                  onPress={() => setDoctorSearch('')}
                  accessibilityRole="button"
                  accessibilityLabel="Limpiar búsqueda"
                >
                  <FontAwesome name="times-circle" size={16} color="#8A99A8" />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.doctorFilter}>
              <TouchableOpacity
                style={styles.doctorFilterButton}
                onPress={() => setDoctorFilterVisible(current => !current)}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Filtrar médicos por especialidad"
                accessibilityState={{ expanded: doctorFilterVisible }}
              >
                <FontAwesome name="stethoscope" size={14} color="#1769C2" />
                <Text style={styles.doctorFilterText} numberOfLines={1}>
                  {doctorSpecialtyFilter || 'Todas las especialidades'}
                </Text>
                <FontAwesome name={doctorFilterVisible ? 'angle-up' : 'angle-down'} size={15} color="#63758A" />
              </TouchableOpacity>
              {doctorFilterVisible && (
                <View style={styles.doctorFilterOptions}>
                  {['', ...doctorSpecialties].map(specialtyName => (
                    <TouchableOpacity
                      key={specialtyName || 'all-specialties'}
                      style={styles.doctorFilterOption}
                      onPress={() => {
                        setDoctorSpecialtyFilter(specialtyName);
                        setDoctorFilterVisible(false);
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ selected: doctorSpecialtyFilter === specialtyName }}
                    >
                      <Text style={styles.doctorFilterText}>
                        {specialtyName || 'Todas las especialidades'}
                      </Text>
                      {doctorSpecialtyFilter === specialtyName && (
                        <FontAwesome name="check" size={13} color="#1769C2" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
          <Text style={styles.doctorResultCount}>
            {filteredDoctors.length} {filteredDoctors.length === 1 ? 'médico' : 'médicos'}
          </Text>
          {filteredDoctors.map(item => (
            <View key={item.id} style={styles.doctorCard}>
              <View style={styles.doctorAvatar}>
                <FontAwesome name="user-md" size={20} color="#1769C2" />
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.rowTitle}>{item.name}</Text>
                <View style={styles.doctorSpecialtyRow}>
                  <FontAwesome name="stethoscope" size={11} color="#1769C2" />
                  <Text style={styles.rowSubtitle}>{item.specialty}</Text>
                </View>
                <Text style={styles.doctorExperience}>Cuenta registrada</Text>
              </View>
              {renderActions('doctor', item)}
            </View>
          ))}
          {filteredDoctors.length === 0 && (
            <EmptyMessage
              text={doctors.length === 0
                ? 'Aún no hay médicos registrados.'
                : 'No hay médicos que coincidan con la búsqueda o especialidad.'}
            />
          )}
        </Section>
      )}

      {viewingSpecialties && <Section
        title="Especialidades"
        icon="stethoscope"
        actionLabel="Agregar"
        onAction={() => openForm('specialty')}
      >
        {specialties.map(item => (
          <View key={item.id} style={styles.listRow}>
            <View style={styles.avatar}>
            <SpecialtyIcon name={item.name} />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSubtitle} numberOfLines={2}>Disponible para atención médica</Text>
            </View>
            {renderActions('specialty', item)}
          </View>
        ))}
        {specialties.length === 0 && <EmptyMessage text="Aún no hay especialidades registradas." />}
      </Section>}

      {viewingSchedules && <Section
        title="Horarios por médico"
        icon="calendar"
      >
        {doctors.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.scheduleDoctorRow}
            onPress={() => openDoctorSchedule(item.id)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`Gestionar fecha y horario de ${item.name}`}
          >
            <View style={styles.avatar}>
              <FontAwesome name="user-md" size={18} color="#1769C2" />
            </View>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSubtitle}>{item.specialty} · Gestionar fecha y hora</Text>
            </View>
            <FontAwesome name="angle-right" size={22} color="#63758A" />
          </TouchableOpacity>
        ))}
        {doctors.length === 0 && <EmptyMessage text="Registra un médico antes de configurar horarios." />}
      </Section>}

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingId !== null ? 'Editar' : 'Agregar'} {
                  formType === 'doctor' ? 'médico' : 'especialidad'
                }
              </Text>
              <TouchableOpacity accessibilityLabel="Cerrar" onPress={() => setModalVisible(false)}>
                <FontAwesome name="times" size={20} color={C.muted} />
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              <>
              {renderField(
                'name',
                formType === 'doctor' ? 'Nombres del médico' : 'Nombre de la especialidad',
                'Escribe el nombre',
                formType === 'doctor' ? 'user-md' : 'stethoscope'
              )}
              {formType === 'doctor' ? (
                <>
                  {renderField('surname', 'Apellidos del médico', 'Escribe los apellidos', 'user')}
                  {editingId === null && (
                    <>
                      {renderField('document', 'Documento', 'Número de documento', 'id-card')}
                      {renderField('email', 'Correo', 'correo@ejemplo.com', 'envelope-o')}
                      {renderField('password', 'Contraseña inicial', 'Contraseña para la cuenta', 'lock', false, true)}
                    </>
                  )}
                  {renderSpecialtyPicker()}
                </>
              ) : null}
              </>
            </ScrollView>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={saveForm}>
                <FontAwesome name="check" size={14} color="white" />
                <Text style={styles.saveButtonText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <View style={styles.statCard}>
      <FontAwesome name={icon} size={19} color="#1769C2" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Section({ title, icon, actionLabel, onAction, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleWrap}>
          <FontAwesome name={icon} size={17} color="#1769C2" />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        {actionLabel && (
          <TouchableOpacity style={styles.addButton} onPress={onAction}>
            <FontAwesome name="plus" size={12} color="#FFFFFF" />
            <Text style={styles.addButtonText}>{actionLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>
  );
}

function ActionCard({ icon, title, onPress }) {
  return (
    <TouchableOpacity style={styles.actionCard} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.actionIcon}>
        <FontAwesome name={icon} size={19} color="#1769C2" />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
      <FontAwesome name="angle-right" size={16} color="#63758A" />
    </TouchableOpacity>
  );
}

function ActivityPanel({ activities, onViewMore }) {
  return (
    <View style={styles.activityPanel}>
      <View style={styles.activityHeader}>
        <View style={styles.activityHeading}>
          <FontAwesome name="clock-o" size={17} color="#1769C2" />
          <Text style={styles.activityHeadingText}>Actividad de esta sesión</Text>
        </View>
        <TouchableOpacity
          style={styles.activityMoreButton}
          onPress={onViewMore}
          accessibilityRole="button"
          accessibilityLabel="Ver toda la actividad reciente"
        >
          <Text style={styles.activityMoreText}>Ver más</Text>
          <FontAwesome name="angle-right" size={16} color="#1769C2" />
        </TouchableOpacity>
      </View>
      {activities.length > 0
        ? activities.map(activity => <ActivityRow key={activity.id} activity={activity} />)
        : <EmptyMessage text="Todavía no hay actividad registrada." />}
    </View>
  );
}

function ActivityRow({ activity }) {
  const iconByType = {
    appointment: 'calendar',
    doctor: 'user-md',
    schedule: 'clock-o',
    specialty: 'stethoscope',
    user: 'user'
  };

  return (
    <View style={styles.activityRow}>
      <View style={styles.activityIcon}>
        <FontAwesome name={iconByType[activity.type] || 'bell'} size={15} color="#1769C2" />
      </View>
      <View style={styles.activityCopy}>
        <Text style={styles.activityTitle} numberOfLines={1}>{activity.title}</Text>
        <Text style={styles.activityDetail} numberOfLines={1}>{activity.detail}</Text>
      </View>
      <Text style={styles.activityTime}>{formatActivityTime(activity.createdAt)}</Text>
    </View>
  );
}

function formatActivityTime(timestamp) {
  const minutes = Math.floor(Math.max(0, Date.now() - timestamp) / 60000);
  if (minutes < 1) return 'Ahora';
  if (minutes < 60) return `Hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Hace ${hours} h`;
  return `Hace ${Math.floor(hours / 24)} d`;
}

function EmptyMessage({ text }) {
  return <Text style={styles.emptyText}>{text}</Text>;
}


