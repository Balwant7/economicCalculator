import React, { useState, useRef, useEffect } from 'react';

type SourceType = 'response1' | 'response2';

type Props = {
    source: SourceType;
    setSource: (s: SourceType) => void;
    isOpen?: boolean;
    onClose?: () => void;
};

const categories = [
    "Banking",
    "Capital Markets",
    "Climate",
    "Commodity Prices",
    "Energy",
    "External Sector",
    "FX Market",
    "Foreign Trade",
    "Global indicators",
    "Government Finances"
];

const sources = [
    { label: "India & States", value: "response1" },
    { label: "Global Data", value: "placeholder" },
    { label: "BIS", value: "placeholder" },
    { label: "IMF", value: "response2" },
    { label: "World Bank", value: "placeholder" },
    { label: "United Nations", value: "placeholder" },
];

export default function Sidebar({ source, setSource, isOpen = false, onClose }: Props) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    const currentLabel = sources.find(s => s.value === source)?.label || "India & States";

    const handleSourceSelect = (val: string) => {
        if (val === 'response1' || val === 'response2') {
            setSource(val as SourceType);
        } else {
            console.log("Selected placeholder:", val);
        }
        setIsDropdownOpen(false);
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside className={`
                fixed inset-y-0 left-0 z-30 w-64 bg-gray-50 border-r border-gray-200 h-full overflow-y-auto flex flex-col
                transform transition-transform duration-300 ease-in-out
                md:relative md:translate-x-0
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-4">
                    {/* Mobile Close Button */}
                    <div className="flex justify-end md:hidden mb-4">
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Dropdown Section */}
                    <div className="relative mb-6" ref={dropdownRef}>
                        <div
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="bg-blue-100 text-blue-900 px-4 py-2 rounded-md flex justify-between items-center cursor-pointer hover:bg-blue-200 transition-colors"
                        >
                            <div>
                                <div className="text-xs text-blue-600 font-semibold">Category:</div>
                                <div className="font-bold">{currentLabel}</div>
                            </div>
                            <svg className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        {isDropdownOpen && (
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 py-1">
                                {sources.map((opt) => (
                                    <button
                                        key={opt.label}
                                        onClick={() => handleSourceSelect(opt.value)}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${(opt.value === source) ? 'font-bold text-blue-600 bg-blue-50' : 'text-gray-700'
                                            }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-md shadow-sm border border-gray-100 mb-2">
                        <div className="px-4 py-3 font-semibold text-gray-800">Homepage</div>
                    </div>

                    <div className="space-y-1">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className="w-full flex items-center justify-between px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-md transition-colors text-sm cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <svg className="w-2 h-2 text-gray-400" fill="currentColor" viewBox="0 0 8 8">
                                        <path d="M0 0l4 4 4-4H0z" transform="rotate(-90 4 4)" />
                                    </svg>
                                    {cat}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </aside>
        </>
    );
}
