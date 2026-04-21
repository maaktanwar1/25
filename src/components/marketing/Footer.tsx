import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border-default py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Row 1: Logo + nav */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium text-text-muted">Money</span>
            <span className="text-sm font-medium text-accent-gold">Saarthi</span>
          </div>
          <nav className="flex gap-6">
            <a href="#features" className="text-caption transition-colors hover:text-text">
              Features
            </a>
            <a href="#pricing" className="text-caption transition-colors hover:text-text">
              Pricing
            </a>
            <Link href="/privacy" className="text-caption transition-colors hover:text-text">
              Privacy
            </Link>
            <Link href="/terms" className="text-caption transition-colors hover:text-text">
              Terms
            </Link>
          </nav>
        </div>

        {/* Row 2: Copyright */}
        <p className="text-caption mt-8 text-center">
          Money Saarthi &copy; {new Date().getFullYear()}. All rights reserved.
        </p>

        {/* Row 3: SEBI Disclaimer */}
        <p className="mt-4 text-center text-xs leading-relaxed text-text-subtle">
          Money Saarthi provides analysis tools only, not financial advice. Always do your own
          research before trading. F&amp;O trading involves substantial risk of loss.
        </p>
      </div>
    </footer>
  );
}
