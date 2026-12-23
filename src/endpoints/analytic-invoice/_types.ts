/* eslint-disable no-use-before-define */

import { PeriodQueryParams, TPiePlot, TStackBarPlot } from "@/lib/shared-types"

// Source Req and Res
export type GET_AnalyticInvoiceReq = {
  period?: PeriodQueryParams | null
  "date-from"?: string | null
  "date-to"?: string | null
}
export type GET_AnalyticInvoiceRes = {
  paid_invoice_count: number | undefined
  paid_invoice_amt: number | undefined
  unpaid_invoice_count: number | undefined
  unpaid_invoice_amt: number | undefined
  total_invoice_count: number | undefined
  total_invoice_amt: number | undefined
  plot_pie: TPiePlot[]
  plot_stackbar: TStackBarPlot[]
}


/* ======================== */

