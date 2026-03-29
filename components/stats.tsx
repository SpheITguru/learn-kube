import { kubernetesResources, categories } from "@/lib/kubernetes-resources"

export function Stats() {
  const totalResources = kubernetesResources.length
  const totalCategories = categories.length - 1 // Exclude "All"

  return (
    <div className="flex flex-wrap justify-center gap-8 text-center">
      <div>
        <p className="text-3xl font-bold text-primary">{totalResources}</p>
        <p className="text-sm text-muted-foreground">Resources</p>
      </div>
      <div className="w-px bg-border" />
      <div>
        <p className="text-3xl font-bold text-primary">{totalCategories}</p>
        <p className="text-sm text-muted-foreground">Categories</p>
      </div>
      <div className="w-px bg-border" />
      <div>
        <p className="text-3xl font-bold text-primary">100%</p>
        <p className="text-sm text-muted-foreground">Free</p>
      </div>
    </div>
  )
}
