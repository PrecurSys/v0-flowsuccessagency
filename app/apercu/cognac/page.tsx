import { HomeContent } from '@/components/home-content'
import { PaletteSwitcher } from '@/components/palette-switcher'

export const metadata = {
  title: 'Aperçu — Palette Cognac doré',
}

export default function Page() {
  return (
    <div className="theme-cognac">
      <PaletteSwitcher active="cognac" />
      <main className="min-h-screen bg-background">
        <HomeContent />
      </main>
    </div>
  )
}
