import { Button, SelectInput, TextInput } from "@/components";
import { RootState, updateTicketDetails } from "@/store";
import { agencies, travelTime as tT } from "@/utils/data";
import { TicketType, TravelDetailsData } from "@/utils/interface";
import { useRouter } from "next/router";
import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";

const TravelDetails = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const agencyData = agencies.map(({ name: l }) => ({ id: l, name: l }));
  const time = tT.map((t) => ({ id: t, name: t }));

  // Get ticket details from store
  const { agency, numberOfTickets, travelDate, travelTime, ticketPrice } =
    useSelector((state: RootState) => state.ticket);

  const [data, setData] = useState<TravelDetailsData>({
    agency: "",
    numberOfTickets: 1,
    travelDate: null,
    travelTime: "",
    ticketPrice: null,
  });

  // Set initial data to what is in the store
  useEffect(() => {
    setData({ agency, numberOfTickets, travelDate, travelTime, ticketPrice });
  }, [agency, numberOfTickets, travelDate, travelTime, ticketPrice]);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;

    // Update both the agency and price in one setData call
    if (id === "agency") {
      const agency = agencies.find((a) => a.name === value);
      const updatedData = { ...data, [id]: value };

      if (agency) {
        updatedData.ticketPrice = agency.price;
      }

      setData(updatedData);
    } else {
      // For other fields, just update the data normally
      setData({ ...data, [id]: value });
    }
  };

  const handeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
    dispatch(updateTicketDetails({ ...data }));
    router.push("/personal-details");
  };

  const changeTicket = (type: TicketType) => {
    setData((prevData) => ({
      ...prevData,
      numberOfTickets:
        type === "increment"
          ? prevData.numberOfTickets + 1
          : Math.max(1, prevData.numberOfTickets - 1),
    }));
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-4">
          <div className="text-lg">Step 2 of 6</div>
          <div className="text-3xl mt-1 font-semibold">Travel Details</div>
        </div>
        <div className="p-3">
          <form onSubmit={handeSubmit}>
            <div className="space-y-2">
              <SelectInput
                label="Bus Agency"
                id="agency"
                data={agencyData}
                placeholder="Select your preferred Agency"
                value={data.agency}
                onChange={handleChange}
                required
              />
              {data.ticketPrice && (
                <TextInput
                  id="ticketPrice"
                  value={`${data.ticketPrice.toLocaleString()} XAF`}
                  label="Ticket Price"
                  type="text"
                  className="text-center font-semibold"
                  disabled
                />
              )}
              <div className="flex justify-between gap-5 items-end">
                <TextInput
                  id="numberOfTickets"
                  value={data.numberOfTickets}
                  label="Number of Tickets"
                  onChange={handleChange}
                  type="number"
                  min={1}
                  required
                />
                <div className="flex border-2 border-blue-600 rounded-md items-center">
                  <button
                    className="px-5 py-3 hover:bg-blue-600 hover:text-white border-r-2 border-r-blue-600"
                    type="button"
                    onClick={() => changeTicket("decrement")}
                  >
                    <FaMinus />
                  </button>
                  <button
                    className="px-5 py-3 hover:bg-blue-600 hover:text-white"
                    type="button"
                    onClick={() => changeTicket("increment")}
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
              <TextInput
                type="date"
                id="travelDate"
                label="Departure Date"
                value={data.travelDate}
                onChange={handleChange}
                placeholder="Select Date"
                required
              />
              <SelectInput
                onChange={handleChange}
                label="Travel Time"
                id="travelTime"
                data={time}
                placeholder="Select your Travel Time"
                value={data.travelTime}
                required
              />
            </div>
            <div className="flex justify-center gap-5 mt-6 mb-2 items-center">
              <Button
                text="Back"
                state="outline"
                className="w-28"
                href="/travel-route"
              />
              <Button text="Next" className="w-28" type="submit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TravelDetails;
