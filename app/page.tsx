import { Header } from "@/components/header"
import { Stats } from "@/components/stats"
import { ResourcesGrid } from "@/components/resources-grid"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16 space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Learn{" "}
            <span className="text-primary">Kubernetes</span>{" "}
            Resources
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore and understand the core building blocks of Kubernetes.
            Click on any resource to learn more and access official documentation.
          </p>
          <Stats />
        </section>

        {/* Resources Grid */}
        <ResourcesGrid />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Built for learning purposes. All documentation links point to the official{" "}
            <a
              href="https://kubernetes.io/docs/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Kubernetes documentation
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  )
}
