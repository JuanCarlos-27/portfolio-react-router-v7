interface Props {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function PostFilter({ searchQuery, onSearchChange }: Props) {
  return (
    <div className="mb-6">
      <input
        type="text"
        className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Search posts..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}
