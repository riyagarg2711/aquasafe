import React, { useState } from "react";
import type { UseFormRegisterReturn, FieldError, Merge } from "react-hook-form";
import FieldErrorMessage from "./FieldErrorMessage";
import { productsDropdownList } from "@/app/utils/formMetaData";
import { ChevronDown } from "lucide-react";
import useClickOutside from "@/app/customHooks/useClickOutside";

type CustomInputProps = {
  products: string[];
  error?: FieldError | Merge<FieldError, (FieldError | undefined)[]>;
  register: UseFormRegisterReturn; // this is the return type of register("fieldName")
};

const MultipleChecks = ({ error, register, products }: CustomInputProps) => {
  const [open, setOpen] = useState(-1);
  const { dropdownRef } = useClickOutside(() => setOpen(-1));

  const isRole = products ? (products.length !== 0 ? true : false) : false;

  const handleShowDropdown = () => {
    setOpen((prevIndex) => (prevIndex === 1 ? -1 : 1));
  };
  return (
    <>
      <div className="relative" ref={dropdownRef}>
        <p
          onClick={() => handleShowDropdown()}
          className={`w-full border border-lightBlue100 cursor-pointer text-primary rounded-md py-4 px-3 text-sm lg:text-base`}
        >
          {isRole ? `Products (${products.length})` : "Select Product"}
          <ChevronDown
            size={24}
            className={`font-poppins text-secondary absolute right-2 top-4 cursor-pointer font-semibold ${
              open === 1 ? "rotate-180" : ""
            }`}
          />
        </p>
        <div
          className={`bg-white text-black w-full rounded absolute border border-lightBlue100 py-2 left-0 z-9999 shadow-xl transition-all ease-in-out duration-300 px-3 ${
            open === 1 ? "grid opacity-100" : "invisible opacity-0"
          }`}
        >
          <ul className="h-40 overflow-y-scroll">
            {productsDropdownList.map((item: any, ind: number) => {
              return (
                <li
                  key={ind}
                  className="flex w-full capitalize px-1 text-sm lg:text-base text-black100 cursor-pointer border-b-1 border-b-lightBlue100 py-1"
                >
                  <input
                    type="checkbox"
                    id={item.value}
                    value={item.value}
                    {...register}
                    className="cursor-pointer accent-secondary"
                  />
                  <label
                    htmlFor={item.value}
                    className="cursor-pointer pl-1 flex w-full"
                  >
                    {item.name}
                  </label>
                  <br></br>
                </li>
              );
            })}
          </ul>
        </div>
        <FieldErrorMessage error={error} />
      </div>
    </>
  );
};
export default MultipleChecks;
