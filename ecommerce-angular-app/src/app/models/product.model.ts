export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    categoryId: string;
    images: string[];
    ratings: {
        userId: string;
        rating: number;
        comment: string;
        createdAt: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
}