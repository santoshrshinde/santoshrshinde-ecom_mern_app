export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: 'customer' | 'admin';
    address?: {
        street: string;
        city: string;
        state: string;
        zip: string;
        country: string;
    };
    createdAt: Date;
    updatedAt: Date;
}