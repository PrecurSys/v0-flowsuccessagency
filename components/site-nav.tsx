'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Instagram, Menu, X } from 'lucide-react'

const links = [
  { href: '/offres', label: 'Offres' },
  { href: '/ressources', label: 'Ressources' },
  { href: '/faq', label: 'FAQ' },
  { href: '/a-propos', label: 'À propos' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-line bg-background/90 px-6 py-3 backdrop-blur-md md:px-12">
        <Link href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="font-serif text-xl text-ink">
            Marion<span className="text-brand">.</span>
          </span>
          <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.22em] text-ink-muted sm:block">
            Community management · Relation client
          </span>
        </Link>

        <div className="flex items-center gap-5 md:gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden text-[13px] text-ink-muted transition-colors hover:text-ink sm:block"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/marion.flowsuccessagency"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-ink-muted transition-colors hover:text-brand sm:block"
            aria-label="Instagram @marion.flowsuccessagency"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <Link
            href="/rendez-vous"
            className="rounded-full bg-brand px-5 py-2 text-[13px] font-medium text-cream transition-opacity hover:opacity-90"
            onClick={() => setOpen(false)}
          >
            Prendre rendez-vous
          </Link>

          {/* Hamburger — mobile uniquement */}
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream-bg sm:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </nav>

      {/* Drawer mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 sm:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute inset-x-0 top-[57px] border-b border-line bg-background/97 px-6 py-3 shadow-lg backdrop-blur-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-0.5">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-3 py-3.5 text-[15px] text-ink transition-colors hover:bg-cream-bg"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-1 border-t border-line pt-3 pb-1">
                <a
                  href="https://www.instagram.com/marion.flowsuccessagency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl px-3 py-3.5 text-[15px] text-ink-muted transition-colors hover:bg-cream-bg"
                  onClick={() => setOpen(false)}
                >
                  <Instagram className="h-4 w-4" />
                  @marion.flowsuccessagency
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
