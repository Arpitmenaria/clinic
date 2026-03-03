"use client";

import { useState } from "react";
import { Service } from "../types/clinic";
import ServiceCard from "./ServiceCard";
import Filters from "./Filters";

interface Props {
  initialServices: Service[];
  clinicId: string;
  currency: string;
}

export default function ServiceList({
  initialServices,
  clinicId,
  currency,
}: Props) {
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || service.category === category;

    return matchesSearch && matchesCategory;
  });

  if (!filteredServices.length) {
    return <p>No matching services found.</p>;
  }

  return (
    <>
      <Filters
        search={search}
        category={category}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            clinicId={clinicId}
            currency={currency}
            onSlotBooked={(slot: string) => {
              setServices((prev) =>
                prev.map((s) =>
                  s.id === service.id
                    ? {
                        ...s,
                        slots: s.slots.filter((t) => t !== slot),
                      }
                    : s
                )
              );
            }}
          />
        ))}
      </div>
    </>
  );
}