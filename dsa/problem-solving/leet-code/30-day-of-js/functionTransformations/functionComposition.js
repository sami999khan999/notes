/*
Given an array of functions [f1, f2, f3, ..., fn], return a new function fn that is the function composition of the array of functions.

The function composition of [f(x), g(x), h(x)] is fn(x) = f(g(h(x))).

The function composition of an empty list of functions is the identity function f(x) = x.

You may assume each function in the array accepts one integer as input and returns one integer as output.
*/

const compose = (functions) => {
  // The returned function takes a value 'x' and applies all functions in 'functions' array to it
  return (x) => {
    // 'result' initially holds the input value 'x'
    let result = x;

    // Loop through the 'functions' array in reverse order, applying each function to 'result'
    for (let i = functions.length - 1; i >= 0; i--) {
      result = functions[i](result); // Apply the function and update the result
    }

    // Return the final result after all functions have been applied
    return result;
  };
};

// Example array of functions
const fn = [(x) => x + 1, (x) => x * x, (x) => 2 * x]; // The functions will be applied in reverse order

// Initial number to pass through the composed functions
const num = 4;

// Log the result of passing 'num' through the composed functions
console.log(compose(fn)(num)); // Expected output: 17

/* 
Key Points:

1. Function Composition
  - The `compose` function allows us to combine multiple functions and apply them in reverse order. 
  - In this example, the functions in `fn` will be applied as: first multiply by 2, then square, then add 1.

2. Reverse Order Application
  - The functions in the array are applied from right to left because the for-loop starts at the last index and moves backward.

3. Functional Programming
  - This pattern is common in functional programming where functions are composed to create more complex behavior.
  
4. Example Process
  - For `compose(fn)(4)`:
    - First, `2 * 4 = 8`.
    - Then, `8 * 8 = 64`.
    - Finally, `64 + 1 = 65`.
  
5. Closure
  - The `compose` function returns a new function that holds onto the array of functions and can apply them when called with a value.
*/
