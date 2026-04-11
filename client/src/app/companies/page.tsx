"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, type Company, type CompaniesResponse } from "@/lib/api";

const INDUSTRIES = [
  "All",
  "DevTools",
  "Fintech",
  "Infrastructure",
  "AI/ML",
  "Design",
  "Productivity",
  "Security",
];
const SIZES = ["All", "startup", "small", "medium", "large", "enterprise"];

export default function Companies() {
  const [data, setData] = useState<CompaniesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [industry, setIndustry] = useState("All");
  const [size, setSize] = useState("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string> = { page: String(page), limit: "12" };
    if (industry !== "All") params.industry = industry;
    if (size !== "All") params.size = size;

    api.companies
      .list(params)
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [industry, size, page]);

  const handleFilterChange = (setter: (v: string) => void) => (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setter(e.target.value);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">Companies</h1>
      <p className="mt-2 text-gray-400">
        Browse tech companies hiring developers
      </p>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap gap-4">
        <select
          value={industry}
          onChange={handleFilterChange(setIndustry)}
          className="rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-300 focus:border-emerald-500 focus:outline-none"
        >
          {INDUSTRIES.map((i) => (
            <option key={i} value={i}>
              {i === "All" ? "All Industries" : i}
            </option>
          ))}
        </select>
        <select
          value={size}
          onChange={handleFilterChange(setSize)}
          className="rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-300 focus:border-emerald-500 focus:outline-none"
        >
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s === "All" ? "All Sizes" : s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
        </div>
      ) : !data || data.companies.length === 0 ? (
        <div className="mt-12 text-center text-gray-500">
          No companies found matching your filters.
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.companies.map((company) => (
              <CompanyCard key={company._id} company={company} />
            ))}
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-gray-700 px-3 py-1.5 text-sm text-gray-400 hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-sm text-gray-400">
                Page {data.page} of {data.totalPages}
              </span>
              <button
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-gray-700 px-3 py-1.5 text-sm text-gray-400 hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function CompanyCard({ company }: { company: Company }) {
  return (
    <Link
      href={`/companies/${company._id}`}
      className="rounded-xl border border-gray-800 bg-gray-900/50 p-5 hover:border-gray-700 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-800 text-lg font-bold text-emerald-400">
          {company.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-semibold">{company.name}</h3>
          <div className="text-xs text-gray-500">
            {company.industry} &middot; {company.size}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-400 line-clamp-2">
        {company.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {company.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-400"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-3 text-xs text-emerald-400">
        {company.openRoles.length} open role
        {company.openRoles.length !== 1 ? "s" : ""}
      </div>
    </Link>
  );
}
