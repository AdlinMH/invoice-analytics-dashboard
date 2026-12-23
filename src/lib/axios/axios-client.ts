import axios, { AxiosPromise, AxiosRequestConfig } from "axios"

export default function axiosClient<TResponse = any>(
  baseURL: string | undefined,
  config?: AxiosRequestConfig,
): AxiosPromise<TResponse> {
  const instance = axios.create({
    baseURL,
    headers: {
      ...config?.headers,
      // 'Content-Type': 'application/x-www-form-urlencoded',
      Accept: "*/*",
      // Object: config.url,
      // User: stateData.user,
      // Verb: 'read',
    },
    // withCredentials: true,
    timeout: config?.timeout || 10000,
  })

  // interceptor REQUEST
  instance.interceptors.request.use((reqConfig) => {
    // console.log('==Axios REQUEST==', reqConfig)
    return reqConfig
  })

  // interceptor RESPONSE
  instance.interceptors.response.use(
    (resp) => {
      // console.log('==Axios SUCCESS RESPONSE== 1.', resp)
      if (typeof resp === "string" && resp === "") return Promise.reject(new Error("No response"))
      return Promise.resolve(resp)
    },
    (err) => {
      // console.log('==Axios ERROR RESPONSE== 2.', err, err.response)
      if (typeof err === "string" && err === "") return Promise.reject(new Error("No message error"))
      err.message = err?.response?.data?.msg || err?.response?.statusText || err.message
      return Promise.reject(err)
    },
  )

  // return The Axios Promise
  return instance(config || {})
}
