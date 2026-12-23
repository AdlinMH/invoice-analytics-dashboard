"use client"

import { useCallback, useEffect, useState } from "react"
import Spreadsheet, { CellBase, Matrix } from "react-spreadsheet"

import { Button } from "@/components/ui/button"
import { Source, useGetSourcesQuery } from "@/endpoints/sources"
import useCustomQueryParams from "@/hooks/use-custom-query-params"
import { convertToCapitalCase } from "@/lib/utils-strings"

interface ISourceSpreadsheetData {
  [key: string]: any
}

interface ISourceSpreadsheet {
  json: ISourceSpreadsheetData[],
  data: Matrix<CellBase<any>>,
  columnLables: string[] | undefined,
}

export default function DashboardSourceSpreadsheetTable({ hideModal }: { hideModal: () => void }) {
  const [spreadsheetData, setSpreadsheetData] = useState<ISourceSpreadsheet>({ json: [], data: [], columnLables: [] })

  const { periodQuery, dateFromQuery, dateToQuery } = useCustomQueryParams()

  const {
    data: { data, /* success, msg, */ },
    isPending,
    isFetching,
  } = useGetSourcesQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  const getSpreadsheetData = useCallback((sourceData: Source[] | undefined) => {
    if (sourceData?.length) {
      return ({
        json: sourceData,
        data: sourceData.map((x) => Object.values(x).map((y, i) => ({ value: y, readOnly: true, className: "!text-black" }))),
        columnLables: Object.keys(sourceData?.[0]).map((x) => convertToCapitalCase(x.replace(/_/g, " ")))
      })
    } else {
      return {
        json: [],
        data: [],
        columnLables: [],
      }
    }
  }, [])

  useEffect(() => {
    if (data?.rows.length) {
      const result = getSpreadsheetData(data.rows)
      setSpreadsheetData(result)
    }
  }, [data, getSpreadsheetData])

  return (
    <>
      <div className="flex flex-col w-full max-h-[400px] overflow-auto space-y-4">
        {!!data?.rows?.length && (
          <Spreadsheet
            data={spreadsheetData?.data}
            columnLabels={spreadsheetData?.columnLables}
          />
        )}

        {(isPending || isFetching) ? (
          <div className="flex flex-col items-center justify-center">
            <div className="text-sm mt-9">Loading...</div>
          </div>
        ) : (
          !data?.rows?.length && (
            <div className="flex flex-col items-center justify-center">
              <div className="text-sm mt-9">No source available</div>
            </div>
          )
        )}
      </div>

      {!!data?.rows?.length && (
        <div className="flex space-x-4">
          <Button className="ml-auto" variant="secondary" onClick={hideModal}>
            Close
          </Button>
        </div>
      )}
    </>
  )
}
