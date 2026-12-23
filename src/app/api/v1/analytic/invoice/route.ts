import { NextRequest } from "next/server"

import { NextResponseSuccess } from "@/lib/api-custom"
import { getXlsxSource } from "@/lib/get-xlsx-source"
import { PeriodQueryParams } from "@/lib/shared-types"
import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"

export async function GET(request: NextRequest) {
  const period = request.nextUrl.searchParams.get("period") as PeriodQueryParams,
        dateFrom = request.nextUrl.searchParams.get("date-from"),
        dateTo = request.nextUrl.searchParams.get("date-to")

  const data = await getXlsxSource({ period: period as PeriodQueryParams, dateFrom, dateTo })

  const total_invoice_count = data?.rows?.length || 0,
        total_invoice_amt = data?.rows?.reduce((acc, r) => acc + r.invoice_amount, 0) || 0

  const paid_invoice = data?.rows?.filter((r) => !!r.payment_amount) || [],
        paid_invoice_count = paid_invoice.length,
        paid_invoice_amt = paid_invoice.reduce((acc, r) => acc + r.payment_amount, 0)

  const unpaid_invoice_count = total_invoice_count - paid_invoice_count,
        unpaid_invoice_amt = total_invoice_amt - paid_invoice_amt

  const plot_pie = [
    {name: "Paid", value: paid_invoice_count},
    {name: "Unpaid", value: unpaid_invoice_count},
  ]

  const plot_stackbar = [
    { group: "Invoice Amount", paid: paid_invoice_amt, unpaid: unpaid_invoice_amt },
  ]

  return NextResponseSuccess<GET_AnalyticInvoiceRes>({
    data: {
      paid_invoice_count,
      paid_invoice_amt,
      unpaid_invoice_count,
      unpaid_invoice_amt,
      total_invoice_count,
      total_invoice_amt,
      plot_pie,
      plot_stackbar,
    }
  })
}
