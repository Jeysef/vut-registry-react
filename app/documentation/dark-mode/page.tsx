import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/vut/ui/card";

import { Header } from "@/components/header";
import { Moon, Sun, Monitor } from "lucide-react";

export default function DarkModePage() {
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
            <span className="font-bold uppercase tracking-wide">Dark Mode</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Dark Mode
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Built-in dark mode support with automatic switching.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="border-2">
              <CardContent className="pt-6 text-center">
                <Sun className="size-12 mx-auto mb-4 text-primary" />
                <h3 className="font-bold uppercase tracking-wide mb-2">Light Mode</h3>
                <p className="text-sm text-muted-foreground">Default white background</p>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="pt-6 text-center">
                <Moon className="size-12 mx-auto mb-4 text-primary" />
                <h3 className="font-bold uppercase tracking-wide mb-2">Dark Mode</h3>
                <p className="text-sm text-muted-foreground">Dark background variant</p>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="pt-6 text-center">
                <Monitor className="size-12 mx-auto mb-4 text-primary" />
                <h3 className="font-bold uppercase tracking-wide mb-2">Auto</h3>
                <p className="text-sm text-muted-foreground">System preference</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-bold uppercase tracking-wide">Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                Toggle dark mode using the switch in the header:
              </p>
              <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
{`// The theme is automatically applied via CSS classes
// Use 'dark:' modifier in Tailwind classes

<div className="bg-white dark:bg-black">
  <p className="text-black dark:text-white">
    Content adapts automatically
  </p>
</div>`}
              </pre>
            </CardContent>
          </Card>
        </Container>
      </section>
    </div>
  );
}
