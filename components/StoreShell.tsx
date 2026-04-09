'use client'

import { usePathname } from 'next/navigation'
import { CartProvider } from '@/lib/cart'
import { FavoritesProvider } from '@/lib/favorites'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import AnnouncementBar from '@/components/AnnouncementBar'
import BottomNav from '@/components/BottomNav'

export default function StoreShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const isStudio = pathname.startsWith('/studio')

  // Save/Restore path logic
  useEffect(() => {
    if (isStudio) return

    // Save current path if it's not the home page
    if (pathname !== '/') {
      localStorage.setItem('lastVisitedPath', pathname)
    }

    // If on home page, check if we should redirect to last visited (only once per window session)
    if (pathname === '/') {
      const lastPath = localStorage.getItem('lastVisitedPath')
      const sessionAttempted = sessionStorage.getItem('redirectedToLast')
      
      if (lastPath && lastPath !== '/' && !sessionAttempted) {
        sessionStorage.setItem('redirectedToLast', 'true')
        router.push(lastPath)
      }
    }
  }, [pathname, isStudio, router])

  if (isStudio) {
    return <>{children}</>
  }

  return (
    <CartProvider>
      <FavoritesProvider>
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
        <BottomNav />
      </FavoritesProvider>
    </CartProvider>
  )
}
