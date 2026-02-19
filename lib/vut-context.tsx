"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react"
import {
  type FacultyId,
  faculties,
  isValidFaculty,
  getFaculty,
} from "./faculty-config"

interface VutContextValue {
  faculty: FacultyId
  facultyConfig: ReturnType<typeof getFaculty>
  setFaculty: (faculty: FacultyId) => void
}

const VutContext = createContext<VutContextValue | null>(null)

const STORAGE_KEY_FACULTY = "vut-faculty"

interface VutProviderProps {
  children: ReactNode
  defaultFaculty?: FacultyId
  persistToStorage?: boolean
}

export function VutProvider({
  children,
  defaultFaculty = "vut",
  persistToStorage = true,
}: VutProviderProps) {
  const [mounted, setMounted] = useState(false)
  const [faculty, setFacultyState] = useState<FacultyId>(defaultFaculty)

  useEffect(() => {
    setMounted(true)
    
    if (persistToStorage && typeof window !== "undefined") {
      const storedFaculty = localStorage.getItem(STORAGE_KEY_FACULTY)
      if (storedFaculty && isValidFaculty(storedFaculty)) {
        setFacultyState(storedFaculty)
      }
    }
  }, [persistToStorage])

  const setFaculty = useCallback(
    (newFaculty: FacultyId) => {
      setFacultyState(newFaculty)
      if (persistToStorage && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_FACULTY, newFaculty)
      }
    },
    [persistToStorage]
  )

  const facultyConfig = getFaculty(faculty)

  if (!mounted) {
    return (
      <VutContext.Provider
        value={{
          faculty: defaultFaculty,
          facultyConfig: getFaculty(defaultFaculty),
          setFaculty: () => {},
        }}
      >
        {children}
      </VutContext.Provider>
    )
  }

  return (
    <VutContext.Provider
      value={{
        faculty,
        facultyConfig,
        setFaculty,
      }}
    >
      <div className={`theme-${faculty}`}>{children}</div>
    </VutContext.Provider>
  )
}

export function useFaculty(): VutContextValue {
  const context = useContext(VutContext)
  if (!context) {
    throw new Error("useFaculty must be used within a VutProvider")
  }
  return context
}

export function useFacultyColor(): string {
  const { facultyConfig } = useFaculty()
  return facultyConfig.color
}

export function useFacultyLogo(): string {
  const { facultyConfig } = useFaculty()
  return facultyConfig.logo
}

export { faculties }
export type { FacultyId, FacultyConfig } from "./faculty-config"
