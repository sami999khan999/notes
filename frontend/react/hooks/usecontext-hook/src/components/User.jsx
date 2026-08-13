// Importing necessary hooks and context
import React, { useContext } from "react";
import { userContext } from "./Provider"; // Importing the userContext from the Provider

// The Card component
const Card = () => {
  // Accessing the user and setUser from the context using useContext
  const { user } = useContext(userContext);

  return (
    <div>
      {/* Displaying the user name and email from the global user state */}
      <p>User name: {user.userName}</p>
      <p>Email address: {user.email}</p>
    </div>
  );
};

// Exporting the Card component
export default Card;

// ---------------------------------------------------
// Explanation:

// 1. useContext Hook:
// - `useContext` allows components to access the value provided by a React context.
// - In this case, the `Card` component uses `useContext` to access the `user` object from `userContext`.
// - This allows the component to access the global user data without passing props.

// 2. Accessing the user data:
// - `user.userName` and `user.email` are accessed from the `user` object, which holds the global state of the user.
// - These values are then rendered in the JSX inside the <p> elements to display the user's name and email.

// ---------------------------------------------------
// Benefits of useContext:
// - `useContext` helps avoid "prop drilling" by directly accessing context values from any component in the tree.
// - This approach makes the global state (like user information) easily accessible to multiple components, without needing to pass props through each component level.

// ---------------------------------------------------
// Conclusion:
// - The `Card` component demonstrates how to access global state (user data) using `useContext` and display it in the UI.
// - This pattern is useful for shared global data like authenticated user information or app settings across different components.
