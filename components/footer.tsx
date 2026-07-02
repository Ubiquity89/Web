'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-primary/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="w-12 h-px bg-primary/30"></div>
          <span className="text-primary text-lg">♦</span>
          <div className="w-12 h-px bg-primary/30"></div>
        </div>

        {/* Content */}
     
        {/* Divider */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-foreground/50 text-sm">
            Created with love and magic by Muffin✨
          </p>
          <p className="text-foreground/50 text-sm">
            © {currentYear} Mendak's Birthday Celebration. All moments treasured.
          </p>
        </div>

        {/* Decorative footer element */}
        <div className="flex justify-center gap-2 mt-8">
          <span className="text-primary/40 text-lg">✦</span>
          <span className="text-primary/40 text-lg">✦</span>
          <span className="text-primary/40 text-lg">✦</span>
        </div>
      </div>
    </footer>
  )
}
