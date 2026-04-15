import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const heroBadges = ['React', 'Python', 'Systems', 'Web3']

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden py-20 md:py-28">
      <div className="grid-overlay" />
      <div data-reveal className="reveal relative z-10 max-w-3xl">
        <h1 className="glitch font-heading text-5xl leading-tight md:text-7xl">
          Build. Break. Architect.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          byteARQ - where code meets structure
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/80">
            Join the Club
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary/60 text-primary hover:bg-primary/10"
          >
            View Projects
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {heroBadges.map((item) => (
            <Badge key={item} className="border-primary/40 bg-primary/10 text-primary">
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  )
}
