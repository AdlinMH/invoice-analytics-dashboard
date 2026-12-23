"use client"

import { useEffect } from "react"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"
import { Card, CardContent } from "@/components/ui/card"
import { initPiePlot } from "@/lib/utils"
import SimpleShimmer from "@/components/ui/simple-shimmer"

interface DashboardInvoicePiePlotProps {
  data: GET_AnalyticInvoiceRes | null | undefined
  isLoading: boolean
}

export default function DashboardInvoicePiePlot({ data, isLoading }: DashboardInvoicePiePlotProps) {
  useEffect(() => {
    initPiePlot("#dashboard-plot-invoice-pie", data?.plot_pie)
  }, [data])

  return (
    <Card className="relative">
      <SimpleShimmer isLoading={isLoading} />
      <CardContent className="p-4 flex items-center justify-center">
        <svg id="dashboard-plot-invoice-pie" width="500" height="400" viewBox="0 0 500 400" className="max-w-full h-auto"></svg>
      </CardContent>
    </Card>
  )
}