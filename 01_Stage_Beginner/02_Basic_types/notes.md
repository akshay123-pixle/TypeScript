
### 1. **Primitive Types**:
   - **`number`**: Represents both integer and floating-point numbers.
     ```typescript
     let age: number = 25;
     let price: number = 19.99;
     ```
   
   - **`string`**: Represents text data.
     ```typescript
     let name: string = 'John';
     let greeting: string = `Hello, ${name}`;
     ```

   - **`boolean`**: Represents a logical value, either `true` or `false`.
     ```typescript
     let isActive: boolean = true;
     let isCompleted: boolean = false;
     ```

   - **`null`**: Represents a value that is explicitly set to "no value" or "empty."
     ```typescript
     let emptyValue: null = null;
     ```

   - **`undefined`**: Represents a variable that has not been assigned a value.
     ```typescript
     let notAssigned: undefined = undefined;
     ```

   - **`symbol`**: Represents a unique and immutable value, often used for object property keys.
     ```typescript
     let sym: symbol = Symbol('description');
     ```

   - **`bigint`**: Represents large integers.
     ```typescript
     let largeNumber: bigint = 1234567890123456789012345678901234567890n;