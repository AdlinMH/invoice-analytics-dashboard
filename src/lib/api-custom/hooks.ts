import { UseMutationOptions, useMutation, useQuery } from "@tanstack/react-query"

import { ReactQueryConfig, commonConfig as commonQueryConfig, transformResponse } from "@/lib/react-query/constants"
import { ApiRequest, ApiResponse, callEndpoint, serverSideApi } from "@/lib/api-custom"

type FetchConfig<Req, Res> = Omit<ApiRequest<Req, Res>, "url" | "method">

export type MutationOptions<Res, Req> = UseMutationOptions<ApiResponse<Res>, unknown, Req, unknown>

export function useApiQuery<Res, Req, ResValidation = any>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"| "PURGE",
  url: string,
  fetchConfig?: FetchConfig<Req, Res>, // callEndpoint config
  queryConfig?: Record<string, any> & ReactQueryConfig, // react-query config
) {
  const { baseApi, params, data , ...fetchConfig__ } = fetchConfig || {}
  const result = useQuery({
    queryKey: [method, url, params, data],
    queryFn: (queryContext) => {
      const [_method, _url, params, data] = queryContext.queryKey as [string, string, Req, Req]
      return callEndpoint<Req, Res, ResValidation>({
        baseApi: baseApi || serverSideApi,
        url,
        method,
        signal: queryContext.signal,
        ...(method === "GET" ? { params } : { params, data }),
        ...fetchConfig__,
      })
    },
    ...commonQueryConfig,
    ...queryConfig,
  })

  return transformResponse<typeof result, ApiResponse<Res, ResValidation>>(result)
}

export function useApiMutation<Res, Req>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"| "PURGE",
  url: string,
  fetchConfig?: FetchConfig<Req, Res>, // callEndpoint config
  mutationConfig?: UseMutationOptions<ApiResponse<Res>, unknown, Req, unknown>, // react-query mutation config
) {
  const { baseApi, ...fetchConfig__ } = fetchConfig || {}
  const result = useMutation({
    mutationKey: [method, url],
    mutationFn: (data: Req) => (
      callEndpoint<Req, Res>({
        baseApi: baseApi || serverSideApi,
        url,
        method,
        data,
        ...fetchConfig__,
      })
    ),
    ...commonQueryConfig,
    ...mutationConfig,
  })

  return transformResponse<typeof result, ApiResponse<Res>>(result)
}
