"use client";

import { Service } from "../types/clinic";
import BookingModal from "./BookingModal";

export default function ServiceCard({
  service,
  clinicId,
  currency,
  onSlotBooked,
}: any) {
  const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency,
});

  return (
   <div className="bg-white shadow-md rounded-lg p-5 border border-gray-200">
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    {service.name}
  </h3>

  <p className="text-blue-600 font-medium">
    {new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(service.basePrice)}
  </p>

  <p className="text-sm text-gray-600">
    {service.duration} mins
  </p>

  <p className="text-sm capitalize text-gray-500 mb-3">
    {service.category}
  </p>

  <BookingModal
    service={service}
    clinicId={clinicId}
    disabled={!service.available}
    onSuccess={onSlotBooked}
  />
</div>
  );
}