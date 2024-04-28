import Link from "next/link";

import { ChangeEventHandler, KeyboardEventHandler, useEffect, useMemo, useState } from "react";
import { getSubjectSearchName, generateSearchHandler } from "@/lib/functions";
import { QUALTRICS_URL } from "@/app/constants";
import { ContactsButton } from "@/app/(pages)/subjects/(recruitments)/recruitments";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";

export function HeaderComponent({
  data,
  changeHandler,
  params,
  rightFields,
}: {
  data: any;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  params?: any;
  rightFields: {
    labelPrompt: string;
    labelName: string;
    inputType: string;
    datalist: any[];
    onkeydown: KeyboardEventHandler;
  }[];
}) {
  return (
    <section className="grid gap-4 bg-charcoal p-2 px-5 lg:grid-cols-5 [&_input]:text-black [&_label]:text-white">
      <div className="space-y-3 lg:col-span-3">
        <div id="subjectName" className="flex gap-1">
          <div id="rowLabels" className="grid grid-rows-2 gap-1">
            <p className="row row-start-2 w-16 pr-2 text-right text-white">Name</p>
          </div>
          <div id="fnameCol" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="first_name"
              labelPrompt="First"
              className="grid gap-1"
              defaultValue={data.first_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="mnameCol" className="flex-grow-2 space-y-1">
            <FormField
              inputType="text"
              labelName="middle_name"
              labelPrompt="Middle"
              className="grid gap-1"
              defaultValue={data.middle_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="lnameCol" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="last_name"
              labelPrompt="Last"
              className="grid gap-1"
              defaultValue={data.last_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="initsCol" className="flex-1 space-y-1">
            <FormField
              key={data.initials}
              inputType="text"
              labelName="initials"
              labelPrompt="Initials"
              className="bg- grid gap-1"
              defaultValue={data.initials}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
        <div id="subjectSearch">
          <FormField
            inputType="text"
            labelName="search"
            labelPrompt="Search"
            labelStyles="w-16 text-right pr-2"
            className="flex gap-1"
            datalistID={params["subjectDataList"].props.id}
            onChange={params["handleSearch"] as ChangeEventHandler}
            onKeyDown={params["handleSearch"] as KeyboardEventHandler}
          />
          {params["subjectDataList"]}
        </div>
      </div>
      <div className="flex lg:col-span-2">
        <div id="spacer" className="mr-1 w-16 lg:hidden"></div>
        <div className="flex-1 space-y-3">
          <div id="subjectId" className={rightFields.length > 2 ? "grid grid-cols-3 gap-1" : "grid grid-cols-2 gap-1"}>
            {rightFields.map((field, index) =>
              field.datalist ? (
                <FormField
                  inputType={field.inputType}
                  labelName={field.labelName}
                  labelPrompt={field.labelPrompt}
                  labelStyles="whitespace-nowrap rtl:truncate"
                  className="flex gap-1 lg:grid"
                  defaultValue={String(data[field.labelName])}
                  onKeyDown={field.onkeydown}
                />
              ) : (
                <Dropdown
                  labelName={field.labelName}
                  labelPrompt={field.labelPrompt}
                  labelStyles="whitespace-nowrap rtl:truncate"
                  className="flex gap-1 lg:grid"
                  defaultValue={String(data[field.labelName])}
                  datalist={field.datalist}
                  onChange={changeHandler}
                />
              ),
            )}
          </div>
        </div>
        <div className="ml-3 space-y-3">
          <button className="btn btn-padding w-full">
            <Link target="_blank" href={QUALTRICS_URL}>
              Add Subject
            </Link>
          </button>
          <ContactsButton />
        </div>
      </div>
    </section>
  );
}
