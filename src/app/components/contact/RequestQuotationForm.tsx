"use client";
import { useForm } from "react-hook-form";
import CustomInput from "../ui/form/CustomInput";
import TextArea from "../ui/form/TextArea";
import SubmitPrimaryButton from "../ui/button/SubmitPrimaryButton";
import OutlineButton from "../ui/button/OutlineButton";
import MultipleChecks from "../ui/form/MultiChecksDropdown";
import { queryTypes } from "@/app/utils/formMetaData";
import Dropdown from "../ui/form/Dropdown";
import { useSubmitForm } from "@/app/customHooks/useSubmitForm";
import ErrorDisplay from "./ErrorDisplay";

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  installation_location: string;
  selected_products: string[];
  query_type_description: string;
};

const RequestQuotationForm = () => {
  const { submitForm, loading, error, setError } = useSubmitForm();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    control,
    setValue,
    clearErrors,
  } = useForm<FormValues>({
    defaultValues: {
      selected_products: [],
    },
  });

  const { selected_products, query_type_description } = watch();

  const onSubmit = (data: any) => {
    submitForm(data, reset);
  };
  const resetForm = () => {
    reset();
    clearErrors();
  };

  return (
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
        <MultipleChecks
          register={{
            ...register("selected_products", {
              required: "Please select products",
            }),
          }}
          error={errors.selected_products}
          products={selected_products}
        />
        <Dropdown
          name="query_type_description"
          placeholder="*Select Query Type"
          options={queryTypes}
          keyName="name"
          id="id"
          register={{
            ...register("query_type_description", {
              required: "Please select any query type",
            }),
          }}
          selectedVal={query_type_description}
          error={errors.query_type_description}
          setValue={setValue}
        />
      </div>
      <CustomInput
        type="text"
        id="installation_location"
        label="Installation Location"
        register={{
          ...register("installation_location"),
        }}
      />
      <TextArea
        id="message"
        label="Additional Info"
        register={{
          ...register("message"),
        }}
      />
      {error && <ErrorDisplay setError={setError} />}
      <div className="flex gap-4">
        <SubmitPrimaryButton
          text={loading ? "Sending..." : "Send"}
          bApply={true}
          disable={`${loading ? "cursor-not-allowed pointer-events-none" : ""}`}
        />
        <OutlineButton text="Cancel" onClick={resetForm} />
      </div>
    </form>
  );
};

export default RequestQuotationForm;
