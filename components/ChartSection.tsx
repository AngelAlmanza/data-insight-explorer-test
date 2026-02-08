"use client"

import { TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { useFilteredDataStore } from "@/store/filteredDataStore"
import { useFilterStore } from "@/store/filtersStore"
import { useMemo } from "react"

export const ChartSection = () => {
  const { filteredSales } = useFilteredDataStore()
  const { timePeriod } = useFilterStore()

  const salesTrend = useMemo(() => {
    const grouped: Record<string, number> = {}

    filteredSales.forEach((sale) => {
      const dateKey = sale.date.split("T")[0] // YYYY-MM-DD
      grouped[dateKey] = (grouped[dateKey] || 0) + sale.totalPrice
    })

    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([dateKey, amount]) => ({
        date: new Date(dateKey + "T00:00:00").toLocaleDateString("es-MX", {
          month: "short",
          day: "numeric",
        }),
        amount,
      }))
  }, [filteredSales])

  const periodLabel = timePeriod === "7d" ? "7" : timePeriod === "30d" ? "30" : "90"

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-slate-600" />
          Tendencia de Ventas — Ultimos {periodLabel} días
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="date"
                stroke="#64748b"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                fontSize={12}
                tickLine={false}
                tickFormatter={(value) => `$${Number(value).toLocaleString()}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                formatter={(value) => [
                  `$${Number(value).toLocaleString()}`,
                  "Ventas",
                ]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="amount"
                name="Monto de Ventas"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: "#3b82f6", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
