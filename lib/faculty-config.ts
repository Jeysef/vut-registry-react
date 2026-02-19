export type FacultyId =
  | "vut"
  | "fit"
  | "favu"
  | "fekt"
  | "fsi"
  | "fast"
  | "fa"
  | "fch"
  | "fp"
  | "usi"
  | "cesa"
  | "cvis"
  | "vutium"

export interface FacultyConfig {
  id: FacultyId
  abbr: string
  name: string
  nameEn: string
  color: string
  logo: string
}

export const faculties: Record<FacultyId, FacultyConfig> = {
  vut: {
    id: "vut",
    abbr: "VUT",
    name: "Vysoké učení technické v Brně",
    nameEn: "Brno University of Technology",
    color: "#E4002B",
    logo: "/logos/vut.svg",
  },
  fit: {
    id: "fit",
    abbr: "FIT",
    name: "Fakulta informačních technologií",
    nameEn: "Faculty of Information Technology",
    color: "#00A9E0",
    logo: "/logos/fit.svg",
  },
  favu: {
    id: "favu",
    abbr: "FaVU",
    name: "Fakulta výtvarných umění",
    nameEn: "Faculty of Fine Arts",
    color: "#E782A9",
    logo: "/logos/favu.svg",
  },
  fekt: {
    id: "fekt",
    abbr: "FEKT",
    name: "Fakulta elektrotechniky a komunikačních technologií",
    nameEn: "Faculty of Electrical Engineering and Communication",
    color: "#003DA5",
    logo: "/logos/fekt.svg",
  },
  fsi: {
    id: "fsi",
    abbr: "FSI",
    name: "Fakulta strojního inženýrství",
    nameEn: "Faculty of Mechanical Engineering",
    color: "#004F71",
    logo: "/logos/fsi.svg",
  },
  fast: {
    id: "fast",
    abbr: "FAST",
    name: "Fakulta stavební",
    nameEn: "Faculty of Civil Engineering",
    color: "#658D1B",
    logo: "/logos/fast.svg",
  },
  fa: {
    id: "fa",
    abbr: "FA",
    name: "Fakulta architektury",
    nameEn: "Faculty of Architecture",
    color: "#7A99AC",
    logo: "/logos/fa.svg",
  },
  fch: {
    id: "fch",
    abbr: "FCH",
    name: "Fakulta chemická",
    nameEn: "Faculty of Chemistry",
    color: "#00AB8E",
    logo: "/logos/fch.svg",
  },
  fp: {
    id: "fp",
    abbr: "FP",
    name: "Fakulta podnikatelská",
    nameEn: "Faculty of Business and Management",
    color: "#8246AF",
    logo: "/logos/fp.svg",
  },
  usi: {
    id: "usi",
    abbr: "ÚSI",
    name: "Ústav soudního inženýrství",
    nameEn: "Institute of Forensic Engineering",
    color: "#201547",
    logo: "/logos/usi.svg",
  },
  cesa: {
    id: "cesa",
    abbr: "CESA",
    name: "Centrum sportovních aktivit",
    nameEn: "Centre for Sports Activities",
    color: "#009CA6",
    logo: "/logos/cesa.svg",
  },
  cvis: {
    id: "cvis",
    abbr: "CVIS",
    name: "Centrum vědeckých informací",
    nameEn: "Centre for Scientific Information",
    color: "#898D8D",
    logo: "/logos/cvis.svg",
  },
  vutium: {
    id: "vutium",
    abbr: "VUTIUM",
    name: "Vutium",
    nameEn: "Vutium Press",
    color: "#898D8D",
    logo: "/logos/vutium.svg",
  },
}

export const facultyList: FacultyConfig[] = Object.values(faculties)

export const facultyIds: FacultyId[] = Object.keys(faculties) as FacultyId[]

export function getFaculty(id: FacultyId): FacultyConfig {
  return faculties[id]
}

export function getFacultyColor(id: FacultyId): string {
  return faculties[id]?.color ?? faculties.vut.color
}

export function getFacultyAbbr(id: FacultyId): string {
  return faculties[id]?.abbr ?? faculties.vut.abbr
}

export function isValidFaculty(id: string): id is FacultyId {
  return id in faculties
}
