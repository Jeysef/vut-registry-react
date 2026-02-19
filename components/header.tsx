"use client";

import Link from "next/link";
import { Container } from "@/registry/vut/blocks/container/container";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/vut/ui/select";
import { Switch } from "@/registry/vut/ui/switch";
import { Logo } from "@/registry/vut/ui/logo";
import { useFaculty, faculties } from "@/lib/vut-context";
import { useTheme } from "next-themes";
import type { FacultyId } from "@/lib/faculty-config";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function Header() {
  const { faculty, setFaculty } = useFaculty();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const facultyList = Object.values(faculties);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-[#E4002B] flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-8 h-8">
                <path fill="white" d="M67 32H53a5.9 5.9 0 0 0-6 5.7V69h-9V24H13v-9h25v9h29v8z"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold uppercase tracking-wide text-sm">VUT Design System</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <div className="flex items-center gap-2">
              <Sun className="size-4 text-primary-foreground" />
              {mounted && (
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                  className="data-[state=checked]:bg-white data-[state=unchecked]:bg-white/30"
                />
              )}
              <Moon className="size-4 text-primary-foreground" />
            </div>

            {/* Faculty Select */}
            <Select
              value={faculty}
              onValueChange={(value) => setFaculty(value as FacultyId)}
            >
              <SelectTrigger className="w-[180px] bg-white/10 text-primary-foreground border border-white/20 focus:ring-2 focus:ring-white/50">
                <SelectValue placeholder="Select Faculty">
                  <div className="flex items-center gap-2">
                    <div className="bg-background dark:bg-black rounded-sm overflow-hidden">
                      <Logo faculty={faculty} size="sm" />
                    </div>
                    <span className="font-bold uppercase tracking-wide text-xs">
                      {faculties[faculty]?.abbr}
                    </span>
                  </div>
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {facultyList.map((f) => (
                  <SelectItem key={f.id} value={f.id}>
                    <div className="flex items-center gap-2">
                      <div className="bg-background dark:bg-black rounded-sm overflow-hidden">
                        <Logo faculty={f.id as FacultyId} size="sm" />
                      </div>
                      <span className="font-bold uppercase tracking-wide text-xs">{f.abbr}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Container>
    </header>
  );
}
