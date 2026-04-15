import { ArrowRight, Globe, MessagesSquare, Rocket, TerminalSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-16">
      <Card data-reveal className="reveal border-primary/40 bg-card/70 p-6 md:p-10">
        <CardHeader className="px-0">
          <CardTitle className="font-heading text-3xl md:text-4xl">
            Ready to Architect Something Great?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 px-0">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="you@college.edu"
              className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none ring-primary/30 focus:ring-2"
            />
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/80">
              Join <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <a href="#" className="inline-flex items-center gap-2 hover:text-primary">
              <Globe className="h-4 w-4" />GitHub
            </a>
            <a href="#" className="inline-flex items-center gap-2 hover:text-primary">
              <MessagesSquare className="h-4 w-4" />Instagram
            </a>
            <a href="#" className="inline-flex items-center gap-2 hover:text-primary">
              <TerminalSquare className="h-4 w-4" />LinkedIn
            </a>
            <a href="#" className="inline-flex items-center gap-2 hover:text-primary">
              <Rocket className="h-4 w-4" />Discord
            </a>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
