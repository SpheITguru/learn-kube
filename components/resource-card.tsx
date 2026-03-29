"use client"

import { type KubernetesResource } from "@/lib/kubernetes-resources"
import { cn } from "@/lib/utils"

interface ResourceCardProps {
  resource: KubernetesResource
  onClick: () => void
}

const categoryColors: Record<string, string> = {
  Workloads: "bg-blue-500/10 border-blue-500/30 hover:border-blue-500/60",
  Networking: "bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500/60",
  Storage: "bg-amber-500/10 border-amber-500/30 hover:border-amber-500/60",
  Configuration: "bg-cyan-500/10 border-cyan-500/30 hover:border-cyan-500/60",
  Security: "bg-rose-500/10 border-rose-500/30 hover:border-rose-500/60",
  Cluster: "bg-indigo-500/10 border-indigo-500/30 hover:border-indigo-500/60",
}

const categoryBadgeColors: Record<string, string> = {
  Workloads: "bg-blue-500/20 text-blue-300",
  Networking: "bg-emerald-500/20 text-emerald-300",
  Storage: "bg-amber-500/20 text-amber-300",
  Configuration: "bg-cyan-500/20 text-cyan-300",
  Security: "bg-rose-500/20 text-rose-300",
  Cluster: "bg-indigo-500/20 text-indigo-300",
}

export function ResourceCard({ resource, onClick }: ResourceCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative flex flex-col items-start p-5 rounded-xl border-2 transition-all duration-200 text-left w-full",
        "hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5",
        categoryColors[resource.category] || "bg-card border-border"
      )}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl" role="img" aria-label={resource.name}>
          {resource.icon}
        </span>
        <div>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {resource.name}
          </h3>
          {resource.shortName && (
            <span className="text-xs text-muted-foreground font-mono">
              ({resource.shortName})
            </span>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
        {resource.description}
      </p>
      <span
        className={cn(
          "mt-auto text-xs px-2 py-1 rounded-full font-medium",
          categoryBadgeColors[resource.category] || "bg-secondary text-secondary-foreground"
        )}
      >
        {resource.category}
      </span>
    </button>
  )
}
