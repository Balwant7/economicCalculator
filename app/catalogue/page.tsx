"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import Sidebar from "@/components/SideBar";
import TopNav from "@/components/TopNav";

type Item = {
  id?: string | number;
  title?: string;
  name?: string;
  description?: string;
  [k: string]: any;
};

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("loggedIn")) {
      router.replace("/");
    }
  }, [router]);

  const [source, setSource] = useState<"response1" | "response2">("response1");
  const [page, setPage] = useState<number>(1);
  const limit = 10;
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchPage() {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/data?source=${source}&page=${page}&limit=${limit}`,
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const json = await res.json();
        setItems(json.data || []);
        setTotal(json.total || 0);
      } catch (err: any) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchPage();

    return () => controller.abort();
  }, [source, page]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / limit)),
    [total]
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopNav onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          source={source}
          setSource={(s) => {
            setSource(s);
            setPage(1);
            setIsMobileMenuOpen(false);
          }}
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        <main className="flex-1 overflow-y-auto bg-white">
          {/* Secondary Header */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex flex-wrap md:flex-nowrap justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <button className="text-gray-500 hover:text-gray-700">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h1 className="text-xl font-bold text-gray-800">
                Economic Monitor
              </h1>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center gap-1 bg-white border border-gray-300 rounded-md p-1">
                <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
                <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                </button>
                <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                </button>
              </div>

              <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                <span>Selected (2)</span>
                <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-50">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </button>
                <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-50">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </button>
              </div>

              <button className="bg-[#1a1b4b] text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-medium hover:bg-[#2c2d6e]">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
                <span className="hidden md:inline">View Graph</span>
              </button>
            </div>
          </div>

          <div className="p-4 md:p-6">
            {/* Table Header */}
            <div className="hidden md:flex bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-3 items-center justify-between text-sm font-semibold text-[#1a1b4b]">
              <div className="flex-1 min-w-[300px]">New Releases ({total})</div>
              <div className="w-48">Range</div>
              <div className="w-24">Unit</div>
              <div className="w-24">Coverage</div>
              <div className="w-32 text-right">Actions</div>
            </div>

            <div className="relative border border-gray-200 md:border-t-0 rounded-lg md:rounded-t-none md:rounded-b-lg min-h-[400px]">
              {loading && (
                <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              )}

              <div className={loading ? "opacity-40" : ""}>
                {items.map((it, idx) => (
                  <ProductCard key={it.id ?? idx} item={it} />
                ))}
                {items.length === 0 && !loading && (
                  <div className="p-8 text-center text-gray-500">
                    No items found
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pb-8">
              <Pagination
                page={page}
                setPage={setPage}
                totalPages={totalPages}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
