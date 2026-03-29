export function Footer() {
  return (
    <footer className="border-t border-surface-light bg-surface/50 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/50">
            &copy; {new Date().getFullYear()} GitScore. Built for developers, by developers.
          </p>
          <div className="flex gap-6 text-sm text-foreground/50">
            <a href="#" className="hover:text-primary transition">
              About
            </a>
            <a href="#" className="hover:text-primary transition">
              Privacy
            </a>
            <a href="#" className="hover:text-primary transition">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
