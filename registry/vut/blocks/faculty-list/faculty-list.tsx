"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Container } from "@/registry/vut/blocks/container/container"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/vut/ui/accordion"
import { faculties, type FacultyId } from "@/lib/faculty-config"

interface FacultyListProps extends React.HTMLAttributes<HTMLElement> {
  onFacultySelect?: (facultyId: FacultyId) => void
  selectedFaculty?: FacultyId
}

function FacultyList({
  className,
  onFacultySelect,
  selectedFaculty,
  ...props
}: FacultyListProps) {
  const facultyList = Object.values(faculties).filter((f) => f.id !== "vut")
  const [openValue, setOpenValue] = React.useState<string | undefined>(selectedFaculty)

  return (
    <section
      data-slot="faculty-list"
      className={cn("py-8", className)}
      {...props}
    >
      <Container>
        <Accordion 
          value={openValue ? [openValue] : []} 
          onValueChange={(value) => {
            const newValue = value[0]
            setOpenValue(newValue)
            if (newValue) {
              onFacultySelect?.(newValue as FacultyId)
            }
          }}
          className="space-y-2"
        >
          {facultyList.map((faculty) => (
            <AccordionItem
              key={faculty.id}
              value={faculty.id}
              className="border bg-background"
            >
              <AccordionTrigger
                className="px-4 hover:no-underline"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="size-12 flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: faculty.color }}
                  >
                    {faculty.abbr}
                  </div>
                  <span className="text-left font-bold uppercase tracking-wide">
                    {faculty.name}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="pl-16 text-muted-foreground">
                  <p className="mb-2">{faculty.nameEn}</p>
                  <p className="text-sm">Faculty color: {faculty.color}</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}

export { FacultyList }
export type { FacultyListProps }
