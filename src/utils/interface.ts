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
  value: number | string | Date | null;
  label: string;
  id: string;
  required?: boolean;
  onChange?: ChangeEventHandler<HTMLSelectElement | HTMLInputElement>;
  className?: string;
  disabled?: boolean;
}

export interface ISelectInput extends Input {
  data: Data[];
}

export interface ITextInput extends Input {
  type: HTMLInputTypeAttribute;
  min?: string | number;
}

type Data = {
  id: number | string;
  name: string;
};

export type TicketType = "increment" | "decrement";

export interface TravelDetailsData {
  agency: string;
  numberOfTickets: number;
  travelDate: null | Date;
  travelTime: string;
  ticketPrice: null | number;
}

export interface PersonalDetailsData {
  name: string;
  email: string;
  phone: string;
  idCardNumber: string;
}

export type Service = "MTN" | "ORANGE";

export interface PaymentData {
  phone: string;
  service?: Service;
}
