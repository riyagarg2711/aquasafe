"use client";
import { useForm } from "react-hook-form";
import CustomInput from "../ui/form/CustomInput";
import TextArea from "../ui/form/TextArea";
import FieldErrorMessage from "../ui/form/FieldErrorMessage";
import SubmitPrimaryButton from "../ui/button/SubmitPrimaryButton";
import OutlineButton from "../ui/button/OutlineButton";
import { useSubmitForm } from "@/app/customHooks/useSubmitForm";
import ErrorDisplay from "./ErrorDisplay";

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  state: string;
  country: string;
  referral_source?: string;
  message: string;
  preferred_contact_method: string;
  whatsapp_type: string;
};

const ContactForm = () => {
  const { submitForm, loading, error, setError } = useSubmitForm();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const onSubmit = (data: any) => {
    submitForm(data, reset);
  };
  const resetForm = () => {
    reset();
  };

  return (
    <>
      <form onSubmit={!loading ? (e) => handleSubmit(onSubmit)(e) : () => {}}>
        <div className="grid md:grid-cols-2 gap-2 pb-2 md:pb-3">
          <CustomInput
            type="text"
            id="name"
            label="*Your Name"
            register={{
              ...register("name", {
                required: "Please Enter Your Name",
                validate: (value) => {
                  if (value && value.trim() === "") {
                    return "Field cannot contain only spaces";
                  }
                  return true;
                },
              }),
            }}
            error={errors.name}
          />
          <CustomInput
            type="text"
            id="company"
            label="Company Name"
            register={{
              ...register("company"),
            }}
          />
          <CustomInput
            type="text"
            id="email"
            label="*Your Email"
            register={{
              ...register("email", {
                required: "Please enter your email address",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "Please enter a valid email",
                },
              }),
            }}
            error={errors.email}
          />
          <CustomInput
            type="text"
            id="phone"
            label="*Your Phone"
            register={{
              ...register("phone", {
                required: "Please enter your phone number",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Please enter a valid phone number.",
                },
              }),
            }}
            error={errors.phone}
          />
          <CustomInput
            type="text"
            id="state"
            label="State/Province"
            register={{
              ...register("state"),
            }}
          />
          <CustomInput
            type="text"
            id="country"
            label="Country"
            register={{
              ...register("country"),
            }}
          />
        </div>
        <TextArea
          id="message"
          label="Type your message"
          register={{
            ...register("message"),
          }}
        />
        <CustomInput
          type="text"
          id="referral_source"
          label="How did you hear about us?"
          register={{
            ...register("referral_source"),
          }}
          error={errors.referral_source}
        />
        <div className="text-sm lg:text-base text-primary pb-3">
          <p className="pb-2">Preferred Method Of Contact*</p>
          <label htmlFor="call">
            <input
              type="radio"
              id="call"
              value="Phone"
              {...register("preferred_contact_method", {
                required: "Please select a contact method",
              })}
              className="accent-primary mr-2"
            />
            Phone
          </label>{" "}
          <label htmlFor="mail" className="ml-2">
            <input
              type="radio"
              id="mail"
              value="Email"
              {...register("preferred_contact_method", {
                required: "Please select a contact method",
              })}
              className="accent-primary mr-2"
            />
            Email
          </label>
          <label htmlFor="whatsapp" className="ml-3">
            <input
              type="radio"
              id="whatsapp"
              value="Whatsapp"
              {...register("preferred_contact_method", {
                required: "Please select a contact method",
              })}
              className="accent-primary mr-2"
            />
            Whatsapp
          </label>
          <FieldErrorMessage error={errors.preferred_contact_method} />
        </div>
        {error && <ErrorDisplay setError={setError} />}
        <div className="flex gap-4">
          <SubmitPrimaryButton
            text={loading ? "Sending..." : "Send"}
            bApply={true}
            disable={`${
              loading ? "cursor-not-allowed pointer-events-none" : ""
            }`}
          />
          <OutlineButton text="Reset" onClick={resetForm} />
        </div>
      </form>
    </>
  );
};

export default ContactForm;
