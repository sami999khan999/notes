/*
Write a function createHelloWorld. It should return a new function that always returns "Hello World".
*/

function createHelloWorld() {
  // Returning an anonymous function that accepts any number of arguments
  return (...args) => {
    return "Hello World"; // This function always returns "Hello World" regardless of input
  };
}

// Creating a new function 'f' that holds the returned function from 'createHelloWorld'
const f = createHelloWorld();

// Calling function 'f' with three arguments: an object, null, and a number (54)
// The output will be "Hello World" because 'f' ignores its arguments and always returns "Hello World"
f({}, null, 54); // This call does not produce any output by itself

/* 
Key Points:

1. Higher-Order Functions:
  - createHelloWorld is a higher-order function because it returns another function. 

2. Rest Parameters (...args):
  - The ...args syntax allows the function to accept any number of arguments as an array. In this case, the arguments are ignored.

3. Anonymous Functions:
  - The function returned by createHelloWorld is an anonymous function, meaning it has no name and is defined directly in the return statement.

4. Function Invocation:
  - When calling f({}, null, 54), the function f ignores its input and simply returns "Hello World". The function does not log or print the result, so no output is displayed in the console by this line alone.

5. Constant Function Behavior:
  - The function returned by createHelloWorld behaves consistently, always returning "Hello World" regardless of the input arguments.
*/
