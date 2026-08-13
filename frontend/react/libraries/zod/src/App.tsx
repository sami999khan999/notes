import { userSchema, UserType } from "./utils"; // Importing the Zod schema (userSchema) and TypeScript type (UserType)

// Defining user data following the UserType structure
const userData: UserType = {
  id: 0,
  name: "Sami",
  email: "sami@gmail.com",
  age: 25,
  preference: {
    notification: true,
    theme: "light",
  },
  hobbies: ["fd", "hfieh"],
};

// Function to validate and return a structured user profile
const userProfile = (user: UserType) => {
  // Parsing the user data using the Zod schema (this validates the input)
  const reasult = userSchema.parse(user);

  console.log(reasult); // If validation is successful, the parsed data is logged

  // Structuring the validated user data into a new object
  const data = {
    id: user.id,
    name: user.name,
    email: user.email,
    age: user.age,
    notification: user.preference?.notification, // Optional chaining to avoid errors if preference is undefined
    theme: user.preference?.theme,
    hobbies: user.hobbies,
  };

  return data; // Returning the structured user data
};

const App = () => {
  const user = userProfile(userData); // Validating and getting the user profile

  console.log(user); // Logging the final structured user object

  return <div>App</div>; // Rendering the component
};

export default App;
