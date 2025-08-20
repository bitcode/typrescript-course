/**
 * @file m3-11-hoisting-and-tdz.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates variable hoisting and the Temporal Dead Zone (TDZ) in JavaScript/TypeScript.
 * It explores how var, let, const, and function declarations are hoisted differently,
 * and how the TDZ prevents access to let/const variables before their declaration.
 */

// @learning-objective: Be able to predict the behavior of hoisted variables and functions, understand the Temporal Dead Zone, and explain the differences between var, let, and const hoisting.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand hoisting and TDZ.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by analyzing hoisting behavior.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Hoisting and Temporal Dead Zone ---");

// Part 1: var Hoisting
function demonstrateVarHoisting(): void {
    console.log("1. var hoisting:");
    
    // var declarations are hoisted and initialized with undefined
    console.log(`Before declaration - varVariable: ${varVariable}`); // undefined
    
    var varVariable = "I'm a var";
    
    console.log(`After declaration - varVariable: ${varVariable}`);
    
    // This is what actually happens due to hoisting:
    // var varVariable; // hoisted to top, initialized with undefined
    // console.log(varVariable); // undefined
    // varVariable = "I'm a var"; // assignment happens here
}

demonstrateVarHoisting();

// Part 2: let and const Temporal Dead Zone
function demonstrateTDZ(): void {
    console.log("\n2. Temporal Dead Zone with let and const:");
    
    // These variables exist but are in the TDZ
    // console.log(letVariable); // Would cause ReferenceError: Cannot access 'letVariable' before initialization
    // console.log(constVariable); // Would cause ReferenceError: Cannot access 'constVariable' before initialization
    
    console.log("About to declare let and const variables...");
    
    let letVariable = "I'm a let";
    const constVariable = "I'm a const";
    
    console.log(`After declaration - letVariable: ${letVariable}`);
    console.log(`After declaration - constVariable: ${constVariable}`);
}

demonstrateTDZ();

// Part 3: Function Declaration Hoisting
function demonstrateFunctionHoisting(): void {
    console.log("\n3. Function declaration hoisting:");
    
    // Function declarations are completely hoisted
    console.log(`Calling hoisted function: ${hoistedFunction()}`);
    
    function hoistedFunction(): string {
        return "I'm hoisted!";
    }
    
    // Function expressions are NOT hoisted
    // console.log(notHoistedFunction()); // Would cause TypeError: notHoistedFunction is not a function
    
    var notHoistedFunction = function(): string {
        return "I'm not hoisted!";
    };
    
    console.log(`Calling function expression: ${notHoistedFunction()}`);
}

demonstrateFunctionHoisting();

// Part 4: Hoisting in Different Scopes
function demonstrateScopeHoisting(): void {
    console.log("\n4. Hoisting in different scopes:");
    
    console.log(`Outer scope - before inner function call`);
    
    function innerFunction(): void {
        console.log(`Inner function - before var declaration: ${innerVar}`); // undefined
        
        var innerVar = "Inner var value";
        
        console.log(`Inner function - after var declaration: ${innerVar}`);
    }
    
    innerFunction();
    
    // innerVar is not accessible here
    // console.log(innerVar); // Would cause ReferenceError
}

demonstrateScopeHoisting();

// Part 5: Hoisting with Blocks
function demonstrateBlockHoisting(): void {
    console.log("\n5. Hoisting with blocks:");
    
    {
        // let and const are hoisted to the top of their block but remain in TDZ
        // console.log(blockLet); // Would cause ReferenceError
        
        let blockLet = "Block let";
        const blockConst = "Block const";
        
        console.log(`Inside block - blockLet: ${blockLet}`);
        console.log(`Inside block - blockConst: ${blockConst}`);
    }
    
    // Variables are not accessible outside their block
    // console.log(blockLet); // Would cause ReferenceError
}

demonstrateBlockHoisting();

// Part 6: Complex Hoisting Example
function demonstrateComplexHoisting(): void {
    console.log("\n6. Complex hoisting example:");
    
    var x = "outer x";
    
    function complexExample(): void {
        console.log(`Before inner declaration - x: ${x}`); // undefined (not "outer x")
        
        var x = "inner x"; // This declaration is hoisted, shadowing outer x
        
        console.log(`After inner declaration - x: ${x}`);
    }
    
    complexExample();
    console.log(`Outside function - x: ${x}`);
}

demonstrateComplexHoisting();

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Predict the output and analyze the hoisting behavior

// Exercise 1: Mixed Variable Declarations
function exercise1(): void {
    console.log("Exercise 1 - Mixed variable declarations:");
    
    console.log(`a: ${a}`); // What will this print?
    // console.log(`b: ${b}`); // What would happen if uncommented?
    // console.log(`c: ${c}`); // What would happen if uncommented?
    
    var a = 1;
    let b = 2;
    const c = 3;
    
    console.log(`After declarations - a: ${a}, b: ${b}, c: ${c}`);
}

exercise1();

// Exercise 2: Function Hoisting vs Function Expression
function exercise2(): void {
    console.log("Exercise 2 - Function hoisting vs expression:");
    
    console.log(`Calling declared function: ${declaredFunc()}`);
    // console.log(`Calling expression function: ${expressionFunc()}`); // What would happen?
    
    function declaredFunc(): string {
        return "I'm declared";
    }
    
    var expressionFunc = function(): string {
        return "I'm an expression";
    };
    
    console.log(`After expression assignment: ${expressionFunc()}`);
}

exercise2();

// Exercise 3: Hoisting in Loops
function exercise3(): void {
    console.log("Exercise 3 - Hoisting in loops:");
    
    console.log(`Before loop - i: ${i}`); // What will this print?
    
    for (var i = 0; i < 3; i++) {
        console.log(`Loop iteration: ${i}`);
    }
    
    console.log(`After loop - i: ${i}`);
    
    // Compare with let
    // console.log(`Before let loop - j: ${j}`); // What would happen if uncommented?
    
    for (let j = 0; j < 3; j++) {
        // j is block-scoped to the loop
    }
    
    // console.log(`After let loop - j: ${j}`); // What would happen if uncommented?
}

exercise3();

// Exercise 4: TDZ in Different Contexts
function exercise4(): void {
    console.log("Exercise 4 - TDZ in different contexts:");
    
    function checkTDZ(): void {
        // console.log(tdz1); // What would happen if uncommented?
        
        let tdz1 = "First TDZ variable";
        console.log(`After declaration - tdz1: ${tdz1}`);
        
        {
            // console.log(tdz2); // What would happen if uncommented?
            const tdz2 = "Block TDZ variable";
            console.log(`Block - tdz2: ${tdz2}`);
        }
    }
    
    checkTDZ();
}

exercise4();

// Exercise 5: Hoisting with Function Parameters
function exercise5(): void {
    console.log("Exercise 5 - Hoisting with function parameters:");
    
    function parameterTest(param: string): void {
        console.log(`Parameter before redeclaration: ${param}`);
        
        var param = "Redeclared parameter"; // Shadows the parameter
        
        console.log(`Parameter after redeclaration: ${param}`);
    }
    
    parameterTest("Original parameter");
}

exercise5();

// Exercise 6: Class Hoisting (Preview)
function exercise6(): void {
    console.log("Exercise 6 - Class hoisting:");
    
    // Classes are hoisted but remain in TDZ like let/const
    // console.log(new MyClass()); // What would happen if uncommented?
    
    class MyClass {
        constructor() {
            console.log("MyClass instance created");
        }
    }
    
    console.log("Creating class instance:");
    new MyClass();
}

exercise6();

// Exercise 7: Practical Hoisting Gotcha
function exercise7(): void {
    console.log("Exercise 7 - Practical hoisting gotcha:");
    
    var functions: (() => void)[] = [];
    
    // Common mistake with var in loops
    for (var i = 0; i < 3; i++) {
        functions.push(function() {
            console.log(`Function ${i}`); // What will i be?
        });
    }
    
    console.log("Calling functions created with var:");
    functions.forEach(fn => fn());
    
    // Correct approach with let
    var letFunctions: (() => void)[] = [];
    for (let j = 0; j < 3; j++) {
        letFunctions.push(function() {
            console.log(`Let function ${j}`);
        });
    }
    
    console.log("Calling functions created with let:");
    letFunctions.forEach(fn => fn());
}

exercise7();

// Exercise 8: Hoisting Edge Cases
function exercise8(): void {
    console.log("Exercise 8 - Hoisting edge cases:");
    
    // Case 1: Function declaration inside block
    if (true) {
        function blockFunction(): string {
            return "Block function";
        }
    }
    
    // In strict mode (which TypeScript uses), this would cause an error
    // but in non-strict mode, it might be hoisted to function scope
    try {
        console.log(`Block function result: ${blockFunction()}`);
    } catch (error) {
        console.log(`Block function error: ${error.message}`);
    }
    
    // Case 2: Variable and function with same name
    console.log(`Before declarations - sameName: ${sameName}`);
    
    var sameName = "Variable";
    
    function sameName(): string {
        return "Function";
    }
    
    console.log(`After declarations - sameName: ${sameName}`);
}

exercise8();

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Hoisting and Temporal Dead Zone ---
1. var hoisting:
Before declaration - varVariable: undefined
After declaration - varVariable: I'm a var

2. Temporal Dead Zone with let and const:
About to declare let and const variables...
After declaration - letVariable: I'm a let
After declaration - constVariable: I'm a const

3. Function declaration hoisting:
Calling hoisted function: I'm hoisted!
Calling function expression: I'm not hoisted!

4. Hoisting in different scopes:
Outer scope - before inner function call
Inner function - before var declaration: undefined
Inner function - after var declaration: Inner var value

5. Hoisting with blocks:
Inside block - blockLet: Block let
Inside block - blockConst: Block const

6. Complex hoisting example:
Before inner declaration - x: undefined
After inner declaration - x: inner x
Outside function - x: outer x

--- Student Exercise ---
Exercise 1 - Mixed variable declarations:
a: undefined
After declarations - a: 1, b: 2, c: 3
Exercise 2 - Function hoisting vs expression:
Calling declared function: I'm declared
After expression assignment: I'm an expression
Exercise 3 - Hoisting in loops:
Before loop - i: undefined
Loop iteration: 0
Loop iteration: 1
Loop iteration: 2
After loop - i: 3
Exercise 4 - TDZ in different contexts:
After declaration - tdz1: First TDZ variable
Block - tdz2: Block TDZ variable
Exercise 5 - Hoisting with function parameters:
Parameter before redeclaration: Original parameter
Parameter after redeclaration: Redeclared parameter
Exercise 6 - Class hoisting:
Creating class instance:
MyClass instance created
Exercise 7 - Practical hoisting gotcha:
Calling functions created with var:
Function 3
Function 3
Function 3
Calling functions created with let:
Let function 0
Let function 1
Let function 2
Exercise 8 - Hoisting edge cases:
Block function result: Block function
Before declarations - sameName: [Function: sameName]
After declarations - sameName: Variable
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Expecting let/const to behave like var with hoisting - they're hoisted but remain in TDZ.
// - Mistake: Using var in loops and expecting each iteration to have its own binding.
// - Tip: Always declare variables before using them to avoid confusion with hoisting.
// - Tip: Use let and const instead of var to avoid unexpected hoisting behavior.
// - Tip: Function declarations are completely hoisted, but function expressions follow variable hoisting rules.
// - Tip: The TDZ exists from the start of the scope until the variable declaration is reached.
// -----------------------------------------------------------------------------
