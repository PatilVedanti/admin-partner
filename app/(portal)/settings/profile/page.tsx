"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsProfilePage() {
  return (
    <Card className="rounded-2xl">
      <div className="flex items-center justify-between border-b px-4 md:px-6 py-3">
        <div>
          <div className="text-sm font-semibold">Profile</div>
          <div className="text-xs text-muted-foreground">Update your photo & personal details here…</div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-full bg-transparent">
            Cancel
          </Button>
          <Button className="rounded-full">Save</Button>
        </div>
      </div>

      <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Full Name*" placeholder="Full name" />
          <Field label="Phone Number*" placeholder="+91 xxxxxxxx" />
          <Field label="Address*" placeholder="Street, City" className="md:col-span-2" />
          <Field label="Title*" placeholder="Your title" />
          <Field label="Email Address*" placeholder="you@example.com" />
          <Field label="Bio*" placeholder="Short bio" className="md:col-span-2" />
        </div>

        <div className="rounded-2xl border p-5 space-y-5">
          <div className="text-lg font-semibold text-center">Profile Picture</div>
          <div className="flex items-center justify-center">
            <Image
              src="/images/avatar.jpg"
              alt="Avatar"
              width={96}
              height={96}
              className="rounded-full h-24 w-24 object-cover"
            />
          </div>
          <div className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
            Drag a photo here
            <div className="text-xs">OR</div>
            <Button size="sm" className="mt-2 rounded-full">
              Upload photo
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

function Field({
  label,
  placeholder,
  className = "",
}: {
  label: string
  placeholder?: string
  className?: string
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Label>{label}</Label>
      <Input placeholder={placeholder} />
    </div>
  )
}
