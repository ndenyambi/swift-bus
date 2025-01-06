import { IButton } from "@/utils/interface";
import { useRouter } from "next/router";
import React from "react";

const Button = ({
  text,
  href,
  onClick,
  type = "button",
  state = "primary",
  className,
}: IButton) => {
  const router = useRouter();

  const handleClick = () => {
    if (href) router.push(href);
    else if (onClick) onClick();
  };

  return (
    <button
      className={`${
        state === "primary"
          ? "bg-blue-600 text-white hover:opacity-90"
          : "bg-transparent text-neutral-900 border hover:text-white hover:bg-neutral-900 border-neutral-900"
      } py-2 px-6 rounded-full ${className}`}
      onClick={handleClick}
      type={type}
    >
      {text}
    </button>
  );
};

export default Button;
