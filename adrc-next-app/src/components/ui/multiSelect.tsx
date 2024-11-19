import { ENUM_PLACEHOLDER } from "@/app/constants";
import { useAuthContext } from "@/app/contexts";
import React, { ChangeEventHandler, HTMLProps, useState, useEffect, useRef, useMemo } from "react";

export default function MultiSelect({
  labelName,
  labelPrompt,
  className,
  labelStyles,
  inputStyles,
  datalist = ENUM_PLACEHOLDER,
  placeholder = "Select options...",
  defaultValue = [],
  byID = false,
  onBlur,
  alertCheck = true,
  alertMessage,
  disabled = false,
}: {
  labelName: string;
  labelPrompt: string;
  className?: HTMLProps<HTMLElement>["className"];
  labelStyles?: HTMLProps<HTMLElement>["className"];
  inputStyles?: HTMLProps<HTMLElement>["className"];
  datalist?: { [key: number]: string };
  placeholder?: string;
  defaultValue: string[];
  byID?: boolean;
  onBlur?: (event: any) => void;
  alertCheck?: boolean;
  alertMessage?: string;
  disabled?: boolean;
}): React.JSX.Element {
  const [selectedOptions, setSelectedOptions] = useState<string[]>(defaultValue);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // to prevent onBlur from running on first render
  const initLoadDone = useRef(false);
  // to detect mouse click target
  const componentRef = useRef<HTMLDivElement>(null);
  // to load updated defaultValues
  const defaultValRef = useRef<string[]>(defaultValue);
  defaultValRef.current = defaultValue;

  const toggleDropdown = () => setIsDropdownOpen(true);

  const handleSelectOption = (option: string) => {
    setSelectedOptions((prevSelected) => {
      if (prevSelected.includes(option)) {
        return prevSelected.filter((item) => item !== option);
      } else {
        return [...prevSelected, option];
      }
    });
  };

  const handleRemoveChip = (event: React.MouseEvent, option: string) => {
    setSelectedOptions((prevSelected) => prevSelected.filter((item) => item !== option));
  };

  const handleBlur = (event: MouseEvent) => {
    if (componentRef.current && !componentRef.current.contains(event.target as Node)) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleBlur);
    } else if (!isDropdownOpen && initLoadDone.current) {
      onBlur && onBlur({ labelName: labelName, value: selectedOptions });
      document.removeEventListener("mousedown", handleBlur);
    }

    initLoadDone.current = true;
  }, [isDropdownOpen]);

  useEffect(() => {
    setSelectedOptions(defaultValRef.current);
  }, [defaultValRef.current]);

  return (
    <div className={className ? className : "flex justify-between gap-3"}>
      <label htmlFor={labelName} className={labelStyles}>
        {labelPrompt}
      </label>
      <div className={inputStyles + " relative min-w-0 flex-1"} ref={componentRef}>
        <div
          onClick={toggleDropdown}
          className="flex flex-wrap items-center gap-1 gap-y-1 border-gray-100 bg-white px-2 py-1"
        >
          {selectedOptions.length > 0 ? (
            selectedOptions.map((option) => (
              <div key={option} className="flex items-center rounded-md bg-gray-200 px-2 py-0.5 text-sm text-black">
                {option}
                <button onClick={(event) => handleRemoveChip(event, option)} className="ml-1 font-bold text-white">
                  &times;
                </button>
              </div>
            ))
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
        </div>

        {isDropdownOpen && (
          <div className="absolute left-0 z-10 w-full border bg-white shadow-lg">
            <div className="max-h-36 overflow-y-scroll p-2">
              {Object.entries(datalist).map(([id, option], _) => (
                <label key={option} className="flex items-center space-x-2 py-1">
                  <input
                    type="checkbox"
                    checked={selectedOptions.includes(option)}
                    onChange={() => handleSelectOption(option)}
                    className="form-checkbox"
                  />
                  <span className="text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
