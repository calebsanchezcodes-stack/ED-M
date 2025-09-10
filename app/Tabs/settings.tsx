import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  User, 
  Building, 
  Bell, 
  Shield, 
  HelpCircle, 
  Info, 
  ChevronRight,
  Phone,
  Mail,
  MapPin
} from 'lucide-react-native';

const settingSections = [
  {
    title: 'Información del Taller',
    items: [
      {
        id: 'workshop-info',
        title: 'ED&M - Mecánica en General',
        subtitle: 'Información del taller',
        icon: <Building size={24} color="#1e40af" />,
      },
      {
        id: 'mechanic-info',
        title: 'Alfredo Minjares',
        subtitle: 'Mecánico principal',
        icon: <User size={24} color="#1e40af" />,
      },
    ],
  },
  {
    title: 'Contacto',
    items: [
      {
        id: 'phone',
        title: '(656) 223-3295',
        subtitle: 'Teléfono principal',
        icon: <Phone size={24} color="#10b981" />,
      },
      {
        id: 'email',
        title: 'minjaresporras@yahoo.com.mx',
        subtitle: 'Correo electrónico',
        icon: <Mail size={24} color="#10b981" />,
      },
      {
        id: 'address',
        title: 'Perla 6580 Libertad, Ciudad Juárez',
        subtitle: 'Dirección del taller',
        icon: <MapPin size={24} color="#10b981" />,
      },
    ],
  },
  {
    title: 'Configuración',
    items: [
      {
        id: 'notifications',
        title: 'Notificaciones',
        subtitle: 'Recordatorios y alertas',
        icon: <Bell size={24} color="#f59e0b" />,
      },
      {
        id: 'security',
        title: 'Seguridad',
        subtitle: 'Contraseñas y permisos',
        icon: <Shield size={24} color="#f59e0b" />,
      },
    ],
  },
  {
    title: 'Soporte',
    items: [
      {
        id: 'help',
        title: 'Ayuda',
        subtitle: 'Preguntas frecuentes y tutoriales',
        icon: <HelpCircle size={24} color="#6b7280" />,
      },
      {
        id: 'about',
        title: 'Acerca de',
        subtitle: 'Versión 1.0.0',
        icon: <Info size={24} color="#6b7280" />,
      },
    ],
  },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Configuración</Text>
        <Text style={styles.headerSubtitle}>Gestiona tu taller y preferencias</Text>
      </View>

      {/* Settings List */}
      <ScrollView style={styles.settingsList} showsVerticalScrollIndicator={false}>
        {settingSections.map((section, sectionIndex) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingItem,
                    itemIndex === section.items.length - 1 && styles.settingItemLast,
                  ]}
                  onPress={() => console.log('Setting pressed:', item.id)}
                >
                  <View style={styles.settingItemLeft}>
                    <View style={styles.settingIcon}>
                      {item.icon}
                    </View>
                    <View style={styles.settingInfo}>
                      <Text style={styles.settingTitle}>{item.title}</Text>
                      {item.subtitle && (
                        <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                      )}
                    </View>
                  </View>
                  <ChevronRight size={20} color="#d1d5db" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoTitle}>Sistema de Gestión ED&M</Text>
          <Text style={styles.appInfoText}>
            Desarrollado para la gestión integral de talleres mecánicos
          </Text>
          <Text style={styles.appInfoVersion}>Versión 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  settingsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sectionContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  appInfoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  appInfoText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 20,
  },
  appInfoVersion: {
    fontSize: 12,
    color: '#9ca3af',
  },
});