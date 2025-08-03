// ✅ Type Inference
// TypeScript automatically knows the type based on value

let city = 'Pune';        // Inferred as string
let age = 28;             // Inferred as number
let isOnline = true;      // Inferred as boolean

// ❌ Type mismatch error
// age = 'twenty eight'; // ❌ Error: Type 'string' is not assignable to type 'number'

// ✅ Type Annotation
// You manually tell TypeScript the type

let country: string = 'India';
let temperature: number = 35;
let isAdmin: boolean = false;
let hobbies: string[] = ['reading', 'cycling'];

// ✅ Annotation is helpful when variable is declared without a value
let score: number;
score = 100;

// ✅ Function annotations
function greet(name: string): string {
  return `Hello, ${name}`;
}

function add(a: number, b: number): number {
  return a + b;
}

// ✅ Return type 'void' when function returns nothing
function logInfo(msg: string): void {
  console.log(msg);
}
