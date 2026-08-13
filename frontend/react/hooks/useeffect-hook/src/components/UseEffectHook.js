// The useEffect Hook lets you perform side effects in function components. UseEffct tells react to execute some code when (Component re-renders, Component mounts, The value of a state changes.)
// Side effects include data fetching, subscriptions, or manually changing the DOM.

// Basic Usage:
// The useEffect hook accepts two arguments:
// 1. A function that contains the code for the side effect.
// 2. An optional array of dependencies that determine when the effect should run.

import React, { useEffect, useState } from "react";

const UseEffectHook = () => {
  const [count, setCount] = useState(0); // State to keep track of a count

  // The useEffect hook
  useEffect(() => {
    // This code runs after the component mounts and when dependencies change.
    console.log(`Count has changed to: ${count}`);

    // Optional cleanup function
    return () => {
      // This code runs before the component unmounts or before the effect runs again.
      console.log("Cleaning up...");
    };
  }, [count]); // Dependencies array

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default UseEffectHook;

// ---------------------------------------------------
// How it Works:
// - The useEffect function runs after the render is committed to the screen.
// - By default, useEffect runs after every render. To control this, you can provide a dependencies array.
// - If you pass an empty array ([]) as the second argument, the effect runs only once when the component mounts.

// Dependencies:
// useEffect(() => {});               runs after every re-render.
// useEffect(() => {}, []);           runs only on mount.
// useEffect(() => {}, [value]);      runs on mount and when `value` changes.

// Cleanup:
// - The cleanup function is defined by returning a function from the useEffect callback.
// - It is crucial for preventing memory leaks by cleaning up resources when the component unmounts or before the effect re-runs.
// - Example scenarios for cleanup include:
//   - Clearing timers or intervals.
//   - Unsubscribing from events or subscriptions.
//   - Canceling API requests or aborting fetch operations.

// ---------------------------------------------------
// Conclusion:
// The useEffect hook is essential for managing side effects in React functional components.
// Understanding how to manage dependencies and cleanup helps in building efficient and effective components.
