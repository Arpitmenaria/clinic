import { ReactNode } from "react";

export default function ClinicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
  <div className="max-w-6xl mx-auto px-6">
    {children}
  </div>
</div>
  );
}