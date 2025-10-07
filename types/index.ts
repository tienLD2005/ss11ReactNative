export const ProductStatuses = ["Chưa bán", "Đang bán", "Ngừng bán"] as const;

export type ProductStatus = (typeof ProductStatuses)[number];

export interface Product {
    id: string;
    name: string;
    price: number;
    status: ProductStatus;
}