"use client";
import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Separator } from "@/registry/vut/ui/separator";
import { buttonVariants } from "@/registry/vut/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { 
  ArrowRight, 
  Layers, 
  Code2, 
  Palette, 
  Box,
  GitBranch,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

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
    <div>
      <PageHeader
        title="Architecture"
        description="Understanding the technical foundation of the VUT Design System."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Documentation", href: "/documentation" },
          { label: "Architecture" }
        ]}
      />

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
                      className={cn(buttonVariants({ variant: "outline" }), "w-full gap-2")}
                    >
                      Learn More
                      <ArrowRight className="size-4" />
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
                <pre className="bg-muted p-4 font-mono text-sm overflow-x-auto">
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
                className={cn(buttonVariants(), "gap-2")}
              >
                Getting Started
                <ArrowRight className="size-4" />
              </Link>
              <Link 
                href="/components"
                className={cn(buttonVariants({ variant: "outline" }))}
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
