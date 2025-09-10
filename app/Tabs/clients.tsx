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
import { Plus, Search, User, Phone, Mail, Car } from 'lucide-react-native';

interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  vehicleCount: number;
  lastService?: string;
}

const mockClients: Client[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    phone: '(656) 123-4567',
    email: 'juan.perez@email.com',
    vehicleCount: 2,
    lastService: '2025-01-08',
  },
  {
    id: '2',
    name: 'María González',
    phone: '(656) 234-5678',
    email: 'maria.gonzalez@email.com',
    vehicleCount: 1,
    lastService: '2025-01-09',
  },
  {
    id: '3',
    name: 'Carlos Rodríguez',
    phone: '(656) 345-6789',
    vehicleCount: 3,
    lastService: '2025-01-07',
  },
  {
    id: '4',
    name: 'Ana Martínez',
    phone: '(656) 456-7890',
    email: 'ana.martinez@email.com',
    vehicleCount: 1,
  },
];

export default function ClientsScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClients = mockClients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.phone.includes(searchQuery)
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Clientes</Text>
            <Text style={styles.headerSubtitle}>{mockClients.length} clientes registrados</Text>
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
            placeholder="Buscar cliente por nombre o teléfono..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>
      </View>

      {/* Clients List */}
      <ScrollView style={styles.clientsList} showsVerticalScrollIndicator={false}>
        {filteredClients.map((client) => (
          <TouchableOpacity key={client.id} style={styles.clientCard}>
            <View style={styles.clientHeader}>
              <View style={styles.avatarContainer}>
                <User size={24} color="#1e40af" />
              </View>
              <View style={styles.clientInfo}>
                <Text style={styles.clientName}>{client.name}</Text>
                <View style={styles.contactInfo}>
                  <Phone size={14} color="#6b7280" />
                  <Text style={styles.contactText}>{client.phone}</Text>
                </View>
                {client.email && (
                  <View style={styles.contactInfo}>
                    <Mail size={14} color="#6b7280" />
                    <Text style={styles.contactText}>{client.email}</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.clientStats}>
              <View style={styles.statItem}>
                <Car size={16} color="#10b981" />
                <Text style={styles.statText}>
                  {client.vehicleCount} vehículo{client.vehicleCount !== 1 ? 's' : ''}
                </Text>
              </View>
              {client.lastService && (
                <Text style={styles.lastService}>
                  Último servicio: {client.lastService}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {filteredClients.length === 0 && (
          <View style={styles.emptyState}>
            <User size={48} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No se encontraron clientes</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? 'Intenta con otros términos de búsqueda' : 'Agrega tu primer cliente'}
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
  clientsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  clientCard: {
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
  clientHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactText: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 8,
  },
  clientStats: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statText: {
    fontSize: 14,
    color: '#10b981',
    fontWeight: '500',
    marginLeft: 8,
  },
  lastService: {
    fontSize: 14,
    color: '#6b7280',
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