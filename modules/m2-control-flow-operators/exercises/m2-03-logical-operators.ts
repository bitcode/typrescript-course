// @ts-nocheck

// EXERCISE: Logical Operators
//
// This exercise is focused on logical operators, which are used to combine or invert boolean values.
// They are essential for creating more complex conditional logic.
//
// The main logical operators are:
// - Logical AND (`&&`): Returns `true` only if both operands are `true`.
// - Logical OR (`||`): Returns `true` if at least one of the operands is `true`.
// - Logical NOT (`!`): Inverts the boolean value of its operand (`true` becomes `false`, and vice-versa).

// -----------------------------------------------------------------------------
//
// A key concept with `&&` and `||` is **short-circuiting**.
//
// - For `a && b`, if `a` is falsy, the expression short-circuits and `b` is never evaluated.
// - For `a || b`, if `a` is truthy, the expression short-circuits and `b` is never evaluated.
//
// This is not just a performance optimization; it's a reliable behavior you can use to your advantage,
// for example, to avoid errors like trying to access a property on a `null` object:
// `if (user && user.isLoggedIn) { ... }`

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `canAccess` function below.
// 2.  It takes two boolean arguments: `isLoggedIn` and `hasPermission`.
// 3.  The function should return `true` only if the user is logged in AND has permission.
//
// 4.  Complete the `canView` function.
// 5.  It takes two boolean arguments: `isLoggedIn` and `isGuest`.
// 6.  The function should return `true` if the user is logged in OR is a guest.
//
// 7. Complete the `isNotAdmin` function.
// 8. It takes one boolean argument: `isAdmin`.
// 9. The function should return `true` if the user is NOT an admin.

function canAccess(isLoggedIn, hasPermission) {
  return isLoggedIn && hasPermission;
}

function canView(isLoggedIn, isGuest) {
  return isLoggedIn || isGuest;
}

function isNotAdmin(isAdmin) {
  return !isAdmin;
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the functions should work.
//
console.log('--- canAccess ---');
console.log(`Logged In, Has Permission: ${canAccess(true, true)}`);     // Expected: true
console.log(`Logged In, No Permission: ${canAccess(true, false)}`);    // Expected: false
console.log(`Logged Out, Has Permission: ${canAccess(false, true)}`);   // Expected: false
console.log(`Logged Out, No Permission: ${canAccess(false, false)}`);  // Expected: false

console.log('\n--- canView ---');
console.log(`Logged In, Not Guest: ${canView(true, false)}`);      // Expected: true
console.log(`Logged In, Is Guest: ${canView(true, true)}`);       // Expected: true
console.log(`Logged Out, Is Guest: ${canView(false, true)}`);      // Expected: true
console.log(`Logged Out, Not Guest: ${canView(false, false)}`);   // Expected: false

console.log('\n--- isNotAdmin ---');
console.log(`Is Admin: ${isNotAdmin(true)}`);      // Expected: false
console.log(`Is Not Admin: ${isNotAdmin(false)}`);   // Expected: true

// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-03-logical-operators.ts`
// 4.  Check the output against the "Expected" values.
//