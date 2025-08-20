

# **A Deep Dive into TypeScript Fundamentals: A Self-Paced, Low-Level Curriculum**

## **I. Executive Summary**

This self-paced, beginner-to-intermediate TypeScript course is meticulously designed to provide a deep, slow-paced understanding of programming fundamentals, moving beyond superficial syntax to explore the low-level implications of code execution. The curriculum emphasizes hands-on, single-file exercises and direct interaction with JavaScript runtime environments, including Node.js, Bun, and browser contexts. By prioritizing foundational concepts, demonstrating manual implementations before introducing higher-level abstractions, and fostering a critical awareness of runtime-specific behaviors, the course aims to build a robust mental model of how code truly operates, ensuring a solid and transferable programming foundation. The pedagogical approach is rooted in constructivist learning, promoting active engagement and ownership over the learning process.

## **II. Course Philosophy and Design Principles**

The design of this curriculum is predicated on a commitment to profound comprehension rather than mere surface-level familiarity. This is achieved through a set of core principles that guide the pacing, content selection, and instructional methodology.

### **Pacing & Depth: The "Painstakingly Slow" Approach to Mastery**

The course adopts a painstakingly slow pace, deliberately breaking down complex topics into the smallest possible conceptual chunks.2 This approach is not simply about extending learning time; it is a strategic method to manage cognitive load, allowing students to thoroughly digest and internalize each concept before advancing. By presenting information in manageable segments, the curriculum prevents working memory overload, thereby facilitating deeper processing and long-term retention of fundamental ideas. The emphasis is consistently placed on understanding the "why" and "how" of programming constructs, rather than just the "what," cultivating analytical and problem-solving skills.1 Students are encouraged to engage in a slower, more deliberate thought process, which ultimately accelerates genuine learning.

### **Low-Level Focus: Building from First Principles, Avoiding Premature Abstraction**

A cornerstone of this curriculum is its unwavering focus on fundamental programming constructs. For instance, the course mandates extensive practice in manual array manipulation using basic for loops before any introduction to higher-order array helper methods.5 This pedagogical sequence ensures that students develop a concrete understanding of the underlying mechanics of data manipulation before leveraging convenient abstractions. JavaScript arrays, unlike those in languages such as C or Java, are implemented as objects with numeric keys and are not necessarily contiguous memory blocks; they are sparse, allocating memory only for elements actually present.7 By manually implementing operations like

push or pop using loops, students directly confront and understand this object-like behavior and the implications of sparse memory allocation. This foundational exposure equips learners with a more accurate mental model for debugging and optimizing code from first principles, rather than relying on a black-box understanding of built-in methods. This approach cultivates a more resilient and adaptable programmer.

### **Runtime Awareness: Understanding Code Execution Across Diverse Environments**

The curriculum integrates explicit demonstrations of how code behaves differently across various JavaScript runtime environments, including Node.js, Bun, and browser contexts.9 This includes detailed comparisons of global objects, module systems, and API availability. The JavaScript ecosystem is characterized by its fragmentation across these runtimes, each possessing unique characteristics (e.g., V8 vs. JavaScriptCore engines, CommonJS vs. ES Modules, distinct global objects, and specific APIs).9 While Bun is designed as a drop-in replacement for Node.js and strives for high compatibility 9, subtle differences persist, such as Bun's native TypeScript support versus Node.js's experimental approach, or Bun's hybrid module system. By explicitly teaching these runtime distinctions, the course addresses a critical real-world challenge: ensuring code portability and effectively debugging environment-specific issues. This fosters adaptability, enabling students to troubleshoot problems arising from different execution contexts and to select the most appropriate tools for a given project, rather than presuming universal behavior across environments. This goes beyond factual knowledge, fostering a critical awareness of the ecosystem's fragmentation and strategies for navigating it effectively.

### **Concentrated Learning: Deep Dives over Broad Coverage**

Rather than attempting to cover an extensive range of topics superficially, this course prioritizes a very solid and comprehensive understanding of a limited set of core concepts before moving forward. This principle directly supports the "slow-paced" approach, ensuring that foundational knowledge is deeply ingrained.

### **Minimal Abstraction: Concrete Understanding of Core Mechanics**

Abstractions are introduced judiciously and kept to a minimum. The objective is to ensure that students develop a concrete, tangible understanding of the underlying mechanisms of the code they are writing and how it operates at its core. This approach provides clarity and prevents the development of a superficial understanding.

### **Interactive Learning: Single-File Exercises for Immediate Feedback**

A cornerstone of the learning experience is the hands-on nature of the exercises. Each exercise is contained within a single file, designed to be executed directly via command-line tools such as node file.js or bun run file.ts \[User Query\]. This model provides immediate feedback, a crucial element for effective programming education and skill development.2 This tight feedback loop is a powerful accelerator for learning, enabling rapid self-correction and a deeper understanding of cause-and-effect relationships within the code. It transforms passive information consumption into active experimentation and discovery, which is central to constructivist learning.

### **File Structure & Execution Model: Practical Setup for Self-Paced Learning**

The course employs a simple and intuitive directory structure that facilitates the per-file execution model. Each exercise file begins with a brief, commented explanation at the top, followed by the exercise section itself \[User Query\]. This consistent structure supports self-paced learning by providing clear context and immediate access to executable code.

## **III. Module 1: JavaScript Core \- The Bare Metal of Execution**

This foundational module systematically dissects the core building blocks of JavaScript, focusing on how data is represented, stored, and managed at the most fundamental levels accessible to a developer.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Distinguish between JavaScript's primitive data types and comprehend their value semantics and inherent immutability.  
* Thoroughly understand the distinctions between var, let, and const declarations, including their specific scoping rules (function, block, global) and hoisting behaviors.  
* Grasp the conceptual model of stack and heap memory, explaining how JavaScript engines allocate and manage memory for both primitive values and objects.  
* Understand the JavaScript Call Stack as the fundamental mechanism for orchestrating and managing function execution flow in a Last-In, First-Out (LIFO) manner.

### **Topics**

#### **Primitive Data Types**

JavaScript features seven primitive data types: Number, String, Boolean, Null, Undefined, Symbol, and BigInt.19 A critical characteristic of primitives is their value semantics, meaning that when a primitive value is assigned or passed, a copy of that value is created.21 Consequently, operations on primitives, such as string concatenation or numeric arithmetic, do not modify the original value but instead return a new one, demonstrating their immutability. The distinction between

null and undefined is also explored: undefined typically indicates the absence of an assigned value (e.g., for an uninitialized variable or a non-existent object property), while null represents a deliberate absence of any object value.19

TypeScript

// 01\_primitives\_and\_types.ts  
// This file explores JavaScript's primitive data types and their fundamental behaviors.  
// Primitives (number, string, boolean, null, undefined, symbol, bigint) are immutable  
// and are copied by value.

// \--- Section 1: Primitive Types and Value Semantics \---

// 1.1 Number Type  
let age: number \= 30;  
console.log(\`Initial age: ${age}\`);  
let newAge: number \= age; // 'age' value is copied  
newAge \= 31; // Modifying 'newAge' does not affect 'age'  
console.log(\`Original age after newAge modification: ${age}\`); // Expected: 30

// 1.2 String Type  
let greeting: string \= "Hello";  
console.log(\`Initial greeting: "${greeting}"\`);  
let newGreeting: string \= greeting; // 'greeting' value is copied  
newGreeting \+= ", World\!"; // This creates a \*new\* string for 'newGreeting'  
console.log(\`Original greeting after newGreeting modification: "${greeting}"\`); // Expected: "Hello"

// 1.3 Null and Undefined  
let uninitializedVar: any; // Explicitly 'any' for demonstration, typically avoided  
console.log(\`Value of uninitializedVar: ${uninitializedVar}\`); // Expected: undefined

let explicitNull: null \= null;  
console.log(\`Value of explicitNull: ${explicitNull}\`); // Expected: null

// \--- Section 2: Variable Declarations (var, let, const) and Scoping \---

// 2.1 'var' keyword: Function-scoped and Hoisted  
console.log(\`Before var declaration: ${varVariable}\`); // Expected: undefined (hoisted)  
var varVariable \= "I am var";  
console.log(\`After var declaration: ${varVariable}\`); // Expected: "I am var"

function demonstrateVarScope() {  
    var funcScopedVar \= "Inside function";  
    if (true) {  
        var funcScopedVar \= "Inside if block (same variable)"; // Re-declaration is allowed  
        console.log(\`Inside if block (var): ${funcScopedVar}\`);  
    }  
    console.log(\`Outside if block (var): ${funcScopedVar}\`); // Expected: "Inside if block (same variable)"  
}  
demonstrateVarScope();  
// console.log(funcScopedVar); // This would cause a ReferenceError (function-scoped)

// 2.2 'let' keyword: Block-scoped and Not Hoisted (Temporal Dead Zone)  
// console.log(\`Before let declaration: ${letVariable}\`); // This would cause a ReferenceError (TDZ)  
let letVariable \= "I am let";  
console.log(\`After let declaration: ${letVariable}\`);

function demonstrateLetScope() {  
    let blockScopedLet \= "Inside function (let)";  
    if (true) {  
        let blockScopedLet \= "Inside if block (new variable)"; // New variable in block scope  
        console.log(\`Inside if block (let): ${blockScopedLet}\`);  
    }  
    console.log(\`Outside if block (let): ${blockScopedLet}\`); // Expected: "Inside function (let)"  
}  
demonstrateLetScope();

// 2.3 'const' keyword: Block-scoped, Not Hoisted, Single Assignment  
const constVariable \= "I am const";  
console.log(\`Value of constVariable: ${constVariable}\`);  
// constVariable \= "Cannot reassign"; // This would cause a TypeError at runtime (compiler error in TS)

const myObject \= { name: "Alice" };  
myObject.name \= "Bob"; // This is allowed: mutating the object, not reassigning the 'const' variable  
console.log(\`Mutated const object: ${myObject.name}\`); // Expected: "Bob"

// \--- Section 3: Conceptual Memory Allocation \---

// Exercise: Manually trace where each variable's value or reference is stored (Stack/Heap).  
// Consider the 'age', 'newAge', 'greeting', 'newGreeting', 'myObject' variables.  
// Think about what happens in memory when 'newAge \= age' vs 'myObject.name \= "Bob"'.

#### **Variables: var, let, const**

JavaScript provides three keywords for variable declaration: var, let, and const. Understanding their distinct scoping rules and hoisting behaviors is critical. var declarations are function-scoped or global-scoped, meaning they are visible throughout the function in which they are declared (or globally if declared outside any function).22

var declarations are also "hoisted," meaning their declaration (but not their assignment) is conceptually moved to the top of their scope, allowing them to be accessed before their physical declaration in the code, albeit with an undefined value.24 In contrast,

let and const introduce block-scoping, restricting their visibility to the block (e.g., if statement, for loop, or {} block) in which they are defined.23 These declarations are also hoisted, but they enter a "temporal dead zone" until their declaration line is executed, resulting in a

ReferenceError if accessed prematurely.24

const variables, in addition to being block-scoped, must be initialized at declaration and cannot be reassigned; however, if a const variable holds an object, the object's properties can still be mutated.22

A comparative analysis of these keywords is presented in the table below:

| Keyword | Scope | Hoisting | Re-assignment | Re-declaration | Initial Value Requirement |
| :---- | :---- | :---- | :---- | :---- | :---- |
| var | Function/Global | Yes (initialized to undefined) | Yes | Yes | No |
| let | Block | Yes (but in Temporal Dead Zone) | Yes | No | No |
| const | Block | Yes (but in Temporal Dead Zone) | No | No | Yes (must be initialized) |

This table serves as a concise reference, highlighting the fundamental differences that often lead to confusion and bugs for new programmers. It reinforces the detailed explanations and exercises, solidifying the mental model of how each keyword affects variable lifecycle and accessibility, which is foundational for writing robust JavaScript.

#### **Memory Allocation: The Stack vs. The Heap**

Conceptually, JavaScript memory management distinguishes between two primary areas: the Stack and the Heap.21 The Stack is typically utilized for static memory allocation, primarily storing primitive data types (numbers, strings, booleans) and managing function calls in a Last-In, First-Out (LIFO) manner.21 Access to Stack memory is generally very fast due to its organized, linear structure.21 When a primitive value is assigned to a variable, a direct copy of that value is stored on the Stack.

The Heap, conversely, is used for dynamic memory allocation, where non-primitive types such as objects and arrays are stored.21 Unlike the Stack, the Heap is less structured and allows for flexible memory allocation, accommodating data that can grow or shrink dynamically. Variables that hold objects do not store the object's data directly; instead, they store a

*reference* (a pointer) to the object's location on the Heap.21 This distinction explains the behavior of "pass-by-value" for primitives (a copy is made) versus "pass-by-reference" for objects (the reference is copied, leading both variables to point to the same object in memory).21

While this conceptual model of Stack for primitives and Heap for objects (and their references) is highly beneficial for understanding pass-by-value/reference and memory management, it is important to note that the actual implementation by JavaScript engines (such as V8 or JavaScriptCore) is more complex and highly optimized.26 Engines may, for performance reasons, optimize by placing primitives on the Heap or references on the Stack based on factors like variable lifetime and static analysis. However, the observable behavior of JavaScript code, particularly concerning how values are copied and mutated, consistently aligns with the conceptual Stack/Heap model. This distinction is crucial for advanced debugging and performance optimization, but the conceptual model provides a sufficient and accurate foundation for initial understanding.

A summary of the conceptual memory allocation is provided below:

| Feature | Stack Memory | Heap Memory |
| :---- | :---- | :---- |
| Data Type | Primitives (numbers, strings, booleans) | Non-primitives (objects, arrays, functions) |
| Structure | Fixed-size, LIFO | Dynamic, less structured |
| Speed | Fast | Slower due to dynamic nature |
| Memory Limit | Limited (by call stack depth) | Large, but prone to fragmentation |
| Cleanup | Automatic (when function scope exits) | Garbage collection required |
| Example | let x \= 10; (value 10 stored) | let obj \= {}; (reference to object stored) |

This table visually clarifies the abstract concepts of stack and heap memory, mapping them to concrete examples and highlighting their respective characteristics. It helps students build a foundational mental model of where different types of data reside in memory and why primitives are copied by value while objects are handled by reference.

#### **The JavaScript Call Stack**

The JavaScript Call Stack is a fundamental component of the JavaScript execution model, serving as a Last-In, First-Out (LIFO) data structure that keeps track of function calls.24 When a function is invoked, an "execution context" or "stack frame" for that function is created and pushed onto the top of the Call Stack.24 This frame contains information about the function's local variables, arguments, and the point of execution. When a function completes its execution (either by returning a value or reaching its end), its corresponding frame is popped off the stack.28

The Call Stack is the *sole* thread of synchronous execution in JavaScript.24 This implies a "run-to-completion" behavior, meaning that any code executing on the Call Stack will run entirely without interruption before any other JavaScript code can execute.24 Understanding this is critical because it directly impacts application responsiveness: if a function performs a long-running, synchronous computation, it will block the entire Call Stack, making the application unresponsive to user interactions or other events. This characteristic of the Call Stack sets the stage for understanding the necessity and mechanisms of asynchronous programming, which will be explored in later modules.

TypeScript

// 02\_call\_stack\_basics.ts  
// This file demonstrates the fundamental behavior of the JavaScript Call Stack.  
// The Call Stack is a Last-In, First-Out (LIFO) structure that keeps track of  
// function calls, managing the execution context of your program.

function firstFunction() {  
    console.log("Entering firstFunction");  
    secondFunction();  
    console.log("Exiting firstFunction");  
}

function secondFunction() {  
    console.log("Entering secondFunction");  
    thirdFunction();  
    console.log("Exiting secondFunction");  
}

function thirdFunction() {  
    console.log("Entering thirdFunction");  
    console.log("Performing a simple calculation: 5 \+ 3 \= " \+ (5 \+ 3));  
    console.log("Exiting thirdFunction");  
}

console.log("Program Start");  
firstFunction(); // Initial call, pushes firstFunction onto the stack  
console.log("Program End");

// Exercise: Predict the exact order of console.log outputs.  
// Trace the execution flow:  
// 1\. "Program Start"  
// 2\. firstFunction() is called, pushed onto stack.  
// 3\. Inside firstFunction, "Entering firstFunction" is logged.  
// 4\. secondFunction() is called, pushed onto stack (on top of firstFunction).  
// 5....and so on.  
// Remember: A function must complete and be popped off the stack before the function below it can continue.

## **IV. Module 2: Control Flow & Operators \- Directing Program Logic**

This module systematically examines the fundamental mechanisms by which JavaScript programs make decisions and repeat actions, focusing on the direct, step-by-step execution implications of each construct.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Master the various types of operators, understanding their precedence, associativity, and impact on data manipulation.  
* Implement conditional logic using if/else if/else and switch statements, precisely tracing their execution paths.  
* Control program flow using while, do...while, and for loops, emphasizing manual iteration techniques.  
* Perform array manipulations exclusively using fundamental loop constructs and direct index access, without relying on higher-order array methods.

### **Topics**

#### **Operators**

JavaScript provides a rich set of operators categorized by their function. Arithmetic operators (+, \-, \*, /, % for remainder, \*\* for exponentiation) perform mathematical calculations.30 Assignment operators (

\=, \+=, \-=, etc.) assign values to variables.30 Comparison operators (

\== for loose equality, \=== for strict equality, \!=, \!==, \<, \>, \<=, \>=) evaluate relationships between operands; a critical distinction is that \== performs type coercion before comparison, while \=== does not, making it generally preferred for predictable behavior.30 Logical operators (

&& for AND, || for OR, \! for NOT) evaluate boolean expressions, with && and || exhibiting short-circuiting behavior where the second operand is evaluated only if necessary.30 The ternary operator (

condition? expressionIfTrue : expressionIfFalse) provides a concise way to conditionally set or pass a value.31 Bitwise operators (

&, |, ^, \~, \<\<, \>\>, \>\>\>) operate on the binary representations of numbers, which are conceptually converted to 32-bit integers for these operations.30 Understanding operator precedence dictates the order of operations in complex expressions.

TypeScript

// 03\_operators\_and\_conditionals.ts  
// This file explores JavaScript operators and conditional statements.  
// Understanding these is crucial for directing program logic.

// \--- Section 1: Operators \---

// 1.1 Arithmetic Operators  
let a: number \= 10;  
let b: number \= 3;  
console.log(\`a \+ b \= ${a \+ b}\`); // Addition  
console.log(\`a % b \= ${a % b}\`); // Remainder (Modulo)  
console.log(\`a \*\* b \= ${a \*\* b}\`); // Exponentiation

// 1.2 Assignment Operators  
let x: number \= 5;  
x \+= 3; // x \= x \+ 3  
console.log(\`x after \+= 3: ${x}\`); // Expected: 8

// 1.3 Comparison Operators: \== (loose equality) vs \=== (strict equality)  
let numStr: any \= "10"; // Using 'any' for demonstration of loose equality  
let num: number \= 10;  
console.log(\`'10' \== 10: ${numStr \== num}\`);   // Expected: true (loose equality, type coercion)  
console.log(\`'10' \=== 10: ${numStr \=== num}\`); // Expected: false (strict equality, no coercion)

// 1.4 Logical Operators: && (AND), |

| (OR),\! (NOT)  
let isTrue: boolean \= true;  
let isFalse: boolean \= false;  
console.log(\`isTrue && isFalse: ${isTrue && isFalse}\`); // Expected: false (short-circuits if first is false)  
console.log(\`isTrue |

| isFalse: ${isTrue |  
| isFalse}\`); // Expected: true (short-circuits if first is true)

// 1.5 Ternary Operator  
let result: string \= (a \>= 18)? "Adult" : "Minor"; // Using 'a' from above, assuming it's an age  
console.log(\`Age ${a} is: ${result}\`); // Expected: Adult

// \--- Section 2: Conditional Statements \---

// 2.1 if/else if/else  
let score: number \= 75;  
if (score \>= 90) {  
    console.log("Grade: A");  
} else if (score \>= 80) {  
    console.log("Grade: B");  
} else if (score \>= 70) {  
    console.log("Grade: C");  
} else {  
    console.log("Grade: F");  
}

// 2.2 switch statement (demonstrating fall-through)  
let day: number \= 2; // 1=Monday, 2=Tuesday, etc.  
switch (day) {  
    case 1:  
        console.log("It's Monday.");  
        break; // Important to prevent fall-through  
    case 2:  
        console.log("It's Tuesday.");  
        // No break here, will fall through to Wednesday  
    case 3:  
        console.log("It's Wednesday.");  
        break;  
    default:  
        console.log("It's another day.");  
}

// Exercise: Modify the switch statement to correctly print only "It's Tuesday."  
// Exercise: Create a function that takes two numbers and an operator string ("+", "-", "\*", "/")  
// and uses if/else if/else to perform the operation.

#### **Conditional Statements**

Conditional statements (if/else if/else and switch) are fundamental for executing different blocks of code based on specified criteria.31 An

if statement evaluates a condition; if true, its associated block executes, otherwise, it is ignored.31 The

else keyword provides an alternative block to execute when the if condition is false.31 Multiple

if statements can be chained using else if to test a series of conditions sequentially. The switch statement provides a more structured way to handle multiple conditional branches based on the equality of an expression's value with various case clauses.31 It is crucial to use

break statements within switch cases to prevent "fall-through," where execution continues into subsequent case blocks even if the initial match is found.31 Each conditional check and branch in control flow consumes CPU cycles. While these costs are often negligible for simple programs, inefficiently structured conditional logic, such as deeply nested

if/else if chains or switch statements with numerous cases, can have performance implications. This early exposure to the idea that even basic control flow has a "cost" in terms of runtime execution encourages students to consider the efficiency of their logic, aligning with the low-level implications principle.

#### **Loops**

Loops provide mechanisms for repeating a set of statements multiple times until a specified condition is met or no longer met.31 The

while loop continuously executes a block of code as long as its condition remains true.31 The

do...while loop is similar but guarantees that its block of code executes at least once before the condition is evaluated.31 The

for loop is a versatile construct that combines initialization, a continuation condition, and an iteration expression into a single line, making it ideal for iterating a fixed number of times or over indexed collections.31

#### **Manual Iteration and Array Manipulation**

A core principle of this course is to prioritize teaching fundamental programming constructs over high-level abstractions. Consequently, extensive focus is placed on manual array manipulation using for loops before introducing built-in array helper methods.5 This approach ensures that students gain a concrete understanding of the step-by-step process, memory access patterns, and the underlying imperative logic of array operations. For example, students will implement functions that mimic the behavior of

push, pop, shift, unshift, filter, map, and reduce using only basic loops and direct index manipulation.

This pedagogical choice is significant because it illuminates the imperative foundation upon which many functional programming paradigms are built. While modern JavaScript heavily utilizes higher-order array functions like map, filter, and reduce, these are ultimately abstractions. By first implementing these operations manually, students demystify these higher-order functions, perceiving them as convenient wrappers around more primitive, loop-based operations. This prepares students to truly understand *how* functional programming constructs work under the hood, rather than merely *what* they accomplish, thereby bridging the conceptual gap between imperative and functional programming styles.

TypeScript

// 04\_manual\_array\_ops.ts  
// This file focuses on manipulating arrays using fundamental loop constructs,  
// without relying on built-in array helper methods like push, pop, map, filter, etc.  
// This builds a deeper understanding of how these operations work at a low level.

// \--- Section 1: Manual Array Push \---

/\*\*  
 \* Adds an an element to the end of an array without using the built-in.push() method.  
 \* @param arr The array to modify.  
 \* @param element The element to add.  
 \*/  
function manualPush\<T\>(arr: T, element: T): number {  
    // Hint: Arrays in JavaScript are objects with numeric keys and a 'length' property.  
    // You can directly assign to a new index.  
    arr\[arr.length\] \= element;  
    return arr.length; // Return the new length as.push() does  
}

let myNumbers: number \= ;  
console.log(\`Original array: \[${myNumbers}\]\`);  
manualPush(myNumbers, 30);  
console.log(\`Array after manualPush(30): \[${myNumbers}\]\`); // Expected:   
manualPush(myNumbers, 40);  
console.log(\`Array after manualPush(40): \[${myNumbers}\]\`); // Expected: 

// \--- Section 2: Manual Array Pop \---

/\*\*  
 \* Removes the last element from an array and returns it, without using the built-in.pop() method.  
 \* @param arr The array to modify.  
 \* @returns The removed element, or undefined if the array was empty.  
 \*/  
function manualPop\<T\>(arr: T): T | undefined {  
    if (arr.length \=== 0) {  
        return undefined;  
    }  
    const lastIndex \= arr.length \- 1;  
    const lastElement \= arr\[lastIndex\];  
    // To "remove" the element, you can decrease the length property.  
    // This conceptually removes it from the array's "active" elements.  
    arr.length \= lastIndex;  
    return lastElement;  
}

let myStrings: string \= \["apple", "banana", "cherry"\];  
console.log(\`Original strings array:\`);  
let poppedString1 \= manualPop(myStrings);  
console.log(\`Popped: "${poppedString1}", Array:\`); // Expected: "cherry", \["apple", "banana"\]  
let poppedString2 \= manualPop(myStrings);  
console.log(\`Popped: "${poppedString2}", Array:\`); // Expected: "banana", \["apple"\]  
let poppedString3 \= manualPop(myStrings);  
console.log(\`Popped: "${poppedString3}", Array:\`); // Expected: "apple",  
let poppedString4 \= manualPop(myStrings);  
console.log(\`Popped: "${poppedString4}", Array:\`); // Expected: undefined,

// Exercise: Implement 'manualShift(arr)' to remove the first element and return it.  
// Exercise: Implement 'manualUnshift(arr, element)' to add an element to the beginning.  
// (Hint: This is significantly harder as it requires shifting all existing elements manually.)  
// Exercise: Implement 'manualFilter(arr, predicate)' that returns a new array  
// containing only elements for which the predicate function returns true.

## **V. Module 3: Functions & Scope \- Building Reusable Logic and Understanding Closures**

This module explores functions as the primary mechanism for abstracting and reusing code, with a particular focus on their execution context, parameter handling, and the profound concept of closures and their memory implications.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Differentiate between function declarations and function expressions, understanding their respective hoisting behaviors and impact on the execution context.  
* Comprehend how parameters and arguments are passed to functions, clearly distinguishing between pass-by-value for primitive types and pass-by-reference for objects.  
* Master the concept of function scope and the lexical environment, recognizing how these fundamental principles form the basis of closures.  
* Understand closures: how inner functions "remember" and retain access to variables from their outer (lexical) scope even after that outer scope has completed execution, and the associated memory implications.  
* Utilize Immediately Invoked Function Expressions (IIFEs) effectively to create private scopes and encapsulate logic, thereby preventing global scope pollution.

### **Topics**

#### **Function Declarations vs. Expressions**

Functions in JavaScript can be defined using either function declarations or function expressions.24 A function declaration, beginning with the

function keyword followed by a name, is subject to hoisting, meaning it can be called in the code before its physical declaration.24 The JavaScript interpreter conceptually moves the entire function declaration to the top of its current scope. In contrast, a function expression, which defines a function as part of an expression (often assigned to a variable), is not hoisted in the same way; the variable itself is hoisted, but its assignment to the function occurs only when that line of code is executed.24 This distinction affects when and where a function can be invoked.

#### **Parameters and Arguments**

When values are passed to functions as arguments, JavaScript employs a mechanism that distinguishes between primitive types and objects. Primitive values (e.g., numbers, strings, booleans) are passed by value, meaning a copy of the primitive is made for the function's parameter.24 Any modifications to the parameter within the function will not affect the original variable outside the function. Objects (including arrays and functions), however, are passed by reference.21 This means that the function receives a copy of the

*reference* to the object in memory, not a copy of the object itself. Consequently, if the function modifies properties of the object passed to it, those changes are visible outside the function because both the original variable and the function parameter point to the *same object in memory*.21 This behavior represents a subtle but significant aspect of JavaScript's memory model, as unintended object mutation can lead to difficult-to-trace bugs. Therefore, developers must be aware of this dynamic and consider defensive copying of objects when necessary to prevent side effects. JavaScript also supports default parameters, rest parameters (to collect an indefinite number of arguments into an array), and spread syntax (to expand an iterable into individual arguments).24

#### **Function Scope and Lexical Environment**

Functions in JavaScript create their own scope for variables, meaning that variables defined inside a function are generally not accessible from outside that function, providing a form of encapsulation.22 This concept is known as function scope. Furthermore, JavaScript employs lexical scoping, where a function's scope is determined by where it is

*defined* (its lexical environment), not where it is executed.22 This implies that nested functions can access variables from their containing (parent) scopes.22 This hierarchical access to variables from outer scopes is a foundational element for understanding closures.

TypeScript

// 05\_function\_scopes.ts  
// This file explores JavaScript's function and block scoping rules.  
// Understanding scope is fundamental to controlling variable visibility and avoiding conflicts.

// \--- Section 1: Global Scope \---  
let globalVar \= "I am a global variable.";  
const GLOBAL\_CONSTANT \= 100;

function outerFunction() {  
    // \--- Section 2: Outer Function Scope \---  
    let outerVar \= "I am in the outer function scope.";  
    var legacyOuterVar \= "I am a var in outer function.";

    console.log(\`Inside outerFunction:\`);  
    console.log(\`  Accessing globalVar: ${globalVar}\`);  
    console.log(\`  Accessing outerVar: ${outerVar}\`);

    if (true) {  
        // \--- Section 3: Block Scope (within outerFunction) \---  
        let blockVar \= "I am in a block scope.";  
        var legacyBlockVar \= "I am a var in a block scope."; // 'var' is not block-scoped\!  
        console.log(\`  Inside block:\`);  
        console.log(\`    Accessing blockVar: ${blockVar}\`);  
        console.log(\`    Accessing legacyBlockVar (var): ${legacyBlockVar}\`);  
    }  
    // console.log(blockVar); // This would be a ReferenceError: blockVar is not defined  
    console.log(\`  Outside block (var in block): ${legacyBlockVar}\`); // Expected: "I am a var in a block scope." (var leaks out of blocks)

    function innerFunction() {  
        // \--- Section 4: Inner Function Scope \---  
        let innerVar \= "I am in the inner function scope.";  
        console.log(\`  Inside innerFunction:\`);  
        console.log(\`    Accessing globalVar: ${globalVar}\`);  
        console.log(\`    Accessing outerVar: ${outerVar}\`);  
        console.log(\`    Accessing innerVar: ${innerVar}\`);  
        // console.log(blockVar); // This would be a ReferenceError  
    }  
    innerFunction();  
}

outerFunction();

console.log(\`Outside all functions:\`);  
console.log(\`  Accessing globalVar: ${globalVar}\`);  
// console.log(outerVar); // This would be a ReferenceError  
// console.log(innerVar); // This would be a ReferenceError

// Exercise: Predict the output of each console.log.  
// Exercise: Uncomment the commented-out lines and observe the errors. Explain why they occur.  
// Exercise: Change 'legacyBlockVar' from 'var' to 'let' and observe the change in scope.

#### **Closures**

A closure is defined as the combination of a function bundled together (or "enclosed") with references to its surrounding state, which is its lexical environment.22 In essence, a closure grants an inner function access to its outer scope, enabling it to "remember" and continue to access variables from that outer function even after the outer function has completed its execution.22 This fundamental behavior is inherent to all JavaScript functions, as a closure is created every time a function is created.23

The practical utility of closures extends significantly beyond simple variable access; they serve as a powerful mechanism for encapsulation and state management in JavaScript, akin to private methods in object-oriented programming languages.23 By defining a private scope (often achieved with an Immediately Invoked Function Expression, or IIFE) and returning functions that "close over" private variables, developers can create modules or factories that expose only necessary interfaces while completely hiding internal state.22 This pattern is foundational for building robust and maintainable code, as it prevents global scope pollution and unintended side effects. However, it is imperative to understand the memory implications of closures: if an inner function forming a closure over a variable is kept alive (e.g., by being assigned to a global variable or an event listener), the variables it references from its outer scope will also remain in memory, preventing them from being garbage collected and potentially leading to memory leaks.22 Therefore, while closures offer immense power, their proper management is crucial for efficient resource utilization.

TypeScript

// 06\_closures\_and\_privacy.ts  
// This file demonstrates JavaScript closures, a powerful feature where a function  
// "remembers" its lexical environment (variables from its outer scope) even  
// after the outer function has finished executing. This is key for data privacy.

// \--- Section 1: Basic Closure Example \---

function createGreeter(name: string) {  
    // 'name' is part of the lexical environment of 'greet'  
    function greet() {  
        console.log(\`Hello, ${name}\!\`);  
    }  
    return greet; // Return the inner function  
}

const greetAlice \= createGreeter("Alice");  
const greetBob \= createGreeter("Bob");

console.log("--- Basic Greeter Closure \---");  
greetAlice(); // Expected: Hello, Alice\! (Still remembers 'Alice')  
greetBob();   // Expected: Hello, Bob\! (Remembers its own 'Bob')

// Exercise: What happens if you try to access 'name' directly outside of 'greet'?  
// console.log(name); // Try this and explain the error.

// \--- Section 2: Emulating Private Variables with Closures (IIFE) \---

// An Immediately Invoked Function Expression (IIFE) is often used to create a  
// private scope, and then expose public methods via a returned object.  
const privateCounter \= (function() {  
    let count \= 0; // This 'count' variable is private to the IIFE's scope

    function changeBy(val: number) {  
        count \+= val;  
    }

    return {  
        increment: function() {  
            changeBy(1);  
            console.log(\`Incremented. Current count: ${count}\`);  
        },  
        decrement: function() {  
            changeBy(-1);  
            console.log(\`Decremented. Current count: ${count}\`);  
        },  
        getValue: function() {  
            return count;  
        }  
    };  
})(); // The function is defined and immediately executed

console.log("\\n--- Private Counter Closure \---");  
console.log(\`Initial count: ${privateCounter.getValue()}\`); // Expected: 0  
privateCounter.increment(); // Expected: Incremented. Current count: 1  
privateCounter.increment(); // Expected: Incremented. Current count: 2  
privateCounter.decrement(); // Expected: Decremented. Current count: 1  
console.log(\`Final count: ${privateCounter.getValue()}\`); // Expected: 1

// Exercise: Try to directly access 'count' or 'changeBy' outside of the 'privateCounter' object.  
// Explain why it's not possible.  
// Exercise: Create another counter instance using the same IIFE pattern.  
// Does it share the 'count' with 'privateCounter'? Why or why not?

#### **Immediately Invoked Function Expressions (IIFEs)**

An Immediately Invoked Function Expression (IIFE) is a JavaScript pattern where a function is defined and executed immediately after its creation.24 The primary purpose of an IIFE is to create an isolated, private scope for variables, thereby preventing them from polluting the global namespace.23 This is particularly useful for encapsulating complex initialization logic or for creating modules that expose only a public interface while keeping internal state and helper functions private.

## **VI. Module 4: Objects & Arrays \- Structured Data and Low-Level Manipulation**

This module delves into JavaScript's primary data structures, objects and arrays, emphasizing their underlying implementation as dynamic collections and reinforcing manual manipulation techniques.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Understand JavaScript objects as dynamic collections of key-value pairs and grasp the implications of their reference semantics.  
* Comprehend the true nature of JavaScript arrays as special objects with numeric keys, their sparse characteristics, and dynamic length.  
* Master manual array manipulation techniques, including adding, removing, and iterating over elements using direct index access and loops, without relying on built-in array methods.  
* Accurately differentiate between for...of and for...in loops and apply them appropriately for iterating over different data structures.

### **Topics**

#### **Objects**

JavaScript objects are fundamental data structures that serve as dynamic collections of key-value pairs, analogous to dictionaries or hash tables in other programming languages.24 A key characteristic is their dynamic nature: properties can be added, deleted, reordered, or mutated at runtime, allowing for highly flexible data structures.24 Properties can be accessed using either dot notation (e.g.,

obj.property) for valid identifiers or bracket notation (e.g., obj\['property'\]) for dynamic key values or those that are not valid identifiers.24

A crucial aspect of JavaScript objects is their reference semantics. When an object is assigned to a variable or passed as an argument to a function, it is the *reference* to the object in memory that is copied, not the object's data itself.21 This implies that mutations made to an object through one reference will be visible through all other references pointing to the same object.24 This behavior contrasts sharply with primitive types, which are copied by value. While this dynamism offers immense flexibility, it is important to consider its performance implications for JavaScript engines. Engines often optimize objects by creating internal "hidden classes" or "shapes." When an object's shape changes (e.g., by adding or deleting a property), the engine may need to de-optimize or create a new hidden class, potentially leading to slower access times. Therefore, maintaining consistently structured objects where possible can contribute to better performance due to these internal engine optimizations, connecting code structure directly to runtime efficiency.

TypeScript

// 07\_objects\_and\_references.ts  
// This file explores JavaScript objects, their dynamic nature, and crucial reference semantics.  
// Unlike primitives, objects are copied and assigned by reference, not by value.

// \--- Section 1: Object Creation and Property Access \---  
let person \= {  
    firstName: "Alice",  
    lastName: "Smith",  
    age: 30  
};  
console.log(\`Initial person: ${JSON.stringify(person)}\`);

// Accessing properties  
console.log(\`First Name (dot notation): ${person.firstName}\`);  
console.log(\`Age (bracket notation): ${person\["age"\]}\`);

// Adding a new property dynamically  
person.city \= "New York";  
console.log(\`Person after adding city: ${JSON.stringify(person)}\`);

// Deleting a property  
delete person.age;  
console.log(\`Person after deleting age: ${JSON.stringify(person)}\`);

// \--- Section 2: Object Reference Semantics \---  
let anotherPerson \= person; // 'anotherPerson' now references the SAME object as 'person'  
console.log(\`\\nOriginal person (before mutation via reference): ${JSON.stringify(person)}\`);  
console.log(\`Another person (before mutation via reference): ${JSON.stringify(anotherPerson)}\`);

// Mutating the object via 'anotherPerson' reference  
anotherPerson.firstName \= "Bob";  
anotherPerson.occupation \= "Engineer";

console.log(\`\\nOriginal person (after mutation via reference): ${JSON.stringify(person)}\`); // Expected: firstName is "Bob", occupation is "Engineer"  
console.log(\`Another person (after mutation via reference): ${JSON.stringify(anotherPerson)}\`); // Expected: Same as 'person'

// Exercise: Explain why changing 'anotherPerson' also changed 'person'.  
// Exercise: Create a new object that is a \*shallow copy\* of 'person'.  
// Modify a property on the copy and observe if the original is affected.  
// (Hint: Use spread syntax \`{...person}\` for shallow copy)

#### **Arrays**

Arrays in JavaScript are a special type of object, not contiguous memory blocks as found in some other languages.7 They are characterized by numeric keys (indices) and a

length property that automatically updates to be one greater than the highest index assigned.7 A key feature is their dynamic nature, allowing them to grow or shrink as needed.7 JavaScript arrays are also "sparse," meaning that memory is only allocated for elements that are actually present, rather than for all possible indices up to the specified length.7 Accessing an out-of-bounds or unassigned index in a sparse array will return

undefined rather than throwing an error.24

#### **Manual Array Manipulation**

Building upon the low-level focus, this module reinforces manual array manipulation techniques. Students will revisit and implement operations commonly provided by built-in array methods (e.g., push, pop, shift, unshift, filter, map, reduce) using only for loops and direct index manipulation.5 This practice deepens the understanding of how the

length property changes affect the array's conceptual structure and memory representation.

#### **Iteration**

JavaScript offers several mechanisms for iterating over data structures. The for loop provides precise control over indexed iteration, making it suitable for arrays and other numerically indexed collections.31 The

for...of loop is designed to iterate directly over the *values* of iterable objects, such as arrays, strings, Maps, and Sets.22 In contrast, the

for...in loop iterates over the *enumerable property names* (keys) of an object, including inherited enumerable properties.22

Choosing the appropriate iteration method is not merely a matter of syntax preference but carries significant semantic implications. While for loops are universally applicable, using for...in on arrays can lead to unexpected behavior, as it iterates over property names (which are strings, not numbers) and can include non-numeric properties or inherited properties if they are enumerable. Conversely, for...of offers a more direct and safer way to iterate over array elements, providing access to the values themselves. This distinction reinforces the understanding that arrays are indeed objects and that a clear grasp of their underlying structure informs the selection of the correct iteration tool.

TypeScript

// 08\_array\_as\_objects.ts  
// This file demonstrates that JavaScript arrays are fundamentally objects with numeric keys  
// and a special 'length' property. They are not contiguous memory blocks like in C/Java.  
// This also explores the concept of "sparse arrays."

// \--- Section 1: Arrays as Objects \---

let myArray: any \=; // Start with an empty array  
console.log(\`Initial array: \[${myArray}\], length: ${myArray.length}\`);

// Assigning values using numeric keys (indices)  
myArray \= "First";  
myArray \= "Second";  
console.log(\`After myArray and myArray: \[${myArray}\], length: ${myArray.length}\`);

// Assigning a value to a non-contiguous index creates a sparse array  
myArray \= "Fifth";  
console.log(\`After myArray: \[${myArray}\], length: ${myArray.length}\`);  
// Expected output:, length: 5

// Accessing non-existent indices returns undefined  
console.log(\`myArray: ${myArray}\`); // Expected: undefined  
console.log(\`myArray: ${myArray}\`); // Expected: undefined

// Arrays can hold mixed data types  
myArray \= { id: 1, value: "object" };  
myArray \= true;  
console.log(\`After filling gaps: \[${myArray}\], length: ${myArray.length}\`);

// \--- Section 2: Iterating over Arrays and Objects \---

console.log("\\n--- Iterating with for...of (for values) \---");  
for (const item of myArray) {  
    console.log(\`Item: ${item}\`);  
}  
// Exercise: Predict what will be logged for the empty slots in the sparse array.

console.log("\\n--- Iterating with for...in (for keys/properties) \---");  
for (const key in myArray) {  
    // Note: for...in iterates over enumerable property names, including numeric indices  
    console.log(\`Key: ${key}, Value: ${myArray\[key\]}\`);  
}  
// Exercise: Compare the output of for...of and for...in for the sparse array.  
// Explain why 'for...in' might not be ideal for arrays.

// Example with a plain object  
const myObject \= { a: 1, b: "hello", c: true };  
console.log("\\n--- Iterating over a plain object with for...in \---");  
for (const key in myObject) {  
    console.log(\`Key: ${key}, Value: ${myObject\[key\]}\`);  
}

// Exercise: Create a function that takes an array and manually reverses its elements  
// using a 'for' loop and direct index assignment, without using.reverse().

## **VII. Module 5: Runtime Deep Dive \- The Event Loop and Asynchronous Behavior**

This module uncovers the single-threaded nature of JavaScript and the sophisticated mechanism of the Event Loop, which enables non-blocking asynchronous operations. It also delves into automatic memory management, specifically garbage collection.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Understand JavaScript's fundamental single-threaded execution model and the critical role of the Call Stack within it.  
* Identify and describe the key components of the Event Loop, including the Call Stack, Web APIs (or Host Environment APIs), the Task Queue (Macrotasks), and the Microtask Queue, and explain their intricate interplay.  
* Accurately predict the order of execution for different types of JavaScript code: synchronous code, microtasks (e.g., Promises), and macrotasks (e.g., setTimeout, setInterval).  
* Grasp the core principles of JavaScript's automatic garbage collection, including the Mark-and-Sweep algorithm, the concept of "roots," and object reachability.  
* Recognize common scenarios that can lead to memory leaks in JavaScript applications and formulate strategies to prevent them.

### **Topics**

#### **Single-Threaded Execution**

JavaScript operates on a single thread, meaning that only one piece of code can be executed at any given moment.24 The Call Stack, as discussed in Module 1, is the sole execution thread for synchronous JavaScript code.24 This implies a "run-to-completion" characteristic: once a function begins executing on the Call Stack, it will complete its entire execution before any other JavaScript code can run or before the Call Stack can process other tasks.24 This behavior is crucial for understanding how JavaScript manages its workload and why certain operations can lead to unresponsiveness if not handled asynchronously.

#### **The Event Loop**

The Event Loop is a core concept in JavaScript that enables non-blocking, asynchronous behavior despite the language's single-threaded nature.24 It orchestrates the execution of code, managing events and queued tasks. The Event Loop comprises several key components:

* **Call Stack**: The primary execution context where synchronous JavaScript code is processed in a LIFO manner.24  
* **Web APIs (or Host Environment APIs)**: These are functionalities provided by the JavaScript runtime environment (e.g., browser, Node.js, Bun), not by the JavaScript language itself.28 Examples include  
  setTimeout, fetch requests, DOM events in browsers, and file system operations (fs module) in Node.js/Bun. These APIs handle asynchronous tasks in the background, offloading work from the main thread.  
* **Task Queue (Callback/Macrotask Queue)**: When an asynchronous operation handled by a Web API completes, its associated callback function is placed into the Task Queue.24 These tasks wait here until the Call Stack is empty.  
* **Microtask Queue**: This is a higher-priority queue, primarily for callbacks associated with Promises and MutationObserver.24 Microtasks are processed before macrotasks.  
* **Event Loop Manager**: This continuously monitors the Call Stack. If the Call Stack is empty, the Event Loop checks the Microtask Queue first. If microtasks are present, it moves them to the Call Stack for execution until the Microtask Queue is empty. Only then does it check the Task Queue, moving one macrotask to the Call Stack.28 This cycle repeats.

This entire mechanism creates the *illusion* of concurrency within a single-threaded environment. While JavaScript itself executes code sequentially on one thread, the host environment's multi-threaded Web APIs handle long-running operations in the background. The Event Loop then efficiently orchestrates when the callbacks for these completed operations are executed on the main thread. Understanding this is crucial for performance: CPU-bound tasks (e.g., heavy mathematical computations) will block the main thread because they monopolize the Call Stack.24 Conversely, I/O-bound tasks (e.g., network requests, file reading) are typically non-blocking because they offload work to Web APIs, allowing the Event Loop to continue processing other tasks.24 This distinction is vital for writing performant and responsive applications, especially in environments like Node.js where I/O operations are prevalent.

A summary of the Event Loop components and their priority is provided below:

| Component | Description | Priority | Examples |
| :---- | :---- | :---- | :---- |
| **Call Stack** | Where synchronous JavaScript code executes. LIFO. | Highest (immediate) | Function calls, variable declarations, arithmetic operations |
| **Web APIs** | Environment-provided functionalities that handle asynchronous tasks in the background. | N/A (offloads work) | setTimeout(), fetch(), DOM events, fs module operations |
| **Microtask Queue** | Stores callbacks for high-priority asynchronous tasks. | High (processed before Macrotasks) | Promise.then(), Promise.catch(), Promise.finally(), queueMicrotask() |
| **Task Queue (Macrotask Queue)** | Stores callbacks for lower-priority asynchronous tasks. | Lower (processed after Microtasks) | setTimeout(), setInterval(), I/O operations, UI rendering events |
| **Event Loop** | Continuously checks if Call Stack is empty, then moves tasks from Microtask Queue (first) or Task Queue to Call Stack. | Orchestrates execution | The "manager" that keeps JavaScript non-blocking |

This table provides a clear, structured overview of the Event Loop's complex components and their interaction, which is fundamental to understanding asynchronous JavaScript. It helps students consolidate their understanding of the execution model and accurately predict code output.

#### **Order of Execution**

The precise order of execution in JavaScript, governed by the Event Loop, follows a strict hierarchy:

1. All synchronous code on the Call Stack is executed first.  
2. Once the Call Stack is empty, all available microtasks in the Microtask Queue are processed and moved to the Call Stack, one after another, until the Microtask Queue is empty.28  
3. After the Microtask Queue is drained, the Event Loop takes the *first* macrotask from the Task Queue and moves it to the Call Stack for execution.28  
4. This cycle then repeats: synchronous code (if any new is generated by the macrotask), then all microtasks, then one macrotask.

This sequential processing ensures that microtasks, such as Promise callbacks, always execute before macrotasks like setTimeout callbacks, even if the setTimeout delay is 0ms.28

TypeScript

// 09\_event\_loop\_prediction.ts  
// This file is designed to help you understand the JavaScript Event Loop and  
// the order of execution for synchronous code, microtasks, and macrotasks.

console.log("1. Synchronous Start");

setTimeout(() \=\> {  
    console.log("4. Macrotask (setTimeout 0ms)");  
    Promise.resolve().then(() \=\> {  
        console.log("5. Microtask (Promise within setTimeout)");  
    });  
}, 0); // Scheduled as a macrotask

Promise.resolve().then(() \=\> {  
    console.log("2. Microtask (Promise 1)");  
    Promise.resolve().then(() \=\> {  
        console.log("3. Microtask (Promise 2, chained)");  
    });  
}); // Scheduled as microtasks

console.log("6. Synchronous End");

// Exercise: Without running the code, predict the exact order of the console.log statements.  
// Write down your prediction step-by-step, considering the Call Stack, Microtask Queue,  
// and Macrotask (Task) Queue.  
// After predicting, run the file using \`node 09\_event\_loop\_prediction.ts\` and compare.

// Chain of Thought for Prediction:  
// 1\. Initial synchronous execution: "1. Synchronous Start"  
// 2\. setTimeout is encountered: Its callback is sent to Web APIs, then scheduled in the Macrotask Queue.  
// 3\. Promise.resolve().then() is encountered: Its callback is scheduled in the Microtask Queue.  
// 4\. Remaining synchronous execution: "6. Synchronous End"  
// 5\. Call Stack is now empty. Event Loop checks Microtask Queue.  
// 6\. Microtask Queue is processed: "2. Microtask (Promise 1)"  
// 7\. During processing of Promise 1, a chained Promise is created: Its callback goes to the \*end\* of the Microtask Queue.  
// 8\. Microtask Queue continues processing: "3. Microtask (Promise 2, chained)"  
// 9\. Microtask Queue is now empty. Event Loop checks Macrotask Queue.  
// 10\. First macrotask is processed: "4. Macrotask (setTimeout 0ms)"  
// 11\. During processing of setTimeout, a Promise is created: Its callback goes to the Microtask Queue.  
// 12\. Call Stack is now empty (from macrotask). Event Loop checks Microtask Queue again (before next macrotask).  
// 13\. Microtask Queue is processed: "5. Microtask (Promise within setTimeout)"  
// 14\. All queues are empty.

#### **Garbage Collection**

JavaScript employs automatic memory management through garbage collection (GC), relieving developers from manual memory allocation and deallocation.24 The memory life cycle in programming generally involves allocating memory, using it, and then releasing it when no longer needed.24 In JavaScript, the engine automatically allocates memory when values are declared.24 The challenging part is determining when allocated memory is no longer needed.

The most common garbage collection algorithm used in JavaScript engines is Mark-and-Sweep.24 This algorithm operates in two phases:

1. **Marking Phase**: The garbage collector starts from a set of "roots" (e.g., the global object, currently executing functions, local variables on the Call Stack) and traverses the object graph, marking all objects that are reachable from these roots as "in-use".24 An object is considered "reachable" if there is any reference path from a root to that object.24  
2. **Sweeping Phase**: After all reachable objects have been marked, the garbage collector sweeps through the entire memory space, identifying and reclaiming memory from all objects that were *not* marked, as these are considered "garbage" (unreachable and no longer needed).24

While Mark-and-Sweep effectively handles circular references (where two or more objects reference each other but are otherwise unreachable from any root), older algorithms like reference counting can fail in such scenarios.32 Modern JavaScript engines often employ more sophisticated variations, such as Generational Garbage Collection, which divides objects into "generations" based on their age, collecting younger objects more frequently and efficiently.32

It is important to understand that automatic garbage collection is an *approximation*.24 The general problem of precisely determining whether a piece of memory is truly no longer needed is undecidable. This implies that developers still bear responsibility for avoiding scenarios that can create "unreachable but referenced" objects, which lead to memory leaks.22 For example, unremoved event listeners or improper use of closures can inadvertently keep objects referenced, preventing them from being garbage collected even if they are no longer logically required by the application.22 This understanding connects GC directly to practical coding patterns and debugging, moving beyond a passive assumption that "memory is just handled for me."

TypeScript

// 10\_garbage\_collection\_concepts.ts  
// This file explores JavaScript's automatic memory management (Garbage Collection).  
// We'll focus on the conceptual "Mark-and-Sweep" algorithm and the idea of "reachability."  
// Note: You cannot directly trigger or observe GC in simple Node.js scripts,  
// but understanding the concepts is crucial for preventing memory leaks.

// \--- Section 1: Reachability and Garbage Collection \---

// Root objects (e.g., global variables, active function scopes) are always reachable.  
// Objects referenced from roots, or from other reachable objects, are also reachable.

let globalObject: any \= {  
    data: "Important global data",  
    nested: null // Will be set later  
};

function createLocalObject() {  
    let localObject: any \= {  
        id: 1,  
        value: "Local data"  
    };  
    console.log("Local object created.");  
    // When createLocalObject finishes, 'localObject' becomes unreachable  
    // unless a reference to it is held outside this function's scope.  
    return localObject;  
}

let myReference \= createLocalObject(); // 'localObject' is now reachable via 'myReference'  
console.log(\`myReference data: ${myReference.value}\`);

// Now, nullify the reference. The object previously referenced by 'myReference'  
// is no longer reachable from any root. It becomes eligible for GC.  
myReference \= null;  
console.log("myReference set to null. Original object is now eligible for GC (conceptually).");

// \--- Section 2: Circular References (and why Mark-and-Sweep handles them) \---

// Reference counting would fail here, but Mark-and-Sweep succeeds because  
// neither object is reachable from a root, even though they reference each other.  
let objA: any \= {};  
let objB: any \= {};

objA.refB \= objB;  
objB.refA \= objA;

console.log("\\nCreated objA and objB with circular references.");  
console.log("objA.refB \=== objB: " \+ (objA.refB \=== objB));  
console.log("objB.refA \=== objA: " \+ (objB.refA \=== objA));

// Now, remove the root references to objA and objB.  
// They are no longer reachable from the global scope.  
// Mark-and-Sweep will correctly identify them as garbage.  
objA \= null;  
objB \= null;  
console.log("objA and objB references nullified. Circularly referenced objects are now eligible for GC.");

// \--- Section 3: Conceptual Memory Leak Scenario (Closures) \---

function createLeakyFunction() {  
    let largeData \= new Array(1000000).fill("leak me\!"); // A large array  
    return function() {  
        // This inner function forms a closure over 'largeData'  
        // If this inner function is kept alive (e.g., in a global variable or event listener),  
        // 'largeData' will also remain in memory, causing a leak.  
        console.log(\`Accessing largeData length: ${largeData.length}\`);  
    };  
}

// If we assign this function to a global variable, 'largeData' stays in memory.  
let leakyFunction \= createLeakyFunction();  
leakyFunction(); // Accessing the data via the closure

// To prevent the leak, ensure the closure itself becomes unreachable:  
// leakyFunction \= null; // This would allow 'largeData' to be garbage collected.

// Exercise: Explain how setting 'myReference \= null' allows the object to be garbage collected.  
// Exercise: Describe a scenario where an unremoved event listener could cause a memory leak,  
// relating it to the concept of "roots" and "reachability."

## **VIII. Module 6: Introduction to TypeScript \- Adding Static Types for Robustness**

This module introduces TypeScript as a superset of JavaScript, focusing on its primary purpose: adding static type checking to improve code robustness and developer experience, while critically examining its compilation process.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Define TypeScript's role as a superset of JavaScript and articulate its benefits, including static typing and enhanced tooling.  
* Understand the TypeScript compilation process (tsc), specifically how type annotations and other TypeScript-specific features are stripped out, and the implications of this for runtime behavior.  
* Apply basic type annotations for primitive types (string, number, boolean, null, undefined) and special types (any, unknown, void) to variables, function parameters, and return types.  
* Recognize when TypeScript can automatically infer types and identify scenarios where explicit annotations are beneficial for clarity and robustness.  
* Correctly apply type annotations to arrays for homogeneous collections.

### **Topics**

#### **What is TypeScript?**

TypeScript is a strongly-typed superset of JavaScript, meaning that any valid JavaScript code is also valid TypeScript code.34 Its primary contribution is the addition of static typing to JavaScript, which allows types to be checked at compile-time rather than solely at runtime.34 This compile-time type checking offers significant benefits to the developer experience, including catching potential errors early in the development process, improving code readability and maintainability, and enabling superior tooling features such as intelligent auto-completion and precise code hinting in Integrated Development Environments (IDEs).34

#### **The TypeScript Compilation Process (tsc)**

The TypeScript compiler (tsc) is responsible for transforming TypeScript source code (.ts files) into plain JavaScript (.js files) that can be executed by any JavaScript runtime.34 A fundamental aspect of this compilation process is "type stripping": all TypeScript-specific features, including type annotations, interfaces, and generics, are completely

*removed* during transpilation.35

This process has a critical implication: type information *does not exist* at runtime.35 The JavaScript runtime environment receives only the compiled JavaScript code, which contains no trace of the original TypeScript types. This means that while TypeScript provides robust type safety

*during development*, it cannot prevent invalid data from entering the system *at runtime* (e.g., from external API responses, user input, or data loaded from a database).36 This distinction highlights a crucial consideration for application robustness and security: runtime validation (e.g., using type guards, schema validation libraries, or manual property checks) remains necessary for data originating from external or untrusted sources.36 Understanding this compile-time versus runtime divide is essential to prevent a false sense of security that TypeScript alone renders applications "type-safe" at all stages of execution.

#### **Basic Type Annotations**

TypeScript introduces explicit type annotations, allowing developers to specify the expected type of variables, function parameters, and return values. The syntax typically involves a colon followed by the type (variable: Type).20 Common primitive types include

string, number, and boolean.20 Special types are also available:

any allows a variable to hold values of any type, effectively opting out of type checking for that variable 38;

unknown is a safer alternative to any, requiring explicit type narrowing or assertion before operations can be performed on the value 38;

void indicates that a function does not return any value; and null and undefined represent their respective primitive values.19

#### **Type Inference**

One of TypeScript's powerful features is type inference, where the compiler can automatically determine a variable's type based on its initial value or the context in which it is used.20 This reduces the need for verbose explicit type annotations, allowing for cleaner code while still benefiting from type checking. However, explicit annotations remain beneficial in certain scenarios, such as for function parameters (where inference might not be possible or clear) or for complex data structures, to enhance code clarity and ensure strict type adherence.

#### **Arrays in TypeScript**

When working with arrays, TypeScript allows for explicit type annotation to ensure that all elements within an array conform to a specific type. This is typically done using the syntax Type (e.g., number for an array of numbers) or using the generic Array\<Type\> syntax (e.g., Array\<string\> for an array of strings).20 This ensures type homogeneity within the array, catching errors if an attempt is made to add an element of an incompatible type.

TypeScript

// 11\_ts\_basics\_and\_compilation.ts  
// This file introduces TypeScript (TS) as a superset of JavaScript (JS)  
// and demonstrates basic type annotations and the TS compilation process.  
// Key concept: TS types are for compile-time checking and are stripped out at runtime.

// \--- Section 1: Basic Type Annotations \---

// 1.1 Primitive Types  
let userName: string \= "Alice";  
let userAge: number \= 25;  
let isActiveUser: boolean \= true;

console.log(\`User: ${userName}, Age: ${userAge}, Active: ${isActiveUser}\`);

// 1.2 Type Inference vs. Explicit Annotation  
let inferredMessage \= "Hello TypeScript\!"; // TS infers 'string'  
// inferredMessage \= 123; // This would be a compile-time error

let explicitNumber: number \= 42; // Explicit annotation  
// explicitNumber \= "forty-two"; // Compile-time error

// 1.3 'any' and 'unknown' Types  
let dynamicValue: any \= "I can be anything";  
dynamicValue \= 10; // No compile-time error with 'any'  
dynamicValue \= true;  
console.log(\`Dynamic value (any): ${dynamicValue}\`);

let unknownValue: unknown \= "I am unknown";  
// let stringFromUnknown: string \= unknownValue; // Compile-time error: Type 'unknown' is not assignable to type 'string'.  
// You must explicitly check or cast 'unknown' type  
if (typeof unknownValue \=== 'string') {  
    let checkedString: string \= unknownValue;  
    console.log(\`Checked unknown value (string): ${checkedString}\`);  
}

// 1.4 Function Type Annotations  
function add(a: number, b: number): number {  
    return a \+ b;  
}  
console.log(\`Result of add(5, 3): ${add(5, 3)}\`);  
// console.log(add(5, "3")); // This would be a compile-time error

function greetUser(name: string): void { // 'void' for functions that don't return a value  
    console.log(\`Greetings, ${name}\!\`);  
}  
greetUser(userName);

// \--- Section 2: Arrays in TypeScript \---  
let numbersArray: number \= ;  
let stringArray: Array\<string\> \= \["red", "green", "blue"\]; // Alternative syntax

console.log(\`Numbers array: \[${numbersArray}\]\`);  
console.log(\`String array: \[${stringArray}\]\`);

// numbersArray.push("six"); // Compile-time error: Argument of type 'string' is not assignable to parameter of type 'number'.

// \--- Section 3: The Compilation Process \---  
// Exercise:  
// 1\. Save this file as \`11\_ts\_basics\_and\_compilation.ts\`.  
// 2\. Open your terminal in the same directory.  
// 3\. Run the TypeScript compiler: \`tsc 11\_ts\_basics\_and\_compilation.ts\`  
// 4\. Observe any compile-time errors (if you uncommented error lines).  
// 5\. A new file \`11\_ts\_basics\_and\_compilation.js\` will be created.  
// 6\. Open \`11\_ts\_basics\_and\_compilation.js\` and inspect its content.  
//    Notice how all type annotations (\`: string\`, \`: number\`, \`: void\`, etc.) are removed.  
//    This demonstrates that types are purely a development-time feature.  
// 7\. Run the compiled JavaScript file: \`node 11\_ts\_basics\_and\_compilation.js\`  
//    Observe the runtime output.

## **IX. Module 7: Advanced Types & Structures \- Interfaces, Enums, and Classes in TypeScript**

This module delves into TypeScript's more advanced type system features, including structural typing with interfaces, named constants with enums, and object-oriented programming constructs with classes, always with an eye on their compilation to JavaScript.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Utilize interfaces to define object shapes and enforce structural typing, including the use of optional and readonly properties.  
* Understand the key differences and appropriate use cases for type aliases versus interfaces.  
* Define and effectively use numeric, string, and const enums, critically analyzing how each enum type compiles to JavaScript and its resulting runtime presence.  
* Implement object-oriented programming concepts using TypeScript classes, including defining fields, constructors, methods, accessors (getters/setters), and managing inheritance with the extends keyword and super() calls.  
* Comprehend how TypeScript classes compile down to JavaScript's underlying prototype-based inheritance model.

### **Topics**

#### **Interfaces**

Interfaces in TypeScript are powerful constructs used to define the "shape" that objects must adhere to, a concept often referred to as "duck typing" or "structural subtyping".20 They serve as contracts within the codebase, ensuring that objects conform to a specified structure, which significantly enhances code readability, maintainability, and the effectiveness of tooling like auto-completion.34 Interfaces can specify required properties, as well as optional properties (denoted by

?) and readonly properties, which can only be assigned a value when the object is first created.39

A crucial understanding regarding TypeScript interfaces is that they are purely a *compile-time* construct.34 This means that after TypeScript code is compiled into JavaScript, all interface definitions are completely

*removed*.36 Consequently, interfaces have no runtime presence; one cannot use

instanceof with an interface, nor can their structure be reflected upon during program execution. This reinforces the compile-time versus runtime distinction established in Module 6 and highlights that any runtime validation of data shape, particularly for external data sources, must be performed using JavaScript's native mechanisms (e.g., type guards or direct property checks), rather than relying on TypeScript interfaces.

#### **Type Aliases vs. Interfaces**

Both type aliases (type) and interfaces (interface) in TypeScript are used to define custom types for object shapes, providing similar capabilities in many scenarios.20 However, there are subtle yet important differences that guide their appropriate use. Interfaces can be "reopened" or "merged," meaning that multiple interface declarations with the same name will be combined into a single interface. This feature is particularly useful for declaration merging in libraries or for extending existing types. Type aliases, conversely, cannot be merged; a type alias declaration creates a distinct, unextendable type. Type aliases offer greater flexibility in defining complex types, as they can represent unions (e.g.,

string | number), intersections (e.g., TypeA & TypeB), and even alias primitive types or tuples, capabilities not available with interfaces.38 The choice between them often depends on the specific use case and whether declaration merging or more complex type compositions are required.

TypeScript

// 12\_interfaces\_and\_type\_aliases.ts  
// This file explores TypeScript's ways to define custom types for objects: Interfaces and Type Aliases.  
// Both help enforce structural typing and improve code readability, but have subtle differences.  
// Remember: Interfaces and Type Aliases are compile-time constructs and are stripped from JavaScript.

// \--- Section 1: Interfaces \---

// 1.1 Basic Interface Definition  
interface Product {  
    name: string;  
    price: number;  
    isInStock: boolean;  
}

function printProductDetails(product: Product): void {  
    console.log(\`Product: ${product.name}, Price: $${product.price}, In Stock: ${product.isInStock}\`);  
}

let laptop: Product \= {  
    name: "Laptop Pro",  
    price: 1200,  
    isInStock: true  
};  
printProductDetails(laptop);

// 1.2 Optional Properties  
interface UserProfile {  
    id: number;  
    username: string;  
    email?: string; // 'email' is optional  
    age?: number;  
}

function createUserProfile(profile: UserProfile): void {  
    console.log(\`\\nUser ID: ${profile.id}, Username: ${profile.username}\`);  
    if (profile.email) {  
        console.log(\`Email: ${profile.email}\`);  
    }  
    if (profile.age) {  
        console.log(\`Age: ${profile.age}\`);  
    }  
}

createUserProfile({ id: 1, username: "dev\_alice" });  
createUserProfile({ id: 2, username: "coder\_bob", email: "bob@example.com", age: 28 });

// 1.3 Readonly Properties  
interface Coordinates {  
    readonly x: number;  
    readonly y: number;  
}

let origin: Coordinates \= { x: 0, y: 0 };  
// origin.x \= 10; // This would be a compile-time error: Cannot assign to 'x' because it is a read-only property.

// \--- Section 2: Type Aliases \---

// 2.1 Basic Type Alias Definition  
type Point2D \= {  
    x: number;  
    y: number;  
};

function printPoint(point: Point2D): void {  
    console.log(\`Point coordinates: (${point.x}, ${point.y})\`);  
}

let myPoint: Point2D \= { x: 10, y: 20 };  
printPoint(myPoint);

// 2.2 Type Aliases for Union Types (not possible with interfaces)  
type Status \= "active" | "inactive" | "pending";  
let userStatus: Status \= "active";  
// userStatus \= "blocked"; // Compile-time error: Type '"blocked"' is not assignable to type 'Status'.  
console.log(\`User status: ${userStatus}\`);

// 2.3 Intersection Types (not possible with interfaces)  
type HasName \= { name: string };  
type HasAge \= { age: number };  
type PersonInfo \= HasName & HasAge;

let personDetails: PersonInfo \= { name: "Charlie", age: 40 };  
console.log(\`Person details: ${personDetails.name}, ${personDetails.age}\`);

// \--- Section 3: Interface vs. Type Alias Comparison \---  
// Exercise: Research and explain when you might prefer an Interface over a Type Alias, and vice-versa.  
// Consider scenarios like declaration merging, extending types, and defining complex unions/intersections.

#### **Enums**

Enums (enumerations) in TypeScript allow developers to define a set of named constants, which can enhance code readability and intent.40 TypeScript supports both numeric and string-based enums.40 Numeric enums, if not explicitly initialized, default to incremental numeric values starting from 0 (or from the value of the preceding member if initialized).40 String enums provide meaningful and readable values at runtime, independent of their member names.40

A unique aspect of regular TypeScript enums is that they compile into *real JavaScript objects* that exist at runtime.40 For numeric enums, this compilation includes both forward mappings (from enum member name to its value) and reverse mappings (from the value back to its name).40 This means that at runtime, one can access an enum member by its name (e.g.,

Direction.Up) or retrieve the name from its numeric value (e.g., Direction would yield "Up" if Up is 0). This makes enums one of the few TypeScript features that produces executable JavaScript code beyond mere type annotations.

In contrast, const enums are a compile-time optimization.40 Defined using the

const modifier, const enums are completely *removed* during compilation, and their members are inlined directly at the places where they are used.40 This optimization avoids the overhead of generating extra JavaScript code and additional indirection when accessing enum values, making them suitable for scenarios where named constants are only needed at compile-time and runtime presence is not required.40 This highlights a trade-off between runtime introspection and compiled code size/performance.

TypeScript

// 13\_enums\_and\_compilation.ts  
// This file explores TypeScript's Enums (enumerations), which allow defining  
// a set of named constants. We'll examine numeric, string, and const enums,  
// and critically observe how they compile to JavaScript.

// \--- Section 1: Numeric Enums \---

// 1.1 Basic Numeric Enum (default values)  
enum Status {  
    Pending, // Default value is 0  
    Approved, // Default value is 1  
    Rejected  // Default value is 2  
}  
console.log(\`\\n--- Numeric Enum (Status) \---\`);  
console.log(\`Status.Pending: ${Status.Pending}\`);     // Expected: 0  
console.log(\`Status.Approved: ${Status.Approved}\`);   // Expected: 1  
console.log(\`Status.Rejected: ${Status.Rejected}\`);   // Expected: 2

// Numeric enums also generate a reverse mapping at runtime (value to name)  
console.log(\`Status: ${Status}\`); // Expected: Pending  
console.log(\`Status: ${Status}\`); // Expected: Approved

// 1.2 Numeric Enum with Initializers  
enum HttpStatusCode {  
    OK \= 200,  
    BadRequest \= 400,  
    NotFound \= 404,  
    InternalServerError // This will automatically be 405 (404 \+ 1\)  
}  
console.log(\`\\n--- Numeric Enum (HttpStatusCode) \---\`);  
console.log(\`HttpStatusCode.OK: ${HttpStatusCode.OK}\`);  
console.log(\`HttpStatusCode.InternalServerError: ${HttpStatusCode.InternalServerError}\`);  
console.log(\`HttpStatusCode: ${HttpStatusCode}\`); // Reverse mapping also works

// \--- Section 2: String Enums \---

// String enums do NOT generate reverse mappings at runtime.  
// Their values are meaningful strings.  
enum UserRole {  
    Admin \= "ADMIN",  
    Editor \= "EDITOR",  
    Viewer \= "VIEWER"  
}  
console.log(\`\\n--- String Enum (UserRole) \---\`);  
console.log(\`UserRole.Admin: ${UserRole.Admin}\`);  
// console.log(UserRole); // This would be undefined if it were a numeric enum's reverse mapping.  
// String enums are primarily for type safety and readable runtime values.

// \--- Section 3: Const Enums \---

// Const enums are completely removed during compilation.  
// Their values are inlined directly into the JavaScript output.  
const enum LogLevel {  
    ERROR,   // 0  
    WARN,    // 1  
    INFO,    // 2  
    DEBUG    // 3  
}

console.log(\`\\n--- Const Enum (LogLevel) \---\`);  
// When compiled, LogLevel.INFO will be replaced by its numeric value (2) directly in the JS.  
console.log(\`Current Log Level: ${LogLevel.INFO}\`); // At runtime, this will just be '2'

let currentLevel: LogLevel \= LogLevel.WARN;  
if (currentLevel \>= LogLevel.INFO) { // This comparison will use inlined numbers  
    console.log("Logging at INFO level or higher.");  
}

// Exercise:  
// 1\. Save this file as \`13\_enums\_and\_compilation.ts\`.  
// 2\. Compile it using \`tsc 13\_enums\_and\_compilation.ts\`.  
// 3\. Open the generated \`13\_enums\_and\_compilation.js\` file.  
// 4\. Observe the compiled JavaScript for \`Status\` and \`HttpStatusCode\` enums.  
//    Notice how they become JavaScript objects with both forward and reverse mappings.  
// 5\. Observe the compiled JavaScript for \`UserRole\` enum.  
//    Notice it's an object, but without reverse mappings.  
// 6\. Observe the compiled JavaScript for \`LogLevel\` (const enum).  
//    Notice that the \`LogLevel\` enum definition is completely absent, and \`LogLevel.INFO\`  
//    or \`LogLevel.WARN\` are replaced by their literal numeric values (e.g., 2, 1).  
// 7\. Explain the implications of these compilation differences for runtime behavior and code size.

#### **Classes**

TypeScript offers full support for the class keyword, introduced in ES2015, providing a more familiar syntax for object-oriented programming concepts.41 Classes allow the definition of fields (properties), constructors (for object initialization), methods (functions associated with the class), and accessors (getters and setters for controlled property access).41 Inheritance is supported via the

extends keyword, enabling a class to inherit properties and methods from a base class, with super() calls required in derived class constructors to properly initialize the base class.41 The

implements clause allows a class to declare that it satisfies a particular interface, ensuring it adheres to a defined contract.41

Despite the syntactic resemblance to traditional class-based languages, it is critical to understand that TypeScript classes compile down to JavaScript's underlying prototype-based inheritance model.43 The

class keyword in TypeScript (and ES2015 JavaScript) is essentially "syntactic sugar" over constructor functions and their prototype chains.43 For example, a TypeScript class with methods will compile into a JavaScript constructor function, with its methods attached to the constructor's

prototype property.43 This means that while the

class syntax provides a convenient abstraction for defining object blueprints, the runtime reality remains rooted in objects linked via prototypes. Understanding this mapping helps in debugging inheritance issues and appreciating JavaScript's unique object model, reinforcing the principle of minimal abstraction by showing how a higher-level construct translates to a low-level JavaScript mechanism.

TypeScript

// 14\_classes\_and\_compilation.ts  
// This file demonstrates TypeScript classes, their features, and how they compile  
// down to JavaScript's prototype-based inheritance model.  
// Classes provide a structured way to create objects and implement OOP concepts.

// \--- Section 1: Basic Class Definition \---

class Greeter {  
    // Field declaration (property)  
    greeting: string;

    // Constructor: special method for creating and initializing an object  
    constructor(message: string) {  
        this.greeting \= message;  
        console.log(\`Greeter instance created with message: "${this.greeting}"\`);  
    }

    // Method: function associated with the class instance  
    greet(): string {  
        return "Hello, " \+ this.greeting;  
    }  
}

let greeterInstance \= new Greeter("World");  
console.log(greeterInstance.greet()); // Expected: Hello, World

// \--- Section 2: Class Inheritance \---

class Animal {  
    name: string;  
    constructor(theName: string) {  
        this.name \= theName;  
        console.log(\`Animal created: ${this.name}\`);  
    }  
    move(distanceInMeters: number \= 0) {  
        console.log(\`${this.name} moved ${distanceInMeters}m.\`);  
    }  
}

class Snake extends Animal { // Snake inherits from Animal  
    constructor(name: string) {  
        super(name); // Must call super() in derived class constructor  
        console.log(\`Snake created: ${this.name}\`);  
    }  
    move(distanceInMeters \= 5) {  
        console.log("Slithering...");  
        super.move(distanceInMeters); // Call parent method  
    }  
}

class Horse extends Animal { // Horse also inherits from Animal  
    constructor(name: string) {  
        super(name);  
        console.log(\`Horse created: ${this.name}\`);  
    }  
    move(distanceInMeters \= 45) {  
        console.log("Galloping...");  
        super.move(distanceInMeters);  
    }  
}

let sam \= new Snake("Sammy the Python");  
let tom: Animal \= new Horse("Tommy the Palomino"); // Polymorphism: Horse instance typed as Animal

sam.move(); // Expected: Slithering... Sammy the Python moved 5m.  
tom.move(34); // Expected: Galloping... Tommy the Palomino moved 34m.

// \--- Section 3: Accessors (Getters and Setters) \---

class Employee {  
    private \_fullName: string \= ""; // Private field

    get fullName(): string {  
        return this.\_fullName;  
    }

    set fullName(newName: string) {  
        if (newName && newName.length \> 0) {  
            this.\_fullName \= newName;  
            console.log(\`Full name set to: ${this.\_fullName}\`);  
        } else {  
            console.log("Error: Full name cannot be empty.");  
        }  
    }  
}

let employee \= new Employee();  
employee.fullName \= "John Doe"; // Calls the setter  
console.log(\`Employee's name: ${employee.fullName}\`); // Calls the getter  
employee.fullName \= ""; // Demonstrates setter logic

// Exercise:  
// 1\. Save this file as \`14\_classes\_and\_compilation.ts\`.  
// 2\. Compile it using \`tsc 14\_classes\_and\_compilation.ts\`.  
// 3\. Open the generated \`14\_classes\_and\_compilation.js\` file.  
// 4\. Observe how the \`class\` syntax is transformed into JavaScript constructor functions  
//    and prototype assignments (e.g., \`Greeter.prototype.greet \= function() {... }\`).  
// 5\. Pay close attention to how inheritance (\`extends\`) and \`super()\` calls are handled  
//    in the compiled JavaScript, demonstrating prototype chaining.  
// 6\. Explain how TypeScript's class syntax is "syntactic sugar" over JavaScript's  
//    prototype-based inheritance.

## **X. Module 8: Runtime Environments \- Node.js, Bun, and Browser Differences**

This module provides a critical examination of the key distinctions and commonalities between major JavaScript runtimes, focusing on their impact on code execution and developer experience.

### **Learning Objectives**

Upon completion of this module, students will be able to:

* Identify and describe the fundamental characteristics of Node.js, Bun, and browser environments as JavaScript runtimes.  
* Understand the differences in global objects across these runtimes (window, global, globalThis, \_\_dirname, process).  
* Differentiate between CommonJS and ES Modules, including their loading mechanisms (synchronous vs. asynchronous) and how they are handled by Node.js and Bun.  
* Compare and contrast the implementations and behaviors of common built-in APIs, such as the Fetch API and the fs module, across different runtimes.  
* Discuss the performance characteristics and underlying engine choices of Node.js, Bun, and browser environments.

### **Topics**

#### **Overview of Runtimes**

JavaScript code is executed within a runtime environment, which provides the JavaScript engine (to parse and execute code) and host-specific mechanisms for interacting with the outside world.24 The primary runtimes explored are:

* **Node.js**: An open-source, server-side runtime built on Google's V8 JavaScript engine, known for its extensive ecosystem powered by npm.10  
* **Bun**: A newer, performance-focused runtime designed as a drop-in replacement for Node.js, built on WebKit's JavaScriptCore (JSC) engine and written in Zig.9 Bun includes built-in tools like a bundler, test runner, and package manager.9  
* **Browser Environments**: These include various browsers (e.g., Chrome, Firefox, Safari), each utilizing different JavaScript engines (V8, SpiderMonkey, JavaScriptCore respectively).9 Browser environments provide Web APIs for DOM manipulation, network requests, and user interaction.

Bun's use of JavaScriptCore (JSC) generally contributes to its faster startup times and overall performance compared to Node.js's V8 engine, especially for tasks like HTTP requests.9 However, V8 focuses on fast execution and has optimizing compilers, though it may require more memory.9

#### **Global Objects**

Each JavaScript runtime environment defines a "global object" that provides variables and functions available universally within that environment.11 The name of this global object varies:

* In **browser environments**, the global object is typically window.11  
* In **Node.js**, it is global.11  
* A standardized global property, globalThis, was introduced to provide a universal way to access the global object regardless of the environment.11

Variables declared with var and function declarations at the top level in a browser environment become properties of the window object.11 However,

let and const declarations do not create properties on the global object.11 Node.js also provides specific global variables like

\_\_dirname (the directory name of the current module) and process (providing information about the current Node.js process), which Bun largely supports for compatibility.9

#### **Module Systems**

JavaScript features two primary module systems: CommonJS (CJS) and ECMAScript Modules (ESM).15

* **CommonJS**: Primarily designed for server-side JavaScript, CJS is the default module system in Node.js.15 It uses  
  require() to import modules and module.exports to export them.15 CJS modules are loaded and executed synchronously, meaning execution of the current file pauses until the required module is fully loaded and processed.15 This dynamic loading behavior means the full dependency graph is not known upfront, allowing for conditional module loading.15 CJS does not natively support static analysis features like tree shaking (removal of unused code).16  
* **ES Modules (ESM)**: Introduced as the official JavaScript standard, ESM uses import and export statements.16 ESM is designed for both browsers and servers and employs an asynchronous loading mechanism.16 Imports and exports are parsed and analyzed before any code execution, meaning the full dependency graph is known statically upfront.15 This static analysis enables features like tree shaking.16 ESM imports must be at the top level and cannot be conditional.15

**Bun's Hybrid Approach**: Bun significantly simplifies the module system by supporting both ES Modules and CommonJS syntax within the same file, a feature not natively possible in Node.js without specific configuration or experimental flags.9 Bun's design aims to provide a consistent module resolution system that "just works," allowing developers to use

require() and import statements interchangeably.44 It also supports downloading packages from various sources, including the npm registry, Git, HTTP, and tarballs.10 This hybrid approach in Bun addresses the complexities of interoperability between the two module systems that Node.js has historically faced.44

#### **Built-in APIs**

Runtime environments provide specific built-in APIs for interacting with the system.

* **Fetch API**: This modern, promise-based interface for making HTTP requests is globally available in browser environments.46 In Node.js,  
  fetch was introduced as a built-in global API starting from version 18; prior to that, node-fetch was a common third-party package.47 Bun also natively supports the Web-standard  
  fetch API.13 While the core functionality is similar, differences exist, such as browser  
  fetch automatically managing cookies and enforcing CORS policies, which are irrelevant in server environments and require manual handling in Node.js/Bun.46 Benchmarks indicate Bun's  
  fetch implementation is significantly faster than Node.js's.48  
* **fs Module**: The File System (fs) module is a core Node.js module that provides functionalities for interacting with the local file system, such as reading, writing, creating, and deleting files and directories.49 It offers both asynchronous (callback-based and promise-based) and synchronous versions of its methods.49 Asynchronous methods are generally preferred to avoid blocking the Event Loop during I/O-heavy operations.49 Bun also provides a nearly complete implementation of the Node.js  
  node:fs module, alongside its own optimized Bun.file() and Bun.write() APIs for file I/O.51 For directory operations, Bun currently recommends using  
  node:fs.51

TypeScript

// 15\_runtime\_globals.ts  
// This file explores the differences in global objects across various JavaScript runtimes:  
// Node.js, Bun, and browser environments.  
// Note: You will need to run this file in each environment to observe the differences.

// \--- Section 1: Universal Global Object (globalThis) \---  
// 'globalThis' is a standardized way to access the global object regardless of the environment.  
console.log(\`\\n--- globalThis \---\`);  
console.log(\`globalThis is defined: ${typeof globalThis\!== 'undefined'}\`);  
console.log(\`globalThis \=== globalThis.globalThis: ${globalThis \=== globalThis.globalThis}\`); // Should always be true

// \--- Section 2: Environment-Specific Global Objects \---

// In a browser, 'window' is the global object.  
// In Node.js, 'global' is the global object.  
// Bun aims for Node.js compatibility, so 'global' is also often available.

console.log(\`\\n--- Environment-Specific Globals \---\`);

// Check for 'window' (typically browser)  
if (typeof window\!== 'undefined') {  
    console.log(\`'window' is defined. This is likely a browser environment.\`);  
    console.log(\`window.innerHeight (browser-specific): ${window.innerHeight}\`);  
} else {  
    console.log(\`'window' is NOT defined.\`);  
}

// Check for 'global' (typically Node.js/Bun)  
if (typeof global\!== 'undefined') {  
    console.log(\`'global' is defined. This is likely a Node.js or Bun environment.\`);  
    // Node.js specific global  
    if (typeof process\!== 'undefined' && process.versions && process.versions.node) {  
        console.log(\`  Node.js version: ${process.versions.node}\`);  
        console.log(\`  \_\_dirname (Node.js/Bun specific): ${\_\_dirname}\`);  
    } else if (typeof Bun\!== 'undefined') {  
        console.log(\`  Bun runtime detected.\`);  
        console.log(\`  \_\_dirname (Bun specific): ${\_\_dirname}\`); // Bun also supports \_\_dirname  
    }  
} else {  
    console.log(\`'global' is NOT defined.\`);  
}

// Exercise:  
// 1\. Save this file as \`15\_runtime\_globals.ts\`.  
// 2\. Compile it: \`tsc 15\_runtime\_globals.ts\`.  
// 3\. Run the compiled JavaScript in Node.js: \`node 15\_runtime\_globals.js\`  
// 4\. Run the compiled JavaScript in Bun: \`bun run 15\_runtime\_globals.js\` (or \`bun 15\_runtime\_globals.js\`)  
// 5\. Open the \`15\_runtime\_globals.js\` file in a web browser's developer console.  
//    (You might need to embed it in an HTML file or paste it directly into the console.)  
// 6\. Observe and compare the output for each environment.  
// 7\. Explain why certain global objects or properties are available/unavailable in different runtimes.

TypeScript

// 16\_modules\_and\_file\_io.ts  
// This file demonstrates module systems (CommonJS vs. ES Modules) and  
// basic file I/O operations using the 'fs' module, highlighting runtime differences.  
// Note: This file will be run in Node.js and Bun. Browser environments handle modules differently  
// and do not have direct file system access for security reasons.

// \--- Section 1: Module Systems (CommonJS vs. ES Modules) \---

// In Node.js:  
// \- Files ending in.js are typically CommonJS by default.  
// \- Files ending in.mjs or with "type": "module" in package.json are ES Modules.  
// In Bun:  
// \- Supports both CommonJS (require/module.exports) and ES Modules (import/export)  
//   in the same file without special configuration.

// Example of CommonJS style import (Node.js/Bun)  
// const path \= require('path');  
// console.log(\`\\nCommonJS: Path module loaded.\`);

// Example of ES Module style import (Node.js/Bun)  
import { join } from 'path'; // Using 'path' module from Node.js built-ins  
console.log(\`\\nES Modules: Path module loaded.\`);

const filename \= "example.txt";  
const filePath \= join(\_\_dirname, filename); // \_\_dirname is available in Node.js and Bun

// \--- Section 2: File I/O (fs module) \---  
// Node.js and Bun both provide a 'fs' (File System) module for file operations.  
// Browser environments do NOT have direct file system access for security reasons.

// Using Node.js/Bun's 'fs/promises' for asynchronous operations  
import { writeFile, readFile, unlink } from 'fs/promises';

async function performFileOperations() {  
    console.log(\`\\n--- File I/O Operations \---\`);

    const content \= "Hello from TypeScript and the File System\!";

    try {  
        // 2.1 Writing to a file  
        console.log(\`Writing to file: ${filePath}\`);  
        await writeFile(filePath, content, 'utf8');  
        console.log("File written successfully.");

        // 2.2 Reading from a file  
        console.log(\`Reading from file: ${filePath}\`);  
        const data \= await readFile(filePath, 'utf8');  
        console.log(\`File content: "${data}"\`);

        // 2.3 Deleting a file  
        console.log(\`Deleting file: ${filePath}\`);  
        await unlink(filePath);  
        console.log("File deleted successfully.");

    } catch (error: any) {  
        console.error(\`File operation failed: ${error.message}\`);  
    }  
}

performFileOperations();

// Exercise:  
// 1\. Save this file as \`16\_modules\_and\_file\_io.ts\`.  
// 2\. Compile it: \`tsc 16\_modules\_and\_file\_io.ts\`.  
// 3\. Run the compiled JavaScript in Node.js: \`node 16\_modules\_and\_file\_io.js\`  
//    (You might need to add "type": "module" to a package.json for ES module imports in Node.js,  
//    or change imports to CommonJS \`require\` if not configured for ESM).  
// 4\. Run the compiled JavaScript in Bun: \`bun run 16\_modules\_and\_file\_io.js\`  
// 5\. Observe the differences in how modules are handled and the execution of file operations.  
// 6\. Explain why direct file system access is not available in browser environments.  
// 7\. (Optional) Try uncommenting the \`const path \= require('path');\` line and comment out the ES module import.  
//    Observe how Node.js and Bun handle mixed module syntax.

## **XI. Conclusion & Next Steps**

This comprehensive syllabus for a self-paced, beginner-to-intermediate TypeScript course is meticulously structured to foster a deep, low-level understanding of programming fundamentals. By prioritizing a painstakingly slow pace and emphasizing direct, hands-on execution of single-file exercises, the curriculum ensures that students develop a robust mental model of how their code functions at its core.

The course systematically progresses from the bare metal of JavaScript execution, including primitive data types, variable scoping, and memory management (Stack vs. Heap), to the intricacies of control flow, operators, and manual array manipulation. It then delves into the profound concepts of functions, scope, and closures, highlighting their role in encapsulation and state management, along with their memory implications. The exploration of objects and arrays as dynamic, reference-based data structures further solidifies this foundational understanding.

A critical component of this curriculum is the deep dive into the JavaScript runtime environment, particularly the Event Loop and garbage collection. This section demystifies asynchronous behavior and memory management, revealing how the single-threaded nature of JavaScript achieves non-blocking operations and how automatic garbage collection functions. Finally, the course introduces TypeScript as a powerful superset of JavaScript, emphasizing its compile-time static typing benefits while critically examining how TypeScript-specific features (types, interfaces, enums, classes) are stripped during compilation, underscoring the necessity of runtime validation. The module on runtime environment differences across Node.js, Bun, and browsers equips students with the crucial awareness needed to navigate the fragmented JavaScript ecosystem.

The pedagogical approach, which consistently prioritizes building from first principles and minimizing premature abstraction, ensures that students not only learn *what* to do but also *why* and *how* it works at a fundamental level. This approach cultivates a more resilient, adaptable, and effective programmer, capable of debugging complex issues and understanding the performance implications of their code.

For continued learning and application, students are encouraged to:

* **Reinforce Foundational Concepts**: Regularly revisit the core JavaScript modules, especially those on memory, the Event Loop, and closures, as these concepts underpin all advanced JavaScript and TypeScript development.  
* **Practice Manual Implementations**: Continue to implement common utility functions or data structure operations manually. This practice further solidifies the low-level understanding and prepares for optimizing or understanding library implementations.  
* **Experiment Across Runtimes**: Actively test code in different environments (Node.js, Bun, browser) to observe and internalize the subtle differences in global objects, module loading, and API behaviors.  
* **Apply Type-Safe Patterns**: Systematically apply TypeScript's type system to personal projects, focusing on interfaces, enums, and classes, while always considering the compile-time vs. runtime implications.  
* **Explore Advanced Topics**: Once a solid foundation is established, delve into more advanced TypeScript features such as generics, utility types, and decorators, always connecting them back to their underlying JavaScript compilation and runtime behavior.

This syllabus provides a robust pathway for students to achieve not just proficiency, but a deep, actionable understanding of TypeScript and its JavaScript underpinnings, preparing them for complex software development challenges.

#### **Works cited**

1. Pedagogic Approaches (Chapter 15\) \- The Cambridge Handbook of Computing Education Research, accessed August 14, 2025, [https://www.cambridge.org/core/books/cambridge-handbook-of-computing-education-research/pedagogic-approaches/6B64002A4E73841A01F32EB1C17E7DE6](https://www.cambridge.org/core/books/cambridge-handbook-of-computing-education-research/pedagogic-approaches/6B64002A4E73841A01F32EB1C17E7DE6)  
2. CS Fundamentals Curriculum Guide \- Code.org, accessed August 14, 2025, [https://code.org/curriculum/docs/csf/CSF\_Curriculum\_Guide\_2018\_smaller.pdf](https://code.org/curriculum/docs/csf/CSF_Curriculum_Guide_2018_smaller.pdf)  
3. How to Learn JavaScript Fast: Six Simple Mind Tricks \- SitePoint, accessed August 14, 2025, [https://www.sitepoint.com/how-to-learn-javascript-fast/](https://www.sitepoint.com/how-to-learn-javascript-fast/)  
4. Slow Learning Javascript \- You Can Do This\! \- The freeCodeCamp Forum, accessed August 14, 2025, [https://forum.freecodecamp.org/t/slow-learning-javascript/275649](https://forum.freecodecamp.org/t/slow-learning-javascript/275649)  
5. Test your skills: Arrays \- Learn web development | MDN, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Learn\_web\_development/Core/Scripting/Test\_your\_skills/Arrays](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Test_your_skills/Arrays)  
6. Arrays \- Learn web development | MDN, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Learn\_web\_development/Core/Scripting/Arrays](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays)  
7. Arrays in JavaScript : r/learnjavascript \- Reddit, accessed August 14, 2025, [https://www.reddit.com/r/learnjavascript/comments/14mbm7o/arrays\_in\_javascript/](https://www.reddit.com/r/learnjavascript/comments/14mbm7o/arrays_in_javascript/)  
8. How are JavaScript arrays represented in physical memory? \- Stack Overflow, accessed August 14, 2025, [https://stackoverflow.com/questions/20321047/how-are-javascript-arrays-represented-in-physical-memory](https://stackoverflow.com/questions/20321047/how-are-javascript-arrays-represented-in-physical-memory)  
9. Leveraging Bun on Vultr: A superior Node.js alternative | MDN Blog, accessed August 14, 2025, [https://developer.mozilla.org/en-US/blog/leveraging-bun-on-vultr-a-superior-node-js-alternative/](https://developer.mozilla.org/en-US/blog/leveraging-bun-on-vultr-a-superior-node-js-alternative/)  
10. Node.js vs Deno vs Bun: Comparing JavaScript Runtimes | Better Stack Community, accessed August 14, 2025, [https://betterstack.com/community/guides/scaling-nodejs/nodejs-vs-deno-vs-bun/](https://betterstack.com/community/guides/scaling-nodejs/nodejs-vs-deno-vs-bun/)  
11. Global object \- JavaScript.info, accessed August 14, 2025, [https://javascript.info/global-object](https://javascript.info/global-object)  
12. Global object \- Glossary \- MDN Web Docs \- Mozilla, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Glossary/Global\_object](https://developer.mozilla.org/en-US/docs/Glossary/Global_object)  
13. Introduction to Bun for Node.js Users | Better Stack Community, accessed August 14, 2025, [https://betterstack.com/community/guides/scaling-nodejs/introduction-to-bun-for-nodejs-users/](https://betterstack.com/community/guides/scaling-nodejs/introduction-to-bun-for-nodejs-users/)  
14. Node.js compatibility – Runtime | Bun Docs, accessed August 14, 2025, [https://bun.com/docs/runtime/nodejs-apis](https://bun.com/docs/runtime/nodejs-apis)  
15. ES Modules vs CommonJS in JavaScript \- Medium, accessed August 14, 2025, [https://medium.com/@AlexanderObregon/module-loading-in-javascript-with-es-modules-vs-commonjs-1d6d2fc88d39](https://medium.com/@AlexanderObregon/module-loading-in-javascript-with-es-modules-vs-commonjs-1d6d2fc88d39)  
16. CommonJS vs. ES Modules | Better Stack Community, accessed August 14, 2025, [https://betterstack.com/community/guides/scaling-nodejs/commonjs-vs-esm/](https://betterstack.com/community/guides/scaling-nodejs/commonjs-vs-esm/)  
17. 9 Interactive Training Examples to Inspire Your Training Design, accessed August 14, 2025, [https://www.arlo.co/blog/interactive-training-examples](https://www.arlo.co/blog/interactive-training-examples)  
18. 7 Effective E-Learning Strategies: Remote Work, Great Results \- ProfileTree, accessed August 14, 2025, [https://profiletree.com/e-learning-strategies/](https://profiletree.com/e-learning-strategies/)  
19. JavaScript data types and data structures \- MDN Web Docs \- Mozilla, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data\_structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures)  
20. Documentation \- Everyday Types \- TypeScript, accessed August 14, 2025, [https://www.typescriptlang.org/docs/handbook/2/everyday-types.html](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)  
21. Day 6:Understanding Stack and Heap in JavaScript \- DEV Community, accessed August 14, 2025, [https://dev.to/alwaysaman/day-6understanding-stack-and-heap-in-javascript-3766](https://dev.to/alwaysaman/day-6understanding-stack-and-heap-in-javascript-3766)  
22. Closure in JavaScript \- GeeksforGeeks, accessed August 14, 2025, [https://www.geeksforgeeks.org/javascript/closure-in-javascript/](https://www.geeksforgeeks.org/javascript/closure-in-javascript/)  
23. Closures \- JavaScript \- MDN Web Docs, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)  
24. Memory management \- JavaScript \- MDN Web Docs, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory\_management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)  
25. Mastering JavaScript Memory: A Beginner's Guide to Stack and Heap \- DEV Community, accessed August 14, 2025, [https://dev.to/chintanonweb/mastering-javascript-memory-a-beginners-guide-to-stack-and-heap-57nj](https://dev.to/chintanonweb/mastering-javascript-memory-a-beginners-guide-to-stack-and-heap-57nj)  
26. Are primitive / reference types stored on the heap or on the stack? \- Stack Overflow, accessed August 14, 2025, [https://stackoverflow.com/questions/45260121/are-primitive-reference-types-stored-on-the-heap-or-on-the-stack](https://stackoverflow.com/questions/45260121/are-primitive-reference-types-stored-on-the-heap-or-on-the-stack)  
27. Is this V8 engine memory diagram missing stack references for object properties?, accessed August 14, 2025, [https://stackoverflow.com/questions/79137046/is-this-v8-engine-memory-diagram-missing-stack-references-for-object-properties](https://stackoverflow.com/questions/79137046/is-this-v8-engine-memory-diagram-missing-stack-references-for-object-properties)  
28. The JavaScript Event Loop Explained with Examples | by Dzmitry Ihnatovich \- Medium, accessed August 14, 2025, [https://medium.com/@ignatovich.dm/the-javascript-event-loop-explained-with-examples-d8f7ddf0861d](https://medium.com/@ignatovich.dm/the-javascript-event-loop-explained-with-examples-d8f7ddf0861d)  
29. Event Loop in JavaScript \- GeeksforGeeks, accessed August 14, 2025, [https://www.geeksforgeeks.org/javascript/what-is-an-event-loop-in-javascript/](https://www.geeksforgeeks.org/javascript/what-is-an-event-loop-in-javascript/)  
30. Expressions and operators \- JavaScript \- MDN Web Docs, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions\_and\_operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)  
31. Control flow | web.dev, accessed August 14, 2025, [https://web.dev/learn/javascript/control-flow](https://web.dev/learn/javascript/control-flow)  
32. How does JavaScript garbage collection work? | Quiz Interview Questions with Solutions, accessed August 14, 2025, [https://www.greatfrontend.com/questions/quiz/how-does-javascript-garbage-collection-work](https://www.greatfrontend.com/questions/quiz/how-does-javascript-garbage-collection-work)  
33. Garbage Collection In JavaScript : A Must Read Blog On ... \- Calibraint, accessed August 14, 2025, [https://www.calibraint.com/blog/garbage-collection-in-javascript](https://www.calibraint.com/blog/garbage-collection-in-javascript)  
34. An Introduction to TypeScript: Static Typing for the Web — SitePoint, accessed August 14, 2025, [https://www.sitepoint.com/introduction-to-typescript/](https://www.sitepoint.com/introduction-to-typescript/)  
35. How TypeScript Compilation Works? \- GeeksforGeeks, accessed August 14, 2025, [https://www.geeksforgeeks.org/typescript/how-typescript-compilation-works/](https://www.geeksforgeeks.org/typescript/how-typescript-compilation-works/)  
36. Why TypeScript Doesn't Keep Types at Runtime and How to Work Around It \- Medium, accessed August 14, 2025, [https://medium.com/@AlexanderObregon/why-typescript-doesnt-keep-types-at-runtime-and-how-to-work-around-it-119fc23ccb01](https://medium.com/@AlexanderObregon/why-typescript-doesnt-keep-types-at-runtime-and-how-to-work-around-it-119fc23ccb01)  
37. What Happens When You Use Generics in TypeScript Functions \- Medium, accessed August 14, 2025, [https://medium.com/@AlexanderObregon/what-happens-when-you-use-generics-in-typescript-functions-df5c23085da0](https://medium.com/@AlexanderObregon/what-happens-when-you-use-generics-in-typescript-functions-df5c23085da0)  
38. TypeScript Tutorial \- GeeksforGeeks, accessed August 14, 2025, [https://www.geeksforgeeks.org/typescript/typescript-tutorial/](https://www.geeksforgeeks.org/typescript/typescript-tutorial/)  
39. Interfaces \- TypeScript: Handbook, accessed August 14, 2025, [https://www.typescriptlang.org/docs/handbook/interfaces.html](https://www.typescriptlang.org/docs/handbook/interfaces.html)  
40. Handbook \- Enums \- TypeScript, accessed August 14, 2025, [https://www.typescriptlang.org/docs/handbook/enums.html](https://www.typescriptlang.org/docs/handbook/enums.html)  
41. Documentation \- Classes \- TypeScript, accessed August 14, 2025, [https://www.typescriptlang.org/docs/handbook/2/classes.html](https://www.typescriptlang.org/docs/handbook/2/classes.html)  
42. Documentation \- TypeScript 1.5, accessed August 14, 2025, [https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-5.html](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-5.html)  
43. Handbook \- Classes \- TypeScript, accessed August 14, 2025, [https://www.typescriptlang.org/docs/handbook/classes.html](https://www.typescriptlang.org/docs/handbook/classes.html)  
44. When to Use Bun Instead of Node.js \- AppSignal Blog, accessed August 14, 2025, [https://blog.appsignal.com/2024/05/01/when-to-use-bun-instead-of-nodejs.html](https://blog.appsignal.com/2024/05/01/when-to-use-bun-instead-of-nodejs.html)  
45. How does Bun achieve ESM import and CommonJS require in the same file? \- Reddit, accessed August 14, 2025, [https://www.reddit.com/r/node/comments/1851o6k/how\_does\_bun\_achieve\_esm\_import\_and\_commonjs/](https://www.reddit.com/r/node/comments/1851o6k/how_does_bun_achieve_esm_import_and_commonjs/)  
46. Using the Fetch API \- MDN Web Docs, accessed August 14, 2025, [https://developer.mozilla.org/en-US/docs/Web/API/Fetch\_API/Using\_Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)  
47. difference bw fetch and node-fetch | by Naman Ahuja \- Medium, accessed August 14, 2025, [https://medium.com/@palindromicnamed/node-fetch-is-a-package-in-node-js-0384861d83bb](https://medium.com/@palindromicnamed/node-fetch-is-a-package-in-node-js-0384861d83bb)  
48. Node.js vs Deno vs Bun: Who can fetch the fastest? | Tech Tonic \- Medium, accessed August 14, 2025, [https://medium.com/deno-the-complete-reference/node-js-vs-deno-vs-bun-who-fetches-the-fastest-bd6f1c30628](https://medium.com/deno-the-complete-reference/node-js-vs-deno-vs-bun-who-fetches-the-fastest-bd6f1c30628)  
49. What Is the Node.js fs (File System) Module? \- HeyNode, accessed August 14, 2025, [https://heynode.com/tutorial/what-fs-file-system-module/](https://heynode.com/tutorial/what-fs-file-system-module/)  
50. The fs Module in Node.js: A Short Guide to File System Interaction \- RisingStack blog, accessed August 14, 2025, [https://blog.risingstack.com/fs-module-in-node-js/](https://blog.risingstack.com/fs-module-in-node-js/)  
51. File I/O – API | Bun Docs, accessed August 14, 2025, [https://bun.com/docs/api/file-io](https://bun.com/docs/api/file-io)