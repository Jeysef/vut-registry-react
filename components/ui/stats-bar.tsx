import { Container } from "@/registry/vut/blocks/container/container";

interface Stat {
  value: string;
  label: string;
}

interface StatsBarProps {
  stats: Stat[];
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <section className="border-b-2 border-border py-8 bg-muted/30">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-primary uppercase tracking-wide">{stat.value}</div>
              <div className="text-sm font-bold uppercase tracking-wide text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
