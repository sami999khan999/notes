/*
Given an integer array nums, a reducer function fn, and an initial value init, return the final result obtained by executing the fn function on each element of the array, sequentially, passing in the return value from the calculation on the preceding element.

This result is achieved through the following operations: val = fn(init, nums[0]), val = fn(val, nums[1]), val = fn(val, nums[2]), ... until every element in the array has been processed. The ultimate value of val is then returned.

If the length of the array is 0, the function should return init.

Please solve it without using the built-in Array.reduce method.
*/

const reduce = (nums, fn, init) => {
  // Initialize the accumulator with the initial value (init)
  let accum = init;

  // Loop through each element of the nums array
  for (let i = 0; i < nums.length; i++) {
    // Apply the function 'fn' to the current accumulator value and the current element of the array
    accum = fn(accum, nums[i]);
  }

  // Return the final accumulated result
  return accum;
};

// A simple addition function that takes two values and returns their sum
const fn = (x, y) => x + y;

// Example array and initial value
const nums = [1, 2, 3, 4];
const init = 0;

// Call the reduce function with the nums array, fn function, and initial value init
console.log(reduce(nums, fn, init)); // Output: 10

/* 
Key Points:

1. Reduce Function
  - The reduce function takes an array, a callback function, and an initial value. It processes the array elements and returns a single accumulated result.

2. Accumulator (accum)
  - The accumulator stores the current result of applying the callback function to each element, starting with the initial value (init).

3. Looping through Array
  - The function uses a for loop to iterate through each element of the array and apply the callback function (fn).

4. Function Application
  - For each element in the array, the function fn is applied to the current accumulator value and the array element, updating the accumulator.

5. Summing Elements
  - In this example, fn adds the accumulator and the current element, effectively summing all the elements of the array nums.

6. Output
  - The final result is 10, which is the sum of [1, 2, 3, 4] starting from the initial value of 0.
*/
