import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/registry/vut/ui/card";
import { Badge } from "@/registry/vut/ui/badge";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  components?: string[];
  count?: number;
}

export function CategoryCard({ title, description, icon: Icon, href, components, count }: CategoryCardProps) {
  const displayComponents = components?.slice(0, 5) ?? [];
  const remainingCount = components && components.length > 5 ? components.length - 5 : 0;

  return (
    <Link href={href}>
      <Card className="border-2 hover:border-primary transition-colors h-full cursor-pointer">
        <CardHeader>
          <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mb-4">
            <Icon className="size-6" />
          </div>
          <div className="flex items-center justify-between">
            <CardTitle>{title}</CardTitle>
            {count !== undefined && (
              <Badge variant="secondary" className="rounded-none font-bold uppercase tracking-wide">
                {count}
              </Badge>
            )}
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        {displayComponents.length > 0 && (
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {displayComponents.map((comp) => (
                <Badge key={comp} variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                  {comp}
                </Badge>
              ))}
              {remainingCount > 0 && (
                <Badge variant="outline" className="rounded-none font-bold uppercase tracking-wide text-[10px]">
                  +{remainingCount}
                </Badge>
              )}
            </div>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}
