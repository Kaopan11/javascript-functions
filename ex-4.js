let add = (a, b) => {
  return a + b;
};
const x = add(10, 5);
console.log(x);
//----------------------------------------------------------------------------------
let subtract = (a, b) => {
  return a - b;
};
let y = subtract(10, 5);
console.log(y);
//----------------------------------------------------------------------------------
let multiply = (a, b) => {
  return a * b;
};
let z = multiply(10, 5);
console.log(z);
//----------------------------------------------------------------------------------
let divide = (a, b) => {
  return a / b;
};
let d = divide(10, 5);
console.log(d); // Start coding here"""

let calculator = {
  add: add,
  subtract: subtract,
  multiply: multiply,
  divide: divide,
};

const addResult = calculator.add(10, 20);
console.log(addResult);

const divideResult = calculator.divide(3000, 10);
console.log(divideResult);
