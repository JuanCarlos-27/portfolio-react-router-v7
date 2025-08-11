import { ProjectCategory } from '../types';

interface Props {
  onSelection: (category: ProjectCategory) => void;
  selectedCategory: ProjectCategory;
}

export default function CategorySelector({ onSelection, selectedCategory }: Props) {
  const categories = Object.values(ProjectCategory);

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          className={`cursor-pointer px-3 py-1 rounded text-sm ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'} `}
          onClick={() => {
            onSelection(category);
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
