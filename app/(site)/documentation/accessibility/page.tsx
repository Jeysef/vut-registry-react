import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Check, AlertTriangle, Keyboard, Eye } from "lucide-react";

const standards = [
  { name: "WCAG 2.1 AA", status: "Compliant", icon: Check },
  { name: "Keyboard Navigation", status: "Full Support", icon: Keyboard },
  { name: "Screen Readers", status: "Optimized", icon: Eye },
  { name: "Focus Management", status: "Enhanced", icon: AlertTriangle },
];

export default function AccessibilityPage() {
  return (
    <div>
      <PageHeader
        title="Accessibility"
        description="Built to be accessible to all users, meeting WCAG 2.1 AA standards."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Documentation", href: "/documentation" },
          { label: "Accessibility" }
        ]}
      />

      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {standards.map((standard) => {
              const Icon = standard.icon;
              return (
                <Card key={standard.name} className="border-2 text-center">
                  <CardContent className="pt-6">
                    <Icon className="size-10 mx-auto mb-4 text-primary" />
                    <h3 className="font-bold uppercase tracking-wide text-sm mb-2">{standard.name}</h3>
                    <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                      {standard.status}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="space-y-8">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl font-bold uppercase tracking-wide">Keyboard Navigation</CardTitle>
                <CardDescription>Full keyboard support for all interactive elements</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-primary" />
                    <span className="font-bold uppercase tracking-wide text-sm">Tab navigation through all focusable elements</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-primary" />
                    <span className="font-bold uppercase tracking-wide text-sm">Enter/Space to activate buttons and links</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-primary" />
                    <span className="font-bold uppercase tracking-wide text-sm">Arrow keys for navigation within components</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-primary" />
                    <span className="font-bold uppercase tracking-wide text-sm">Escape to close modals and dropdowns</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl font-bold uppercase tracking-wide">High Contrast</CardTitle>
                <CardDescription>All color combinations meet WCAG contrast requirements</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-bold uppercase tracking-wide">
                  The VUT Design System maintains a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text, 
                  ensuring readability for users with visual impairments.
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
