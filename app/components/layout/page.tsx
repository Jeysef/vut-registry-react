"use client";
import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { buttonVariants } from "@/registry/vut/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { 
  LayoutTemplate,
  ArrowRight,
  ArrowLeft,
  Maximize,
  Grid3X3,
  MoveHorizontal,
  RectangleHorizontal,
  ScrollText,
  Minus
} from "lucide-react";
import { cn } from "@/lib/utils";

const components = [
  {
    name: "Container",
    description: "A wrapper component that provides consistent max-width and padding.",
    icon: RectangleHorizontal,
    status: "stable",
    slug: "container"
  },
  {
    name: "Grid",
    description: "CSS Grid-based layout system for complex page structures.",
    icon: Grid3X3,
    status: "stable",
    slug: "grid"
  },
  {
    name: "Stack",
    description: "Vertical and horizontal stack layouts with consistent spacing.",
    icon: LayoutTemplate,
    status: "stable",
    slug: "stack"
  },
  {
    name: "Splitter",
    description: "Resizable panel layouts for split-view interfaces.",
    icon: MoveHorizontal,
    status: "stable",
    slug: "splitter"
  },
  {
    name: "Resizable",
    description: "Resizable container panels with draggable handles.",
    icon: Maximize,
    status: "stable",
    slug: "resizable"
  },
  {
    name: "Aspect Ratio",
    description: "Maintains consistent aspect ratios for media content.",
    icon: RectangleHorizontal,
    status: "stable",
    slug: "aspect-ratio"
  },
  {
    name: "Scroll Area",
    description: "Custom scrollable container with styled scrollbars.",
    icon: ScrollText,
    status: "stable",
    slug: "scroll-area"
  },
  {
    name: "Separator",
    description: "Visual divider lines for separating content sections.",
    icon: Minus,
    status: "stable",
    slug: "separator"
  }
];

export default function LayoutComponentsPage() {
  return (
    <div>
      <PageHeader
        title="Layout Components"
        description="Structural elements and layout primitives for building consistent page structures with sharp precision."
        icon={LayoutTemplate}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Components", href: "/components" },
          { label: "Layout" }
        ]}
      />

      {/* Components Grid */}
      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            {components.map((component) => {
              const Icon = component.icon;
              return (
                <Card key={component.name} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 bg-muted flex items-center justify-center">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                        {component.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{component.name}</CardTitle>
                    <CardDescription>{component.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link 
                      href={`/components/ui/${component.slug}`}
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full gap-2")}
                    >
                      View Component
                      <ArrowRight className="size-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="flex justify-between items-center">
            <Link 
              href="/components" 
              className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
            >
              <ArrowLeft className="size-4" />
              All Components
            </Link>
            <Link 
              href="/components/forms" 
              className={cn(buttonVariants(), "gap-2")}
            >
              Form Controls
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
