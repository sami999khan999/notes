"use client";

import React, { useEffect } from "react";
import { FieldErrors, useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

type FormValues = {
  username: string;
  email: string;
  password: string;
  socials: {
    facebook: string;
    twitter: string;
  };
  phoneNumbers: string[]; // Array of phone numbers
  age: number; // Number value for age
  dateOfBirth: Date; // Date value for Date of Birth
};

const HookFormAditiolan = () => {
  const {
    register,
    control,
    handleSubmit,
    formState,
    watch, //   `watch` Observes and provides real-time updates of form field values as they change.
    getValues, // `getValues` Retrieves the current values of all form fields or specified fields at the time of the call.
    setValue, // `setVlaue` Function to update form field values programmatically
    reset, // `reset` method to clear form fields and restore them to their default values.
  } = useForm<FormValues>({
    defaultValues: async () => {
      // `defaultValues` is an asynchronous function that returns an object
      // containing the initial values for the form fields when the form loads.
      return {
        username: "sami",
        email: "sami@gmail.com",
        password: "password",

        // The form's default values include a `socials` object that contains empty strings
        // for Facebook and Twitter fields initially, awaiting user input.
        socials: {
          facebook: "", // Default value for Facebook is the user's ID.
          twitter: "", // Default value for Twitter is the user's ID.
        },
        phoneNumbers: ["388888888888888", "388888888888888"], // Default phone numbers.
        age: 0, // Default age is 0.
        dateOfBirth: new Date(), // Default date of birth is set to the current date.
      };
    },
  });

  const {
    errors,
    touchedFields, // `touchedFields` provides an object where each key represents a field name that has been touched (i.e., focused and then blurred) by the user.
    dirtyFields, // `dirtyFields` keeps track of which fields have been modified by the user since the form was initialized.
    // It provides an object where each key represents a field name, and the value indicates whether that field has been changed.
    isDirty, // `isDirty` is a boolean indicating whether any field in the form has been modified by the user.
    isValid, // Indicates whether the entire form is valid based on all field validations.
    isSubmitted, // A boolean that becomes `true` after the form is submitted for the first time.
    // It remains true even if the form is resubmitted multiple times. It's useful for showing feedback after submission.
    isSubmitting, // A boolean that is `true` while the form is in the process of being submitted (i.e., during form submission).
    // This can be used to display loading states or disable the form and buttons during the submission process.
    isSubmitSuccessful, // A boolean that becomes `true` when the form is successfully submitted.
    // You can use this to show success messages or trigger actions once the form submission is complete.
    submitCount, // An integer that keeps track of how many times the form has been submitted.
    // This can be useful for analytics or for showing the user how many attempts they've made.
  } = formState;

  console.log({ dirtyFields });
  console.log({ touchedFields });
  console.log({ isDirty });
  console.log({ isValid });
  console.log({ isSubmitted });
  console.log({ isSubmitting });
  console.log({ isSubmitSuccessful });
  console.log({ submitCount });

  const submitForm = (data: FormValues) => {
    console.log(data);
  };

  const onError = (errors: FieldErrors<FormValues>) => {
    // The `onError` function is a callback that is invoked when the form fails validation.
    // It receives a `FieldErrors<FormValues>` object as its argument.
    // This object contains details about all fields that did not pass validation.

    console.log(errors); // The `errors` object is logged to the console.
    // Each key in this object represents a form field that has failed validation.
    // For example, `errors.username` would contain details about why the `username` field failed validation.
    // Each error object for a specific field includes properties such as:
    // - `message`: The error message defined during registration.
    // - `type`: The type of error (e.g., "required", "pattern").
    // - `ref`: A reference to the input element that failed validation.

    // You can also access nested field errors like:
    // - `errors.socials?.facebook` for validation errors on the `facebook` field within `socials`.
    // - `errors.phoneNumbers?.[0]` for validation errors on the first phone number in the `phoneNumbers` array.
  };

  const handleGetValues = () => {
    // The `getValues` function retrieves the current values of all the form fields.
    // If no arguments are passed, `getValues` will return an object containing the values of all fields.
    console.log(getValues());

    // You can also retrieve specific field values by passing the field name or array of names as an argument.
  };

  const handleSetValue = () => {
    // `setValue` is used to programmatically update the value of a specific form field.
    // It takes three arguments:
    // 1. The name of the field to update (e.g., "username").
    // 2. The new value to set for the field (e.g., "Hello").
    // 3. An optional configuration object to control additional behaviors (e.g., validation).
    setValue("username", "Hello");
    // In this case, the `username` field is set to "Hello". The third argument is omitted,
    // so default behaviors are applied. For instance, this change may or may not trigger validation
    // or mark the field as dirty, depending on your configuration.
  };

  // `watchField` is used to observe changes in specific fields: `username`, `password`, and `email`.
  const watchField = watch(["username", "password", "email"]);
  console.log(watchField[0]); // Log the current values of the watched fields.

  // `useEffect` hook to subscribe to form field changes.
  useEffect(() => {
    // `watch` function is used here to get real-time updates when form field values change.
    // The callback provided to `watch` will be called whenever any of the watched fields change.
    const subscribe = watch((value) => {
      console.log(value.username); // Log the updated value of `username` when it changes.
    });

    // Cleanup function to unsubscribe from the watch subscription.
    // This is important to avoid memory leaks and unnecessary updates.
    return () => {
      subscribe.unsubscribe(); // Unsubscribe from the `watch` subscription.
      console.log("Component unmounted"); // Log message indicating cleanup.
    };
  }, [watch]); // Dependency array includes `watch` to trigger effect when `watch` changes.

  useEffect(() => {
    if (isSubmitSuccessful) {
      // `reset` is called after a successful form submission (when `isSubmitSuccessful` is true),
      // which helps to clear the form for the next input by the user.
      reset(); // Clears all form fields and restores them to their default values.
    }
  }, [isSubmitSuccessful]);

  return (
    <div className="flex flex-col justify-center items-center my-10 ">
      <p>{watchField}</p>
      <form
        className="flex flex-col w-[40%]"
        onSubmit={handleSubmit(submitForm, onError)}
        noValidate
      >
        {/*========================= Username field with validation =========================*/}
        <div className="form-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            {...register("username", {
              required: "Username is required",
            })}
          />
          <p>{errors.username?.message}</p>
        </div>

        {/*=========================Email field with pattern validation =========================*/}
        <div className="form-field">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address",
              },
              validate: (data) => {
                return (
                  !data.startsWith("admin") || "Use a different email address"
                );
              },
            })}
          />
          <p>{errors.email?.message}</p>
        </div>

        {/* ========================= Password field with validation ============================== */}
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            {...register("password", {
              required: "Password is required",
            })}
          />
          <p>{errors.password?.message}</p>
        </div>

        {/*============ Form field for Facebook handle, nested within `socials`. ============*/}
        <div className="form-field">
          <label htmlFor="facebook">Facebook</label>
          <input
            type="text"
            id="facebook"
            {...register("socials.facebook", {
              // The `register` function references the `socials.facebook` field.
              required: "Facebook is required",
            })}
          />
          <p>{errors.socials?.facebook?.message}</p>
        </div>

        {/*============ Form field for Twitter handle, also nested within `socials`. ===============*/}
        <div className="form-field">
          <label htmlFor="twitter">Twitter</label>
          <input
            type="text"
            id="twitter"
            {...register("socials.twitter", {
              // The `register` function references the `socials.twitter` field.
              required: "Twitter is required",
            })}
          />
          <p>{errors.socials?.twitter?.message}</p>
        </div>

        {/*=================== Form field for phoneNumber handle, array of strings ==================*/}
        <div className="form-field">
          <label>Primary-Phone</label>
          <input
            type="text"
            id="primary-phone"
            {...register("phoneNumbers.0", {
              required: "Phone number is required", // Registering first phone number as required.
              pattern: {
                value: /^[0-9]{10,15}$/, // Regular expression for valid phone numbers (10-15 digits).
                message: "Invalid phone number. Enter 10-15 digits.", // Error message when the phone number format is invalid.
              },
            })}
          />
          <p>{errors.phoneNumbers?.[0]?.message}</p>{" "}
          {/* Display validation errors for the primary phone number */}
        </div>

        {/*================== Form field for phoneNumber handle, array of strings ==================*/}
        <div className="form-field">
          <label>Secondery-Phone</label>
          <input
            type="text"
            id="secondery-phone"
            {...register("phoneNumbers.1", {
              pattern: {
                value: /^[0-9]{10,15}$/, // Regular expression for valid phone numbers (10-15 digits).
                message: "Invalid phone number. Enter 10-15 digits.", // Error message for invalid phone number.
              },
            })}
          />
          <p>{errors.phoneNumbers?.[1]?.message}</p>{" "}
          {/* Display validation errors for the secondary phone number */}
        </div>

        {/*===================== Form field for age handle, numaric value ========================*/}
        <div className="form-field">
          <label>Age</label>
          <input
            type="number"
            id="age"
            {...register("age", {
              required: {
                value: true,
                message: "Age is required", // Registering age as required with an error message.
              },
              valueAsNumber: true, // Treats the value as a number when submitting.
              disabled: true, // when disabled use hookform the value bocomes undefined and the validation if also disabled.
            })}
          />
          <p>{errors.age?.message}</p>
        </div>

        {/*===================== Form field for date handle, numaric value ========================*/}
        <div className="form-field">
          <label>DOB</label>
          <input
            type="date"
            id="dob"
            {...register("dateOfBirth", {
              required: {
                value: true,
                message: "Date of birth required", // Registering date of birth as required.
              },
              valueAsDate: true, // Treats the value as a date when submitting.
            })}
          />
          <p>{errors.dateOfBirth?.message}</p>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            className={`${isSubmitting ? "text-red-600" : ""}`}
            type="submit" // This button submits the form when clicked.
            disabled={!isValid || isSubmitting} // The button is disabled (unclickable) if the form is either unmodified or contains invalid data.
          >
            Submit
          </button>

          <button type="button" onClick={handleGetValues}>
            Get Values
          </button>
          <button type="button" onClick={() => reset()}>
            Reset
          </button>
          <button type="button" onClick={handleSetValue}>
            Set Value
          </button>
        </div>
      </form>

      <DevTool control={control} />
    </div>
  );
};

export default HookFormAditiolan;
