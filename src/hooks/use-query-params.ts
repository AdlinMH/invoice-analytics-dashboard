import { useCallback } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { camelToKebabCase } from "@/lib/utils-strings"

export default function useQueryParams() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const appendQueries = useCallback((queries: Record<string, string>) => {
    // get current query
    const currentQueries = new URLSearchParams(Array.from(searchParams.entries()))

    // now you got a read/write object
    Object.entries(queries).map(([key, value]) => {
      if (!value) {
        currentQueries.delete(camelToKebabCase(key))
      } else {
        currentQueries.set(camelToKebabCase(key), value.trim())
      }
    })

    // cast to string
    const search = currentQueries.toString()
    const query = search ? `?${search}` : ""

    // push to query
    router.push(`${pathname}${query}`)
  }, [pathname, router, searchParams])

  return {
    appendQueries,
  }
}
