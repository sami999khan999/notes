/*
Write a function expect that helps developers test their code. It should take in any value val and return an object with the following two functions.

toBe(val) accepts another value and returns true if the two values === each other. If they are not equal, it should throw an error "Not Equal".

notToBe(val) accepts another value and returns true if the two values !== each other. If they are equal, it should throw an error "Equal".
*/

function expect(val) {
  return {
    // Method 'toBe' compares 'val' with 'val2'
    toBe: (val2) => {
      if (val === val2) {
        return true; // If the values are equal, return true
      } else {
        throw new Error("Not Equal"); // If not equal, throw an error with the message "Not Equal"
      }
    },
    // Method 'notToBe' checks if 'val' and 'val2' are not equal
    notToBe: (val2) => {
      if (val === val2) {
        throw new Error("Equal"); // If the values are equal, throw an error with the message "Equal"
      } else {
        return true; // If not equal, return true
      }
    },
  };
}

// A function 'obj' that uses a try-catch block to test 'expect'
const obj = () => {
  try {
    expect(5).toBe(5); // Expecting the value 5 to be equal to 5, should return true
  } catch (e) {
    console.log(e); // If an error is thrown, it will be caught and logged to the console
  }
};

/* 
Key Points:

1. Expectation Handling (expect):
  - The expect function allows you to create tests where you can compare a value (val) with another value (val2) using the methods toBe and notToBe.

2. toBe Method:
  - Compares if val is strictly equal to val2 (===).
  - Returns true if the values are equal, otherwise throws an error with the message "Not Equal."

3. notToBe Method:
  - Checks if val and val2 are not strictly equal.
  - Returns true if they are not equal, otherwise throws an error with the message "Equal."

4. Error Handling with try-catch:
  - The function obj uses a try-catch block to test the behavior of expect(5).toBe(5). 
  - If no error occurs, nothing happens. If an error is thrown, it is caught and logged to the console.

5. Test Case Example:
  - expect(5).toBe(5) will return true because 5 is equal to 5, meaning no error will be thrown in this case.
*/
