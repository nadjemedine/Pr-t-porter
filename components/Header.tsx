'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { useFavorites } from '@/lib/favorites'
import { client, urlFor } from '@/lib/sanity'

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; }[];
};

const baseNavItems: NavItem[] = [
  {
    label: 'Nouveautés',
    href: '/nouveautes',
  },
  {
    label: 'Soldes',
    href: '/soldes',
  },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [settings, setSettings] = useState<any>(null)
  const [navItems, setNavItems] = useState<NavItem[]>(baseNavItems)
  const { totalItems, dispatch } = useCart()
  const { favorites } = useFavorites()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      // Fetch settings
      const settingsData = await client.fetch(`
        *[_type == "settings"][0] {
          logo,
          siteName
        }
      `)
      setSettings(settingsData)

      // Fetch categories for menu
      const categories = await client.fetch(`
        *[_type == "category" && isActive == true && !defined(parent)] | order(order asc) {
          name,
          "slug": slug.current
        }
      `)

      if (categories && categories.length > 0) {
        const categoryItem: NavItem = {
          label: 'Categories',
          href: '/produits',
          children: categories.map((cat: any) => ({
            label: cat.name,
            href: `/produits?category=${cat.slug}`
          }))
        }
        setNavItems([...baseNavItems, categoryItem])
      }
    }
    fetchData()
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm' : 'bg-cream'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              className="md:hidden text-espresso"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center">
              {settings?.logo ? (
                <Image
                  src={urlFor(settings.logo).width(500).height(150).url()}
                  alt={settings.logo.alt || settings.siteName || 'Logo'}
                  width={250}
                  height={75}
                  className="h-16 md:h-20 w-auto object-contain"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <span className="font-display text-2xl md:text-3xl font-light tracking-wider text-espresso leading-none uppercase">
                    {settings?.siteName || 'Mariposa'}
                  </span>
                  <span className="font-body text-[9px] tracking-[0.3em] uppercase text-taupe mt-0.5">
                    Prêt à Porter
                  </span>
                </div>
              )}
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href={item.href} className="nav-link flex items-center gap-1">
                    {item.label}
                    {item.children && <ChevronDown size={12} />}
                  </Link>

                  {item.children && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 bg-white shadow-xl min-w-[180px] py-3 animate-fade-in border-t-2 border-gold">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-5 py-2.5 text-xs tracking-widest uppercase font-body text-espresso hover:bg-cream hover:text-gold transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-espresso hover:text-gold transition-colors"
                aria-label="Rechercher"
              >
                <Search size={20} />
              </button>

              <Link
                href="/favoris"
                className="relative text-espresso hover:text-gold transition-colors"
                aria-label="Favoris"
              >
                <Heart size={20} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-body">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <button
                onClick={() => dispatch({ type: 'OPEN_CART' })}
                className="relative text-espresso hover:text-gold transition-colors"
                aria-label="Panier"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-espresso text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-body">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="pb-4 animate-fade-in">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pr-10"
                  autoFocus
                />
                <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-taupe" />
              </div>
            </div>
          )}
        </div>

        {/* Thin decorative line */}
        <div className="h-px bg-gradient-to-r from-transparent via-taupe/30 to-transparent" />
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-espresso/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-4/5 max-w-sm bg-cream animate-slide-in overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-warm-beige">
              <span className="font-display text-xl text-espresso">Menu</span>
              <button onClick={() => setMobileOpen(false)}>
                <X size={22} className="text-espresso" />
              </button>
            </div>
            <nav className="p-5 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="block py-3 text-sm tracking-widest uppercase font-body text-espresso border-b border-warm-beige/50"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 mt-1 space-y-1 mb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-2 text-xs tracking-widest uppercase font-body text-taupe"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
