import { Button, SelectInput, TextInput } from "@/components";
import { RootState } from "@/store";
import { Service } from "@/utils/interface";
import React, { FormEvent, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import sweetAlert from "@/utils/alert";
import { useRouter } from "next/router";

const PersonalDetails = () => {
  const router = useRouter();
  const [service, setService] = useState<Service | undefined>(undefined);
  const { bookingFee, ticketPrice, numberOfTickets, phone } = useSelector(
    (state: RootState) => state.ticket
  );
  const [loading, setLoading] = useState<boolean>(false);

  const totalPrice = numberOfTickets * (ticketPrice as number) + bookingFee;

  const handeSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ service, phone });
    setLoading(true);

    // Send payment request
    try {
      let res = await triggerPayment();
      console.log(res.data);
      const { ticket_reference: ticket_id, status } = res.data;
      if (ticket_id) {
        while (status === "PENDING") {
          res = await triggerPayment(ticket_id);
          console.log(res.data);
          if (res.data.status === "SUCCESSFUL") {
            await sweetAlert(
              "success",
              "Payment successful! Your ticket has been sent to your email."
            );

            setTimeout(() => {
              router.push("/");
            }, 3000);
            break;
          } else if (res.data.status === "FAILED") {
            await sweetAlert("error", "Payment failed");
            break;
          }
        }
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const triggerPayment = async (ticket_id?: string) => {
    return await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/payment`, {
      phone: `237${phone}`,
      amount: "50",
      service,
      ...(ticket_id && { ticket_id }),
    });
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
            {!loading ? (
              <div className="flex justify-center gap-5 mt-6 mb-2 items-center">
                <Button
                  text="Back"
                  state="outline"
                  className="w-28"
                  href="/ticket-summary"
                />
                <Button text="Pay" className="w-28" type="submit" />
              </div>
            ) : (
              <div className="flex flex-col items-center mt-5">
                <div className="w-8 h-8 border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin" />
                <div className="text-sm font-semibold">
                  Dial *126# to confirm payment
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
