// Importing necessary hooks and components
import React, { useContext, useEffect } from "react";
import { userContext } from "./components/Provider"; // Importing the userContext from Provider
import User from "./components/User.jsx"; // Importing a component that will use the user data

// The App component
const App = () => {
  // Accessing the user and setUser from the context using useContext
  const { user, setUser } = useContext(userContext);

  // useEffect Hook to update the user state after the component mounts
  useEffect(() => {
    // Setting the user data when the component is first rendered
    setUser({
      userName: "sami", // Setting the username
      email: "sami@gmail.com", // Setting the email
    });
  }, [setUser]); // Dependency array: ensures the effect runs only once, as setUser won't change

  return (
    <div>
      {/* Rendering the User component, which will consume the updated user data */}
      <User />
    </div>
  );
};

// Exporting the App component
export default App;

// ---------------------------------------------------
// Explanation:

// 1. useContext:
// - `useContext` is a hook that allows you to access context values in functional components.
// - In this case, we're using `userContext` to access and update the `user` state globally across components.

// 2. useEffect:
// - The `useEffect` hook runs side effects (like setting state) after the initial render.
// - Here, it’s used to update the `user` data once, when the component is first mounted.
// - The `[]` dependency array with `[setUser]` ensures that the effect only runs once, preventing repeated updates.

// 3. setUser:
// - The `setUser` function from `useContext` updates the `user` state with new values (username and email).
// - This allows the `User` component (or any component using the context) to access the updated user information.

// ---------------------------------------------------
// Why use useEffect here?
// - Without `useEffect`, the `setUser` call would be triggered on every render, causing an infinite re-render loop.
// - By placing `setUser` inside `useEffect`, we ensure that the state is updated only once, after the component has mounted.
// - The empty dependency array ensures that the effect doesn't run on every render, which is crucial for performance and avoiding unnecessary updates.

// ---------------------------------------------------
// Conclusion:
// - This pattern combines `useContext` for global state management with `useEffect` to ensure that the state is only updated once when needed.
// - It's useful for scenarios like user authentication, where you want to set user data once on component mount and use it across different components.
