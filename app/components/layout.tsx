import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import { ThemeSwitcher } from "@/registry/vut/blocks/theme-switcher/theme-switcher";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Bar - Red with T Symbol */}
      <header className="bg-primary text-primary-foreground sticky top-0 z-50">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                {/* VUT T Symbol */}
                <div className="w-10 h-10 bg-white flex items-center justify-center">
                  <svg viewBox="0 0 80 80" className="w-8 h-8">
                    <path fill="#E4002B" d="M67 32H53a5.9 5.9 0 0 0-6 5.7V69h-9V24H13v-9h25v9h29v8z"/>
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <span className="font-bold uppercase tracking-wide text-sm">VUT Design System</span>
                </div>
              </Link>
            </div>
            <ThemeSwitcher showLabel={false} variant="ghost" />
          </div>
        </Container>
      </header>
      {children}
    </div>
  );
}
