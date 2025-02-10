import { type ClassValue, clsx } from "clsx";
import { ReadonlyURLSearchParams } from "next/navigation";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function resolveParam(name: string, searchParams: { [key: string]: string | string[] | undefined }) {
  const val = searchParams[name];

  return Array.isArray(val) ? val[0] : val;
}

export function createQueryString(name: string, value: string, currParams: ReadonlyURLSearchParams) {
  const params = new URLSearchParams(currParams.toString());
  params.set(name, value);

  return params.toString();
}

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);

  return match ? `(${match[1]})-${match[2]}-${match[3]}` : phone;
};

export function stringifyHeader(
  headers: Headers,
  ...args: [replacer?: Parameters<typeof JSON.stringify>[1], space?: Parameters<typeof JSON.stringify>[2]]
): String {
  return JSON.stringify(Object.fromEntries(headers.entries()), ...args)
}