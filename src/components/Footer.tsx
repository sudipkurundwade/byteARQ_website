import { Separator } from '@/components/ui/separator'

const navLinks = ['About', 'Events', 'Team', 'Contact']

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="font-heading text-base text-foreground">
            byte<span className="text-primary">ARQ</span>
          </p>
          <p>Where digital architects are built.</p>
        </div>
        <div className="flex gap-4">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-primary">
              {link}
            </a>
          ))}
        </div>
        <p>© 2025 byteARQ. All rights reserved.</p>
      </div>
      <Separator className="mt-6 opacity-0" />
    </footer>
  )
}
