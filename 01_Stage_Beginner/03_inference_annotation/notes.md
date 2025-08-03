

## 🧠 What is **Type Inference**?

TypeScript can *guess* the type of a variable based on the value you assign.
This is called **inference** — you didn’t tell it the type, but it figured it out.

### 🔍 Example:

```ts
let city = 'Pune';  // TypeScript infers: string
let age = 28;       // TypeScript infers: number
```

Behind the scenes, TypeScript sees:

```ts
let city: string = 'Pune';
let age: number = 28;
```

### 🧨 What happens if you assign a wrong type later?

```ts
age = 'twenty eight'; // ❌ Error: Type 'string' is not assignable to type 'number'
```

---

## ✍️ What is **Type Annotation**?

Sometimes, you want to **explicitly tell** TypeScript what type a variable or function has.
That’s called **type annotation** — you're declaring the type yourself.

### 🧾 Syntax:

```ts
let name: string = 'Akshay';
let isLoggedIn: boolean = true;
let scores: number[] = [90, 85, 100];
```

You also use annotations in **functions**:

```ts
function greet(name: string): string {
  return `Hello, ${name}`;
}
```

* `name: string` is the type of the parameter
* `: string` after the parentheses is the return type

---

## 🤔 When to Use Each?

| Situation                          | Use What?       |
| ---------------------------------- | --------------- |
| Obvious values (e.g., `let x = 5`) | Inference       |
| Empty variables or dynamic logic   | Annotation      |
| Function parameters and returns    | Always annotate |
| Public APIs or shared modules      | Annotation      |

---

### ✅ Real-Life Examples

```ts
// Inference is enough
let country = 'India'; // Type: string

// Use annotation when variable is declared without a value
let temperature: number;
temperature = 35;

// Functions must be annotated (especially for return type clarity)
function multiply(a: number, b: number): number {
  return a * b;
}
```

---

## 🎯 Summary

| Term            | Meaning                      | Example                      |
| --------------- | ---------------------------- | ---------------------------- |
| Type Inference  | TypeScript guesses the type  | `let a = 'hello'; // string` |
| Type Annotation | You define the type manually | `let a: string = 'hello';`   |

---

Want a `.ts` and `.md` version of this too for your notes folder?
