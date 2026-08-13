/*
Given an integer array arr and a mapping function fn, return a new array with a transformation applied to each element.

The returned array should be created such that returnedArray[i] = fn(arr[i], i).

Please solve it without the built-in Array.map method.
*/

function map(arr, fn) {
  // Create an empty array to store the transformed elements
  const transformedArray = [];

  // Loop through each element of the input array
  for (let i = 0; i < arr.length; i++) {
    // Apply the function 'fn' to each element, passing the element and its index
    transformedArray.push(fn(arr[i], i));
  }

  // Return the new array with the transformed elements
  return transformedArray;
}

// Example array
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// Call the map function with 'numbers' array and a function that adds the element and its index
const newArray = map(numbers, (n, i) => n + i);

// Log the transformed array, expected output: [1, 3, 5, 7, 9, 11, 13, 15]
console.log(newArray);

/* 
Key Points:

1. Map Function
  - The `map` function creates a new array by applying a provided function (`fn`) to each element of an input array (`arr`).

2. Transforming Elements
  - In the `map` function, each element is transformed based on the logic provided in `fn`. In this case, the element is modified by adding its index to it.

3. Array Creation
  - The new array is built by pushing the results of applying `fn` to each element into the `transformedArray`.

4. Looping with Index
  - The `for` loop iterates through each element of the array, and both the element value (`arr[i]`) and its index (`i`) are passed to the function `fn`.

5. Example Transformation
  - The transformation adds the element's index to its value (`n + i`). For example, the first element `1` remains `1` (since `1 + 0 = 1`), and the second element `2` becomes `3` (since `2 + 1 = 3`).

6. Output
  - The transformed array is `[1, 3, 5, 7, 9, 11, 13, 15]`, as each element is incremented by its index.
*/
