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
import { useFaculty, faculties } from "@/lib/vut-context";
import type { FacultyId } from "@/lib/faculty-config";

export function Header() {
  const { faculty, setFaculty } = useFaculty();
  const facultyList = Object.values(faculties);

  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-50">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-white flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-8 h-8">
                <path fill="#E4002B" d="M67 32H53a5.9 5.9 0 0 0-6 5.7V69h-9V24H13v-9h25v9h29v8z"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold uppercase tracking-wide text-sm">VUT Design System</span>
            </div>
          </Link>
          
          <Select
            value={faculty}
            onValueChange={(value) => setFaculty(value as FacultyId)}
          >
            <SelectTrigger className="w-[140px] bg-white text-foreground border-none focus:ring-2 focus:ring-white/50">
              <SelectValue placeholder="Select Faculty" />
            </SelectTrigger>
            <SelectContent>
              {facultyList.map((f) => (
                <SelectItem key={f.id} value={f.id}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-none"
                      style={{ backgroundColor: f.color }}
                    />
                    <span className="font-bold uppercase tracking-wide text-xs">{f.abbr}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Container>
    </header>
  );
}
