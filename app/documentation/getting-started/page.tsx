import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Card, CardContent } from "@/registry/vut/ui/card";
import { Separator } from "@/registry/vut/ui/separator";
import { Header } from "@/components/header";
import { Button } from "@/registry/vut/ui/button";
import { ArrowRight } from "lucide-react";

export default function GettingStartedPage() {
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
            <span className="font-bold uppercase tracking-wide">Getting Started</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            Getting Started
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            Learn how to install and use the VUT Design System in your projects.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="max-w-3xl mx-auto space-y-12">
            {/* Step 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-wide">Installation</h2>
              </div>
              <Card className="border-2">
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                    Install the VUT Design System via npm:
                  </p>
                  <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
                    npm install @vut/design-system
                  </pre>
                  <p className="text-muted-foreground mt-4 font-bold uppercase tracking-wide">
                    Or with pnpm:
                  </p>
                  <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
                    pnpm add @vut/design-system
                  </pre>
                </CardContent>
              </Card>
            </div>

            {/* Step 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-wide">Configure Tailwind</h2>
              </div>
              <Card className="border-2">
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                    Add the VUT preset to your tailwind.config.ts:
                  </p>
                  <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
{`import type { Config } from "tailwindcss";
import vutPreset from "@vut/design-system/tailwind";

const config: Config = {
  presets: [vutPreset],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};

export default config;`}
                  </pre>
                </CardContent>
              </Card>
            </div>

            {/* Step 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-wide">Import Styles</h2>
              </div>
              <Card className="border-2">
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                    Import the global styles in your layout:
                  </p>
                  <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
{`import "@vut/design-system/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`}
                  </pre>
                </CardContent>
              </Card>
            </div>

            {/* Step 4 */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-wide">Use Components</h2>
              </div>
              <Card className="border-2">
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 font-bold uppercase tracking-wide">
                    Start using components in your application:
                  </p>
                  <pre className="bg-muted p-4 rounded-none font-mono text-sm overflow-x-auto">
{`import { Button } from "@vut/design-system/button";

export default function Page() {
  return (
    <Button>
      Get Started
    </Button>
  );
}`}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">Ready to Explore?</h2>
            <Separator className="bg-primary h-1 w-24 mx-auto mb-8" />
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/components">
                  Browse Components
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/documentation/architecture">
                  Architecture
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
