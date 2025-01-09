import { Button } from "@/components";
import { RootState, updateTicketDetails } from "@/store";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Seats = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const totalSeats: number = 20;
  const bookedSeats: number[] = [3, 7, 15, 18, 10]; // Example booked seat numbers
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  // Get ticket details from store
  const { seatNumbers } = useSelector((state: RootState) => state.ticket);

  // Update seat numbers from what is in the store
  useEffect(() => {
    setSelectedSeats(seatNumbers);
  }, [seatNumbers]);

  const handleSeatClick = (seatNumber: number) => {
    if (!selectedSeats.includes(seatNumber)) {
      setSelectedSeats((prev) => [...prev, seatNumber]);
    } else {
      setSelectedSeats((prev) => prev.filter((seat) => seat !== seatNumber));
    }
  };

  const saveSeats = () => {
    // Validate data
    if (selectedSeats.length < 1) {
      return alert("Select at least one seat");
    }

    dispatch(updateTicketDetails({ seatNumbers: selectedSeats }));
    router.push("/ticket-summary");
  };

  const renderSeats = () => {
    const seats = [];
    for (let i = 1; i <= totalSeats; i++) {
      const isBooked = bookedSeats.includes(i);
      const isSelected = selectedSeats.includes(i);

      seats.push(
        <div
          key={i}
          onClick={() => !isBooked && handleSeatClick(i)}
          className={`w-12 h-12 flex items-center justify-center rounded-full text-white cursor-pointer 
            ${
              isBooked
                ? "bg-red-500 cursor-not-allowed"
                : isSelected
                ? "bg-green-500"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          style={{
            position: "relative",
            pointerEvents: isBooked ? "none" : "auto",
          }}
        >
          {i}
          {isBooked && (
            <span
              className="absolute text-xl text-white font-bold"
              style={{ top: 0, right: 0 }}
            >
              ✖
            </span>
          )}
        </div>
      );
    }
    return seats;
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-4">
          <div className="text-lg">Step 4 of 6</div>
          <div className="text-3xl mt-1 font-semibold">Choose Your Seats</div>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-5 gap-4 justify-items-center">
            {renderSeats()}
          </div>
        </div>
        <div className="p-3">
          <div className="text-center mt-4">
            <span className="font-semibold">Selected Seats:</span>{" "}
            {selectedSeats.length > 0
              ? selectedSeats.join(", ")
              : "None selected"}
          </div>
        </div>
        <div className="flex justify-center gap-5 mt-6 mb-3 items-center">
          <Button
            text="Back"
            state="outline"
            className="w-28"
            href="/personal-details"
          />
          <Button text="Next" className="w-28" onClick={saveSeats} />
        </div>
      </div>
    </div>
  );
};

export default Seats;
