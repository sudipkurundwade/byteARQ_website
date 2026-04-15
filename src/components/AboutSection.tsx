import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const stats: [string, string][] = [
  ['200+', 'Members'],
  ['30+', 'Projects'],
  ['15+', 'Events/Year'],
  ['5', 'Years Active'],
]

const tags = ['#WebDev', '#Systems', '#OpenSource', '#DSA']

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16">
      <div className="grid gap-8 md:grid-cols-2">
        <div data-reveal className="reveal space-y-5">
          <h2 className="font-heading text-3xl md:text-4xl">About byteARQ</h2>
          <p className="text-muted-foreground">
            byteARQ is a college tech club focused on software architecture, systems thinking, and
            practical engineering. We design, ship, and analyze real products across modern stacks.
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline" className="border-primary/40 text-primary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <div data-reveal className="reveal grid gap-4 sm:grid-cols-2">
          {stats.map(([value, label]) => (
            <Card key={label} className="border-border/60 bg-card/60">
              <CardHeader>
                <CardTitle className="font-heading text-3xl text-primary">{value}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{label}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
