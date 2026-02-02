import { Search } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  return (
    <div className="flex h-10 w-[350px] items-center gap-2 rounded-lg border border-[#e5e5e5] bg-white px-3 py-2 shadow-sm focus-within:border-[#6366f2] focus-within:ring-1 focus-within:ring-[#6366f2]">
      <Search size={16} className="shrink-0 text-[#0a0a0a]" />
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search for anything"
        className="flex-1 text-sm text-[#737373] placeholder:text-[#737373] focus:outline-none"
      />
    </div>
  );
}
