// primitive types

// number

let Age:number=90
console.log(Age);


// string

let Name:string="akshay"
console.log(Name);


// boolean

let checkStatus:boolean=false
console.log(checkStatus);


//null
let emptyValue: null = null;
console.log(emptyValue);


let notAssigned: undefined = undefined;

console.log(notAssigned);


let sym: symbol = Symbol('descriaaption');

// console.log(sym);

let largeNumber: bigint = 1234567890123456789012345678901234567890n;

// console.log(largeNumber);



// array
// array of numbers
//An array is a list of values of the same type. In TypeScript, you can declare arrays with a specific type using
let scores: number[] = [95, 85, 76];

// array of strings
let fruits: string[] = ["apple", "banana", "orange"];

// array of booleans
let flags: boolean[] = [true, false, true];

// You can access elements like this
console.log(fruits[1]); // Output: banana



//tuple
//A tuple in TypeScript is like a fixed-size, ordered array where each position has a specific type.

let user: [string, number] = ['Akshay', 28,];
