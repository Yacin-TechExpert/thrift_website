export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  images?: string[];
  category: string;
  featured?: boolean;
  measurementImage?: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  wilaya: string;
  deliveryLocation?: string;
  deliveryType?: "home" | "bureau";
  productId: string;
  productName: string;
  productPrice: number;
  shippingCost?: number;
  totalPrice?: number;
  orderDate: string;
  accepted?: boolean;
  delivered: boolean;
}

export interface OrderFormData {
  customerName: string;
  phone: string;
  wilaya: string;
  deliveryLocation?: string;
  deliveryType: "home" | "bureau";
}
