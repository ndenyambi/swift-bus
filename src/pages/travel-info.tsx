import { Button, SelectInput } from "@/components";
import { agencies, travelTime } from "@/utils/data";
import React, { ChangeEvent, FormEvent, useState } from "react";

const TravelInformation = () => {
  const agencyData = agencies.map((l) => ({ id: l, name: l }));
  const time = travelTime.map((t) => ({ id: t, name: t }));

  const [data, setData] = useState({
    agency: "",
    tickets: 1,
    date: null,
    time: "",
  });

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setData({ ...data, [id]: value });
  };

  const handeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-8">
          <div className="text-lg">Step 2 of 6</div>
          <div className="text-3xl mt-1 font-semibold">Travel Details</div>
        </div>
        <div className="p-3">
          <form onSubmit={handeSubmit}>
            <div className="space-y-4">
              <SelectInput
                onChange={handleChange}
                label="Bus Agency"
                id="agency"
                data={agencyData}
                placeholder="Select your preferred Agency"
                value={data.agency}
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
            <div className="flex justify-center gap-5 mt-10 mb-2 items-center">
              <Button text="Back" state="outline" className="w-28" href="/" />
              <Button text="Next" className="w-28" type="submit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TravelInformation;
