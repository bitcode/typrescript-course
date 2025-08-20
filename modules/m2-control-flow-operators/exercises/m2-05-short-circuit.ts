// @ts-nocheck

// EXERCISE: Short-Circuiting
//
// This exercise focuses on the "short-circuiting" behavior of logical operators.
// This is a powerful feature that goes beyond simple boolean logic.
//
// - `a || b`: If `a` is truthy, the expression evaluates to `a` without ever evaluating `b`.
// - `a && b`: If `a` is falsy, the expression evaluates to `a` without ever evaluating `b`.
//
// This allows for concise patterns, like providing default values or guarding against errors.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `getDisplayName` function.
//     It should return the `user.name` if it exists, otherwise it should return "Guest".
//     Use the `||` operator for this.
//
// 2.  Complete the `getProfileUrl` function.
//     It should return the `user.profile.url` if it exists.
//     If `user` is `null` or `user.profile` is `undefined`, it should return `null`
//     without causing an error. Use the `&&` operator to guard against errors.
//
// 3.  Look at the `logDebug` function calls. Predict which messages will be logged
//     and which functions will be called. Write your predictions in the comments.

// --- Function Implementations ---

function getDisplayName(user) {
  return (user && user.name) || 'Guest';
}

function getProfileUrl(user) {
  return (user && user.profile && user.profile.url) || null;
}

// --- Prediction Task ---

let callCount = 0;
function getSomeData() {
  callCount++;
  console.log('getSomeData was called!');
  return { value: 'some data' };
}

// Predictions:
const shouldFetch = true;
const data1 = shouldFetch && getSomeData();
// PREDICTION 1: Will 'getSomeData was called!' be logged? Yes
// PREDICTION 2: What will the value of `data1` be? { value: 'some data' }

const shouldNotFetch = false;
const data2 = shouldNotFetch && getSomeData();
// PREDICTION 3: Will 'getSomeData was called!' be logged? No
// PREDICTION 4: What will the value of `data2` be? false

// -----------------------------------------------------------------------------
//
// EXAMPLES & VERIFICATION:
//
// You can use these examples to verify that your functions are working correctly.
//
const userWithName = { name: 'Alice', profile: { url: '/users/alice' } };
const userWithoutName = { profile: { url: '/users/bob' } };
const userWithEmptyName = { name: '', profile: { url: '/users/charlie' } };
const nullUser = null;

console.log('--- getDisplayName ---');
console.log(`User with name: ${getDisplayName(userWithName)}`); // Expected: Alice
console.log(`User without name: ${getDisplayName(userWithoutName)}`); // Expected: Guest
console.log(`User with empty name: ${getDisplayName(userWithEmptyName)}`); // Expected: Guest (because '' is falsy)
console.log(`Null user: ${getDisplayName(nullUser)}`); // Expected: Guest

console.log('\n--- getProfileUrl ---');
console.log(`User with profile: ${getProfileUrl(userWithName)}`); // Expected: /users/alice
console.log(`Null user: ${getProfileUrl(nullUser)}`); // Expected: null

console.log('\n--- Prediction Verification ---');
console.log(`Final call count: ${callCount}`);

// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file with your implementations and predictions.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-05-short-circuit.ts`
// 4.  Check your function outputs and prediction results.
//