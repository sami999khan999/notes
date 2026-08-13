// The dependencies array in the useEffect hook controls when the effect should run.
// This example demonstrates how different dependency configurations impact the behavior of the useEffect hook.

import React, { useEffect, useState } from "react";

const Dependencies = () => {
  const [count, setCount] = useState(0); // State to track count
  const [name, setName] = useState(""); // State to track name

  // Example 1: useEffect with no dependencies
  useEffect(() => {
    // This effect runs after every render (initial mount and every update)
    console.log("Effect with no dependencies runs after every render.");
  }); // No dependencies array provided

  // Example 2: useEffect with an empty dependencies array
  useEffect(() => {
    // This effect runs only once, after the initial render (on mount)
    console.log("Effect with empty dependencies array runs only on mount.");
  }, []); // Empty dependencies array (runs only on mount)

  // Example 3: useEffect with a specific dependency (count)
  useEffect(() => {
    // This effect runs whenever the `count` state changes
    console.log(`Effect runs when 'count' changes to: ${count}`);
  }, [count]); // Runs when `count` changes

  // Example 4: useEffect with multiple dependencies (count and name)
  useEffect(() => {
    // This effect runs whenever either `count` or `name` changes
    console.log(
      `Effect runs when 'count' (${count}) or 'name' (${name}) changes.`
    );
  }, [count, name]); // Runs when either `count` or `name` changes

  return (
    <div>
      <h2>Dependencies in useEffect Example</h2>

      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment Count</button>
      </div>

      <div>
        <p>Name: {name}</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
      </div>
    </div>
  );
};

export default Dependencies;

/*
// ---------------------------------------------------
// Explanation of Dependencies:

// 1. What Are Dependencies?
// - Dependencies are the values or variables that determine when the useEffect hook should re-run.
// - The dependencies array is passed as the second argument to useEffect.
// - If any value in this array changes between renders, the effect will re-run.

// 2. No Dependencies Array:
// - If you do not provide a dependencies array, the useEffect hook runs after every render (mount and update).

useEffect(() => {
  console.log("Effect runs after every render.");
});

// 3. Empty Dependencies Array ([]):
// - If you provide an empty array, the useEffect hook runs only once, after the initial render (similar to componentDidMount).

useEffect(() => {
  console.log("Effect runs only on mount.");
}, []); // Runs only once

// 4. Single Dependency ([value]):
// - If you pass a single variable in the array, the useEffect hook runs whenever that specific variable changes.

useEffect(() => {
  console.log("Effect runs when the `count` changes.");
}, [count]); // Runs only when `count` changes

// 5. Multiple Dependencies ([value1, value2]):
// - You can pass multiple values in the array. The useEffect hook runs whenever any of the specified variables change.

useEffect(() => {
  console.log("Effect runs when `count` or `name` changes.");
}, [count, name]); // Runs when `count` or `name` changes

// ---------------------------------------------------
// Conclusion:
// The dependencies array in the useEffect hook is crucial for controlling when an effect should run.
// Correctly understanding and managing dependencies ensures that your components behave as expected and perform efficiently.
*/
