"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SettingsGeneralPage() {
  return (
    <Card className="rounded-2xl">
      <div className="flex items-center justify-between border-b px-4 md:px-6 py-3">
        <div>
          <div className="text-sm font-semibold">General Details</div>
          <div className="text-xs text-muted-foreground">
            Comprehensive Overview Of Core Configuration and General Setting
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-full bg-transparent">
            Cancel
          </Button>
          <Button className="rounded-full">Save</Button>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Email Address*</Label>
            <Input placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <Label>Change the colors that appear in dashboard*</Label>
            <Select defaultValue="dark">
              <SelectTrigger>
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Country*</Label>
            <Input placeholder="Country" />
          </div>
          <div className="space-y-2">
            <Label>Language*</Label>
            <Input placeholder="Language" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label>Bio*</Label>
            <Input placeholder="Short bio" />
          </div>
        </div>
      </div>
    </Card>
  )
}
