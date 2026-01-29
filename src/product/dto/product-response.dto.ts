export class ProductResponseDto {
  id: number;
  name: string;
  description: string;
  category: string;
  createdAt: Date;
  deletedAt?: Date | null;
  price: number;
  quantity: number;
}