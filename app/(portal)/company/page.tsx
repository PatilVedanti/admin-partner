"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/search-input"

export default function CompanyPage() {
  return (
    <div className="space-y-8">
      <SearchInput />
      <Card className="rounded-3xl">
        <CardHeader>
          <CardTitle>Company Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Field label="Company Name" placeholder="ABC Pvt Ltd" />
          <Field label="Business Address" placeholder="123 Main Street, City" />
          <Field label="Business Email" placeholder="contact@abc.com" />
          <Field label="Business Phone" placeholder="+91 9000000000" />
          <Field label="Business Type" placeholder="Retail" />
          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Name" placeholder="Name" />
            <Field label="Email" placeholder="Email" />
            <Field label="Phone Number" placeholder="Number" />
          </div>
          <div className="flex justify-end">
            <Button className="rounded-full">Update</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Field({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input placeholder={placeholder} />
    </div>
  )
}
