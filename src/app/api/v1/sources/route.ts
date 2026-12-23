import { NextRequest } from "next/server"

import { NextResponseSuccess } from "@/lib/api-custom"
import { getXlsxSource } from "@/lib/get-xlsx-source"
import { PeriodQueryParams } from "@/lib/shared-types"

export async function GET(request: NextRequest) {
  const period = request.nextUrl.searchParams.get("period") as PeriodQueryParams
  const dateFrom = request.nextUrl.searchParams.get("date-from")
  const dateTo = request.nextUrl.searchParams.get("date-to")

  const data = await getXlsxSource({ period, dateFrom, dateTo })

  return NextResponseSuccess({ data })
}
