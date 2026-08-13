// Importing necessary hooks from React
import { createContext, useState } from "react";

// Create a context called 'userContext'
// This will allow any component in the component tree to access and update the `user` state
export const userContext = createContext();

// Create a Provider component that will wrap around children components
// This component will manage the `user` state and provide it to its children
const Provider = ({ children }) => {
  // useState hook to manage user data. The initial value is an empty object.
  const [user, setUser] = useState({});

  // The Provider component returns the Context.Provider component
  // It provides the `user` and `setUser` as the value to any component that consumes this context
  return (
    <userContext.Provider value={{ user, setUser }}>
      {children}
      {/* Rendering children allows other components to access this context */}
    </userContext.Provider>
  );
};

// Exporting the Provider so it can be used to wrap the component tree
export default Provider;

// ---------------------------------------------------
// Explanation of Context:

// 1. What is Context in React?
// - Context provides a way to pass data through the component tree without having to pass props down manually at every level.
// - It is useful for sharing data that can be considered "global" for a component tree, such as the current authenticated user, theme, or language preferences.

// 2. Creating the Context:
// - `createContext()` creates a new context object. In this case, the `userContext` will allow components to access and update the `user` state.

// 3. The Provider Component:
// - The `Provider` component is responsible for managing the state and passing it down to its children through the `value` prop.
// - Any component wrapped in this `Provider` can access or update the `user` state without needing to pass props.

// ---------------------------------------------------
// Conclusion:
// - This pattern is useful for managing global state (like user authentication) without prop drilling.
// - The `useContext` hook allows any component within the tree to access or update the context value easily.
