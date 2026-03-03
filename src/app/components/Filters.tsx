"use client";

interface FiltersProps {
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export default function Filters({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: FiltersProps) {
  return (
    <div className="flex gap-4 mb-6">
  <input
    type="text"
    value={search}
    onChange={(e) => onSearchChange(e.target.value)}
    placeholder="Search service..."
    className="border border-gray-300 p-2 rounded-md w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <select
    value={category}
    onChange={(e) => onCategoryChange(e.target.value)}
    className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
        <option value="all">All</option>
        <option value="checkup">Checkup</option>
        <option value="vaccination">Vaccination</option>
        <option value="surgery">Surgery</option>
      </select>
    </div>
  );
}