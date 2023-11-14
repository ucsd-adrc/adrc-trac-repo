import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function resolveParam(
  key: string, 
  searchParams: { [key: string]: string | string[] | undefined },
) {
  const val = searchParams[key]

  return (Array.isArray(val) ? val[0] : val)
}