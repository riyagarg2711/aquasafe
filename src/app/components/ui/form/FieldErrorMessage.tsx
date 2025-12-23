import type { UseFormRegisterReturn, FieldError, Merge } from "react-hook-form";

type CustomInput = {
  error?: FieldError | Merge<FieldError, (FieldError | undefined)[]>;
};

function FieldErrorMessage({ error }: CustomInput) {
  return (
    <p
      className={`text-red-500 font-figtree text-xs h-4 ${
        error ? "visible" : "invisible"
      }`}
    >
      {error?.message}
    </p>
  );
}

export default FieldErrorMessage;
