import { NamedData } from "./types";
export function getFullName(data: NamedData) {
  return ([data.first_name, data.middle_name, data.last_name] as string[])
    .filter((a) => a)
    .join(" ");
}

export function getInitials(data: NamedData) {
  return ([data.first_name, data.middle_name, data.last_name] as string[])
    .filter((a) => a)
    .map((a) => a.toUpperCase()[0])
    .join("");
}
