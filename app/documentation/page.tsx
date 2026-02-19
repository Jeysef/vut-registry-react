import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Button } from "@/registry/vut/ui/button";
import { Separator } from "@/registry/vut/ui/separator";
import { Header } from "@/components/header";
import { 
  BookOpen,
  ArrowRight,
  Download,
  Code2,
  FileText,
  Github,
  Layers,
  Palette,
  Box
} from "lucide-react";

const sections = [
  {
    title: "Getting Started",
    description: "Installation and setup guide for the VUT Design System.",
    icon: Download,
    href: "/documentation/getting-started",
    links: [
      { label: "Installation", href: "/documentation/installation" },
      { label: "Configuration", href: "/documentation/configuration" },
      { label: "First Component", href: "/components" }
    ]
  },
  {
    title: "Components",
    description: "Detailed documentation for all 50+ components.",
    icon: Box,
    href: "/components",
    links: [
      { label: "Layout", href: "/components/layout" },
      { label: "Forms", href: "/components/forms" },
      { label: "Overlays", href: "/components/overlays" },
      { label: "Data Display", href: "/components/data-display" },
      { label: "Feedback", href: "/components/feedback" },
      { label: "Navigation", href: "/components/navigation" }
    ]
  },
  {
    title: "Theming",
    description: "Customize and extend the design system.",
    icon: Palette,
    href: "/themes",
    links: [
      { label: "Faculty Themes", href: "/themes" },
      { label: "Color Tokens", href: "/documentation/colors" },
      { label: "Typography", href: "/documentation/typography" },
      { label: "Dark Mode", href: "/documentation/dark-mode" }
    ]
  },
  {
    title: "Architecture",
    description: "Understanding the technical foundation.",
    icon: Layers,
    href: "/documentation/architecture",
    links: [
      { label: "Base UI", href: "https://base-ui.com" },
      { label: "Tailwind CSS", href: "https://tailwindcss.com" },
      { label: "TypeScript", href: "https://www.typescriptlang.org" },
      { label: "Accessibility", href: "/documentation/accessibility" }
    ]
  }
];

const quickLinks = [
  {
    title: "GitHub",
    description: "Source code and contributions",
    icon: Github,
    href: "https://github.com/vut/design-system",
    external: true
  },
  {
    title: "Base UI",
    description: "Underlying component library",
    icon: Code2,
    href: "https://base-ui.com",
    external: true
  },
  {
    title: "Changelog",
    description: "Version history and updates",
    icon: FileText,
    href: "/documentation/changelog",
    external: false
  }
];

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Documentation</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center">
              <BookOpen className="size-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide">Documentation</h1>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Everything you need to build with the VUT Design System.
          </p>
        </Container>
      </section>

      {/* Documentation Sections */}
      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Card key={section.title} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mb-4">
                      <Icon className="size-6" />
                    </div>
                    <CardTitle>{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {section.links.map((link) => (
                        <Link key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                          <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px] hover:bg-primary hover:text-primary-foreground cursor-pointer">
                            {link.label}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href={section.href}>
                        Read {section.title}
                        <ArrowRight className="ml-2 size-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-muted/30 border-y-2 border-border">
        <Container>
          <h2 className="text-3xl font-bold uppercase tracking-wide mb-8 text-center">Quick Links</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-2 text-center">
                  <CardContent className="pt-6">
                    <Icon className="size-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-bold uppercase tracking-wide mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}>
                        {item.external ? 'Open' : 'View'}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Ready to Start?</h2>
            <Separator className="bg-primary h-1 w-24 mx-auto mb-8" />
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/components">
                  Browse Components
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/themes">
                  View Themes
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
