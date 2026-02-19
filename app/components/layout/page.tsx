import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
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
      {/* Page Header */}
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <Link href="/components" className="hover:text-primary font-bold uppercase tracking-wide">Components</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Layout</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center">
              <LayoutTemplate className="size-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide">
                Layout Components
              </h1>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Structural elements and layout primitives for building consistent page structures with sharp precision.
          </p>
        </Container>
      </section>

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
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-9 px-4 w-full"
                    >
                      View Component
                      <ArrowRight className="ml-2 size-4" />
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
            <Link href="/components" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6">
              <ArrowLeft className="mr-2 size-4" />
              All Components
            </Link>
            <Link href="/components/forms" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6">
              Form Controls
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
