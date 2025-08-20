/**
 * @file m3-14-closure-factory-functions.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates factory functions using closures in TypeScript.
 * It shows how to create functions that generate specialized functions or objects,
 * leveraging closures to create configurable, reusable patterns with private state.
 */

// @learning-objective: Be able to create factory functions that use closures to generate specialized functions, understand how to build configurable and reusable patterns, and apply factory patterns to solve real-world problems.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand factory functions with closures.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing factory function patterns.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Closure Factory Functions ---");

// Part 1: Simple Function Factory
function createFormatter(prefix: string, suffix: string): (text: string) => string {
    // The factory captures configuration in closure
    return function(text: string): string {
        return `${prefix}${text}${suffix}`;
    };
}

console.log("1. Simple function factory:");
const htmlBold = createFormatter("<b>", "</b>");
const markdownBold = createFormatter("**", "**");
const parentheses = createFormatter("(", ")");

console.log(`htmlBold("Hello"): ${htmlBold("Hello")}`);
console.log(`markdownBold("World"): ${markdownBold("World")}`);
console.log(`parentheses("Note"): ${parentheses("Note")}`);

// Part 2: Validator Factory
function createValidator(rules: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    required?: boolean;
}): (value: string) => { isValid: boolean; errors: string[] } {
    // Factory creates specialized validator based on rules
    return function(value: string): { isValid: boolean; errors: string[] } {
        const errors: string[] = [];
        
        if (rules.required && (!value || value.trim().length === 0)) {
            errors.push("Field is required");
        }
        
        if (value && rules.minLength && value.length < rules.minLength) {
            errors.push(`Minimum length is ${rules.minLength}`);
        }
        
        if (value && rules.maxLength && value.length > rules.maxLength) {
            errors.push(`Maximum length is ${rules.maxLength}`);
        }
        
        if (value && rules.pattern && !rules.pattern.test(value)) {
            errors.push("Invalid format");
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    };
}

console.log("\n2. Validator factory:");
const emailValidator = createValidator({
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
});

const passwordValidator = createValidator({
    required: true,
    minLength: 8,
    maxLength: 50,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/
});

console.log("Email validation:", emailValidator("user@example.com"));
console.log("Email validation (invalid):", emailValidator("invalid-email"));
console.log("Password validation:", passwordValidator("MyPassword123"));
console.log("Password validation (weak):", passwordValidator("weak"));

// Part 3: API Client Factory
function createApiClient(baseUrl: string, defaultHeaders: Record<string, string> = {}): {
    get: (endpoint: string, headers?: Record<string, string>) => Promise<string>;
    post: (endpoint: string, data: any, headers?: Record<string, string>) => Promise<string>;
} {
    // Factory creates configured API client
    function makeRequest(method: string, endpoint: string, data?: any, headers: Record<string, string> = {}): Promise<string> {
        const url = `${baseUrl}${endpoint}`;
        const allHeaders = { ...defaultHeaders, ...headers };
        
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`${method} ${url} with headers: ${JSON.stringify(allHeaders)}${data ? ` and data: ${JSON.stringify(data)}` : ''}`);
            }, 100);
        });
    }
    
    return {
        get(endpoint: string, headers?: Record<string, string>): Promise<string> {
            return makeRequest('GET', endpoint, undefined, headers);
        },
        
        post(endpoint: string, data: any, headers?: Record<string, string>): Promise<string> {
            return makeRequest('POST', endpoint, data, headers);
        }
    };
}

console.log("\n3. API client factory:");
const apiClient = createApiClient('https://api.example.com', {
    'Authorization': 'Bearer token123',
    'Content-Type': 'application/json'
});

// These will resolve asynchronously
apiClient.get('/users').then(result => console.log("API GET:", result));
apiClient.post('/users', { name: 'John' }).then(result => console.log("API POST:", result));

// Part 4: State Machine Factory
function createStateMachine<T extends string>(
    initialState: T,
    transitions: Record<T, Record<string, T>>
): {
    getCurrentState: () => T;
    transition: (action: string) => boolean;
    canTransition: (action: string) => boolean;
    getAvailableActions: () => string[];
} {
    let currentState = initialState;
    const stateTransitions = transitions;
    
    return {
        getCurrentState(): T {
            return currentState;
        },
        
        transition(action: string): boolean {
            const availableTransitions = stateTransitions[currentState];
            if (availableTransitions && availableTransitions[action]) {
                const newState = availableTransitions[action];
                console.log(`State transition: ${currentState} --[${action}]--> ${newState}`);
                currentState = newState;
                return true;
            } else {
                console.log(`Invalid transition: ${action} from state ${currentState}`);
                return false;
            }
        },
        
        canTransition(action: string): boolean {
            const availableTransitions = stateTransitions[currentState];
            return !!(availableTransitions && availableTransitions[action]);
        },
        
        getAvailableActions(): string[] {
            const availableTransitions = stateTransitions[currentState];
            return availableTransitions ? Object.keys(availableTransitions) : [];
        }
    };
}

console.log("\n4. State machine factory:");
type OrderState = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

const orderStateMachine = createStateMachine<OrderState>('pending', {
    pending: { confirm: 'confirmed', cancel: 'cancelled' },
    confirmed: { ship: 'shipped', cancel: 'cancelled' },
    shipped: { deliver: 'delivered' },
    delivered: {},
    cancelled: {}
});

console.log(`Initial state: ${orderStateMachine.getCurrentState()}`);
console.log(`Available actions: [${orderStateMachine.getAvailableActions().join(', ')}]`);
orderStateMachine.transition('confirm');
orderStateMachine.transition('ship');
orderStateMachine.transition('cancel'); // Should fail
orderStateMachine.transition('deliver');

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following factory functions using closures

// 1. Create a logger factory that creates specialized loggers
function createLogger(name: string, level: 'debug' | 'info' | 'warn' | 'error' = 'info'): {
    debug: (message: string) => void;
    info: (message: string) => void;
    warn: (message: string) => void;
    error: (message: string) => void;
    setLevel: (newLevel: 'debug' | 'info' | 'warn' | 'error') => void;
} {
    let currentLevel = level;
    const levels = { debug: 0, info: 1, warn: 2, error: 3 };
    
    function shouldLog(messageLevel: 'debug' | 'info' | 'warn' | 'error'): boolean {
        return levels[messageLevel] >= levels[currentLevel];
    }
    
    function log(messageLevel: 'debug' | 'info' | 'warn' | 'error', message: string): void {
        if (shouldLog(messageLevel)) {
            const timestamp = new Date().toISOString();
            console.log(`[${timestamp}] [${messageLevel.toUpperCase()}] [${name}] ${message}`);
        }
    }
    
    return {
        debug(message: string): void { log('debug', message); },
        info(message: string): void { log('info', message); },
        warn(message: string): void { log('warn', message); },
        error(message: string): void { log('error', message); },
        setLevel(newLevel: 'debug' | 'info' | 'warn' | 'error'): void {
            currentLevel = newLevel;
            console.log(`Logger ${name} level set to ${newLevel}`);
        }
    };
}

// 2. Create a cache factory with different eviction strategies
function createCache<K, V>(maxSize: number, strategy: 'lru' | 'fifo' = 'lru'): {
    get: (key: K) => V | undefined;
    set: (key: K, value: V) => void;
    has: (key: K) => boolean;
    delete: (key: K) => boolean;
    clear: () => void;
    size: () => number;
} {
    const cache = new Map<K, V>();
    const accessOrder: K[] = []; // For LRU tracking
    
    function evict(): void {
        if (cache.size >= maxSize) {
            let keyToRemove: K;
            
            if (strategy === 'lru') {
                // Remove least recently used
                keyToRemove = accessOrder.shift()!;
            } else {
                // FIFO - remove first inserted
                keyToRemove = cache.keys().next().value;
            }
            
            cache.delete(keyToRemove);
            const index = accessOrder.indexOf(keyToRemove);
            if (index > -1) {
                accessOrder.splice(index, 1);
            }
        }
    }
    
    function updateAccess(key: K): void {
        if (strategy === 'lru') {
            const index = accessOrder.indexOf(key);
            if (index > -1) {
                accessOrder.splice(index, 1);
            }
            accessOrder.push(key);
        }
    }
    
    return {
        get(key: K): V | undefined {
            const value = cache.get(key);
            if (value !== undefined) {
                updateAccess(key);
            }
            return value;
        },
        
        set(key: K, value: V): void {
            if (cache.has(key)) {
                cache.set(key, value);
                updateAccess(key);
            } else {
                evict();
                cache.set(key, value);
                if (strategy === 'lru') {
                    accessOrder.push(key);
                }
            }
        },
        
        has(key: K): boolean {
            return cache.has(key);
        },
        
        delete(key: K): boolean {
            const deleted = cache.delete(key);
            if (deleted) {
                const index = accessOrder.indexOf(key);
                if (index > -1) {
                    accessOrder.splice(index, 1);
                }
            }
            return deleted;
        },
        
        clear(): void {
            cache.clear();
            accessOrder.length = 0;
        },
        
        size(): number {
            return cache.size;
        }
    };
}

// 3. Create a retry factory for functions
function createRetryFunction<T extends any[], R>(
    fn: (...args: T) => Promise<R>,
    maxRetries: number = 3,
    delay: number = 1000
): (...args: T) => Promise<R> {
    return async function(...args: T): Promise<R> {
        let lastError: Error;
        
        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                console.log(`Attempt ${attempt + 1}/${maxRetries + 1}`);
                return await fn(...args);
            } catch (error) {
                lastError = error as Error;
                console.log(`Attempt ${attempt + 1} failed: ${lastError.message}`);
                
                if (attempt < maxRetries) {
                    console.log(`Retrying in ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                }
            }
        }
        
        throw new Error(`All ${maxRetries + 1} attempts failed. Last error: ${lastError!.message}`);
    };
}

// Test the implemented functions
console.log("Testing implemented functions:");

const appLogger = createLogger('APP', 'info');
const dbLogger = createLogger('DB', 'debug');

appLogger.debug("This won't show (level too low)");
appLogger.info("Application started");
appLogger.warn("Low memory warning");
appLogger.error("Critical error occurred");

dbLogger.debug("Database query executed");
dbLogger.info("Connection established");

appLogger.setLevel('debug');
appLogger.debug("Now this debug message will show");

const lruCache = createCache<string, number>(3, 'lru');
lruCache.set('a', 1);
lruCache.set('b', 2);
lruCache.set('c', 3);
console.log(`Cache size: ${lruCache.size()}`);

lruCache.get('a'); // Access 'a' to make it recently used
lruCache.set('d', 4); // Should evict 'b' (least recently used)

console.log(`Has 'a': ${lruCache.has('a')}`);
console.log(`Has 'b': ${lruCache.has('b')}`);
console.log(`Has 'c': ${lruCache.has('c')}`);
console.log(`Has 'd': ${lruCache.has('d')}`);

// Test retry function
let attemptCount = 0;
const unreliableFunction = async (message: string): Promise<string> => {
    attemptCount++;
    if (attemptCount < 3) {
        throw new Error(`Simulated failure ${attemptCount}`);
    }
    return `Success: ${message}`;
};

const retryableFunction = createRetryFunction(unreliableFunction, 3, 500);

retryableFunction("Hello World").then(result => {
    console.log("Retry result:", result);
}).catch(error => {
    console.log("Final error:", error.message);
});

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Closure Factory Functions ---
1. Simple function factory:
htmlBold("Hello"): <b>Hello</b>
markdownBold("World"): **World**
parentheses("Note"): (Note)

2. Validator factory:
Email validation: { isValid: true, errors: [] }
Email validation (invalid): { isValid: false, errors: ['Invalid format'] }
Password validation: { isValid: true, errors: [] }
Password validation (weak): { isValid: false, errors: ['Minimum length is 8', 'Invalid format'] }

3. API client factory:
API GET: GET https://api.example.com/users with headers: {"Authorization":"Bearer token123","Content-Type":"application/json"}
API POST: POST https://api.example.com/users with headers: {"Authorization":"Bearer token123","Content-Type":"application/json"} and data: {"name":"John"}

4. State machine factory:
Initial state: pending
Available actions: [confirm, cancel]
State transition: pending --[confirm]--> confirmed
State transition: confirmed --[ship]--> shipped
Invalid transition: cancel from state shipped
State transition: shipped --[deliver]--> delivered

--- Student Exercise ---
Testing implemented functions:
[2025-08-15T...] [INFO] [APP] Application started
[2025-08-15T...] [WARN] [APP] Low memory warning
[2025-08-15T...] [ERROR] [APP] Critical error occurred
[2025-08-15T...] [DEBUG] [DB] Database query executed
[2025-08-15T...] [INFO] [DB] Connection established
Logger APP level set to debug
[2025-08-15T...] [DEBUG] [APP] Now this debug message will show
Cache size: 3
Has 'a': true
Has 'b': false
Has 'c': true
Has 'd': true
Attempt 1/4
Attempt 1 failed: Simulated failure 1
Retrying in 500ms...
Attempt 2/4
Attempt 2 failed: Simulated failure 2
Retrying in 500ms...
Attempt 3/4
Retry result: Success: Hello World
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Not properly encapsulating configuration in the factory closure, leading to shared state between instances.
// - Mistake: Creating factories that are too complex - keep them focused on a single responsibility.
// - Tip: Factory functions are excellent for creating configured instances without classes.
// - Tip: Use TypeScript generics in factories to maintain type safety while providing flexibility.
// - Tip: Factory functions with closures are perfect for dependency injection and configuration patterns.
// - Tip: Consider using factory functions when you need multiple instances with different configurations.
// - Tip: Factory patterns help reduce code duplication and improve maintainability.
// -----------------------------------------------------------------------------
