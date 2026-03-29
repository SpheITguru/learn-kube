"use client"

import { X, ExternalLink, Copy, Check } from "lucide-react"
import { type KubernetesResource } from "@/lib/kubernetes-resources"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface ResourceModalProps {
  resource: KubernetesResource | null
  onClose: () => void
}

export function ResourceModal({ resource, onClose }: ResourceModalProps) {
  const [copied, setCopied] = useState(false)

  if (!resource) return null

  const copyYaml = async () => {
    await navigator.clipboard.writeText(resource.yamlExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-auto bg-card border border-border rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-border bg-card/95 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <span className="text-4xl" role="img" aria-label={resource.name}>
              {resource.icon}
            </span>
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {resource.name}
              </h2>
              {resource.shortName && (
                <span className="text-sm text-muted-foreground font-mono">
                  Short name: {resource.shortName}
                </span>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-secondary"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Overview
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {resource.detailedDescription}
            </p>
          </section>

          {/* Use Cases */}
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">
              Common Use Cases
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {resource.useCases.map((useCase, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  {useCase}
                </li>
              ))}
            </ul>
          </section>

          {/* YAML Example */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-foreground">
                Example YAML
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={copyYaml}
                className="gap-2"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <pre className="p-4 rounded-xl bg-secondary/50 border border-border overflow-x-auto">
              <code className="text-sm font-mono text-foreground">
                {resource.yamlExample}
              </code>
            </pre>
          </section>

          {/* Documentation Link */}
          <section className="pt-4 border-t border-border">
            <a
              href={resource.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              View Official Documentation
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
