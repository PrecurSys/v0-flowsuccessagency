import { HomeContent } from '@/components/home-content'
import { PaletteSwitcher } from '@/components/palette-switcher'
import { palettes } from '@/lib/palettes'

export const metadata = {
  title: 'Aperçu — Palette Terracotta',
}

export default function Page() {
  return (
    <div style={palettes.terracotta}>
      <PaletteSwitcher active="terracotta" />
      <main className="min-h-screen bg-background">
        <HomeContent />
      </main>
    </div>
  )
}
