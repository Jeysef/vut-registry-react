import { Alert, AlertDescription, AlertTitle } from "@/registry/vut/ui/alert"

export default function AlertDefault() {
  return (
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
  )
}
