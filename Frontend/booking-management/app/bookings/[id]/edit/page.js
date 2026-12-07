import BookingForm from "../../../../components/BookingForm";
export default async function UpdateBookingPage({ params }) {
  const { id } = await params;
  return <BookingForm mode="edit" bookingId={id} />;
}
