import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Separator } from "@/registry/vut/ui/separator";
import { Logo } from "@/registry/vut/ui/logo";
import { Header } from "@/components/header";
import { Container } from "@/registry/vut/blocks/container/container";
import type { FacultyId } from "@/lib/faculty-config";
import { ArrowRight, BookOpen, Code2, Layers, Palette, Zap, Grid3X3, LayoutTemplate } from "lucide-react";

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

const facultyList = [
  { id: "vut", name: "VUT", color: "#E4002B", desc: "Brno University of Technology" },
  { id: "fit", name: "FIT", color: "#00A9E0", desc: "Information Technology" },
  { id: "favu", name: "FaVU", color: "#E782A9", desc: "Fine Arts" },
  { id: "fekt", name: "FEKT", color: "#003DA5", desc: "Electrical Engineering" },
  { id: "fsi", name: "FSI", color: "#004F71", desc: "Mechanical Engineering" },
  { id: "fast", name: "FAST", color: "#658D1B", desc: "Civil Engineering" },
  { id: "fa", name: "FA", color: "#7A99AC", desc: "Architecture" },
  { id: "fch", name: "FCH", color: "#00AB8E", desc: "Chemistry" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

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
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-white text-primary hover:bg-white/90 border-none h-12 px-8 text-base"
              >
                Get Started
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link 
                href="/components"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-white text-white hover:bg-white hover:text-primary h-12 px-8 text-base"
              >
                View Components
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Faculty Color Bar */}
      <div className="flex h-2 w-full">
        <div className="flex-1 bg-[#E4002B]" title="VUT" />
        <div className="flex-1 bg-[#00A9E0]" title="FIT" />
        <div className="flex-1 bg-[#E782A9]" title="FaVU" />
        <div className="flex-1 bg-[#003DA5]" title="FEKT" />
        <div className="flex-1 bg-[#004F71]" title="FSI" />
        <div className="flex-1 bg-[#658D1B]" title="FAST" />
        <div className="flex-1 bg-[#7A99AC]" title="FA" />
        <div className="flex-1 bg-[#00AB8E]" title="FCH" />
        <div className="flex-1 bg-[#8246AF]" title="FP" />
        <div className="flex-1 bg-[#201547]" title="ÚSI" />
        <div className="flex-1 bg-[#009CA6]" title="CESA" />
        <div className="flex-1 bg-[#898D8D]" title="CVIS" />
      </div>

      {/* Stats Bar */}
      <section className="border-b-2 border-border py-8 bg-muted/30">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary uppercase tracking-wide">50+</div>
              <div className="text-sm font-bold uppercase tracking-wide text-muted-foreground mt-1">Components</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary uppercase tracking-wide">12</div>
              <div className="text-sm font-bold uppercase tracking-wide text-muted-foreground mt-1">Faculty Themes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary uppercase tracking-wide">0px</div>
              <div className="text-sm font-bold uppercase tracking-wide text-muted-foreground mt-1">Border Radius</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary uppercase tracking-wide">AAA</div>
              <div className="text-sm font-bold uppercase tracking-wide text-muted-foreground mt-1">Accessibility</div>
            </div>
          </div>
        </Container>
      </section>

      {/* Component Categories */}
      <section className="py-20">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Component Library</h2>
            <Separator className="bg-primary h-1 w-24" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {componentCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.title} href={category.href}>
                  <Card className="border-2 hover:border-primary transition-colors h-full cursor-pointer">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mb-4">
                        <Icon className="size-6" />
                      </div>
                      <CardTitle>{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {category.components.map((comp) => (
                          <Badge key={comp} variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                            {comp}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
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
                    <p className="mt-2 text-sm text-muted-foreground">{faculty.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Link 
              href="/themes"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6"
            >
              View All Themes
              <ArrowRight className="ml-2 size-4" />
            </Link>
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
              <Link 
                href="/documentation"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-base"
              >
                Documentation
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link 
                href="/components"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-12 px-8 text-base"
              >
                Browse Components
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-border bg-muted/30 py-12">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div>
              <Logo size="default" showName />
              <p className="mt-4 text-sm text-muted-foreground max-w-xs">
                The official design system of Brno University of Technology. Built for precision and consistency.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="font-bold uppercase tracking-wide mb-4">Resources</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/documentation" className="hover:text-primary font-bold uppercase tracking-wide">Documentation</Link></li>
                  <li><Link href="/components" className="hover:text-primary font-bold uppercase tracking-wide">Components</Link></li>
                  <li><Link href="/themes" className="hover:text-primary font-bold uppercase tracking-wide">Themes</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-wide mb-4">VUT</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><a href="https://www.vut.cz" target="_blank" rel="noopener noreferrer" className="hover:text-primary font-bold uppercase tracking-wide">Website</a></li>
                  <li><a href="https://www.vut.cz/intra" target="_blank" rel="noopener noreferrer" className="hover:text-primary font-bold uppercase tracking-wide">Intranet</a></li>
                  <li><a href="https://www.vut.cz/en/contacts" target="_blank" rel="noopener noreferrer" className="hover:text-primary font-bold uppercase tracking-wide">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p className="font-bold uppercase tracking-wide">© 2026 Brno University of Technology</p>
            <p className="font-bold uppercase tracking-wide">Built with Base UI</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
