import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { 
  Grid3X3,
  ArrowRight,
  ArrowLeft,
  MousePointerClick,
  TextCursorInput,
  CheckSquare,
  CircleDot,
  ToggleLeft,
  SlidersHorizontal,
  ListFilter,
  Tag,
  FormInput,
  Layers
} from "lucide-react";

const components = [
  { name: "Button", description: "Primary action component with multiple variants and sizes.", icon: MousePointerClick, status: "stable", slug: "button" },
  { name: "Input", description: "Text input field for collecting user data.", icon: TextCursorInput, status: "stable", slug: "input" },
  { name: "Textarea", description: "Multi-line text input for longer content.", icon: TextCursorInput, status: "stable", slug: "textarea" },
  { name: "Select", description: "Dropdown selection from a list of options.", icon: ListFilter, status: "stable", slug: "select" },
  { name: "Checkbox", description: "Binary selection control for multiple options.", icon: CheckSquare, status: "stable", slug: "checkbox" },
  { name: "Radio Group", description: "Single selection from multiple options.", icon: CircleDot, status: "stable", slug: "radio-group" },
  { name: "Switch", description: "Toggle control for binary on/off states.", icon: ToggleLeft, status: "stable", slug: "switch" },
  { name: "Slider", description: "Range input for selecting numeric values.", icon: SlidersHorizontal, status: "stable", slug: "slider" },
  { name: "Combobox", description: "Searchable dropdown with autocomplete.", icon: ListFilter, status: "stable", slug: "combobox" },
  { name: "Label", description: "Form field labels with proper accessibility.", icon: Tag, status: "stable", slug: "label" },
  { name: "Field", description: "Form field wrapper with error states.", icon: FormInput, status: "stable", slug: "field" },
  { name: "Input Group", description: "Combine inputs with buttons or addons.", icon: Layers, status: "stable", slug: "input-group" }
];

export default function FormsPage() {
  return (
    <div>
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <Link href="/components" className="hover:text-primary font-bold uppercase tracking-wide">Components</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Forms</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center">
              <Grid3X3 className="size-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide">Form Controls</h1>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Input elements and form controls engineered for precision and accessibility.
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
            <Link href="/components/layout" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6">
              <ArrowLeft className="mr-2 size-4" />
              Layout
            </Link>
            <Link href="/components/overlays" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6">
              Overlays
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
