import { ITextInput } from "@/utils/interface";
import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaChevronDown } from "react-icons/fa6";

const TextInput = ({
  id,
  label,
  onChange,
  placeholder,
  value,
  type,
  className,
  required,
  disabled,
  min,
}: ITextInput) => {
  // Wrapper function for DatePicker's onChange
  const handleDateChange = (date: Date | null) => {
    if (date) {
      const event = {
        target: {
          id,
          value: date,
        },
      } as unknown as React.ChangeEvent<HTMLInputElement>; // Cast the custom event to match React.ChangeEvent

      onChange?.(event); // Safely call onChange if it's provided
    }
  };

  return (
    <div className="text-sm">
      <label htmlFor={id} className="font-semibold block mb-1">
        {label}
      </label>
      {type === "date" ? (
        <div className="relative">
          <DatePicker
            selected={value as Date | null}
            placeholderText={placeholder}
            onChange={handleDateChange}
            className="w-full focus:outline-none border rounded-md p-3 appearance-none"
            wrapperClassName="w-full"
            dateFormat="MMM dd, yyyy"
            required={required}
            disabled={disabled}
          />
          <FaChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-800"
            size={13}
          />
        </div>
      ) : (
        <input
          id={id}
          onChange={onChange}
          type={type}
          value={value as string | number}
          placeholder={placeholder}
          className={`w-full focus:outline-none border rounded-md p-3 appearance-none ${className}`}
          required={required}
          disabled={disabled}
          min={min}
        />
      )}
    </div>
  );
};

export default TextInput;
