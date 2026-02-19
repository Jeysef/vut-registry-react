import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { Separator } from "@/registry/vut/ui/separator";
import { Logo } from "@/registry/vut/ui/logo";
import { Header } from "@/components/header";
import { faculties, type FacultyId } from "@/lib/faculty-config";
import { ArrowRight, Palette, Check } from "lucide-react";

export default function ThemesPage() {
  const facultyList = Object.values(faculties);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">Home</Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide">Themes</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center">
              <Palette className="size-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide">Faculty Themes</h1>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            12 faculty-specific themes that maintain unified design language while expressing individual identity.
          </p>
        </Container>
      </section>

      {/* Themes Grid */}
      <section className="py-16">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {facultyList.map((faculty) => (
              <Card key={faculty.id} className="border-2 hover:shadow-lg transition-shadow overflow-hidden">
                <div 
                  className="h-3 w-full" 
                  style={{ backgroundColor: faculty.color }}
                />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Logo faculty={faculty.id as FacultyId} size="sm" />
                    <div 
                      className="w-6 h-6 border-2"
                      style={{ backgroundColor: faculty.color }}
                      title={faculty.color}
                    />
                  </div>
                  <h3 className="font-bold uppercase tracking-wide text-lg mb-1">{faculty.abbr}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{faculty.name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-4">{faculty.nameEn}</p>
                  <div className="flex items-center justify-between">
                    <code className="text-xs bg-muted px-2 py-1 font-mono">{faculty.color}</code>
                    <Badge variant="outline" className="rounded-none text-[10px] font-bold uppercase tracking-wide">
                      CSS Variable
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Color Usage */}
      <section className="py-16 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">How Themes Work</h2>
              <Separator className="bg-primary h-1 w-24 mb-6" />
              <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                Each faculty theme overrides the primary color CSS variable while maintaining the same design system structure.
              </p>
              <ul className="space-y-3">
                {[
                  "Primary color changes per faculty",
                  "All components adapt automatically",
                  "Consistent typography and spacing",
                  "Sharp corners maintained across themes",
                  "High contrast accessibility preserved"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-primary" />
                    <span className="font-bold uppercase tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-4 border-primary p-8 bg-background">
              <h3 className="font-bold uppercase tracking-wide text-xl mb-4">Implementation</h3>
              <pre className="bg-muted p-4 text-sm overflow-x-auto font-mono">
{`<html class="theme-fit">
  <!-- All primary elements 
       use FIT cyan #00A9E0 -->
</html>`}
              </pre>
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge className="rounded-none" style={{ backgroundColor: "#E4002B" }}>VUT</Badge>
                <Badge className="rounded-none" style={{ backgroundColor: "#00A9E0" }}>FIT</Badge>
                <Badge className="rounded-none" style={{ backgroundColor: "#E782A9" }}>FaVU</Badge>
                <Badge className="rounded-none" style={{ backgroundColor: "#003DA5" }}>FEKT</Badge>
                <Badge className="rounded-none" style={{ backgroundColor: "#004F71" }}>FSI</Badge>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Navigation */}
      <section className="py-12">
        <Container>
          <div className="flex justify-center">
            <Link 
              href="/components"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-base"
            >
              Browse Components
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
