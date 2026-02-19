import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Separator } from "@/registry/vut/ui/separator";
import { Header } from "@/components/header";


export default function TypographyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <Link href="/documentation" className="hover:text-primary font-bold uppercase tracking-wide">Documentation</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Typography</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Typography
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Type scale and hierarchy for VUT Design System.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="space-y-12 max-w-4xl">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Headings</CardTitle>
                <CardDescription>All headings use uppercase with wide tracking</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Heading 1 - 48px</p>
                  <h1 className="text-5xl font-bold uppercase tracking-wide">Constructed Geometry</h1>
                </div>
                <Separator />
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Heading 2 - 32px</p>
                  <h2 className="text-3xl font-bold uppercase tracking-wide">Component Library</h2>
                </div>
                <Separator />
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Heading 3 - 24px</p>
                  <h3 className="text-2xl font-bold uppercase tracking-wide">Form Controls</h3>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Body Text</CardTitle>
                <CardDescription>Open Sans for readability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-lg font-bold uppercase tracking-wide text-muted-foreground">
                  Large Body - 18px. The visual language of Brno University of Technology.
                </p>
                <p className="text-base font-bold uppercase tracking-wide text-muted-foreground">
                  Medium Body - 16px. Sharp edges, high contrast, engineered precision.
                </p>
                <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
                  Small Body - 14px. Built with Base UI and Tailwind CSS.
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
