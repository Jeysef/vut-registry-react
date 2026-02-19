"use client"

import * as React from "react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import type { ComponentMeta, ComponentExample } from "@/lib/component-registry"
import { Button } from "@/registry/vut/ui/button"
import { Badge } from "@/registry/vut/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/vut/ui/tabs"
import { Check, Copy } from "lucide-react"

interface ComponentShowcaseProps {
  component: ComponentMeta
}

// Live component preview wrapper
function LivePreview({ 
  componentName 
}: { 
  componentName: string 
}) {
  const [error] = useState<string | null>(null)

  // In a real implementation, this would use dynamic imports
  // For now, we'll render a placeholder message
  return (
    <div className="border-2 border-border bg-background p-8 min-h-[200px] flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-muted mx-auto flex items-center justify-center">
          <span className="text-2xl font-bold uppercase tracking-wide text-muted-foreground">
            {componentName.charAt(0)}
          </span>
        </div>
        <p className="text-muted-foreground font-bold uppercase tracking-wide text-sm">
          Live Preview Coming Soon
        </p>
        <p className="text-xs text-muted-foreground">
          Component: {componentName}
        </p>
        {error && (
          <p className="text-xs text-destructive">{error}</p>
        )}
      </div>
    </div>
  )
}

// Code block with copy button
function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute right-2 top-2"
        onClick={copy}
      >
        {copied ? (
          <Check className="size-4 text-green-500" />
        ) : (
          <Copy className="size-4" />
        )}
      </Button>
      <pre className="bg-muted p-4 rounded-none overflow-x-auto text-sm font-mono">
        <code>{code}</code>
      </pre>
    </div>
  )
}

// Variant selector for components with variants
function VariantSelector({ 
  variants, 
  sizes
}: { 
  variants?: string[]
  sizes?: string[]
}) {
  const [selectedVariant, setSelectedVariant] = useState(variants?.[0] || "default")
  const [selectedSize, setSelectedSize] = useState(sizes?.[0] || "default")

  if (!variants && !sizes) return null

  return (
    <div className="space-y-4 mb-6">
      {variants && (
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wide">
            Variant
          </label>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant) => (
              <button
                key={variant}
                onClick={() => setSelectedVariant(variant)}
                className={cn(
                  "px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-all",
                  "border-2 rounded-none",
                  selectedVariant === variant
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-foreground border-border hover:border-primary"
                )}
              >
                {variant}
              </button>
            ))}
          </div>
        </div>
      )}

      {sizes && (
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-wide">
            Size
          </label>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-all",
                  "border-2 rounded-none",
                  selectedSize === size
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-foreground border-border hover:border-primary"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pt-4 border-t-2 border-border">
        <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">
          Selected: variant=&quot;{selectedVariant}&quot;{sizes && ` size=&quot;${selectedSize}&quot;`}
        </p>
      </div>
    </div>
  )
}

// Example showcase
function ExampleShowcase({ example, componentName }: { example: ComponentExample; componentName: string }) {
  return (
    <div className="space-y-4">
      {example.description && (
        <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">
          {example.description}
        </p>
      )}
      
      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="rounded-none">
          <TabsTrigger value="preview" className="font-bold uppercase tracking-wide text-xs">
            Preview
          </TabsTrigger>
          <TabsTrigger value="code" className="font-bold uppercase tracking-wide text-xs">
            Code
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="preview" className="mt-4">
          <LivePreview componentName={componentName} />
        </TabsContent>
        
        <TabsContent value="code" className="mt-4">
          <CodeBlock code={example.code} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Props table
function PropsTable({ props }: { props: ComponentMeta["props"] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-border">
            <th className="text-left py-3 px-4 font-bold uppercase tracking-wide">Prop</th>
            <th className="text-left py-3 px-4 font-bold uppercase tracking-wide">Type</th>
            <th className="text-left py-3 px-4 font-bold uppercase tracking-wide">Default</th>
            <th className="text-left py-3 px-4 font-bold uppercase tracking-wide">Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name} className="border-b border-border">
              <td className="py-3 px-4">
                <code className="font-mono text-sm font-bold">{prop.name}</code>
                {prop.required && (
                  <Badge variant="destructive" className="ml-2 rounded-none text-[10px]">
                    Required
                  </Badge>
                )}
              </td>
              <td className="py-3 px-4">
                <code className="font-mono text-xs text-muted-foreground">{prop.type}</code>
              </td>
              <td className="py-3 px-4">
                {prop.default ? (
                  <code className="font-mono text-xs">{prop.default}</code>
                ) : (
                  <span className="text-muted-foreground">-</span>
                )}
              </td>
              <td className="py-3 px-4 text-muted-foreground">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Main showcase component
export function ComponentShowcase({ component }: ComponentShowcaseProps) {
  return (
    <div className="space-y-12">
      {/* Installation */}
      <section>
        <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">Installation</h2>
        <CodeBlock code={component.installation} />
        {component.dependencies && (
          <div className="mt-4">
            <h3 className="text-sm font-bold uppercase tracking-wide mb-2">Dependencies</h3>
            <div className="flex flex-wrap gap-2">
              {component.dependencies.map((dep) => (
                <Badge key={dep} variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                  {dep}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Variant Controls */}
      {(component.variants || component.sizes) && (
        <section className="bg-muted/30 p-6 border-2 border-border">
          <h2 className="text-xl font-bold uppercase tracking-wide mb-4">Variant Controls</h2>
          <VariantSelector 
            variants={component.variants}
            sizes={component.sizes}
          />
        </section>
      )}

      {/* Examples */}
      <section>
        <h2 className="text-2xl font-bold uppercase tracking-wide mb-6">Examples</h2>
        <div className="space-y-8">
          {component.examples.map((example) => (
            <div key={example.id} className="border-2 border-border p-6">
              <h3 className="text-lg font-bold uppercase tracking-wide mb-4">{example.title}</h3>
              <ExampleShowcase example={example} componentName={component.name} />
            </div>
          ))}
        </div>
      </section>

      {/* Props */}
      <section>
        <h2 className="text-2xl font-bold uppercase tracking-wide mb-6">API Reference</h2>
        <div className="border-2 border-border">
          <PropsTable props={component.props} />
        </div>
      </section>

      {/* Related Components */}
      {component.relatedComponents && component.relatedComponents.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">Related Components</h2>
          <div className="flex flex-wrap gap-2">
            {component.relatedComponents.map((related) => (
              <a
                key={related}
                href={`/components/ui/${related}`}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-9 px-4"
              >
                {related}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
