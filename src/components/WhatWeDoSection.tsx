import { Brain, Code2, Server, TerminalSquare } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { type LucideIcon } from 'lucide-react'

const activities: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Full-stack products with modern frontend and backend tooling.',
  },
  {
    icon: Server,
    title: 'Systems & OS',
    desc: 'Low-level programming, performance, and systems internals.',
  },
  {
    icon: Brain,
    title: 'Data & AI',
    desc: 'Applied machine learning, data workflows, and experimentation.',
  },
  {
    icon: TerminalSquare,
    title: 'Competitive Programming',
    desc: 'Problem solving, contests, and algorithmic rigor.',
  },
]

export function WhatWeDoSection() {
  return (
    <section className="scroll-mt-24 py-16">
      <h2 data-reveal className="reveal mb-8 font-heading text-3xl md:text-4xl">
        What We Do
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map(({ icon: Icon, title, desc }) => (
          <Card
            key={title}
            data-reveal
            className="reveal border-border/70 bg-card/50 transition hover:border-primary/80 hover:shadow-[0_0_24px_rgba(0,255,136,0.2)]"
          >
            <CardHeader>
              <Icon className="mb-2 h-5 w-5 text-primary" />
              <CardTitle className="font-heading text-xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
