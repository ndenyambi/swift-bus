import { IButton } from "@/utils/interface";
import { useRouter } from "next/router";
import React from "react";

const Button = ({ text, href, onClick }: IButton) => {
  const router = useRouter();

  const handleClick = () => {
    if (href) router.push(href);
    else if (onClick) onClick();
  };

  return (
    <button
      className="bg-blue-600 text-white py-2 px-6 rounded-full"
      onClick={handleClick}
    >
      {text}
    </button>
  );
};

export default Button;
