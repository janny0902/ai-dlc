"use client";

import { Category } from "@/types";

interface Props {
  categories: Category[];
  selected: number | null;
  onSelect: (id: number | null) => void;
}

export default function CategoryNav({ categories, selected, onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-full text-sm whitespace-nowrap min-h-[44px] ${selected === null ? "bg-primary text-white" : "bg-gray-100 text-gray-700"}`}
        data-testid="category-all"
      >
        전체
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-full text-sm whitespace-nowrap min-h-[44px] ${selected === cat.id ? "bg-primary text-white" : "bg-gray-100 text-gray-700"}`}
          data-testid={`category-${cat.id}`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
