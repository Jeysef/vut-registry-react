import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import { Container } from "@/registry/vut/blocks/container/container"
import { Separator } from "@/registry/vut/ui/separator"

interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  columns?: {
    title: string
    links: { label: string; href: string }[]
  }[]
  showSocialLinks?: boolean
  showContactInfo?: boolean
}

function Footer({
  className,
  columns,
  showSocialLinks = true,
  showContactInfo = true,
  ...props
}: FooterProps) {
  const currentYear = new Date().getFullYear()

  const defaultColumns = [
    {
      title: "Pro uchazeče",
      links: [
        { label: "Studijní programy", href: "/programs" },
        { label: "Přijímací řízení", href: "/admissions" },
        { label: "Dny otevřených dveří", href: "/open-days" },
        { label: "Maturity", href: "/maturita" },
      ],
    },
    {
      title: "Pro studenty",
      links: [
        { label: "Student portál", href: "/portal" },
        { label: "Harmonogram", href: "/schedule" },
        { label: "Stipendia", href: "/scholarships" },
        { label: "Koleje a jídelny", href: "/accommodation" },
      ],
    },
    {
      title: "Věda a výzkum",
      links: [
        { label: "Výzkumné projekty", href: "/research" },
        { label: "Publikace", href: "/publications" },
        { label: "Granty", href: "/grants" },
        { label: "Spolupráce", href: "/cooperation" },
      ],
    },
    {
      title: "O univerzitě",
      links: [
        { label: "Historie", href: "/history" },
        { label: "Vedení", href: "/leadership" },
        { label: "Kontakty", href: "/contacts" },
        { label: "Pro média", href: "/media" },
      ],
    },
  ]

  const footerColumns = columns ?? defaultColumns

  return (
    <footer
      data-slot="footer"
      className={cn("bg-foreground text-background", className)}
      {...props}
    >
      <Container className="py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {footerColumns.map((column) => (
            <div key={column.title} className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wide">
                {column.title}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 transition-colors hover:text-background"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {showContactInfo && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wide">
                Kontakt
              </h3>
              <address className="not-italic text-sm text-background/70 space-y-1">
                <p>Antonínská 548/1</p>
                <p>601 90 Brno</p>
                <p>IČO: 00216305</p>
              </address>
            </div>
          )}
        </div>

        <Separator className="my-8 bg-background/20" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70">
            © {currentYear} Vysoké učení technické v Brně. Všechna práva vyhrazena.
          </p>

          {showSocialLinks && (
            <div className="flex items-center gap-4">
              <Link
                href="https://facebook.com/vutbrno"
                className="text-background/70 hover:text-background transition-colors"
              >
                Facebook
              </Link>
              <Link
                href="https://instagram.com/vutbrno"
                className="text-background/70 hover:text-background transition-colors"
              >
                Instagram
              </Link>
              <Link
                href="https://linkedin.com/company/vutbrno"
                className="text-background/70 hover:text-background transition-colors"
              >
                LinkedIn
              </Link>
            </div>
          )}
        </div>
      </Container>
    </footer>
  )
}

export { Footer }
export type { FooterProps }
