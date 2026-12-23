import { NotifyOnChangeProps, PlaceholderDataFunction, Query, UseQueryResult } from "@tanstack/react-query"

export type ReactQueryConfig = {
  /**
     * Set this to `false` to disable automatic refetching when the query mounts or changes query keys.
     * To refetch the query, use the `refetch` method returned from the `useQuery` instance.
     * Defaults to `true`.
     */
  enabled?: boolean;
  /**
     * The time in milliseconds after data is considered stale.
     * If set to `Infinity`, the data will never be considered stale.
     */
  staleTime?: number;
  /**
     * If set to a number, the query will continuously refetch at this frequency in milliseconds.
     * If set to a function, the function will be executed with the latest data and query to compute a frequency
     * Defaults to `false`.
     */
  refetchInterval?: number | false | ((query: Query<any, any, any, any>) => number | false | undefined);
  /**
     * If set to `true`, the query will continue to refetch while their tab/window is in the background.
     * Defaults to `false`.
     */
  refetchIntervalInBackground?: boolean;
  /**
     * If set to `true`, the query will refetch on window focus if the data is stale.
     * If set to `false`, the query will not refetch on window focus.
     * If set to `'always'`, the query will always refetch on window focus.
     * If set to a function, the function will be executed with the latest data and query to compute the value.
     * Defaults to `true`.
     */
  refetchOnWindowFocus?: boolean | "always" | ((query: Query<any, any, any, any>) => boolean | "always");
  /**
     * If set to `true`, the query will refetch on reconnect if the data is stale.
     * If set to `false`, the query will not refetch on reconnect.
     * If set to `'always'`, the query will always refetch on reconnect.
     * If set to a function, the function will be executed with the latest data and query to compute the value.
     * Defaults to the value of `networkOnline` (`true`)
     */
  refetchOnReconnect?: boolean | "always" | ((query: Query<any, any, any, any>) => boolean | "always");
  /**
     * If set to `true`, the query will refetch on mount if the data is stale.
     * If set to `false`, will disable additional instances of a query to trigger background refetches.
     * If set to `'always'`, the query will always refetch on mount.
     * If set to a function, the function will be executed with the latest data and query to compute the value
     * Defaults to `true`.
     */
  refetchOnMount?: boolean | "always" | ((query: Query<any, any, any, any>) => boolean | "always");
  /**
     * If set to `false`, the query will not be retried on mount if it contains an error.
     * Defaults to `true`.
     */
  retryOnMount?: boolean;
  /**
     * If set, the component will only re-render if any of the listed properties change.
     * When set to `['data', 'error']`, the component will only re-render when the `data` or `error` properties change.
     * When set to `'all'`, the component will re-render whenever a query is updated.
     * When set to a function, the function will be executed to compute the list of properties.
     * By default, access to properties will be tracked, and the component will only re-render when one of the tracked properties change.
  */
  notifyOnChangeProps?: NotifyOnChangeProps;
  /**
     * Whether errors should be thrown instead of setting the `error` property.
     * If set to `true` or `suspense` is `true`, all errors will be thrown to the error boundary.
     * If set to `false` and `suspense` is `false`, errors are returned as state.
     * If set to a function, it will be passed the error and the query, and it should return a boolean indicating whether to show the error in an error boundary (`true`) or return the error as state (`false`).
     * Defaults to `false`.
  */
  // throwOnError?: ThrowOnError<any, any, any, any>;
  /**
     * This option can be used to transform or select a part of the data returned by the query function.
  */
  select?: (data: any) => any;
  /**
     * If set to `true`, the query will suspend when `status === 'pending'`
     * and throw errors when `status === 'error'`.
     * Defaults to `false`.
  */
  suspense?: boolean;
  /**
     * If set, this value will be used as the placeholder data for this particular query observer while the query is still in the `loading` data and no initialData has been provided.
     */
  placeholderData?: any | PlaceholderDataFunction<any>;
  _optimisticResults?: "optimistic" | "isRestoring";

  /**
   * If `false`, failed queries will not retry by default.
   * If `true`, failed queries will retry infinitely., failureCount: num
   * If set to an integer number, e.g. 3, failed queries will retry until the failed query count meets that number.
   * If set to a function `(failureCount, error) => boolean` failed queries will retry until the function returns false.
   */
  retry?: any;
  retryDelay?: any;
  networkMode?: any;
  gcTime?: number;
}

export const commonConfig: ReactQueryConfig = {
  suspense: false, // experimental
  staleTime: 5 * 1000,
  gcTime: 10000, // Set cache time to 10000 milliseconds
  refetchOnWindowFocus: false, // Disable automatic refetch on window focus
  refetchOnMount: false, // Disable automatic refetch on component mount
  refetchOnReconnect: false, // Disable automatic refetch on network reconnect
  refetchIntervalInBackground: false, // Disable background polling
  refetchInterval: 0, // Disable polling interval
  placeholderData: true, // Better Paginated Queries with keepPreviousData
}

export function transformResponse<T = UseQueryResult<unknown, unknown>, Res = unknown>(res: T) : Omit<T, "data"> & { data: Res } {
  // @ts-ignore
  // return { ...res, data: res?.data?.data || res?.data }
  return { ...res, data: res?.data || {} }
}
