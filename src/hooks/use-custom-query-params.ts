import { useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { PeriodQueryParams } from "@/lib/shared-types"

export default function useCustomQueryParams() {
  const searchParams = useSearchParams()

  const periodQuery: PeriodQueryParams | null = useMemo(() => {
    const period = searchParams?.get("period")
    if (period === null) return null
    return (["all", "this-month", "this-year", "custom-date"].includes(period || "") ? period : "") as PeriodQueryParams
  }, [searchParams])

  const dateFromQuery = useMemo(() => {
    return searchParams?.get("date-from")
  }, [searchParams])

  const dateToQuery = useMemo(() => {
    return searchParams?.get("date-to")
  }, [searchParams])

  return {
    periodQuery,
    dateFromQuery,
    dateToQuery,
  }
}
