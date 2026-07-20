"use client";

import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/react";

export function StackStatus() {
  const trpc = useTRPC();
  const health = useQuery(trpc.health.check.queryOptions(undefined, { retry: 1 }));

  const label =
    health.status === "pending"
      ? "Checking API"
      : health.status === "error"
        ? "API needs attention"
        : "API connected";

  return (
    <span className="flex items-center gap-2" title={health.error?.message}>
      <span
        className={`size-2 rounded-full ${
          health.status === "pending"
            ? "animate-pulse bg-muted-foreground"
            : health.status === "error"
              ? "bg-primary"
              : "bg-emerald-700"
        }`}
      />
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
}
