import Link from "next/link";

const mockApplications = [
  {
    id: "1",
    company: { name: "Anthropic", industry: "AI/ML" },
    roleTitle: "Full Stack Engineer",
    status: "interview",
    appliedAt: "2026-03-15",
  },
  {
    id: "2",
    company: { name: "Vercel", industry: "DevTools" },
    roleTitle: "Senior Frontend Engineer",
    status: "reviewed",
    appliedAt: "2026-03-20",
  },
  {
    id: "3",
    company: { name: "Stripe", industry: "Fintech" },
    roleTitle: "Backend Engineer",
    status: "pending",
    appliedAt: "2026-03-25",
  },
  {
    id: "4",
    company: { name: "Linear", industry: "DevTools" },
    roleTitle: "Full Stack Engineer",
    status: "rejected",
    appliedAt: "2026-03-10",
  },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-yellow-500/10 text-yellow-400" },
  reviewed: { label: "Reviewed", color: "bg-blue-500/10 text-blue-400" },
  interview: { label: "Interview", color: "bg-purple-500/10 text-purple-400" },
  rejected: { label: "Rejected", color: "bg-red-500/10 text-red-400" },
  accepted: { label: "Accepted", color: "bg-green-500/10 text-green-400" },
};

export default function ApplicationsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">My Applications</h1>
        <p className="text-foreground/60 mt-2">
          Track the status of your job applications
        </p>
      </div>

      {mockApplications.length === 0 ? (
        <div className="text-center py-16 rounded-2xl bg-surface border border-surface-light">
          <p className="text-foreground/50 mb-4">No applications yet.</p>
          <Link
            href="/companies"
            className="text-primary hover:underline font-medium"
          >
            Browse companies to get started
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl border border-surface-light overflow-hidden">
          <table className="w-full">
            <thead className="bg-surface">
              <tr className="text-left text-sm text-foreground/50">
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4 hidden sm:table-cell">Applied</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-light">
              {mockApplications.map((app) => {
                const status = statusConfig[app.status];
                return (
                  <tr key={app.id} className="hover:bg-surface/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                          {app.company.name[0]}
                        </div>
                        <div>
                          <div className="font-medium">{app.company.name}</div>
                          <div className="text-xs text-foreground/50">
                            {app.company.industry}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground/70">
                      {app.roleTitle}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground/50 hidden sm:table-cell">
                      {new Date(app.appliedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-medium ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
