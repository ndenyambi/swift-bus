import { Button } from "@/components";
import { RootState } from "@/store";
import React from "react";
import { useSelector } from "react-redux";

const TicketSummary = () => {
  const {
    agency,
    from,
    to,
    travelDate,
    travelTime,
    name,
    phone,
    email,
    bookingFee,
    ticketPrice,
    numberOfTickets,
    idCardNumber,
    seatNumbers,
  } = useSelector((state: RootState) => state.ticket);

  const totalPrice = numberOfTickets * (ticketPrice as number) + bookingFee;

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-4">
          <div className="text-base">Step 5 of 6</div>
          <div className="text-2xl mt-1 font-semibold">Ticket Summary</div>
        </div>
        <div className="p-5 text-sm">
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span className="font-semibold">Agency:</span>
              <span>{agency}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Travel Destination:</span>
              <span>
                {from} - {to}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Travel Date:</span>
              <span>
                {travelTime} of{" "}
                {new Intl.DateTimeFormat("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "2-digit",
                }).format(new Date(travelDate as string))}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Name:</span>
              <span>{name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Phone:</span>
              <span>{phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Email:</span>
              <span>{email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">ID Card Number:</span>
              <span>{idCardNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Booking Fee:</span>
              <span>{bookingFee?.toLocaleString()} XAF</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Ticket Price (per seat):</span>
              <span>{(ticketPrice as number)?.toLocaleString()} XAF</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Number of Tickets:</span>
              <span>{numberOfTickets}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Seat Numbers:</span>
              <span>{seatNumbers.join(", ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Total Price:</span>
              <span className="font-bold">
                {totalPrice?.toLocaleString()} XAF
              </span>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-5 my-2 items-center">
          <Button text="Back" state="outline" className="w-28" href="/seats" />
          <Button text="Next" className="w-28" href="/payments" />
        </div>
      </div>
    </div>
  );
};

export default TicketSummary;
