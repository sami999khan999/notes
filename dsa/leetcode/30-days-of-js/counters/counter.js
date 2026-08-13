/*
Given an integer n, return a counter function. This counter function initially returns n and then returns 1 more than the previous value every subsequent time it is called (n, n + 1, n + 2, etc).
*/

function createCounter(n) {
  // 'count' stores the initial value, and will be incremented each time the function is called
  let count = n;

  // Returning an anonymous function (closure) that increments and returns the current 'count'
  return () => {
    return count++; // Return current value of 'count', then increment it by 1
  };
}

// Creating a counter starting from 10 using 'createCounter' function
const counter = createCounter(10);

// Creating an array 'calls' of length 3, where each element is a call to the 'counter' function
// This will call 'counter' 3 times, returning the incremented values (10, 11, 12)
const calls = Array.from({ length: 3 }, () => counter());

// Logging the result of the 3 calls to the counter, expected output: [10, 11, 12]
console.log(calls);

/* 
Key Concepts:

1. Closure:
  - The counter function is a closure, meaning it captures and "remembers" the count variable 
    from its surrounding context even after the outer createCounter function has returned.

2. Array.from:
  - Array.from creates a new array from an iterable or array-like object. 
  - You can also pass a mapping function as the second argument to transform the elements while creating the array.

3. Incrementing with Postfix (++):
  - The count++ syntax returns the value of count, then increments it by 1.

4. Mapping Array Elements:
  - In the second Array.from example, each index i is used to create a new value by applying a mathematical operation.
  - (i + 1) ** 2 calculates the square of i + 1 for each element in the array.
*/
