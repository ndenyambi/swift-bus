import { Button, SelectInput, TextInput } from "@/components";
import { agencies, travelTime } from "@/utils/data";
import { TicketType, TravelDetailsData } from "@/utils/interface";
import { useRouter } from "next/router";
import React, { ChangeEvent, FormEvent, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa6";

const TravelDetails = () => {
  const router = useRouter();
  const agencyData = agencies.map(({ name: l }) => ({ id: l, name: l }));
  const time = travelTime.map((t) => ({ id: t, name: t }));

  const [data, setData] = useState<TravelDetailsData>({
    agency: "",
    tickets: 1,
    date: null,
    time: "",
    price: null,
  });

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setData({ ...data, [id]: value });

    // Update price based on agency
    if (id === "agency") {
      const agency = agencies.find((a) => a.name === value);
      if (agency) {
        const { price } = agency;
        setData({ ...data, price });
      }
    }
  };

  const handeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
    router.push("/personal-details");
  };

  const changeTicket = (type: TicketType) => {
    setData((prevData) => ({
      ...prevData,
      tickets:
        type === "increment"
          ? prevData.tickets + 1
          : Math.max(1, prevData.tickets - 1),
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
              />
              {data.price && (
                <TextInput
                  id="price"
                  value={`${data.price.toLocaleString()} XAF`}
                  label="Ticket Price"
                  type="text"
                  className="text-center font-semibold"
                />
              )}
              <div className="flex justify-between gap-5 items-end">
                <TextInput
                  id="tickets"
                  value={data.tickets}
                  label="Number of Tickets"
                  onChange={handleChange}
                  type="number"
                />
                <div className="flex border-2 border-blue-600 rounded-md items-center">
                  <button
                    className="px-5 py-3 hover:bg-blue-600 hover:text-white border-r-2 border-r-blue-600"
                    onClick={() => changeTicket("decrement")}
                  >
                    <FaMinus />
                  </button>
                  <button
                    className="px-5 py-3 hover:bg-blue-600 hover:text-white"
                    onClick={() => changeTicket("increment")}
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
              <TextInput
                type="date"
                id="date"
                label="Departure Date"
                value={data.date}
                onChange={handleChange}
                placeholder="Select Date"
              />
              <SelectInput
                onChange={handleChange}
                label="Travel Time"
                id="time"
                data={time}
                placeholder="Select your Travel Time"
                value={data.time}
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
