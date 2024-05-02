import React from "react";

export function HeaderComponent({ leftFields, rightFields }: { leftFields: JSX.Element; rightFields: JSX.Element }) {
  return (
    <section className="grid gap-4 bg-charcoal p-2 px-5 lg:grid-cols-5 [&_input]:text-black [&_label]:text-white">
      <div className="space-y-3 lg:col-span-3">{leftFields}</div>
      <div className="flex lg:col-span-2">{rightFields}</div>
    </section>
  );
}
