import { HomeContent } from '@/components/home-content'
import { PaletteSwitcher } from '@/components/palette-switcher'
import { palettes } from '@/lib/palettes'

export const metadata = {
  title: 'Aperçu — Palette Cognac doré',
}

export default function Page() {
  return (
    <div style={palettes.cognac}>
      <PaletteSwitcher active="cognac" />
      <main className="min-h-screen bg-background">
        <HomeContent />
      </main>
    </div>
  )
}
