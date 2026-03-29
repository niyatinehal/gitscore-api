"use client";

import { useState } from "react";
import Link from "next/link";

const mockCompanies = [
  { id: "1", name: "Vercel", industry: "DevTools", size: "medium", techStack: ["TypeScript", "Next.js", "React", "Go"], roles: 2 },
  { id: "2", name: "Stripe", industry: "Fintech", size: "large", techStack: ["Ruby", "TypeScript", "Go", "Python"], roles: 2 },
  { id: "3", name: "Linear", industry: "DevTools", size: "startup", techStack: ["TypeScript", "React", "Node.js", "PostgreSQL"], roles: 1 },
  { id: "4", name: "Figma", industry: "Design", size: "large", techStack: ["TypeScript", "C++", "WebAssembly", "React"], roles: 2 },
  { id: "5", name: "PlanetScale", industry: "Infrastructure", size: "small", techStack: ["Go", "Vitess", "TypeScript", "MySQL"], roles: 1 },
  { id: "6", name: "Datadog", industry: "DevTools", size: "enterprise", techStack: ["Go", "Python", "TypeScript", "Java"], roles: 3 },
  { id: "7", name: "Notion", industry: "Productivity", size: "medium", techStack: ["TypeScript", "React", "Kotlin", "PostgreSQL"], roles: 2 },
  { id: "8", name: "Supabase", industry: "Infrastructure", size: "small", techStack: ["TypeScript", "PostgreSQL", "Elixir", "Go"], roles: 2 },
  { id: "9", name: "Anthropic", industry: "AI/ML", size: "medium", techStack: ["Python", "Rust", "TypeScript", "C++"], roles: 3 },
  { id: "10", name: "Cloudflare", industry: "Infrastructure", size: "enterprise", techStack: ["Rust", "Go", "TypeScript", "C"], roles: 2 },
  { id: "11", name: "Resend", industry: "DevTools", size: "startup", techStack: ["TypeScript", "React", "Next.js", "PostgreSQL"], roles: 1 },
  { id: "12", name: "Wiz", industry: "Security", size: "large", techStack: ["Python", "Go", "TypeScript", "React"], roles: 2 },
];

const industries = ["All", "DevTools", "Fintech", "Infrastructure", "AI/ML", "Design", "Productivity", "Security"];
const sizes = ["All", "startup", "small", "medium", "large", "enterprise"];

const sizeLabel: Record<string, string> = {
  startup: "Startup (1-20)",
  small: "Small (21-100)",
  medium: "Medium (101-500)",
  large: "Large (501-5000)",
  enterprise: "Enterprise (5000+)",
};

export default function CompaniesPage() {
  const [industry, setIndustry] = useState("All");
  const [size, setSize] = useState("All");

  const filtered = mockCompanies.filter((c) => {
    if (industry !== "All" && c.industry !== industry) return false;
    if (size !== "All" && c.size !== size) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Companies Hiring</h1>
        <p className="text-foreground/60 mt-2">
          Apply directly with your GitScore — no resume needed
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 p-4 rounded-xl bg-surface border border-surface-light">
        <div className="flex-1">
          <label className="block text-xs text-foreground/50 mb-1">Industry</label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-lg bg-surface-light border-none px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary"
          >
            {industries.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs text-foreground/50 mb-1">Company Size</label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full rounded-lg bg-surface-light border-none px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary"
          >
            {sizes.map((s) => (
              <option key={s} value={s}>{s === "All" ? "All" : sizeLabel[s]}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm text-foreground/50 mb-4">
        {filtered.length} compan{filtered.length !== 1 ? "ies" : "y"} found
      </p>

      {/* Company Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((company) => (
          <Link
            key={company.id}
            href={`/companies/${company.id}`}
            className="rounded-xl bg-surface border border-surface-light p-6 hover:border-primary/50 transition group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {company.name[0]}
              </div>
              <div>
                <h3 className="font-semibold group-hover:text-primary transition">
                  {company.name}
                </h3>
                <span className="text-xs text-foreground/50">{company.industry}</span>
              </div>
            </div>
            <div className="flex gap-1 flex-wrap mb-3">
              {company.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-xs rounded-full bg-surface-light text-foreground/70"
                >
                  {tech}
                </span>
              ))}
              {company.techStack.length > 3 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-surface-light text-foreground/50">
                  +{company.techStack.length - 3}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground/50 capitalize">{company.size}</span>
              <span className="text-primary font-medium">
                {company.roles} open role{company.roles !== 1 ? "s" : ""}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
