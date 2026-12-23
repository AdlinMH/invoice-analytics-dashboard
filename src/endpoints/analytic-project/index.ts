import { useApiQuery } from "@/lib/api-custom/hooks"

import { GET_AnalyticProjectReq, GET_AnalyticProjectRes } from "./_types"

export * from "./_types"

// [GET]: v1/analytic/project
export function useGetAnalyticProjectQuery(params?: GET_AnalyticProjectReq) {
  const result = useApiQuery<GET_AnalyticProjectRes, GET_AnalyticProjectReq>("GET", "v1/analytic/project", { params: params || {} }, {})
  return result
}
