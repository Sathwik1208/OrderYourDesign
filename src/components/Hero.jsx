import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> Made by you, made to last</div>
        <h1>Your Design.<br /><em>Your Creation.</em></h1>
        <p className="hero-description">Turn the things you love into something that is entirely yours. Thoughtful pieces, personalized by you.</p>
        <div className="hero-actions">
          <a className="button-dark" href="#shop">Explore products <ArrowRight size={16} /></a>
          <a className="text-link" href="#how-it-works">See how it works <ArrowDown size={14} /></a>
        </div>
        <div className="proof">
          <div className="avatar-stack" aria-hidden="true"><span className="avatar">AM</span><span className="avatar">JL</span><span className="avatar">SK</span><span className="avatar">+</span></div>
          <div className="proof-copy"><strong>Made personal, loved everywhere</strong>Join 2,400+ happy creators</div>
        </div>
      </div>
      <div className="hero-visual" aria-label="A maker wearing a custom printed sweatshirt">
        <div className="hero-photo">
          <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="Model in a relaxed neutral outfit in warm afternoon light" />
          <div className="photo-shade" />
          <div className="photo-note">YOUR IDEAS, OUT IN THE WORLD<strong>Wear it your way.</strong></div>
        </div>
        <div className="floating-card"><span className="floating-swatch"><Sparkles size={20} /></span><span className="floating-copy"><strong>A little more you</strong>Personalized from the first click</span></div>
        <Sparkles className="sparkle" size={22} />
      </div>
    </section>
  )
}
