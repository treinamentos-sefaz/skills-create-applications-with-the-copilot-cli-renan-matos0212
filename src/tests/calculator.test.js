const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide, modulo, power, squareRoot, run } = require('../calculator');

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

test('modulo', () => {
  assert.strictEqual(modulo(5, 2), 1);
  assert.strictEqual(modulo(10, 5), 0);
  assert.strictEqual(modulo(-5, 3), -2);
});

test('modulo by zero throws', () => {
  assert.throws(() => modulo(5, 0), /Modulo by zero/);
});

test('power', () => {
  assert.strictEqual(power(2, 3), 8);
  assert.strictEqual(power(5, 0), 1);
  assert.strictEqual(power(2, -1), 0.5);
});

test('square root', () => {
  assert.strictEqual(squareRoot(16), 4);
  assert.strictEqual(squareRoot(0), 0);
  assert.strictEqual(squareRoot(2.25), 1.5);
});

test('square root of negative number throws', () => {
  assert.throws(() => squareRoot(-1), /negative/);
});

test('run supports extended operations', () => {
  assert.strictEqual(run(['modulo', '5', '2']), 1);
  assert.strictEqual(run(['power', '2', '3']), 8);
  assert.strictEqual(run(['squareRoot', '16']), 4);
  assert.throws(() => run(['power', '2']), /Invalid numbers/);
  assert.throws(() => run(['squareRoot']), /Invalid numbers/);
  assert.throws(() => run(['squareRoot', '-4']), /negative/);
});

test('run rejects blank operands', () => {
  assert.throws(() => run(['add', '', '3']), /Invalid numbers/);
  assert.throws(() => run(['squareRoot', '   ']), /Invalid numbers/);
});
