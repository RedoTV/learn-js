import { User, Product } from './models';

export type CreateUserDto = {
  name: string;
  email: string;
};

export type PublicUser = Omit<User, 'email'>;

export type CreateOrderDto = {
  userId: string;
  items: { productId: string; qty: number }[];
};
