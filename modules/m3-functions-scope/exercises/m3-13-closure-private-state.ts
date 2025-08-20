/**
 * @file m3-13-closure-private-state.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates how closures can be used to create private state in JavaScript/TypeScript.
 * It shows how to encapsulate data and expose only controlled access through public methods,
 * creating secure and maintainable code patterns before ES6 classes.
 */

// @learning-objective: Be able to use closures to create private state, implement data encapsulation patterns, and build secure APIs that protect internal data from external manipulation.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand closure-based private state.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing private state patterns.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Closure Private State ---");

// Part 1: Basic Private State
function createBankAccount(initialBalance: number): {
    deposit: (amount: number) => number;
    withdraw: (amount: number) => number;
    getBalance: () => number;
} {
    // Private variable - cannot be accessed directly from outside
    let balance = initialBalance;
    
    // Return object with public methods that have access to private state
    return {
        deposit(amount: number): number {
            if (amount > 0) {
                balance += amount;
                console.log(`Deposited $${amount}. New balance: $${balance}`);
            } else {
                console.log("Deposit amount must be positive");
            }
            return balance;
        },
        
        withdraw(amount: number): number {
            if (amount > 0 && amount <= balance) {
                balance -= amount;
                console.log(`Withdrew $${amount}. New balance: $${balance}`);
            } else {
                console.log("Invalid withdrawal amount");
            }
            return balance;
        },
        
        getBalance(): number {
            return balance;
        }
    };
}

console.log("1. Basic private state - Bank Account:");
const account = createBankAccount(100);
account.deposit(50);
account.withdraw(30);
console.log(`Current balance: $${account.getBalance()}`);

// Try to access private variable directly (won't work)
// console.log(account.balance); // undefined - private variable not accessible

// Part 2: Private State with Validation
function createUser(name: string, email: string): {
    getName: () => string;
    getEmail: () => string;
    setEmail: (newEmail: string) => boolean;
    getProfile: () => object;
} {
    // Private variables
    let userName = name;
    let userEmail = email;
    let createdAt = new Date();
    
    // Private helper function
    function isValidEmail(email: string): boolean {
        return email.includes('@') && email.includes('.');
    }
    
    return {
        getName(): string {
            return userName;
        },
        
        getEmail(): string {
            return userEmail;
        },
        
        setEmail(newEmail: string): boolean {
            if (isValidEmail(newEmail)) {
                userEmail = newEmail;
                console.log(`Email updated to: ${userEmail}`);
                return true;
            } else {
                console.log("Invalid email format");
                return false;
            }
        },
        
        getProfile(): object {
            return {
                name: userName,
                email: userEmail,
                memberSince: createdAt.toDateString()
            };
        }
    };
}

console.log("\n2. Private state with validation - User:");
const user = createUser("Alice", "alice@example.com");
console.log(`User name: ${user.getName()}`);
console.log(`User profile:`, user.getProfile());
user.setEmail("alice.smith@newdomain.com");
user.setEmail("invalid-email"); // Should fail validation

// Part 3: Private State with Multiple Instances
function createCounter(name: string, step: number = 1): {
    increment: () => number;
    decrement: () => number;
    reset: () => number;
    getValue: () => number;
    getName: () => string;
} {
    // Each instance has its own private state
    let count = 0;
    let counterName = name;
    let stepSize = step;
    
    return {
        increment(): number {
            count += stepSize;
            console.log(`${counterName}: incremented to ${count}`);
            return count;
        },
        
        decrement(): number {
            count -= stepSize;
            console.log(`${counterName}: decremented to ${count}`);
            return count;
        },
        
        reset(): number {
            count = 0;
            console.log(`${counterName}: reset to ${count}`);
            return count;
        },
        
        getValue(): number {
            return count;
        },
        
        getName(): string {
            return counterName;
        }
    };
}

console.log("\n3. Multiple instances with private state:");
const counter1 = createCounter("Counter A", 1);
const counter2 = createCounter("Counter B", 5);

counter1.increment();
counter1.increment();
counter2.increment();
counter1.decrement();
counter2.increment();

console.log(`${counter1.getName()} value: ${counter1.getValue()}`);
console.log(`${counter2.getName()} value: ${counter2.getValue()}`);

// Part 4: Private State with Complex Data
function createInventory(): {
    addItem: (name: string, quantity: number, price: number) => void;
    removeItem: (name: string, quantity: number) => boolean;
    getItem: (name: string) => object | null;
    getAllItems: () => object[];
    getTotalValue: () => number;
} {
    // Private data structure
    const items = new Map<string, { quantity: number; price: number; addedAt: Date }>();
    
    return {
        addItem(name: string, quantity: number, price: number): void {
            if (items.has(name)) {
                const existing = items.get(name)!;
                existing.quantity += quantity;
                console.log(`Updated ${name}: quantity now ${existing.quantity}`);
            } else {
                items.set(name, { quantity, price, addedAt: new Date() });
                console.log(`Added new item: ${name} (${quantity} units at $${price} each)`);
            }
        },
        
        removeItem(name: string, quantity: number): boolean {
            const item = items.get(name);
            if (!item) {
                console.log(`Item ${name} not found`);
                return false;
            }
            
            if (item.quantity >= quantity) {
                item.quantity -= quantity;
                if (item.quantity === 0) {
                    items.delete(name);
                    console.log(`Removed all ${name} from inventory`);
                } else {
                    console.log(`Removed ${quantity} ${name}. Remaining: ${item.quantity}`);
                }
                return true;
            } else {
                console.log(`Not enough ${name} in inventory (have ${item.quantity}, requested ${quantity})`);
                return false;
            }
        },
        
        getItem(name: string): object | null {
            const item = items.get(name);
            return item ? { name, ...item } : null;
        },
        
        getAllItems(): object[] {
            const result: object[] = [];
            items.forEach((item, name) => {
                result.push({ name, ...item });
            });
            return result;
        },
        
        getTotalValue(): number {
            let total = 0;
            items.forEach(item => {
                total += item.quantity * item.price;
            });
            return total;
        }
    };
}

console.log("\n4. Complex private data - Inventory:");
const inventory = createInventory();
inventory.addItem("Laptop", 5, 1000);
inventory.addItem("Mouse", 20, 25);
inventory.addItem("Laptop", 2, 1000); // Add more laptops
inventory.removeItem("Mouse", 5);
console.log(`Total inventory value: $${inventory.getTotalValue()}`);
console.log("All items:", inventory.getAllItems());

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following functions using closure-based private state

// 1. Create a secure password manager
function createPasswordManager(): {
    setMasterPassword: (password: string) => boolean;
    addPassword: (service: string, password: string) => boolean;
    getPassword: (service: string, masterPassword: string) => string | null;
    listServices: (masterPassword: string) => string[] | null;
    changePassword: (service: string, newPassword: string, masterPassword: string) => boolean;
} {
    let masterPassword: string | null = null;
    const passwords = new Map<string, string>();
    
    function isAuthenticated(providedPassword: string): boolean {
        return masterPassword !== null && masterPassword === providedPassword;
    }
    
    return {
        setMasterPassword(password: string): boolean {
            if (password.length >= 8) {
                masterPassword = password;
                console.log("Master password set successfully");
                return true;
            } else {
                console.log("Master password must be at least 8 characters");
                return false;
            }
        },
        
        addPassword(service: string, password: string): boolean {
            if (masterPassword === null) {
                console.log("Master password not set");
                return false;
            }
            passwords.set(service, password);
            console.log(`Password for ${service} added`);
            return true;
        },
        
        getPassword(service: string, providedMasterPassword: string): string | null {
            if (!isAuthenticated(providedMasterPassword)) {
                console.log("Invalid master password");
                return null;
            }
            return passwords.get(service) || null;
        },
        
        listServices(providedMasterPassword: string): string[] | null {
            if (!isAuthenticated(providedMasterPassword)) {
                console.log("Invalid master password");
                return null;
            }
            return Array.from(passwords.keys());
        },
        
        changePassword(service: string, newPassword: string, providedMasterPassword: string): boolean {
            if (!isAuthenticated(providedMasterPassword)) {
                console.log("Invalid master password");
                return false;
            }
            if (passwords.has(service)) {
                passwords.set(service, newPassword);
                console.log(`Password for ${service} updated`);
                return true;
            } else {
                console.log(`Service ${service} not found`);
                return false;
            }
        }
    };
}

// 2. Create a shopping cart with private state
function createShoppingCart(): {
    addItem: (name: string, price: number, quantity: number) => void;
    removeItem: (name: string, quantity?: number) => boolean;
    updateQuantity: (name: string, newQuantity: number) => boolean;
    getItems: () => object[];
    getTotal: () => number;
    clear: () => void;
    checkout: () => { items: object[]; total: number; timestamp: Date };
} {
    const items = new Map<string, { price: number; quantity: number }>();
    
    return {
        addItem(name: string, price: number, quantity: number): void {
            if (items.has(name)) {
                items.get(name)!.quantity += quantity;
            } else {
                items.set(name, { price, quantity });
            }
            console.log(`Added ${quantity} ${name}(s) to cart`);
        },
        
        removeItem(name: string, quantity?: number): boolean {
            const item = items.get(name);
            if (!item) {
                console.log(`${name} not in cart`);
                return false;
            }
            
            if (quantity === undefined || quantity >= item.quantity) {
                items.delete(name);
                console.log(`Removed all ${name} from cart`);
            } else {
                item.quantity -= quantity;
                console.log(`Removed ${quantity} ${name}(s) from cart`);
            }
            return true;
        },
        
        updateQuantity(name: string, newQuantity: number): boolean {
            const item = items.get(name);
            if (!item) {
                console.log(`${name} not in cart`);
                return false;
            }
            
            if (newQuantity <= 0) {
                items.delete(name);
                console.log(`Removed ${name} from cart`);
            } else {
                item.quantity = newQuantity;
                console.log(`Updated ${name} quantity to ${newQuantity}`);
            }
            return true;
        },
        
        getItems(): object[] {
            const result: object[] = [];
            items.forEach((item, name) => {
                result.push({ name, ...item, subtotal: item.price * item.quantity });
            });
            return result;
        },
        
        getTotal(): number {
            let total = 0;
            items.forEach(item => {
                total += item.price * item.quantity;
            });
            return total;
        },
        
        clear(): void {
            items.clear();
            console.log("Cart cleared");
        },
        
        checkout(): { items: object[]; total: number; timestamp: Date } {
            const checkoutData = {
                items: this.getItems(),
                total: this.getTotal(),
                timestamp: new Date()
            };
            this.clear();
            console.log("Checkout completed");
            return checkoutData;
        }
    };
}

// Test the implemented functions
console.log("Testing implemented functions:");

const passwordManager = createPasswordManager();
passwordManager.setMasterPassword("mySecurePassword123");
passwordManager.addPassword("gmail", "gmail123");
passwordManager.addPassword("facebook", "fb456");

console.log(`Gmail password: ${passwordManager.getPassword("gmail", "mySecurePassword123")}`);
console.log(`Services: [${passwordManager.listServices("mySecurePassword123")?.join(', ')}]`);
passwordManager.changePassword("gmail", "newGmailPassword", "mySecurePassword123");

// Try with wrong master password
console.log(`Gmail with wrong password: ${passwordManager.getPassword("gmail", "wrongPassword")}`);

const cart = createShoppingCart();
cart.addItem("Laptop", 1000, 1);
cart.addItem("Mouse", 25, 2);
cart.addItem("Keyboard", 75, 1);

console.log("Cart items:", cart.getItems());
console.log(`Cart total: $${cart.getTotal()}`);

cart.updateQuantity("Mouse", 1);
cart.removeItem("Keyboard");

console.log(`Updated cart total: $${cart.getTotal()}`);

const checkoutResult = cart.checkout();
console.log("Checkout result:", checkoutResult);
console.log(`Cart after checkout total: $${cart.getTotal()}`);

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Closure Private State ---
1. Basic private state - Bank Account:
Deposited $50. New balance: $150
Withdrew $30. New balance: $120
Current balance: $120

2. Private state with validation - User:
User name: Alice
User profile: { name: 'Alice', email: 'alice@example.com', memberSince: 'Thu Aug 15 2025' }
Email updated to: alice.smith@newdomain.com
Invalid email format

3. Multiple instances with private state:
Counter A: incremented to 1
Counter A: incremented to 2
Counter B: incremented to 5
Counter A: decremented to 1
Counter B: incremented to 10
Counter A value: 1
Counter B value: 10

4. Complex private data - Inventory:
Added new item: Laptop (5 units at $1000 each)
Added new item: Mouse (20 units at $25 each)
Updated Laptop: quantity now 7
Removed 5 Mouse. Remaining: 15
Total inventory value: $7375
All items: [ { name: 'Laptop', quantity: 7, price: 1000, addedAt: ... }, { name: 'Mouse', quantity: 15, price: 25, addedAt: ... } ]

--- Student Exercise ---
Testing implemented functions:
Master password set successfully
Password for gmail added
Password for facebook added
Gmail password: gmail123
Services: [gmail, facebook]
Password for gmail updated
Invalid master password
Gmail with wrong password: null
Added 1 Laptop(s) to cart
Added 2 Mouse(s) to cart
Added 1 Keyboard(s) to cart
Cart items: [ { name: 'Laptop', price: 1000, quantity: 1, subtotal: 1000 }, { name: 'Mouse', price: 25, quantity: 2, subtotal: 50 }, { name: 'Keyboard', price: 75, quantity: 1, subtotal: 75 } ]
Cart total: $1125
Updated Mouse quantity to 1
Removed Keyboard from cart
Updated cart total: $1025
Cart cleared
Checkout completed
Checkout result: { items: [ { name: 'Laptop', price: 1000, quantity: 1, subtotal: 1000 }, { name: 'Mouse', price: 25, quantity: 1, subtotal: 25 } ], total: 1025, timestamp: ... }
Cart after checkout total: $0
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Exposing private variables through returned objects or functions without proper encapsulation.
// - Mistake: Not validating inputs in public methods, allowing invalid data to corrupt private state.
// - Tip: Always validate inputs in public methods to maintain data integrity.
// - Tip: Use closures to create truly private variables that cannot be accessed or modified from outside.
// - Tip: Return copies of private data rather than direct references to prevent external modification.
// - Tip: Consider using WeakMap for private data when you need to associate private state with objects.
// - Tip: This pattern was essential before ES6 classes and private fields, and is still useful for functional programming approaches.
// -----------------------------------------------------------------------------
