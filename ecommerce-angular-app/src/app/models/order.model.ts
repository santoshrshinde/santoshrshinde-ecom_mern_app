export interface OrderItem {
    productId: string;
    name: string;
    quantity: number;
    price: number;
}

export interface ShippingAddress {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
}

export interface Order {
    userId: string;
    items: OrderItem[];
    shippingAddress: ShippingAddress;
    totalAmount: number;
    status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
    paymentStatus: 'paid' | 'unpaid' | 'refunded';
    createdAt: Date;
    updatedAt: Date;
}