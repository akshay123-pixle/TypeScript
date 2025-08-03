// ✅ Function with parameter types and return type
function greet(name: string): string {
  return `Hello, ${name}`;
}

const greeting = greet('Akshay'); // Returns: "Hello, Akshay"


// ✅ Function with multiple parameters
function add(a: number, b: number): number {
  return a + b;
}

const sum = add(10, 20); // Returns: 30


// ✅ Function that returns nothing — use `void`
function logMessage(msg: string): void {
  console.log(msg);
}

// ✅ Function with optional parameter (use ?)
function multiply(a: number, b?: number): number {
  return b ? a * b : a;
}

const result1 = multiply(5);      // 5
const result2 = multiply(5, 2);   // 10


// ✅ Function with default parameter value
function divide(a: number, b: number = 2): number {
  return a / b;
}

const half = divide(10); // 5


// ✅ Function with object parameter
function printUser(user: { name: string; age: number }): void {
  console.log(`${user.name} is ${user.age} years old.`);
}

printUser({ name: 'Akshay', age: 28 });


// ✅ Arrow function with types
const square = (x: number): number => {
  return x * x;
};

const squared = square(6); // 36

