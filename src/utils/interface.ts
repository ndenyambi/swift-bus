import { ChangeEventHandler } from "react";

export interface ITestimonial {
  name: string;
  image: string;
  travelWith: string;
  feedback: string;
}

export interface IButton {
  text: string;
  href?: string;
  onClick?: () => void;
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
