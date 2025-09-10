import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Plus, Search, Car, Calendar, Gauge, FileText } from 'lucide-react-native';

interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  plates: string;
  serialNumber?: string;
  mileage?: number;
  ownerName: string;
  lastService?: string;
  serviceCount: number;
}

const mockVehicles: Vehicle[] = [
  {
    id: '1',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2020,
    color: 'Blanco',
    plates: 'ABC-123',
    serialNumber: '1HGBH41JXMN109186',
    mileage: 45000,
    ownerName: 'Juan Pérez',
    lastService: '2025-01-08',
    serviceCount: 5,
  },
  {
    id: '2',
    brand: 'Honda',
    model: 'Civic',
    year: 2019,
    color: 'Azul',
    plates: 'XYZ-789',
    serialNumber: '2HGFC2F59KH123456',
    mileage: 62000,
    ownerName: 'María González',
    lastService: '2025-01-09',
    serviceCount: 3,
  },
  {
    id: '3',
    brand: 'Nissan',
    model: 'Sentra',
    year: 2021,
    color: 'Gris',
    plates: 'DEF-456',
    mileage: 28000,
    ownerName: 'Carlos Rodríguez',
    lastService: '2025-01-07',
    serviceCount: 2,
  },
  {
    id: '4',
    brand: 'Ford',
    model: 'Focus',
    year: 2018,
    color: 'Rojo',
    plates: 'GHI-789',
    mileage: 78000,
    ownerName: 'Ana Martínez',
    serviceCount: 7,
  },
];

export default function VehiclesScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVehicles = mockVehicles.filter(vehicle =>
    vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.plates.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Vehículos</Text>
            <Text style={styles.headerSubtitle}>{mockVehicles.length} vehículos registrados</Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Plus size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por marca, modelo, placas o propietario..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>
      </View>

      {/* Vehicles List */}
      <ScrollView style={styles.vehiclesList} showsVerticalScrollIndicator={false}>
        {filteredVehicles.map((vehicle) => (
          <TouchableOpacity key={vehicle.id} style={styles.vehicleCard}>
            <View style={styles.vehicleHeader}>
              <View style={styles.vehicleIcon}>
                <Car size={24} color="#1e40af" />
              </View>
              <View style={styles.vehicleMainInfo}>
                <Text style={styles.vehicleName}>
                  {vehicle.brand} {vehicle.model} {vehicle.year}
                </Text>
                <Text style={styles.vehicleOwner}>{vehicle.ownerName}</Text>
                <Text style={styles.vehiclePlates}>Placas: {vehicle.plates}</Text>
              </View>
              <View style={styles.vehicleStatus}>
                <Text style={styles.serviceCount}>{vehicle.serviceCount}</Text>
                <Text style={styles.serviceCountLabel}>servicios</Text>
              </View>
            </View>

            <View style={styles.vehicleDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Color:</Text>
                <Text style={styles.detailValue}>{vehicle.color}</Text>
              </View>
              
              {vehicle.mileage && (
                <View style={styles.detailRow}>
                  <Gauge size={16} color="#6b7280" />
                  <Text style={styles.detailValue}>{vehicle.mileage.toLocaleString()} km</Text>
                </View>
              )}

              {vehicle.lastService && (
                <View style={styles.detailRow}>
                  <Calendar size={16} color="#6b7280" />
                  <Text style={styles.detailValue}>Último servicio: {vehicle.lastService}</Text>
                </View>
              )}

              {vehicle.serialNumber && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Serie:</Text>
                  <Text style={styles.detailValue}>{vehicle.serialNumber}</Text>
                </View>
              )}
            </View>

            <View style={styles.vehicleActions}>
              <TouchableOpacity style={styles.actionButton}>
                <FileText size={16} color="#1e40af" />
                <Text style={styles.actionButtonText}>Ver Historial</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        {filteredVehicles.length === 0 && (
          <View style={styles.emptyState}>
            <Car size={48} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No se encontraron vehículos</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? 'Intenta con otros términos de búsqueda' : 'Registra el primer vehículo'}
            </Text>
          </View>
        )}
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
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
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
  addButton: {
    backgroundColor: '#1e40af',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1e40af',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  vehiclesList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  vehicleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  vehicleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  vehicleMainInfo: {
    flex: 1,
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 4,
  },
  vehicleOwner: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 2,
  },
  vehiclePlates: {
    fontSize: 14,
    color: '#1e40af',
    fontWeight: '500',
  },
  vehicleStatus: {
    alignItems: 'center',
  },
  serviceCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10b981',
  },
  serviceCountLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  vehicleDetails: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
    marginBottom: 16,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
    marginRight: 8,
  },
  detailValue: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  vehicleActions: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eff6ff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#1e40af',
    fontWeight: '500',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6b7280',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },
});