// Domain Entities & Types

export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT',
  DRIVER = 'DRIVER'
}

export interface UserEntity {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED'
}

export interface OrderEntity {
  id: string;
  userId: string;
  status: OrderStatus;
  total: number;
  items: any[];
}
