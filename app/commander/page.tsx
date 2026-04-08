'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart'
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'

const WILAYAS = [
  'Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra',
  'Béchar', 'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret',
  'Tizi Ouzou', 'Alger', 'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda',
  'Sidi Bel Abbès', 'Annaba', 'Guelma', 'Constantine', 'Médéa', 'Mostaganem',
  "M'Sila", 'Mascara', 'Ouargla', 'Oran', 'El Bayadh', 'Illizi', 'Bordj Bou Arréridj',
  'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued', 'Khenchela',
  'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent',
  'Ghardaïa', 'Relizane',
]

export default function CommanderPage() {
  const { state, totalPrice, dispatch } = useCart()
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', wilaya: '', commune: '', address: '', notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    dispatch({ type: 'CLEAR_CART' })
  }

  const delivery = 500
  const total = totalPrice + delivery

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <CheckCircle size={64} className="text-sage mx-auto mb-6" />
          <h1 className="font-display text-4xl text-espresso mb-4">Commande Confirmée !</h1>
          <p className="font-body text-taupe mb-2">
            Merci pour votre commande. Notre équipe vous contactera dans les plus brefs délais.
          </p>
          <p className="font-body text-sm text-taupe mb-8">
            Livraison sous 2-5 jours ouvrables partout en Algérie.
          </p>
          <a href="/" className="btn-primary">Retour à l'Accueil</a>
        </div>
      </div>
    )
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 text-center">
        <div>
          <p className="font-display text-2xl text-taupe mb-4">Votre panier est vide</p>
          <a href="/produits" className="btn-primary">Découvrir nos produits</a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="section-title">Commander</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-4" />
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h2 className="font-display text-2xl text-espresso mb-6">Informations de Livraison</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Prénom *</label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Nom *</label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Téléphone *</label>
              <input
                type="tel"
                required
                placeholder="0X XX XX XX XX"
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Wilaya *</label>
              <select
                required
                value={form.wilaya}
                onChange={e => setForm(f => ({ ...f, wilaya: e.target.value }))}
                className="input-field"
              >
                <option value="">Sélectionner une wilaya</option>
                {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Commune *</label>
              <input
                type="text"
                required
                value={form.commune}
                onChange={e => setForm(f => ({ ...f, commune: e.target.value }))}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Adresse complète *</label>
              <textarea
                required
                rows={3}
                value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                className="input-field resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-body tracking-widest uppercase text-taupe mb-1.5">Notes (optionnel)</label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                placeholder="Instructions spéciales pour la livraison..."
                className="input-field resize-none"
              />
            </div>

            {/* Payment */}
            <div className="bg-warm-beige p-4 mt-4">
              <p className="font-body text-xs tracking-widest uppercase text-espresso mb-2">Mode de Paiement</p>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="payment" value="cod" defaultChecked className="accent-espresso" />
                <span className="font-body text-sm text-espresso">Paiement à la livraison (Cash)</span>
              </label>
            </div>

            <button type="submit" className="btn-primary w-full mt-6 text-center">
              Confirmer la Commande — {total.toLocaleString('fr-DZ')} DA
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <h2 className="font-display text-2xl text-espresso mb-6">Récapitulatif</h2>
          <div className="bg-white p-6 space-y-4">
            {state.items.map(item => (
              <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-4">
                <div className="relative w-16 h-20 bg-warm-beige flex-shrink-0 overflow-hidden">
                  {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                </div>
                <div className="flex-1">
                  <p className="font-body text-sm text-espresso font-medium">{item.name}</p>
                  <p className="font-body text-xs text-taupe mt-0.5">
                    {item.color && `${item.color}`}{item.size && ` · ${item.size}`} · ×{item.quantity}
                  </p>
                  <p className="font-body text-sm text-espresso mt-1">
                    {(item.price * item.quantity).toLocaleString('fr-DZ')} DA
                  </p>
                </div>
              </div>
            ))}

            <div className="border-t border-warm-beige pt-4 space-y-2">
              <div className="flex justify-between font-body text-sm text-taupe">
                <span>Sous-total</span>
                <span>{totalPrice.toLocaleString('fr-DZ')} DA</span>
              </div>
              <div className="flex justify-between font-body text-sm text-taupe">
                <span>Livraison</span>
                <span>{delivery.toLocaleString('fr-DZ')} DA</span>
              </div>
              <div className="flex justify-between font-display text-xl text-espresso pt-2 border-t border-warm-beige">
                <span>Total</span>
                <span>{total.toLocaleString('fr-DZ')} DA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
