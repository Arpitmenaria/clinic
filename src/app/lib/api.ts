import {
  ServicesResponse,
  BookAppointmentRequest,
  BookAppointmentResponse,
} from "../types/clinic";

// 🔥 MOCKED API

export async function fetchServices(
  clinicId: string
): Promise<ServicesResponse> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    clinicId,
    clinicName: "PawCare Clinic",
    currency: "USD",
    services: [
      {
        id: "svc_1",
        name: "General Checkup",
        basePrice: 500,
        duration: 30,
        category: "checkup",
        available: true,
        slots: ["09:00", "10:30", "14:00", "16:00"],
      },
      {
        id: "svc_2",
        name: "Vaccination",
        basePrice: 300,
        duration: 20,
        category: "vaccination",
        available: true,
        slots: ["11:00", "15:00"],
      },
      {
        id: "svc_3",
        name: "Surgery Consultation",
        basePrice: 1500,
        duration: 60,
        category: "surgery",
        available: false,
        slots: [],
      },
    ],
  };
}

export async function bookAppointment(
  data: BookAppointmentRequest
): Promise<BookAppointmentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    appointmentId: "apt_" + Math.floor(Math.random() * 10000),
    status: "confirmed",
  };
}