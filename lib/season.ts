"use client"

import { useEffect, useState } from "react"

/** True from 1 December to 6 January (visitor's local date). */
export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth()
  return month === 11 || (month === 0 && date.getDate() <= 6)
}

/**
 * Client-only season check. Starts false so server and client render the same HTML,
 * then turns on after mount if it is the Christmas season.
 */
export function useChristmasSeason() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    setOn(isChristmasSeason())
  }, [])
  return on
}
