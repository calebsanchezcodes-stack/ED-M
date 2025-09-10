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
import { Plus, Search, Package, AlertTriangle, CheckCircle, Wrench } from 'lucide-react-native';

interface InventoryItem {
  id: string;
  name: string;
  category: 'tools' | 'parts' | 'consumables';
  currentStock: number;
  minStock: number;
  unit: string;
  price?: number;
  location?: string;
}

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Gato hidráulico',
    category: 'tools',
    currentStock: 3,
    minStock: 2,
    unit: 'piezas',
    location: 'Área de herramientas',
  },
  {
    id: '2',
    name: 'Herramientas básicas',
    category: 'tools',
    currentStock: 5,
    minStock: 3,
    unit: 'sets',
    location: 'Área de herramientas',
  },
  {
    id: '3',
    name: 'Triángulos de seguridad',
    category: 'tools',
    currentStock: 8,
    minStock: 5,
    unit: 'piezas',
    location: 'Área de herramientas',
  },
  {
    id: '4',
    name: 'Tapetes protectores',
    category: 'tools',
    currentStock: 12,
    minStock: 10,
    unit: 'piezas',
    location: 'Área de herramientas',
  },
  {
    id: '5',
    name: 'Llanta de refacción',
    category: 'parts',
    currentStock: 2,
    minStock: 5,
    unit: 'piezas',
    price: 1500,
    location: 'Almacén de refacciones',
  },
  {
    id: '6',
    name: 'Antena',
    category: 'parts',
    currentStock: 4,
    minStock: 3,
    unit: 'piezas',
    price: 250,
    location: 'Almacén de refacciones',
  },
  {
    id: '7',
    name: 'Emblemas',
    category: 'parts',
    currentStock: 15,
    minStock: 10,
    unit: 'piezas',
    price: 150,
    location: 'Almacén de refacciones',
  },
  {
    id: '8',
    name: 'Tapones de rueda',
    category: 'parts',
    currentStock: 20,
    minStock: 15,
    unit: 'piezas',
    price: 50,
    location: 'Almacén de refacciones',
  },
  {
    id: '9',
    name: 'Cables',
    category: 'parts',
    currentStock: 8,
    minStock: 5,
    unit: 'metros',
    price: 25,
    location: 'Almacén de refacciones',
  },
  {
    id: '10',
    name: 'Estéreo',
    category: 'parts',
    currentStock: 3,
    minStock: 2,
    unit: 'piezas',
    price: 2500,
    location: 'Almacén de refacciones',
  },
  {
    id: '11',
    name: 'Encendedor',
    category: 'parts',
    currentStock: 6,
    minStock: 4,
    unit: 'piezas',
    price: 100,
    location: 'Almacén de refacciones',
  },
  {
    id: '12',
    name: 'Extintor',
    category: 'tools',
    currentStock: 1,
    minStock: 3,
    unit: 'piezas',
    price: 800,
    location: 'Área de seguridad',
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'tools':
      return <Wrench size={20} color="#1e40af" />;
    case 'parts':
      return <Package size={20} color="#10b981" />;
    case 'consumables':
      return <Package size={20} color="#f59e0b" />;
    default:
      return <Package size={20} color="#6b7280" />;
  }
};

const getCategoryName = (category: string) => {
  switch (category) {
    case 'tools':
      return 'Herramientas';
    case 'parts':
      return 'Refacciones';
    case 'consumables':
      return 'Consumibles';
    default:
      return 'Otros';
  }
};

const getStockStatus = (currentStock: number, minStock: number) => {
  if (currentStock <= minStock) {
    return { status: 'low', color: '#ef4444', icon: <AlertTriangle size={16} color="#ef4444" /> };
  }
  return { status: 'ok', color: '#10b981', icon: <CheckCircle size={16} color="#10b981" /> };
};

export default function InventoryScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredItems = mockInventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = mockInventory.filter(item => item.currentStock <= item.minStock);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Inventario</Text>
            <Text style={styles.headerSubtitle}>
              {mockInventory.length} artículos • {lowStockItems.length} con stock bajo
            </Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Plus size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Alert for low stock */}
        {lowStockItems.length > 0 && (
          <View style={styles.alertContainer}>
            <AlertTriangle size={20} color="#f59e0b" />
            <Text style={styles.alertText}>
              {lowStockItems.length} artículo{lowStockItems.length !== 1 ? 's' : ''} con stock bajo
            </Text>
          </View>
        )}

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar artículo..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Category Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          {[
            { key: 'all', label: 'Todos' },
            { key: 'tools', label: 'Herramientas' },
            { key: 'parts', label: 'Refacciones' },
            { key: 'consumables', label: 'Consumibles' },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterTab,
                selectedCategory === filter.key && styles.filterTabActive,
              ]}
              onPress={() => setSelectedCategory(filter.key)}
            >
              <Text
                style={[
                  styles.filterTabText,
                  selectedCategory === filter.key && styles.filterTabTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Inventory List */}
      <ScrollView style={styles.inventoryList} showsVerticalScrollIndicator={false}>
        {filteredItems.map((item) => {
          const stockStatus = getStockStatus(item.currentStock, item.minStock);
          
          return (
            <TouchableOpacity key={item.id} style={styles.inventoryCard}>
              <View style={styles.itemHeader}>
                <View style={styles.itemIcon}>
                  {getCategoryIcon(item.category)}
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemCategory}>{getCategoryName(item.category)}</Text>
                  {item.location && (
                    <Text style={styles.itemLocation}>{item.location}</Text>
                  )}
                </View>
                <View style={styles.stockInfo}>
                  <View style={styles.stockStatus}>
                    {stockStatus.icon}
                    <Text style={[styles.stockText, { color: stockStatus.color }]}>
                      {item.currentStock} {item.unit}
                    </Text>
                  </View>
                  {item.price && (
                    <Text style={styles.itemPrice}>${item.price.toLocaleString()}</Text>
                  )}
                </View>
              </View>

              <View style={styles.stockDetails}>
                <View style={styles.stockBar}>
                  <View 
                    style={[
                      styles.stockBarFill,
                      { 
                        width: `${Math.min((item.currentStock / (item.minStock * 2)) * 100, 100)}%`,
                        backgroundColor: stockStatus.color,
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.minStockText}>
                  Mínimo: {item.minStock} {item.unit}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Package size={48} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No se encontraron artículos</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? 'Intenta con otros términos de búsqueda' : 'Agrega tu primer artículo al inventario'}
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
    marginBottom: 16,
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
  alertContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  alertText: {
    fontSize: 14,
    color: '#92400e',
    fontWeight: '500',
    marginLeft: 8,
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
  inventoryList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  inventoryCard: {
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
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 2,
  },
  itemLocation: {
    fontSize: 12,
    color: '#9ca3af',
  },
  stockInfo: {
    alignItems: 'flex-end',
  },
  stockStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  stockText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  itemPrice: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  stockDetails: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
  },
  stockBar: {
    height: 4,
    backgroundColor: '#f3f4f6',
    borderRadius: 2,
    marginBottom: 8,
  },
  stockBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  minStockText: {
    fontSize: 12,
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