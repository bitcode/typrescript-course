// @ts-nocheck

// EXERCISE: switch Statement
//
// The `switch` statement provides a cleaner way to write a long `if/else if/else`
// chain when you are comparing a single value against multiple possible cases.
//
// Key features of `switch`:
// - It uses strict equality (`===`) for comparison.
// - The `break` statement is crucial. If you omit it, execution will "fall through"
//   to the next case block, which is sometimes desired but often a bug.
// - The `default` case is optional and runs if no other case matches.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `getDayOfWeek` function below.
// 2.  It takes a number `dayNumber` (from 1 to 7).
// 3.  The function should use a `switch` statement to return the corresponding
//     day of the week as a string:
//     - 1: "Sunday"
//     - 2: "Monday"
//     - 3: "Tuesday"
//     - 4: "Wednesday"
//     - 5: "Thursday"
//     - 6: "Friday"
//     - 7: "Saturday"
// 4.  If the `dayNumber` is not between 1 and 7, it should return "Invalid Day".
//     This is a perfect use for the `default` case.

function getDayOfWeek(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid Day";
  }
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the `getDayOfWeek` function should work.
//
console.log(`Day 1: ${getDayOfWeek(1)}`);   // Expected: Sunday
console.log(`Day 5: ${getDayOfWeek(5)}`);   // Expected: Thursday
console.log(`Day 7: ${getDayOfWeek(7)}`);   // Expected: Saturday
console.log(`Day 0: ${getDayOfWeek(0)}`);   // Expected: Invalid Day
console.log(`Day 8: ${getDayOfWeek(8)}`);   // Expected: Invalid Day

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Mistake**: Forgetting the `break` statement after each `case`. This causes
//   unintended "fall-through" where the code for the next case also executes.
// - **Tip**: You can group cases that should have the same result by listing
//   them sequentially without a `break`.
//   case 1:
//   case 2:
//     // code for both 1 and 2
//     break;
// - **Mistake**: Not including a `default` case to handle unexpected values.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-08-switch-statement.ts`
// 4.  Check the output against the "Expected" values.
//