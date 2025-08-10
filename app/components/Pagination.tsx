interface Props {
  onNext: (page: number) => void;
  totalPages: number;
  currentPage: number;
}

export default function Pagination({ onNext, totalPages, currentPage }: Props) {
  return (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from({ length: totalPages }, (_, i) => {
        const id = i + 1;
        return (
          <button
            onClick={() => onNext(id)}
            key={id}
            className={`px-3 py-1 cursor-pointer rounded ${currentPage === id ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}
          >
            {id}
          </button>
        );
      })}
    </div>
  );
}
