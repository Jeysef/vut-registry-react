import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent } from "@/registry/vut/ui/card";
import { Separator } from "@/registry/vut/ui/separator";
import { Header } from "@/components/header";
import { Button } from "@/registry/vut/ui/button";
import { faculties } from "@/lib/faculty-config";
import { ArrowRight } from "lucide-react";

export default function ColorsPage() {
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
            <span className="font-bold uppercase tracking-wide">Color Tokens</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Color Tokens
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            VUT color system with faculty-specific themes.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Faculty Colors</h2>
            <Separator className="bg-primary h-1 w-24" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Object.values(faculties).map((faculty) => (
              <Card key={faculty.id} className="border-2">
                <CardContent className="p-0">
                  <div 
                    className="h-16 w-full" 
                    style={{ backgroundColor: faculty.color }}
                  />
                  <div className="p-4">
                    <h3 className="font-bold uppercase tracking-wide">{faculty.abbr}</h3>
                    <p className="text-sm text-muted-foreground">{faculty.name}</p>
                    <code className="text-xs bg-muted px-2 py-1 mt-2 inline-block font-mono">{faculty.color}</code>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="text-center">
            <Button asChild>
              <Link href="/themes">
                View All Themes
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
