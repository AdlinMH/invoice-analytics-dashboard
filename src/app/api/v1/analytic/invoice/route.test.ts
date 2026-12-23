// @vitest-environment node
import { NextRequest } from "next/server"
import { describe, expect, it } from "vitest"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice/_types"
import { ApiResponse } from "@/lib/api-custom/_types"

import { GET } from "./route"

async function getInvoices(query: string) {
  const response = await GET(new NextRequest(`http://localhost/api/v1/analytic/invoice?${query}`))
  expect(response.status).toBe(200)
  const body: ApiResponse<GET_AnalyticInvoiceRes> = await response.json()
  expect(body.success).toBe(true)
  return body.data!
}

describe("GET /api/v1/analytic/invoice", () => {
  it("should return all data with matching paid and unpaid totals", async () => {
    const data = await getInvoices("period=all")
    expect(data.total_invoice_count).toBe(42)
    expect(data.paid_invoice_count! + data.unpaid_invoice_count!).toBe(data.total_invoice_count)
    expect(data.paid_invoice_amt! + data.unpaid_invoice_amt!).toBe(data.total_invoice_amt)
    expect(data.unpaid_invoice_count).toBeGreaterThan(0)
  })

  it("should accept the current month and current year filters", async () => {
    const all = await getInvoices("period=all")
    const month = await getInvoices("period=this-month")
    const year = await getInvoices("period=this-year")
    expect(month.total_invoice_count).toBeLessThanOrEqual(year.total_invoice_count!)
    expect(year.total_invoice_count).toBeLessThan(all.total_invoice_count!)
  })

  it("should only count invoices inside a custom date range", async () => {
    const data = await getInvoices("period=custom-date&date-from=2025-01-01&date-to=2025-01-31")
    expect(data.total_invoice_count).toBe(1)
  })

  it("should return 0 of each object for a period without invoices", async () => {
    const data = await getInvoices("period=custom-date&date-from=1970-01-01&date-to=1970-01-31")
    expect(data.paid_invoice_count).toBe(0)
    expect(data.paid_invoice_amt).toBe(0)
    expect(data.unpaid_invoice_count).toBe(0)
    expect(data.unpaid_invoice_amt).toBe(0)
    expect(data.total_invoice_count).toBe(0)
    expect(data.total_invoice_amt).toBe(0)
  })
})
