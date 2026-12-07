"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getBookings, setBookings } from "../lib/bookings";

const instructions = [
  "Level Placement Test မဖြေဆိုမီ ကျောင်းသား၏ အမည်နှင့် မွေးသက္ကရာဇ် (DOB) တို့ကို မှန်ကန်စွာ ဖြည့်သွင်းပေးပါရန်။",
  "မိမိတို့ အမှန်တကယ် ဖြေဆိုနိုင်မည့် Available Date နှင့် Timeslot ကို သေချာစွာ ရွေးချယ်ပေးပါ။",
  "ငွေလွှဲပြီးပါက ငွေလွှဲမှတ်တမ်း (Payment Slip) ကို ရှင်းလင်းစွာ မြင်သာအောင် Upload တင်ပေးရပါမည်။",
  "Payment Slip တင်ပြီးပါက Admin ဘက်မှ စစ်ဆေးအတည်ပြု (Confirm) ပေးရန် စောင့်ဆိုင်းပေးပါ။",
  "Admin မှ Payment ကို Confirm လုပ်ပြီးသည်နှင့် သင်၏ Dashboard တွင် Zoom Link ကို မြင်တွေ့ရမည်ဖြစ်ပါသည်။",
  'Test ဖြေဆိုရမည့် ရက်နှင့် အချိန်ရောက်ပါက Dashboard ပေါ်ရှိ "Join to Zoom Class" Button ကို နှိပ်၍ ဝင်ရောက်နိုင်ပါသည်။',
  "Test ဖြေဆိုပြီးနောက် Result ကို Admin ဘက်မှ စစ်ဆေး၍ Dashboard ထဲသို့ ပို့ပေးသွားပါမည်။",
  "ရက် သို့မဟုတ် အချိန် ပြောင်းလဲလိုပါက Admin ထံ ဆက်သွယ်၍ (၁) ကြိမ်သာ အခမဲ့ ပြောင်းလဲခွင့်ရှိပါသည်။",
  "(၁) ကြိမ် ပြောင်းလဲပြီးပါက နောက်ထပ် ထပ်မံပြောင်းလဲပေးမည် မဟုတ်ပါ။",
  "ပေးချေပြီးသော Test ကြေးများကို မည်သည့်အကြောင်းကြောင့်မျှ ပြန်လည် အမ်းပေးမည် မဟုတ်ပါ (Non-refundable)။",
];

const emptyForm = {
  studentName: "",
  parentName: "",
  dob: "",
  phone: "",
  bookingDate: "",
  bookingTime: "",
  fee: "10000",
  paymentMethod: "",
  paymentSlip: "",
};

export default function BookingForm({ mode, bookingId }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(mode === "create");

  useEffect(() => {
    if (mode !== "edit") return;
    const booking = getBookings().find((item) => item.id === bookingId);
    if (booking) setForm({ ...emptyForm, ...booking });
    else setError("Booking ကို ရှာမတွေ့ပါ။");
    setReady(true);
  }, [mode, bookingId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((oldForm) => ({ ...oldForm, [name]: value }));
  }

  function handleFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      setError("Payment Slip ကို Image သို့မဟုတ် PDF ဖိုင်အဖြစ်သာ ရွေးချယ်ပါ။");
      return;
    }
    setError("");
    setForm((oldForm) => ({ ...oldForm, paymentSlip: file.name }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (
      !form.studentName.trim() ||
      !form.dob ||
      !form.bookingDate ||
      !form.bookingTime ||
      !form.paymentMethod
    ) {
      setError("အနီရောင် * ပြထားသော အချက်အလက်များကို ဖြည့်သွင်းပါ။");
      return;
    }
    const allBookings = getBookings();
    if (mode === "create") {
      const newBooking = {
        ...form,
        id: String(Date.now()),
        status: "PENDING",
        createdAt: new Date().toISOString(),
      };
      setBookings([newBooking, ...allBookings]);
    } else {
      setBookings(
        allBookings.map((item) =>
          item.id === bookingId ? { ...item, ...form } : item,
        ),
      );
    }
    router.push("/bookings");
  }

  if (!ready)
    return (
      <main className="page">
        <div className="empty">Loading...</div>
      </main>
    );

  return (
    <main className="page">
      <header className="form-topbar">
        <Link href="/bookings">← Back to Booking List</Link>
        <span>Level Placement Test Booking Information</span>
      </header>
      <section className="form-container">
        <div className="form-heading">
          <p className="eyebrow">BOOKING INFORMATION</p>
          <h1>{mode === "create" ? "Create Booking" : "Update Booking"}</h1>
          <p className="subtitle">
            အောက်ပါအချက်အလက်များကို မှန်ကန်စွာ ဖြည့်သွင်းပေးပါ။
          </p>
        </div>
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="fields">
              <label>
                Student Name <i>*</i>
                <input
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Student full name"
                  required
                />
              </label>
              <label>
                Parent Name
                <input
                  name="parentName"
                  value={form.parentName}
                  onChange={handleChange}
                  placeholder="Parent full name"
                />
              </label>
              <label>
                Date of Birth <i>*</i>
                <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="09xxxxxxxxx"
                />
              </label>
              <label>
                Booking Date <i>*</i>
                <input
                  type="date"
                  name="bookingDate"
                  min={new Date().toISOString().slice(0, 10)}
                  value={form.bookingDate}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Booking Time Slot <i>*</i>
                <select
                  name="bookingTime"
                  value={form.bookingTime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a time slot</option>
                  <option>09:00 AM - 09:45 AM</option>
                  <option>10:00 AM - 10:45 AM</option>
                  <option>01:00 PM - 01:45 PM</option>
                  <option>02:00 PM - 02:45 PM</option>
                  <option>03:00 PM - 03:45 PM</option>
                </select>
              </label>
              <label className="wide">
                Level Placement Test Charges
                <input
                  value={`${Number(form.fee || 0).toLocaleString()} MMK`}
                  readOnly
                  className="readonly"
                />
              </label>
              <label className="wide">
                Payment Method <i>*</i>
                <select
                  name="paymentMethod"
                  value={form.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="">Please choose payment method</option>
                  <option>KBZ Pay</option>
                  <option>Wave Money</option>
                  <option>AYA Pay</option>
                  <option>Bank Transfer</option>
                </select>
              </label>
              <label className="wide">
                Payment Slip
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFile}
                />
                <small className="file-hint">
                  {form.paymentSlip ||
                    "Please upload your payment slip (Image/PDF)"}
                </small>
              </label>
            </div>
            {error && <p className="error">{error}</p>}
            <button
              className={`button submit ${mode === "edit" ? "gold-button" : ""}`}
              type="submit"
            >
              {mode === "create" ? "Book Test" : "Update Booking"}
            </button>
            <p className="required-note">
              * မဖြစ်မနေ ဖြည့်သွင်းရမည့် အချက်အလက်များ
            </p>
          </form>
          <aside className="instructions">
            <h2>Instruction</h2>
            <ol>
              {instructions.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </main>
  );
}
