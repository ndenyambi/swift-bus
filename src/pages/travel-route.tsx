import { Button, SelectInput } from "@/components";
import { RootState, updateTicketDetails } from "@/store";
import { cities } from "@/utils/data";
import { useRouter } from "next/router";
import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const TravelRoute = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const locations = cities.map((l) => ({ id: l, name: l }));

  // Get ticket details from store
  const { from, to } = useSelector((state: RootState) => state.ticket);
  const [data, setData] = useState({
    from: "",
    to: "",
  });

  // Set initial data to what is in the store
  useEffect(() => {
    setData({ from, to });
  }, [from, to]);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setData({ ...data, [id]: value });
  };

  const handeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
    dispatch(updateTicketDetails({ ...data }));
    router.push("/travel-details");
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-8">
          <div className="text-lg">Step 1 of 6</div>
          <div className="text-3xl mt-1 font-semibold">Travel Route</div>
        </div>
        <div className="p-3">
          <form onSubmit={handeSubmit}>
            <div className="space-y-4">
              <SelectInput
                onChange={handleChange}
                label="Where are you traveling from?"
                id="from"
                data={locations}
                placeholder="Departure Location"
                value={data.from}
                required
              />
              <SelectInput
                onChange={handleChange}
                label="Where will you like to go?"
                id="to"
                data={locations}
                placeholder="Travel Destination"
                value={data.to}
                required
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

export default TravelRoute;
