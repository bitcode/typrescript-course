// @ts-nocheck

// EXERCISE: if/else Basics
//
// The `if/else` statement is the most fundamental conditional statement.
// It allows your program to execute a block of code if a condition is true,
// and a different block of code if the condition is false.
//
// The structure is:
// if (condition) {
//   // code to run if condition is true
// } else if (anotherCondition) {
//   // code to run if anotherCondition is true
// } else {
//   // code to run if all preceding conditions are false
// }

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `getTicketPrice` function.
// 2.  It takes one argument, `age`.
// 3.  The function should use an `if/else if/else` chain to determine the ticket price
//     based on the following rules:
//     - Age 0-12: "Child" ticket, price 5
//     - Age 13-17: "Teen" ticket, price 10
//     - Age 18-64: "Adult" ticket, price 15
//     - Age 65 and over: "Senior" ticket, price 8
// 4.  The function should return the price as a number.

function getTicketPrice(age) {
  if (age >= 65) {
    return 8;
  } else if (age >= 18) {
    return 15;
  } else if (age >= 13) {
    return 10;
  } else {
    return 5;
  }
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the `getTicketPrice` function should work.
//
console.log(`Age 5: Ticket price is ${getTicketPrice(5)}`);     // Expected: 5
console.log(`Age 12: Ticket price is ${getTicketPrice(12)}`);    // Expected: 5
console.log(`Age 13: Ticket price is ${getTicketPrice(13)}`);    // Expected: 10
console.log(`Age 18: Ticket price is ${getTicketPrice(18)}`);    // Expected: 15
console.log(`Age 64: Ticket price is ${getTicketPrice(64)}`);    // Expected: 15
console.log(`Age 65: Ticket price is ${getTicketPrice(65)}`);    // Expected: 8
console.log(`Age 100: Ticket price is ${getTicketPrice(100)}`);  // Expected: 8

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Mistake**: The order of conditions is very important. If you check `age >= 18`
//   before you check `age >= 65`, the senior price will never be applied, because
//   anyone over 65 is also over 18. Always check the most specific conditions first.
// - **Tip**: Make sure your conditions handle the boundaries correctly.
//   Using `<=` or `>=` is important for inclusive ranges.
// - **Mistake**: Creating overlapping conditions that lead to unexpected behavior.
//   Each age should only fall into one category.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-06-if-else-basics.ts`
// 4.  Check the output against the "Expected" values.
//