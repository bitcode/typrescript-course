// @ts-nocheck

// EXERCISE: do...while Loops
//
// The `do...while` loop is a variant of the `while` loop. The key difference is
// that the loop's body is executed *at least once* before the condition is checked.
//
// The syntax is:
// do {
//   // code to execute
// } while (condition);
//
// This is useful for situations where you need to perform an action first and
// then decide if you should repeat it, like prompting a user for input.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `createMenu` function.
// 2.  This function simulates a simple command-line menu. It takes an array of
//     "user inputs" to avoid needing real user interaction.
// 3.  The function should use a `do...while` loop to process the inputs.
// 4.  The loop should:
//     - Take the next command from the `inputs` array.
//     - Log a message based on the command:
//       - "save": "Saving file..."
//       - "load": "Loading file..."
//       - "exit": "Exiting program."
//       - Any other command: "Unknown command: [command]"
//     - The loop must stop when the command is "exit".

function createMenu(inputs) {
  let i = 0;
  let command;

  do {
    command = inputs[i];
    i++;

    switch (command) {
      case 'save':
        console.log('Saving file...');
        break;
      case 'load':
        console.log('Loading file...');
        break;
      case 'exit':
        console.log('Exiting program.');
        break;
      default:
        console.log(`Unknown command: ${command}`);
        break;
    }
  } while (command !== 'exit' && i < inputs.length);
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the `createMenu` function should work.
//
console.log('--- Menu 1 ---');
const menuInputs1 = ['save', 'load', 'invalid', 'exit'];
createMenu(menuInputs1);
// Expected output:
// Saving file...
// Loading file...
// Unknown command: invalid
// Exiting program.

console.log('\n--- Menu 2 (starts with exit) ---');
const menuInputs2 = ['exit', 'save'];
createMenu(menuInputs2);
// Expected output:
// Exiting program.

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Managing State**: You'll need a variable to keep track of your position
//   in the `inputs` array (e.g., an index `i`). You'll also need a variable
//   to hold the current command.
//
// - **Loop Condition**: The `while` condition at the end is crucial. Make sure
//   it correctly checks if the loop should continue.
//
// - **Why `do...while`?**: Notice that even if the first command is "exit", the
//   loop body runs once to process it. This is the primary use case for a
//   `do...while` loop over a standard `while` loop.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-13-do-while-loops.ts`
// 4.  Check the output against the "Expected" values.
//