import Link from "next/link"
import { notFound } from "next/navigation"
import { Container } from "@/registry/vut/blocks/container/container"
import { Badge } from "@/registry/vut/ui/badge"
import { Header } from "@/components/header"
import { ComponentShowcase } from "@/components/component-showcase"
import { 
  getComponentBySlug, 
  getAllComponentSlugs,
  categoryMeta 
} from "@/lib/component-registry"

// Generate static params for all components
export function generateStaticParams() {
  const slugs = getAllComponentSlugs()
  return slugs.map((slug) => ({ slug }))
}

// Generate metadata for each component page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const component = getComponentBySlug(slug)
  if (!component) {
    return {
      title: "Component Not Found",
    }
  }
  
  return {
    title: `${component.name} - VUT Design System`,
    description: component.description,
  }
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const component = getComponentBySlug(slug)
  
  if (!component) {
    notFound()
  }

  const categoryInfo = categoryMeta[component.category]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-muted/30 border-b-2 border-border py-12">
        <Container>
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary font-bold uppercase tracking-wide">
              Home
            </Link>
            <span>/</span>
            <Link href="/components" className="hover:text-primary font-bold uppercase tracking-wide">
              Components
            </Link>
            <span>/</span>
            <Link 
              href={`/components/${component.category}`}
              className="hover:text-primary font-bold uppercase tracking-wide"
            >
              {categoryInfo?.name || component.category}
            </Link>
            <span>/</span>
            <span className="font-bold uppercase tracking-wide text-foreground">
              {component.name}
            </span>
          </div>

          {/* Title */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-2">
                {component.name}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
                {component.description}
              </p>
            </div>
            <Badge 
              variant="outline" 
              className="rounded-none font-bold uppercase tracking-wide text-xs"
            >
              {categoryInfo?.name || component.category}
            </Badge>
          </div>

          {/* Import Path */}
          <div className="flex items-center gap-2 mt-6">
            <code className="bg-muted px-3 py-1.5 text-sm font-mono rounded-none">
              import {"{...}"} from &quot;{component.importPath}&quot;
            </code>
          </div>
        </Container>
      </section>

      {/* Component Showcase */}
      <section className="py-16">
        <Container>
          <ComponentShowcase component={component} />
        </Container>
      </section>

      {/* Footer Navigation */}
      <section className="py-12 bg-muted/30 border-y-2 border-border">
        <Container>
          <div className="flex justify-between items-center">
            <Link 
              href={`/components/${component.category}`}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6"
            >
              ← Back to {categoryInfo?.name || component.category}
            </Link>
            <Link 
              href="/components"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6"
            >
              All Components
            </Link>
          </div>
        </Container>
      </section>
    </div>
  )
}
