const STORAGE_KEY = "level-placement-bookings-js";

export const statusNames = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  REJECTED: "REJECTED",
  ENROLLED: "ENROLLED"
};

export const sampleBookings = [
  { id: "sample-1", studentName: "Tun Yati Wai", parentName: "Daw Sandi Wai", dob: "2012-01-12", phone: "09 123456789", bookingDate: "2026-08-20", bookingTime: "10:00 AM - 10:45 AM", fee: "10000", paymentMethod: "KBZ Pay", paymentSlip: "", status: "PENDING" },
  { id: "sample-2", studentName: "Thae Su Wai", parentName: "Daw Nu San", dob: "2011-05-18", phone: "09 7777122499", bookingDate: "2026-08-18", bookingTime: "10:00 AM - 10:45 AM", fee: "10000", paymentMethod: "Wave Money", paymentSlip: "", status: "ACCEPTED" },
  { id: "sample-3", studentName: "Honey May", parentName: "Daw Sandi Wai", dob: "2012-09-03", phone: "09 222222222", bookingDate: "2026-08-15", bookingTime: "01:00 PM - 01:45 PM", fee: "10000", paymentMethod: "AYA Pay", paymentSlip: "", status: "REJECTED" },
  { id: "sample-4", studentName: "Thura Phyo Wai", parentName: "U Aung", dob: "2010-11-11", phone: "09 333333333", bookingDate: "2026-08-10", bookingTime: "02:00 PM - 02:45 PM", fee: "10000", paymentMethod: "Bank Transfer", paymentSlip: "", status: "ENROLLED" }
];

export function getBookings() {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

export function setBookings(bookings) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }
}
