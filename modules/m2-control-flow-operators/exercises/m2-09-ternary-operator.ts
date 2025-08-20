// @ts-nocheck

// EXERCISE: Ternary Operator
//
// The conditional (or "ternary") operator is a concise way to write a simple
// `if/else` statement. It's the only JavaScript operator that takes three operands.
//
// The syntax is:
// condition ? valueIfTrue : valueIfFalse
//
// It's best used for simple assignments where you need to choose between two values.
// While you *can* nest them, it's often discouraged as it can make code very hard to read.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  The `getGreeting` function below uses a standard `if/else` statement.
// 2.  Your task is to refactor it into a single line using the ternary operator.
//
// 3.  The `canVote` function also uses an `if/else` statement.
// 4.  Refactor it to use the ternary operator as well.

// --- Original `getGreeting` function ---
function getGreeting_original(isMorning) {
  if (isMorning) {
    return 'Good morning!';
  } else {
    return 'Good afternoon!';
  }
}

// --- Refactored `getGreeting` function ---
function getGreeting(isMorning) {
  return isMorning ? 'Good morning!' : 'Good afternoon!';
}

// --- Original `canVote` function ---
function canVote_original(age) {
  let message;
  if (age >= 18) {
    message = 'You can vote.';
  } else {
    message = 'You cannot vote yet.';
  }
  return message;
}

// --- Refactored `canVote` function ---
function canVote(age) {
  return age >= 18 ? 'You can vote.' : 'You cannot vote yet.';
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the functions should work.
//
console.log('--- getGreeting ---');
console.log(`Morning: ${getGreeting(true)}`);     // Expected: Good morning!
console.log(`Afternoon: ${getGreeting(false)}`);  // Expected: Good afternoon!

console.log('\n--- canVote ---');
console.log(`Age 25: ${canVote(25)}`); // Expected: You can vote.
console.log(`Age 16: ${canVote(16)}`); // Expected: You cannot vote yet.

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Mistake**: Making the expression too complex. If your logic requires more
//   than a simple true/false check, an `if/else` statement is usually more readable.
// - **Tip**: The ternary operator has a low precedence, so if you use it within a
//   larger expression, you might need to wrap it in parentheses.
//   `const message = 'You are ' + (age >= 18 ? 'an adult' : 'a minor');`
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-09-ternary-operator.ts`
// 4.  Check the output against the "Expected" values.
//