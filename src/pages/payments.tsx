import { Button, SelectInput, TextInput } from "@/components";
import { PaymentData, Service } from "@/utils/interface";
import { useRouter } from "next/router";
import React, { ChangeEvent, FormEvent, useState } from "react";

const PersonalDetails = () => {
  const router = useRouter();

  const [data, setData] = useState<PaymentData>({ phone: "" });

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
        <div className="bg-blue-600 text-center text-white px-3 py-4">
          <div className="text-lg">Step 6 of 6</div>
          <div className="text-3xl mt-1 font-semibold">Pay - 5,000 XAF</div>
        </div>
        <div className="p-3">
          <form onSubmit={handeSubmit}>
            <div className="space-y-2">
              <SelectInput
                label="Service"
                id="service"
                data={["MTN", "ORANGE"].map((i) => ({ id: i, name: i }))}
                placeholder="Select..."
                value={data.service as Service}
                onChange={handleChange}
              />
              <TextInput
                type="tel"
                label="Phone Number"
                id="phone"
                placeholder="675876098"
                value={data.phone}
                onChange={handleChange}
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
