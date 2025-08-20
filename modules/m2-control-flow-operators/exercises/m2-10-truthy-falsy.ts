// @ts-nocheck

// EXERCISE: Truthy and Falsy Values
//
// In JavaScript, every value has an inherent boolean value. When a non-boolean
// value is used in a boolean context (like an `if` condition), it is coerced
// into either `true` or `false`.
//
// There are only a handful of "falsy" values. Everything else is "truthy".
//
// The 6 Falsy Values:
// 1. `false`
// 2. `0` (the number zero)
// 3. `""` (an empty string)
// 4. `null`
// 5. `undefined`
// 6. `NaN` (Not a Number)
//
// Everything else is truthy, including:
// - Any non-empty string (e.g., "hello", "0", "false")
// - Any non-zero number (e.g., 1, -1, 0.5)
// - Empty objects `{}`
// - Empty arrays `[]`

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Look at the `valuesToTest` array below.
// 2.  For each value, predict whether it is "truthy" or "falsy".
// 3.  Complete the `testTruthiness` function. It should iterate over the array.
// 4.  Inside the loop, use an `if` statement to check the truthiness of each value.
// 5.  Log a message to the console for each value, indicating whether it is
//     truthy or falsy, like this:
//     "The value 'hello' is truthy."
//     "The value 0 is falsy."

const valuesToTest = [
  false,
  0,
  '',
  null,
  undefined,
  NaN,
  'hello',
  '0',
  'false',
  -1,
  1,
  {},
  [],
  [0],
  () => {},
];

function testTruthiness() {
  for (const value of valuesToTest) {
    let valueAsString;
    if (typeof value === 'object' && value !== null) {
      valueAsString = JSON.stringify(value);
    } else if (typeof value === 'function') {
      valueAsString = '() => {}';
    } else {
      valueAsString = String(value);
    }

    if (value) {
      console.log(`The value '${valueAsString}' is truthy.`);
    } else {
      console.log(`The value ${valueAsString} is falsy.`);
    }
  }
}

// -----------------------------------------------------------------------------
//
// HINTS:
//
// - You can use a `for...of` loop to iterate through `valuesToTest`.
// - `NaN` is tricky to display in a string. `String(NaN)` results in "NaN".
// - An empty object `{}` might be displayed as `[object Object]` in a string template.
//   You can use `JSON.stringify()` for a better representation of objects and arrays.

// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-10-truthy-falsy.ts`
// 4.  Compare the output to your predictions.
//