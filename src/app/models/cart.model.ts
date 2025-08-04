export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  sku: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}
