/* eslint-disable no-use-before-define */

import { PeriodQueryParams } from "@/lib/shared-types"

// Source Req and Res
export type GET_SourcesReq = {
  period?: PeriodQueryParams | null
  "date-from"?: string | null
  "date-to"?: string | null
}
export type GET_SourcesRes = { rows: Source[], errors: any }


/* ======================== */


export type Source = {
  purchase_order_number: string
  budget_code: string
  budget_amount: number
  project_name: string
  invoice_num: string
  invoice_date: Date
  invoice_amount: number
  payment_amount: number
}