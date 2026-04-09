'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSent(true)
      setEmail('')
    }
  }

  return (
    <section className="py-20 bg-warm-beige">
      <div className="max-w-xl mx-auto px-4 text-center">
        <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Newsletter</p>
        <h2 className="font-display text-3xl md:text-4xl text-espresso font-light mb-4">
          Restez informée des nouveautés
        </h2>
        <p className="font-body text-sm text-taupe mb-8">
          Pour recevoir nos nouvelles collections, offres exclusives et conseils mode envoyer votre adresse email.
        </p>

        {sent ? (
          <div className="bg-sage/20 border border-sage/40 px-6 py-4 text-sage font-body text-sm">
            ✓ Merci ! Vous êtes maintenant inscrite à notre newsletter.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-0">
            <input
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary whitespace-nowrap px-5 flex items-center gap-2">
              Envoyer <ArrowRight size={14} />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
