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
  LayoutTemplate,
  CreditCard,
  Calendar,
  Users,
  Filter,
  Footprints,
  Menu,
  Image as ImageIcon,
  Newspaper,
  FileText,
  BarChart3,
  Split,
  Palette
} from "lucide-react";
import { cn } from "@/lib/utils";

const blocks = [
  {
    name: "Container",
    description: "Max-width wrapper with responsive padding for consistent content width.",
    icon: LayoutTemplate,
    status: "stable",
    category: "Layout"
  },
  {
    name: "Header",
    description: "Site header with navigation, logo, and utility actions.",
    icon: Menu,
    status: "stable",
    category: "Navigation"
  },
  {
    name: "Footer",
    description: "Site footer with links, copyright, and social icons.",
    icon: Footprints,
    status: "stable",
    category: "Layout"
  },
  {
    name: "Hero Banner",
    description: "Large hero section with headline, description, and CTA.",
    icon: ImageIcon,
    status: "stable",
    category: "Marketing"
  },
  {
    name: "CTA Banner",
    description: "Call-to-action section with prominent button and messaging.",
    icon: CreditCard,
    status: "stable",
    category: "Marketing"
  },
  {
    name: "News Card",
    description: "Card component for displaying news articles with image and metadata.",
    icon: Newspaper,
    status: "stable",
    category: "Content"
  },
  {
    name: "Event Card",
    description: "Card for events with date, time, and location information.",
    icon: Calendar,
    status: "stable",
    category: "Content"
  },
  {
    name: "Program Card",
    description: "Card for academic programs with details and apply button.",
    icon: FileText,
    status: "stable",
    category: "Content"
  },
  {
    name: "Faculty List",
    description: "Expandable list of faculties with details and colors.",
    icon: Users,
    status: "stable",
    category: "Data"
  },
  {
    name: "Filter Bar",
    description: "Search and filter controls for data tables and lists.",
    icon: Filter,
    status: "stable",
    category: "Data"
  },
  {
    name: "Statistics Bar",
    description: "Display key metrics and statistics in a row.",
    icon: BarChart3,
    status: "stable",
    category: "Data"
  },
  {
    name: "Split Section",
    description: "Two-column layout for content and media.",
    icon: Split,
    status: "stable",
    category: "Layout"
  },
  {
    name: "Page Header",
    description: "Page title section with breadcrumbs and actions.",
    icon: LayoutTemplate,
    status: "stable",
    category: "Navigation"
  },
  {
    name: "Calendar List",
    description: "List view of calendar events with dates.",
    icon: Calendar,
    status: "stable",
    category: "Content"
  },
  {
    name: "Theme Switcher",
    description: "Faculty theme selector with color preview.",
    icon: Palette,
    status: "stable",
    category: "Utility"
  }
];

const categories = ["All", "Layout", "Navigation", "Marketing", "Content", "Data", "Utility"];

export default function BlocksPage() {
  return (
    <div>
      <PageHeader
        title="Block Components"
        description="Pre-built section components for rapid page construction. Combine these blocks to create complete pages."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blocks" }
        ]}
      />

      {/* Category Filter */}
      <section className="py-8 border-b-2 border-border">
        <Container>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className="px-4 py-2 text-xs font-bold uppercase tracking-wide border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-none"
              >
                {category}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Blocks Grid */}
      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blocks.map((block) => {
              const Icon = block.icon;
              return (
                <Card key={block.name} className="border-2 hover:border-primary transition-colors group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center">
                        <Icon className="size-6" />
                      </div>
                      <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                        {block.category}
                      </Badge>
                    </div>
                    <CardTitle>{block.name}</CardTitle>
                    <CardDescription>{block.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-muted border-2 border-dashed border-border flex items-center justify-center group-hover:border-primary transition-colors">
                      <span className="text-muted-foreground font-bold uppercase tracking-wide text-xs">
                        Preview
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Usage Info */}
      <section className="py-16 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">What are Blocks?</h2>
              <Separator className="bg-primary h-1 w-24 mb-6" />
              <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                Blocks are higher-level components composed of multiple UI primitives. They represent 
                complete sections of a page that you can copy and customize.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                  <span className="w-2 h-2 bg-primary" />
                  Pre-styled and responsive
                </li>
                <li className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                  <span className="w-2 h-2 bg-primary" />
                  Built with UI components
                </li>
                <li className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                  <span className="w-2 h-2 bg-primary" />
                  Fully customizable
                </li>
              </ul>
            </div>
            <div className="border-4 border-primary p-8">
              <h3 className="text-xl font-bold uppercase tracking-wide mb-4">Installation</h3>
              <pre className="bg-background p-4 font-mono text-sm overflow-x-auto border-2 border-border">
npx shadcn add @vut/blocks/header
              </pre>
              <p className="text-sm text-muted-foreground mt-4 font-bold uppercase tracking-wide">
                Blocks are installed individually. Each block includes all necessary UI components.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Build Your Page</h2>
            <Separator className="bg-primary h-1 w-24 mx-auto mb-8" />
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/components"
                className={cn(buttonVariants(), "gap-2")}
              >
                Browse UI Components
                <ArrowRight className="size-4" />
              </Link>
              <Link 
                href="/documentation"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                Documentation
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
