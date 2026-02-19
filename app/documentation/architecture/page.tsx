import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Separator } from "@/registry/vut/ui/separator";
import { Header } from "@/components/header";
import { 
  ArrowRight, 
  Layers, 
  Code2, 
  Palette, 
  Box,
  GitBranch,
  CheckCircle2
} from "lucide-react";

const techStack = [
  {
    name: "Base UI",
    description: "Headless, unstyled UI components for building accessible web apps.",
    icon: Box,
    href: "https://base-ui.com",
    features: ["Unstyled primitives", "Accessibility first", "TypeScript support"]
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first CSS framework for rapid UI development.",
    icon: Palette,
    href: "https://tailwindcss.com",
    features: ["Utility classes", "Dark mode", "Custom theming"]
  },
  {
    name: "TypeScript",
    description: "Strongly typed programming language that builds on JavaScript.",
    icon: Code2,
    href: "https://www.typescriptlang.org",
    features: ["Type safety", "IntelliSense", "Better DX"]
  }
];

const principles = [
  {
    title: "Constructed Geometry",
    description: "Sharp edges, strict grid systems, and zero border radius. Every element is engineered, not decorated.",
    icon: Layers
  },
  {
    title: "High Contrast",
    description: "VUT Red against white or black. Maximum readability and accessibility compliance.",
    icon: CheckCircle2
  },
  {
    title: "Faculty Identity",
    description: "Each faculty maintains unique color identity while sharing unified design language.",
    icon: GitBranch
  }
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <Link href="/documentation" className="hover:text-primary font-bold uppercase tracking-wide">Documentation</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Architecture</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Architecture
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Understanding the technical foundation of the VUT Design System.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Technology Stack</h2>
            <Separator className="bg-primary h-1 w-24" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <Card key={tech.name} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mb-4">
                      <Icon className="size-6" />
                    </div>
                    <CardTitle>{tech.name}</CardTitle>
                    <CardDescription>{tech.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {tech.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="size-4 text-primary" />
                          <span className="font-bold uppercase tracking-wide">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link 
                      href={tech.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6 w-full"
                    >
                      Learn More
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Design Principles</h2>
            <Separator className="bg-primary h-1 w-24" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <Card key={principle.title} className="border-2">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mb-4">
                      <Icon className="size-6" />
                    </div>
                    <CardTitle>{principle.title}</CardTitle>
                    <CardDescription>{principle.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="border-4 border-primary p-8 md:p-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Component Structure</h2>
            <Separator className="bg-primary h-1 w-24 mb-8" />
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wide mb-4">Registry Pattern</h3>
                <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                  Components are organized in a registry pattern for easy discovery and installation.
                </p>
                <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
{`registry/
├── vut/
│   ├── ui/           # Primitive components
│   ├── blocks/       # Composite components
│   └── hooks/        # Custom hooks
└── registry.json     # Component manifest`}
                </pre>
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wide mb-4">Naming Conventions</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide">UI</Badge>
                    <span className="text-muted-foreground font-bold uppercase tracking-wide">Primitive building blocks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide">Block</Badge>
                    <span className="text-muted-foreground font-bold uppercase tracking-wide">Composite components</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide">Hook</Badge>
                    <span className="text-muted-foreground font-bold uppercase tracking-wide">Reusable logic</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Continue Learning</h2>
            <Separator className="bg-primary h-1 w-24 mx-auto mb-8" />
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/documentation/getting-started"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6"
              >
                Getting Started
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link 
                href="/components"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6"
              >
                Components
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
