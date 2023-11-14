import { type ClassValue, clsx } from "clsx"
import { ReadonlyURLSearchParams } from "next/navigation"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function resolveParam(
  name: string, 
  searchParams: { [key: string]: string | string[] | undefined },
) {
  const val = searchParams[name]

  return (Array.isArray(val) ? val[0] : val)
}

export function createQueryString(
  name: string,
  value: string,
  currParams: ReadonlyURLSearchParams
) {
  const params = new URLSearchParams(currParams.toString())
  params.set(name, value)

  return params.toString()
}