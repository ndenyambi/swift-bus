import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TicketDetails } from "./interface";

const initialState: TicketDetails = {
  agency: "",
  from: "",
  to: "",
  travelDate: null,
  travelTime: "",
  name: "",
  phone: "",
  email: "",
  bookingFee: 500,
  ticketPrice: null,
  numberOfTickets: 1,
  idCardNumber: "",
  seatNumbers: [],
};

const ticketSlice = createSlice({
  name: "ticket",
  initialState,
  reducers: {
    updateTicketDetails(state, action: PayloadAction<Partial<TicketDetails>>) {
      Object.assign(state, action.payload);
    },
    resetTicketDetails(state) {
      Object.assign(state, initialState);
    },
  },
});

export const { updateTicketDetails, resetTicketDetails } = ticketSlice.actions;
export default ticketSlice.reducer;
