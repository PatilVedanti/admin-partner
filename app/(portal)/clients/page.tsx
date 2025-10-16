import { Card, CardContent } from "@/components/ui/card"
import { SearchInput } from "@/components/search-input"
import { Button } from "@/components/ui/button"

export default function ClientsPage() {
  const rows = [
    ["#12053", "T-Shirt", "Fashion", "05 Oct", "699", "Deliver"],
    ["#14523", "Shoes", "Testoo", "06 Oct", "859", "Pending"],
    ["#13832", "Laptop", "Laptop", "06 Oct", "699", "Cancel"],
    ["#19490", "Cookbook", "Carbon", "08 Oct", "899", "Qualily"],
  ]
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <SearchInput className="flex-1" />
        <Button asChild className="bg-(--color-primary) text-(--color-primary-foreground) shadow">
          <a href="/products/new">Add New Products</a>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-muted-foreground">
              <tr className="[&>th]:text-left [&>th]:font-medium">
                <th className="p-5">Order ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Sale data</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t">
                  {r.map((c, j) => (
                    <td key={j} className="p-5">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
