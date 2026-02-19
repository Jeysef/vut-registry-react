// Component Registry - Metadata for all VUT UI Components
// This is manually documented for comprehensive component pages

export interface ComponentExample {
  id: string
  title: string
  description?: string
  code: string
  variant?: string
}

export interface ComponentProp {
  name: string
  type: string
  default?: string
  description: string
  required?: boolean
}

export interface ComponentMeta {
  name: string
  slug: string
  description: string
  category: 'layout' | 'forms' | 'overlays' | 'data-display' | 'feedback' | 'navigation'
  importPath: string
  dependencies?: string[]
  installation: string
  props: ComponentProp[]
  examples: ComponentExample[]
  variants?: string[]
  sizes?: string[]
  relatedComponents?: string[]
}

export const componentRegistry: Record<string, ComponentMeta> = {
  button: {
    name: "Button",
    slug: "button",
    description: "A clickable button component with multiple variants and sizes. Used for actions in forms, dialogs, and more. Features sharp corners and uppercase text following VUT design language.",
    category: "forms",
    importPath: "@/registry/vut/ui/button",
    dependencies: ["@base-ui/react", "class-variance-authority"],
    installation: "npx shadcn add @vut/design-system/button",
    props: [
      { name: "variant", type: "'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link'", default: "'default'", description: "The visual style of the button" },
      { name: "size", type: "'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'", default: "'default'", description: "The size of the button" },
      { name: "asChild", type: "boolean", default: "false", description: "Merge props onto child element" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the button is disabled" },
    ],
    variants: ["default", "outline", "secondary", "ghost", "destructive", "link"],
    sizes: ["default", "sm", "lg", "icon"],
    examples: [
      { id: "default", title: "Default", code: `<Button>Click me</Button>`, variant: "default" },
      { id: "outline", title: "Outline", code: `<Button variant="outline">Outline</Button>`, variant: "outline" },
      { id: "secondary", title: "Secondary", code: `<Button variant="secondary">Secondary</Button>`, variant: "secondary" },
      { id: "ghost", title: "Ghost", code: `<Button variant="ghost">Ghost</Button>`, variant: "ghost" },
      { id: "destructive", title: "Destructive", code: `<Button variant="destructive">Delete</Button>`, variant: "destructive" },
      { id: "sizes", title: "Sizes", code: `<div className="flex gap-2">
  <Button size="sm">Small</Button>
  <Button>Default</Button>
  <Button size="lg">Large</Button>
</div>`, description: "Buttons come in three sizes" },
    ],
    relatedComponents: ["button-group", "toggle", "toggle-group"],
  },

  input: {
    name: "Input",
    slug: "input",
    description: "A form input component for collecting user data. Features sharp corners, focus rings in primary color, and proper accessibility attributes.",
    category: "forms",
    importPath: "@/registry/vut/ui/input",
    installation: "npx shadcn add @vut/design-system/input",
    props: [
      { name: "type", type: "string", default: "'text'", description: "The type of input (text, email, password, etc.)" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the input is disabled" },
      { name: "placeholder", type: "string", description: "Placeholder text" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Input placeholder="Enter your name" />` },
      { id: "disabled", title: "Disabled", code: `<Input disabled placeholder="Disabled input" />` },
      { id: "password", title: "Password", code: `<Input type="password" placeholder="Password" />` },
      { id: "with-label", title: "With Label", code: `<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Email address" />
</div>` },
    ],
    relatedComponents: ["textarea", "label", "form", "field"],
  },

  card: {
    name: "Card",
    slug: "card",
    description: "A content container with header, content, and footer sections. Used for grouping related information with sharp corners and consistent spacing.",
    category: "data-display",
    importPath: "@/registry/vut/ui/card",
    installation: "npx shadcn add @vut/design-system/card",
    props: [
      { name: "size", type: "'default' | 'sm'", default: "'default'", description: "The size of the card" },
    ],
    examples: [
      { id: "default", title: "Default Card", code: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description goes here</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content</p>
  </CardContent>
</Card>` },
      { id: "with-footer", title: "With Footer", code: `<Card>
  <CardHeader>
    <CardTitle>Notification</CardTitle>
    <CardDescription>You have a new message</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>` },
    ],
    relatedComponents: ["badge", "separator", "button"],
  },

  dialog: {
    name: "Dialog",
    slug: "dialog",
    description: "A modal window that appears on top of the main content. Used for focused interactions, confirmations, and alerts. Features sharp corners and backdrop blur.",
    category: "overlays",
    importPath: "@/registry/vut/ui/dialog",
    installation: "npx shadcn add @vut/design-system/dialog",
    props: [
      { name: "open", type: "boolean", description: "Whether the dialog is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
      { name: "showCloseButton", type: "boolean", default: "true", description: "Show close button in header" },
    ],
    examples: [
      { id: "basic", title: "Basic Dialog", code: `<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>
        This is a dialog description
      </DialogDescription>
    </DialogHeader>
    <div className="py-4">
      <p>Dialog content goes here</p>
    </div>
    <DialogFooter>
      <Button type="submit">Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>` },
    ],
    relatedComponents: ["alert-dialog", "sheet", "drawer"],
  },

  select: {
    name: "Select",
    slug: "select",
    description: "A dropdown component for selecting from a list of options. Features sharp corners, searchable content, and keyboard navigation.",
    category: "forms",
    importPath: "@/registry/vut/ui/select",
    installation: "npx shadcn add @vut/design-system/select",
    props: [
      { name: "value", type: "string", description: "The selected value" },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback when value changes" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the select is disabled" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="banana">Banana</SelectItem>
      <SelectItem value="orange">Orange</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>` },
    ],
    relatedComponents: ["combobox", "label", "field"],
  },

  checkbox: {
    name: "Checkbox",
    slug: "checkbox",
    description: "A square checkbox control for binary selections. Features sharp corners instead of rounded checkboxes, following VUT geometric design.",
    category: "forms",
    importPath: "@/registry/vut/ui/checkbox",
    installation: "npx shadcn add @vut/design-system/checkbox",
    props: [
      { name: "checked", type: "boolean | 'indeterminate'", description: "Whether the checkbox is checked" },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Callback when checked state changes" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the checkbox is disabled" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>` },
      { id: "checked", title: "Checked", code: `<div className="flex items-center space-x-2">
  <Checkbox id="terms2" defaultChecked />
  <Label htmlFor="terms2">Already accepted</Label>
</div>` },
      { id: "disabled", title: "Disabled", code: `<div className="flex items-center space-x-2">
  <Checkbox id="terms3" disabled />
  <Label htmlFor="terms3" className="text-muted-foreground">Disabled</Label>
</div>` },
    ],
    relatedComponents: ["radio-group", "switch", "label"],
  },

  badge: {
    name: "Badge",
    slug: "badge",
    description: "A small visual indicator for status, labels, or counts. Features sharp corners and multiple color variants.",
    category: "data-display",
    importPath: "@/registry/vut/ui/badge",
    installation: "npx shadcn add @vut/design-system/badge",
    props: [
      { name: "variant", type: "'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link'", default: "'default'", description: "The visual style of the badge" },
      { name: "size", type: "'default' | 'sm' | 'lg'", default: "'default'", description: "The size of the badge" },
    ],
    variants: ["default", "secondary", "destructive", "outline", "ghost", "link"],
    examples: [
      { id: "default", title: "Default", code: `<Badge>Default</Badge>`, variant: "default" },
      { id: "secondary", title: "Secondary", code: `<Badge variant="secondary">Secondary</Badge>`, variant: "secondary" },
      { id: "outline", title: "Outline", code: `<Badge variant="outline">Outline</Badge>`, variant: "outline" },
      { id: "destructive", title: "Destructive", code: `<Badge variant="destructive">Error</Badge>`, variant: "destructive" },
    ],
    relatedComponents: ["card", "alert", "separator"],
  },

  tabs: {
    name: "Tabs",
    slug: "tabs",
    description: "A tabbed interface for organizing content into sections. Features underline active indicator and sharp styling.",
    category: "navigation",
    importPath: "@/registry/vut/ui/tabs",
    installation: "npx shadcn add @vut/design-system/tabs",
    props: [
      { name: "value", type: "string", description: "The controlled value of the tab to activate" },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback when value changes" },
      { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "The orientation of the tabs" },
    ],
    examples: [
      { id: "default", title: "Default Tabs", code: `<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Account settings here</p>
      </CardContent>
    </Card>
  </TabsContent>
  <TabsContent value="password">
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Password settings here</p>
      </CardContent>
    </Card>
  </TabsContent>
</Tabs>` },
    ],
    relatedComponents: ["card", "accordion"],
  },

  accordion: {
    name: "Accordion",
    slug: "accordion",
    description: "A vertically stacked set of collapsible panels. Used for FAQs, content organization, and progressive disclosure.",
    category: "navigation",
    importPath: "@/registry/vut/ui/accordion",
    installation: "npx shadcn add @vut/design-system/accordion",
    props: [
      { name: "value", type: "string[]", description: "The controlled values of expanded items" },
      { name: "onValueChange", type: "(value: string[]) => void", description: "Callback when value changes" },
      { name: "collapsible", type: "boolean", default: "true", description: "Whether items can be collapsed" },
    ],
    examples: [
      { id: "default", title: "Default Accordion", code: `<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Is it styled?</AccordionTrigger>
    <AccordionContent>
      Yes. It comes with default styles that match the other components.
    </AccordionContent>
  </AccordionItem>
</Accordion>` },
    ],
    relatedComponents: ["tabs", "collapsible"],
  },

  progress: {
    name: "Progress",
    slug: "progress",
    description: "A linear progress indicator for showing completion status. Features sharp edges and faculty color support.",
    category: "feedback",
    importPath: "@/registry/vut/ui/progress",
    installation: "npx shadcn add @vut/design-system/progress",
    props: [
      { name: "value", type: "number", description: "The progress value (0-100)" },
      { name: "max", type: "number", default: "100", description: "The maximum value" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Progress value={60} />` },
      { id: "with-label", title: "With Label", code: `<div className="space-y-2">
  <div className="flex justify-between text-sm font-bold uppercase tracking-wide">
    <span>Progress</span>
    <span>60%</span>
  </div>
  <Progress value={60} />
</div>` },
    ],
    relatedComponents: ["slider", "spinner", "skeleton"],
  },

  slider: {
    name: "Slider",
    slug: "slider",
    description: "A range input for selecting numeric values. Features square thumb handles and sharp track styling.",
    category: "feedback",
    importPath: "@/registry/vut/ui/slider",
    installation: "npx shadcn add @vut/design-system/slider",
    props: [
      { name: "value", type: "number[]", description: "The controlled values of the thumbs" },
      { name: "onValueChange", type: "(value: number[]) => void", description: "Callback when value changes" },
      { name: "min", type: "number", default: "0", description: "The minimum value" },
      { name: "max", type: "number", default: "100", description: "The maximum value" },
      { name: "step", type: "number", default: "1", description: "The step increment" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Slider defaultValue={[50]} max={100} step={1} />` },
      { id: "range", title: "Range", code: `<Slider defaultValue={[25, 75]} max={100} step={1} />` },
    ],
    relatedComponents: ["progress", "input"],
  },

  textarea: {
    name: "Textarea",
    slug: "textarea",
    description: "A multi-line text input for longer content. Features sharp corners and resizable behavior.",
    category: "forms",
    importPath: "@/registry/vut/ui/textarea",
    installation: "npx shadcn add @vut/design-system/textarea",
    props: [
      { name: "disabled", type: "boolean", default: "false", description: "Whether the textarea is disabled" },
      { name: "placeholder", type: "string", description: "Placeholder text" },
      { name: "rows", type: "number", default: "3", description: "Number of visible rows" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Textarea placeholder="Type your message here." />` },
      { id: "disabled", title: "Disabled", code: `<Textarea disabled placeholder="Disabled textarea" />` },
      { id: "with-label", title: "With Label", code: `<div className="space-y-2">
  <Label htmlFor="message">Message</Label>
  <Textarea id="message" placeholder="Enter your message" />
</div>` },
    ],
    relatedComponents: ["input", "label", "form"],
  },

  switch: {
    name: "Switch",
    slug: "switch",
    description: "A toggle switch for binary on/off states. Features rectangular design instead of pill shape, following VUT geometric principles.",
    category: "forms",
    importPath: "@/registry/vut/ui/switch",
    installation: "npx shadcn add @vut/design-system/switch",
    props: [
      { name: "checked", type: "boolean", description: "Whether the switch is checked" },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Callback when checked state changes" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the switch is disabled" },
      { name: "size", type: "'default' | 'sm'", default: "'default'", description: "The size of the switch" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">Airplane Mode</Label>
</div>` },
      { id: "checked", title: "Checked", code: `<div className="flex items-center space-x-2">
  <Switch id="wifi" defaultChecked />
  <Label htmlFor="wifi">Wi-Fi</Label>
</div>` },
    ],
    relatedComponents: ["checkbox", "radio-group", "label"],
  },

  table: {
    name: "Table",
    slug: "table",
    description: "A data table component for displaying structured information. Features sharp corners and uppercase headers.",
    category: "data-display",
    importPath: "@/registry/vut/ui/table",
    installation: "npx shadcn add @vut/design-system/table",
    props: [],
    examples: [
      { id: "default", title: "Default Table", code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>` },
    ],
    relatedComponents: ["card", "badge", "button"],
  },

  avatar: {
    name: "Avatar",
    slug: "avatar",
    description: "A user profile image component with fallback initials. Features square shape following VUT design language.",
    category: "data-display",
    importPath: "@/registry/vut/ui/avatar",
    installation: "npx shadcn add @vut/design-system/avatar",
    props: [
      { name: "size", type: "'default' | 'sm' | 'lg'", default: "'default'", description: "The size of the avatar" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>` },
      { id: "sizes", title: "Sizes", code: `<div className="flex gap-4">
  <Avatar size="sm">
    <AvatarFallback>SM</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>MD</AvatarFallback>
  </Avatar>
  <Avatar size="lg">
    <AvatarFallback>LG</AvatarFallback>
  </Avatar>
</div>` },
    ],
    relatedComponents: ["badge", "card"],
  },

  alert: {
    name: "Alert",
    slug: "alert",
    description: "A contextual notification message. Used for displaying important information, warnings, or errors.",
    category: "feedback",
    importPath: "@/registry/vut/ui/alert",
    installation: "npx shadcn add @vut/design-system/alert",
    props: [
      { name: "variant", type: "'default' | 'destructive'", default: "'default'", description: "The visual style of the alert" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Alert>
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components to your app using the cli.
  </AlertDescription>
</Alert>` },
      { id: "destructive", title: "Destructive", code: `<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    Your session has expired. Please log in again.
  </AlertDescription>
</Alert>` },
    ],
    relatedComponents: ["alert-dialog", "toast", "card"],
  },

  separator: {
    name: "Separator",
    slug: "separator",
    description: "A visual divider line for separating content sections. Features 1px solid line in VUT grey.",
    category: "layout",
    importPath: "@/registry/vut/ui/separator",
    installation: "npx shadcn add @vut/design-system/separator",
    props: [
      { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "The orientation of the separator" },
    ],
    examples: [
      { id: "default", title: "Horizontal", code: `<div className="space-y-2">
  <p>Content above</p>
  <Separator />
  <p>Content below</p>
</div>` },
      { id: "vertical", title: "Vertical", code: `<div className="flex h-5 items-center space-x-4 text-sm">
  <div>Blog</div>
  <Separator orientation="vertical" />
  <div>Docs</div>
  <Separator orientation="vertical" />
  <div>Source</div>
</div>` },
    ],
    relatedComponents: ["card", "divider"],
  },

  tooltip: {
    name: "Tooltip",
    slug: "tooltip",
    description: "A small popup that appears on hover to display additional information. Features sharp corners.",
    category: "overlays",
    importPath: "@/registry/vut/ui/tooltip",
    installation: "npx shadcn add @vut/design-system/tooltip",
    props: [
      { name: "delay", type: "number", default: "0", description: "Delay before showing tooltip (ms)" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Hover</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Add to library</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>` },
    ],
    relatedComponents: ["popover", "hover-card"],
  },

  popover: {
    name: "Popover",
    slug: "popover",
    description: "A floating content panel anchored to a trigger element. Used for menus, filters, and content previews.",
    category: "overlays",
    importPath: "@/registry/vut/ui/popover",
    installation: "npx shadcn add @vut/design-system/popover",
    props: [
      { name: "open", type: "boolean", description: "Whether the popover is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open Popover</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="grid gap-4">
      <div className="space-y-2">
        <h4 className="font-medium leading-none">Dimensions</h4>
        <p className="text-sm text-muted-foreground">
          Set the dimensions for the layer.
        </p>
      </div>
    </div>
  </PopoverContent>
</Popover>` },
    ],
    relatedComponents: ["tooltip", "dropdown-menu", "dialog"],
  },

  dropdownMenu: {
    name: "Dropdown Menu",
    slug: "dropdown-menu",
    description: "A contextual menu with actions and options. Features keyboard navigation and nested submenus.",
    category: "overlays",
    importPath: "@/registry/vut/ui/dropdown-menu",
    installation: "npx shadcn add @vut/design-system/dropdown-menu",
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>
        <span>Profile</span>
        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <span>Settings</span>
        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>` },
    ],
    relatedComponents: ["popover", "menubar", "context-menu"],
  },

  radioGroup: {
    name: "Radio Group",
    slug: "radio-group",
    description: "A set of radio buttons for single selection from multiple options. Features square radio indicators.",
    category: "forms",
    importPath: "@/registry/vut/ui/radio-group",
    installation: "npx shadcn add @vut/design-system/radio-group",
    props: [
      { name: "value", type: "string", description: "The selected value" },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback when value changes" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the radio group is disabled" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<RadioGroup defaultValue="comfortable">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="default" id="r1" />
    <Label htmlFor="r1">Default</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="comfortable" id="r2" />
    <Label htmlFor="r2">Comfortable</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="compact" id="r3" />
    <Label htmlFor="r3">Compact</Label>
  </div>
</RadioGroup>` },
    ],
    relatedComponents: ["checkbox", "switch", "select"],
  },

  label: {
    name: "Label",
    slug: "label",
    description: "A form field label with proper accessibility attributes. Features uppercase text with wide tracking.",
    category: "forms",
    importPath: "@/registry/vut/ui/label",
    installation: "npx shadcn add @vut/design-system/label",
    props: [
      { name: "htmlFor", type: "string", description: "The ID of the form element to associate with" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<div className="grid w-full max-w-sm items-center gap-1.5">
  <Label htmlFor="email">Email</Label>
  <Input type="email" id="email" placeholder="Email" />
</div>` },
      { id: "disabled", title: "With Disabled Input", code: `<div className="grid w-full max-w-sm items-center gap-1.5">
  <Label htmlFor="disabled">Disabled</Label>
  <Input type="text" id="disabled" disabled placeholder="Disabled" />
</div>` },
    ],
    relatedComponents: ["input", "textarea", "checkbox", "switch", "radio-group"],
  },

  skeleton: {
    name: "Skeleton",
    slug: "skeleton",
    description: "A loading placeholder for content. Used to show loading states while data is being fetched.",
    category: "feedback",
    importPath: "@/registry/vut/ui/skeleton",
    installation: "npx shadcn add @vut/design-system/skeleton",
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<div className="flex items-center space-x-4">
  <Skeleton className="h-12 w-12" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
  </div>
</div>` },
      { id: "card", title: "Card Skeleton", code: `<div className="flex flex-col space-y-3">
  <Skeleton className="h-[125px] w-[250px] rounded-none" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
  </div>
</div>` },
    ],
    relatedComponents: ["spinner", "progress"],
  },

  spinner: {
    name: "Spinner",
    slug: "spinner",
    description: "A loading spinner for async operations. Features rotating animation in primary color.",
    category: "feedback",
    importPath: "@/registry/vut/ui/spinner",
    installation: "npx shadcn add @vut/design-system/spinner",
    props: [
      { name: "size", type: "'default' | 'sm' | 'lg'", default: "'default'", description: "The size of the spinner" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Spinner />` },
      { id: "sizes", title: "Sizes", code: `<div className="flex items-center gap-4">
  <Spinner size="sm" />
  <Spinner />
  <Spinner size="lg" />
</div>` },
      { id: "with-button", title: "With Button", code: `<Button disabled>
  <Spinner size="sm" className="mr-2" />
  Loading
</Button>` },
    ],
    relatedComponents: ["skeleton", "progress"],
  },

  pagination: {
    name: "Pagination",
    slug: "pagination",
    description: "Page navigation for large datasets. Features square page buttons and previous/next controls.",
    category: "navigation",
    importPath: "@/registry/vut/ui/pagination",
    installation: "npx shadcn add @vut/design-system/pagination",
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>` },
    ],
    relatedComponents: ["button", "table"],
  },

  breadcrumb: {
    name: "Breadcrumb",
    slug: "breadcrumb",
    description: "Navigation path showing current location within site hierarchy. Features slash or chevron separators.",
    category: "navigation",
    importPath: "@/registry/vut/ui/breadcrumb",
    installation: "npx shadcn add @vut/design-system/breadcrumb",
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/components">Components</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>` },
    ],
    relatedComponents: ["separator", "link"],
  },
}

// Category metadata
export const categoryMeta: Record<string, { name: string; description: string }> = {
  layout: { name: "Layout", description: "Structural elements for page composition" },
  forms: { name: "Forms", description: "Input controls and form elements" },
  overlays: { name: "Overlays", description: "Floating elements and modal dialogs" },
  "data-display": { name: "Data Display", description: "Components for presenting content" },
  feedback: { name: "Feedback", description: "Status indicators and loading states" },
  navigation: { name: "Navigation", description: "Menus and wayfinding components" },
}

// Get all components as array
export function getAllComponents(): ComponentMeta[] {
  return Object.values(componentRegistry)
}

// Get components by category
export function getComponentsByCategory(category: string): ComponentMeta[] {
  return Object.values(componentRegistry).filter((c) => c.category === category)
}

// Get component by slug
export function getComponentBySlug(slug: string): ComponentMeta | undefined {
  return componentRegistry[slug]
}

// Get all component slugs for static generation
export function getAllComponentSlugs(): string[] {
  return Object.keys(componentRegistry)
}
