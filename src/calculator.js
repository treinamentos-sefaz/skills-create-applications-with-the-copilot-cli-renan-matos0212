/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *  - add      (addition)       a + b
 *  - subtract (subtraction)    a - b
 *  - multiply (multiplication) a * b
 *  - divide   (division)       a / b (erro se b for 0)
 *
 * Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>
 */

// Addition: soma dois números
function add(a, b) {
  return a + b;
}

// Subtraction: subtrai b de a
function subtract(a, b) {
  return a - b;
}

// Multiplication: multiplica dois números
function multiply(a, b) {
  return a * b;
}

// Division: divide a por b; lança erro em divisão por zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

const operations = { add, subtract, multiply, divide };

function run(argv) {
  const [op, rawA, rawB] = argv;
  const fn = Object.hasOwn(operations, op) ? operations[op] : undefined;
  if (!fn) {
    throw new Error(`Invalid operation "${op}". Use: ${Object.keys(operations).join(', ')}`);
  }
  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA === undefined || rawB === undefined || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Invalid numbers. Usage: node src/calculator.js <operation> <a> <b>');
  }
  return fn(a, b);
}

if (require.main === module) {
  try {
    console.log(run(process.argv.slice(2)));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { add, subtract, multiply, divide, run };
