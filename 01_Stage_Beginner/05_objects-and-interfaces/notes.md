
---

## ✅ 3. Interface

An `interface` defines the **shape of an object**, like a template.

```ts
interface Car {
  brand: string;
  model: string;
  year?: number; // optional
}

const myCar: Car = {
  brand: 'Toyota',
  model: 'Corolla',
};
```

✅ Good for:

* Reusability
* Adding new properties later (extends)
* Class-based structure

---

## ✅ 4. Type Alias

A `type` also defines a structure, like an interface.

```ts
type User = {
  username: string;
  email: string;
  isAdmin?: boolean;
};
```

✅ Good for:

* Complex combinations (unions, intersections)
* Built-in utility types

---

---

## 🧠 Summary Table

| Concept           | Syntax Example                                    |
| ----------------- | ------------------------------------------------- |
| Object type       | `{ name: string; age: number }`                   |
| Optional property | `{ title: string; price?: number }`               |
| Interface         | `interface Car { brand: string; model: string }`  |
| Type alias        | `type User = { username: string; email: string }` |

```

<!-- difference



// ===== INTERFACE Example =====

interface Vehicle {
  speed: number;
}

// Interface can be extended using `extends`
interface Car extends Vehicle {
  model: string;
}

// Declaration merging is allowed in interfaces
interface Car {
  year?: number;
}

const carFromInterface: Car = {
  speed: 100,
  model: "Honda Civic",
  year: 2020
};

console.log("Car from interface:", carFromInterface);


// ===== TYPE ALIAS Example =====

// Base type alias
type VehicleType = {
  speed: number;
};

// Type alias extending another using intersection `&`
type CarType = VehicleType & {
  model: string;
  year?: number;
};

const carFromType: CarType = {
  speed: 120,
  model: "Toyota Supra",
  year: 2023
};

console.log("Car from type alias:", carFromType);





 -->