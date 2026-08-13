/*
Write a function gumearntsLength that returns the count of arguments passed to it.
*/

const argumentsLength = (...args) => {
  // 'args' is an array that holds all the arguments passed to the function
  return args.length; // Return the length of the 'args' array, which gives the number of arguments
};

// Test case: calling the function with different types of arguments
argumentsLength(2, "hello", {}, []); // Expected output: 4

/* 
Key Points:

1. Rest Parameters (`...args`)
  - The `...args` syntax allows the function to accept an unlimited number of arguments, storing them in an array named `args`.
  - This array will contain all the arguments passed to the function.

2. Array Length
  - The `args.length` property returns the number of elements in the `args` array, which corresponds to the number of arguments passed to the function.

3. Flexibility of Arguments
  - The function is flexible and can handle any number and type of arguments, including numbers, strings, objects, arrays, etc.
*/
