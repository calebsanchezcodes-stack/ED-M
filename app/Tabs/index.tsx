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
import { Plus, Search, Clock, CheckCircle, AlertCircle, FileText } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

interface ServiceOrder {
  id: string;
  folioNumber: string;
  clientName: string;
  vehicleBrand: string;
  vehicleModel: string;
  plates: string;
  status: 'pending' | 'in-progress' | 'completed' | 'delivered';
  entryDate: string;
  estimatedDelivery?: string;
}

const mockOrders: ServiceOrder[] = [
  {
    id: '1',
    folioNumber: 'EDM-001',
    clientName: 'Juan Pérez',
    vehicleBrand: 'Toyota',
    vehicleModel: 'Corolla 2020',
    plates: 'ABC-123',
    status: 'in-progress',
    entryDate: '2025-01-08',
    estimatedDelivery: '2025-01-10',
  },
  {
    id: '2',
    folioNumber: 'EDM-002',
    clientName: 'María González',
    vehicleBrand: 'Honda',
    vehicleModel: 'Civic 2019',
    plates: 'XYZ-789',
    status: 'pending',
    entryDate: '2025-01-09',
  },
  {
    id: '3',
    folioNumber: 'EDM-003',
    clientName: 'Carlos Rodríguez',
    vehicleBrand: 'Nissan',
    vehicleModel: 'Sentra 2021',
    plates: 'DEF-456',
    status: 'completed',
    entryDate: '2025-01-07',
    estimatedDelivery: '2025-01-09',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return '#f59e0b';
    case 'in-progress':
      return '#3b82f6';
    case 'completed':
      return '#10b981';
    case 'delivered':
      return '#6b7280';
    default:
      return '#6b7280';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'pending':
      return 'Pendiente';
    case 'in-progress':
      return 'En Proceso';
    case 'completed':
      return 'Completado';
    case 'delivered':
      return 'Entregado';
    default:
      return 'Desconocido';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'pending':
      return <Clock size={16} color="#f59e0b" />;
    case 'in-progress':
      return <AlertCircle size={16} color="#3b82f6" />;
    case 'completed':
      return <CheckCircle size={16} color="#10b981" />;
    case 'delivered':
      return <CheckCircle size={16} color="#6b7280" />;
    default:
      return <Clock size={16} color="#6b7280" />;
  }
};

export default function OrdersScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = 
      order.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.folioNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.plates.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || order.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>ED&M</Text>
            <Text style={styles.headerSubtitle}>Mecánica en General</Text>
          </View>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => router.push('/new-order')}
          >
            <Plus size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por cliente, folio o placas..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Filter Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          {[
            { key: 'all', label: 'Todas' },
            { key: 'pending', label: 'Pendientes' },
            { key: 'in-progress', label: 'En Proceso' },
            { key: 'completed', label: 'Completadas' },
            { key: 'delivered', label: 'Entregadas' },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterTab,
                selectedFilter === filter.key && styles.filterTabActive,
              ]}
              onPress={() => setSelectedFilter(filter.key)}
            >
              <Text
                style={[
                  styles.filterTabText,
                  selectedFilter === filter.key && styles.filterTabTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Orders List */}
      <ScrollView style={styles.ordersList} showsVerticalScrollIndicator={false}>
        {filteredOrders.map((order) => (
          <TouchableOpacity
            key={order.id}
            style={styles.orderCard}
            onPress={() => console.log('Order selected:', order.id)}
          >
            <View style={styles.orderHeader}>
              <View style={styles.orderInfo}>
                <Text style={styles.folioNumber}>{order.folioNumber}</Text>
                <View style={styles.statusContainer}>
                  {getStatusIcon(order.status)}
                  <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                    {getStatusText(order.status)}
                  </Text>
                </View>
              </View>
              <Text style={styles.entryDate}>{order.entryDate}</Text>
            </View>

            <View style={styles.orderDetails}>
              <Text style={styles.clientName}>{order.clientName}</Text>
              <Text style={styles.vehicleInfo}>
                {order.vehicleBrand} {order.vehicleModel}
              </Text>
              <Text style={styles.plates}>Placas: {order.plates}</Text>
              {order.estimatedDelivery && (
                <Text style={styles.estimatedDelivery}>
                  Entrega estimada: {order.estimatedDelivery}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {filteredOrders.length === 0 && (
          <View style={styles.emptyState}>
            <FileText size={48} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No se encontraron órdenes</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? 'Intenta con otros términos de búsqueda' : 'Crea tu primera orden de servicio'}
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
    marginBottom: 16,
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
  filterContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
  },
  filterTabActive: {
    backgroundColor: '#1e40af',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  filterTabTextActive: {
    color: '#ffffff',
  },
  ordersList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  orderCard: {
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  folioNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  entryDate: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  orderDetails: {
    gap: 4,
  },
  clientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  vehicleInfo: {
    fontSize: 14,
    color: '#6b7280',
  },
  plates: {
    fontSize: 14,
    color: '#6b7280',
  },
  estimatedDelivery: {
    fontSize: 14,
    color: '#10b981',
    fontWeight: '500',
    marginTop: 4,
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