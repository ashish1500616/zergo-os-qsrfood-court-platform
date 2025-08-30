import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-3 lg:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-xl sm:text-2xl font-display font-bold text-foreground">
                Zergo OS
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link 
                href="#features" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link 
                href="#pricing" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link 
                href="#about" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link 
                href="/careers" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Careers
              </Link>
            </div>

            {/* Right CTAs */}
            <div className="flex items-center space-x-2 lg:space-x-3">
              <button className="text-sm px-3 lg:px-4 py-2 text-muted-foreground hover:text-foreground transition-colors">
                Log in
              </button>
              <button className="text-sm px-3 lg:px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                Get started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Temporary content */}
      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-12 sm:space-y-16 lg:space-y-24 max-w-7xl">
        <div className="text-center py-20">
          <h1 className="text-4xl md:text-6xl font-display font-black text-foreground mb-6">
            🚀 The Operating System for QSRs & Food Courts
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Streamline operations, boost revenue, and delight customers with our integrated platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-colors">
              Book a Demo
            </button>
            <button className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 px-8 py-6 text-lg font-semibold rounded-lg transition-colors">
              Talk to Sales
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}