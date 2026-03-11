import { strict as assert } from 'assert';
import { paginate, getEntityById } from './utils';
import { Product } from './models';

const products: Product[] = [
  { id: 'p1', name: 'Pen', price: 1.5 },
  { id: 'p2', name: 'Notebook', price: 3.2 },
  { id: 'p3', name: 'Pencil', price: 0.5 },
];

const p = paginate(products, 1, 2);
assert.strictEqual(p.total, 3, 'Total should be 3');
assert.strictEqual(p.data.length, 2, 'Page size should be 2');

const found = getEntityById(products, 'p2');
assert.strictEqual(found?.name, 'Notebook');

console.log('Phase-2 tests passed ✓');
