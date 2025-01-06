import { ChangeEventHandler } from "react";

export interface ITestimonial {
  name: string;
  image: string;
  travelWith: string;
  feedback: string;
}

export interface IButton {
  state?: "outline" | "primary";
  text: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export interface ISelectInput {
  placeholder: string;
  value: number | string;
  label: string;
  data: Data[];
  id: string;
  onChange: ChangeEventHandler<HTMLSelectElement>;
}

type Data = {
  id: number | string;
  name: string;
};
