/**
 * @file m3-10-block-scope-let-const.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates block scope with let and const in TypeScript.
 * It explores how block scope differs from function scope, the behavior of let and const
 * in different block contexts, and common patterns that leverage block scoping.
 */

// @learning-objective: Be able to understand block scope boundaries, predict variable accessibility with let and const, and use block scope effectively in loops, conditionals, and other block statements.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand block scope.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by analyzing block scope behavior.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Block Scope with let and const ---");

// Part 1: Basic Block Scope
function demonstrateBasicBlockScope(): void {
    console.log("1. Basic block scope:");
    
    let outerLet = "Outer let";
    const outerConst = "Outer const";
    
    {
        // This is a block - creates new scope for let and const
        let blockLet = "Block let";
        const blockConst = "Block const";
        
        console.log(`Inside block - outerLet: ${outerLet}`);
        console.log(`Inside block - outerConst: ${outerConst}`);
        console.log(`Inside block - blockLet: ${blockLet}`);
        console.log(`Inside block - blockConst: ${blockConst}`);
    }
    
    console.log(`Outside block - outerLet: ${outerLet}`);
    console.log(`Outside block - outerConst: ${outerConst}`);
    // console.log(`Outside block - blockLet: ${blockLet}`); // Would cause ReferenceError
    // console.log(`Outside block - blockConst: ${blockConst}`); // Would cause ReferenceError
}

demonstrateBasicBlockScope();

// Part 2: Block Scope in Conditionals
function demonstrateConditionalScope(): void {
    console.log("\n2. Block scope in conditionals:");
    
    let condition = true;
    
    if (condition) {
        let ifLet = "Inside if block";
        const ifConst = "If block constant";
        
        console.log(`Inside if - ifLet: ${ifLet}`);
        console.log(`Inside if - ifConst: ${ifConst}`);
    }
    
    // Variables declared in if block are not accessible here
    // console.log(ifLet); // Would cause ReferenceError
    
    if (condition) {
        let message = "First if";
        console.log(`First if - message: ${message}`);
    } else {
        let message = "Else block"; // Different scope, same variable name is OK
        console.log(`Else - message: ${message}`);
    }
    
    // Another if block - can reuse variable names
    if (!condition) {
        let message = "Second if"; // Different scope again
        console.log(`Second if - message: ${message}`);
    }
}

demonstrateConditionalScope();

// Part 3: Block Scope in Loops
function demonstrateLoopScope(): void {
    console.log("\n3. Block scope in loops:");
    
    // for loop with let - each iteration gets its own scope
    console.log("for loop with let:");
    for (let i = 0; i < 3; i++) {
        let loopVar = `Iteration ${i}`;
        console.log(`Loop iteration ${i} - loopVar: ${loopVar}`);
    }
    // console.log(i); // Would cause ReferenceError - i is not accessible
    
    // Demonstrate that each iteration has its own scope
    const functions: (() => void)[] = [];
    for (let i = 0; i < 3; i++) {
        functions.push(() => {
            console.log(`Closure captured i: ${i}`);
        });
    }
    
    console.log("Calling closures created in loop:");
    functions.forEach(fn => fn());
}

demonstrateLoopScope();

// Part 4: Block Scope vs var
function demonstrateVarVsLetConst(): void {
    console.log("\n4. var vs let/const in blocks:");
    
    {
        var varInBlock = "var in block";
        let letInBlock = "let in block";
        const constInBlock = "const in block";
    }
    
    // var ignores block scope - it's function scoped
    console.log(`Outside block - varInBlock: ${varInBlock}`);
    
    // let and const respect block scope
    // console.log(`Outside block - letInBlock: ${letInBlock}`); // Would cause ReferenceError
    // console.log(`Outside block - constInBlock: ${constInBlock}`); // Would cause ReferenceError
    
    // Demonstrate in loops
    console.log("Loop with var:");
    for (var j = 0; j < 3; j++) {
        // var j is function-scoped
    }
    console.log(`After loop - var j: ${j}`); // j is still accessible
    
    console.log("Loop with let:");
    for (let k = 0; k < 3; k++) {
        // let k is block-scoped to the loop
    }
    // console.log(`After loop - let k: ${k}`); // Would cause ReferenceError
}

demonstrateVarVsLetConst();

// Part 5: Nested Block Scopes
function demonstrateNestedBlocks(): void {
    console.log("\n5. Nested block scopes:");
    
    let level1 = "Level 1";
    
    {
        let level2 = "Level 2";
        console.log(`Outer block - level1: ${level1}`);
        console.log(`Outer block - level2: ${level2}`);
        
        {
            let level3 = "Level 3";
            console.log(`Inner block - level1: ${level1}`);
            console.log(`Inner block - level2: ${level2}`);
            console.log(`Inner block - level3: ${level3}`);
        }
        
        console.log(`Back in outer block - level2: ${level2}`);
        // console.log(`Back in outer block - level3: ${level3}`); // Would cause ReferenceError
    }
    
    console.log(`Function scope - level1: ${level1}`);
    // console.log(`Function scope - level2: ${level2}`); // Would cause ReferenceError
}

demonstrateNestedBlocks();

// Part 6: Block Scope with Switch Statements
function demonstrateSwitchScope(): void {
    console.log("\n6. Block scope in switch statements:");
    
    const value = 1;
    
    switch (value) {
        case 1: {
            // Using block to create scope
            let caseVar = "Case 1 variable";
            console.log(`Case 1 - caseVar: ${caseVar}`);
            break;
        }
        case 2: {
            // Can reuse variable name in different case block
            let caseVar = "Case 2 variable";
            console.log(`Case 2 - caseVar: ${caseVar}`);
            break;
        }
        default: {
            let caseVar = "Default variable";
            console.log(`Default - caseVar: ${caseVar}`);
        }
    }
}

demonstrateSwitchScope();

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Predict the output and analyze the scope behavior

// Exercise 1: Block Scope Boundaries
function exercise1(): void {
    console.log("Exercise 1 - Block scope boundaries:");
    
    let x = "outer";
    
    if (true) {
        let x = "inner"; // Shadows outer x
        console.log(`Inside if - x: ${x}`);
        
        {
            let x = "nested"; // Shadows both outer scopes
            console.log(`Inside nested block - x: ${x}`);
        }
        
        console.log(`Back in if - x: ${x}`);
    }
    
    console.log(`Outside if - x: ${x}`);
}

exercise1();

// Exercise 2: Loop Scope Behavior
function exercise2(): void {
    console.log("Exercise 2 - Loop scope behavior:");
    
    // Create an array of functions using let
    const letFunctions: (() => void)[] = [];
    for (let i = 0; i < 3; i++) {
        letFunctions.push(() => console.log(`let function ${i}`));
    }
    
    // Create an array of functions using var
    const varFunctions: (() => void)[] = [];
    for (var i = 0; i < 3; i++) {
        varFunctions.push(() => console.log(`var function ${i}`));
    }
    
    console.log("Calling let functions:");
    letFunctions.forEach(fn => fn());
    
    console.log("Calling var functions:");
    varFunctions.forEach(fn => fn());
}

exercise2();

// Exercise 3: Temporal Dead Zone in Blocks
function exercise3(): void {
    console.log("Exercise 3 - Temporal Dead Zone:");
    
    let x = "outer x";
    
    {
        console.log(`Before declaration - outer x: ${x}`);
        
        // This would cause ReferenceError if uncommented:
        // console.log(`Before declaration - inner x: ${x}`); // TDZ error
        
        let x = "inner x"; // This shadows the outer x
        console.log(`After declaration - inner x: ${x}`);
    }
    
    console.log(`Back outside - x: ${x}`);
}

exercise3();

// Exercise 4: const in Block Scope
function exercise4(): void {
    console.log("Exercise 4 - const in block scope:");
    
    const config = { name: "global config" };
    
    {
        const config = { name: "block config" }; // Shadows outer const
        console.log(`Inside block - config:`, config);
        
        // Can modify properties of const object
        config.name = "modified block config";
        console.log(`Modified block config:`, config);
    }
    
    console.log(`Outside block - config:`, config);
}

exercise4();

// Exercise 5: Block Scope with Try-Catch
function exercise5(): void {
    console.log("Exercise 5 - Block scope with try-catch:");
    
    try {
        let tryVar = "try block variable";
        console.log(`In try - tryVar: ${tryVar}`);
        
        // Simulate an error
        throw new Error("Test error");
    } catch (error) {
        let catchVar = "catch block variable";
        console.log(`In catch - catchVar: ${catchVar}`);
        console.log(`In catch - error: ${error.message}`);
        
        // tryVar is not accessible here
        // console.log(tryVar); // Would cause ReferenceError
    } finally {
        let finallyVar = "finally block variable";
        console.log(`In finally - finallyVar: ${finallyVar}`);
        
        // Neither tryVar nor catchVar are accessible here
    }
    
    // None of the block variables are accessible here
}

exercise5();

// Exercise 6: Practical Block Scope Usage
function exercise6(): void {
    console.log("Exercise 6 - Practical block scope usage:");
    
    const numbers = [1, 2, 3, 4, 5];
    
    // Use block scope to create temporary variables
    {
        let sum = 0;
        let count = 0;
        
        for (const num of numbers) {
            sum += num;
            count++;
        }
        
        const average = sum / count;
        console.log(`Average: ${average}`);
    }
    
    // sum, count, and average are not accessible here
    
    // Another block for different calculation
    {
        let max = numbers[0];
        let min = numbers[0];
        
        for (const num of numbers) {
            if (num > max) max = num;
            if (num < min) min = num;
        }
        
        console.log(`Range: ${min} to ${max}`);
    }
    
    // max and min are not accessible here
}

exercise6();

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Block Scope with let and const ---
1. Basic block scope:
Inside block - outerLet: Outer let
Inside block - outerConst: Outer const
Inside block - blockLet: Block let
Inside block - blockConst: Block const
Outside block - outerLet: Outer let
Outside block - outerConst: Outer const

2. Block scope in conditionals:
Inside if - ifLet: Inside if block
Inside if - ifConst: If block constant
First if - message: First if

3. Block scope in loops:
for loop with let:
Loop iteration 0 - loopVar: Iteration 0
Loop iteration 1 - loopVar: Iteration 1
Loop iteration 2 - loopVar: Iteration 2
Calling closures created in loop:
Closure captured i: 0
Closure captured i: 1
Closure captured i: 2

4. var vs let/const in blocks:
Outside block - varInBlock: var in block
Loop with var:
After loop - var j: 3
Loop with let:

5. Nested block scopes:
Outer block - level1: Level 1
Outer block - level2: Level 2
Inner block - level1: Level 1
Inner block - level2: Level 2
Inner block - level3: Level 3
Back in outer block - level2: Level 2
Function scope - level1: Level 1

6. Block scope in switch statements:
Case 1 - caseVar: Case 1 variable

--- Student Exercise ---
Exercise 1 - Block scope boundaries:
Inside if - x: inner
Inside nested block - x: nested
Back in if - x: inner
Outside if - x: outer
Exercise 2 - Loop scope behavior:
Calling let functions:
let function 0
let function 1
let function 2
Calling var functions:
var function 3
var function 3
var function 3
Exercise 3 - Temporal Dead Zone:
Before declaration - outer x: outer x
After declaration - inner x: inner x
Back outside - x: outer x
Exercise 4 - const in block scope:
Inside block - config: { name: 'block config' }
Modified block config: { name: 'modified block config' }
Outside block - config: { name: 'global config' }
Exercise 5 - Block scope with try-catch:
In try - tryVar: try block variable
In catch - catchVar: catch block variable
In catch - error: Test error
In finally - finallyVar: finally block variable
Exercise 6 - Practical block scope usage:
Average: 3
Range: 1 to 5
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Assuming var respects block scope - it doesn't, only function scope.
// - Mistake: Trying to access let/const variables before their declaration within the same block (Temporal Dead Zone).
// - Tip: Use block scope to limit variable lifetime and prevent naming conflicts.
// - Tip: let and const in loops create a new binding for each iteration, which is crucial for closures.
// - Tip: Use blocks `{}` to create scope even without control structures when you need temporary variables.
// - Tip: Block scope helps prevent accidental variable reuse and makes code more maintainable.
// -----------------------------------------------------------------------------
