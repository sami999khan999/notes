// The cleanup function in the useEffect hook is crucial for managing resources
// and preventing memory leaks in React components. This component demonstrates
// various scenarios where cleanup is necessary and how to implement it.

import React, { useEffect, useState } from "react";

const CleanupFunction = () => {
  const [isActive, setIsActive] = useState(false); // State to toggle the timer

  // useEffect with cleanup function
  useEffect(() => {
    console.log("Effect has run.");

    // Setting up a timer as an example of a side effect
    const timer = setTimeout(() => {
      console.log("Timer executed.");
    }, 3000);

    // Cleanup function to clear the timer
    return () => {
      clearTimeout(timer); // This runs when the component unmounts or before the effect runs again.
      console.log("Cleanup: Timer cleared.");
    };
  }, [isActive]); // Effect runs when 'isActive' changes

  // Function to toggle the isActive state
  const toggleActive = () => {
    setIsActive(!isActive); // Toggle the state
  };

  return (
    <div>
      <h2>Cleanup Function Example</h2>
      <button onClick={toggleActive}>
        {isActive ? "Deactivate" : "Activate"} Timer
      </button>
      <p>{isActive ? "Timer is active." : "Timer is inactive."}</p>
    </div>
  );
};

export default CleanupFunction;

/*
// ---------------------------------------------------
// Explanation of Cleanup Function:

// 1. Purpose of Cleanup Function:
// - The cleanup function is used to clean up resources that may not be automatically released when the component unmounts, such as timers, subscriptions, or event listeners.

// 2. How It Works:
// - When the effect runs and returns a cleanup function, React stores it.
// - Before running the effect again (if dependencies change) or before the component unmounts, React calls the cleanup function.
// - This ensures that any ongoing operations are stopped and any allocated resources are released.

// 3. Example Scenarios for Cleanup:
// - Timers and Intervals:
// Always clear timers or intervals to prevent unexpected behavior when the component unmounts or when the effect is re-run.

useEffect(() => {
  const interval = setInterval(() => {
    console.log("Interval tick");
  }, 1000);

  // Cleanup function
  return () => clearInterval(interval); // Clear the interval when the component unmounts
}, []); // Runs only once on mount

----------------------
// - Event Listeners:
//  Remove event listeners to prevent memory leaks. Adding and removing a window resize event listener.

useEffect(() => {
  const handleResize = () => {
    console.log("Window resized");
  };

  window.addEventListener("resize", handleResize);

  // Cleanup function to remove the event listener
  return () => {
    window.removeEventListener("resize", handleResize);
    console.log("Cleanup: Event listener removed.");
  };
}, []); // Runs only on mount

------------------
// Subscriptions:
// - If you're subscribing to a data source (like a WebSocket or API), ensure you unsubscribe in the cleanup function.

useEffect(() => {
  const subscription = someDataSource.subscribe((data) => {
    console.log("Data received:", data);
  });

  // Cleanup function to unsubscribe
  return () => {
    subscription.unsubscribe();
    console.log("Cleanup: Unsubscribed from data source.");
  };
}, []); // Runs only on mount

// ---------------------------------------------------
// Conclusion:
// The cleanup function in the useEffect hook is essential for managing resources
// and preventing memory leaks. Understanding how to implement cleanup ensures
// that your React components are efficient and robust.
*/
