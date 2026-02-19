"use client"

import * as React from "react"
import Link from "next/link"
import { Search, Menu, X, Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import { Container } from "@/registry/vut/blocks/container/container"
import { useFaculty } from "@/lib/vut-context"

interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  navigation?: { label: string; href: string }[]
  showSearch?: boolean
  showLanguageToggle?: boolean
}

function Header({
  className,
  logo,
  navigation,
  showSearch = true,
  showLanguageToggle = true,
  ...props
}: HeaderProps) {
  const { facultyConfig } = useFaculty()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [language, setLanguage] = React.useState<"cz" | "en">("cz")

  const defaultNavigation = [
    { label: "Uchazeči", href: "/applicants" },
    { label: "Studenti", href: "/students" },
    { label: "Věda a výzkum", href: "/research" },
    { label: "Mezinárodní", href: "/international" },
    { label: "O univerzitě", href: "/about" },
  ]

  const nav = navigation ?? defaultNavigation

  return (
    <header
      data-slot="header"
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background",
        className
      )}
      {...props}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              {logo ?? (
                <div
                  className="size-10"
                  style={{ backgroundColor: facultyConfig.color }}
                />
              )}
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-bold uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {showSearch && (
              <Button variant="ghost" size="icon-sm" aria-label="Search">
                <Search className="size-4" />
              </Button>
            )}

            {showLanguageToggle && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === "cz" ? "en" : "cz")}
                className="gap-1"
              >
                <Globe className="size-4" />
                <span className="uppercase">{language}</span>
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t py-4">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-bold uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </Container>
    </header>
  )
}

export { Header }
export type { HeaderProps }
