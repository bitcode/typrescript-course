/**
 * @file m3-09-global-vs-function-scope.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates global and function scope in JavaScript/TypeScript.
 * It explores how variables are accessible in different scopes, variable shadowing,
 * and the scope chain that determines variable resolution order.
 */

// @learning-objective: Be able to predict variable accessibility based on scope rules, understand variable shadowing, and trace the scope chain for variable resolution.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand scope concepts.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by analyzing scope behavior.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Global vs Function Scope ---");

// Part 1: Global Scope Variables
// Variables declared at the top level are in global scope
let globalVariable = "I'm global";
const globalConstant = 42;
var globalVar = "Global var";

function demonstrateGlobalAccess(): void {
    // Functions can access global variables
    console.log(`Inside function - globalVariable: ${globalVariable}`);
    console.log(`Inside function - globalConstant: ${globalConstant}`);
    console.log(`Inside function - globalVar: ${globalVar}`);
}

console.log("1. Global scope access:");
console.log(`Outside function - globalVariable: ${globalVariable}`);
demonstrateGlobalAccess();

// Part 2: Function Scope Variables
function demonstrateFunctionScope(): void {
    // Variables declared inside a function are function-scoped
    let functionVariable = "I'm function-scoped";
    const functionConstant = 100;
    var functionVar = "Function var";
    
    console.log(`Inside function - functionVariable: ${functionVariable}`);
    console.log(`Inside function - functionConstant: ${functionConstant}`);
    console.log(`Inside function - functionVar: ${functionVar}`);
}

console.log("\n2. Function scope:");
demonstrateFunctionScope();

// This would cause an error if uncommented:
// console.log(functionVariable); // ReferenceError: functionVariable is not defined

// Part 3: Variable Shadowing
let shadowedVariable = "Global value";

function demonstrateShadowing(): void {
    let shadowedVariable = "Function value"; // Shadows the global variable
    console.log(`Inside function - shadowedVariable: ${shadowedVariable}`);
    
    // Inner function with more shadowing
    function innerFunction(): void {
        let shadowedVariable = "Inner function value"; // Shadows both outer scopes
        console.log(`Inside inner function - shadowedVariable: ${shadowedVariable}`);
    }
    
    innerFunction();
    console.log(`Back in outer function - shadowedVariable: ${shadowedVariable}`);
}

console.log("\n3. Variable shadowing:");
console.log(`Global scope - shadowedVariable: ${shadowedVariable}`);
demonstrateShadowing();
console.log(`Back in global scope - shadowedVariable: ${shadowedVariable}`);

// Part 4: Scope Chain and Variable Resolution
let outerVar = "Outer";

function outerFunction(): void {
    let middleVar = "Middle";
    
    function innerFunction(): void {
        let innerVar = "Inner";
        
        // Can access variables from all outer scopes
        console.log(`innerVar: ${innerVar}`);
        console.log(`middleVar: ${middleVar}`);
        console.log(`outerVar: ${outerVar}`);
        console.log(`globalVariable: ${globalVariable}`);
    }
    
    innerFunction();
    
    // Cannot access innerVar here
    // console.log(innerVar); // Would cause ReferenceError
}

console.log("\n4. Scope chain:");
outerFunction();

// Part 5: Function Parameters and Scope
function demonstrateParameterScope(param1: string, param2: number): void {
    // Parameters are function-scoped
    console.log(`param1: ${param1}`);
    console.log(`param2: ${param2}`);
    
    // Parameters can be shadowed by local variables
    let param1 = "Shadowed parameter"; // This shadows the parameter
    console.log(`Shadowed param1: ${param1}`);
}

console.log("\n5. Parameter scope:");
demonstrateParameterScope("Original", 123);

// Part 6: var vs let/const in Function Scope
function demonstrateVarBehavior(): void {
    console.log("Before declarations:");
    
    // var is hoisted and initialized with undefined
    console.log(`varVariable: ${varVariable}`); // undefined, not an error
    
    // let and const are hoisted but not initialized (Temporal Dead Zone)
    // console.log(letVariable); // Would cause ReferenceError
    // console.log(constVariable); // Would cause ReferenceError
    
    var varVariable = "var value";
    let letVariable = "let value";
    const constVariable = "const value";
    
    console.log("After declarations:");
    console.log(`varVariable: ${varVariable}`);
    console.log(`letVariable: ${letVariable}`);
    console.log(`constVariable: ${constVariable}`);
}

console.log("\n6. var vs let/const hoisting:");
demonstrateVarBehavior();

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Predict the output of the following code snippets

// Exercise 1: Scope Resolution
let exerciseVar = "Global";

function exercise1(): void {
    console.log("Exercise 1 - Before local declaration:");
    console.log(`exerciseVar: ${exerciseVar}`);
    
    let exerciseVar = "Local";
    console.log("Exercise 1 - After local declaration:");
    console.log(`exerciseVar: ${exerciseVar}`);
}

exercise1();
console.log("Exercise 1 - Back in global:");
console.log(`exerciseVar: ${exerciseVar}`);

// Exercise 2: Nested Function Scope
function exercise2(): void {
    let level1 = "Level 1";
    
    function nested1(): void {
        let level2 = "Level 2";
        
        function nested2(): void {
            let level3 = "Level 3";
            console.log("Exercise 2 - From deepest level:");
            console.log(`level1: ${level1}`);
            console.log(`level2: ${level2}`);
            console.log(`level3: ${level3}`);
        }
        
        nested2();
        console.log("Exercise 2 - From middle level:");
        console.log(`level1: ${level1}`);
        console.log(`level2: ${level2}`);
        // console.log(`level3: ${level3}`); // Would cause error
    }
    
    nested1();
    console.log("Exercise 2 - From outer level:");
    console.log(`level1: ${level1}`);
    // console.log(`level2: ${level2}`); // Would cause error
}

exercise2();

// Exercise 3: Function Declarations and Scope
function exercise3(): void {
    console.log("Exercise 3 - Function hoisting:");
    
    // Function declarations are hoisted completely
    console.log(`hoistedFunction(): ${hoistedFunction()}`);
    
    function hoistedFunction(): string {
        return "I'm hoisted!";
    }
    
    // Function expressions are not hoisted
    // console.log(notHoisted()); // Would cause error
    
    const notHoisted = function(): string {
        return "I'm not hoisted!";
    };
    
    console.log(`notHoisted(): ${notHoisted()}`);
}

exercise3();

// Exercise 4: Scope and Closures Preview
function createCounter(): () => number {
    let count = 0;
    
    return function(): number {
        count++;
        return count;
    };
}

console.log("Exercise 4 - Closure scope:");
const counter1 = createCounter();
const counter2 = createCounter();

console.log(`counter1(): ${counter1()}`); // 1
console.log(`counter1(): ${counter1()}`); // 2
console.log(`counter2(): ${counter2()}`); // 1 (separate scope)
console.log(`counter1(): ${counter1()}`); // 3

// Exercise 5: Global Variable Modification
let globalCounter = 0;

function incrementGlobal(): void {
    globalCounter++; // Modifying global variable
    console.log(`Global counter incremented to: ${globalCounter}`);
}

function incrementLocal(): void {
    let globalCounter = 10; // Shadows global variable
    globalCounter++; // Modifying local variable
    console.log(`Local counter incremented to: ${globalCounter}`);
}

console.log("Exercise 5 - Global vs local modification:");
console.log(`Initial global counter: ${globalCounter}`);
incrementGlobal();
console.log(`After incrementGlobal: ${globalCounter}`);
incrementLocal();
console.log(`After incrementLocal: ${globalCounter}`);

// Exercise 6: Function Scope with Loops
function demonstrateLoopScope(): void {
    console.log("Exercise 6 - Loop scope with var:");
    
    for (var i = 0; i < 3; i++) {
        // var is function-scoped, not block-scoped
    }
    console.log(`var i after loop: ${i}`); // i is still accessible
    
    console.log("Exercise 6 - Loop scope with let:");
    for (let j = 0; j < 3; j++) {
        // let is block-scoped
    }
    // console.log(`let j after loop: ${j}`); // Would cause ReferenceError
    console.log("let j is not accessible after loop (as expected)");
}

demonstrateLoopScope();

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Global vs Function Scope ---
1. Global scope access:
Outside function - globalVariable: I'm global
Inside function - globalVariable: I'm global
Inside function - globalConstant: 42
Inside function - globalVar: Global var

2. Function scope:
Inside function - functionVariable: I'm function-scoped
Inside function - functionConstant: 100
Inside function - functionVar: Function var

3. Variable shadowing:
Global scope - shadowedVariable: Global value
Inside function - shadowedVariable: Function value
Inside inner function - shadowedVariable: Inner function value
Back in outer function - shadowedVariable: Function value
Back in global scope - shadowedVariable: Global value

4. Scope chain:
innerVar: Inner
middleVar: Middle
outerVar: Outer
globalVariable: I'm global

5. Parameter scope:
param1: Original
param2: 123
Shadowed param1: Shadowed parameter

6. var vs let/const hoisting:
Before declarations:
varVariable: undefined
After declarations:
varVariable: var value
letVariable: let value
constVariable: const value

--- Student Exercise ---
Exercise 1 - Before local declaration:
exerciseVar: Global
Exercise 1 - After local declaration:
exerciseVar: Local
Exercise 1 - Back in global:
exerciseVar: Global
Exercise 2 - From deepest level:
level1: Level 1
level2: Level 2
level3: Level 3
Exercise 2 - From middle level:
level1: Level 1
level2: Level 2
Exercise 2 - From outer level:
level1: Level 1
Exercise 3 - Function hoisting:
hoistedFunction(): I'm hoisted!
notHoisted(): I'm not hoisted!
Exercise 4 - Closure scope:
counter1(): 1
counter1(): 2
counter2(): 1
counter1(): 3
Exercise 5 - Global vs local modification:
Initial global counter: 0
Global counter incremented to: 1
After incrementGlobal: 1
Local counter incremented to: 11
After incrementLocal: 1
Exercise 6 - Loop scope with var:
var i after loop: 3
Exercise 6 - Loop scope with let:
let j is not accessible after loop (as expected)
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Assuming variables declared inside functions are accessible outside them.
// - Mistake: Not understanding that variable shadowing creates a new variable, it doesn't modify the outer one.
// - Tip: Use `let` and `const` instead of `var` to avoid unexpected hoisting behavior.
// - Tip: Be careful with variable shadowing - it can make code confusing and hide bugs.
// - Tip: The scope chain allows inner functions to access outer variables, but not vice versa.
// - Tip: Function parameters are function-scoped and can be shadowed by local variables.
// -----------------------------------------------------------------------------
