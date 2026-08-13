/*
Given a function fn, return a new function that is identical to the original function except that it ensures fn is called at most once.

The first time the returned function is called, it should return the same result as fn.
Every subsequent time it is called, it should return undefined.
*/

const once = (fn) => {
  let called = false; // A flag to track whether the function has been called

  // Returning a function that accepts any number of arguments
  return (...args) => {
    if (!called) {
      // If the function has not been called yet
      called = true; // Set the flag to true so future calls will be ignored
      return fn(...args); // Call the original function 'fn' with the passed arguments
    }
    return undefined; // If the function was already called, return undefined
  };
};

// Example function that sums three arguments
const fn = (a, b, c) => a + b + c;

// Using 'once' to create a new function 'onceFn' that can only be called once
const onceFn = once(fn);

console.log(onceFn(1, 2, 3)); // Expected output: 6 (first call)
console.log(onceFn(1, 2, 3)); // Expected output: undefined (subsequent call)

/* 
Key Points:

1. Function Wrapping:
  - The `once` function wraps the original function `fn` to ensure it can only be invoked once.
  
2. Closure:
  - The returned function forms a closure over the `called` variable, allowing it to "remember" whether it has been invoked.

3. Rest Parameters (`...args`):
  - The `...args` syntax allows the wrapped function to accept any number of arguments, which are then passed to the original function `fn`.

4. Idempotency:
  - The new function created by `once` is idempotent, meaning calling it more than once has no additional effect—it will always return `undefined` after the first call.
*/
