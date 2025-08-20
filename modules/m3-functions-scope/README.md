# Module 3: Functions & Scope - Building Reusable Logic

## Overview

This module explores functions as the primary mechanism for abstracting and reusing code, with a particular focus on their execution context, parameter handling, and the profound concept of closures and their memory implications. You'll learn both JavaScript fundamentals and TypeScript enhancements for functions.

## Learning Objectives

By the end of this module, you will be able to:

1. **Differentiate between function declarations and function expressions**, understanding their respective hoisting behaviors and when to use each approach.

2. **Master arrow function syntax** and understand the differences between arrow functions and traditional function expressions.

3. **Implement comprehensive parameter handling** including required, optional, default, and rest parameters in TypeScript functions.

4. **Apply proper type annotations** for function parameters and return types, understanding when TypeScript can infer types versus when explicit annotations are needed.

5. **Utilize function overloading** in TypeScript to create flexible, type-safe function interfaces.

6. **Comprehend scope concepts** including global, function, and block scope, and how they affect variable accessibility.

7. **Understand variable hoisting and the temporal dead zone** and their implications for code execution order.

8. **Master closures** - how inner functions "remember" their outer scope, their practical applications, and associated memory implications.

## Prerequisites

- Module 1: JavaScript Core (Primitives, Memory, Call Stack)
- Module 2: Control Flow & Operators (Loops, Conditionals)

## Estimated Time

6 hours

## Core Concepts

### 1. Function Declarations vs. Function Expressions
- Syntax differences and use cases
- Hoisting behavior differences
- TypeScript function syntax enhancements

### 2. Arrow Functions
- Concise syntax and implicit returns
- Lexical `this` binding (preview for later modules)
- When to use arrow functions vs. traditional functions

### 3. Function Parameters in TypeScript
- Required parameters and type annotations
- Optional parameters with `?` syntax
- Default parameter values
- Rest parameters with `...` syntax
- Parameter destructuring

### 4. Return Types and Type Annotations
- Explicit return type annotations
- Type inference for function returns
- `void` return type
- Union return types

### 5. Function Overloading
- Multiple function signatures
- Implementation signatures
- Type-safe function interfaces

### 6. Scope Fundamentals
- Global scope and its implications
- Function scope and local variables
- Block scope with `let` and `const`
- Scope chain and variable resolution

### 7. Variable Hoisting and Temporal Dead Zone
- How `var`, `let`, and `const` are hoisted differently
- Temporal Dead Zone (TDZ) with `let` and `const`
- Function hoisting vs. variable hoisting

### 8. Closures and Practical Applications
- Lexical scoping and closure creation
- Private state and data encapsulation
- Factory functions and module patterns
- Memory implications of closures
- Immediately Invoked Function Expressions (IIFEs)

## Exercise Structure

This module contains **15 exercises** designed to build your understanding progressively:

### Exercise Types Distribution:
- **Implementation (50%)**: Create functions demonstrating closures, parameter handling, and scope concepts
- **Prediction (40%)**: Predict outputs of code involving closures, scope chains, and hoisting
- **Conceptual (10%)**: Write explanations of how closures affect memory and scope

### Exercise List:

1. **m3-01-function-declarations-vs-expressions.ts** - Compare declaration and expression syntax and hoisting
2. **m3-02-arrow-function-basics.ts** - Master arrow function syntax and implicit returns
3. **m3-03-function-parameters-required.ts** - Work with required parameters and type annotations
4. **m3-04-optional-parameters.ts** - Implement optional parameters with TypeScript
5. **m3-05-default-parameters.ts** - Use default parameter values effectively
6. **m3-06-rest-parameters.ts** - Handle variable numbers of arguments with rest parameters
7. **m3-07-return-type-annotations.ts** - Apply explicit return type annotations
8. **m3-08-function-overloading.ts** - Create overloaded function signatures
9. **m3-09-global-vs-function-scope.ts** - Understand scope boundaries and variable access
10. **m3-10-block-scope-let-const.ts** - Explore block scope with `let` and `const`
11. **m3-11-hoisting-and-tdz.ts** - Examine hoisting behavior and temporal dead zone
12. **m3-12-basic-closures.ts** - Create and understand simple closures
13. **m3-13-closure-private-state.ts** - Use closures for data encapsulation
14. **m3-14-closure-factory-functions.ts** - Build factory functions with closures
15. **m3-15-iife-and-module-pattern.ts** - Implement IIFE and module patterns

## Running the Exercises

Execute any exercise using:

```bash
# Using Bun (recommended)
bun run modules/m3-functions-scope/exercises/m3-01-function-declarations-vs-expressions.ts

# Using Node.js (compile first)
tsc modules/m3-functions-scope/exercises/m3-01-function-declarations-vs-expressions.ts
node modules/m3-functions-scope/exercises/m3-01-function-declarations-vs-expressions.js
```

## Key Takeaways

After completing this module, you should have a solid understanding of:

- How functions work at a fundamental level in JavaScript and TypeScript
- The power and flexibility of TypeScript's type system for functions
- How scope and closures enable powerful programming patterns
- Memory implications of different function and closure patterns
- Best practices for writing clean, type-safe functions

## Next Steps

Upon completion, you'll be ready for **Module 4: Objects & Arrays**, where you'll apply your function knowledge to work with complex data structures and learn about reference semantics in depth.
