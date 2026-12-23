import { NextRequest } from "next/server"

import { Source } from "@/endpoints/sources"
import { getXlsxSource } from "@/lib/get-xlsx-source"
import { NextResponseSuccess } from "@/lib/api-custom"
import { PeriodQueryParams, TBarPlot } from "@/lib/shared-types"
import { GET_AnalyticProjectRes } from "@/endpoints/analytic-project"

interface ProjectGroupItem {
  purchase_order_number: string
  project_name: string
  paid_invoice_count: number
  count: number
  has_settled: boolean
}

interface BudgetCodeGroupItem {
  budget_code: string
  project_name: string
  paid_invoice_count: number
  count: number
  has_settled: boolean
}

function groupByPurchaseOrder(input: Source[]): ProjectGroupItem[] {
  const groupedItemsMap = input.reduce((acc, item) => {
      const { purchase_order_number, project_name, payment_amount } = item
      if (!acc.has(purchase_order_number)) {
          acc.set(purchase_order_number, {
            purchase_order_number,
            project_name,
            count: 0,
            paid_invoice_count: 0,
            has_settled: input.filter((f) => f.purchase_order_number === purchase_order_number).every((i) => !!i.payment_amount)
          })
      }
      acc.get(purchase_order_number)!.count++
      if (payment_amount) { acc.get(purchase_order_number)!.paid_invoice_count++ }
      return acc
  }, new Map<string, ProjectGroupItem>())

  return Array.from(groupedItemsMap.values())
}

function groupByBudgetCode(input: Source[]): BudgetCodeGroupItem[] {
  const groupedItemsMap = input.reduce((acc, item) => {
      const { budget_code, project_name, payment_amount } = item
      if (!acc.has(budget_code)) {
          acc.set(budget_code, {
            budget_code,
            project_name,
            count: 0,
            paid_invoice_count: 0,
            has_settled: input.filter((f) => f.budget_code === budget_code).every((i) => !!i.payment_amount)
          })
      }
      acc.get(budget_code)!.count++
      if (payment_amount) { acc.get(budget_code)!.paid_invoice_count++ }
      return acc
  }, new Map<string, BudgetCodeGroupItem>())

  return Array.from(groupedItemsMap.values())
}

export async function GET(request: NextRequest) {
  const period = request.nextUrl.searchParams.get("period") as PeriodQueryParams,
        dateFrom = request.nextUrl.searchParams.get("date-from"),
        dateTo = request.nextUrl.searchParams.get("date-to")

  const data = await getXlsxSource({ period: period as PeriodQueryParams, dateFrom, dateTo })

  if (!data?.rows || data?.rows?.length === 0) {
    return NextResponseSuccess({ data: null })
  }

  const projectGroup = groupByPurchaseOrder(data?.rows || []),
        settled_project_count = projectGroup.filter((f) => f.has_settled === true).length,
        total_project_count = projectGroup.length

  const plot_project_bar: TBarPlot[] = projectGroup.map((item) => ({
      group: item.project_name,
      paid_invoice_count: item.paid_invoice_count,
      unpaid_invoice_count: item.count - item.paid_invoice_count,
  }))

  const budgetCodeGroup = groupByBudgetCode(data?.rows || []),
        settled_budget_code_count = budgetCodeGroup.filter((f) => f.has_settled === true).length,
        total_budget_code_count = budgetCodeGroup.length

  const plot_budgetcode_bar: TBarPlot[] = budgetCodeGroup.map((item) => ({
    group: item.budget_code,
    paid_invoice_count: item.paid_invoice_count,
    unpaid_invoice_count: item.count - item.paid_invoice_count,
}))

  return NextResponseSuccess<GET_AnalyticProjectRes>({
    data: {
      settled_project_count,
      total_project_count,
      settled_budget_code_count,
      total_budget_code_count,
      plot_project_bar,
      plot_budgetcode_bar,
    },
  })
}
