/* eslint-disable no-use-before-define */

import { PeriodQueryParams, TPiePlot, TStackBarPlot } from "@/lib/shared-types"

// Source Req and Res
export type GET_AnalyticProjectReq = {
  period?: PeriodQueryParams | null
  "date-from"?: string | null
  "date-to"?: string | null
}
export type GET_AnalyticProjectRes = {
  settled_project_count: number | undefined
  total_project_count: number | undefined
  settled_budget_code_count: number | undefined
  total_budget_code_count: number | undefined
  plot_project_bar: TStackBarPlot[] | undefined
  plot_budgetcode_bar: TStackBarPlot[] | undefined
}


/* ======================== */

