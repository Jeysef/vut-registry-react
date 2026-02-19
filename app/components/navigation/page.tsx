import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { 
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Columns,
  ListCollapse,
  GitBranch,
  ChevronsLeftRight,
  Menu,
  List,
  MoreVertical
} from "lucide-react";

const components = [
  { name: "Tabs", description: "Tabbed interface for organizing content into sections.", icon: Columns, status: "stable", slug: "tabs" },
  { name: "Accordion", description: "Vertically stacked collapsible panels.", icon: ListCollapse, status: "stable", slug: "accordion" },
  { name: "Breadcrumb", description: "Navigation path showing current location.", icon: GitBranch, status: "stable", slug: "breadcrumb" },
  { name: "Pagination", description: "Page navigation for large datasets.", icon: ChevronsLeftRight, status: "stable", slug: "pagination" },
  { name: "Navigation Menu", description: "Complex navigation with nested menus.", icon: Menu, status: "stable", slug: "navigation-menu" },
  { name: "Menubar", description: "Application menu bar with dropdowns.", icon: List, status: "stable", slug: "menubar" },
  { name: "Dropdown Menu", description: "Contextual menu with actions.", icon: MoreVertical, status: "stable", slug: "dropdown-menu" },
  { name: "Context Menu", description: "Right-click context menu.", icon: MoreVertical, status: "stable", slug: "context-menu" }
];

export default function NavigationPage() {
  return (
    <div>
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <Link href="/components" className="hover:text-primary font-bold uppercase tracking-wide">Components</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Navigation</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center">
              <BookOpen className="size-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide">Navigation</h1>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Menus, tabs, and wayfinding components for complex hierarchies.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {components.map((component) => {
              const Icon = component.icon;
              return (
                <Card key={component.name} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 bg-muted flex items-center justify-center">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">{component.status}</Badge>
                    </div>
                    <CardTitle className="text-xl">{component.name}</CardTitle>
                    <CardDescription>{component.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={`/components/ui/${component.slug}`} className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-9 px-4 w-full">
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

      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="flex justify-between items-center">
            <Link href="/components/feedback" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6">
              <ArrowLeft className="mr-2 size-4" />
              Feedback
            </Link>
            <Link href="/themes" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6">
              View Themes
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
