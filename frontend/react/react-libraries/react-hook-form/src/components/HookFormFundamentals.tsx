"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

// Define the shape of the form values using TypeScript.
// This helps in ensuring that the form data adheres to the correct types.
type FormValues = {
  username: string;
  email: string;
  password: string;
};

const HookFormFundamentals = () => {
  const {
    register, // `register` is used to bind the form fields to react-hook-form.
    control, // `control` is used for connecting the form with DevTool for debugging.
    handleSubmit, // `handleSubmit` handles the form submission process.
    formState, // `formState` keeps track of the form's validation state, including any errors.
  } = useForm<FormValues>();
  const { errors } = formState; // Extract errors from formState to display validation messages.

  // Function to handle form submission.
  // The `data` parameter contains the validated form values.
  const submitForm = (data: FormValues) => {
    console.log(data); // Log the form data to the console for debugging.
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      {/* Form element that will be submitted when the submit button is clicked */}
      <form
        className="flex flex-col w-[40%]"
        onSubmit={handleSubmit(submitForm)} // Function to handle form submission
        noValidate // Disables the default HTML5 form validation
      >
        {/*========================= Username field with validation =========================*/}
        <div className="form-field">
          <label htmlFor="username">Username</label>
          {/* Input field for username, registered with react-hook-form */}
          <input
            type="text"
            id="username"
            {...register("username", {
              required: "Username is required", // Validation rule: the username is required
            })}
          />
          {/* Display an error message if the username validation fails */}
          <p>{errors.username?.message}</p>
        </div>
        {/*=========================Email field with pattern validation ========================*/}
        <div className="form-field">
          <label htmlFor="email">E-mail</label>
          {/* Input field for email, registered with react-hook-form */}
          <input
            type="email"
            id="email"
            {...register("email", {
              required: "Email is required", // Validation rule: the email is required
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Validation rule: email must match this pattern
                message: "Invalid email address", // Error message for an invalid email pattern
              },
              // Custom validation rules
              validate: {
                // `notAdmin` validation rule: disallows emails starting with "admin"
                notAdmin: (fieldValue) => {
                  return (
                    !fieldValue.startsWith("admin") ||
                    "Use a different email address" // Error message if email starts with "admin"
                  );
                },
                // `badDomain` validation rule: disallows emails ending with "badDomain.com"
                badDomain: (fieldValue) => {
                  return (
                    !fieldValue.endsWith("badDomain.com") ||
                    "Domain not allowed" // Error message if email ends with "badDomain.com"
                  );
                },
              },
            })}
          />
          {/* Display an error message if the email validation fails */}
          <p>{errors.email?.message}</p>
        </div>
        {/* ========================= Password field with validation ============================= */}
        <div className="form-field">
          <label htmlFor="password">Password</label>
          {/* Input field for password, registered with react-hook-form */}
          <input
            type="password"
            id="password"
            {...register("password", {
              required: "Password is required", // Validation rule: the password is required
            })}
          />
          {/* Display an error message if the password validation fails */}
          <p>{errors.password?.message}</p>
        </div>
        {/*========================= Submit button to submit the form =========================*/}
        <button type="submit">Submit</button> {/* Submit button for the form */}
      </form>

      {/* DevTool component to visualize and debug the form state in development */}
      <DevTool control={control} />
    </div>
  );
};

export default HookFormFundamentals;
