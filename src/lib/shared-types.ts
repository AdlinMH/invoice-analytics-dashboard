/* eslint-disable no-use-before-define */

export interface SourceFilterBy {
  period?: PeriodQueryParams | null
  dateFrom?: string | null
  dateTo?: string | null
}

export type PeriodQueryParams = "all" | "this-month" | "this-year" | "custom-date" | ""

export type TPiePlot = {
  name: string
  value: number
}

export type TBarPlot = {
  group: string | number
  [key: string]: string | number
}

export type TStackBarPlot = {
  group: string | number
  [key: string]: string | number
}
