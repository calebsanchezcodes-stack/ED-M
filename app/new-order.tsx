import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Switch,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { 
  Save, 
  X, 
  User, 
  Car, 
  FileText, 
  Wrench,
  Gauge,
  Droplets,
  CheckCircle
} from 'lucide-react-native';

interface ServiceOrder {
  folioNumber: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: string;
  vehicleColor: string;
  vehiclePlates: string;
  vehicleSerial: string;
  vehicleMileage: string;
  entryDate: string;
  exitDate: string;
  workToPerform: string;
  observations: string;
  arrivedWithCrane: boolean;
  fuelLevel: number;
  inventoryChecked: string[];
}

const inventoryItems = [
  'Gato',
  'Herramientas',
  'Triángulos',
  'Tapetes',
  'Llanta refacción',
  'Extintor',
  'Antena',
  'Emblemas',
  'Tapones de rueda',
  'Cables',
  'Estéreo',
  'Encendedor',
];

export default function NewOrderScreen() {
  const insets = useSafeAreaInsets();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState<ServiceOrder>({
    folioNumber: `EDM-${String(Date.now()).slice(-3)}`,
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleYear: '',
    vehicleColor: '',
    vehiclePlates: '',
    vehicleSerial: '',
    vehicleMileage: '',
    entryDate: new Date().toISOString().split('T')[0],
    exitDate: '',
    workToPerform: '',
    observations: '',
    arrivedWithCrane: false,
    fuelLevel: 50,
    inventoryChecked: [],
  });

  const updateField = (field: keyof ServiceOrder, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInventoryItem = (item: string) => {
    setFormData(prev => ({
      ...prev,
      inventoryChecked: prev.inventoryChecked.includes(item)
        ? prev.inventoryChecked.filter(i => i !== item)
        : [...prev.inventoryChecked, item]
    }));
  };

  const handleSave = () => {
    if (!formData.clientName || !formData.vehicleBrand || !formData.vehicleModel) {
      console.log('Error: Por favor completa los campos obligatorios');
      return;
    }

    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Stack.Screen 
        options={{
          title: 'Nueva Orden de Servicio',
          headerShown: true,
          headerStyle: { backgroundColor: '#ffffff' },
          headerTitleStyle: { color: '#1e40af', fontWeight: 'bold' },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <X size={24} color="#6b7280" />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
              <Save size={20} color="#ffffff" />
              <Text style={styles.saveButtonText}>Guardar</Text>
            </TouchableOpacity>
          ),
        }}
      />
      
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        {/* Header Info */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FileText size={24} color="#1e40af" />
            <Text style={styles.sectionTitle}>Información General</Text>
          </View>
          
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Número de Folio</Text>
              <TextInput
                style={[styles.input, styles.inputDisabled]}
                value={formData.folioNumber}
                editable={false}
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Fecha de Ingreso *</Text>
              <TextInput
                style={styles.input}
                value={formData.entryDate}
                onChangeText={(value) => updateField('entryDate', value)}
                placeholder="YYYY-MM-DD"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Fecha de Salida</Text>
            <TextInput
              style={styles.input}
              value={formData.exitDate}
              onChangeText={(value) => updateField('exitDate', value)}
              placeholder="YYYY-MM-DD"
            />
          </View>
        </View>

        {/* Client Data */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <User size={24} color="#10b981" />
            <Text style={styles.sectionTitle}>Datos del Cliente</Text>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre *</Text>
            <TextInput
              style={styles.input}
              value={formData.clientName}
              onChangeText={(value) => updateField('clientName', value)}
              placeholder="Nombre completo del cliente"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Teléfono *</Text>
            <TextInput
              style={styles.input}
              value={formData.clientPhone}
              onChangeText={(value) => updateField('clientPhone', value)}
              placeholder="(656) 123-4567"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={formData.clientEmail}
              onChangeText={(value) => updateField('clientEmail', value)}
              placeholder="cliente@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Vehicle Data */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Car size={24} color="#f59e0b" />
            <Text style={styles.sectionTitle}>Datos del Vehículo</Text>
          </View>
          
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Marca *</Text>
              <TextInput
                style={styles.input}
                value={formData.vehicleBrand}
                onChangeText={(value) => updateField('vehicleBrand', value)}
                placeholder="Toyota, Honda, etc."
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Modelo *</Text>
              <TextInput
                style={styles.input}
                value={formData.vehicleModel}
                onChangeText={(value) => updateField('vehicleModel', value)}
                placeholder="Corolla, Civic, etc."
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Año</Text>
              <TextInput
                style={styles.input}
                value={formData.vehicleYear}
                onChangeText={(value) => updateField('vehicleYear', value)}
                placeholder="2020"
                keyboardType="numeric"
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Color</Text>
              <TextInput
                style={styles.input}
                value={formData.vehicleColor}
                onChangeText={(value) => updateField('vehicleColor', value)}
                placeholder="Blanco, Azul, etc."
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Placas</Text>
              <TextInput
                style={styles.input}
                value={formData.vehiclePlates}
                onChangeText={(value) => updateField('vehiclePlates', value)}
                placeholder="ABC-123"
                autoCapitalize="characters"
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Kilometraje</Text>
              <TextInput
                style={styles.input}
                value={formData.vehicleMileage}
                onChangeText={(value) => updateField('vehicleMileage', value)}
                placeholder="45000"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Número de Serie</Text>
            <TextInput
              style={styles.input}
              value={formData.vehicleSerial}
              onChangeText={(value) => updateField('vehicleSerial', value)}
              placeholder="1HGBH41JXMN109186"
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.label}>Ingreso en grúa</Text>
            <Switch
              value={formData.arrivedWithCrane}
              onValueChange={(value) => updateField('arrivedWithCrane', value)}
              trackColor={{ false: '#f3f4f6', true: '#1e40af' }}
              thumbColor={formData.arrivedWithCrane ? '#ffffff' : '#ffffff'}
            />
          </View>
        </View>

        {/* Work Description */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Wrench size={24} color="#ef4444" />
            <Text style={styles.sectionTitle}>Trabajo a Realizar</Text>
          </View>
          
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.workToPerform}
            onChangeText={(value) => updateField('workToPerform', value)}
            placeholder="Describe el trabajo a realizar..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Observations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FileText size={24} color="#6b7280" />
            <Text style={styles.sectionTitle}>Observaciones</Text>
          </View>
          
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.observations}
            onChangeText={(value) => updateField('observations', value)}
            placeholder="Observaciones adicionales..."
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Fuel Level */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Droplets size={24} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Nivel de Combustible</Text>
          </View>
          
          <View style={styles.fuelContainer}>
            <View style={styles.fuelGauge}>
              <View style={styles.fuelGaugeBackground}>
                <View 
                  style={[
                    styles.fuelGaugeFill,
                    { width: `${formData.fuelLevel}%` }
                  ]} 
                />
              </View>
              <Text style={styles.fuelText}>{formData.fuelLevel}%</Text>
            </View>
            <View style={styles.fuelControls}>
              <TouchableOpacity
                style={styles.fuelButton}
                onPress={() => updateField('fuelLevel', Math.max(0, formData.fuelLevel - 10))}
              >
                <Text style={styles.fuelButtonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.fuelButton}
                onPress={() => updateField('fuelLevel', Math.min(100, formData.fuelLevel + 10))}
              >
                <Text style={styles.fuelButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Inventory Checklist */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Gauge size={24} color="#8b5cf6" />
            <Text style={styles.sectionTitle}>Inventario</Text>
          </View>
          
          <View style={styles.inventoryGrid}>
            {inventoryItems.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.inventoryItem,
                  formData.inventoryChecked.includes(item) && styles.inventoryItemChecked
                ]}
                onPress={() => toggleInventoryItem(item)}
              >
                <Text style={[
                  styles.inventoryItemText,
                  formData.inventoryChecked.includes(item) && styles.inventoryItemTextChecked
                ]}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={handleSuccessClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <CheckCircle size={48} color="#10b981" />
            <Text style={styles.modalTitle}>Orden Guardada</Text>
            <Text style={styles.modalMessage}>
              La orden {formData.folioNumber} ha sido creada exitosamente
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={handleSuccessClose}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  headerButton: {
    padding: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e40af',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    marginLeft: 6,
  },
  form: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginLeft: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#374151',
    backgroundColor: '#ffffff',
  },
  inputDisabled: {
    backgroundColor: '#f9fafb',
    color: '#6b7280',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  fuelContainer: {
    alignItems: 'center',
  },
  fuelGauge: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  fuelGaugeBackground: {
    width: '100%',
    height: 20,
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 8,
  },
  fuelGaugeFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 10,
  },
  fuelText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
  fuelControls: {
    flexDirection: 'row',
    gap: 16,
  },
  fuelButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e40af',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fuelButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  inventoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  inventoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  inventoryItemChecked: {
    backgroundColor: '#1e40af',
    borderColor: '#1e40af',
  },
  inventoryItemText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  inventoryItemTextChecked: {
    color: '#ffffff',
  },
  bottomPadding: {
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginHorizontal: 40,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  modalButton: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  modalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});