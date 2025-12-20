export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <span className="text-sm font-bold text-primary-foreground">S</span>
          </div>
          <span className="font-bold text-foreground">SkyConnect</span>
        </div>

        <p className="text-sm text-muted-foreground">&copy; 2025 SkyConnect. All rights reserved.</p>
      </div>
    </footer>
  )
}
