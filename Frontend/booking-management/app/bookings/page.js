"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getBookings, setBookings, sampleBookings, statusNames } from "../../lib/bookings";

export default function BookingListPage() {
  const [bookings, setBookingList] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let data = getBookings();
    if (data.length === 0) {
      data = sampleBookings;
      setBookings(data);
    }
    setBookingList(data);
    setLoaded(true);
  }, []);

  function deleteBooking(id) {
    if (!window.confirm("ဒီ Booking ကို ဖျက်မှာ သေချာပါသလား?")) return;
    const updated = bookings.filter((booking) => booking.id !== id);
    setBookingList(updated);
    setBookings(updated);
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><div className="logo">LP</div><div><b>Level Placement Test</b><small>Booking Management</small></div></div>
        <span className="portal">Booking Portal</span>
      </header>
      <section className="container">
        <div className="heading-row">
          <div><p className="eyebrow">LEVEL PLACEMENT TEST</p><h1>Booking List</h1><p className="subtitle">ကျောင်းသားများ၏ Booking အချက်အလက်များ</p></div>
          <Link href="/bookings/new" className="button create-button">＋ Create Booking</Link>
        </div>
        <div className="summary">
          <div><span>Total Bookings</span><strong>{bookings.length}</strong></div>
          <div><span>Pending</span><strong>{bookings.filter(x => x.status === "PENDING").length}</strong></div>
          <div><span>Accepted</span><strong>{bookings.filter(x => x.status === "ACCEPTED").length}</strong></div>
          <div><span>Enrolled</span><strong>{bookings.filter(x => x.status === "ENROLLED").length}</strong></div>
        </div>
        {!loaded ? <div className="empty">Loading...</div> : bookings.length === 0 ? (
          <div className="empty"><h2>No bookings yet</h2><p>စတင်ရန် Create Booking ကိုနှိပ်ပါ။</p></div>
        ) : (
          <div className="booking-list">
            {bookings.map((booking) => (
              <article className="booking-card" key={booking.id}>
                <div className="student-avatar">{booking.studentName.charAt(0).toUpperCase()}</div>
                <div className="booking-info">
                  <div className="student-heading"><h2>{booking.studentName}</h2><span className={`status ${booking.status.toLowerCase()}`}>{statusNames[booking.status]}</span></div>
                  <p className="parent-name">{booking.parentName || "Parent name not provided"} · {booking.phone || "No phone number"}</p>
                  <div className="details"><span>▦ <b>Date</b> {booking.bookingDate || "-"}</span><span>◷ <b>Time</b> {booking.bookingTime || "-"}</span><span>▣ <b>Payment</b> {booking.paymentMethod || "-"}</span></div>
                </div>
                <div className="actions">
                  <Link href={`/bookings/${booking.id}/edit`} className="action" title="Edit">✎</Link>
                  <button onClick={() => deleteBooking(booking.id)} className="action delete" title="Delete">⌫</button>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="note">Demo version: Data များကို Browser Local Storage ထဲတွင် သိမ်းဆည်းထားပါသည်။</p>
      </section>
    </main>
  );
}
