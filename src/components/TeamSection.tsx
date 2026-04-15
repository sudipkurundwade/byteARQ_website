import { Globe, MessagesSquare, Rocket } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const members: [string, string, string][] = [
  ['AR', 'Aarav Rao', 'President'],
  ['SI', 'Sana Iqbal', 'VP'],
  ['NK', 'Nikhil Kaushik', 'Tech Lead'],
  ['PM', 'Priya Mehta', 'Design Lead'],
  ['DV', 'Dev Verma', 'Events Head'],
]

export function TeamSection() {
  return (
    <section id="team" className="scroll-mt-24 py-16">
      <h2 data-reveal className="reveal mb-8 font-heading text-3xl md:text-4xl">
        Team
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {members.map(([initials, name, role]) => (
          <Card key={name} data-reveal className="reveal border-border/70 bg-card/60">
            <CardHeader className="items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/70 to-cyan-400/70 font-heading text-sm text-black">
                {initials}
              </div>
              <CardTitle className="font-heading text-lg">{name}</CardTitle>
              <p className="text-sm text-muted-foreground">{role}</p>
            </CardHeader>
            <CardContent className="flex gap-3 text-muted-foreground">
              <a href="#" aria-label={`${name} portfolio`}>
                <Globe className="h-4 w-4 hover:text-primary" />
              </a>
              <a href="#" aria-label={`${name} updates`}>
                <MessagesSquare className="h-4 w-4 hover:text-primary" />
              </a>
              <a href="#" aria-label={`${name} community`}>
                <Rocket className="h-4 w-4 hover:text-primary" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
