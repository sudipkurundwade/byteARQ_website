import { Menu } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const navLinks = ['About', 'Events', 'Team', 'Contact']

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#home" className="font-heading text-xl tracking-tight">
          byte<span className="text-primary">ARQ</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-muted-foreground transition hover:text-primary"
            >
              {link}
            </a>
          ))}
        </div>
        <Sheet>
          <SheetTrigger className="md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent className="border-border bg-card">
            <SheetHeader>
              <SheetTitle className="font-heading">byteARQ</SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex flex-col gap-4 px-4">
              {navLinks.map((link) => (
                <SheetClose key={link} className="text-left">
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {link}
                  </a>
                </SheetClose>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
