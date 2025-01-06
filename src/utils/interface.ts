import { ChangeEventHandler, HTMLInputTypeAttribute } from "react";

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

interface Input {
  placeholder?: string;
  value: number | string;
  label: string;
  id: string;
  onChange: ChangeEventHandler<HTMLSelectElement | HTMLInputElement>;
}

export interface ISelectInput extends Input {
  data: Data[];
}

export interface ITextInput extends Input {
  type: HTMLInputTypeAttribute;
}

type Data = {
  id: number | string;
  name: string;
};

export type TicketType = "increment" | "decrement";
