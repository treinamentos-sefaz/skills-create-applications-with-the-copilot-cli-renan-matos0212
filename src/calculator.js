/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *  - add      (addition)       a + b
 *  - subtract (subtraction)    a - b
 *  - multiply (multiplication) a * b
 *  - divide   (division)       a / b (erro se b for 0)
 *  - modulo                    a % b (erro se b for 0)
 *  - power    (exponentiation) base ^ exponent
 *  - squareRoot                √n (erro se n for negativo)
 *
 * Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>
 *      node src/calculator.js squareRoot <n>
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

// Modulo: resto da divisão de a por b; lança erro se b for zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed');
  }
  return a % b;
}

// Power: base elevada a exponent
function power(base, exponent) {
  return base ** exponent;
}

// Square root: raiz quadrada de n; lança erro para números negativos
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Square root of a negative number is not allowed');
  }
  return Math.sqrt(n);
}

const operations = { add, subtract, multiply, divide, modulo, power, squareRoot };

function run(argv) {
  const [op, ...rawArgs] = argv;
  const fn = Object.hasOwn(operations, op) ? operations[op] : undefined;
  if (!fn) {
    throw new Error(`Invalid operation "${op}". Use: ${Object.keys(operations).join(', ')}`);
  }
  const used = rawArgs.slice(0, fn.length);
  const args = used.map(Number);
  if (used.length < fn.length || used.some((s) => s.trim() === '') || args.some(Number.isNaN)) {
    throw new Error('Invalid numbers. Usage: node src/calculator.js <operation> <a> [b]');
  }
  return fn(...args);
}

if (require.main === module) {
  try {
    console.log(run(process.argv.slice(2)));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, run };
