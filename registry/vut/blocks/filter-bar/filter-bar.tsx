"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/vut/ui/select"
import { Input } from "@/registry/vut/ui/input"
import { Container } from "@/registry/vut/blocks/container/container"

interface FilterOption {
  value: string
  label: string
}

interface FilterConfig {
  placeholder: string
  options: FilterOption[]
}

interface FilterBarProps extends React.HTMLAttributes<HTMLElement> {
  filters: FilterConfig[]
  searchPlaceholder?: string
  actionLabel?: string
  onFilterChange?: (filters: Record<string, string>) => void
  onSearch?: (query: string) => void
  onAction?: () => void
}

function FilterBar({
  className,
  filters,
  searchPlaceholder = "Search...",
  actionLabel = "Apply",
  onFilterChange,
  onSearch,
  onAction,
  ...props
}: FilterBarProps) {
  const [filterValues, setFilterValues] = React.useState<Record<string, string>>({})
  const [searchQuery, setSearchQuery] = React.useState("")

  const handleFilterChange = (index: number, value: string | null) => {
    const newValues = { ...filterValues, [index]: value ?? "" }
    setFilterValues(newValues)
    onFilterChange?.(newValues)
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    onSearch?.(e.target.value)
  }

  return (
    <section
      data-slot="filter-bar"
      className={cn("py-4 bg-muted/50 border-b", className)}
      {...props}
    >
      <Container>
        <div className="flex flex-wrap items-center gap-3">
          {searchPlaceholder && (
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={handleSearch}
                className="pl-10"
              />
            </div>
          )}

          {filters.map((filter, index) => (
            <Select
              key={index}
              value={filterValues[index] ?? ""}
              onValueChange={(value) => handleFilterChange(index, value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={filter.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {filter.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}

          {actionLabel && (
            <Button onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      </Container>
    </section>
  )
}

export { FilterBar }
export type { FilterBarProps, FilterConfig, FilterOption }
