import React from 'react';

type Item = {
    id?: string | number;
    title?: string;
    name?: string;
    description?: string;
    summary?: string;
    cat?: string;
    subCat?: string;
    freq?: string;
    unit?: string;
    [k: string]: any;
};

export default function ProductCard({ item }: { item: Item }) {
    // Mock data generation based on item properties
    const range = "Jan 2011 - Apr 2024";
    const frequency = item.freq || "Quarterly";
    const unit = item.unit || "USD";
    const coverage = ["S", "R"]; // Mock coverage badges

    return (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors gap-4 md:gap-0">
            {/* Title and Category Column */}
            <div className="w-full md:flex-1 md:pr-4 md:min-w-[300px]">
                <div className="font-semibold text-gray-800 text-sm mb-1">
                    {item.title ?? item.name ?? 'Untitled Item'}
                </div>
                <div className="flex items-center gap-2">
                    <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded">
                        {item.cat || "Banking"} / {item.subCat || "Accounts"}
                    </span>
                </div>
            </div>

            {/* Range Column */}
            <div className="w-full md:w-48 text-sm text-gray-600 flex md:block justify-between items-center">
                <span className="md:hidden text-gray-500 text-xs">Range:</span>
                <div className="text-right md:text-left">
                    <div className="text-gray-900">{range}</div>
                    <div className="text-gray-500 text-xs">{frequency}</div>
                </div>
            </div>

            {/* Unit Column */}
            <div className="w-full md:w-24 text-sm text-gray-900 flex md:block justify-between items-center">
                <span className="md:hidden text-gray-500 text-xs">Unit:</span>
                <span>{unit}</span>
            </div>

            {/* Coverage Column */}
            <div className="w-full md:w-24 flex md:block justify-between items-center">
                <span className="md:hidden text-gray-500 text-xs">Coverage:</span>
                <div className="flex gap-1">
                    {coverage.map((badge, idx) => (
                        <span
                            key={idx}
                            className={`text-xs px-1.5 py-0.5 rounded font-medium ${badge === 'S' ? 'bg-pink-100 text-pink-700' :
                                badge === 'R' ? 'bg-orange-100 text-orange-700' :
                                    badge === 'N' ? 'bg-blue-100 text-blue-700' :
                                        'bg-red-100 text-red-700'
                                }`}
                        >
                            {badge}
                        </span>
                    ))}
                </div>
            </div>

            {/* Actions Column */}
            <div className="w-full md:w-32 flex items-center justify-end gap-3 text-gray-400 border-t md:border-t-0 border-gray-100 pt-2 md:pt-0 mt-2 md:mt-0">
                <button className="hover:text-blue-600 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                </button>
                <button className="hover:text-blue-600 text-blue-600 cursor-pointer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                    </svg>
                </button>
                <button className="hover:text-blue-600 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                </button>
                <button className="hover:text-blue-600 cursor-pointer">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
