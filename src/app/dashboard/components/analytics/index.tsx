"use client"

import { useGetAnalyticInvoiceQuery } from "@/endpoints/analytic-invoice"
import useCustomQueryParams from "@/hooks/use-custom-query-params"

import DashboardInvoiceCardtron from "./invoice-cardtron"
import DashboardInvoicePiePlot from "./invoice-pieplot"
import DashboardInvoiceStackBarPlot from "./invoice-stackbarplot"
import DashboardProjectCardtron from "./project-cardtron"
import { useGetAnalyticProjectQuery } from "@/endpoints/analytic-project"
import DashboardProjectBarPlot from "./project-barplot"
import DashboardBudgetCodeBarPlot from "./budgetcode-barplot"

export default function DashboardAnalytics() {
  const { periodQuery, dateFromQuery, dateToQuery } = useCustomQueryParams()

  const {
    data: { data: invoiceData, /* success, msg, */ },
    isPending: invoiceIsPending,
    isFetching: invoiceIsFetching,
  } = useGetAnalyticInvoiceQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  const {
    data: { data: projectData, /* success, msg, */ },
    isPending: projectIsPending,
    isFetching: projectIsFetching,
  } = useGetAnalyticProjectQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  if (projectData === null) {
    return (
      <div className="flex flex-col items-center justify-center">
        <div className="text-normal mt-8">No analytic data available</div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:col-span-3">
        <DashboardInvoiceCardtron data={invoiceData} isLoading={invoiceIsPending || invoiceIsFetching} />

        <div className="lg:row-span-3">
          <DashboardInvoiceStackBarPlot data={invoiceData} isLoading={invoiceIsPending || invoiceIsFetching} />
        </div>

        <div className="lg:row-span-3 lg:col-span-2">
          <DashboardInvoicePiePlot data={invoiceData} isLoading={invoiceIsPending || invoiceIsFetching} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-rows-4">
        <DashboardProjectCardtron data={projectData} isLoading={projectIsPending || projectIsFetching} />
      </div>

      <div className="lg:col-span-4">
        <DashboardProjectBarPlot data={projectData} isLoading={projectIsPending || projectIsFetching} />
      </div>

      <div className="lg:col-span-4">
        <DashboardBudgetCodeBarPlot data={projectData} isLoading={projectIsPending || projectIsFetching} />
      </div>
    </div>
  )
}
