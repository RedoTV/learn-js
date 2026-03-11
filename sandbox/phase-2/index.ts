import { User, Product, Order } from './models';
import { paginate, getEntityById } from './utils';

const users: User[] = [
  { id: 'u1', name: 'Alice', email: 'alice@example.com', role: 'user' },
  { id: 'u2', name: 'Bob', email: 'bob@example.com', role: 'admin' },
];

const products: Product[] = [
  { id: 'p1', name: 'Pen', price: 1.5 },
  { id: 'p2', name: 'Notebook', price: 3.2 },
];

const orders: Order[] = [
  { id: 'o1', userId: 'u1', items: [{ productId: 'p1', qty: 2 }], total: 3.0 },
];

console.log('Users count:', users.length);

const pg = paginate(products, 1, 10);
console.log('Products page:', pg);

const u = getEntityById(users, 'u1');
console.log('Found user:', u?.name);

console.log('Sample order total:', orders[0]?.total ?? 0);
