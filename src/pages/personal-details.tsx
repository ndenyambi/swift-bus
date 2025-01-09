import { Button, TextInput } from "@/components";
import { RootState, updateTicketDetails } from "@/store";
import { PersonalDetailsData } from "@/utils/interface";
import { useRouter } from "next/router";
import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const PersonalDetails = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  // Get ticket details from store
  const { name, email, phone, idCardNumber } = useSelector(
    (state: RootState) => state.ticket
  );

  const [data, setData] = useState<PersonalDetailsData>({
    name: "",
    email: "",
    phone: "",
    idCardNumber: "",
  });

  // Set initial data to what is in the store
  useEffect(() => {
    setData({ name, email, phone, idCardNumber });
  }, [name, email, phone, idCardNumber]);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setData({ ...data, [id]: value });
  };

  const handeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(data);
    dispatch(updateTicketDetails({ ...data }));
    router.push("/seats");
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gray-200">
      <div className="max-w-96 w-full bg-white shadow-xl sm:my-3">
        <div className="bg-blue-600 text-center text-white px-3 py-4">
          <div className="text-lg">Step 3 of 6</div>
          <div className="text-3xl mt-1 font-semibold">Personal Details</div>
        </div>
        <div className="p-3">
          <form onSubmit={handeSubmit}>
            <div className="space-y-2">
              <TextInput
                type="text"
                label="Full Name"
                id="name"
                placeholder="John Doe"
                value={data.name}
                onChange={handleChange}
                required
              />
              <TextInput
                type="email"
                label="Email"
                id="email"
                placeholder="johndoe@example.com"
                value={data.email}
                onChange={handleChange}
                required
              />
              <TextInput
                type="tel"
                label="Phone Number"
                id="phone"
                placeholder="675876098"
                value={data.phone}
                onChange={handleChange}
                required
              />
              <TextInput
                type="text"
                label="ID Card Number"
                id="idCardNumber"
                placeholder="108274383"
                value={data.idCardNumber}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex justify-center gap-5 mt-6 mb-2 items-center">
              <Button
                text="Back"
                state="outline"
                className="w-28"
                href="/travel-details"
              />
              <Button text="Next" className="w-28" type="submit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
