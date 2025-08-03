// ✅ 1. Basic object type
let user: { name: string; age: number } = {
  name: 'Akshay',
  age: 28,
};

// ❌ Error if you assign wrong type or miss a key
// user = { name: 'Akshay' }; // ❌ Missing 'age'

// ✅ 2. Optional properties (with `?`)
let product: { title: string; price?: number } = {
  title: 'Laptop',
};

let anotherProduct: { title: string; price?: number } = {
  title: 'Tablet',
  price: 49999,
};

// ✅ 3. Object inside function parameters
function printUser(user: { name: string; age: number }): void {
  console.log(`${user.name} is ${user.age} years old.`);
}

printUser({ name: 'Akshay', age: 28 });


// ✅ 4. Interface
interface Car {
  brand: string;
  model: string;
  year?: number; // optional
}

const myCar: Car = {
  brand: 'Toyota',
  model: 'Corolla',
};


// interface inheritance

interface Vehicle {
  speed: number;
}

interface Car extends Vehicle {
  model: string;
}

// Create an object of type Car
const myCar: Car = {
  speed: 120,
  model: "Toyota Corolla"
};

// Print the object
console.log(myCar);


// ✅ 5. Type Alias
type User = {
  username: string;
  email: string;
  isAdmin?: boolean;
};

const admin: User = {
  username: 'akshay123',
  email: 'akshay@example.com',
  isAdmin: true,
};
