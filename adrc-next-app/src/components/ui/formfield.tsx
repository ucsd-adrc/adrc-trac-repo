import { cn } from "@/lib/utils";
import React, {
  ChangeEventHandler,
  FocusEventHandler,
  HTMLInputTypeAttribute,
  HTMLProps,
  KeyboardEventHandler,
  useEffect,
  useRef,
  useState,
} from "react";
import validator from "validator";

export default function FormField({
  labelName,
  labelPrompt,
  inputType,
  className,
  labelStyles,
  inputStyles,
  rows = 2,
  checkOptionsMap = {},
  radioOptionsMap = {},
  defaultValue = "",
  readOnly = false,
  flipped = false,
  disabled = false,
  pattern,
  datalistID,
  placeholder,
  onBlur,
  onKeyDown,
  onChange,
  activeValidation,
}: {
  labelName: string;
  labelPrompt: string;
  inputType: HTMLInputTypeAttribute | "textarea";
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  rows?: number;
  checkOptionsMap?: { [key: string]: { label: string; checked: boolean } };
  radioOptionsMap?: { [key: string]: { label: string; checked: boolean; value: number }[] };
  defaultValue?: string | number | readonly string[];
  readOnly?: boolean;
  flipped?: boolean;
  disabled?: boolean;
  pattern?: string;
  datalistID?: string;
  placeholder?: string;
  onBlur?: FocusEventHandler;
  onKeyDown?: KeyboardEventHandler;
  onChange?: ChangeEventHandler;
  activeValidation?: boolean;
}): React.JSX.Element {
  const [isOverdue, setIsOverdue] = useState(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [zipCodeError, setZipCodeError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const formatPhoneNumber = (value: string): string => {
    const cleaned = ("" + value).replace(/\D/g, "");
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);

    if (match) {
      const formatted = `(${match[1]})-${match[2]}-${match[3]}`;

      return formatted;
    }
    return value; 
  };

  useEffect(() => {
    if (labelName === "uds_next_date") {
      const today = new Date().toISOString().split("T")[0];
      if (defaultValue && defaultValue < today) {
        setIsOverdue(true);
      } else {
        setIsOverdue(false);
      }
    }
  }, [defaultValue, inputType, labelName]);

    if (inputType == "radio" || inputType == "checkbox") {
      const generate_options_map = ({
        key,
        label,
        checked,
        value,
      }: {
        key: string;
        label: string;
        checked: boolean;
        value?: string;
      }) => (
        <div
          key={label}
          className={cn("flex h-6 gap-1", inputStyles, flipped && "flex-row-reverse justify-self-start")}
        >
          <input
            readOnly={readOnly}
            title={label}
            type={inputType}
            name={key}
            value={value}
            checked={checked}
            onBlur={onBlur}
            onChange={onChange}
            onKeyDown={onKeyDown}
          />
          <label htmlFor={label}>{label}</label>
        </div>
      );

      return (
        <div className={cn("flex flex-row gap-3", className)}>
          <div className={labelStyles}>{labelPrompt}</div>
          <div className="flex flex-wrap gap-5">
            {inputType == "radio"
              ? Object.entries(radioOptionsMap).map(([key, valuesList], _) => {
                  return valuesList.map(({ label, value, checked }, _) =>
                    generate_options_map({
                      key: key,
                      label: label,
                      checked: checked,
                      value: String(value),
                    }),
                  );
                })
              : Object.entries(checkOptionsMap).map(([key, { label, checked }], _) =>
                  generate_options_map({
                    key: key,
                    label: label,
                    checked: checked,
                  }),
                )}
          </div>
        </div>
      );
    }

  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    if (inputType === "tel") {
      if (validator.isMobilePhone(e.target.value, "en-US")) {
        setPhoneError(null);
      } else {
        setPhoneError("Invalid phone number");
      }
    }

    if (inputType === "email") {
      if (validator.isEmail(e.target.value)) {
        setEmailError(null);
      } else {
        setEmailError("Invalid email address");
      }
    }

    if (inputType === "zip") {
      if (validator.isPostalCode(e.target.value, "US")) {
        setZipCodeError(null);
      } else {
        setZipCodeError("Invalid ZIP code");
      }
    }
   
    if (onChange) {
      onChange(e);
    }
  };

  const handleFocus: FocusEventHandler<HTMLInputElement> = (e) => {
    if (inputType === "tel") {
      if (phoneError === null) {
        e.target.value = (e.target.value as string).replace(/\D/g, "");
      }
    }
  };

  const handleBlur: FocusEventHandler<HTMLInputElement> = (e) => {
    if (inputType === "tel") {
      if (phoneError === null) {
        e.target.value = formatPhoneNumber(e.target.value as string);
      }
    }

    if (onBlur) {
      onBlur(e);
    }
  };

  function formatDefaultValueForInput(
    defaultValue: string | number | readonly string[],
    inputType: string,
  ): string | number | readonly string[] {
    if (inputType === "date") return (defaultValue as string).replace(/T\d\d(:\d\d)*$/, "");

    return defaultValue;
  }

  return (
    <label className={className ? className : "flex flex-col gap-2"}>
      <div className={labelStyles}>{labelPrompt}</div>
      <div className="flex w-full flex-col">
        {inputType === "textarea" ? (
          <textarea
            readOnly={readOnly}
            name={labelName}
            rows={rows}
            className={"flex-1 text-black " + (inputStyles ? inputStyles : "")}
            defaultValue={defaultValue}
            placeholder={placeholder}
            onBlur={onBlur}
            onChange={onChange}
            onKeyDown={onKeyDown}
          />
        ) : (
          <>
            <input
              ref={inputRef}
              readOnly={readOnly}
              list={datalistID}
              type={inputType}
              name={labelName}
              className={
                "h-6 min-w-0 flex-1 " +
                (inputStyles ? inputStyles : "") +
                (isOverdue ? "border-2 border-red-500 bg-red-200" : "")
              }
              placeholder={placeholder}
              onBlur={handleBlur}
              onChange={handleChange}
              onKeyDown={onKeyDown}
              onFocus={handleFocus}
              pattern={pattern}
              disabled={disabled}
              defaultValue={formatDefaultValueForInput(defaultValue, inputType)}
              defaultChecked={defaultValue.toString().toLowerCase() === "true"}
            />
            {phoneError && <div className="mt-1 w-full bg-red-200 text-sm text-red-500">{phoneError}</div>}

            {emailError && <div className="mt-1 w-full bg-red-200 text-sm text-red-500">{emailError}</div>}

            {zipCodeError && <div className="mt-1 w-full bg-red-200 text-sm text-red-500">{zipCodeError}</div>}
          </>
        )}
      </div>
    </label>
  );
}
