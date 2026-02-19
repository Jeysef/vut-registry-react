import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { Separator } from "@/registry/vut/ui/separator";
import { Logo } from "@/registry/vut/ui/logo";

export function Footer() {
  return (
    <footer className="border-t-2 border-border bg-muted/30 py-12">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <Logo size="default" showName />
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              The official design system of Brno University of Technology. Built for precision and consistency.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <h4 className="font-bold uppercase tracking-wide mb-4">Resources</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/documentation" className="hover:text-primary font-bold uppercase tracking-wide">Documentation</Link></li>
                <li><Link href="/components" className="hover:text-primary font-bold uppercase tracking-wide">Components</Link></li>
                <li><Link href="/themes" className="hover:text-primary font-bold uppercase tracking-wide">Themes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-wide mb-4">VUT</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="https://www.vut.cz" target="_blank" rel="noopener noreferrer" className="hover:text-primary font-bold uppercase tracking-wide">Website</a></li>
                <li><a href="https://www.vut.cz/intra" target="_blank" rel="noopener noreferrer" className="hover:text-primary font-bold uppercase tracking-wide">Intranet</a></li>
                <li><a href="https://www.vut.cz/en/contacts" target="_blank" rel="noopener noreferrer" className="hover:text-primary font-bold uppercase tracking-wide">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p className="font-bold uppercase tracking-wide">© 2026 Brno University of Technology</p>
          <p className="font-bold uppercase tracking-wide">Built with Base UI</p>
        </div>
      </Container>
    </footer>
  );
}
