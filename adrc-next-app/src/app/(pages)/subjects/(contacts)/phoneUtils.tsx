// phoneUtils.ts
import validator from "validator";

export const formatPhoneNumber = (value: string) => {
  const cleaned = ("" + value).replace(/\D/g, "");
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]})-${match[2]}-${match[3]}`;
  }
  return value;
};

export const validatePhoneNumber = (value: string) => {
  if (!/^\d+$/.test(value)) {
    return { isValid: false, message: "Phone number contains invalid characters" };
  }
  if (value.length > 15) {
    return { isValid: false, message: "Phone number is too long" };
  }
  if (!validator.isMobilePhone(value, "any")) {
    return { isValid: false, message: "Invalid phone number" };
  }
  return { isValid: true, message: "" };
};
