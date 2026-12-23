/* eslint-disable no-use-before-define */
import {
  AxiosRequestConfig, AxiosResponse,
  CancelToken, Method,
} from "axios"

export type ApiRequest<Req, Res> = {
  baseApi?: <TResponse>(
    url: string,
    config: AxiosRequestConfig
  ) => Promise<AxiosResponse<TResponse>>,
  label?: string
  url: string
  method: Method
  headers?: AxiosRequestConfig["headers"]
  data?: Req | Record<string, any>
  params?: Req | Record<string, any>
  timeout?: number
  signal?: AbortSignal
  callback?: (result: CallbackResult<Res>) => void;
}

export type ApiResponse<T = any, TValidation = any> = {
  success: boolean
  error: Record<string, any> | string | null
  msg?: string
  data?: T | null
  pagination?: {
    offset?: number
    limit?: number
    total?: number
  }
  validation?: TValidation | null
  // below objects are custom from FE
  status?: number
  status_text?: string
}

// for handle duplicate request
export type AxiosCancelToken = {
  cancelToken: CancelToken,
}

export type CallbackResult<T = any> = ApiResponse<T>

export type NextResponseSuccessBody<T> = { data: ApiResponse<T>["data"], statusCode?: 200 | 201 | 202 | 203 | 204 }

export type NextResponseErrorBody = { error: any, msg: string, statusCode: AxiosResponse["status"] }
