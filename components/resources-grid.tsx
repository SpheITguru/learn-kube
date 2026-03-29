"use client"

import { useState, useMemo, useEffect, useCallback } from "react"
import { SearchBar } from "./search-bar"
import { CategoryFilter } from "./category-filter"
import { ResourceCard } from "./resource-card"
import { ResourceModal } from "./resource-modal"
import { kubernetesResources, type Category, type KubernetesResource } from "@/lib/kubernetes-resources"

export function ResourcesGrid() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<Category>("All")
  const [selectedResource, setSelectedResource] = useState<KubernetesResource | null>(null)

  const filteredResources = useMemo(() => {
    return kubernetesResources.filter((resource) => {
      const matchesSearch =
        resource.name.toLowerCase().includes(search.toLowerCase()) ||
        resource.description.toLowerCase().includes(search.toLowerCase()) ||
        resource.shortName?.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === "All" || resource.category === category

      return matchesSearch && matchesCategory
    })
  }, [search, category])

  // Keyboard shortcut for search
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault()
      const searchInput = document.querySelector<HTMLInputElement>('input[type="text"]')
      searchInput?.focus()
    }
    if (e.key === "Escape" && selectedResource) {
      setSelectedResource(null)
    }
  }, [selectedResource])

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedResource) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [selectedResource])

  return (
    <>
      <div className="space-y-8">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter selected={category} onChange={setCategory} />

        {filteredResources.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No resources found matching your search.
            </p>
            <button
              onClick={() => {
                setSearch("")
                setCategory("All")
              }}
              className="mt-4 text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onClick={() => setSelectedResource(resource)}
              />
            ))}
          </div>
        )}

        <p className="text-center text-sm text-muted-foreground">
          Showing {filteredResources.length} of {kubernetesResources.length} resources
        </p>
      </div>

      <ResourceModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
      />
    </>
  )
}
