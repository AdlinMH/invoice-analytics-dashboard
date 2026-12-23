import { useApiQuery } from "@/lib/api-custom/hooks"

import { GET_SourcesReq, GET_SourcesRes } from "./_types"

export * from "./_types"

// [GET]: v1/sources
export function useGetSourcesQuery(params?: GET_SourcesReq) {
  const result = useApiQuery<GET_SourcesRes, GET_SourcesReq>("GET", "v1/sources", { params: params || {} }, {})
  return result
}
