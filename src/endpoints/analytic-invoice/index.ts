import { useApiQuery } from "@/lib/api-custom/hooks"

import { GET_AnalyticInvoiceReq, GET_AnalyticInvoiceRes } from "./_types"

export * from "./_types"

// [GET]: v1/analytic/invoice
export function useGetAnalyticInvoiceQuery(params?: GET_AnalyticInvoiceReq) {
  const result = useApiQuery<GET_AnalyticInvoiceRes, GET_AnalyticInvoiceReq>("GET", "v1/analytic/invoice", { params: params || {} }, {})
  return result
}
