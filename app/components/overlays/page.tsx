"use client";
import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { buttonVariants } from "@/registry/vut/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { 
  Layers,
  ArrowRight,
  ArrowLeft,
  MessageSquareWarning,
  AlertTriangle,
  PanelRight,
  SquareStack,
  Popcorn,
  MousePointer2,
  Mail
} from "lucide-react";
import { cn } from "@/lib/utils";

const components = [
  { name: "Dialog", description: "Modal window for focused interactions and alerts.", icon: MessageSquareWarning, status: "stable", slug: "dialog" },
  { name: "Alert Dialog", description: "Interruptive modal requiring user confirmation.", icon: AlertTriangle, status: "stable", slug: "alert-dialog" },
  { name: "Drawer", description: "Side panel that slides in from screen edges.", icon: PanelRight, status: "stable", slug: "drawer" },
  { name: "Sheet", description: "Bottom sheet for mobile-first interactions.", icon: SquareStack, status: "stable", slug: "sheet" },
  { name: "Popover", description: "Floating content anchored to a trigger element.", icon: Popcorn, status: "stable", slug: "popover" },
  { name: "Tooltip", description: "Contextual information on hover.", icon: MousePointer2, status: "stable", slug: "tooltip" },
  { name: "Hover Card", description: "Preview content on hover with rich media.", icon: Mail, status: "stable", slug: "hover-card" }
];

export default function OverlaysPage() {
  return (
    <div>
      <PageHeader
        title="Overlays"
        description="Floating elements and modal dialogs with sharp definition and clear focus."
        icon={Layers}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Components", href: "/components" },
          { label: "Overlays" }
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
              href="/components/forms" 
              className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
            >
              <ArrowLeft className="size-4" />
              Forms
            </Link>
            <Link 
              href="/components/data-display" 
              className={cn(buttonVariants(), "gap-2")}
            >
              Data Display
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
