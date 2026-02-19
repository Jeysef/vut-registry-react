"use client";
import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent } from "@/registry/vut/ui/card";
import { Separator } from "@/registry/vut/ui/separator";
import { buttonVariants } from "@/registry/vut/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { faculties } from "@/lib/faculty-config";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ColorsPage() {
  return (
    <div>
      <PageHeader
        title="Color Tokens"
        description="VUT color system with faculty-specific themes."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Documentation", href: "/documentation" },
          { label: "Color Tokens" }
        ]}
      />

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
            <Link 
              href="/themes"
              className={cn(buttonVariants(), "gap-2")}
            >
              View All Themes
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
