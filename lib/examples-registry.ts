import { lazy, type ComponentType, type LazyExoticComponent } from "react"

type ExampleGroup = Record<string, LazyExoticComponent<ComponentType<unknown>>>

interface ExamplesRegistry {
  [componentSlug: string]: ExampleGroup
}

export const examplesRegistry: ExamplesRegistry = {
  button: {
    default: lazy(() => import("@/components/examples/button/default")),
    outline: lazy(() => import("@/components/examples/button/outline")),
    secondary: lazy(() => import("@/components/examples/button/secondary")),
    ghost: lazy(() => import("@/components/examples/button/ghost")),
    destructive: lazy(() => import("@/components/examples/button/destructive")),
    sizes: lazy(() => import("@/components/examples/button/sizes")),
  },
  input: {
    default: lazy(() => import("@/components/examples/input/default")),
    disabled: lazy(() => import("@/components/examples/input/disabled")),
    "with-label": lazy(() => import("@/components/examples/input/with-label")),
  },
  badge: {
    default: lazy(() => import("@/components/examples/badge/default")),
    secondary: lazy(() => import("@/components/examples/badge/secondary")),
    outline: lazy(() => import("@/components/examples/badge/outline")),
    destructive: lazy(() => import("@/components/examples/badge/destructive")),
  },
  card: {
    default: lazy(() => import("@/components/examples/card/default")),
    "with-footer": lazy(() => import("@/components/examples/card/with-footer")),
  },
  checkbox: {
    default: lazy(() => import("@/components/examples/checkbox/default")),
    checked: lazy(() => import("@/components/examples/checkbox/checked")),
  },
  switch: {
    default: lazy(() => import("@/components/examples/switch/default")),
    checked: lazy(() => import("@/components/examples/switch/checked")),
  },
  spinner: {
    default: lazy(() => import("@/components/examples/spinner/default")),
    "with-button": lazy(() => import("@/components/examples/spinner/with-button")),
  },
  skeleton: {
    default: lazy(() => import("@/components/examples/skeleton/default")),
    card: lazy(() => import("@/components/examples/skeleton/card")),
  },
  progress: {
    default: lazy(() => import("@/components/examples/progress/default")),
    "with-label": lazy(() => import("@/components/examples/progress/with-label")),
  },
  alert: {
    default: lazy(() => import("@/components/examples/alert/default")),
    destructive: lazy(() => import("@/components/examples/alert/destructive")),
  },
  dialog: {
    default: lazy(() => import("@/components/examples/dialog/default")),
  },
  select: {
    default: lazy(() => import("@/components/examples/select/default")),
  },
  tabs: {
    default: lazy(() => import("@/components/examples/tabs/default")),
  },
  accordion: {
    default: lazy(() => import("@/components/examples/accordion/default")),
  },
  slider: {
    default: lazy(() => import("@/components/examples/slider/default")),
  },
  textarea: {
    default: lazy(() => import("@/components/examples/textarea/default")),
    "with-label": lazy(() => import("@/components/examples/textarea/with-label")),
  },
  table: {
    default: lazy(() => import("@/components/examples/table/default")),
  },
  avatar: {
    default: lazy(() => import("@/components/examples/avatar/default")),
    sizes: lazy(() => import("@/components/examples/avatar/sizes")),
  },
  separator: {
    default: lazy(() => import("@/components/examples/separator/default")),
    vertical: lazy(() => import("@/components/examples/separator/vertical")),
  },
  tooltip: {
    default: lazy(() => import("@/components/examples/tooltip/default")),
  },
  popover: {
    default: lazy(() => import("@/components/examples/popover/default")),
  },
  "dropdown-menu": {
    default: lazy(() => import("@/components/examples/dropdown-menu/default")),
  },
  "radio-group": {
    default: lazy(() => import("@/components/examples/radio-group/default")),
  },
  label: {
    default: lazy(() => import("@/components/examples/label/default")),
  },
  pagination: {
    default: lazy(() => import("@/components/examples/pagination/default")),
  },
  container: {
    default: lazy(() => import("@/components/examples/container/default")),
  },
  grid: {
    default: lazy(() => import("@/components/examples/grid/default")),
  },
  stack: {
    vertical: lazy(() => import("@/components/examples/stack/vertical")),
    horizontal: lazy(() => import("@/components/examples/stack/horizontal")),
  },
  splitter: {
    default: lazy(() => import("@/components/examples/splitter/default")),
  },
  breadcrumb: {
    default: lazy(() => import("@/components/examples/breadcrumb/default")),
  },
  "alert-dialog": {
    default: lazy(() => import("@/components/examples/alert-dialog/default")),
  },
  "aspect-ratio": {
    default: lazy(() => import("@/components/examples/aspect-ratio/default")),
  },
  "button-group": {
    horizontal: lazy(() => import("@/components/examples/button-group/horizontal")),
    vertical: lazy(() => import("@/components/examples/button-group/vertical")),
  },
  calendar: {
    default: lazy(() => import("@/components/examples/calendar/default")),
  },
  carousel: {
    default: lazy(() => import("@/components/examples/carousel/default")),
  },
  chart: {
    default: lazy(() => import("@/components/examples/chart/default")),
  },
  collapsible: {
    default: lazy(() => import("@/components/examples/collapsible/default")),
  },
  combobox: {
    default: lazy(() => import("@/components/examples/combobox/default")),
  },
  command: {
    default: lazy(() => import("@/components/examples/command/default")),
  },
  "context-menu": {
    default: lazy(() => import("@/components/examples/context-menu/default")),
  },
  drawer: {
    default: lazy(() => import("@/components/examples/drawer/default")),
  },
  empty: {
    default: lazy(() => import("@/components/examples/empty/default")),
  },
  field: {
    default: lazy(() => import("@/components/examples/field/default")),
  },
  "hover-card": {
    default: lazy(() => import("@/components/examples/hover-card/default")),
  },
  "input-group": {
    default: lazy(() => import("@/components/examples/input-group/default")),
    "with-button": lazy(() => import("@/components/examples/input-group/with-button")),
  },
  "input-otp": {
    default: lazy(() => import("@/components/examples/input-otp/default")),
  },
  item: {
    default: lazy(() => import("@/components/examples/item/default")),
  },
  kbd: {
    default: lazy(() => import("@/components/examples/kbd/default")),
    group: lazy(() => import("@/components/examples/kbd/group")),
  },
  logo: {
    default: lazy(() => import("@/components/examples/logo/default")),
    "with-name": lazy(() => import("@/components/examples/logo/with-name")),
  },
  menubar: {
    default: lazy(() => import("@/components/examples/menubar/default")),
  },
  "native-select": {
    default: lazy(() => import("@/components/examples/native-select/default")),
  },
  "navigation-menu": {
    default: lazy(() => import("@/components/examples/navigation-menu/default")),
  },
  resizable: {
    default: lazy(() => import("@/components/examples/resizable/default")),
  },
  "scroll-area": {
    default: lazy(() => import("@/components/examples/scroll-area/default")),
  },
  sheet: {
    default: lazy(() => import("@/components/examples/sheet/default")),
  },
  sidebar: {
    default: lazy(() => import("@/components/examples/sidebar/default")),
  },
  sonner: {
    default: lazy(() => import("@/components/examples/sonner/default")),
  },
  toggle: {
    default: lazy(() => import("@/components/examples/toggle/default")),
    outline: lazy(() => import("@/components/examples/toggle/outline")),
  },
  "toggle-group": {
    single: lazy(() => import("@/components/examples/toggle-group/single")),
  },
}
