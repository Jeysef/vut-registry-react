"use client";
import Link from "next/link";
import { Card, CardContent } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Separator } from "@/registry/vut/ui/separator";
import { Logo } from "@/registry/vut/ui/logo";
import { Container } from "@/registry/vut/blocks/container/container";
import { Button, buttonVariants } from "@/registry/vut/ui/button";
import { FacultyColorBar } from "@/components/ui/faculty-color-bar";
import { StatsBar } from "@/components/ui/stats-bar";
import { CategoryCard } from "@/components/ui/category-card";
import { facultyList, type FacultyId } from "@/lib/faculty-config";
import { 
  ArrowRight, 
  Code2, 
  LayoutTemplate, 
  Grid3X3, 
  Layers, 
  Palette, 
  Zap, 
  BookOpen 
} from "lucide-react";
import { cn } from "@/lib/utils";

const componentCategories = [
  {
    title: "Layout Components",
    description: "Containers, grids, and structural elements with sharp precision.",
    icon: LayoutTemplate,
    href: "/components/layout",
    components: ["Container", "Grid", "Stack", "Splitter"]
  },
  {
    title: "Form Controls",
    description: "Inputs, buttons, and interactive elements engineered for precision.",
    icon: Grid3X3,
    href: "/components/forms",
    components: ["Button", "Input", "Select", "Checkbox"]
  },
  {
    title: "Overlays",
    description: "Dialogs, popovers, and floating elements with sharp definition.",
    icon: Layers,
    href: "/components/overlays",
    components: ["Dialog", "Drawer", "Popover", "Tooltip"]
  },
  {
    title: "Data Display",
    description: "Cards, tables, and visualization components for academic content.",
    icon: Palette,
    href: "/components/data-display",
    components: ["Card", "Table", "Avatar", "Badge"]
  },
  {
    title: "Feedback",
    description: "Progress indicators, alerts, and status components.",
    icon: Zap,
    href: "/components/feedback",
    components: ["Progress", "Spinner", "Alert", "Toast"]
  },
  {
    title: "Navigation",
    description: "Menus, tabs, and wayfinding components for complex hierarchies.",
    icon: BookOpen,
    href: "/components/navigation",
    components: ["Tabs", "Accordion", "Breadcrumb", "Pagination"]
  }
];

const stats = [
  { value: "50+", label: "Components" },
  { value: "12", label: "Faculty Themes" },
  { value: "0px", label: "Border Radius" },
  { value: "AAA", label: "Accessibility" }
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20 border-b-4 border-black">
        <Container>
          <div className="max-w-4xl">
            <Badge variant="secondary" className="mb-6 rounded-none bg-white text-primary border-none font-bold uppercase tracking-wide">
              Version 1.0
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wide mb-6 leading-tight">
              Constructed<br />
              Geometry
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-bold uppercase tracking-wide text-white/90 max-w-2xl">
              The visual language of Brno University of Technology. Sharp edges, high contrast, engineered precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/documentation"
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-primary hover:bg-white/90 border-none")}
              >
                Get Started
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link 
                href="/components"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-2 border-white text-white hover:bg-white hover:text-primary")}
              >
                View Components
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Faculty Color Bar */}
      <FacultyColorBar />

      {/* Stats Bar */}
      <StatsBar stats={stats} />

      {/* Component Categories */}
      <section className="py-20">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Component Library</h2>
            <Separator className="bg-primary h-1 w-24" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {componentCategories.map((category) => (
              <CategoryCard
                key={category.title}
                title={category.title}
                description={category.description}
                icon={category.icon}
                href={category.href}
                components={category.components}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Faculty Themes Section */}
      <section className="py-20 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Faculty Themes</h2>
            <Separator className="bg-primary h-1 w-24" />
            <p className="mt-4 text-muted-foreground font-bold uppercase tracking-wide max-w-2xl">
              Each faculty has its own identity color while maintaining the unified VUT design language.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {facultyList.map((faculty) => (
              <Card key={faculty.id} className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div 
                    className="h-2 w-full" 
                    style={{ backgroundColor: faculty.color }}
                  />
                  <div className="p-4">
                    <Logo faculty={faculty.id as FacultyId} size="sm" />
                    <p className="mt-2 text-sm text-muted-foreground">{faculty.nameEn}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Button asChild>
              <Link href="/themes">
                View All Themes
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <Container>
          <div className="border-4 border-primary p-12 text-center">
            <Code2 className="size-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wide mb-4">
              Ready to Build?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto font-bold uppercase tracking-wide">
              Start using the VUT Design System in your projects today. Built with Base UI and Tailwind CSS.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/documentation">
                  Documentation
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/components">
                  Browse Components
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
