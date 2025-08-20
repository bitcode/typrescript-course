# TypeScript Course: A Deep Dive into Language and Runtime

Welcome to the TypeScript Course! This is a self-paced, low-level course designed to give you a deep and fundamental understanding of TypeScript, from its JavaScript core to its advanced features and runtime environments.

## Course Philosophy

This course is built on a "painstakingly slow" philosophy. We dissect every concept to its core, focusing on *how* things work under the hood. The goal is not just to learn TypeScript syntax, but to build a robust mental model of code execution, memory management, and the TypeScript compilation process.

## Getting Started

### Prerequisites

- **Node.js**: v18.x or higher is recommended.
- **Bun**: (Optional, for Module 8) v1.0 or higher.
- A text editor, preferably **Visual Studio Code**.

### Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone <repository_url>
    cd typescript-course
    ```

2.  **Install dependencies**:
    This project uses `npm` to manage the TypeScript compiler.
    ```bash
    npm install
    ```

3.  **Verify TypeScript Compiler**:
    You should be able to run the TypeScript compiler (`tsc`) via the `npm` script.
    ```bash
    npm run tsc -- --version
    ```

## How to Navigate This Course

The course is divided into 8 modules, each located in the `modules/` directory. The modules are designed to be completed in sequential order, as each one builds upon concepts from the last.

1.  **Start with Module 1**: Navigate to `modules/m1-javascript-core/`.
2.  **Read the Module `README.md`**: Each module has its own `README.md` file with detailed learning objectives and concepts for that module.
3.  **Complete the Exercises**: The exercises are located in the `exercises/` subdirectory within each module. They are numbered sequentially.
4.  **Run and Verify**: Each exercise file is a standalone TypeScript file that can be executed directly. You can compile and run them using `tsc` and `node`, or run them directly with a runtime like `ts-node` or `bun`.

    **Using `tsc` and `node`:**
    ```bash
    # Compile the file
    npm run tsc -- modules/m1-javascript-core/exercises/m1-01-primitive-types.ts

    # Run the compiled JavaScript file
    node modules/m1-javascript-core/exercises/m1-01-primitive-types.js
    ```

    **Using `bun` (if installed):**
    ```bash
    bun run modules/m1-javascript-core/exercises/m1-01-primitive-types.ts
    ```

## Course Structure

-   `modules/`: Contains all 8 learning modules.
    -   `m1-javascript-core/`
    -   `m2-control-flow-operators/`
    -   `m3-functions-scope/`
    -   `m4-objects-arrays/`
    -   `m5-runtime-deep-dive/`
    -   `m6-intro-to-typescript/`
    -   `m7-advanced-typescript/`
    -   `m8-runtime-environments/`
-   `package.json`: Defines project dependencies, including TypeScript.
-   `tsconfig.json`: Configuration file for the TypeScript compiler.
-   `README.md`: This file.

Happy learning!