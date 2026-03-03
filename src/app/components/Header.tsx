interface HeaderProps {
  clinicName: string;
  currency: string;
}

export default function Header({
  clinicName,
  currency,
}: HeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-gray-800">
        {clinicName}
      </h1>

      <p className="text-gray-600 mt-1">
        Currency: {currency}
      </p>

      <hr className="mt-4 border-gray-300" />
    </div>
  );
}