/*
Write a function createCounter. It should accept an initial integer init. It should return an object with three functions.

The three functions are:

increment() increases the current value by 1 and then returns it.
decrement() reduces the current value by 1 and then returns it.
reset() sets the current value to init and then returns it.

*/

// Function 'createCounter' that takes an initial value 'init' and returns an object with increment, decrement, and reset methods
function createCounter(init) {
  let count = init; // 'count' stores the current value, initialized with 'init'
  const initialVlaue = init; // 'initialVlaue' stores the original starting value for resetting later

  return {
    // Method 'increment' increases 'count' by 1 and returns the updated value
    increment: () => {
      count++;
      return count;
    },
    // Method 'decrement' decreases 'count' by 1 and returns the updated value
    decrement: () => {
      count--;
      return count;
    },
    // Method 'reset' resets 'count' back to the original 'init' value and returns the reset value
    reset: () => {
      count = initialVlaue;
      return count;
    },
  };
}

// Creating a counter with an initial value of 10
const counter = createCounter(10);

/* 
Key Points:

1. State Management (count and init):
  - count keeps track of the current state of the counter.
  - init stores the initial value, which is used for resetting the counter.

2. Object Return with Methods:
  - The function returns an object with three methods: increment, decrement, and reset, providing ways to interact with the counter's state.

3. increment Method:
  - This method increases count by 1 and returns the updated value.

4. decrement Method:
  - This method decreases count by 1 and returns the updated value.

5. reset Method:
  - Resets count to its initial value (init) and returns the reset value. This is useful for resetting the counter back to its starting point.

6. Closure:
  - The returned object maintains access to the variables (count, init) defined in the outer function even after the function has executed, allowing the methods to update and use these variables.
*/
