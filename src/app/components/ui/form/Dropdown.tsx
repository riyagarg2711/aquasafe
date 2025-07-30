import { useState } from "react";
import type {
  FieldError,
  Merge,
  UseFormSetValue,
  UseFormRegisterReturn,
} from "react-hook-form";
import { ChevronDown } from "lucide-react";
import FieldErrorMessage from "./FieldErrorMessage";
import useClickOutside from "@/app/customHooks/useClickOutside";

type Option = {
  id: string;
  name: string;
};

type DropdownProps<K1 extends keyof Option, K2 extends keyof Option> = {
  name: string;
  placeholder: string;
  options: Option[];
  keyName: K1;
  id: K2;
  selectedVal: string;
  error?: FieldError | Merge<FieldError, (FieldError | undefined)[]>;
  setValue: UseFormSetValue<any>;
  register: UseFormRegisterReturn;
};

const Dropdown = <K1 extends keyof Option, K2 extends keyof Option>({
  name,
  placeholder,
  keyName,
  id,
  register,
  options,
  setValue,
  selectedVal,
  error,
}: DropdownProps<K1, K2>) => {
  const [open, setOpen] = useState(false);
  const { dropdownRef } = useClickOutside(() => setOpen(false));

  const getOptionNameById = (inputId: string) => {
    const option = options.find((item) => item[id] === inputId);
    return option ? option[keyName] : "";
  };

  const handleShowDropdown = () => setOpen((prev) => !prev);

  const handleOptionClick = (value: string) => {
    setValue(name, value, { shouldValidate: true });
    setOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={handleShowDropdown} className="cursor-pointer relative">
        {selectedVal && (
          <span className="absolute left-3 top-4 bg-white text-sm lg:text-base text-primary">
            {getOptionNameById(selectedVal)}
          </span>
        )}
        <ChevronDown
          size={24}
          className={`absolute right-2 top-4 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
        <input
          type="text"
          readOnly
          value={getOptionNameById(selectedVal)}
          placeholder={placeholder}
          {...register}
          className={`w-full border border-lightBlue100 cursor-pointer text-primary placeholder:text-primary rounded-md py-4 px-3 text-sm lg:text-base focus:outline-none focus:ring-1 focus:ring-[#a0e4f5] focus:border-[#a0e4f5] ${
            error ? "border-red-500" : "border-lg4"
          }`}
        />
      </div>

      {open && (
        <div className="bg-white text-black w-full rounded absolute border border-lightBlue100 py-2 left-0 z-9999 shadow-xl transition-all ease-in-out duration-300 px-3">
          <ul className={`max-h-40 overflow-y-auto`}>
            {options.map((item) => (
              <li
                key={item[id]}
                onClick={() => handleOptionClick(item[id])}
                className={`flex w-full capitalize px-1 text-sm lg:text-base text-black100 cursor-pointer border-b-1 border-b-lightBlue100 py-1 ${
                  selectedVal === item[id] ? "bg-lb3" : ""
                }`}
              >
                {item[keyName]}
              </li>
            ))}
          </ul>
        </div>
      )}
      <FieldErrorMessage error={error} />
    </div>
  );
};

export default Dropdown;
