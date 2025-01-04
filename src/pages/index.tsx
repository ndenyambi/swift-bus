import { Button, Carousel, Testimonial } from "@/components";
import { testimonials } from "@/utils/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaStar } from "react-icons/fa6";
import { SwiperSlide } from "swiper/react";

const HomePage = () => {
  return (
    <div className="flex flex-col items-center h-screen bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-5 h-full">
        <div className="bg-blue-500 p-3">
          <div>Welcome to</div>
          <div className="text-3xl">swiftBus</div>
          <div>The future of bus booking</div>
          <div className="flex justify-center">
            <Image src={"/images/bus.png"} width={150} height={150} alt="Bus" />
          </div>
        </div>
        <div className="p-3">
          <Carousel>
            {testimonials.map((testimonial, key) => (
              <SwiperSlide key={key}>
                <Testimonial {...testimonial} />
              </SwiperSlide>
            ))}
          </Carousel>
          <div className="flex mt-2 flex-col justify-center items-center sm:flex-row gap-2 sm:gap-5">
            <div className="flex">
              {testimonials.map((testimonial, key) => (
                <Image
                  key={key}
                  src={testimonial.image}
                  width={50}
                  height={50}
                  alt={testimonial.name}
                  className="size-8 border border-white -me-2 object-cover rounded-full"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex gap-2 justify-center sm:justify-start text-yellow-400">
                {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <div className="text-xs">What people say about us</div>
            </div>
          </div>
          <div className="text-center mt-5">
            <Button />
            <div className="mt-3 text-sm">
              Have a question?{" "}
              <Link href={"#"} className="text-blue-500 hover:underline">
                Chat with us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
