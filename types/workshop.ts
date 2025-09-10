export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  id: string;
  clientId: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  plates: string;
  serialNumber?: string;
  mileage?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceOrder {
  id: string;
  folioNumber: string;
  clientId: string;
  vehicleId: string;
  status: 'pending' | 'in-progress' | 'completed' | 'delivered';
  entryDate: string;
  exitDate?: string;
  estimatedDelivery?: string;
  workToPerform: string;
  observations?: string;
  arrivedWithCrane: boolean;
  fuelLevel: number;
  inventoryChecked: string[];
  totalAmount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'tools' | 'parts' | 'consumables';
  currentStock: number;
  minStock: number;
  unit: string;
  price?: number;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkshopSettings {
  name: string;
  address: string;
  phone: string;
  email: string;
  mechanicName: string;
  logo?: string;
}