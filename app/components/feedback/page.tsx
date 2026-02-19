"use client";
import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { buttonVariants } from "@/registry/vut/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { 
  Zap,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Activity,
  AlertCircle,
  Bell,
  SlidersHorizontal
} from "lucide-react";
import { cn } from "@/lib/utils";

const components = [
  { name: "Progress", description: "Linear progress indicator for loading states.", icon: Activity, status: "stable", slug: "progress" },
  { name: "Slider", description: "Range input with visual feedback.", icon: SlidersHorizontal, status: "stable", slug: "slider" },
  { name: "Spinner", description: "Loading spinner for async operations.", icon: Loader2, status: "stable", slug: "spinner" },
  { name: "Skeleton", description: "Placeholder loading state for content.", icon: Activity, status: "stable", slug: "skeleton" },
  { name: "Alert", description: "Contextual notification messages.", icon: AlertCircle, status: "stable", slug: "alert" },
  { name: "Sonner", description: "Toast notifications for user feedback.", icon: Bell, status: "stable", slug: "sonner" }
];

export default function FeedbackPage() {
  return (
    <div>
      <PageHeader
        title="Feedback"
        description="Progress indicators, alerts, and status components for system feedback."
        icon={Zap}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Components", href: "/components" },
          { label: "Feedback" }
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
              href="/components/data-display" 
              className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
            >
              <ArrowLeft className="size-4" />
              Data Display
            </Link>
            <Link 
              href="/components/navigation" 
              className={cn(buttonVariants(), "gap-2")}
            >
              Navigation
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
