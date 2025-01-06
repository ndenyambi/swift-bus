import { ITextInput } from "@/utils/interface";
import React from "react";

const TextInput = ({
  id,
  label,
  onChange,
  placeholder,
  value,
  type,
}: ITextInput) => {
  return (
    <div className="text-sm">
      <label htmlFor={id} className="font-semibold block mb-1">
        {label}
      </label>
      <input
        id={id}
        onChange={onChange}
        type={type}
        value={value}
        placeholder={placeholder}
        className="w-full focus:outline-none border rounded-md p-3 appearance-none"
      />
    </div>
  );
};

export default TextInput;
