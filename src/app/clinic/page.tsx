import { fetchServices } from "../lib/api";
import Header from "../components/Header";
import ServiceList from "../components/ServiceList";
import { ServicesResponse } from "../types/clinic";

interface PageProps {
  searchParams: Promise<{
    clinicId?: string;
  }>;
}

export default async function ClinicPage({ searchParams }: PageProps) {
  const params = await searchParams;   // 🔥 THIS LINE IS REQUIRED
  const clinicId = params.clinicId ?? "clinic_abc";

  let data: ServicesResponse;

  try {
    data = await fetchServices(clinicId);
  } catch {
    return <p className="text-red-500">Failed to load services.</p>;
  }

  return (
    <>
      <Header
        clinicName={data.clinicName}
        currency={data.currency}
      />

      <ServiceList
        initialServices={data.services}
        clinicId={data.clinicId}
        currency={data.currency}
      />
    </>
  );
}