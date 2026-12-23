"use client"

import { useEffect } from "react"

import { GET_AnalyticProjectRes } from "@/endpoints/analytic-project"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import useWindowSize from "@/hooks/use-window-size"
import { initBarPlot } from "@/lib/utils"
import SimpleShimmer from "@/components/ui/simple-shimmer"

interface DashboardBarPlotProps {
  data: GET_AnalyticProjectRes | null | undefined
  isLoading: boolean
}

export default function DashboardProjectBarPlot({ data, isLoading }: DashboardBarPlotProps) {

  const { windowSize } = useWindowSize()

  useEffect(() => {
    initBarPlot("dashboard-project-barplot", "project-barplot-wrapper", data?.plot_project_bar)
  }, [data, windowSize.width])

  return (
    <Card className="relative">
      <SimpleShimmer isLoading={isLoading} />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-normal font-medium">Project Invoices</CardTitle>
      </CardHeader>
      <CardContent className="p-4 flex items-center justify-center">
        <div id="project-barplot-wrapper" className="relative">
          <svg id="dashboard-project-barplot" width={(windowSize.width || 600) - 100} height="400"></svg>
        </div>
      </CardContent>
    </Card>
  )
}