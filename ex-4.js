// Start coding here
// Arrow Function (Implicit Return)
let calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b
};

// add function
let addResult = calculator.add(10, 20);
console.log(addResult); // 30

// divide function
let divideResult = calculator.divide(3000, 10);
console.log(divideResult); // 300
