"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import { Schema, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Define a validation schema using Zod.
// This schema outlines the structure and validation rules for the form fields.
const schema = z
  .object({
    // The 'username' field must be a non-empty string.
    // If this field is left empty, the error message "Username is required!" will be displayed.
    username: z.string().nonempty("Username is required!"),

    // The 'email' field must also be a non-empty string.
    // Additionally, it must conform to a valid email format.
    // If the field is empty, the error message "Email required!" will be shown.
    // If the format is invalid, the message "Email format is not valid" will be displayed.
    email: z
      .string()
      .nonempty("Email required!") // Validation for empty email
      .email("Email format is not valid"), // Validation for correct email format

    // The 'password' field must be a string that meets the following criteria:
    // - It must be at least 5 characters long (this is validated by the min() method).
    // - It cannot be empty, which triggers the error message "Password required!".
    password: z
      .string()
      .min(5, { message: "Password must be at least 5 characters." }) // Minimum length validation
      .nonempty("Password required!"), // Validation for empty password

    confirmPassword: z
      .string()
      .min(5, { message: "Password must be at least 5 characters." }) // Minimum length validation
      .nonempty("Password required!"), // Validation for empty password
  })
  // .refine() Method: It allows you to create custom validation logic after the basic schema validation. In this case, it checks if the password and confirmPassword fields match, setting an error message if they do not.
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match", // Error message if the validation fails
    path: ["confirmPassword"], // The path to the field where the error should be reported
  });

// `z.infer` is a utility type that infers the TypeScript type from the provided Zod schema.
// It generates a type based on the shape of the schema defined above, allowing us to use this type
// for our form data throughout the component.
type TSchemaType = z.infer<typeof schema>;

const HookFormZod = () => {
  // Setting up React Hook Form with the Zod resolver to apply validation.
  const { register, control, handleSubmit, formState, getValues } =
    useForm<TSchemaType>({
      // The resolver translates the Zod validation results into a format that React Hook Form can understand.
      // By using 'zodResolver(schema)', the form fields will be validated against the defined Zod schema.
      resolver: zodResolver(schema), // Integrates the Zod schema for validating form data.
    });

  // Accessing validation errors from the form state.
  const { errors } = formState;

  // Function to handle form submission when validation passes.
  const submitForm = (data: TSchemaType) => {
    console.log(data); // Logging the valid form data to the console.
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <form
        className="flex flex-col w-[40%]"
        onSubmit={handleSubmit(submitForm)}
        noValidate
      >
        <div className="form-field">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" {...register("username")} />
          <p>{errors.username?.message}</p>
        </div>

        <div className="form-field">
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" {...register("email")} />
          <p>{errors.email?.message}</p>
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" {...register("password")} />
          <p>{errors.password?.message}</p>
        </div>

        <div className="form-field">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            {...register("confirmPassword")}
          />
          <p>{errors.confirmPassword?.message}</p>
        </div>

        <button type="submit">Submit</button>
      </form>

      <DevTool control={control} />
    </div>
  );
};

export default HookFormZod;
