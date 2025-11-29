import React from 'react';

export default function TopNav({ showProfile = true, onMenuClick }: { showProfile?: boolean; onMenuClick?: () => void }) {
    return (
        <nav className="bg-[#1a1b4b] text-white px-4 md:px-6 py-3 flex flex-wrap md:flex-nowrap justify-between items-center gap-4">
            <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto justify-between md:justify-start">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#1a1b4b] font-bold text-xl shrink-0">
                        d
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="font-bold text-lg">IndiaDataHub</span>
                        <span className="text-[10px] text-gray-400">Data | Analytics | Intelligence</span>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-gray-300 hover:text-white" onClick={onMenuClick}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                </button>
            </div>

            <div className="relative w-full md:w-96 order-3 md:order-none">
                <input
                    type="text"
                    placeholder="Search for data and analytics"
                    className="w-full bg-white text-gray-800 rounded-md py-1.5 pl-10 pr-4 text-sm focus:outline-none"
                />
                <svg className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                <button className="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
                    Database
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
                <button className="hover:text-gray-200 cursor-pointer">Calendar</button>
                <button className="hover:text-gray-200 cursor-pointer">Help</button>

                {showProfile ? (
                    <div className="w-8 h-8 bg-gray-300 rounded-full overflow-hidden cursor-pointer shrink-0">
                        <img src="https://ui-avatars.com/api/?name=User&background=random" alt="User" />
                    </div>
                ) : (
                    <button className="flex items-center gap-2 bg-[#0f1035] px-4 py-1.5 rounded-md border border-gray-600 hover:bg-[#1a1b4b] transition-colors cursor-pointer whitespace-nowrap">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                        Login
                    </button>
                )}
            </div>
        </nav>
    );
}
