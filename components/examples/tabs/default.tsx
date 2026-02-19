import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/vut/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/vut/ui/card"

export default function TabsDefault() {
  return (
    <Tabs defaultValue="account" className="w-[400px]">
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
    </Tabs>
  )
}
