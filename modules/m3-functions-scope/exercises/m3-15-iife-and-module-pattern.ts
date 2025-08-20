/**
 * @file m3-15-iife-and-module-pattern.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates Immediately Invoked Function Expressions (IIFEs) and the module pattern.
 * It shows how to create private scopes, avoid global namespace pollution, and build modular code
 * using closures and IIFEs before ES6 modules were available.
 */

// @learning-objective: Be able to create and use IIFEs to create private scopes, implement the module pattern for code organization, and understand how these patterns solve namespace and encapsulation problems.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand IIFEs and module patterns.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing IIFE-based modules.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: IIFE and Module Pattern ---");

// Part 1: Basic IIFE
console.log("1. Basic IIFE:");

(function() {
    // This code runs immediately and creates its own scope
    const privateVariable = "I'm private to this IIFE";
    console.log("Inside IIFE:", privateVariable);
})();

// privateVariable is not accessible here
// console.log(privateVariable); // Would cause ReferenceError

// IIFE with parameters
(function(message: string, count: number) {
    for (let i = 0; i < count; i++) {
        console.log(`${i + 1}: ${message}`);
    }
})("Hello from IIFE", 3);

// Part 2: IIFE Returning Values
console.log("\n2. IIFE returning values:");

const mathUtils = (function() {
    // Private variables and functions
    const PI = 3.14159;
    
    function square(x: number): number {
        return x * x;
    }
    
    // Return public API
    return {
        circleArea: function(radius: number): number {
            return PI * square(radius);
        },
        
        rectangleArea: function(width: number, height: number): number {
            return width * height;
        },
        
        getPI: function(): number {
            return PI;
        }
    };
})();

console.log(`Circle area (radius 5): ${mathUtils.circleArea(5)}`);
console.log(`Rectangle area (4x6): ${mathUtils.rectangleArea(4, 6)}`);
console.log(`PI value: ${mathUtils.getPI()}`);

// Part 3: Module Pattern with State
console.log("\n3. Module pattern with state:");

const counterModule = (function() {
    // Private state
    let count = 0;
    let history: number[] = [];
    
    // Private functions
    function addToHistory(value: number): void {
        history.push(value);
        if (history.length > 10) {
            history.shift(); // Keep only last 10 values
        }
    }
    
    // Public API
    return {
        increment: function(): number {
            count++;
            addToHistory(count);
            console.log(`Counter incremented to: ${count}`);
            return count;
        },
        
        decrement: function(): number {
            count--;
            addToHistory(count);
            console.log(`Counter decremented to: ${count}`);
            return count;
        },
        
        getValue: function(): number {
            return count;
        },
        
        reset: function(): void {
            count = 0;
            history = [];
            console.log("Counter reset");
        },
        
        getHistory: function(): number[] {
            return [...history]; // Return copy to prevent external modification
        }
    };
})();

counterModule.increment();
counterModule.increment();
counterModule.decrement();
console.log(`Current value: ${counterModule.getValue()}`);
console.log(`History: [${counterModule.getHistory().join(', ')}]`);

// Part 4: Namespace Pattern
console.log("\n4. Namespace pattern:");

const MyApp = (function() {
    // Create namespace object
    const app: any = {};
    
    // Utils module
    app.Utils = (function() {
        return {
            formatDate: function(date: Date): string {
                return date.toLocaleDateString();
            },
            
            capitalize: function(str: string): string {
                return str.charAt(0).toUpperCase() + str.slice(1);
            }
        };
    })();
    
    // User module
    app.User = (function() {
        const users: { id: number; name: string; email: string }[] = [];
        let nextId = 1;
        
        return {
            create: function(name: string, email: string): object {
                const user = {
                    id: nextId++,
                    name: app.Utils.capitalize(name),
                    email: email.toLowerCase()
                };
                users.push(user);
                console.log("User created:", user);
                return user;
            },
            
            getAll: function(): object[] {
                return [...users];
            },
            
            findById: function(id: number): object | undefined {
                return users.find(user => user.id === id);
            }
        };
    })();
    
    return app;
})();

MyApp.User.create("john doe", "JOHN@EXAMPLE.COM");
MyApp.User.create("jane smith", "jane@test.com");
console.log("All users:", MyApp.User.getAll());
console.log("Formatted date:", MyApp.Utils.formatDate(new Date()));

// Part 5: IIFE with Configuration
console.log("\n5. IIFE with configuration:");

const configuredModule = (function(config: { debug: boolean; apiUrl: string }) {
    // Private variables based on configuration
    const isDebug = config.debug;
    const baseUrl = config.apiUrl;
    
    function log(message: string): void {
        if (isDebug) {
            console.log(`[DEBUG] ${message}`);
        }
    }
    
    return {
        makeRequest: function(endpoint: string): string {
            const url = `${baseUrl}${endpoint}`;
            log(`Making request to: ${url}`);
            return `Response from ${url}`;
        },
        
        setDebug: function(enabled: boolean): void {
            // Can't actually change isDebug due to closure, but could store in different variable
            console.log(`Debug mode ${enabled ? 'enabled' : 'disabled'} (note: this is just a demo)`);
        }
    };
})({ debug: true, apiUrl: "https://api.example.com" });

console.log(configuredModule.makeRequest("/users"));
configuredModule.setDebug(false);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following modules using IIFE patterns

// 1. Create a shopping cart module using IIFE
const ShoppingCart = (function() {
    // Private state
    const items = new Map<string, { price: number; quantity: number }>();
    let cartId = Math.random().toString(36).substr(2, 9);
    
    // Private functions
    function calculateTotal(): number {
        let total = 0;
        items.forEach(item => {
            total += item.price * item.quantity;
        });
        return total;
    }
    
    function validateItem(name: string, price: number, quantity: number): boolean {
        return name.length > 0 && price > 0 && quantity > 0;
    }
    
    // Public API
    return {
        addItem: function(name: string, price: number, quantity: number): boolean {
            if (!validateItem(name, price, quantity)) {
                console.log("Invalid item data");
                return false;
            }
            
            if (items.has(name)) {
                items.get(name)!.quantity += quantity;
                console.log(`Updated ${name} quantity to ${items.get(name)!.quantity}`);
            } else {
                items.set(name, { price, quantity });
                console.log(`Added ${name} to cart`);
            }
            return true;
        },
        
        removeItem: function(name: string): boolean {
            if (items.has(name)) {
                items.delete(name);
                console.log(`Removed ${name} from cart`);
                return true;
            } else {
                console.log(`${name} not found in cart`);
                return false;
            }
        },
        
        getItems: function(): object[] {
            const result: object[] = [];
            items.forEach((item, name) => {
                result.push({ name, ...item, subtotal: item.price * item.quantity });
            });
            return result;
        },
        
        getTotal: function(): number {
            return calculateTotal();
        },
        
        clear: function(): void {
            items.clear();
            console.log("Cart cleared");
        },
        
        getCartId: function(): string {
            return cartId;
        }
    };
})();

// 2. Create a theme manager module
const ThemeManager = (function() {
    // Private state
    let currentTheme = 'light';
    const themes = {
        light: { background: '#ffffff', text: '#000000', primary: '#007bff' },
        dark: { background: '#000000', text: '#ffffff', primary: '#0d6efd' },
        blue: { background: '#e3f2fd', text: '#1565c0', primary: '#1976d2' }
    };
    const subscribers: ((theme: string, colors: object) => void)[] = [];
    
    // Private functions
    function notifySubscribers(): void {
        const colors = themes[currentTheme as keyof typeof themes];
        subscribers.forEach(callback => callback(currentTheme, colors));
    }
    
    function isValidTheme(theme: string): boolean {
        return theme in themes;
    }
    
    // Public API
    return {
        setTheme: function(theme: string): boolean {
            if (!isValidTheme(theme)) {
                console.log(`Invalid theme: ${theme}`);
                return false;
            }
            
            if (theme !== currentTheme) {
                currentTheme = theme;
                console.log(`Theme changed to: ${theme}`);
                notifySubscribers();
            }
            return true;
        },
        
        getCurrentTheme: function(): string {
            return currentTheme;
        },
        
        getThemeColors: function(): object {
            return { ...themes[currentTheme as keyof typeof themes] };
        },
        
        getAvailableThemes: function(): string[] {
            return Object.keys(themes);
        },
        
        subscribe: function(callback: (theme: string, colors: object) => void): () => void {
            subscribers.push(callback);
            console.log("Theme subscriber added");
            
            // Return unsubscribe function
            return function() {
                const index = subscribers.indexOf(callback);
                if (index > -1) {
                    subscribers.splice(index, 1);
                    console.log("Theme subscriber removed");
                }
            };
        }
    };
})();

// 3. Create a local storage wrapper module
const StorageManager = (function() {
    // Private state
    const prefix = 'myapp_';
    let isAvailable = false;
    
    // Check if localStorage is available
    try {
        localStorage.setItem('test', 'test');
        localStorage.removeItem('test');
        isAvailable = true;
    } catch (e) {
        console.warn("localStorage not available, using memory storage");
    }
    
    // Fallback memory storage
    const memoryStorage = new Map<string, string>();
    
    // Private functions
    function getKey(key: string): string {
        return prefix + key;
    }
    
    function setItem(key: string, value: string): void {
        if (isAvailable) {
            localStorage.setItem(getKey(key), value);
        } else {
            memoryStorage.set(getKey(key), value);
        }
    }
    
    function getItem(key: string): string | null {
        if (isAvailable) {
            return localStorage.getItem(getKey(key));
        } else {
            return memoryStorage.get(getKey(key)) || null;
        }
    }
    
    function removeItem(key: string): void {
        if (isAvailable) {
            localStorage.removeItem(getKey(key));
        } else {
            memoryStorage.delete(getKey(key));
        }
    }
    
    // Public API
    return {
        set: function(key: string, value: any): void {
            try {
                const serialized = JSON.stringify(value);
                setItem(key, serialized);
                console.log(`Stored ${key}`);
            } catch (error) {
                console.error(`Failed to store ${key}:`, error);
            }
        },
        
        get: function<T>(key: string, defaultValue?: T): T | null {
            try {
                const item = getItem(key);
                if (item === null) {
                    return defaultValue || null;
                }
                return JSON.parse(item);
            } catch (error) {
                console.error(`Failed to retrieve ${key}:`, error);
                return defaultValue || null;
            }
        },
        
        remove: function(key: string): void {
            removeItem(key);
            console.log(`Removed ${key}`);
        },
        
        clear: function(): void {
            if (isAvailable) {
                const keys = Object.keys(localStorage).filter(key => key.startsWith(prefix));
                keys.forEach(key => localStorage.removeItem(key));
            } else {
                const keys = Array.from(memoryStorage.keys()).filter(key => key.startsWith(prefix));
                keys.forEach(key => memoryStorage.delete(key));
            }
            console.log("Storage cleared");
        },
        
        isStorageAvailable: function(): boolean {
            return isAvailable;
        }
    };
})();

// Test the implemented modules
console.log("Testing implemented modules:");

console.log(`Cart ID: ${ShoppingCart.getCartId()}`);
ShoppingCart.addItem("Laptop", 1000, 1);
ShoppingCart.addItem("Mouse", 25, 2);
console.log("Cart items:", ShoppingCart.getItems());
console.log(`Cart total: $${ShoppingCart.getTotal()}`);

console.log(`Current theme: ${ThemeManager.getCurrentTheme()}`);
console.log("Available themes:", ThemeManager.getAvailableThemes());

const unsubscribe = ThemeManager.subscribe((theme, colors) => {
    console.log(`Theme changed to ${theme} with colors:`, colors);
});

ThemeManager.setTheme('dark');
ThemeManager.setTheme('blue');
unsubscribe();
ThemeManager.setTheme('light'); // No notification after unsubscribe

console.log(`Storage available: ${StorageManager.isStorageAvailable()}`);
StorageManager.set('user', { name: 'John', age: 30 });
const user = StorageManager.get('user');
console.log("Retrieved user:", user);

StorageManager.set('settings', { theme: 'dark', notifications: true });
const settings = StorageManager.get('settings', { theme: 'light', notifications: false });
console.log("Retrieved settings:", settings);

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: IIFE and Module Pattern ---
1. Basic IIFE:
Inside IIFE: I'm private to this IIFE
1: Hello from IIFE
2: Hello from IIFE
3: Hello from IIFE

2. IIFE returning values:
Circle area (radius 5): 78.53975
Rectangle area (4x6): 24
PI value: 3.14159

3. Module pattern with state:
Counter incremented to: 1
Counter incremented to: 2
Counter decremented to: 1
Current value: 1
History: [1, 2, 1]

4. Namespace pattern:
User created: { id: 1, name: 'John doe', email: 'john@example.com' }
User created: { id: 2, name: 'Jane smith', email: 'jane@test.com' }
All users: [ { id: 1, name: 'John doe', email: 'john@example.com' }, { id: 2, name: 'Jane smith', email: 'jane@test.com' } ]
Formatted date: 8/15/2025

5. IIFE with configuration:
[DEBUG] Making request to: https://api.example.com/users
Response from https://api.example.com/users
Debug mode disabled (note: this is just a demo)

--- Student Exercise ---
Testing implemented modules:
Cart ID: [random string]
Added Laptop to cart
Added Mouse to cart
Cart items: [ { name: 'Laptop', price: 1000, quantity: 1, subtotal: 1000 }, { name: 'Mouse', price: 25, quantity: 2, subtotal: 50 } ]
Cart total: $1050
Current theme: light
Available themes: [ 'light', 'dark', 'blue' ]
Theme subscriber added
Theme changed to: dark
Theme changed to dark with colors: { background: '#000000', text: '#ffffff', primary: '#0d6efd' }
Theme changed to: blue
Theme changed to blue with colors: { background: '#e3f2fd', text: '#1565c0', primary: '#1976d2' }
Theme subscriber removed
Theme changed to: light
Storage available: true
Stored user
Retrieved user: { name: 'John', age: 30 }
Stored settings
Retrieved settings: { theme: 'dark', notifications: true }
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Forgetting parentheses around the IIFE function expression: `function(){}()` should be `(function(){})()`.
// - Mistake: Not returning anything from an IIFE when you need to expose a public API.
// - Tip: Use IIFEs to create private scopes and avoid polluting the global namespace.
// - Tip: The module pattern with IIFEs was the primary way to create modules before ES6 modules.
// - Tip: IIFEs are still useful for initialization code that should run once and not leave traces.
// - Tip: You can pass parameters to IIFEs to inject dependencies or configuration.
// - Tip: Modern bundlers often wrap modules in IIFEs automatically to provide isolation.
// -----------------------------------------------------------------------------
