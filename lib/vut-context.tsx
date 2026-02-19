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
  isDark: boolean
  toggleDark: () => void
}

const VutContext = createContext<VutContextValue | null>(null)

const STORAGE_KEY_FACULTY = "vut-faculty"
const STORAGE_KEY_DARK = "vut-dark"

interface VutProviderProps {
  children: ReactNode
  defaultFaculty?: FacultyId
  defaultDark?: boolean
  persistToStorage?: boolean
}

export function VutProvider({
  children,
  defaultFaculty = "vut",
  defaultDark = false,
  persistToStorage = true,
}: VutProviderProps) {
  const [mounted, setMounted] = useState(false)
  const [faculty, setFacultyState] = useState<FacultyId>(defaultFaculty)
  const [isDark, setIsDark] = useState(defaultDark)

  useEffect(() => {
    setMounted(true)
    
    if (persistToStorage && typeof window !== "undefined") {
      const storedFaculty = localStorage.getItem(STORAGE_KEY_FACULTY)
      if (storedFaculty && isValidFaculty(storedFaculty)) {
        setFacultyState(storedFaculty)
      }

      const storedDark = localStorage.getItem(STORAGE_KEY_DARK)
      if (storedDark !== null) {
        setIsDark(storedDark === "true")
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setIsDark(true)
      }
    }
  }, [persistToStorage])

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle("dark", isDark)
      if (persistToStorage && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_DARK, String(isDark))
      }
    }
  }, [isDark, mounted, persistToStorage])

  const setFaculty = useCallback(
    (newFaculty: FacultyId) => {
      setFacultyState(newFaculty)
      if (persistToStorage && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_FACULTY, newFaculty)
      }
    },
    [persistToStorage]
  )

  const toggleDark = useCallback(() => {
    setIsDark((prev) => !prev)
  }, [])

  const facultyConfig = getFaculty(faculty)

  if (!mounted) {
    return (
      <VutContext.Provider
        value={{
          faculty: defaultFaculty,
          facultyConfig: getFaculty(defaultFaculty),
          setFaculty: () => {},
          isDark: defaultDark,
          toggleDark: () => {},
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
        isDark,
        toggleDark,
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
