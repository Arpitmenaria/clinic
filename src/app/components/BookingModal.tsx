"use client";

import { useState } from "react";
import { Service } from "../types/clinic";
import { bookAppointment } from "../lib/api";

export default function BookingModal({
  service,
  clinicId,
  disabled,
  onSuccess,
}: any) {
  const [slot, setSlot] = useState("");
  const [petName, setPetName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit() {
    try {
      const res = await bookAppointment({
        clinicId,
        serviceId: service.id,
        petName,
        ownerName,
        ownerPhone,
        slot,
      });

      setMessage(`Appointment Confirmed: ${res.appointmentId}`);
      onSuccess(slot);
    } catch {
      setMessage("Booking failed");
    }
  }

  return (
    <div className="mt-4 space-y-2">

  <select
    onChange={(e) => setSlot(e.target.value)}
    className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="">Select Slot</option>
    {service.slots.map((s) => (
      <option key={s} value={s}>
        {s}
      </option>
    ))}
  </select>

  <input
    type="text"
    placeholder="Pet Name"
    onChange={(e) => setPetName(e.target.value)}
    className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="text"
    placeholder="Owner Name"
    onChange={(e) => setOwnerName(e.target.value)}
    className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="text"
    placeholder="Phone"
    onChange={(e) => setOwnerPhone(e.target.value)}
    className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <button
    disabled={disabled}
    onClick={handleSubmit}
    className={`w-full mt-2 p-2 rounded-md text-white font-medium transition 
      ${
        disabled
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
  >
    Book Now
  </button>

  {message && (
    <p className="text-green-600 text-sm mt-2">
      {message}
    </p>
  )}
</div>
  );
}