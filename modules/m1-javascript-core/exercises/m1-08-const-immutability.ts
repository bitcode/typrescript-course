/**
 * @file m1-08-const-immutability.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the behavior of `const` declarations.
 * `const` ensures that a variable cannot be reassigned. However, it does not make
 * the value itself immutable. If the value is an object, its properties can still be changed.
 */

// @learning-objective: Be able to differentiate between reassignment (not allowed for `const`) and mutation (allowed for objects held by `const`).

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to see how `const` works with primitives and objects.
// 2. In the 'Student Exercise' section, there is code that attempts to reassign
//    a `const` primitive and mutate a `const` object.
// 3. Predict which lines will cause an error.
// 4. Comment out the line that causes an error and run the file to verify.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows that `const` prevents reassignment.

console.log("--- Code Demonstration ---");

// 1. With primitive types, `const` makes the variable effectively immutable.
const PI = 3.14159;
console.log("Initial value of PI:", PI);
// PI = 3.14; // This would cause a TypeError: Assignment to constant variable.


// 2. With objects, `const` only protects the variable assignment (the reference).
// The object's contents can still be changed (mutated).
const CONFIG = {
  apiUrl: "/api/v1",
  timeout: 5000
};
console.log("Initial CONFIG object:", CONFIG);

// This is allowed because we are mutating the object, not reassigning the variable.
CONFIG.timeout = 10000;
console.log("Mutated CONFIG object:", CONFIG);

// This is NOT allowed because it attempts to reassign the constant variable.
// CONFIG = { apiUrl: "/api/v2", timeout: 2000 }; // TypeError


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict which of the following lines will cause a compile-time error.

console.log("\n--- Student Exercise ---");

const USER = {
  id: 1,
  name: "Alice",
  roles: ["admin", "editor"]
};
console.log("Initial user:", USER);

// Line 1: Mutating a property
USER.name = "Bob";

// Line 2: Mutating an array within the object
USER.roles.push("viewer");

// Line 3: Reassigning the constant variable
// @ts-expect-error: This is the error the student is meant to find.
// We cannot reassign a variable declared with `const`.
USER = { id: 2, name: "Charlie", roles: ["guest"] };

// After making your prediction, comment out the line that causes the error
// and run the file.
console.log("Final user:", USER);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Initial value of PI: 3.14159
Initial CONFIG object: { apiUrl: '/api/v1', timeout: 5000 }
Mutated CONFIG object: { apiUrl: '/api/v1', timeout: 10000 }

--- Student Exercise ---
Initial user: { id: 1, name: 'Alice', roles: [ 'admin', 'editor' ] }
(The reassignment line `USER = ...` will cause a TypeError)
(After commenting it out, the final output will be:)
Final user: { id: 1, name: 'Bob', roles: [ 'admin', 'editor', 'viewer' ] }
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Believing `const` makes an object's properties immutable. This is a very common misconception. `const` only protects the variable's reference to the object.
// - Tip: To make an object's properties truly immutable, you can use `Object.freeze()`. However, `Object.freeze()` only performs a shallow freeze.
// - Tip: Use `const` by default for all variable declarations. Only switch to `let` if you know you will need to reassign the variable. This helps prevent accidental reassignments.
// -----------------------------------------------------------------------------