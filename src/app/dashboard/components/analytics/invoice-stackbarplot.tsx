"use client"

import { useEffect } from "react"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"
import { Card, CardContent } from "@/components/ui/card"
import { initStackBarPlot } from "@/lib/utils"
import SimpleShimmer from "@/components/ui/simple-shimmer"

interface DashboardStackBarPlotProps {
  data: GET_AnalyticInvoiceRes | null | undefined
  isLoading: boolean
}

export default function DashboardInvoiceStackBarPlot({ data, isLoading }: DashboardStackBarPlotProps) {
  useEffect(() => {
    initStackBarPlot("dashboard-invoice-stackbarplot", "invoice-stackbarplot-wrapper", data?.plot_stackbar)
  }, [data])

  return (
    <Card className="relative">
      <SimpleShimmer isLoading={isLoading} />
      <CardContent className="p-4 flex items-center justify-center">
        <div id="invoice-stackbarplot-wrapper" className="relative">
          <svg id="dashboard-invoice-stackbarplot" width="300" height="400" viewBox="0 0 300 400" className="max-w-full h-auto"></svg>
        </div>
      </CardContent>
    </Card>
  )
}