import { ExternalLink } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 text-primary"
              fill="currentColor"
            >
              <path d="M15.9.5c-.4 0-.7.1-1 .3L3.1 7.2c-.6.4-1 1-1 1.8v13.1c0 .7.4 1.4 1 1.8l11.8 6.4c.3.2.6.3 1 .3s.7-.1 1-.3l11.8-6.4c.6-.4 1-1 1-1.8V8.9c0-.7-.4-1.4-1-1.8L15.9.8c-.3-.2-.6-.3-1-.3zm0 2.2l10.6 5.8L16 14.3 5.4 8.5 16 2.7zm-11.6 7.8l10.6 5.8v11.5l-10.6-5.8V10.5zm23.2 0V25l-10.6 5.8V19.3l10.6-5.8z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">
              K8s Resources
            </h1>
            <p className="text-xs text-muted-foreground">
              Learn Kubernetes Resources
            </p>
          </div>
        </div>
        <a
          href="https://kubernetes.io/docs/home/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="hidden sm:inline">Official Docs</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </header>
  )
}
