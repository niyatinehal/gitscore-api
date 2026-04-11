"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { api, type Application } from "@/lib/api";

const statusColors: Record<string, string> = {
  pending: "text-gray-400 bg-gray-800",
  reviewed: "text-blue-400 bg-blue-900/20",
  interview: "text-purple-400 bg-purple-900/20",
  accepted: "text-emerald-400 bg-emerald-900/20",
  rejected: "text-red-400 bg-red-900/20",
};

export default function Applications() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/");
      return;
    }

    api.applications
      .mine()
      .then(setApplications)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">My Applications</h1>
      <p className="mt-2 text-gray-400">Track your job applications</p>

      {applications.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-gray-500">You haven&apos;t applied anywhere yet.</p>
          <Link
            href="/companies"
            className="mt-4 inline-block text-sm text-emerald-400 hover:underline"
          >
            Browse companies
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {applications.map((app) => (
            <div
              key={app._id}
              className="rounded-xl border border-gray-800 bg-gray-900/50 p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{app.roleTitle}</h3>
                  <Link
                    href={`/companies/${app.companyId._id}`}
                    className="text-sm text-emerald-400 hover:underline"
                  >
                    {app.companyId.name}
                  </Link>
                  <span className="text-sm text-gray-500">
                    {" "}
                    &middot; {app.companyId.industry}
                  </span>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusColors[app.status] || "text-gray-400 bg-gray-800"
                  }`}
                >
                  {app.status}
                </span>
              </div>
              {app.coverNote && (
                <p className="mt-2 text-sm text-gray-500">{app.coverNote}</p>
              )}
              <div className="mt-2 text-xs text-gray-600">
                Applied {new Date(app.appliedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
