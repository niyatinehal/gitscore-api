"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      setError("No authorization code received from GitHub.");
      return;
    }

    api.auth
      .github(code)
      .then(({ token, user }) => {
        login(token, user);
        router.push("/dashboard");
      })
      .catch((err) => {
        setError(err.message || "Authentication failed.");
      });
  }, [searchParams, login, router]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-8 text-center max-w-md">
          <h2 className="text-xl font-semibold text-red-400">
            Authentication Failed
          </h2>
          <p className="mt-2 text-sm text-gray-400">{error}</p>
          <a
            href="/"
            className="mt-4 inline-block rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-emerald-400" />
      <p className="mt-4 text-sm text-gray-400">Signing you in...</p>
    </div>
  );
}
