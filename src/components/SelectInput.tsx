import { ISelectInput } from "@/utils/interface";
import React from "react";

const SelectInput = ({
  data,
  id,
  label,
  onChange,
  value,
  placeholder,
}: ISelectInput) => {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} onChange={onChange} value={value}>
        <option value={typeof value === "number" ? 0 : ""}>
          {placeholder}
        </option>
        {data.map((item, key) => (
          <option key={key} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
