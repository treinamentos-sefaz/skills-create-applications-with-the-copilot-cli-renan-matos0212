const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide, run } = require('../calculator');

test('addition', () => {
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(-2, 3), 1);
  assert.strictEqual(add(0, 0), 0);
});

test('subtraction', () => {
  assert.strictEqual(subtract(10, 4), 6);
  assert.strictEqual(subtract(4, 10), -6);
});

test('multiplication', () => {
  assert.strictEqual(multiply(45, 2), 90);
  assert.strictEqual(multiply(5, 0), 0);
  assert.strictEqual(multiply(-3, 3), -9);
});

test('division', () => {
  assert.strictEqual(divide(20, 5), 4);
  assert.strictEqual(divide(1, 4), 0.25);
  assert.strictEqual(divide(0, 5), 0);
});

test('division by zero throws', () => {
  assert.throws(() => divide(1, 0), /Division by zero/);
});

test('run parses CLI arguments', () => {
  assert.strictEqual(run(['add', '2', '3']), 5);
  assert.strictEqual(run(['divide', '20', '5']), 4);
});

test('run rejects invalid input', () => {
  assert.throws(() => run(['pow', '2', '3']), /Invalid operation/);
  assert.throws(() => run(['add', 'x', '3']), /Invalid numbers/);
  assert.throws(() => run(['add', '2']), /Invalid numbers/);
  assert.throws(() => run(['toString', '1', '2']), /Invalid operation/);
});
