"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

function Row({ title, desc, defaultChecked = false }: { title: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  )
}

export default function SettingsNotificationPage() {
  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <div className="flex items-center justify-between border-b px-4 md:px-6 py-3">
          <div>
            <div className="text-sm font-semibold">Notification</div>
            <div className="text-xs text-muted-foreground">Tailoring Alerts to your needs customizing setting</div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="rounded-full bg-transparent">
              Cancel
            </Button>
            <Button className="rounded-full">Save</Button>
          </div>
        </div>

        <div className="px-4 md:px-6">
          <Row
            title="Reminders and Events"
            desc="Receive push notification whenever your organization requires your attentions"
            defaultChecked
          />
          <Row
            title="Promotions and Offers"
            desc="Receive push notification whenever your organization requires your attentions"
          />
          <Row
            title="Email Notifications"
            desc="Receive push notification whenever your organization requires your attentions"
          />
          <Row
            title="SMS Notifications"
            desc="Receive push notification whenever your organization requires your attentions"
            defaultChecked
          />
        </div>
      </Card>

      <Card className="rounded-2xl">
        <div className="px-4 md:px-6 py-3">
          <Row
            title="Mobile Push Notifications"
            desc="Receive push notification whenever your organization requires your attentions"
            defaultChecked
          />
          <Row
            title="Desktop Notifications"
            desc="Receive push notification whenever your organization requires your attentions"
          />
        </div>
      </Card>
    </div>
  )
}
