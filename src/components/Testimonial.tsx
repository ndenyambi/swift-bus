import { ITestimonial } from "@/utils/interface";
import Image from "next/image";
import React from "react";

const Testimonial = ({ feedback, image, name, travelWith }: ITestimonial) => {
  return (
    <div className="bg-gray-50 p-3 rounded-md">
      <div className="flex justify-between items-center">
        <div>
          <div className="font-semibold capitalize">{name}</div>
          <div className="text-sm italic">- Travelled with {travelWith}</div>
        </div>
        <Image
          src={image}
          width={50}
          height={50}
          alt={name}
          className="size-10 object-cover rounded-full"
        />
      </div>
      <hr className="my-2" />
      <div className="text-sm">{feedback}</div>
    </div>
  );
};

export default Testimonial;
