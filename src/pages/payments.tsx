import { Button, SelectInput, TextInput } from "@/components";
import { RootState } from "@/store";
import { Service } from "@/utils/interface";
import React, { FormEvent, useState } from "react";
import { useSelector } from "react-redux";

const PersonalDetails = () => {
  const [service, setService] = useState<Service | undefined>(undefined);
  const { bookingFee, ticketPrice, numberOfTickets, phone } = useSelector(
    (state: RootState) => state.ticket
  );

  const totalPrice = numberOfTickets * (ticketPrice as number) + bookingFee;

  const handeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ service, phone });
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-4">
          <div className="text-lg">Step 6 of 6</div>
          <div className="text-3xl mt-1 font-semibold">
            Pay - {totalPrice?.toLocaleString()} XAF
          </div>
        </div>
        <div className="p-3">
          <form onSubmit={handeSubmit}>
            <div className="space-y-2">
              <SelectInput
                label="Service"
                id="service"
                data={["MTN", "ORANGE"].map((i) => ({ id: i, name: i }))}
                placeholder="Select..."
                value={service as Service}
                onChange={(e) => setService(e.target.value as Service)}
                required
              />
              <TextInput
                type="tel"
                label="Phone Number"
                value={phone}
                disabled
                id="phone"
              />
            </div>
            <div className="flex justify-center gap-5 mt-6 mb-2 items-center">
              <Button
                text="Back"
                state="outline"
                className="w-28"
                href="/ticket-summary"
              />
              <Button text="Pay" className="w-28" type="submit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
