import { Link } from 'react-router';

interface Props {
  totalPages: number;
  currentPage: number;
}

export default function Pagination({ totalPages, currentPage }: Props) {
  return (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from({ length: totalPages }, (_, i) => {
        const id = i + 1;
        return (
          <Link
            to={`?page=${id}`}
            key={id}
            className={`px-3 py-1 cursor-pointer rounded ${currentPage === id ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}
          >
            {id}
          </Link>
        );
      })}
    </div>
  );
}
