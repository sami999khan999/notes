/*
Given an integer array arr and a filtering function fn, return a filtered array filteredArr.

The fn function takes one or two arguments:

arr[i] - number from the arr
i - index of arr[i]

filteredArr should only contain the elements from the arr for which the expression fn(arr[i], i) evaluates to a truthy value. A truthy value is a value where Boolean(value) returns true.

Please solve it without the built-in Array.filter method.
*/

function filter(arr, fn) {
  // Create an empty array to hold the filtered results
  const filteredArr = [];

  // Loop through each element of the input array
  for (let i = 0; i < arr.length; i++) {
    // If the filtering function returns true for the current element
    if (fn(arr[i], i)) {
      // Add the element to the filtered results array
      filteredArr.push(arr[i]);
    }
  }

  // Return the new array containing the filtered elements
  return filteredArr;
}

// Example input array
const arr = [1, 5, 8, 10, 15, 20];

// Filtering function that checks if the number is greater than 2
const fn = (num, index) => num > 2;

// Call the filter function with the array and filtering function
const filteredArr = filter(arr, fn);

// Log the filtered array, expected output: [5, 8, 10, 15, 20]
console.log(filteredArr);

/* 
Key Points:

1. Custom Filtering Functionality
  - The filter function allows for custom filtering of an array based on a provided function fn, which determines whether each element should be included in the result.

2. Looping through Array Elements
  - The function uses a for loop to iterate through each element of the input array arr and applies the filtering function fn to each element.

3. Conditionally Adding Elements
  - Elements for which the filtering function returns true are added to a new array filteredArr.

4. Returning the Result
  - The function returns the new array containing only the elements that meet the filtering criteria.

5. Higher-Order Functions
  - The filter function is an example of a higher-order function, as it takes another function as an argument fn and uses it to perform operations on the elements of the array.
*/
