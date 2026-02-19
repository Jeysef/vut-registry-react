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

  container: {
    name: "Container",
    slug: "container",
    description: "A wrapper component that provides consistent max-width and padding. Used as the foundation for page layouts.",
    category: "layout",
    importPath: "@/registry/vut/blocks/container/container",
    installation: "npx shadcn add @vut/design-system/container",
    props: [
      { name: "size", type: "'sm' | 'default' | 'lg' | 'xl' | 'full'", default: "'default'", description: "The container max-width size" },
    ],
    sizes: ["sm", "default", "lg", "xl", "full"],
    examples: [
      { id: "default", title: "Default", code: `<Container>
  <h1>Page Content</h1>
</Container>` },
      { id: "sizes", title: "Sizes", code: `<div className="flex flex-col gap-4">
  <Container size="sm"><h3>Small</h3></Container>
  <Container size="default"><h3>Default</h3></Container>
  <Container size="lg"><h3>Large</h3></Container>
</div>` },
    ],
    relatedComponents: ["grid", "stack", "resizable"],
  },

  grid: {
    name: "Grid",
    slug: "grid",
    description: "CSS Grid-based layout system for creating complex page structures with responsive columns and gaps.",
    category: "layout",
    importPath: "@/registry/vut/ui/grid",
    installation: "npx shadcn add @vut/design-system/grid",
    props: [
      { name: "cols", type: "number | { base?: number; sm?: number; md?: number; lg?: number }", default: "1", description: "Number of columns" },
      { name: "gap", type: "number | { base?: number; sm?: number; md?: number; lg?: number }", default: "4", description: "Gap between grid items" },
    ],
    examples: [
      { id: "default", title: "Default Grid", code: `<Grid cols={3} gap={4}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Grid>` },
      { id: "responsive", title: "Responsive", code: `<Grid cols={{ base: 1, md: 2, lg: 3 }} gap={6}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Grid>` },
    ],
    relatedComponents: ["stack", "container", "resizable"],
  },

  stack: {
    name: "Stack",
    slug: "stack",
    description: "Vertical and horizontal stack layouts with consistent spacing. A flexbox-based layout primitive.",
    category: "layout",
    importPath: "@/registry/vut/ui/stack",
    installation: "npx shadcn add @vut/design-system/stack",
    props: [
      { name: "direction", type: "'horizontal' | 'vertical'", default: "'vertical'", description: "Stack direction" },
      { name: "gap", type: "number", default: "4", description: "Gap between items" },
      { name: "align", type: "'start' | 'center' | 'end' | 'stretch'", default: "'stretch'", description: "Alignment" },
    ],
    examples: [
      { id: "vertical", title: "Vertical Stack", code: `<Stack direction="vertical" gap={4}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Stack>` },
      { id: "horizontal", title: "Horizontal Stack", code: `<Stack direction="horizontal" gap={4}>
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</Stack>` },
    ],
    relatedComponents: ["grid", "container", "separator"],
  },

  splitter: {
    name: "Splitter",
    slug: "splitter",
    description: "Resizable panel layouts for split-view interfaces. Allows users to adjust panel sizes by dragging.",
    category: "layout",
    importPath: "@/registry/vut/ui/splitter",
    installation: "npx shadcn add @vut/design-system/splitter",
    dependencies: ["@base-ui/react"],
    props: [
      { name: "direction", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Split direction" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<SplitterPanelGroup direction="horizontal">
  <SplitterPanel initialSize={30}>
    <div>Left Panel</div>
  </SplitterPanel>
  <SplitterHandle />
  <SplitterPanel initialSize={70}>
    <div>Right Panel</div>
  </SplitterPanel>
</SplitterPanelGroup>` },
    ],
    relatedComponents: ["resizable", "grid", "stack"],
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

  alertDialog: {
    name: "Alert Dialog",
    slug: "alert-dialog",
    description: "A modal dialog that interrupts the user to confirm an action. Used for destructive actions and critical confirmations.",
    category: "overlays",
    importPath: "@/registry/vut/ui/alert-dialog",
    installation: "npx shadcn add @vut/design-system/alert-dialog",
    dependencies: ["@base-ui/react"],
    props: [
      { name: "open", type: "boolean", description: "Whether the dialog is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
      { name: "size", type: "'default' | 'sm'", default: "'default'", description: "The size of the dialog" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Account</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>` },
    ],
    relatedComponents: ["dialog", "confirm-dialog"],
  },

  aspectRatio: {
    name: "Aspect Ratio",
    slug: "aspect-ratio",
    description: "A container component that maintains a specific aspect ratio for its content. Useful for responsive images and videos.",
    category: "layout",
    importPath: "@/registry/vut/ui/aspect-ratio",
    installation: "npx shadcn add @vut/design-system/aspect-ratio",
    props: [
      { name: "ratio", type: "number", description: "The aspect ratio to maintain (width/height)" },
    ],
    examples: [
      { id: "default", title: "16:9", code: `<AspectRatio ratio={16/9}>
  <img src="..." alt="16:9 aspect ratio" />
</AspectRatio>` },
      { id: "square", title: "Square (1:1)", code: `<AspectRatio ratio={1}>
  <img src="..." alt="1:1 aspect ratio" />
</AspectRatio>` },
    ],
    relatedComponents: ["image", "card"],
  },

  buttonGroup: {
    name: "Button Group",
    slug: "button-group",
    description: "A group of buttons that share styling and can be oriented horizontally or vertically.",
    category: "forms",
    importPath: "@/registry/vut/ui/button-group",
    installation: "npx shadcn add @vut/design-system/button-group",
    dependencies: ["class-variance-authority", "@base-ui/react"],
    props: [
      { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "The orientation of the button group" },
    ],
    variants: ["horizontal", "vertical"],
    examples: [
      { id: "horizontal", title: "Horizontal", code: `<ButtonGroup orientation="horizontal">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>` },
      { id: "vertical", title: "Vertical", code: `<ButtonGroup orientation="vertical">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>` },
    ],
    relatedComponents: ["button", "separator"],
  },

  calendar: {
    name: "Calendar",
    slug: "calendar",
    description: "A date picker component for selecting dates from a calendar view. Supports range selection and multiple locales.",
    category: "forms",
    importPath: "@/registry/vut/ui/calendar",
    installation: "npx shadcn add @vut/design-system/calendar",
    dependencies: ["react-day-picker"],
    props: [
      { name: "mode", type: "'single' | 'multiple' | 'range'", description: "The selection mode" },
      { name: "selected", type: "Date | Date[] | DateRange", description: "The selected date(s)" },
      { name: "onSelect", type: "(date: Date | Date[] | DateRange) => void", description: "Callback when date is selected" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Calendar mode="single" onSelect={date => console.log(date)} />` },
      { id: "range", title: "Range Selection", code: `<Calendar mode="range" onSelect={range => console.log(range)} />` },
    ],
    relatedComponents: ["date-picker", "input"],
  },

  carousel: {
    name: "Carousel",
    slug: "carousel",
    description: "A scrollable carousel component for displaying a series of content. Supports autoplay, loops, and navigation controls.",
    category: "data-display",
    importPath: "@/registry/vut/ui/carousel",
    installation: "npx shadcn add @vut/design-system/carousel",
    dependencies: ["embla-carousel-react"],
    props: [
      { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "The carousel orientation" },
      { name: "opts", type: "object", description: "Embla carousel options" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Carousel>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
    <CarouselItem>Slide 3</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>` },
    ],
    relatedComponents: ["slider", "tabs"],
  },

  chart: {
    name: "Chart",
    slug: "chart",
    description: "A chart component wrapper using Recharts for data visualization. Supports line, bar, area, and pie charts.",
    category: "data-display",
    importPath: "@/registry/vut/ui/chart",
    installation: "npx shadcn add @vut/design-system/chart",
    dependencies: ["recharts"],
    props: [
      { name: "config", type: "ChartConfig", description: "Configuration for chart colors and labels" },
    ],
    examples: [
      { id: "line", title: "Line Chart", code: `<ChartContainer config={chartConfig}>
  <LineChart data={data}>
    <Line dataKey="value" />
  </LineChart>
</ChartContainer>` },
    ],
    relatedComponents: ["table", "badge"],
  },

  collapsible: {
    name: "Collapsible",
    slug: "collapsible",
    description: "A component that can expand or collapse to reveal or hide content.",
    category: "navigation",
    importPath: "@/registry/vut/ui/collapsible",
    installation: "npx shadcn add @vut/design-system/collapsible",
    dependencies: ["@base-ui/react"],
    props: [
      { name: "open", type: "boolean", description: "Whether the collapsible is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Collapsible open={isOpen} onOpenChange={setIsOpen}>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>
    <p>Hidden content</p>
  </CollapsibleContent>
</Collapsible>` },
    ],
    relatedComponents: ["accordion", "accordion"],
  },

  combobox: {
    name: "Combobox",
    slug: "combobox",
    description: "A dropdown component with search and multi-select capabilities. Features chip display for selected items.",
    category: "forms",
    importPath: "@/registry/vut/ui/combobox",
    installation: "npx shadcn add @vut/design-system/combobox",
    dependencies: ["@base-ui/react", "input-group"],
    props: [
      { name: "value", type: "string | string[]", description: "The selected value(s)" },
      { name: "onValueChange", type: "(value: string | string[]) => void", description: "Callback when value changes" },
      { name: "multiple", type: "boolean", default: "false", description: "Allow multiple selections" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Combobox>
  <ComboboxTrigger>
    <ComboboxInput placeholder="Select..." />
  </ComboboxTrigger>
  <ComboboxContent>
    <ComboboxItem value="apple">Apple</ComboboxItem>
    <ComboboxItem value="banana">Banana</ComboboxItem>
  </ComboboxContent>
</Combobox>` },
    ],
    relatedComponents: ["select", "input-group"],
  },

  command: {
    name: "Command",
    slug: "command",
    description: "A command palette component for searching and executing commands. Features keyboard navigation and grouping.",
    category: "forms",
    importPath: "@/registry/vut/ui/command",
    installation: "npx shadcn add @vut/design-system/command",
    dependencies: ["cmdk", "input-group", "dialog"],
    props: [
      { name: "value", type: "string", description: "The current search value" },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback when value changes" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandGroup heading="Actions">
      <CommandItem>New File</CommandItem>
      <CommandItem>Open File</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>` },
    ],
    relatedComponents: ["dialog", "input-group"],
  },

  contextMenu: {
    name: "Context Menu",
    slug: "context-menu",
    description: "A menu that appears on right-click. Used for contextual actions and options.",
    category: "overlays",
    importPath: "@/registry/vut/ui/context-menu",
    installation: "npx shadcn add @vut/design-system/context-menu",
    dependencies: ["@base-ui/react"],
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<ContextMenu>
  <ContextMenuTrigger>Right click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Profile</ContextMenuItem>
    <ContextMenuItem>Settings</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>` },
    ],
    relatedComponents: ["dropdown-menu", "menu"],
  },

  direction: {
    name: "Direction",
    slug: "direction",
    description: "A context provider for managing text direction (LTR/RTL) in components.",
    category: "layout",
    importPath: "@/registry/vut/ui/direction",
    installation: "npx shadcn add @vut/design-system/direction",
    dependencies: ["@base-ui/react"],
    props: [
      { name: "direction", type: "'ltr' | 'rtl'", default: "'ltr'", description: "The text direction" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<DirectionProvider direction="ltr">
  <App />
</DirectionProvider>` },
    ],
    relatedComponents: [],
  },

  drawer: {
    name: "Drawer",
    slug: "drawer",
    description: "A slide-out panel that can appear from any edge of the screen. Used for navigation and detailed content.",
    category: "overlays",
    importPath: "@/registry/vut/ui/drawer",
    installation: "npx shadcn add @vut/design-system/drawer",
    dependencies: ["vaul"],
    props: [
      { name: "open", type: "boolean", description: "Whether the drawer is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
      { name: "direction", type: "'top' | 'bottom' | 'left' | 'right'", default: "'right'", description: "The drawer slide direction" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Drawer open={isOpen} onOpenChange={setIsOpen}>
  <DrawerTrigger>Open</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Drawer Title</DrawerTitle>
    </DrawerHeader>
    <DrawerFooter>
      <Button>Submit</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>` },
    ],
    relatedComponents: ["sheet", "dialog"],
  },

  empty: {
    name: "Empty",
    slug: "empty",
    description: "A placeholder component for displaying when no content is available. Features icon, title, and description slots.",
    category: "feedback",
    importPath: "@/registry/vut/ui/empty",
    installation: "npx shadcn add @vut/design-system/empty",
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<Empty>
  <EmptyMedia variant="icon">
    <InboxIcon />
  </EmptyMedia>
  <EmptyTitle>No results found</EmptyTitle>
  <EmptyDescription>Try adjusting your search</EmptyDescription>
</Empty>` },
    ],
    relatedComponents: ["spinner", "skeleton"],
  },

  field: {
    name: "Field",
    slug: "field",
    description: "A form field wrapper that provides consistent layout for labels, inputs, descriptions, and error messages.",
    category: "forms",
    importPath: "@/registry/vut/ui/field",
    installation: "npx shadcn add @vut/design-system/field",
    props: [
      { name: "orientation", type: "'vertical' | 'horizontal' | 'responsive'", default: "'vertical'", description: "The field layout orientation" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Field orientation="vertical">
  <FieldLabel>Email</FieldLabel>
  <Input type="email" />
  <FieldDescription>We'll never share your email.</FieldDescription>
</Field>` },
    ],
    relatedComponents: ["input", "label", "form"],
  },

  hoverCard: {
    name: "Hover Card",
    slug: "hover-card",
    description: "A card that appears on hover to reveal additional information. Used for previews and contextual help.",
    category: "overlays",
    importPath: "@/registry/vut/ui/hover-card",
    installation: "npx shadcn add @vut/design-system/hover-card",
    dependencies: ["@base-ui/react"],
    props: [
      { name: "open", type: "boolean", description: "Whether the card is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="link">@username</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    <p>User profile information here</p>
  </HoverCardContent>
</HoverCard>` },
    ],
    relatedComponents: ["tooltip", "popover"],
  },

  inputGroup: {
    name: "Input Group",
    slug: "input-group",
    description: "A wrapper for combining inputs with addons like icons, buttons, and text labels.",
    category: "forms",
    importPath: "@/registry/vut/ui/input-group",
    installation: "npx shadcn add @vut/design-system/input-group",
    props: [],
    examples: [
      { id: "default", title: "With Icon", code: `<InputGroup>
  <InputGroupAddon>@</InputGroupAddon>
  <InputGroupInput placeholder="username" />
  <InputGroupAddon>.com</InputGroupAddon>
</InputGroup>` },
      { id: "button", title: "With Button", code: `<InputGroup>
  <InputGroupInput placeholder="Search" />
  <InputGroupButton>Search</InputGroupButton>
</InputGroup>` },
    ],
    relatedComponents: ["input", "button"],
  },

  inputOtp: {
    name: "Input OTP",
    slug: "input-otp",
    description: "A one-time password input component with separate slots for each digit.",
    category: "forms",
    importPath: "@/registry/vut/ui/input-otp",
    installation: "npx shadcn add @vut/design-system/input-otp",
    dependencies: ["input-otp"],
    props: [
      { name: "maxLength", type: "number", default: "6", description: "Maximum number of digits" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>` },
    ],
    relatedComponents: ["input", "pin-input"],
  },

  item: {
    name: "Item",
    slug: "item",
    description: "A flexible list item component with slots for media, content, and actions. Used in lists and feeds.",
    category: "data-display",
    importPath: "@/registry/vut/ui/item",
    installation: "npx shadcn add @vut/design-system/item",
    dependencies: ["@base-ui/react", "class-variance-authority"],
    props: [
      { name: "variant", type: "'default' | 'outline' | 'muted'", default: "'default'", description: "The visual style" },
      { name: "size", type: "'default' | 'sm' | 'xs'", default: "'default'", description: "The size of the item" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Item>
  <ItemMedia variant="image">
    <img src="..." alt="" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Title</ItemTitle>
    <ItemDescription>Description text</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button size="sm">Action</Button>
  </ItemActions>
</Item>` },
    ],
    relatedComponents: ["card", "list"],
  },

  kbd: {
    name: "Keyboard Key",
    slug: "kbd",
    description: "A component for displaying keyboard keys and shortcuts. Used for documentation and UI hints.",
    category: "data-display",
    importPath: "@/registry/vut/ui/kbd",
    installation: "npx shadcn add @vut/design-system/kbd",
    props: [],
    examples: [
      { id: "default", title: "Single Key", code: `<kbd>Ctrl</kbd>` },
      { id: "group", title: "Shortcut", code: `<KbdGroup>
  <kbd>Ctrl</kbd>
  <kbd>C</kbd>
</KbdGroup>` },
    ],
    relatedComponents: ["button", "tooltip"],
  },

  logo: {
    name: "Logo",
    slug: "logo",
    description: "A configurable logo component that supports multiple faculties with their specific branding.",
    category: "data-display",
    importPath: "@/registry/vut/ui/logo",
    installation: "npx shadcn add @vut/design-system/logo",
    props: [
      { name: "faculty", type: "FacultyId", default: "'vut'", description: "The faculty identifier" },
      { name: "size", type: "'sm' | 'default' | 'lg'", default: "'default'", description: "The logo size" },
      { name: "showName", type: "boolean", default: "false", description: "Show faculty name below logo" },
    ],
    sizes: ["sm", "default", "lg"],
    examples: [
      { id: "default", title: "Default", code: `<Logo />` },
      { id: "with-name", title: "With Name", code: `<Logo showName />` },
    ],
    relatedComponents: ["header", "footer"],
  },

  menubar: {
    name: "Menu Bar",
    slug: "menubar",
    description: "A horizontal menu bar component for desktop applications. Supports nested menus and keyboard navigation.",
    category: "navigation",
    importPath: "@/registry/vut/ui/menubar",
    installation: "npx shadcn add @vut/design-system/menubar",
    dependencies: ["@base-ui/react", "dropdown-menu"],
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New</MenubarItem>
      <MenubarItem>Open</MenubarItem>
      <MenubarSeparator />
      <MenubarItem>Exit</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>` },
    ],
    relatedComponents: ["dropdown-menu", "context-menu"],
  },

  nativeSelect: {
    name: "Native Select",
    slug: "native-select",
    description: "A native HTML select element wrapper with consistent styling across browsers.",
    category: "forms",
    importPath: "@/registry/vut/ui/native-select",
    installation: "npx shadcn add @vut/design-system/native-select",
    props: [
      { name: "size", type: "'sm' | 'default'", default: "'default'", description: "The size of the select" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<NativeSelect>
  <NativeSelectOption value="apple">Apple</NativeSelectOption>
  <NativeSelectOption value="banana">Banana</NativeSelectOption>
</NativeSelect>` },
    ],
    relatedComponents: ["select", "input"],
  },

  navigationMenu: {
    name: "Navigation Menu",
    slug: "navigation-menu",
    description: "A comprehensive navigation component with dropdown menus and animated transitions.",
    category: "navigation",
    importPath: "@/registry/vut/ui/navigation-menu",
    installation: "npx shadcn add @vut/design-system/navigation-menu",
    dependencies: ["@base-ui/react", "class-variance-authority"],
    props: [
      { name: "align", type: "'start' | 'center' | 'end'", default: "'start'", description: "Menu alignment" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink>Link</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>` },
    ],
    relatedComponents: ["menubar", "tabs"],
  },

  resizable: {
    name: "Resizable",
    slug: "resizable",
    description: "A panel component that can be resized by dragging handles. Used for split views and adjustable layouts.",
    category: "layout",
    importPath: "@/registry/vut/ui/resizable",
    installation: "npx shadcn add @vut/design-system/resizable",
    dependencies: ["react-resizable-panels"],
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<ResizablePanelGroup direction="horizontal">
  <ResizablePanel initialSize={20}>
    <div>Sidebar</div>
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel initialSize={80}>
    <div>Content</div>
  </ResizablePanel>
</ResizablePanelGroup>` },
    ],
    relatedComponents: ["split-pane", "panel"],
  },

  scrollArea: {
    name: "Scroll Area",
    slug: "scroll-area",
    description: "A container with custom scrollbar styling. Provides a consistent scroll experience across browsers.",
    category: "layout",
    importPath: "@/registry/vut/ui/scroll-area",
    installation: "npx shadcn add @vut/design-system/scroll-area",
    dependencies: ["@base-ui/react"],
    props: [],
    examples: [
      { id: "default", title: "Default", code: `<ScrollArea className="h-[200px]">
  <div>Long content...</div>
</ScrollArea>` },
    ],
    relatedComponents: ["card", "dialog"],
  },

  sheet: {
    name: "Sheet",
    slug: "sheet",
    description: "A slide-out panel that appears from the side of the screen. Used for mobile navigation and forms.",
    category: "overlays",
    importPath: "@/registry/vut/ui/sheet",
    installation: "npx shadcn add @vut/design-system/sheet",
    dependencies: ["@base-ui/react"],
    props: [
      { name: "open", type: "boolean", description: "Whether the sheet is open" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback when open state changes" },
      { name: "side", type: "'top' | 'right' | 'bottom' | 'left'", default: "'right'", description: "The sheet position" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Sheet Title</SheetTitle>
      <SheetDescription>Description</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>` },
    ],
    relatedComponents: ["drawer", "dialog"],
  },

  sidebar: {
    name: "Sidebar",
    slug: "sidebar",
    description: "A collapsible sidebar navigation component with mobile support and state persistence.",
    category: "layout",
    importPath: "@/registry/vut/ui/sidebar",
    installation: "npx shadcn add @vut/design-system/sidebar",
    dependencies: ["@base-ui/react", "class-variance-authority", "sheet"],
    props: [
      { name: "side", type: "'left' | 'right'", default: "'left'", description: "Sidebar position" },
      { name: "variant", type: "'sidebar' | 'floating' | 'inset'", default: "'sidebar'", description: "Visual variant" },
      { name: "collapsible", type: "'offcanvas' | 'icon' | 'none'", default: "'offcanvas'", description: "Collapsible behavior" },
    ],
    examples: [
      { id: "default", title: "Default", code: `<SidebarProvider>
  <Sidebar>
    <SidebarHeader>Title</SidebarHeader>
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>Link</SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>` },
    ],
    relatedComponents: ["navigation-menu", "sheet"],
  },

  sonner: {
    name: "Sonner (Toast)",
    slug: "sonner",
    description: "A toast notification component for displaying transient messages. Features various types and auto-dismiss.",
    category: "feedback",
    importPath: "@/registry/vut/ui/sonner",
    installation: "npx shadcn add @vut/design-system/sonner",
    dependencies: ["sonner", "next-themes"],
    props: [],
    examples: [
      { id: "default", title: "Basic Toast", code: `<Toaster />
<button onClick={() => toast("Event created")}>
  Show Toast
</button>` },
      { id: "types", title: "Types", code: `<>
  <toast.success("Success!") />
  <toast.error("Error!") />
  <toast.warning("Warning!") />
  <toast.info("Info!") />
</>` },
    ],
    relatedComponents: ["alert", "toast"],
  },

  toggle: {
    name: "Toggle",
    slug: "toggle",
    description: "A two-state button component that can be pressed or unpressed. Used for boolean settings.",
    category: "forms",
    importPath: "@/registry/vut/ui/toggle",
    installation: "npx shadcn add @vut/design-system/toggle",
    dependencies: ["@base-ui/react", "class-variance-authority"],
    props: [
      { name: "pressed", type: "boolean", description: "Whether the toggle is pressed" },
      { name: "onPressedChange", type: "(pressed: boolean) => void", description: "Callback when pressed state changes" },
      { name: "variant", type: "'default' | 'outline'", default: "'default'", description: "The visual style" },
      { name: "size", type: "'default' | 'sm' | 'lg'", default: "'default'", description: "The size" },
    ],
    variants: ["default", "outline"],
    sizes: ["default", "sm", "lg"],
    examples: [
      { id: "default", title: "Default", code: `<Toggle>Bold</Toggle>` },
      { id: "outline", title: "Outline", code: `<Toggle variant="outline">Italic</Toggle>` },
    ],
    relatedComponents: ["toggle-group", "switch"],
  },

  toggleGroup: {
    name: "Toggle Group",
    slug: "toggle-group",
    description: "A group of toggle buttons where only one (or none) can be selected. Used for exclusive options.",
    category: "forms",
    importPath: "@/registry/vut/ui/toggle-group",
    installation: "npx shadcn add @vut/design-system/toggle-group",
    dependencies: ["@base-ui/react", "toggle"],
    props: [
      { name: "value", type: "string", description: "The selected value" },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback when value changes" },
      { name: "type", type: "'single' | 'multiple'", default: "'single'", description: "Selection type" },
    ],
    examples: [
      { id: "single", title: "Single Select", code: `<ToggleGroup type="single" value={alignment} onValueChange={setAlignment}>
  <ToggleGroupItem value="left">Left</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="right">Right</ToggleGroupItem>
</ToggleGroup>` },
    ],
    relatedComponents: ["toggle", "button-group"],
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
