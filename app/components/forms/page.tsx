"use client";
import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { buttonVariants } from "@/registry/vut/ui/button";
import { PageHeader } from "@/components/ui/page-header";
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
import { cn } from "@/lib/utils";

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
      <PageHeader
        title="Form Controls"
        description="Input elements and form controls engineered for precision and accessibility."
        icon={Grid3X3}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Components", href: "/components" },
          { label: "Forms" }
        ]}
      />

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

      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="flex justify-between items-center">
            <Link 
              href="/components/layout" 
              className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
            >
              <ArrowLeft className="size-4" />
              Layout
            </Link>
            <Link 
              href="/components/overlays" 
              className={cn(buttonVariants(), "gap-2")}
            >
              Overlays
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
