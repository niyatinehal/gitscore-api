"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { api, type Company } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function CompanyDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { user } = useAuth();
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState<string | null>(null);
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const [showCoverNote, setShowCoverNote] = useState<string | null>(null);
  const [coverNote, setCoverNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.companies
      .get(id)
      .then(setCompany)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async (roleTitle: string) => {
    if (!company) return;
    setApplying(roleTitle);
    setError(null);
    try {
      await api.applications.create(company._id, roleTitle, coverNote);
      setApplied((prev) => new Set(prev).add(roleTitle));
      setShowCoverNote(null);
      setCoverNote("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to apply";
      setError(msg);
    } finally {
      setApplying(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 text-center text-gray-500">
        Company not found.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-800 text-2xl font-bold text-emerald-400">
          {company.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{company.name}</h1>
          <div className="text-gray-400">
            {company.industry} &middot; {company.size}
          </div>
        </div>
      </div>

      <p className="mt-6 text-gray-300">{company.description}</p>

      {company.website && (
        <a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm text-emerald-400 hover:underline"
        >
          {company.website}
        </a>
      )}

      {/* Tech Stack */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold">Tech Stack</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {company.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Open Roles */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold">
          Open Roles ({company.openRoles.length})
        </h2>
        {error && (
          <div className="mt-2 rounded-lg bg-red-900/20 border border-red-800 p-3 text-sm text-red-400">
            {error}
          </div>
        )}
        <div className="mt-4 space-y-3">
          {company.openRoles.map((role) => (
            <div
              key={role.title}
              className="rounded-xl border border-gray-800 bg-gray-900/50 p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{role.title}</h3>
                  <div className="text-sm text-gray-500">
                    {role.level} &middot; {role.location}
                  </div>
                </div>
                {user ? (
                  applied.has(role.title) ? (
                    <span className="rounded-lg bg-emerald-900/30 px-3 py-1.5 text-sm text-emerald-400">
                      Applied
                    </span>
                  ) : showCoverNote === role.title ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowCoverNote(null)}
                        className="rounded-lg border border-gray-700 px-3 py-1.5 text-sm text-gray-400 hover:bg-gray-800"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleApply(role.title)}
                        disabled={applying === role.title}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
                      >
                        {applying === role.title ? "Applying..." : "Submit"}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowCoverNote(role.title)}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-500"
                    >
                      Apply
                    </button>
                  )
                ) : (
                  <span className="text-sm text-gray-500">
                    Sign in to apply
                  </span>
                )}
              </div>
              {showCoverNote === role.title && (
                <textarea
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Cover note (optional)"
                  className="mt-3 w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm text-gray-300 placeholder-gray-500 focus:border-emerald-500 focus:outline-none"
                  rows={3}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
