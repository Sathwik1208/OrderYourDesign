import { Camera, ArrowUpRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-top">
        <div>
          <a className="brand" href="#top"><span className="brand-mark">oy</span><span>order your design</span></a>
          <p className="footer-note">A little more you, in everything.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#shop">Shop</a><a href="#how-it-works">How it works</a><a href="mailto:hello@orderyourdesign.com">Get in touch</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Order Your Design. Made with intention.</span>
        <div className="footer-social"><a href="#instagram" aria-label="Instagram"><Camera size={15} /></a><a href="#top" aria-label="Back to top">Back to top <ArrowUpRight size={13} /></a></div>
      </div>
    </footer>
  )
}

