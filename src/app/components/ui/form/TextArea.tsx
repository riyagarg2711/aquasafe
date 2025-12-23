import { UseFormRegisterReturn, FieldError } from "react-hook-form";

type CustomInput = {
  id: string;
  label: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
};

function TextArea({ id, label, register, error }: CustomInput) {
  return (
    <div className="relative w-full mb-2">
      <textarea
        id={id}
        {...register}
        placeholder=""
        className="peer w-full border border-[#a5e2f1] rounded-md px-2 pt-6 pb-2 text-sm text-primary placeholder-transparent focus:outline-none focus:ring-1 focus:ring-[#a0e4f5] focus:border-[#a0e4f5]"
      />
      <label
        htmlFor={id}
        className="absolute left-2 top-2 text-sm text-primary transition-all peer-placeholder-shown:top-4 max-lg:peer-placeholder-shown:text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-primary peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-600 "
      >
        {label}
      </label>
      <p
        className={`text-red-500 font-figtree text-xs h-4 -mt-2 ${
          error ? "visible" : "invisible"
        }`}
      >
        {error?.message}
      </p>
    </div>
  );
}

export default TextArea;
