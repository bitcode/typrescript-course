// @ts-nocheck

// EXERCISE: Nested Conditionals
//
// Nested conditionals (`if` statements inside other `if` statements) are common
// for handling logic with multiple layers of conditions. However, they can
// quickly become difficult to read and debug.
//
// A common pattern is to check for "failure" or "edge" cases first and return early.
// This is often called a "guard clause" and can help flatten your code.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  The `getPermissions` function below is poorly written with deeply nested `if` statements.
// 2.  Your task is to debug and correct the logic.
// 3.  The function takes a `user` object, which has a `role` ('admin', 'editor', 'guest')
//     and a `status` ('active', 'inactive').
// 4.  The correct logic should be:
//     - If the user is an 'admin' and 'active', they should get 'All Permissions'.
//     - If the user is an 'editor' and 'active', they should get 'Write and Read'.
//     - If the user is a 'guest' and 'active', they should get 'Read-Only'.
//     - For any 'inactive' user, regardless of role, they should get 'No Permissions'.
//     - If the user object is `null` or `undefined`, it should also be 'No Permissions'.
//
// 5.  After fixing the logic, try to refactor the function to be "flatter" by using
//     guard clauses to handle the `null` user and inactive status cases first.

function getPermissions(user) {
  // Refactored implementation with guard clauses for clarity.

  // Guard clause for null/undefined user or inactive status
  if (!user || user.status === 'inactive') {
    return 'No Permissions';
  }

  // Now we only need to handle active users
  if (user.role === 'admin') {
    return 'All Permissions';
  } else if (user.role === 'editor') {
    return 'Write and Read';
  } else if (user.role === 'guest') {
    return 'Read-Only';
  }

  return 'No Permissions'; // Fallback for unknown roles
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the `getPermissions` function should work.
//
const admin = { role: 'admin', status: 'active' };
const inactiveAdmin = { role: 'admin', status: 'inactive' };
const editor = { role: 'editor', status: 'active' };
const inactiveEditor = { role: 'editor', status: 'inactive' };
const guest = { role: 'guest', status: 'active' };
const inactiveGuest = { role: 'guest', status: 'inactive' };

console.log(`Admin: ${getPermissions(admin)}`); // Expected: All Permissions
console.log(`Inactive Admin: ${getPermissions(inactiveAdmin)}`); // Expected: No Permissions
console.log(`Editor: ${getPermissions(editor)}`); // Expected: Write and Read
console.log(`Inactive Editor: ${getPermissions(inactiveEditor)}`); // Expected: No Permissions
console.log(`Guest: ${getPermissions(guest)}`); // Expected: Read-Only
console.log(`Inactive Guest: ${getPermissions(inactiveGuest)}`); // Expected: No Permissions
console.log(`Null User: ${getPermissions(null)}`); // Expected: No Permissions

// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-07-nested-conditionals.ts`
// 4.  Observe the incorrect output, then fix the function logic.
//