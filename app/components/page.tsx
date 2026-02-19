import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Separator } from "@/registry/vut/ui/separator";

import { 
  LayoutTemplate, 
  Grid3X3, 
  Layers, 
  Palette, 
  Zap, 
  BookOpen,
  ArrowRight
} from "lucide-react";

const categories = [
  {
    id: "layout",
    name: "Layout Components",
    description: "Containers, grids, and structural elements with sharp precision.",
    icon: LayoutTemplate,
    count: 8,
    components: ["Container", "Grid", "Stack", "Splitter", "Resizable", "Aspect Ratio", "Scroll Area", "Separator"]
  },
  {
    id: "forms",
    name: "Form Controls",
    description: "Inputs, buttons, and interactive elements engineered for precision.",
    icon: Grid3X3,
    count: 15,
    components: ["Button", "Input", "Textarea", "Select", "Checkbox", "Radio", "Switch", "Slider", "Combobox", "Label", "Field", "Form"]
  },
  {
    id: "overlays",
    name: "Overlays",
    description: "Dialogs, popovers, and floating elements with sharp definition.",
    icon: Layers,
    count: 7,
    components: ["Dialog", "Alert Dialog", "Drawer", "Sheet", "Popover", "Tooltip", "Hover Card"]
  },
  {
    id: "data-display",
    name: "Data Display",
    description: "Cards, tables, and visualization components for academic content.",
    icon: Palette,
    count: 10,
    components: ["Card", "Table", "Avatar", "Badge", "Calendar", "Carousel", "Chart", "Collapsible", "Accordion", "Tabs"]
  },
  {
    id: "feedback",
    name: "Feedback",
    description: "Progress indicators, alerts, and status components.",
    icon: Zap,
    count: 6,
    components: ["Progress", "Slider", "Spinner", "Skeleton", "Alert", "Sonner"]
  },
  {
    id: "navigation",
    name: "Navigation",
    description: "Menus, tabs, and wayfinding components for complex hierarchies.",
    icon: BookOpen,
    count: 8,
    components: ["Tabs", "Accordion", "Breadcrumb", "Pagination", "Navigation Menu", "Menubar", "Dropdown Menu", "Context Menu"]
  }
];

export default function ComponentsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Components</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Component Library
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            50+ engineered components built with Base UI and styled for the VUT design system.
          </p>
        </Container>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.id} href={`/components/${category.id}`}>
                  <Card className="border-2 hover:border-primary transition-colors h-full">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mb-4">
                        <Icon className="size-6" />
                      </div>
                      <div className="flex items-center justify-between">
                        <CardTitle>{category.name}</CardTitle>
                        <Badge variant="secondary" className="rounded-none font-bold uppercase tracking-wide">
                          {category.count}
                        </Badge>
                      </div>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {category.components.slice(0, 5).map((comp) => (
                          <Badge key={comp} variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                            {comp}
                          </Badge>
                        ))}
                        {category.components.length > 5 && (
                          <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                            +{category.components.length - 5}
                          </Badge>
                        )}
                      </div>
                      <div className="mt-4 flex items-center text-primary font-bold uppercase tracking-wide text-sm">
                        View Components
                        <ArrowRight className="ml-2 size-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Component Count */}
      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="text-center">
            <h2 className="text-6xl font-bold text-primary uppercase tracking-wide mb-2">
              50+
            </h2>
            <p className="text-lg font-bold uppercase tracking-wide text-muted-foreground">
              Production-ready components
            </p>
            <Separator className="my-8 bg-border" />
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/documentation"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6"
              >
                Read Documentation
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link 
                href="/themes"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6"
              >
                View Themes
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
