/**
 * @file m1-13-reference-sharing.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise is a debugging challenge involving unintentional mutation through shared references.
 * A common bug in JavaScript occurs when an object is passed to a function and mutated,
 * affecting other parts of the program that hold a reference to that same object.
 */

// @learning-objective: Be able to debug a function that unintentionally mutates an object passed by reference and fix it by creating a copy.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to see how a function can mutate an object.
// 2. Analyze the 'Student Exercise'. The `addRole` function is buggy because it
//    mutates the original user object.
// 3. Your task is to fix the `addRole` function so that it returns a *new* user
//    object with the added role, leaving the original object unchanged.
// 4. Run the file to verify your fix.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This function mutates the object that is passed into it.

console.log("--- Code Demonstration ---");

function grantAdmin(user) {
  user.isAdmin = true;
}

const demoUser = { name: "Charlie" };
console.log("Before granting admin:", demoUser);

grantAdmin(demoUser); // The user object is mutated.

console.log("After granting admin:", demoUser);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Fix the `addRole` function to be non-mutating.

console.log("\n--- Student Exercise ---");

const originalUser = {
  id: 1,
  name: "Diana",
  roles: ["reader"]
};

/**
 * BUGGY: This function mutates the original user object.
 * FIX: Modify it to return a new user object with the new role.
 * @param user The user object.
 * @param role The role to add.
 */
function addRole(user, role) {
  // To fix this, we need to create a copy of the user object first.
  // A shallow copy is sufficient here.
  const newUser = {
    ...user, // Copy top-level properties
    roles: [...user.roles, role] // Copy the roles array and add the new one
  };
  return newUser;
}

const userWithNewRole = addRole(originalUser, "writer");

console.log("Original User:", originalUser);
console.log("User with New Role:", userWithNewRole);

// Verification: Check if the original user object was mutated.
const wasMutated = originalUser.roles.length !== 1;
console.log("Was the original user mutated?", wasMutated);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Before granting admin: { name: 'Charlie' }
After granting admin: { name: 'Charlie', isAdmin: true }

--- Student Exercise ---
Original User: { id: 1, name: 'Diana', roles: [ 'reader' ] }
User with New Role: { id: 1, name: 'Diana', roles: [ 'reader', 'writer' ] }
Was the original user mutated? false
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Modifying the input object directly (`user.roles.push(role);`) inside the function. This is a "side effect" and makes the function's behavior less predictable.
// - Tip: Functions that modify their inputs are said to be "mutating". Functions that return new values without changing their inputs are "non-mutating" or "pure". Pure functions are often easier to reason about and test.
// - Tip: The spread syntax (`...`) is a powerful and concise way to create shallow copies of objects and arrays, making it easy to write non-mutating functions.
// -----------------------------------------------------------------------------