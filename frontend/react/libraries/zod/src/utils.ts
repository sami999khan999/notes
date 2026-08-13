import { z } from "zod"; // Importing Zod for schema validation

// Defining a Zod schema for user data validation
export const userSchema = z.object({
  id: z.coerce.number(), // Ensures 'id' is a number, `coerce` converts the value to the expected type (in this case number).

  name: z
    .string()
    .min(3, "Too short") // Name must have at least 3 characters
    .max(30, "Too Long!"), // Name cannot exceed 30 characters

  email: z.string().email({ message: "Invalid Email" }), // Ensures 'email' is a valid email format

  age: z
    .number()
    .positive({ message: "Age Must Be a Positive Integer!" }) // Age must be a positive number
    .max(100), // Age cannot be greater than 100

  preference: z
    .object({
      theme: z.enum(
        ["light", "dark"],
        { message: "Please select an item" } // Custom error message for theme selection
      ),
      notification: z.boolean().default(false), // Notification is a boolean with a default value of false
    })
    .optional(), // The entire 'preference' object is optional

  hobbies: z
    .array(z.string().min(2, "Minimum of 2 characters!")) // Each hobby must be a string with at least 2 characters
    .min(1, "At least 1 hobby required!") // At least one hobby must be provided
    .max(5, "Maximum 5 hobbies!") // Cannot have more than 5 hobbies
    .optional(), // The 'hobbies' field is optional
});

// Generating a TypeScript type from the schema
export type UserType = z.infer<typeof userSchema>;
