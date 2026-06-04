import { HomeContent } from '@/components/home-content'
import { PaletteSwitcher } from '@/components/palette-switcher'

export const metadata = {
  title: 'Aperçu — Palette Terracotta',
}

export default function Page() {
  return (
    <div className="theme-terracotta">
      <PaletteSwitcher active="terracotta" />
      <main className="min-h-screen bg-background">
        <HomeContent />
      </main>
    </div>
  )
}
