import React from 'react';

type Props = {
    page: number;
    setPage: (p: number) => void;
    totalPages: number;
};

export default function Pagination({ page, setPage, totalPages }: Props) {
    return (
        <div className="flex gap-4 items-center justify-center mt-8">
            <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${page === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-black text-white hover:bg-gray-800 shadow-sm cursor-pointer'
                    }`}
            >
                Prev
            </button>

            <span className="text-sm text-gray-600">
                Page <strong className="text-gray-900">{page}</strong> of {totalPages}
            </span>

            <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${page === totalPages
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-black text-white hover:bg-gray-800 shadow-sm cursor-pointer'
                    }`}
            >
                Next
            </button>
        </div>
    );
}
