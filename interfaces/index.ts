export interface Category {
  id: string;
  name: string;
}

export interface Zone {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string;
}

export interface Sales {
  id: string;
  date: string;
  productId: string;
  quantity: number;
  zoneId: string;
  unitPrice: number;
  totalPrice: number;
}

export interface InventoryMovement {
  id: string;
  date: string;
  productId: string;
  type: 'SALE' | 'ENTRY'
  zoneId: string;
  quantity: number;
}