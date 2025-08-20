/**
 * @file m1-12-heap-objects.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates how non-primitive types (objects, arrays) are stored on the heap.
 * When an object is assigned from one variable to another, the reference (memory address)
 * to the object is copied, not the object itself. This is "copy by reference".
 * Both variables point to the exact same object in memory.
 */

// @learning-objective: Be able to predict the outcome of mutating an object through one reference and observing it through another.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand how object references are copied.
// 2. In the 'Student Exercise' section, predict the final state of the `userA`
//    and `userB` objects after the mutations.
// 3. Run the file to verify your prediction.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows that changing an object through one variable affects the other.

console.log("--- Code Demonstration ---");

// `playerA` holds a reference to an object on the heap.
let playerA = { name: "Alice", score: 100 };

// The reference is copied to `playerB`. Both variables now point to the SAME object.
let playerB = playerA;

console.log(`Initial state: playerA.name=${playerA.name}, playerB.name=${playerB.name}`);

// Mutating the object through `playerB`'s reference...
playerB.name = "Bob";

// ...is visible through `playerA`'s reference, because it's the same object.
console.log(`After mutation: playerA.name=${playerA.name}, playerB.name=${playerB.name}`);

// The `===` operator confirms they point to the same object in memory.
console.log(`Are playerA and playerB the same object?`, playerA === playerB);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the final state of the user objects.

console.log("\n--- Student Exercise ---");

const userA = {
  username: "alex",
  profile: {
    level: 10,
    rank: "Gold"
  }
};

const userB = userA;
const userC = {
  username: "alex",
  profile: {
    level: 10,
    rank: "Gold"
  }
};

// Mutate the object using the `userA` reference.
userA.profile.level = 11;

// Prediction for userB.profile.level:
console.log("1. userB.profile.level:", userB.profile.level);

// Prediction for userC.profile.level:
console.log("2. userC.profile.level:", userC.profile.level);

// Prediction for userA === userB:
console.log("3. Is userA the same object as userB?", userA === userB);

// Prediction for userA === userC:
console.log("4. Is userA the same object as userC?", userA === userC);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Initial state: playerA.name=Alice, playerB.name=Alice
After mutation: playerA.name=Bob, playerB.name=Bob
Are playerA and playerB the same object? true

--- Student Exercise ---
1. userB.profile.level: 11
2. userC.profile.level: 10
3. Is userA the same object as userB? true
4. Is userA the same object as userC? false
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Thinking `let userB = userA;` creates a new copy of the object. It only copies the reference (the "arrow" pointing to the object's location in memory).
// - Tip: Think of the heap as a big storage area and variables as labels with arrows. `let userB = userA;` just creates a new label `userB` and points its arrow to the same thing `userA`'s arrow points to.
// - Tip: To create a true, independent copy of an object, you need to perform a "deep copy" or "clone". A simple way to shallow copy is using the spread syntax: `let userC = { ...userA };`.
// -----------------------------------------------------------------------------