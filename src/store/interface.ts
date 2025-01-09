export interface TicketDetails {
  agency: string;
  from: string;
  to: string;
  travelDate: Date | null | string;
  travelTime: string;
  name: string;
  phone: string;
  email: string;
  bookingFee: number;
  ticketPrice: number | null;
  numberOfTickets: number;
  seatNumbers: number[];
  idCardNumber: string;
}
