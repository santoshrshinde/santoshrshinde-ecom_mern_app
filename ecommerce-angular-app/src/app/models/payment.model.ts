export interface Payment {
    userId: string;
    orderId: string;
    paymentMethod: 'credit_card' | 'paypal' | 'stripe';
    paymentDate: Date;
    amount: number;
    status: 'successful' | 'failed' | 'pending';
}