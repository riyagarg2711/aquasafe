import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import FieldErrorMessage from "./FieldErrorMessage";

type CustomInputProps = {
  type: string;
  id: string;
  label: string;
  error?: FieldError;
  register: UseFormRegisterReturn; // this is the return type of register("fieldName")
};

function CustomInput({ type, id, label, error, register }: CustomInputProps) {
  return (
    <div className="relative w-full">
      <input
        type={type}
        id={id}
        {...register}
        placeholder=""
        className="peer w-full border border-lightBlue100 rounded-md px-2 pt-6 pb-2 text-sm text-primary placeholder-transparent focus:outline-none focus:ring-1 focus:ring-[#a0e4f5] focus:border-[#a0e4f5]"
      />
      <label
        htmlFor={id}
        className="absolute left-2 top-2 text-sm text-primary transition-all peer-placeholder-shown:top-4 max-lg:peer-placeholder-shown:text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-primary peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-600 "
      >
        {label}
      </label>
      <FieldErrorMessage error={error} />
    </div>
  );
}

export default CustomInput;
