import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { LucideIcon } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  breadcrumbs?: Breadcrumb[];
}

export function PageHeader({ title, description, icon: Icon, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="bg-muted/30 border-b-2 border-border py-12">
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="flex items-center gap-2">
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-primary font-bold uppercase tracking-wide">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-bold uppercase tracking-wide">{crumb.label}</span>
                )}
                {index < breadcrumbs.length - 1 && <span>/</span>}
              </span>
            ))}
          </div>
        )}
        
        {Icon && (
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center">
              <Icon className="size-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide">{title}</h1>
            </div>
          </div>
        )}
        
        {!Icon && (
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
            {title}
          </h1>
        )}
        
        {description && (
          <p className="text-lg text-muted-foreground max-w-2xl font-bold uppercase tracking-wide">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
