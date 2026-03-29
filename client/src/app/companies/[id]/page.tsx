"use client";

import { useState } from "react";

const mockCompany = {
  id: "9",
  name: "Anthropic",
  description:
    "AI safety company building reliable, interpretable, and steerable AI systems. We research and develop AI that is safe, beneficial, and understandable.",
  industry: "AI/ML",
  size: "medium",
  techStack: ["Python", "Rust", "TypeScript", "C++"],
  website: "https://anthropic.com",
  openRoles: [
    { title: "Research Engineer", level: "Senior", location: "San Francisco, CA" },
    { title: "Full Stack Engineer", level: "Mid", location: "San Francisco, CA" },
    { title: "Systems Engineer", level: "Senior", location: "Remote" },
  ],
};

const sizeLabel: Record<string, string> = {
  startup: "Startup (1-20)",
  small: "Small (21-100)",
  medium: "Medium (101-500)",
  large: "Large (501-5000)",
  enterprise: "Enterprise (5000+)",
};

export default function CompanyDetailPage() {
  const company = mockCompany;
  const [applyingTo, setApplyingTo] = useState<string | null>(null);
  const [coverNote, setCoverNote] = useState("");
  const [applied, setApplied] = useState<Set<string>>(new Set());

  const handleApply = (roleTitle: string) => {
    setApplied((prev) => new Set(prev).add(roleTitle));
    setApplyingTo(null);
    setCoverNote("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="rounded-2xl bg-surface border border-surface-light p-8 mb-8">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl flex-shrink-0">
            {company.name[0]}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{company.name}</h1>
            <div className="flex items-center gap-3 mt-2 text-sm text-foreground/50">
              <span>{company.industry}</span>
              <span>·</span>
              <span>{sizeLabel[company.size]}</span>
              <span>·</span>
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {company.website.replace("https://", "")}
              </a>
            </div>
            <p className="mt-4 text-foreground/70">{company.description}</p>
            <div className="flex gap-2 mt-4 flex-wrap">
              {company.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Open Roles */}
      <h2 className="text-xl font-bold mb-4">
        Open Roles ({company.openRoles.length})
      </h2>
      <div className="space-y-4">
        {company.openRoles.map((role) => (
          <div
            key={role.title}
            className="rounded-xl bg-surface border border-surface-light p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">{role.title}</h3>
                <div className="flex gap-3 mt-1 text-sm text-foreground/50">
                  <span>{role.level}</span>
                  <span>·</span>
                  <span>{role.location}</span>
                </div>
              </div>
              {applied.has(role.title) ? (
                <span className="px-4 py-2 rounded-lg bg-green-500/10 text-green-400 text-sm font-medium">
                  Applied
                </span>
              ) : applyingTo === role.title ? null : (
                <button
                  onClick={() => setApplyingTo(role.title)}
                  className="px-6 py-2 rounded-lg bg-primary text-background text-sm font-medium hover:bg-primary-dark transition"
                >
                  Apply with GitScore
                </button>
              )}
            </div>

            {/* Apply Form */}
            {applyingTo === role.title && (
              <div className="mt-4 pt-4 border-t border-surface-light">
                <p className="text-sm text-foreground/60 mb-3">
                  Your GitScore and coding test results will be shared with{" "}
                  {company.name} as your application.
                </p>
                <textarea
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Add a cover note (optional) — tell them why you're excited about this role..."
                  className="w-full rounded-lg bg-surface-light text-foreground text-sm p-3 min-h-[100px] resize-y focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => handleApply(role.title)}
                    className="px-6 py-2 rounded-lg bg-primary text-background text-sm font-medium hover:bg-primary-dark transition"
                  >
                    Submit Application
                  </button>
                  <button
                    onClick={() => {
                      setApplyingTo(null);
                      setCoverNote("");
                    }}
                    className="px-6 py-2 rounded-lg border border-surface-light text-sm text-foreground/70 hover:bg-surface-light transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
