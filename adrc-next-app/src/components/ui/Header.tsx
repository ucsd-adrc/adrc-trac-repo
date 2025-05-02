import React from "react";

export function HeaderComponent({
  leftFields,
  rightFields,
  welcomeHeader,
  dataID,
  staffHeader,
  bgColor,
}: {
  leftFields: JSX.Element;
  rightFields: JSX.Element;
  welcomeHeader: JSX.Element;
  dataID: number;
  staffHeader: boolean; // this is temporarily here until header for remaining pages are implemented
  bgColor?: string;
}) {
  return (
    <div className="w-full bg-charcoal">
      {staffHeader ? (
        dataID ? (
          <section
            className={`grid gap-4 ${bgColor || "bg-charcoal"} p-4 px-5 lg:grid-cols-5 [&_input]:text-black [&_label]:text-white`}
          >
            <div className="space-y-3 lg:col-span-3">{leftFields}</div>
            <div className="flex lg:col-span-2">{rightFields}</div>
          </section>
        ) : (
          <section className="grid gap-4 bg-charcoal p-4 px-5">
            <div>{welcomeHeader}</div>
          </section>
        )
      ) : (
        <section className="grid gap-4 bg-charcoal p-4 px-5 lg:grid-cols-5 [&_input]:text-black [&_label]:text-white">
          <div className="space-y-3 lg:col-span-3">{leftFields}</div>
          <div className="flex lg:col-span-2">{rightFields}</div>
        </section>
      )}
    </div>
  );
}
