"use client"

import * as React from "react"
import { CalendarIcon } from "@radix-ui/react-icons"
import { endOfMonth, format, startOfMonth } from "date-fns"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"

interface CalendarDateRangePickerProps extends React.HTMLAttributes<HTMLDivElement> {
  initialRange?: DateRange
  onRangeChange: (date: DateRange | undefined) => void
}

export function CalendarDateRangePicker({ className, initialRange, onRangeChange }: CalendarDateRangePickerProps) {
  const [date, setDate] = React.useState<DateRange | undefined>(initialRange || {
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  })

  const handleSelect = (range: DateRange | undefined) => {
    setDate(range)
    onRangeChange(range)
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[260px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}