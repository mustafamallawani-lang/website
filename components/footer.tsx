export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="text-3xl font-bold tracking-tight mb-6">
              ROYAL<span className="text-primary-foreground/70">MS</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed max-w-md">
              Creative marketing and media production agency dedicated to elevating brands through innovative
              storytelling and strategic design.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Brand Identity</li>
              <li>Video Production</li>
              <li>Digital Marketing</li>
              <li>Photography</li>
              <li>Creative Design</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-primary-foreground/80">
              <div>Smouha, Alexandria, Egypt</div>
              <div>+20 10 93261513</div>
              <div>Sales@royalms.com</div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 Royal Media Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
