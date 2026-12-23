"use client"

import React, { useMemo } from "react"
import { endOfMonth, format, parse, startOfMonth } from "date-fns"
import { CalendarDateRangePicker } from "@/components/date-range-picker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import useCustomQueryParams from "@/hooks/use-custom-query-params"
import useQueryParams from "@/hooks/use-query-params"
import { dateFnsFormatStr } from "@/lib/shared-constants"

export default function DashboardFilterByPeriod() {
  const { periodQuery, dateFromQuery, dateToQuery } = useCustomQueryParams()
  const { appendQueries } = useQueryParams()

  const tabDefaultValue = useMemo(() => ({ defaultValue: periodQuery || "all" }), [periodQuery])

  // Start from the dates in the URL, so a saved or shared link keeps its range
  const initialRange = dateFromQuery ? {
    from: parse(dateFromQuery, dateFnsFormatStr, new Date()),
    to: dateToQuery ? parse(dateToQuery, dateFnsFormatStr, new Date()) : undefined,
  } : undefined

  const handleTabClick = (period: string) => {
    appendQueries({
      period,
      dateFrom: period === "custom-date" ? format(startOfMonth(new Date()), dateFnsFormatStr) : "",
      dateTo: period === "custom-date" ? format(endOfMonth(new Date()), dateFnsFormatStr) : ""
    })
  }

  return (
    <Tabs className="flex flex-col gap-2 lg:flex-row" {...tabDefaultValue}>
      {/* filter source - date range picker */}
      <TabsContent value="custom-date" className="flex items-center space-x-2 mt-0">
        <CalendarDateRangePicker initialRange={initialRange} onRangeChange={(date) => {
          appendQueries({
            period: "custom-date",
            dateFrom: date?.from ? format(date?.from, dateFnsFormatStr) : "",
            dateTo: date?.to ? format(date?.to, dateFnsFormatStr) : "",
          })
        }} />
      </TabsContent>

      {/* tab list */}
      <TabsList>
        <TabsTrigger value="all" onClick={() => handleTabClick("all")}>All</TabsTrigger>
        <TabsTrigger value="this-month" onClick={() => handleTabClick("this-month")}>This Month</TabsTrigger>
        <TabsTrigger value="this-year" onClick={() => handleTabClick("this-year")}>This Year</TabsTrigger>
        <TabsTrigger value="custom-date" onClick={() => handleTabClick("custom-date")}>Custom Date</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}