"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SearchInput } from "@/components/search-input"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const data = [
  { name: "01", uv: 46, pv: 44 },
  { name: "02", uv: 48, pv: 45 },
  { name: "09", uv: 45, pv: 46 },
  { name: "13", uv: 49, pv: 47 },
  { name: "17", uv: 46, pv: 48 },
  { name: "21", uv: 50, pv: 46 },
  { name: "26", uv: 47, pv: 45 },
  { name: "31", uv: 49, pv: 46 },
]

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

export default function ReportsPage() {
  const currentMonth = new Date().getMonth()
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 flex gap-4">
          <SearchInput className="flex-1" />
          <select 
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-transparent"
            defaultValue={currentMonth}
          >
            {months.map((month, index) => (
              <option key={month} value={index}>
                {month}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <Button asChild className="bg-(--color-primary) text-(--color-primary-foreground) shadow">
            <a href="/products/new">Add New Products</a>
          </Button>
          <Button asChild variant="outline" className="border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary) hover:text-(--color-primary-foreground)">
            <a href="/partners/new">Add New Partner</a>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <StatCard title="Total Sales" value="100" color="#34D399" />
        <StatCard title="Total Order" value="120" color="#818CF8" />
        <StatCard title="Revenue" value="1100" color="#FACC15" />
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm flex items-center justify-between">
              <div>
                <div className="text-muted-foreground">This Month</div>
                <div className="font-semibold">$ 86,589</div>
              </div>
              <div className="text-right">
                <div className="text-muted-foreground">Last Month</div>
                <div className="font-semibold">$ 73,683</div>
              </div>
            </div>
            <div className="mt-4 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    labelFormatter={(label) => `Day ${label}`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="uv" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: '#8b5cf6' }}
                    name="Revenue"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center mt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-3 h-3 rounded-full bg-[#8b5cf6]"></div>
                <span>Daily Revenue</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <OrdersTable className="lg:col-span-2" />
      </div>
    </div>
  )
}

function StatCard({ title, value, color }: { title: string; value: string; color: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-24">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="uv" 
                stroke={color} 
                fill={`url(#gradient-${color})`}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}

function OrdersTable({ className = "" }: { className?: string }) {
  const rows = [
    ["#12053", "T-Shirt", "Fashion", "05 Oct", "$699", "Deliver"],
    ["#14523", "Shoes", "Testoo", "06 Oct", "$859", "Pending"],
    ["#13832", "Laptop", "Laptop", "06 Oct", "$699", "Cancel"],
    ["#19490", "Cookbook", "Carbon", "08 Oct", "$899", "Quality"],
  ]
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-base">Recent Orders</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-muted-foreground">
            <tr className="[&>th]:text-left [&>th]:font-medium [&>th]:py-2">
              <th>Order ID</th>
              <th>Product</th>
              <th>Category</th>
              <th>Sale date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody className="[&>tr>td]:py-2">
            {rows.map((r, i) => (
              <tr key={i} className="border-b last:border-none">
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}