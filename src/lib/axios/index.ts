import { AxiosRequestConfig } from "axios"

import { getHost } from "@/lib/utils"

import axiosClient from "./axios-client"

export function getCustomAxios(baseURL?: string) {
  function _f<TResponse>(url: string, config?: AxiosRequestConfig) {
    const config_ = { ...config }
    config_.url = url

    return axiosClient<TResponse>(getHost(baseURL), config_)
  }

  return _f
}
