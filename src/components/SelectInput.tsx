import { ISelectInput } from "@/utils/interface";
import React from "react";
import { FaChevronDown } from "react-icons/fa6";

const SelectInput = ({
  data,
  id,
  label,
  onChange,
  value,
  placeholder,
  required,
  disabled,
}: ISelectInput) => {
  return (
    <div className="text-sm">
      <label htmlFor={id} className="font-semibold block mb-1">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          onChange={onChange}
          value={value as string | number}
          className="w-full focus:outline-none border rounded-md p-3 appearance-none"
          required={required}
          disabled={disabled}
        >
          <option value={typeof value === "number" ? 0 : ""}>
            {placeholder}
          </option>
          {data.map((item, key) => (
            <option key={key} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <FaChevronDown
          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-800"
          size={13}
        />
      </div>
    </div>
  );
};

export default SelectInput;
